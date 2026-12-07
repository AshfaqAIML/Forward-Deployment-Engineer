// course1_book_lib.js — data loading, global renumbering and figure inventory
// for the FDE Academy Course 1 single-volume course book.
//
// The chapter data was authored module-by-module, so its cross-references are
// module-local ("Chapter 3" inside Module 4 = the book's Chapter 19) and its
// figure labels are module-scoped ("Figure 2.6" = Module 2's 6th figure).
// A single book needs one global sequence, so every string is passed through
// a renumber pass before it reaches the document builder.

const fs = require("fs");
const path = require("path");

const ROOT = "/home/z/my-project";
const DATA_DIR = path.join(ROOT, "scripts", "curriculum_data");
const ASSETS = path.join(ROOT, "scripts", "assets");

// Global chapter number = local chapter + OFFSET[module]
const OFFSET = { 1: 0, 2: 5, 3: 11, 4: 16, 5: 23, 6: 31 };

const MODULES = [
  { no: 1, nCh: 5, prefix: "lit1_ch", title: "Getting to Know Computers",
    abstract: "Module 1 removes the mystery. You learn what a computer actually is, why people use them, how one works inside, the four jobs every computer does — input, processing, output and storage — and the different shapes computers come in, from phones in a pocket to servers in a warehouse. By the end of the module, the machine on your desk is a familiar tool, not a sealed box." },
  { no: 2, nCh: 6, prefix: "lit1_m2_ch", title: "Understanding Computer Hardware",
    abstract: "Module 2 names the physical parts. You meet the CPU (the brain), RAM (the working desk), the drives that remember everything when the power goes off, the devices that read your keystrokes and show you results, and the ports and cables that join it all together. Each chapter adds one group of parts, and every part is explained through a picture of what it physically does." },
  { no: 3, nCh: 5, prefix: "lit1_m3_ch", title: "Understanding Software",
    abstract: "Module 3 opens the other half of the machine: the instructions. You learn what software is, the difference between system software and application software, what an operating system actually does, how Windows and Linux approach the same job in different ways, and how to install, update and remove programs safely." },
  { no: 4, nCh: 7, prefix: "lit1_m4_ch", title: "Working with Files and Folders",
    abstract: "Module 4 is the everyday craft: your files. You learn what a file is, what folders are for, how to create and organise them, why names and extensions matter, how to copy, move, rename and delete safely, how to read a file path like a street address, and how backups and recovery protect the work you cannot afford to lose." },
  { no: 5, nCh: 8, prefix: "lit1_m5_ch", title: "Understanding the Internet",
    abstract: "Module 5 explains the internet as it really is: computers passing letters to each other until a letter finds its machine. You learn the difference between the internet and the web, what browsers do, how to read web addresses, how to search well, how uploading and downloading work, how email behaves, and how cloud storage lets two people share one page." },
  { no: 6, nCh: 7, prefix: "lit1_m6_ch", title: "Digital Safety and Productivity",
    abstract: "Module 6 gives you the two habits that mark a professional: calm safety and everyday productivity. You learn to build strong passwords, use two-factor authentication, recognise scams and phishing, protect personal information, install and update software safely, work with digital documents and the tools that make them, and take a first, gentle look at the command line." },
];

// ---------------------------------------------------------------- figure inventory
// Walk every module's lessons in document order; each lesson carries at most
// one figure. Old labels: Module 1 is chapter-scoped ("Figure 3.2" = chapter 3,
// 2nd figure); Modules 2-6 are module-scoped ("Figure 2.6" = module 2's 6th
// figure). New labels are global and chapter-scoped: "Figure <globalCh>.<idx>".
function buildInventory() {
  const inv = {};           // module -> [{ch, idx, file, oldLabel}]
  const dicts = {};         // module -> { oldLabel: newLabel }
  for (const M of MODULES) {
    inv[M.no] = [];
    for (let ch = 1; ch <= M.nCh; ch++) {
      const D = loadRaw(M.no, ch);
      let idx = 0;
      for (const L of D.lessons || []) {
        if (L.figure) {
          idx++;
          const m = (L.figure.caption || "").match(/Figure\s+(\d+\.\d+)/);
          inv[M.no].push({ ch, idx, file: L.figure.file, oldLabel: m ? `Figure ${m[1]}` : null });
        }
      }
    }
    dicts[M.no] = {};
    for (const f of inv[M.no]) {
      if (!f.oldLabel) throw new Error(`figure without label in m${M.no}ch${f.ch}: ${f.file}`);
      const newLabel = `Figure ${f.ch + OFFSET[M.no]}.${f.idx}`;
      if (dicts[M.no][f.oldLabel] && dicts[M.no][f.oldLabel] !== newLabel) {
        throw new Error(`duplicate old figure label in m${M.no}: ${f.oldLabel}`);
      }
      dicts[M.no][f.oldLabel] = newLabel;
    }
  }
  return { inv, dicts };
}

// ---------------------------------------------------------------- raw loading
const _rawCache = {};
function loadRaw(mod, ch) {
  const key = `${mod}-${ch}`;
  if (_rawCache[key]) return _rawCache[key];
  const M = MODULES.find((m) => m.no === mod);
  const parts = ["a", "b", "c", "d", "e"]
    .map((p) => `${M.prefix}${ch}_content_${p}.js`)
    .filter((f) => fs.existsSync(path.join(DATA_DIR, f)));
  if (!parts.length) throw new Error(`no data files for m${mod}ch${ch}`);
  const D = parts.map((f) => require(path.join(DATA_DIR, f))).reduce((acc, d) => ({
    ...acc, ...d,
    worked: [...(acc.workedExamples || acc.worked || []), ...(d.workedExamples || d.worked || [])],
    lessons: [...(acc.lessons || []), ...(d.lessons || [])],
    answers: [...(acc.answers || []), ...(d.answers || [])],
  }), {});
  // old-schema aliases (Round 15 Ch1)
  if (D.introduction && !D.intro) D.intro = { para: D.introduction[0], para2: D.introduction[1], para3: D.introduction[2] };
  if (D.practicalApplication && !D.practical) D.practical = D.practicalApplication;
  if (D.commonMistakes && !D.mistakes) D.mistakes = D.commonMistakes;
  if (D.visualLearning && !D.visual) D.visual = D.visualLearning;
  if (D.engineeringConnection && !D.engineering) D.engineering = D.engineeringConnection;
  if (D.guidedPractice && !D.guided) D.guided = D.guidedPractice;
  for (const g of D.guided || []) if (!g.rows && g.exampleRow) g.rows = [g.exampleRow];
  _rawCache[key] = D;
  return D;
}

// ---------------------------------------------------------------- renumbering
const CHAP_RE = /\b([Cc]hapters?)\s+(\d+)(\s*(?:and|to|\u2013|-)\s*)(\d+)?/g;
const FIG_RE = /\b([Ff]igure)s?\s+(\d+\.\d+)/g;

function makeRenumber(mod, dicts) {
  const off = OFFSET[mod];
  const mapCh = (n) => (mod === 6 && +n === 8 ? 31 : +n + off);
  return function renumber(value) {
    if (typeof value === "string") {
      let out = value.replace(FIG_RE, (m, word, label) => {
        const key = `Figure ${label}`;
        let nu = null;
        if (mod === 1) nu = dicts[1][key];                      // chapter-scoped
        else {
          const refMod = +label.split(".")[0];                  // module-scoped (own or foreign)
          nu = dicts[refMod] ? dicts[refMod][key] : null;
        }
        if (!nu) return m;                                      // leave unknown labels alone
        return word === "figure" ? "figure " + nu.slice(7) : nu;
      });
      out = out.replace(CHAP_RE, (m, word, n1, conn, n2) => {
        const g1 = mapCh(n1);
        if (n2 !== undefined && n2 !== "") return `${word} ${g1}${conn}${mapCh(n2)}`;
        return `${word} ${g1}`;
      });
      return out;
    }
    if (Array.isArray(value)) return value.map(renumber);
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = renumber(v);
      return out;
    }
    return value;
  };
}

// ---------------------------------------------------------------- public API
function chapterTitle(D) {
  let t = D.meta.chapter || D.meta.coverTitle || "";
  t = t.replace(/^Chapter\s+\d+\s*\u2014\s*/, "").trim();
  return t;
}

function loadChapter(mod, ch, dicts) {
  const D = loadRaw(mod, ch);
  const renumber = makeRenumber(mod, dicts);
  const R = renumber(D);
  return R;
}

function loadSyllabus() {
  return require(path.join(DATA_DIR, "school_a_lit1_syllabus.js"));
}

module.exports = { ROOT, ASSETS, OFFSET, MODULES, buildInventory, loadChapter, chapterTitle, loadSyllabus, loadRaw };
