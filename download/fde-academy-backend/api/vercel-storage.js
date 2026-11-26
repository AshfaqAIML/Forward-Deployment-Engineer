// api/vercel-storage.js — private file storage on a read-only filesystem.
// Vercel bundles the repo's storage/ directory into the function (see
// includeFiles in vercel.json), but the bundle is read-only: downloads need
// a readable copy in a writable location, and CMS uploads need somewhere to
// land. Once per instance the bundled tree is copied to the writable dir
// (default /tmp/fde-storage, set by vercel-env.js). Consequences, by design:
//   * seeded book editions ship with the deployment and always download;
//   * CMS uploads live only until the instance recycles (documented in
//     docs/DEPLOYMENT.md §9c — persistent uploads need Render/Railway or a
//     blob store).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Where the bundled storage/ directory may live inside the function bundle,
// in the order @vercel/node layouts are known to produce: next to api/ (the
// project root), the runtime cwd, and the Lambda task root.
const CANDIDATES = [
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "storage"),
  path.join(process.cwd(), "storage"),
  "/var/task/storage",
];

export function findBundledStorage(candidates = CANDIDATES) {
  return candidates.find((dir) => {
    try { return fs.statSync(dir).isDirectory(); } catch { return false; }
  }) || null;
}

export async function ensureRuntimeStorage({
  isVercel = Boolean(process.env.VERCEL),
  bundled = findBundledStorage(),
  target = process.env.FDE_STORAGE_DIR,
  log = console.warn,
} = {}) {
  if (!isVercel) return { skipped: "not-vercel" };
  if (!target) return { skipped: "no-target" };
  fs.mkdirSync(target, { recursive: true });
  if (!bundled) {
    log("vercel-storage: bundled storage/ not found — book downloads will 404 until includeFiles (vercel.json) ships storage/**");
    return { skipped: "no-bundled-storage", target };
  }
  // force: false keeps anything already written by a warm instance, so this
  // is idempotent per instance and never clobbers CMS uploads.
  await fs.promises.cp(bundled, target, { recursive: true, force: false });
  return { copied: true, bundled, target };
}
