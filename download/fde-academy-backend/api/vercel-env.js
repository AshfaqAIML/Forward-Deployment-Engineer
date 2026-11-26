// api/vercel-env.js — Vercel-specific environment defaults. MUST be imported
// BEFORE anything that loads src/config.js: config reads process.env at
// module-load time, and static ESM imports evaluate in order, so a
// side-effecting import placed first runs before config.js is evaluated.
export function applyVercelEnvDefaults(env = process.env) {
  if (!env.VERCEL) return false;
  // The function filesystem is read-only except /tmp, so private storage
  // defaults to a writable per-instance dir there (filled from the bundled
  // copy by vercel-storage.js). An explicit FDE_STORAGE_DIR always wins.
  if (!env.FDE_STORAGE_DIR) env.FDE_STORAGE_DIR = "/tmp/fde-storage";
  return true;
}
applyVercelEnvDefaults();
