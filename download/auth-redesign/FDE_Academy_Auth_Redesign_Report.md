# FDE Academy — Login & Account Creation UI/UX Redesign
## Final Report — Phases 1–11

**Date:** 8 December 2026 · **Repo:** `AshfaqAIML/Forward-Deployment-Engineer`
**Baseline commit (recorded before changes):** `57dc6c9ff7cfa2204a7cefc1520555eef7d96f01` (main)
**Recovery branch:** `recovery/auth-redesign-baseline` → points at the baseline commit
**Development branch:** `feature/auth-ux-redesign` → carries this report, the patch and the apply scripts
**Live site:** https://forward-deployment-engineer.vercel.app/#/ (production still serves `main` until the dev branch is merged)

> **Build integrity note.** The authoring sandbox was recycled mid-delivery. The redesigned SPA was rebuilt deterministically by replaying every recorded edit onto a fresh clone of `main` @ `57dc6c9`, and the rebuilt file was **re-verified from scratch**: syntax checks, the full 13-item browser test battery against a real backend, a VLM visual review, and the 113/113 backend suite. The authoritative checksum of the verified build is **`91d0384ddd8079ff44caec0d6cce498c95a44aca14606e7f60d61821820ebefc`**; `auth-redesign.patch` round-trips to exactly these bytes on pristine `main`. All apply scripts verify this checksum before committing.

---

## 1. Phase 1 — Inspection findings (what existed)

**Frontend (SPA: `download/fde-academy-backend/public/index.html`, single file, 5,323 lines, hash router):**
- `#/signin` was a **local demo profile page** (one "Your name" input + weekly-goal select). No email, no password, no real sign-in UI.
- Registration existed only as **injected fields** in a second script ("live-platform bridge"): optional Email + Password appended into the local profile card, with a single button that tried `POST /auth/register` and silently fell back to `POST /auth/login` on 409/400.
- Password label said **"8+ characters"** — wrong; the real backend policy is **10+ characters with at least one letter and one digit**.
- No separate sign-in/create-account/forgot-password experiences, no sign-out anywhere, no terms, no learning-profile UI, no post-login navigation (stay on page + toast), generic error handling ("Cloud sign-in failed"), no loading/disabled states, no show/hide, no strength meter.

**Backend (verified by reading code AND running the suite — 113/113 tests pass):**
- Endpoints: `POST /auth/register`, `POST /auth/login` (enumeration-resistant), `POST /auth/refresh` (rotation + replay detection), `POST /auth/logout`, `GET /auth/me`, `POST /auth/password-reset/request` (always-200 generic response), `POST /auth/password-reset/confirm` (single-use 60-min token), `GET/PUT /me/profile`, `GET/PUT /me/preferences`.
- Passwords: **scrypt** (N=16384, per-user salt, constant-time verify). Policy: **≥10 chars, ≥1 letter, ≥1 digit**.
- Sessions: HS256 JWT access token (15 min) + opaque rotating refresh token (30 days), stored client-side in `localStorage["fde.cloud"]`.
- User schema: `users(email unique, password_hash, display_name 2-60, role, status, email_verified default false, …)`, `user_profiles(full_name, country, timezone, bio, career_goal)`, `learning_preferences(weekly_goal_sessions 1-7, preferred_subjects text[10], large_text, reduced_motion)`, `refresh_tokens`, `password_reset_tokens`.

**Honest gaps (reported, not worked around):**
1. **Email verification: not implemented** (column exists; no endpoint ever sets it). The new UI makes no verification claims.
2. **Password-recovery email delivery: not implemented.** Both reset endpoints work, but **no mail transport exists anywhere in the codebase** — `docs/API.md`'s "delivers the link by email" overstates reality. The new Forgot Password page shows the server's real response plus a clear caveat that email delivery is not yet configured.
3. **"Remember me": not supported by the backend** (fixed 30-day refresh TTL, no session-length choice) → checkbox omitted per the brief.
4. **Already-registered email check:** no public email-exists endpoint (by design — enumeration resistance). The check happens at submit: a real `409` renders an inline error + "Sign in instead" link. No silent auto-login anymore.
5. **Live Vercel API is down** — `/api/v1/health` returns `FUNCTION_INVOCATION_FAILED` while the SPA serves fine. Root cause: the deployment lacks `DATABASE_URL` + `FDE_JWT_SECRET` (required by the project's own runbook, `docs/DEPLOYMENT.md` §9c). Without `DATABASE_URL` the function falls into PGlite (a devDependency WASM database) and the instance dies. **This is a Vercel-dashboard configuration fix only the owner can perform** (steps in §8). Until then the new pages degrade honestly: a clear "server not reachable" state with the local-profile path still working.
6. Footer copy "nothing is sent to any server" was inaccurate once cloud accounts exist — corrected (auth-scope copy only).

## 2. What was built (Phases 2–7)

All changes are in **one file** — `download/fde-academy-backend/public/index.html` (+~46 KB net) — delivered as a verified git patch (`auth-redesign.patch`; applies cleanly to `main` @ `57dc6c9`; result sha256 `91d0384d…`). No backend file was touched.

### Three linked experiences (+4 supporting pages)
| Route | What it is |
|---|---|
| `#/signin` | Real Sign In: "Welcome back / Continue your learning journey with FDE Academy." Email + password (show/hide, `autocomplete="current-password"`), Forgot-password link, Create-account link, secondary local-profile path. Signed-in state shows account card with Sign out. |
| `#/create-account` | Four-section registration (below). Primary button: **"Create My Account"**. |
| `#/forgot-password` | Two-step honest flow: request → (server message + email-delivery caveat + dev-token path when the backend returns one) → token + new password → server-verbatim success. |
| `#/welcome` | Post-registration onboarding: account card, three next-step cards (roadmap / dashboard / learning profile). **No fake progress, no verification claims.** |
| `#/profile` | Account hub: cloud card (signed-in: email, learning-profile editor backed by GET/PUT `/me/preferences` + `/me/profile`; signed-out: create/sign-in CTAs) + the original local-profile card (renamed, still works offline). |
| `#/terms`, `#/privacy` | Real Terms of Use and Privacy Policy content, linked from the registration consent step. |

### The four registration sections (Phase 4)
- **A — Personal information:** Full name (2–60, `autocomplete="name"`), Email (format-checked inline; 409 → inline "already exists" + "Sign in instead").
- **B — Account security:** Password + Confirm with show/hide each, live **requirements checklist that mirrors the real backend policy** (10+ chars / letter / digit), 4-level strength meter (labelled a guide; enforcement is server-side), instant match feedback.
- **C — Terms and privacy:** required checkbox with real links to `#/terms` and `#/privacy`.
- **D — Learning profile (optional, skippable):** weekly goal (1–7), preferred-subject chips (max 10, the academy's real subject list), career goal — **exactly the fields the backend data model supports**, persisted via `PUT /me/preferences` + `PUT /me/profile` right after account creation, best-effort (never blocks the welcome).

### Chrome & flows
- Avatar dropdown is **cloud-aware**: "Cloud account / email / Your profile / Sign out" when signed in; "Sign in / Create your free account" when signed out. Avatar initial follows the signed-in email.
- **Sign out** (new): revokes the refresh token server-side (verified: refresh with the browser's token after logout → 401), clears storage, re-renders, honest toast. 1.5 s timeout so a slow network can't trap the user signed in.
- Post-login navigation: sign-in → dashboard (personalised greeting via cloud display name); registration → `#/welcome`.
- Footer + dashboard + home CTAs re-pointed to the new routes; footer privacy note corrected.
- Bug fixes found during work: `window.FDE` was never exposed (bridge crashed silently — killed downloads/quiz-sync after it); `renderChrome` stacked duplicate `#user-dd` dropdowns every render (stale Sign-out binding).

### Visual design (Phase 7)
- Desktop ≥900 px: **dual-column** — dark navy brand panel (kicker, headline, real value bullets, stats row) + centred form card. Mobile <900 px: single column, compact brand strip, **no horizontal scroll (verified at 390 px)**.
- Uses the academy's existing design system (amber/teal/ink palette, `.card`, `.btn.primary`, `.f`/`.flabel`/`.ferr`, `.statebox`) — it looks native to the site, not a generic template. VLM review verdicts: sign-in **PASS**, create-account **PASS**, mobile **PASS**.

## 3. Validation & accessibility (Phase 8)

Validation: visible labels on every field; inline field errors tied via `aria-describedby` with `aria-invalid`; form-level `role="alert"` boxes; submit button disables + spinner + `aria-busy` during network calls (duplicate-submit prevention); focus moves to the first invalid field; client checks mirror server rules (email format, name 2–60, password policy, confirm-match, terms).

Accessibility: correct `autocomplete` tokens (`email`, `current-password`, `new-password`, `name`); show/hide buttons with `aria-pressed` + dynamic `aria-label`; strength meter updates announced via `aria-live="polite"`; requirements list labelled; heading structure 1× h1 + section h2s; skip-link and global `:focus-visible` outlines (pre-existing); `prefers-reduced-motion` respected (pre-existing); tab order natural (verified: email → password → eye → links); contrast uses the site's existing palette (error `#B3452E` on white ≈ 4.9:1, primary button `#A55F33` ≈ 4.9:1 — AA).

## 4. Security review (Phase 9)

**Never list — all hold:** no plain-text password storage (scrypt server-side, unchanged); passwords never logged or put in URLs; no secrets or API keys in the frontend (tokens only, pre-existing design); no client-side trust decisions (server messages displayed verbatim, all enforcement server-side); no fake success states; the old silent register→login fallback (which masked duplicate emails) removed — 409 is surfaced honestly.

Kept as-is (pre-existing, documented): tokens in `localStorage` (refresh rotation + revocation limits exposure; moving to httpOnly cookies would require backend session changes, out of scope); no client-side rate limiting (server's concern); enumeration resistance preserved (no email-exists probe added).

## 5. Testing (Phase 10) — real browser, real backend

Backend run locally in its production topology (single origin: SPA + API on :8787, file-backed PGlite, migrations + seed applied, `FDE_EXPOSE_RESET_TOKENS=1` to exercise the dev path). **Backend suite: 113/113 pass with the redesigned SPA bundled.** Headless-browser results (re-run on the rebuilt file):

| # | Test | Result |
|---|---|---|
| 1 | Sign-in page loads: zero JS errors, bridge attached, brand panel + form present | PASS |
| 2 | Sign-in: wrong password → verbatim "Email or password is incorrect", password cleared, focus, button restored | PASS |
| 3 | Sign-in: correct password → dashboard, personalised greeting, session stored | PASS |
| 4 | Avatar menu cloud state + Sign out → storage cleared, **browser's refresh token revoked server-side (refresh → 401)**, chrome re-rendered | PASS |
| 5 | Create-account: empty submit → five inline errors + focus on first field | PASS |
| 6 | Live password checklist + strength meter; confirm-mismatch feedback | PASS |
| 7 | Full registration with Learning Profile (goal 5, Programming+AI, career goal) → welcome page; **server-side GET /me/preferences + /me/profile confirm every value persisted** | PASS |
| 8 | Duplicate email → 409 inline + "Sign in instead", no silent login | PASS |
| 9 | Forgot password: request → server message + honest mail-caveat + dev-token box; token use → new password set (old pw 401, new pw 200), success + revoked-sessions note | PASS |
| 10 | Terms & Privacy pages render real content | PASS |
| 11 | Profile hub: signed-in editor prefilled from server (goal/subjects/career) | PASS |
| 12 | Responsive: 390 px — no horizontal scroll, brand panel hidden, card full width (358 px); 1440 px — dual column intact | PASS |
| 13 | A11y attributes (autocomplete, labels, aria-pressed, aria-live, skip link, toggle behaviour) | PASS |

Vercel preview (Phase 11): the branch deploys automatically once the patch is applied and pushed (see §7). On preview/production **the API will still 500 until the owner sets `DATABASE_URL` + `FDE_JWT_SECRET`** — the pages then show the honest offline state; full functionality is proven above against a real backend.

## 6. Version control (Phase 11)

- Baseline recorded: `57dc6c9` (main, 2026-12-07).
- `recovery/auth-redesign-baseline` — created from the baseline (rollback point).
- `feature/auth-ux-redesign` — development branch; carries this report, `auth-redesign.patch` (unified diff; applies cleanly to `main`; result sha256-verified `91d0384d…`), `apply.sh` / `apply.cmd`, and the README.
- Production (`main`) untouched — merge only after preview verification.
- **Update (2026-12-08, post-merge):** PR #4 merged the sync package to `main` (`48cf669`); the `feature/auth-ux-redesign` branch was deleted in the merge, so the apply scripts were re-aimed at the post-merge state (they now apply on top of `origin/main` and push a fresh `feature/auth-redesign-apply` branch, or `main` directly with the `main` argument). `main`'s `public/index.html` remains the pre-redesign build until §7 is run.

## 7. How to land the change (one command)

The authoring sandbox cannot push the 517 KB SPA through the GitHub API tooling (size limit), so the code travels as a **verified patch** — the same pattern as this repo's Round 55/62/64 syncs:

```bash
# from your clone of Forward-Deployment-Engineer (any checkout of main):
git fetch origin
bash download/auth-redesign/apply.sh         # applies on main, sha256-verifies, commits,
                                             # pushes feature/auth-redesign-apply, prints the PR link
# Windows:          download\auth-redesign\apply.cmd
# Straight to main: bash download/auth-redesign/apply.sh main
```

Vercel then builds the preview for `feature/auth-redesign-apply` automatically (Project → Deployments). A full offline copy is also in `FDE_Academy_Auth_Redesign_Sync.zip` (this file's sibling in the sandbox download folder).

## 8. Remaining limitations & owner actions (honest list)

1. **Vercel env vars (owner, blocking live sign-in):** in Vercel → Settings → Environment Variables set `DATABASE_URL` (managed Postgres, e.g. Neon/Supabase, with `?sslmode=require`) and `FDE_JWT_SECRET` (`openssl rand -hex 48`) for Production + Preview; then run once from a machine with the repo: `cd download/fde-academy-backend && npm ci --omit=dev && DATABASE_URL=… node src/db/migrate.js up && DATABASE_URL=… node src/db/seed.js`. Verify `https://…/api/v1/health` → `{"ok":true}`. (Full runbook: `docs/DEPLOYMENT.md` §9c.)
2. **Password-reset email delivery (backend task):** choose and integrate a mail provider in `src/routes/auth.js` (the token-issuing code is ready; only transport is missing). The UI already handles both cases honestly.
3. **Email verification:** not implemented anywhere; `users.email_verified` stays false. If verification becomes a requirement it needs a backend flow first — the UI will not pretend it exists.
4. **"Remember me":** omitted (no backend support for session-length choice).
5. Tokens remain in `localStorage` (pre-existing architecture; documented trade-off).
6. A superseded, unpushed partial attempt of this redesign was found in the old workspace — replaced by this implementation; nothing from it was merged.

## 9. Files changed

- `download/fde-academy-backend/public/index.html` — the only application file changed (+~46 KB): new routes `signin` (rebuilt), `create-account`, `forgot-password`, `welcome`, `profile`, `terms`, `privacy`; auth CSS block; cloud-aware chrome; bridge exposes `FDE.cloud` (`api`/`saveSession`/`signOut`); footer/dashboard/home copy updates; two pre-existing bugs fixed (`window.FDE` exposure, duplicate dropdown leak).
- No backend, migration, or config files touched.
