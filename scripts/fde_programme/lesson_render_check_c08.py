"""Render the three A1-C08 lesson pages + the fde_a1 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A1-C08
listed on the course page inside module A1-M03 (the third module group) with
its three lessons, and the courses page intact. Follows lesson_render_check_c07.py.
Optional argv[1] overrides the app base URL (run it once against the single-file
edition over file:// and once against the split deployment's shell)."""
import asyncio
import sys
from playwright.async_api import async_playwright

APP = sys.argv[1] if len(sys.argv) > 1 else "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fda-23": ["The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish",
               "study loop", "time block", "reflection log", "weekly review",
               "publishing habit", "Industry Map Poster", "run the full loop",
               "named time blocks", "personal weekly template",
               "roughly 24", "1,130", "48 weeks"],
    "fda-24": ["Your Learning Environment: Notes, Tasks and Reference Tracking",
               "knowledge base", "kanban board", "reference manager", "versioning",
               "spaced repetition", "Notion", "Obsidian", "Trello",
               "three-board", "capture five notes", "GitHub Projects",
               "definition of done", "Markdown"],
    "fda-25": ["Drafting the Personal Learning Plan",
               "learning plan", "SMART", "checkpoint", "living document",
               "commitment device", "Imani", "peer critique",
               "portfolio targets", "change log", "final assessment",
               "21.5", "Professional Working Practices"],
}

COURSE_NEEDLES = [
    "The AI Solutions Industry and Enterprise Adoption Landscape",   # M02 head still present
    "Programme Roadmap, Portfolio-First Learning and Personal Study System",
    "The Programme Roadmap: Stages, Schools and Portfolio-First Learning",  # C07 chapter still present
    "Portfolio-First Learning: Evidence over Certificates",                # C07's last lesson still present
    "Building a Personal Study System That Survives 48 Weeks",      # the new chapter
    "The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish",
    "Your Learning Environment: Notes, Tasks and Reference Tracking",
    "Drafting the Personal Learning Plan",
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

        # course page: the module group A1-M03 with chapter A1-C08's three live lessons
        await pg.goto(APP + "#/course/fde_a1"); await pg.wait_for_timeout(1000)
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

        # courses page: school S section renders with honest counts
        await pg.goto(APP + "#/courses"); await pg.wait_for_timeout(900)
        cbody = await pg.inner_text("#app")
        for s in ["FDE Orientation and Programme Foundations", "The Forward Deployed Engineer: Role, Industry and Delivery Model"]:
            ok = s in cbody
            print(("PASS" if ok else "FAIL"), "courses page:", s[:70])
            if not ok: fails.append(("courses", s))

        # schools overview + school-A detail: the 2026 master-curriculum section
        # — SPLIT EDITION ONLY: the Schools pages (chunks 29/30, #/schools,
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
            # master-course detail for A1: expand module A1-M03's accordion, then
            # chapter A1-C08's, and verify the new chapter and lesson titles show
            await pg.goto(APP + "#/mcourse/A1"); await pg.wait_for_timeout(900)
            await pg.click("text=A1-M03 — Programme Roadmap, Portfolio-First Learning and Personal Study System")
            await pg.wait_for_timeout(300)
            await pg.click("text=Building a Personal Study System That Survives 48 Weeks")
            await pg.wait_for_timeout(300)
            mbody = await pg.inner_text("#app")
            for s in ["Building a Personal Study System That Survives 48 Weeks",
                      "The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish"]:
                ok = s in mbody
                print(("PASS" if ok else "FAIL"), "mcourse page:", s[:70])
                if not ok: fails.append(("mcourse", s))
        else:
            print("SKIP schools page: single-file edition carries no Schools section (split-deployment-only since Round 74)")

        # screenshots for the visual check
        import os
        os.makedirs("/tmp/fde_shots_c08", exist_ok=True)
        await pg.goto(APP + "#/lesson/fda-23"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c08/lesson-fda-23-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-25"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c08/lesson-fda-25-desktop.png", full_page=False)
        await b.close()
        # ERR_CONNECTION_REFUSED: the SPA pings the health API (absent under the
        # plain static server) — environmental noise under the local test server.
        # /favicon.ico 404 is filtered at capture (browsers request it by
        # default; the shell ships none — unchanged since Round 74).
        real = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]
                and "/api/v1/health" not in e[1]]
        print("page errors:", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
