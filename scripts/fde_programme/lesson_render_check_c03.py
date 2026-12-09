"""Render the three A1-C03 lesson pages + the fde_a1 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A1-C03
listed on the course page with its lessons. Follows lesson_render_check.py."""
import asyncio
from playwright.async_api import async_playwright

APP = "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fda-7": ["Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement",
              "deliverable taxonomy", "artefact consumers", "redacted", "logistics",
              "maintenance owner", "fifteen", "one-page deliverable reference sheet"],
    "fda-8": ["FDE versus Software Engineer: Product Code versus Site Code",
              "product engineering", "technical debt", "time-to-value", "generalisation",
              "six-month feature cycle", "two-week site solution", "handback to product",
              "comparison matrix"],
    "fda-9": ["FDE versus Data Scientist, ML Engineer and Implementation Consultant",
              "hybrid role", "implementation consultant", "make the model work on our data",
              "self-assessment", "eight programme outcomes", "four-role matrix"],
}

COURSE_NEEDLES = [
    "FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant",
    "Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement",
    "FDE versus Software Engineer: Product Code versus Site Code",
    "FDE versus Data Scientist, ML Engineer and Implementation Consultant",
]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:150])))
        fails = []

        # course page: chapter card lists the three live lessons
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

        # screenshot for the visual check
        await pg.goto(APP + "#/lesson/fda-7"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c03/lesson-fda-7-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-9"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c03/lesson-fda-9-desktop.png", full_page=False)
        await b.close()
        real = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]]
        print("page errors:", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
