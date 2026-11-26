// api/index.js — Vercel serverless entry point for the FDE Academy backend.
// Vercel invokes this function for every /api/v1/* request (see vercel.json:
// a route with a request.path transform makes the function observe the
// ORIGINAL request path in req.url). The handler below assembles the exact
// same app as `npm start` — one router, one database adapter, no listener.
//
// What is different on Vercel (handled in ./vercel-env.js and
// ./vercel-storage.js; full runbook in docs/DEPLOYMENT.md §9c):
//   * the database is hosted PostgreSQL via DATABASE_URL — PGlite is
//     dev/test only, an in-memory database could never survive serverless;
//   * storage/ ships read-only in the function bundle and is copied to a
//     writable /tmp dir once per instance;
//   * NODE_ENV=production is set by Vercel, so config fail-fast rules apply
//     (missing DATABASE_URL / FDE_JWT_SECRET surfaces as a JSON 500).
import "./vercel-env.js"; // must be first: env defaults before config.js reads them
import { config } from "../src/config.js";
import { createLogger } from "../src/logger.js";
import { buildApp } from "../src/server.js";
import { ensureRuntimeStorage } from "./vercel-storage.js";

// One boot per instance: storage bootstrap, then the standard app assembly.
// getDb() keeps a module-level singleton, so concurrent requests during the
// first one share a single boot.
let boot = null;
function start() {
  if (!boot) {
    boot = (async () => {
      await ensureRuntimeStorage();
      const logger = createLogger({ level: config.logLevel, base: { component: "vercel" } });
      return buildApp(config, logger);
    })();
    boot.catch(() => { boot = null; }); // let the next request retry a failed boot
  }
  return boot;
}

// Fallback path forwarding for "plain rewrites" mode (destination "/api/index"
// with the original path passed as ?__fde_path=...). The request.path
// transform in vercel.json makes this a no-op on the default configuration;
// it stays so routing also works if the route is swapped for a simple rewrite.
export function forwardOriginalPath(req) {
  if (!req.url || !req.url.includes("__fde_path=")) return;
  const url = new URL(req.url, "http://internal");
  const forwarded = url.searchParams.get("__fde_path");
  if (!forwarded) return;
  url.searchParams.delete("__fde_path");
  req.url = forwarded + url.search;
}

export default async function handler(req, res) {
  try {
    const app = await start();
    forwardOriginalPath(req);
    await app.handler(req, res);
  } catch (err) {
    // Boot failures must surface as JSON, not a hung request: a missing
    // DATABASE_URL or FDE_JWT_SECRET is a deployment misconfiguration.
    const message = err instanceof Error ? err.message : String(err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({
        error: { code: "vercel_boot_failed", message: "The function failed to start: " + message },
      }));
    } else {
      res.end();
    }
  }
}
