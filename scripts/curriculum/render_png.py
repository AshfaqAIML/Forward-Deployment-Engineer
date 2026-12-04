"""Render each SVG diagram to PNG via headless Chromium.

Outputs: <name>.png (scale 2, for docx embedding) and qa_<name>.png (scale 1, for visual QA).
"""

import asyncio, os
from playwright.async_api import async_playwright

DIAG = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "download", "diagrams")

FILES = [
    "D1_programme_architecture",
    "D2_prerequisite_map",
    "D3_project_ladder",
    "D4_assessment_framework",
    "D5_id_scheme",
]


async def render(pw, name, scale, out_name):
    browser = await pw.chromium.launch(headless=True)
    page = await browser.new_page(viewport={"width": 1900, "height": 1300}, device_scale_factor=scale)
    path = os.path.join(DIAG, f"{name}.svg")
    await page.goto(f"file://{path}")
    await page.wait_for_timeout(300)
    el = page.locator("svg")
    await el.screenshot(path=os.path.join(DIAG, out_name))
    await browser.close()
    sz = os.path.getsize(os.path.join(DIAG, out_name)) / 1024
    print(f"  {out_name}: {sz:.0f} KB")


async def main():
    async with async_playwright() as pw:
        for name in FILES:
            await render(pw, name, 2, f"{name}.png")
            await render(pw, name, 1, f"qa_{name}.png")

asyncio.run(main())
print("PNG rendering done.")
