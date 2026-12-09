// src/routes/static.js — serves the bundled single-page frontend from the
// backend origin. One process = the whole production website: the app shell
// and the API share an origin, so the browser needs no CORS exceptions and
// the download token flow stays first-party.
//
// The SPA ships in two editions from the same sources (scripts/web/build.py):
// a single-file edition (everything inlined) and a split deployment — a slim
// index.html shell plus the JS parts as individual cacheable files under
// public/app/. The split edition is what this server and Vercel serve; the
// route below exposes the /app/* files. Classic <script src> tags execute in
// document order, so the numbered chunk filenames ARE the load order.
import fs from "node:fs";
import path from "node:path";

export function registerStaticRoutes(router, cfg) {
  const file = cfg.staticFile;
  const publicDir = path.dirname(file);
  const appDir = path.join(publicDir, "app");

  const readIndex = () => {
    try {
      return fs.readFileSync(file, "utf8");
    } catch (err) {
      return null;
    }
  };

  // Startup check: log once whether the frontend is bundled (deployments
  // that serve the SPA from a CDN can point FDE_STATIC_FILE at it or drop it).
  let bundled = false;
  try {
    bundled = fs.existsSync(file);
  } catch {}

  router.get("/", async (ctx) => {
    // The SPA shell must always revalidate so deploys are picked up
    // immediately (the page itself never changes between deploys).
    ctx.res.setHeader("Cache-Control", "no-cache");
    if (!bundled) {
      return {
        status: 200,
        body: { ok: true, service: "fde-academy-backend", frontend: "not bundled — set FDE_STATIC_FILE", docs: "GET /api/v1/health" },
      };
    }
    const html = readIndex();
    if (html === null) {
      return { status: 503, body: { error: { code: "frontend_unavailable", message: "frontend file missing" } } };
    }
    return html;
  }, { public: true, body: false });

  router.get("/index.html", async (ctx) => {
    ctx.res.setHeader("Cache-Control", "no-cache");
    return readIndex() ?? "";
  }, { public: true, body: false });

  // Split-edition chunks: /app/<name>.js served straight from public/app/.
  // The strict filename pattern (no slashes, no traversal) plus the
  // resolved-path containment check keep this safe; the router renders
  // plain strings as text/plain, which classic scripts execute fine
  // (only module scripts enforce a JS MIME type).
  router.get("/app/:name", async (ctx) => {
    const name = String(ctx.params.name || "");
    if (!/^[A-Za-z0-9._-]+\.js$/.test(name) || name.includes("..")) {
      return { status: 404, body: { error: { code: "not_found", message: "no such asset" } } };
    }
    const full = path.resolve(appDir, name);
    if (!full.startsWith(appDir + path.sep)) {
      return { status: 404, body: { error: { code: "not_found", message: "no such asset" } } };
    }
    let body;
    try {
      body = fs.readFileSync(full, "utf8");
    } catch {
      return { status: 404, body: { error: { code: "not_found", message: "no such asset" } } };
    }
    ctx.res.setHeader("Cache-Control", "no-cache");
    return body;
  }, { public: true, body: false });

  return router;
}
