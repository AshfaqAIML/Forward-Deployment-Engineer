"""Render the three A1-C06 lesson pages + the fde_a1 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A1-C06
listed on the course page with its three lessons, and the courses page intact.
Follows lesson_render_check_c05.py. Optional argv[1] overrides the app base
URL (run it once against the single-file edition over file:// and once
against the split deployment's shell)."""
import asyncio
import sys
from playwright.async_api import async_playwright

APP = sys.argv[1] if len(sys.argv) > 1 else "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fda-16": ["Buyer Personas: Who Signs and What They Fear",
               "buyer persona", "governance", "security", "spend", "innovation lead",
               "budget owner", "procurement psychology", "champion", "decision maker",
               "CIO persona card", "job ad", "published interview", "kill switch",
               "two buyer types"],
    "fda-17": ["User Personas: The People Who Actually Touch the System",
               "user persona", "workflow fit", "adoption rate", "human in the loop",
               "end user", "adoption drivers", "claims analyst", "60 cases a day",
               "workaround", "override", "explanations", "hidden opponent",
               "adoption pitch", "two-sentence"],
    "fda-18": ["Stakeholder Mapping for a Live Engagement",
               "stakeholder map", "influence-interest grid", "RACI", "communication cadence",
               "eleven stakeholders", "Meridian Bank", "peer review", "manage closely",
               "keep satisfied", "keep informed", "Accountable"],
}

COURSE_NEEDLES = [
    "The AI Solutions Industry and Enterprise Adoption Landscape",
    "Buyers, Users and Stakeholders in Enterprise AI Purchases",
    "Buyer Personas: Who Signs and What They Fear",
    "User Personas: The People Who Actually Touch the System",
    "Stakeholder Mapping for a Live Engagement",
]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:150])))
        fails = []

        # course page: the new chapter card lists the three live lessons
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

        # screenshots for the visual check
        import os
        os.makedirs("/tmp/fde_shots_c06", exist_ok=True)
        await pg.goto(APP + "#/lesson/fda-16"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c06/lesson-fda-16-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-18"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c06/lesson-fda-18-desktop.png", full_page=False)
        await b.close()
        real = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]]
        print("page errors:", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
