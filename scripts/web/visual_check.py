"""Visual verification of the seven-school catalogue — desktop + mobile."""
import asyncio, os
from playwright.async_api import async_playwright

APP = "file:///home/z/my-project/download/FDE_Academy_Frontend.html"
OUT = "/tmp/fde_shots_catalogue"
os.makedirs(OUT, exist_ok=True)

PAGES = [
    ("home", "#/"),
    ("roadmap", "#/roadmap"),
    ("courses", "#/courses"),
    ("course-a1-inprogress", "#/course/lit1"),
    ("course-a9-optional", "#/course/calc1"),
    ("course-c2-inprogress", "#/course/prog1"),
    ("stage5", "#/stage/s5"),
]

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        # Desktop
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})
        errors = []
        pg.on("pageerror", lambda e: errors.append(("pageerror", str(e)[:200])))
        pg.on("console", lambda m: m.type == "error" and errors.append(("console", m.text[:200])))
        for name, route in PAGES:
            await pg.goto(APP + route)
            await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"{OUT}/{name}-desktop.png", full_page=False)
        h_overflow = await pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1")
        print("desktop horizontal overflow:", h_overflow)
        await pg.close()
        # Mobile
        pg = await b.new_page(viewport={"width": 390, "height": 844})
        pg.on("pageerror", lambda e: errors.append(("mobile pageerror", str(e)[:200])))
        for name, route in PAGES:
            await pg.goto(APP + route)
            await pg.wait_for_timeout(900)
            await pg.screenshot(path=f"{OUT}/{name}-mobile.png", full_page=False)
            ov = await pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1")
            if ov: print(f"MOBILE OVERFLOW on {name}")
        await pg.close()
        await b.close()
        real_errors = [e for e in errors if "ERR_CONNECTION_REFUSED" not in e[1]]
        print("unexpected errors:", real_errors if real_errors else "none")
        print("expected (backend probe on file://):", sum(1 for e in errors if "ERR_CONNECTION_REFUSED" in e[1]))

asyncio.run(main())
