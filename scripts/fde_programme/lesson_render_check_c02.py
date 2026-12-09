"""Render the three new fda lesson pages (fda-4/5/6, chapter A1-C02) + the
fde_a1 course page headlessly and verify: no page errors, lesson content
present, quiz present, chapter A1-C02 visible with its three live lessons."""
import asyncio
from playwright.async_api import async_playwright

APP = "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fda-4": ["Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning",
              "90-second stand-up", "recorded stand-up", "data-access blocker",
              "customer morning check-in", "three-line daily plan",
              "escalation ladder", "Northbridge", "Meridian Bank"],
    "fda-5": ["Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving",
              "working session", "integration task", "data investigation",
              "mislabelled column", "nightly import", "debugging",
              "pairing", "Priya"],
    "fda-6": ["Afternoon Demos, Handovers and the End-of-Day Status Report",
              "15-minute customer demo", "handover note", "status report",
              "risk flag", "progress, plan, risks", "four-part rubric"],
}

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:150])))
        fails = []
        await pg.goto(APP + "#/course/fde_a1"); await pg.wait_for_timeout(1000)
        body = await pg.inner_text("#app")
        for s in ["6 live", "The Forward Deployed Engineer: Role, Origins and Delivery Model",
                  "A Day in the Life of a Forward Deployed Engineer",
                  "Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning",
                  "Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving",
                  "Afternoon Demos, Handovers and the End-of-Day Status Report"]:
            ok = s in body
            print(("PASS" if ok else "FAIL"), "course page:", s[:60])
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
        await pg.goto(APP + "#/lesson/fda-4"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_catalogue/lesson-fda-4-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-5"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_catalogue/lesson-fda-5-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-6"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_catalogue/lesson-fda-6-desktop.png", full_page=False)
        await b.close()
        real = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]]
        print("page errors:", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
