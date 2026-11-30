// scripts/run-built-func.mjs — invoke the exact built Vercel function
// artifact (.vercel/output/functions/api/index.func) the way the platform
// does: module load, then a handler call, capturing everything the process
// prints. Usage: node scripts/run-built-func.mjs [--node /path/to/node22]
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const args = process.argv.slice(2);
let nodeBin = process.execPath;
if (args[0] === "--node") { nodeBin = args[1]; args.splice(0, 2); }

const funcDir = path.resolve(".vercel/output/functions/api/index.func");
const script = `
const mod = await import("./api/index.js");
console.log("[module loaded]");
const handler = mod.default;
const res = {
  headersSent: false, headers: {}, statusCode: 0, body: "",
  setHeader(k, v) { this.headers[k] = String(v); },
  writeHead(c, h) { this.statusCode = c; this.headersSent = true; Object.assign(this.headers, h || {}); },
  end(b) { if (b !== undefined) this.body = String(b); this.done = true; },
};
await handler({ url: "/api/v1/health", method: "GET", headers: {} }, res);
console.log("[handler status]", res.statusCode);
console.log("[handler body]", res.body.slice(0, 400));
`;

const out = spawnSync(nodeBin, ["--input-type=module", "-e", script], {
  cwd: funcDir,
  env: { ...process.env, VERCEL: "1", NODE_ENV: "production", FDE_JWT_SECRET: "", DATABASE_URL: "" },
  encoding: "utf8",
  timeout: 30000,
});
console.log("--- stdout ---");
console.log(out.stdout || "(empty)");
console.log("--- stderr ---");
console.log(out.stderr || "(empty)");
console.log("--- exit:", out.status, out.error ? String(out.error) : "");
