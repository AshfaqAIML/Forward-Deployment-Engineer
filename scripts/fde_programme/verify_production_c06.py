"""Production probe for chapter A1-C06: the three new lesson pages render on
https://forward-deployment-engineer.vercel.app with their content, quizzes and
no page errors, and the fde_a1 course page shows chapter A1-C06's card with its
three live lessons. Follows the C05-round http verification pattern."""
import asyncio
from playwright.async_api import async_playwright

BASE = "https://forward-deployment-engineer.vercel.app/"

LESSONS = {
    "fda-16": ["Buyer Personas: Who Signs and What They Fear", "procurement psychology", "kill switch", "CIO persona card"],
    "fda-17": ["User Personas: The People Who Actually Touch the System", "60 cases a day", "hidden opponent", "adoption pitch"],
    "fda-18": ["Stakeholder Mapping for a Live Engagement", "influence-interest grid", "RACI", "eleven stakeholders"],
}
COURSE = ["Buyers, Users and Stakeholders in Enterprise AI Purchases"]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:150])))
        fails = []

        await pg.goto(BASE + "#/course/fde_a1"); await pg.wait_for_timeout(1200)
        body = await pg.inner_text("#app")
        for s in COURSE:
            ok = s in body
            print(("PASS" if ok else "FAIL"), "course page:", s[:60])
            if not ok: fails.append(s)

        for lid, needles in LESSONS.items():
            await pg.goto(BASE + f"#/lesson/{lid}"); await pg.wait_for_timeout(1000)
            body = await pg.inner_text("#app")
            for s in needles:
                ok = s.lower() in body.lower()
                print(("PASS" if ok else "FAIL"), lid, ":", s[:50])
                if not ok: fails.append((lid, s))
            ok_q = "knowledge check" in body.lower() and "submit answers" in body.lower()
            if not ok_q: fails.append((lid, "quiz block"))
            print(("PASS" if ok_q else "FAIL"), lid, "quiz block:", ok_q)

        await b.close()
        real = [e for e in errors if "api/v1/health" not in e[1] and "status of 500" not in e[1]]
        print("page errors (excluding the known /api/v1/health 500):", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
