"""Render the four A2-C01 lesson pages + the fde_a2 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A2-C01
listed on the course page inside module A2-M01 (the first module group) with
its four lessons, the courses page showing Course A2 in progress, and — on a
served base URL — the Schools section pages carrying the taught state.
Follows lesson_render_check_c08.py exactly.
Optional argv[1] overrides the app base URL (run it once against the single-file
edition over file:// and once against the split deployment's shell)."""
import asyncio
import sys
from playwright.async_api import async_playwright

APP = sys.argv[1] if len(sys.argv) > 1 else "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fdb-1": ["Email Anatomy: Subject Lines, Opening Context and One Clear Ask",
               "subject line", "BLUF", "one ask", "follow-up",
               "failure modes: burying, rambling and multi-asking",
               "forty-word email", "Marco", "nine minutes",
               "four-point anatomy rubric", "kickoff email"],
    "fdb-2": ["The Weekly Status Update: Progress, Plan, Risks and Asks",
               "status update", "risk register", "cadence",
               "progress, plan, risks and asks", "one email, one ask",
               "risk reporting", "audience adaptation",
               "CR-118", "R-07", "no-surprises",
               "reviewed status update graded against the four-section rubric"],
    "fdb-3": ["Tone, Register and Plain Language for Customer-Facing Engineers",
               "tone", "register", "plain language", "jargon",
               "jargon audit", "non-native English", "three versions",
               "the tone spectrum", "first reading"],
    "fdb-4": ["The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading",
               "editing pass", "skimmability", "proofreading", "checklist",
               "thirty percent", "one hundred fifty", "ninety words",
               "five-second glance", "the the"],
}

COURSE_NEEDLES = [
    "The Forward Deployed Engineer: Role, Industry and Delivery Model",   # A1 course head still present
    "Professional Working Practices for Customer-Facing Engineers",      # the A2 course
    "Engineering Communication and Documentation Fundamentals",          # module A2-M01
    "Writing Emails and Status Updates That Customers Read",             # the new chapter
    "Email Anatomy: Subject Lines, Opening Context and One Clear Ask",
    "The Weekly Status Update: Progress, Plan, Risks and Asks",
    "Tone, Register and Plain Language for Customer-Facing Engineers",
    "The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading",
]

SCHOOLS_NEEDLES = [
    "Forward Deployed Engineering Orientation and Programme Foundations",
    "Taught on the platform",
]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("response", lambda r: r.status >= 400 and errors.append(("resource", f"{r.status} {r.url[-80:]}") if not str(r.url).endswith("/favicon.ico") else None))
        fails = []

        # course page: the module group A2-M01 with chapter A2-C01's four live lessons
        await pg.goto(APP + "#/course/fde_a2"); await pg.wait_for_timeout(1000)
        body = await pg.inner_text("#app")
        for s in COURSE_NEEDLES:
            ok = s in body
            print(("PASS" if ok else "FAIL"), "course page:", s[:70])
            if not ok: fails.append(("course", s))

        for lid, needles in LESSONS.items():
            await pg.goto(APP + f"#/lesson/{lid}"); await pg.wait_for_timeout(900)
            body = await pg.inner_text("#app")
            h = await pg.inner_text("h1")
            for s in needles:
                ok = s.lower() in body.lower()
                if not ok:
                    print("FAIL", lid, "missing:", s); fails.append((lid, s))
            ok_q = "knowledge check" in body.lower() and "submit answers" in body.lower()
            if not ok_q:
                print("FAIL", lid, "missing quiz block"); fails.append((lid, "quiz block"))
            print(("PASS" if ok_q else "FAIL"), lid, "| h1:", h[:70], "| quiz block:", ok_q)

        # courses page: school S section renders with honest counts (5 in progress)
        await pg.goto(APP + "#/courses"); await pg.wait_for_timeout(900)
        cbody = await pg.inner_text("#app")
        for s in ["FDE Orientation and Programme Foundations",
                  "Professional Working Practices for Customer-Facing Engineers"]:
            ok = s in cbody
            print(("PASS" if ok else "FAIL"), "courses page:", s[:70])
            if not ok: fails.append(("courses", s))
        ok = "6 published · 5 in progress · 43 planned" in cbody
        print(("PASS" if ok else "FAIL"), "courses page: honest counts line (5 in progress since A2-C01)")
        if not ok: fails.append(("courses", "honest counts line"))

        # schools overview + school-A detail: the 2026 master-curriculum section
        # — SPLIT EDITION ONLY: the Schools pages (chunks 31/32, #/schools,
        # #/school/:code, #/mcourse/:code) belong to the deployed split edition
        # since the December 2026 restructure; the single-file edition predates
        # them, so this check runs only against a served (http) base URL.
        if not APP.startswith("file://"):
            await pg.goto(APP + "#/schools"); await pg.wait_for_timeout(900)
            sbody = await pg.inner_text("#app")
            ok = SCHOOLS_NEEDLES[0] in sbody
            print(("PASS" if ok else "FAIL"), "schools page:", SCHOOLS_NEEDLES[0][:70])
            if not ok: fails.append(("schools", SCHOOLS_NEEDLES[0]))
            # school-A detail: course cards carry the taught chips
            await pg.goto(APP + "#/school/A"); await pg.wait_for_timeout(900)
            abody = await pg.inner_text("#app")
            for s in [SCHOOLS_NEEDLES[0], SCHOOLS_NEEDLES[1]]:
                ok = s in abody
                print(("PASS" if ok else "FAIL"), "school-A page:", s[:70])
                if not ok: fails.append(("school-A", s))
            ok = "A1 is complete on the platform (25 lessons) and A2 is now being taught" in abody
            print(("PASS" if ok else "FAIL"), "school-A page: A1-complete + A2-taught statebox")
            if not ok: fails.append(("school-A", "statebox"))
            # master-course detail for A2: expand module A2-M01's accordion, then
            # chapter A2-C01's, and verify the new chapter and lesson titles show
            await pg.goto(APP + "#/mcourse/A2"); await pg.wait_for_timeout(900)
            await pg.click("text=A2-M01 — Engineering Communication and Documentation Fundamentals")
            await pg.wait_for_timeout(300)
            await pg.click("text=Writing Emails and Status Updates That Customers Read")
            await pg.wait_for_timeout(300)
            mbody = await pg.inner_text("#app")
            for s in ["Writing Emails and Status Updates That Customers Read",
                      "Email Anatomy: Subject Lines, Opening Context and One Clear Ask",
                      "The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading"]:
                ok = s in mbody
                print(("PASS" if ok else "FAIL"), "mcourse page:", s[:70])
                if not ok: fails.append(("mcourse", s))
        else:
            print("SKIP schools page: single-file edition carries no Schools section (split-deployment-only since Round 74)")

        # screenshots for the visual check
        import os
        os.makedirs("/tmp/a2c01_render", exist_ok=True)
        for lid in LESSONS:
            await pg.goto(APP + f"#/lesson/{lid}"); await pg.wait_for_timeout(800)
            await pg.screenshot(path=f"/tmp/a2c01_render/{lid}.png", full_page=False)

        if errors:
            for e in errors[:10]:
                print("PAGE ERROR:", e)
            fails.append(("pageerrors", str(errors[:5])))

        await b.close()
        print()
        if fails:
            print(f"RENDER CHECK FAILED: {fails}")
            raise SystemExit(1)
        print("RENDER CHECK PASSED — 4 lessons, course page, courses page clean")

asyncio.run(main())
