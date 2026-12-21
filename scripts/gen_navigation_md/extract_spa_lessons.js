// Extract fda/fdb/fdc lessons from the SPA app data files (the authoritative,
// uncorrupted content source) by running them in a sandboxed context.
// Files 04-28 contain the School A / School B lesson payloads.
const fs = require("fs"), vm = require("vm"), path = require("path");
const APP = "/tmp/fde-push/download/fde-academy-backend/public/app";
const files = fs.readdirSync(APP).filter(f => /^(0[4-9]|1\d|2[0-8])-(fda|fdb|fdc)-.*\.js$/.test(f)).sort();
const lessons = [];
const noop = () => "";
const sandbox = {
  FDE: new Proxy({ term: (k, l) => (l || k.replace(/-/g, " ")) }, {
    get(t, p) { if (p in t) return t[p]; return noop; } }),
  T: (k, l) => (l || k.replace(/-/g, " ")),
  lesson: l => lessons.push(l),
  syllabus: () => {},
  console, JSON, Math, Date, String, Number, Array, Object,
};
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
vm.createContext(sandbox);
for (const f of files) {
  try {
    vm.runInContext(fs.readFileSync(path.join(APP, f), "utf8"), sandbox, { filename: f });
  } catch (e) {
    console.error("FAILED", f, e.message);
    process.exit(1);
  }
}
console.log(JSON.stringify(lessons));
