// test/migrations.test.js — the migration runner: applies everything cleanly,
// is idempotent, reverts and re-applies, and detects tampering.
import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { getDb, resolveDriver } from "../src/db/index.js";
import { migrate } from "../src/db/migrate.js";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MIG = path.join(path.dirname(fileURLToPath(import.meta.url)), "../migrations");

function makeDb() {
  return {
    driver: "pglite",
    query: (sql, params = []) => pgl.query(sql, params),
    exec: (sql) => pgl.exec(sql),
    transaction: async (fn) => pgl.transaction(async tx => fn({
      query: (sql, params = []) => tx.query(sql, params), exec: (sql) => tx.exec(sql) })),
    close: async () => {},
  };
}
let pgl;

test("migrations apply, are idempotent, and create the full schema", async () => {
  pgl = new PGlite();
  const db = makeDb();
  const up = await migrate(db, "up");
  assert.equal(up.applied.length, 14);
  const again = await migrate(db, "up");
  assert.equal(again.applied.length, 0, "already-applied migrations must be skipped");
  const t = await db.query(
    `SELECT count(*)::int AS n FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE'`);
  assert.ok(t.rows[0].n >= 39, "full schema present");
  const v = await db.query(
    `SELECT count(*)::int AS n FROM information_schema.tables WHERE table_schema='public' AND table_type='VIEW'`);
  assert.equal(v.rows[0].n, 5);   // book progress, content health, download log, subject mastery, course mastery
});

test("migrations revert cleanly and can be re-applied", async () => {
  const db = makeDb();
  const down = await migrate(db, "down", 2);
  assert.equal(down.reverted.length, 2);
  const up = await migrate(db, "up");
  assert.equal(up.applied.length, 2);
  // revert EVERYTHING then re-apply everything:
  const downAll = await migrate(db, "down", 99);
  assert.equal(downAll.reverted.length, 14);
  const upAll = await migrate(db, "up");
  assert.equal(upAll.applied.length, 14);
});

test("tampering with an applied migration is detected", async () => {
  const db = makeDb();
  await migrate(db, "up");
  const file = path.join(MIG, "0001_users.up.sql");
  const original = readFileSync(file, "utf8");
  try {
    writeFileSync(file, original + "\n-- tampered\n", "utf8");
    await assert.rejects(() => migrate(db, "up"), /modified since it was applied/);
  } finally {
    writeFileSync(file, original, "utf8");
  }
});

test("status lists applied and pending migrations", async () => {
  pgl = new PGlite();
  const db = makeDb();
  const before = await migrate(db, "status");
  assert.equal(before.filter(r => r.applied).length, 0);
  await migrate(db, "up", 3);
  const mid = await migrate(db, "status");
  assert.equal(mid.filter(r => r.applied).length, 3);
  assert.equal(mid.filter(r => !r.applied).length, 11);
});


test("2026 school keys are independent of the shared track phase", async () => {
  pgl = new PGlite();
  const db = makeDb();
  await migrate(db, "up");

  await db.query(`
    INSERT INTO schools (key, name, purpose, position) VALUES
      ('A', 'Legacy School A', 'Legacy foundation track', 0),
      ('S', '2026 School A', 'New curriculum school A', 7),
      ('T', '2026 School B', 'New curriculum school B', 8)
  `);
  const subject = (await db.query(
    `INSERT INTO subjects (key, name) VALUES ('test-subject', 'Test subject') RETURNING id`
  )).rows[0].id;
  const newStage = (await db.query(
    `INSERT INTO learning_stages (stage_number, phase, title)
     VALUES (19, 'S', '2026 programme stage') RETURNING id`
  )).rows[0].id;
  const legacyStage = (await db.query(
    `INSERT INTO learning_stages (stage_number, phase, title)
     VALUES (1, 'A', 'Legacy stage') RETURNING id`
  )).rows[0].id;

  // School T belongs to a course delivered under the shared 2026 phase S.
  await db.query(
    `INSERT INTO courses (code, title, subject_id, stage_id, difficulty, school_key)
     VALUES ('new-track-b', '2026 School B course', $1, $2, 'Beginner', 'T')`,
    [subject, newStage]
  );

  // The original foundation track still requires its school to match phase.
  await assert.rejects(
    () => db.query(
      `INSERT INTO courses (code, title, subject_id, stage_id, difficulty, school_key)
       VALUES ('legacy-mismatch', 'Invalid legacy course', $1, $2, 'Beginner', 'T')`,
      [subject, legacyStage]
    ),
    /does not match its stage phase/
  );
});

test("driver resolution: DATABASE_URL selects pg, otherwise pglite", () => {
  assert.equal(resolveDriver({ dbDriver: "auto", databaseUrl: "postgres://x" }), "pg");
  assert.equal(resolveDriver({ dbDriver: "auto", databaseUrl: "" }), "pglite");
  assert.equal(resolveDriver({ dbDriver: "pglite", databaseUrl: "postgres://x" }), "pglite");
});
