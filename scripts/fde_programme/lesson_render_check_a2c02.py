"""Render the four A2-C02 lesson pages + the fde_a2 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A2-C02
listed on the course page inside module A2-M01 (the first module group) with
its four lessons, the courses page showing Course A2 in progress, and — on a
served base URL — the Schools section pages carrying the taught state.
Follows lesson_render_check_a2c01.py exactly.
Optional argv[1] overrides the app base URL (run it once against the single-file
edition over file:// and once against the split deployment's shell)."""
import asyncio
import sys
from playwright.async_api import async_playwright

APP = sys.argv[1] if len(sys.argv) > 1 else "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fdb-5": ["Before the Meeting: Agendas, Roles and Desired Outcomes",
               "agenda", "pre-read", "chair", "timebox",
               "what is true when we leave the room",
               "finished in 22", "three questions",
               "peer-chair test", "user-acceptance kickoff"],
    "fdb-6": ["Live Note-Taking: Capturing Decisions, Actions and Open Questions",
               "decision log", "action items", "owner", "open question",
               "five-minute recorded exchange", "three decisions and four actions",
               "projected", "have I got that right",
               "the pen is licensed to interrupt", "logging-path exchange"],
    "fdb-7": ["Publishing Minutes and Chasing Action Items",
               "minutes", "deadline", "follow-up", "escalation",
               "24-hour", "task board", "chase",
               "CR-122", "circling back", "never ambush"],
    "fdb-8": ["Async-First Collaboration: Channels, Threads and Time Zones",
               "asynchronous work", "channel", "thread", "response time",
               "routing test", "Bengaluru", "state line",
               "written status sync", "Numbers, Blockers, Next",
               "always-on", "end-of-day handoff"],
}

COURSE_NEEDLES = [
    "The Forward Deployed Engineer: Role, Industry and Delivery Model",   # A1 course head still present
    "Professional Working Practices for Customer-Facing Engineers",      # the A2 course
    "Engineering Communication and Documentation Fundamentals",          # module A2-M01
    "Meeting Preparation, Notes and Action-First Follow-Up",              # the new chapter
    "Before the Meeting: Agendas, Roles and Desired Outcomes",
    "Live Note-Taking: Capturing Decisions, Actions and Open Questions",
    "Publishing Minutes and Chasing Action Items",
    "Async-First Collaboration: Channels, Threads and Time Zones",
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

        # course page: the module group A2-M01 with chapter A2-C02's four live lessons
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

        # courses page: school S section renders with honest counts (5 in progress — unchanged by A2-C02)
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
        # — SPLIT EDITION ONLY: the Schools pages (chunks 33/34, #/schools,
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
            ok = "A1 is complete on the platform (25 lessons) and A2 is now being taught, through its first two chapters (8 of 20 lessons)" in abody
            print(("PASS" if ok else "FAIL"), "school-A page: A1-complete + A2-taught statebox (two chapters)")
            if not ok: fails.append(("school-A", "statebox"))
            # master-course detail for A2: expand module A2-M01's accordion, then
            # chapter A2-C02's, and verify the new chapter and lesson titles show
            await pg.goto(APP + "#/mcourse/A2"); await pg.wait_for_timeout(900)
            await pg.click("text=A2-M01 — Engineering Communication and Documentation Fundamentals")
            await pg.wait_for_timeout(300)
            await pg.click("text=Meeting Preparation, Notes and Action-First Follow-Up")
            await pg.wait_for_timeout(300)
            mbody = await pg.inner_text("#app")
            for s in ["Meeting Preparation, Notes and Action-First Follow-Up",
                      "Before the Meeting: Agendas, Roles and Desired Outcomes",
                      "Async-First Collaboration: Channels, Threads and Time Zones"]:
                ok = s in mbody
                print(("PASS" if ok else "FAIL"), "mcourse page:", s[:70])
                if not ok: fails.append(("mcourse", s))
        else:
            print("SKIP schools page: single-file edition carries no Schools section (split-deployment-only since Round 74)")

        # screenshots for the visual check
        import os
        os.makedirs("/tmp/a2c02_render", exist_ok=True)
        for lid in LESSONS:
            await pg.goto(APP + f"#/lesson/{lid}"); await pg.wait_for_timeout(800)
            await pg.screenshot(path=f"/tmp/a2c02_render/{lid}.png", full_page=False)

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
