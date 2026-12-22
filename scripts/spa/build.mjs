#!/usr/bin/env node
// scripts/spa/build.mjs — assemble the split SPA deployment
// (download/fde-academy-backend/public/index.html + public/app/*.js) from
// committed sources plus the pinned legacy single-file SPA.
//
// Why: the SPA grew past the size that fits through the GitHub contents API
// in one call, and the "sync zip + manual push" delivery kept drifting from
// the repository. This build makes the repository itself the single source
// of truth: every part is either a committed source file (scripts/spa/parts/
// and scripts/fde_programme/) or provably-unchanged content extracted from
// the pinned legacy build. CI (or anyone) can regenerate the deployment with
// one command, byte-for-byte reproducibly.
//
// Run from the repo root:  node scripts/spa/build.mjs
// Then serve download/fde-academy-backend/public/ (Vercel does this as-is).
import { execFileSync } from "node:child_process";
import zlib from "node:zlib";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SPA_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SPA_DIR, "../..");
const PUB = path.join(ROOT, "download/fde-academy-backend/public");
const APP = path.join(PUB, "app");

const manifest = JSON.parse(fs.readFileSync(path.join(SPA_DIR, "manifest.json"), "utf8"));
const read = p => fs.readFileSync(p, "utf8");
const rstrip = s => s.replace(/\s+$/, "");
/* The 18-school master-curriculum data (app/24-data-schools.js) is large
   (~297 KB); it travels compressed, base64-encoded and split into pieces
   (parts/schools-data.gz.b64.01 … .NN, each <= 20 KB) so the source stays
   reviewable and no single file dominates the repository. Regenerate from
   FDE_Programme_Master_Curriculum_Architecture.pdf with
   scripts/spa/tools/build-schools-data.py. A plain-text parts/schools-data.js
   wins if present (local development convenience). */
const schoolsData = () => {
  const plain = path.join(SPA_DIR, "parts/schools-data.js");
  if (fs.existsSync(plain)) return read(plain);
  const pieces = fs.readdirSync(path.join(SPA_DIR, "parts"))
    .filter(f => /^schools-data\.gz\.b64\.\d+$/.test(f)).sort();
  if (!pieces.length) throw new Error("no schools-data source in scripts/spa/parts/");
  const b64 = pieces.map(f => read(path.join(SPA_DIR, "parts", f))).join("");
  return zlib.gunzipSync(Buffer.from(b64.replace(/\s+/g, ""), "base64")).toString("utf8");
};

// ---------------------------------------------------------------- legacy
function legacyParts() {
  const { sha, path: legacyPath, expectedParts } = manifest.legacy;
  let html;
  try {
    html = execFileSync("git", ["show", `${sha}:${legacyPath}`],
      { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  } catch (err) {
    // Fallback: the pinned legacy build, committed verbatim so the deployment
    // can be rebuilt even from a shallow clone (no git object needed). The file
    // is a byte-for-byte copy of ${sha}:${legacyPath}.
    const fallback = path.join(SPA_DIR, "legacy/index.html");
    try {
      html = fs.readFileSync(fallback, "utf8");
    } catch (err2) {
      throw new Error(`cannot read legacy SPA at ${sha} — clone with full history (fetch-depth: 0) or provide ${fallback}: ${err.message}`);
    }
  }
  const styleEnd = html.indexOf("</style>");
  const s1 = html.indexOf("<script>\n", styleEnd);
  const e1 = html.indexOf("</script>", s1);
  const s2 = html.indexOf("<script>\n", e1);
  const e2 = html.indexOf("</script>", s2);
  if (!(styleEnd > 0 && s1 > styleEnd && e1 > s1 && s2 > e1 && e2 > s2)) {
    throw new Error("legacy script layout not found");
  }
  const bundle = html.slice(s1 + "<script>\n".length, e1);
  const bridge = html.slice(s2 + "<script>\n".length, e2);

  const SEP = "\n;\n";
  const parts = bundle.split(SEP);
  if (parts.length !== expectedParts) throw new Error(`legacy split gave ${parts.length} parts, expected ${expectedParts}`);
  if (parts.join(SEP) !== bundle) throw new Error("legacy rejoin mismatch");
  // the document skeleton (head + CSS + body markup): the shell reuses it
  // verbatim; the script blocks are replaced by the chunk tags.
  const head = html.slice(0, s1) + html.slice(e2 + "</script>".length);
  return { parts, bridge, head };
}

// ---------------------------------------------------------------- data1
function lessonStarts(src) {
  const out = [];
  const re = /^lesson\(\{/gm;
  let m;
  while ((m = re.exec(src))) out.push(m.index);
  return out;
}

// Split data1 into: catalogue | old-track lessons (incl. the 2026 glue at
// their tail) | the 2026 programme lessons in consecutive pairs, per course
// prefix (fda = Course A1, fdb = Course A2, …). A pair never spans two
// courses. Mirrors scripts/web/build.py.
function splitData1(data1) {
  const starts = lessonStarts(data1);
  if (!starts.length) throw new Error("no lessons in assembled data1");
  const firstLesson = starts[0];

  const fdRanges = [];
  for (let i = 0; i < starts.length; i++) {
    const end = i + 1 < starts.length ? starts[i + 1] : data1.length;
    const m = /id: "fd([a-z]+)-(\d+)"/.exec(data1.slice(starts[i], end));
    if (m) fdRanges.push({ start: starts[i], end, prefix: m[1], n: Number(m[2]) });
  }
  if (!fdRanges.length) throw new Error("no fd lessons in assembled data1");
  // each course's lessons must be 1..N, in order
  for (let i = 0; i < fdRanges.length; i++) {
    const prev = i > 0 ? fdRanges[i - 1] : null;
    const expected = prev && prev.prefix === fdRanges[i].prefix ? prev.n + 1 : 1;
    if (fdRanges[i].n !== expected) throw new Error(`fd lessons out of order at index ${i}: fd${fdRanges[i].prefix}-${fdRanges[i].n} (expected ${expected})`);
  }

  const chunks = [
    ["02-data1-catalogue.js", data1.slice(0, firstLesson)],
    ["03-data1-start-math-lessons.js", data1.slice(firstLesson, fdRanges[0].start)],
  ];
  let i = 0, no = 4;
  while (i < fdRanges.length) {
    const pair = [fdRanges[i]];
    if (i + 1 < fdRanges.length && fdRanges[i + 1].prefix === fdRanges[i].prefix) pair.push(fdRanges[i + 1]);
    const start = pair[0].start, end = pair[pair.length - 1].end;
    const name = pair.length === 2
      ? `${String(no).padStart(2, "0")}-fd${pair[0].prefix}-${String(pair[0].n).padStart(2, "0")}-${String(pair[1].n).padStart(2, "0")}.js`
      : `${String(no).padStart(2, "0")}-fd${pair[0].prefix}-${String(pair[0].n).padStart(2, "0")}.js`;
    chunks.push([name, data1.slice(start, end)]);
    i += pair.length;
    no += 1;
  }
  return chunks;
}

// ---------------------------------------------------------------- patched
// The four parts that changed for the 2026 programme travel as tiny unified
// diffs (scripts/spa/patches/) against the legacy build — applied here with
// `git apply` so the repository never has to carry the full files twice.
function patchedSources(parts) {
  const legacyData1 = parts[1];
  const lStarts = lessonStarts(legacyData1);
  if (!lStarts.length) throw new Error("no lessons in legacy data1");
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "fde-spa-"));
  const put = (name, content) => fs.writeFileSync(path.join(work, name), content);
  put("core.js", parts[0]);
  put("data1-catalogue.js", legacyData1.slice(0, lStarts[0]));
  put("data6.js", parts[6]);
  put("data9.js", parts[9]);
  put("views1.js", parts[10]);
  put("views3.js", parts[12]);
  const patchNames = ["core", "data1-catalogue", "data6", "data9", "views1", "views3"];
  try {
    execFileSync("git", ["apply", "-p1", ...patchNames.map(p => path.join(SPA_DIR, "patches", p + ".patch"))],
      { cwd: work, stdio: "pipe" });
  } catch (err) {
    throw new Error("patch application failed: " + String(err.stderr));
  }
  const out = {};
  for (const p of patchNames) out[p] = fs.readFileSync(path.join(work, p + ".js"), "utf8");
  fs.rmSync(work, { recursive: true, force: true });
  return out;
}

// ---------------------------------------------------------------- main
function main() {
  const { parts, bridge, head } = legacyParts();
  const patched = patchedSources(parts);

  // data1 = catalogue source + legacy old-track lessons + 2026 glue + the
  // 2026 programme lesson files, course by course (fda, fdb, …)
  const catalogue = patched["data1-catalogue"];
  const legacyData1 = parts[1];
  const lStarts = lessonStarts(legacyData1);
  if (!lStarts.length) throw new Error("no lessons in legacy data1");
  const oldLessons = legacyData1.slice(lStarts[0]) + "\n";
  const glue = read(path.join(SPA_DIR, "parts/2026-glue.js"));

  const lessonFiles = [...(manifest.fdaFiles || []), ...(manifest.fdbFiles || []), ...(manifest.fdcFiles || [])];

  let data1 = catalogue + oldLessons;
  for (const e of manifest.lit1Files || []) {
    let lit1Src = read(path.resolve(SPA_DIR, e.file));
    // the source-of-record file carries an instructional header comment before
    // the first lesson() definition — strip one leading block comment so the
    // build embeds the lessons verbatim (the repo file and the trimmed part
    // file are equivalent after stripping).
    const stripped = lit1Src.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, "");
    if (stripped === lit1Src) throw new Error(e.file + ": expected a leading block comment to strip");
    data1 += rstrip(stripped) + (e.suffix ?? "\n\n");
  }
  data1 += glue;
  for (const e of lessonFiles) {
    data1 += rstrip(read(path.resolve(SPA_DIR, e.file))) + e.suffix;
  }
  const data1Chunks = splitData1(data1);

  const chunks = [
    ["01-core.js", patched["core"]],
    ...data1Chunks,
    /* Course A1 (fda), Course A2 (fdb) and Course B1 (fdc) are split into
       consecutive lesson pairs. The three B1 lessons occupy chunks 27-28,
       shifting shared data, views, bridge and Schools chunks to 29-42.
       Keep this list and manifest.chunkPlan in lockstep. */
    ["29-data2.js", parts[2]],
    ["30-data3.js", parts[3]],
    ["31-data4.js", parts[4]],
    ["32-data5.js", parts[5]],
    ["33-data6.js", patched["data6"]],
    ["34-data7.js", parts[7]],
    ["35-data8.js", parts[8]],
    ["36-data9.js", patched["data9"]],
    ["37-views1.js", patched["views1"]],
    ["38-views2.js", parts[11]],
    ["39-views3.js", patched["views3"]],
    ["40-bridge.js", bridge],
    /* The Schools section (December 2026 restructure): the 18 master-curriculum
       schools from FDE_Programme_Master_Curriculum_Architecture.pdf. */
    ["41-data-schools.js", schoolsData()],
    ["42-views-schools.js", read(path.join(SPA_DIR, "parts/schools-views.js"))],
    /* The reader options control (December 2026 layout fix): one persistent
       Show/Hide options button on every page that has option panels. The
       matching CSS travels in parts/layout.css, injected into the shell. */
    ["43-ui-options.js", read(path.join(SPA_DIR, "parts/ui-options.js"))],
  ];

  const names = chunks.map(c => c[0]);
  const plan = Object.keys(manifest.chunkPlan);
  if (JSON.stringify(names) !== JSON.stringify(plan)) {
    throw new Error("chunk plan mismatch between manifest and built chunks:\nbuilt: " + names.join(", ") + "\nplan:  " + plan.join(", "));
  }
  if (JSON.stringify(names) !== JSON.stringify([...names].sort())) {
    throw new Error("chunk numbering is not monotonic: " + names.join(", "));
  }

  // write + syntax-check every chunk
  fs.mkdirSync(APP, { recursive: true });
  for (const f of fs.readdirSync(APP)) fs.unlinkSync(path.join(APP, f));
  for (const [name, content] of chunks) {
    fs.writeFileSync(path.join(APP, name), rstrip(content) + "\n");
    execFileSync("node", ["--check", path.join(APP, name)], { stdio: "pipe" });
  }

  // shell (document skeleton from the legacy build; the script blocks are
  // replaced by the chunk tags). The December 2026 reader layout fix rides in
  // as extra CSS injected at the end of the shell's single <style> block, so
  // the committed parts/layout.css stays the source of truth.
  if (!head.includes("</body>")) throw new Error("legacy head has no </body>");
  const layoutCss = read(path.join(SPA_DIR, "parts/layout.css"));
  const styledHead = head.replace("</style>",
    "\n/* ===== reader layout + option panels (December 2026) — scripts/spa/parts/layout.css ===== */\n" + layoutCss + "\n</style>");
  const tags = names.map(f => `<script src="app/${f}"></script>`).join("\n");
  const shell = styledHead.replace("</body>", tags + "\n</body>");
  fs.writeFileSync(path.join(PUB, "index.html"), shell);

  // sanity
  const fdCount = (data1.match(/id: "fd[a-z]+-\d+"/g) || []).length;
  if (fdCount !== lessonFiles.length) throw new Error(`fd lesson count ${fdCount} != manifest ${lessonFiles.length}`);
  console.log("SPA deployment built:");
  for (const [name, content] of chunks) console.log(`  app/${name.padEnd(34)} ${String(Math.floor(content.length / 1024)).padStart(4)} KB`);
  console.log(`  public/index.html (shell) ${Math.floor(shell.length / 1024)} KB`);
  console.log(`  fd lessons embedded: ${fdCount} (${(manifest.fdaFiles || []).length} fda + ${(manifest.fdbFiles || []).length} fdb + ${(manifest.fdcFiles || []).length} fdc) | chunks: ${chunks.length} | all syntax-checked`);
}

main();
