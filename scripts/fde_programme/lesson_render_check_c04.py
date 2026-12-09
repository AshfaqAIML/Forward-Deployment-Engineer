"""Render the three A1-C04 lesson pages + the fde_a1 course page headlessly and
verify: no page errors, lesson content present, quiz present, chapter A1-C04
and module A1-M02 listed on the course page with their lessons. Follows
lesson_render_check_c03.py."""
import asyncio
from playwright.async_api import async_playwright

APP = "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

LESSONS = {
    "fda-10": ["The Foundation Layer: Model Providers and GPU Infrastructure",
               "power station", "inference API", "per million tokens",
               "GPU cloud", "CoreWeave", "open-weight", "Llama",
               "pricing pages", "illustrative", "six model providers", "flagship offering"],
    "fda-11": ["Platforms and SaaS: Applied AI Products for Business Users",
               "AI platform", "copilot pattern", "Microsoft 365 Copilot",
               "vertical SaaS", "Harvey", "enterprise tier",
               "product page", "target buyer", "three products each"],
    "fda-12": ["The Services Layer: Consultancies, Integrators and Managed Services",
               "statement of work", "system integrator", "managed service",
               "boutique consultancy", "Palantir", "big-four", "knowledge transfer",
               "acceptance criteria", "three-layer industry map"],
}

COURSE_NEEDLES = [
    "Mapping the AI Solutions Industry: Providers, Platforms and Services",
    "The AI Solutions Industry and Enterprise Adoption Landscape",
    "The Foundation Layer: Model Providers and GPU Infrastructure",
    "Platforms and SaaS: Applied AI Products for Business Users",
    "The Services Layer: Consultancies, Integrators and Managed Services",
]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:150])))
        fails = []

        # course page: the new module group and chapter card list the three live lessons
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

        # screenshots for the visual check
        await pg.goto(APP + "#/lesson/fda-10"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c04/lesson-fda-10-desktop.png", full_page=False)
        await pg.goto(APP + "#/lesson/fda-12"); await pg.wait_for_timeout(600)
        await pg.screenshot(path="/tmp/fde_shots_c04/lesson-fda-12-desktop.png", full_page=False)
        await b.close()
        real = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]]
        print("page errors:", real if real else "none")
        print("RESULT:", "ALL GREEN" if not fails and not real else f"FAILURES: {fails}")

asyncio.run(main())
