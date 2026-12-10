#!/usr/bin/env python3
"""Chapter A1-C06 integration check: the two data1 sources must carry the same
18 fda lessons, identical in content.
  source A: scripts/web/data1.js              (seed + document editions + single-file build)
  source B: the deployed data1 chunks 02..12  (the scripts/spa/build.mjs assembly)
Both are loaded in a bare vm context (FDE.term stubbed); the global LESSONS
array that lesson() fills is the comparison surface."""
import json, subprocess, sys

BASE = "/home/z/my-project"

node_script = r"""
const vm = require("vm"), fs = require("fs"), path = require("path");
const mode = process.argv[1];
const ctx = vm.createContext({ console, FDE: { term: (k, l) => ({ k, l }), DATA: null } });
if (mode === "web") {
  vm.runInContext(fs.readFileSync("/home/z/my-project/scripts/web/data1.js", "utf8"), ctx, { filename: "data1.js" });
} else {
  // the deployed edition's data1 chunks (02 catalogue .. 12 fda-17-18), executed
  // as one concatenated script exactly as the browser's <script> tags share scope
  const dir = "/home/z/my-project/download/fde-academy-backend/public/app";
  const files = fs.readdirSync(dir).filter(f => /^0[2-9]|^1[0-2]-/.test(f) && f.endsWith(".js")).sort();
  if (files.length !== 11) throw new Error("expected chunks 02..12, got: " + files.join(","));
  const src = files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("\n;\n");
  vm.runInContext(src, ctx, { filename: "app-data1-combined.js" });
}
const L = vm.runInContext("LESSONS", ctx);
const fda = L.filter(l => /^fda-\d+$/.test(l.id)).sort((a, b) => parseInt(a.id.slice(4)) - parseInt(b.id.slice(4)));
console.log(JSON.stringify(fda));
"""

def fda_from(mode):
    r = subprocess.run(["node", "-e", node_script, mode],
                       capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"node failed for {mode}:\n{r.stderr[:800]}")
    return {l["id"]: l for l in json.loads(r.stdout)}

web = fda_from("web")
app = fda_from("app")
print("web fda lessons:", len(web), "| deployed fda lessons:", len(app))
if set(web) != set(app):
    sys.exit(f"lesson id sets differ: web-only {set(web)-set(app)}, app-only {set(app)-set(web)}")
mismatches = [i for i in web if json.dumps(web[i], sort_keys=True) != json.dumps(app[i], sort_keys=True)]
if mismatches:
    sys.exit(f"lesson content differs: {mismatches}")
print("all", len(web), "fda lessons identical in both data1 sources (id, title, minutes, objectives, blocks, quiz)")
print("RESULT: SOURCES IN SYNC")
