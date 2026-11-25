# API Reference — FDE Academy Backend v1

Base URL: `http://<host>:<port>/api/v1` · Content type: `application/json`
Authentication: `Authorization: Bearer <accessToken>` (15-minute JWTs; obtain via
register/login/refresh).

Error format (uniform, every endpoint):

```json
{ "error": { "code": "validation_failed", "message": "…", "details": [ { "field": "email", "message": "…" } ] } }
```

Status codes: 400 malformed request · 401 unauthenticated/bad token ·
403 forbidden (role, suspension, expired link) · 404 not found (also used to
avoid disclosing other users' resources) · 409 conflict · 413 body too large ·
422 validation failed.

## Contents
1. [Health](#health)
2. [Authentication](#authentication)
3. [Account & preferences](#account--preferences)
4. [Catalog: subjects, stages, courses, lessons](#catalog)
5. [Assessments: quizzes, attempts, scoring](#assessments)
6. [Student progress, notes, bookmarks, history](#student-data)
7. [Books, reading progress, secure downloads](#books--downloads)
8. [Exercises: coding & math, hints, solutions, lab submissions](#exercises)
9. [Projects & submissions](#projects)
10. [Search & glossary](#search--glossary)
11. [Authoring: drafts, review, publish](#authoring)
12. [Admin: analytics, users, glossary, revisions, downloads, evaluation](#admin)

---

## Health
`GET /health` → `{ ok, service, version, time }` — public, no auth.

## Authentication

### POST /auth/register — public
```json
{ "email": "maya@example.io", "password": "Tr0ub4dor&3", "displayName": "Maya" }
```
201 → `{ user: { id, email, displayName, role: "student" }, accessToken, refreshToken,
tokenType: "Bearer", expiresInMinutes }`.
Rules: lowercase email; password ≥ 10 chars with a letter and a digit. Unknown
fields (e.g. `role`) are stripped — escalation is impossible. 409 if the email exists.

### POST /auth/login — public
`{ email, password }` → 200 session payload (above). 401 with a generic message
for unknown email OR wrong password (enumeration-resistant). Updates `last_login_at`.

### POST /auth/refresh — public
`{ refreshToken }` → 200 with a fresh pair. The presented token is revoked
(replay of an old refresh token ⇒ 401). Rotation happens in one transaction.

### POST /auth/logout — auth optional (token revocation requires the body)
`{ refreshToken }` → `{ ok: true }`. Revokes that refresh token.

### POST /auth/password-reset/request — public
`{ email }` → always 200 `{ ok, message }` (identical whether or not the account
exists). In dev/test with `FDE_EXPOSE_RESET_TOKENS=1` the response also carries
`devResetToken` for the test harness. Production delivers the link by email.

### POST /auth/password-reset/confirm — public
`{ token, newPassword }` → 200. Single-use token (invalid/expired/used ⇒ 400);
revokes every refresh token for the account.

### GET /auth/me — auth
`{ id, email, displayName, role }` — the caller's own account.

## Account & preferences

- `GET /me/profile` — auth. `{ displayName, email, createdAt, fullName, country, timezone, bio, careerGoal }`.
- `PUT /me/profile` — auth. Body: `{ displayName, fullName?, country?, timezone?, bio?, careerGoal? }`.
- `GET /me/preferences` — auth. `{ weeklyGoalSessions, preferredSubjects, largeText, reducedMotion }`.
- `PUT /me/preferences` — auth. All four fields required (mirrors the frontend panel).

## Catalog

All catalog reads are public; a valid token enriches responses with per-user state.

- `GET /catalog/subjects` — `[{ id, key, name }]`
- `GET /catalog/stages` — 18 stages `[{ id, stageNumber, phase, title, meta, lessons }]`
- `GET /catalog/stages/:idOrNumber` — stage detail + its lessons (accepts UUID or 1–18)
- `GET /catalog/courses?subject=&difficulty=&includeDrafts=1` — published only for
  students/anonymous; `includeDrafts` requires author/admin. Response rows include
  `progress: { lessonsDone, pct }` for the caller.
- `GET /catalog/courses/:idOrCode` — course with `modules[].chapters[]`, `lessons[]`
  (each lesson carries `state: { completed, bookmarked, bestScore }`), objectives,
  prerequisites note, `topicTest`.
- `GET /catalog/lessons/:idOrCode` — lesson with `content` (JSON blocks: paragraphs,
  tables, code, interactive components), `objectives`, `quiz` id, `prevCode`/`nextCode`,
  and caller state `{ completed, completedAt, bookmarked, bestScore, note }`.
  Drafts are 404 to non-authors. Logs a `lesson_view` activity event.

## Assessments

**Correct answers and explanations are never included in quiz delivery.** The
client sends only chosen option ids; the server computes the score.

- `GET /assessments/quizzes/:idOrCode` — `{ quiz: { id, code, kind, title, passPct,
  timeLimitMinutes }, questions: [{ id, position, prompt, options: [{ id, position, text }] }] }`
- `POST /assessments/quizzes/:idOrCode/attempts` — auth. 201 `{ attemptId, startedAt, status: "in_progress" }`
- `POST /assessments/attempts/:id/answers` — auth, owner. `{ answers: [{ questionId, optionId }] }`
  upserts choices; 422 if any option does not belong to its question *of this quiz*.
- `POST /assessments/attempts/:id/submit` — auth, owner. Body ignored entirely.
  Server-side scoring: 200 `{ attemptId, score, passed, passPct, correctCount,
  questionCount, questions: [{ questionId, prompt, explanation, chosenOptionId,
  correctOptionId }] }`. Enforces the time limit (grace 30 s; late ⇒ 403 and the
  attempt is marked `abandoned`). Resubmission ⇒ 409.
- `GET /assessments/attempts/:id` — owner or admin. 404 for anyone else.
- `GET /assessments/quizzes/:idOrCode/attempts/mine` — caller's history.

Quiz kinds: `lesson_check` (pass 70 %, gates lesson completion), `topic_test`
(per course, pass 70 %, timed), `mock_exam` (timed).

## Student data

- `POST /me/progress/lessons/:lessonId/complete` — auth. **Granted only when the
  caller has a passing submitted attempt for that lesson's quiz** (otherwise 403).
  Idempotent; maintains `study_progress` and the activity trail.
- `GET /me/progress` — the dashboard payload, all computed from recorded data:
  `{ overallPct, lessonsDone, lessonsTotal, activeDaysThisWeek, currentStageNumber,
  recommendedLesson, courses[], recentAttempts[], books[], projectsSubmitted }`
- `GET /me/notes/:lessonId` · `PUT /me/notes/:lessonId` (`{ body }`, 1–2000 chars)
- `POST /me/bookmarks/:lessonId` · `DELETE /me/bookmarks/:lessonId`
- `GET /me/history?limit=` — activity events (login, lesson_view, quiz_submit,
  chapter_read, download, lab_submission, project_submit …)

## Books & downloads

- `GET /books` — published books with `progress: { chaptersRead, chaptersTotal, pct }`
  for the caller (from the `v_book_progress` view).
- `GET /books/:idOrSlug` — book, chapters (with `read` flags), editions.
- `GET /books/:idOrSlug/chapters/:position` — chapter content (same block schema
  as lessons); marks a reading-progress row for authenticated callers.
- `POST /books/:idOrSlug/chapters/:position/read` — auth. `{ read: true|false }`.
- `POST /books/:idOrSlug/downloads` — auth. 201 →
  `{ token, downloadUrl, filename, bytes, checksum, expiresInSeconds }`
  (single-use, 10-minute signed token; only its sha256 hash is stored).
- `GET /downloads/:token` — auth, token requester only. Streams the file with
  `Content-Disposition: attachment`, `X-Checksum-Sha256`, `Cache-Control: no-store`.
  Replay ⇒ 403; wrong owner ⇒ 403. Records a `download_records` row.
  **The private storage location is never exposed.**

## Exercises

- `GET /exercises` · `GET /exercises?kind=coding|math` — published exercises.
- `GET /exercises/coding/:idOrCode` — instructions + starter code. No hints/solution.
- `POST /exercises/coding/:idOrCode/submissions` — auth. `{ code }` (≤ 20 000 chars).
- `GET /exercises/coding/:idOrCode/hints` — auth, **403 until the caller has ≥ 1
  saved submission** (attempt-first policy).
- `GET /exercises/coding/:idOrCode/solution` — auth, gated identically.
- `GET /exercises/coding/:idOrCode/submissions/mine` — caller's saved runs.
- `GET /exercises/math/:idOrCode` — prompt + component config; solutions gated.

Sandbox execution itself stays in the browser (Web Worker isolation) by design;
this API records submissions and gates help — see docs/FRONTEND_INTEGRATION.md.

## Projects

- `GET /projects` · `GET /projects/:idOrCode` — steps, demonstration checklist,
  concepts, and `mySubmission` for the caller.
- `POST /projects/:idOrCode/submissions` — auth. `{ evidence, checklist }`.
  **Gate:** every checklist item must be true and evidence ≥ 20 chars (422 with
  per-item messages otherwise); one submission per project (409 on duplicate).
- `GET /projects/submissions/mine` — with rubric results once evaluated.

## Search & glossary

- `GET /search?q=` — public. Lessons (title + content), courses, books, glossary,
  projects; ≥ 2 characters; 20 per kind.
- `GET /glossary?search=&category=` — public, published terms.
- `GET /glossary/:key` — public.

## Authoring

- `POST /author/drafts` — author/admin. `{ entityType, entityId?, payload, changeNote? }`
- `GET /author/drafts` — authors see their own; admins see all.
- `POST /author/drafts/:id/submit` — author (own drafts) → status `in_review`.
- Admin continuation under [Admin](#admin): review, publish.

## Admin

All `/admin/*` routes require the admin role (authors are 403).

- `GET /admin/analytics/overview` — users (total/new7d/active7d), learning
  (completions, attempts, avgScore, passRate, projectSubmissions, downloads,
  labSubmissions). Every figure is computed from recorded activity.
- `GET /admin/analytics/content-health` — per published quiz: attempts,
  avgScore, passRate + `weak[]` (average below 70 %).
- `GET /admin/users?role=&limit=&offset=` — paginated; includes learning
  telemetry, never password material.
- `PUT /admin/users/:id/status` — `{ status: "active"|"suspended" }`; suspension
  revokes refresh tokens; self-suspension is refused (400).
- Glossary CRUD (live effect on `/glossary` and `/search`):
  `POST /admin/glossary` · `PUT /admin/glossary/:id` · `DELETE /admin/glossary/:id`
- Draft pipeline: `POST /admin/drafts/:id/review` `{ verdict: "approved"|"rejected",
  comments? }` → `POST /admin/drafts/:id/publish` (snapshots previous state into
  `content_revisions`, writes a `publish_events` row, updates/creates the entity).
- `GET /admin/revisions?entity=` — revision history.
- `GET /admin/downloads` — download audit log (filename, bytes, user display name).
- `POST /admin/project-submissions/:id/evaluate` — six rubric dimensions 0–4;
  pass at 16/24 with no dimension below 2.

## Learning engine (v2)

- `GET /curriculum/tree` — public (state when authenticated). Stages → courses
  → modules → chapters → lessons with quiz links, per-stage books/projects.
- `GET /lessons/:code/check` — the lesson's knowledge check questions (no answers).
- `POST /lessons/:code/check` — practice mode: `{answers:[{questionId, optionId}]}` →
  per-question full feedback (why incorrect, why correct, simpler example, lesson
  link / why correct + next challenge), score, and NO attempt record.
- `GET /assessments/attempts/:id/feedback` — the same structure for a graded
  attempt (owner or admin).
- `GET /me/recommendation` — the adaptive engine: lesson + reasons[] +
  warnings[] (unmet prerequisites) + struggles + rollup.
- `GET /me/mastery` — subject/course mastery with struggle flags.

## AI tutor (v2, optional)

- `GET /ai/tutor/status` — public: enabled, provider, modes, disclaimer.
- `POST /ai/tutor` — `{message, lessonCode?, mode?}` (modes: explain,
  vocabulary, examples, practice, hint, error, math) → `{answer, sources,
  grounded, disclaimer}`. Grounded in the approved curriculum only.
- `POST /ai/tutor/explain-error` — `{error, code?, exerciseCode?}`.
- `POST /ai/tutor/math-steps` — `{problem, lessonCode?}`.
- `POST /ai/tutor/hints` — `{exerciseCode, hintIndex}` — authored hints first.
- `POST /ai/tutor/practice` — `{lessonCode, count?}` — labelled practice,
  never recorded.

## Content management (v2, admin)

See docs/CMS.md for the full CRUD/upload surface under `/admin/cms/*`, and
`GET /admin` for the console page. Highlights: hierarchy + lesson + quiz
authoring with feedback data, diagram uploads (public assets with MIME
sniffing and SVG CSP), DOCX/PDF book uploads with the token download flow,
publish/unpublish, revision history and restore.

## Rate limits

Not implemented in this build (single-node development posture). The router has
request-ids and structured logs at every hop, so a reverse proxy
(`limit_req` in nginx, API gateway quotas) is the recommended enforcement point —
documented in docs/SECURITY.md.
