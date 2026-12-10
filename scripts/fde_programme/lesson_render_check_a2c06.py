"""Render the three A2-C06 lesson pages + the fde_a2 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A2-C06
listed on the course page inside module A2-M02 (the second module group) with
its three lessons, the courses page showing Course A2 in progress, and — on a
served base URL — the Schools section pages carrying the taught state (School A
complete: A1 25 of 25, A2 20 of 20).
Follows lesson_render_check_a2c05.py exactly.
Optional argv[1] overrides the app base URL (run it once against the single-file
edition over file:// and once against the split deployment's shell)."""
import asyncio
import sys
from playwright.async_api import async_playwright

APP = sys.argv[1] if len(sys.argv) > 1 else "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fdb-18": ["Giving and Receiving Feedback: The SBI Model in Practice",
               "SBI model", "feedback", "defensiveness", "specific request",
               "Situation", "Behaviour", "Impact", "receiving",
               "asking for feedback specifically", "observer scoring",
               "role-plays", "rubric", "no hard feelings", "08:09, 08:11 and 08:08",
               "07:58", "Pilates", "calibration data"],
    "fdb-19": ["Professional Ethics: Data Privacy, Honesty and Scope Boundaries",
               "data privacy", "NDA", "intellectual property", "conflict of interest",
               "what may leave the site", "honest reporting", "grey", "chief of staff",
               "names attached", "decile view", "Works Council", "template library",
               "summit", "gift policy", "minutes test", "escalation"],
    "fdb-20": ["Your First 90 Days as a Junior FDE",
               "30-60-90 plan", "early win", "mentor", "ownership",
               "listen, learn the stack, earn small wins", "own a workflow and a relationship",
               "deliver independently and propose improvements", "finding and using mentors",
               "school outcomes", "self-check", "fantasy", "working set",
               "Peter Novak", "Sofia Reyes", "night operator", "named gap"],
}

COURSE_NEEDLES = [
    "The Forward Deployed Engineer: Role, Industry and Delivery Model",   # A1 course head still present
    "Professional Working Practices for Customer-Facing Engineers",      # the A2 course
    "Engineering Communication and Documentation Fundamentals",          # module A2-M01
    "Consulting Mindset, Teamwork and Remote Collaboration",            # module A2-M02
    "The Consulting Mindset: Expectations, Trust and Difficult Conversations",  # its first chapter
    "Feedback, Ethics and Your First 90 Days",                          # the new chapter
    "Giving and Receiving Feedback: The SBI Model in Practice",
    "Professional Ethics: Data Privacy, Honesty and Scope Boundaries",
    "Your First 90 Days as a Junior FDE",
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
        # /api/v1/health 404s on a static server (the SPA probes it and falls
        # back to offline mode) — the one expected exception, same as smoke_test_spa
        pg.on("response", lambda r: r.status >= 400 and "/api/v1/health" not in str(r.url) and not str(r.url).endswith("/favicon.ico") and errors.append(("resource", f"{r.status} {r.url[-80:]}")))
        fails = []

        # course page: the module group A2-M02 with chapter A2-C06's three live lessons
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

        # courses page: school S section renders with honest counts (5 in progress — unchanged by A2-C06)
        await pg.goto(APP + "#/courses"); await pg.wait_for_timeout(900)
        cbody = await pg.inner_text("#app")
        for s in ["FDE Orientation and Programme Foundations",
                  "Professional Working Practices for Customer-Facing Engineers"]:
            ok = s in cbody
            print(("PASS" if ok else "FAIL"), "courses page:", s[:70])
            if not ok: fails.append(("courses", s))
        ok = "6 published · 5 in progress · 43 planned" in cbody
        print(("PASS" if ok else "FAIL"), "courses page: honest counts line (5 in progress, unchanged since A2-C01)")
        if not ok: fails.append(("courses", "honest counts line"))

        # schools overview + school-A detail: the 2026 master-curriculum section
        # — SPLIT EDITION ONLY: the Schools pages (chunks 39/40, #/schools,
        # #/school/:code, #/mcourse/:code) belong to the deployed split edition
        # since the December 2026 restructure; the single-file edition predates
        # them, so this check runs only against a served (http) base URL.
        if not APP.startswith("file://"):
            await pg.goto(APP + "#/schools"); await pg.wait_for_timeout(900)
            sbody = await pg.inner_text("#app")
            ok = SCHOOLS_NEEDLES[0] in sbody
            print(("PASS" if ok else "FAIL"), "schools page:", SCHOOLS_NEEDLES[0][:70])
            if not ok: fails.append(("schools", SCHOOLS_NEEDLES[0]))
            # school-A detail: course cards carry the taught chips + complete statebox
            await pg.goto(APP + "#/school/A"); await pg.wait_for_timeout(900)
            abody = await pg.inner_text("#app")
            for s in [SCHOOLS_NEEDLES[0], SCHOOLS_NEEDLES[1]]:
                ok = s in abody
                print(("PASS" if ok else "FAIL"), "school-A page:", s[:70])
                if not ok: fails.append(("school-A", s))
            ok = "A1 is complete on the platform (25 lessons) and A2 is complete too (20 of 20 lessons, all six chapters)" in abody
            print(("PASS" if ok else "FAIL"), "school-A page: A1-complete + A2-complete statebox (School A taught)")
            if not ok: fails.append(("school-A", "statebox"))
            # master-course detail for A2: expand module A2-M02's accordion, then
            # chapter A2-C06's, and verify the new chapter and lesson titles show
            await pg.goto(APP + "#/mcourse/A2"); await pg.wait_for_timeout(900)
            await pg.click("text=A2-M02 — Consulting Mindset, Teamwork and Remote Collaboration")
            await pg.wait_for_timeout(300)
            await pg.click("text=Feedback, Ethics and Your First 90 Days")
            await pg.wait_for_timeout(300)
            mbody = await pg.inner_text("#app")
            for s in ["Feedback, Ethics and Your First 90 Days",
                      "Giving and Receiving Feedback: The SBI Model in Practice",
                      "Professional Ethics: Data Privacy, Honesty and Scope Boundaries",
                      "Your First 90 Days as a Junior FDE"]:
                ok = s in mbody
                print(("PASS" if ok else "FAIL"), "mcourse page:", s[:70])
                if not ok: fails.append(("mcourse", s))
        else:
            print("SKIP schools page: single-file edition carries no Schools section (split-deployment-only since Round 74)")

        # screenshots for the visual check
        import os
        os.makedirs("/tmp/a2c06_render", exist_ok=True)
        for lid in LESSONS:
            await pg.goto(APP + f"#/lesson/{lid}"); await pg.wait_for_timeout(800)
            await pg.screenshot(path=f"/tmp/a2c06_render/{lid}.png", full_page=False)

        if errors:
            for e in errors[:10]:
                print("PAGE ERROR:", e)
            fails.append(("pageerrors", str(errors[:5])))

        await b.close()
        print()
        if fails:
            print(f"RENDER CHECK FAILED: {fails}")
            raise SystemExit(1)
        print("RENDER CHECK PASSED — 3 lessons, course page, courses page clean")

asyncio.run(main())
