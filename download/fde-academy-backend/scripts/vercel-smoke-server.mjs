// scripts/vercel-smoke-server.mjs — black-box harness for the Vercel
// function entry: runs the REAL api/index.js handler behind a plain Node
// listener so the test suite can exercise it over HTTP with VERCEL=1 set in
// the child environment. Lives in scripts/ on purpose: node --test executes
// EVERY file under test/ as a test file, and this server never exits on its
// own — in test/ it would hang the whole suite.
//
// Env switches (set by the spawning test):
//   SMOKE_SEED=1     seed the real curriculum before listening (dev mode)
import http from "node:http";
import handler from "../api/index.js";

if (process.env.SMOKE_SEED === "1") {
  const { seed } = await import("../src/db/seed.js");
  await seed();
}

const server = http.createServer(handler);
server.listen(0, "127.0.0.1", () => {
  process.stdout.write(`PORT=${server.address().port}\n`);
});

// Die deterministically on SIGTERM regardless of runtime flags inherited via
// NODE_OPTIONS (instrumented environments can swallow the default handler).
process.on("SIGTERM", () => process.exit(0));
