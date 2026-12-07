// test/vercel.test.js — the Vercel serverless adapter (api/): environment
// defaults applied before config loads, the storage bootstrap that copies
// the read-only bundle to a writable dir, the fallback path forwarding, and
// a black-box run of the real function entry in a child process with
// VERCEL=1 (register → book download → single-use token, the flows Vercel
// will actually serve).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { applyVercelEnvDefaults } from "../api/vercel-env.js";
import { findBundledStorage, ensureRuntimeStorage } from "../api/vercel-storage.js";
import { forwardOriginalPath } from "../api/index.js";

const HERE = path.dirname(new URL(import.meta.url).pathname);

/* ---------- unit: environment defaults ---------- */

test("applyVercelEnvDefaults moves storage to /tmp only on Vercel", () => {
  const env = { VERCEL: "1" };
  assert.equal(applyVercelEnvDefaults(env), true);
  assert.equal(env.FDE_STORAGE_DIR, "/tmp/fde-storage");
});

test("applyVercelEnvDefaults never overrides an explicit storage dir", () => {
  const env = { VERCEL: "1", FDE_STORAGE_DIR: "/data/storage" };
  applyVercelEnvDefaults(env);
  assert.equal(env.FDE_STORAGE_DIR, "/data/storage");
});

test("applyVercelEnvDefaults is a no-op off Vercel", () => {
  const env = {};
  assert.equal(applyVercelEnvDefaults(env), false);
  assert.equal("FDE_STORAGE_DIR" in env, false);
});

/* ---------- unit: storage bootstrap ---------- */

function fixtureBundled() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fde-bundled-"));
  fs.mkdirSync(path.join(dir, "books"), { recursive: true });
  fs.writeFileSync(path.join(dir, "books", "alg_v1.doc"), "bundled-alg-edition");
  return dir;
}

test("findBundledStorage returns the first existing candidate or null", () => {
  const a = fixtureBundled();
  assert.equal(findBundledStorage([path.join(a, "nope"), a]), a);
  assert.equal(findBundledStorage([path.join(a, "nope")]), null);
});

test("ensureRuntimeStorage copies the bundled tree to the writable target", async () => {
  const bundled = fixtureBundled();
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "fde-target-"));
  const out = await ensureRuntimeStorage({ isVercel: true, bundled, target });
  assert.deepEqual(out, { copied: true, bundled, target });
  assert.equal(fs.readFileSync(path.join(target, "books", "alg_v1.doc"), "utf8"), "bundled-alg-edition");
});

test("ensureRuntimeStorage never clobbers files a warm instance already wrote", async () => {
  const bundled = fixtureBundled();
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "fde-target-"));
  fs.mkdirSync(path.join(target, "books"), { recursive: true });
  fs.writeFileSync(path.join(target, "books", "alg_v1.doc"), "cms-uploaded-newer");
  await ensureRuntimeStorage({ isVercel: true, bundled, target });
  assert.equal(fs.readFileSync(path.join(target, "books", "alg_v1.doc"), "utf8"), "cms-uploaded-newer");
});

test("ensureRuntimeStorage warns and continues when the bundle is missing", async () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "fde-target-"));
  const warnings = [];
  const out = await ensureRuntimeStorage({
    isVercel: true, bundled: null, target, log: (m) => warnings.push(m),
  });
  assert.equal(out.skipped, "no-bundled-storage");
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /includeFiles/);
  assert.ok(fs.statSync(target).isDirectory()); // still writable for uploads
});

test("ensureRuntimeStorage skips entirely off Vercel", async () => {
  const out = await ensureRuntimeStorage({ isVercel: false, bundled: fixtureBundled(), target: "/unused" });
  assert.equal(out.skipped, "not-vercel");
});

/* ---------- unit: fallback path forwarding ---------- */

test("forwardOriginalPath rebuilds the original URL, keeping other query params", () => {
  const req = { url: "/api/index?__fde_path=%2Fapi%2Fv1%2Fhealth&probe=1" };
  forwardOriginalPath(req);
  assert.equal(req.url, "/api/v1/health?probe=1");
});

test("forwardOriginalPath leaves a trailing-question-free URL when alone", () => {
  const req = { url: "/api/index?__fde_path=%2Fapi%2Fv1%2Fauth%2Flogin" };
  forwardOriginalPath(req);
  assert.equal(req.url, "/api/v1/auth/login");
});

test("forwardOriginalPath is a no-op without the parameter", () => {
  const req = { url: "/api/v1/health?x=1" };
  forwardOriginalPath(req);
  assert.equal(req.url, "/api/v1/health?x=1");
});

test("the api entry's module graph is require()-able (no top-level await)", async () => {
  // The Vercel serverless launcher loads the built handler with require().
  // require() of an ESM graph containing ANY module-scope await throws
  // ERR_REQUIRE_ASYNC_MODULE, which surfaces as a bare
  // 500 FUNCTION_INVOCATION_FAILED on every request — no JSON body, no
  // diagnosis. The smoke-server child loads the graph via import(), which
  // tolerates TLA, so this regression needs the launcher's own load path:
  // spawn plain `node -e "require(...)'"` and require() the entry from a
  // CommonJS wrapper in a child process.
  const probe = spawn(process.execPath, [
    "--input-type=commonjs", "-e",
    `require(${JSON.stringify(path.resolve(HERE, "../api/index.js"))}).catch?.(() => {});`
 + "\nprocess.stdout.write('REQUIRED_OK');",
  ], { env: { ...process.env, NODE_OPTIONS: "" }, stdio: ["ignore", "pipe", "inherit"] });
  let stdout = "";
  probe.stdout.on("data", (c) => { stdout += c; });
  const code = await new Promise((resolve) => {
    probe.on("error", resolve);
    probe.on("exit", (c) => resolve(c));
  });
  // ERR_REQUIRE_ASYNC_MODULE fails the process before REQUIRED_OK prints.
  assert.equal(stdout.includes("REQUIRED_OK"), true,
    `require() of api/index.js failed (exit ${code}) — module graph has top-level await`);
});

/* ---------- black-box: the real function entry with VERCEL=1 ---------- */

const VERCEL_STORAGE = "/tmp/fde-storage";

function startChild(extraEnv) {
  const child = spawn(process.execPath, ["scripts/vercel-smoke-server.mjs"], {
    cwd: HERE === "." ? process.cwd() : path.resolve(HERE, ".."),
    // NODE_OPTIONS is deliberately blanked: children must behave like plain
    // node (inherited inspector/test instrumentation can swallow SIGTERM and
    // collide on debug ports under the full suite).
    env: { ...process.env, NODE_OPTIONS: "", FDE_LOG_LEVEL: "error", FDE_AI_PROVIDER: "stub", ...extraEnv },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (c) => { stderr += c; });
  const port = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("child never reported a port\n" + stderr)), 60000);
    child.stdout.on("data", (chunk) => {
      const m = String(chunk).match(/PORT=(\d+)/);
      if (m) { clearTimeout(timer); resolve(Number(m[1])); }
    });
    child.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`child exited early (${code})\n${stderr}`));
    });
  });
  return { child, port, stderr: () => stderr };
}

// Graceful stop with a hard backstop: SIGTERM, then SIGKILL after 2 s.
async function stopChild(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  child.kill("SIGTERM");
  await new Promise((resolve) => {
    const killTimer = setTimeout(() => { try { child.kill("SIGKILL"); } catch {} }, 2000);
    child.once("exit", () => { clearTimeout(killTimer); resolve(); });
  });
}

async function call(base, method, url, { body, token } = {}) {
  const res = await fetch(base + url, {
    method,
    headers: {
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { json = { raw: text }; }
  return { status: res.status, json, headers: res.headers, bytes: Buffer.from(text) };
}

test("VERCEL=1 end-to-end: env defaults, writable storage, API, downloads", async () => {
  fs.rmSync(VERCEL_STORAGE, { recursive: true, force: true });
  const { child, port, stderr } = startChild({ VERCEL: "1", SMOKE_SEED: "1" });
  try {
    const base = `http://127.0.0.1:${await port}`;

    // Path exactly as the request.path transform delivers it (normal mode).
    const health = await call(base, "GET", "/api/v1/health");
    assert.equal(health.status, 200);
    assert.equal(health.json.ok, true);
    assert.ok(health.headers.get("x-request-id"));

    // Fallback mode: plain rewrite passing __fde_path (path rebuilt by the adapter).
    const forwarded = await call(base, "GET", "/api/index?__fde_path=%2Fapi%2Fv1%2Fhealth&x=2");
    assert.equal(forwarded.status, 200);
    assert.equal(forwarded.json.ok, true);

    // The storage default from vercel-env.js kicked in and is populated.
    assert.ok(fs.statSync(path.join(VERCEL_STORAGE, "books", "alg_v1.doc")).size > 0);

    // A real user flow through the function entry.
    const email = `vercel${Date.now()}@t.io`;
    const reg = await call(base, "POST", "/api/v1/auth/register", {
      body: { email, password: "Password123", displayName: "Vercel Tester" },
    });
    assert.equal(reg.status, 201);
    const token = reg.json.accessToken;

    const issue = await call(base, "POST", "/api/v1/books/alg/downloads", { token, body: {} });
    assert.equal(issue.status, 201);
    assert.equal(issue.json.filename, "alg_FDE_Academy_v1.doc");

    const dl = await call(base, "GET", issue.json.downloadUrl, { token });
    assert.equal(dl.status, 200);
    assert.equal(dl.headers.get("content-type"), "application/msword");
    assert.match(dl.headers.get("content-disposition") || "", /attachment/);
    assert.ok(dl.bytes.length > 0);
    // The checksum the DB recorded matches the bytes actually served.
    assert.equal(
      crypto.createHash("sha256").update(dl.bytes).digest("hex"),
      dl.headers.get("x-checksum-sha256"),
    );

    // Single-use download tokens stay single-use through the adapter.
    const replay = await call(base, "GET", issue.json.downloadUrl, { token });
    assert.equal(replay.status, 403);
  } finally {
    await stopChild(child);
    fs.rmSync(VERCEL_STORAGE, { recursive: true, force: true });
    if (child.exitCode && child.exitCode !== 0 && child.exitCode !== null) {
      assert.fail("smoke child failed: " + stderr());
    }
  }
});

test("production misconfiguration surfaces as a JSON 500, not a hang", async () => {
  const { child, port } = startChild({
    VERCEL: "1",
    NODE_ENV: "production",
    FDE_JWT_SECRET: "smoke-secret-0123456789abcdef0123456789abcdef",
    DATABASE_URL: "",
    SMOKE_SEED: "",
  });
  try {
    const base = `http://127.0.0.1:${await port}`;
    const res = await call(base, "GET", "/api/v1/health");
    assert.equal(res.status, 500);
    assert.equal(res.json.error.code, "vercel_boot_failed");
    assert.match(res.json.error.message, /DATABASE_URL/);
  } finally {
    await stopChild(child);
    fs.rmSync(VERCEL_STORAGE, { recursive: true, force: true });
  }
});

test("missing FDE_JWT_SECRET is reported by the JSON 500, not a module-load crash", async () => {
  // The exact Vercel condition that used to kill the function process at
  // import time (500 FUNCTION_INVOCATION_FAILED with no diagnosable body):
  // NODE_ENV=production and an empty secret. config must still load, and
  // buildApp must refuse to boot with the variable named in the JSON body.
  const { child, port } = startChild({
    VERCEL: "1",
    NODE_ENV: "production",
    FDE_JWT_SECRET: "",
    DATABASE_URL: "postgresql://placeholder-not-contacted",
    SMOKE_SEED: "",
  });
  try {
    const base = `http://127.0.0.1:${await port}`;
    const res = await call(base, "GET", "/api/v1/health");
    assert.equal(res.status, 500);
    assert.equal(res.json.error.code, "vercel_boot_failed");
    assert.match(res.json.error.message, /FDE_JWT_SECRET/);
  } finally {
    await stopChild(child);
    fs.rmSync(VERCEL_STORAGE, { recursive: true, force: true });
  }
});
