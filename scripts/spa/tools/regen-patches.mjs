#!/usr/bin/env node
// regen-patches.mjs — regenerate the data1-catalogue and data6 patches after
// editing scripts/web/data1.js / data6.js, keeping the one-component a/b path
// shape the build applies with `git apply -p1`.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SPA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = path.resolve(SPA, "../..");
const manifest = JSON.parse(fs.readFileSync(path.join(SPA, "manifest.json"), "utf8"));
const { sha, path: legacyPath, expectedParts } = manifest.legacy;
const html = execFileSync("git", ["show", `${sha}:${legacyPath}`],
  { encoding: "utf8", maxBuffer: 32 * 1024 * 1024, cwd: ROOT });

const styleEnd = html.indexOf("</style>");
const s1 = html.indexOf("<script>\n", styleEnd);
const e1 = html.indexOf("</script>", s1);
const bundle = html.slice(s1 + "<script>\n".length, e1);
const SEP = "\n;\n";
const parts = bundle.split(SEP);
if (parts.length !== expectedParts) throw new Error(`legacy split gave ${parts.length} parts`);

const lessonStarts = src => {
  const out = []; const re = /^lesson\(\{/gm; let m;
  while ((m = re.exec(src))) out.push(m.index);
  return out;
};

// ONLY data6 (and future same-shape parts) regenerates from scripts/web/.
// data1-catalogue must NOT be regenerated here: the December 2026 restructure
// changes (groupLabel, Course A-G labels) live ONLY in the patch, not in
// scripts/web/data1.js (the single-file edition keeps the pre-restructure
// catalogue deliberately). Edit data1-catalogue.patch directly instead.
const targets = [
  { patch: "data6", legacy: parts[6], web: "scripts/web/data6.js", slice: false },
];

for (const t of targets) {
  fs.writeFileSync(`/tmp/legacy-${t.patch}.js`, t.legacy);
  let web = fs.readFileSync(path.join(ROOT, t.web), "utf8");
  // data1's web file carries the catalogue + all lessons; the patch covers the
  // catalogue only (everything before the first lesson definition)
  if (t.slice) web = web.slice(0, lessonStarts(web)[0]);
  fs.writeFileSync(`/tmp/new-${t.patch}.js`, web);
  let diff;
  try {
    diff = execFileSync("diff", ["-u", `/tmp/legacy-${t.patch}.js`, `/tmp/new-${t.patch}.js`], { encoding: "utf8" });
  } catch (err) {
    // diff exits 1 when the files differ — which is the expected outcome
    if (err.status !== 1 || !err.stdout) throw err;
    diff = err.stdout;
  }
  // reshape headers to the one-component form the build expects
  const fixed = diff
    .replace(`--- /tmp/legacy-${t.patch}.js`, `--- legacy/${t.patch}.js`)
    .replace(`+++ /tmp/new-${t.patch}.js`, `+++ new/${t.patch}.js`);
  const outPath = path.join(SPA, "patches", `${t.patch}.patch`);
  fs.writeFileSync(outPath, fixed);
  console.log(`regenerated patches/${t.patch}.patch (${fixed.split("\n").length} lines)`);
}
