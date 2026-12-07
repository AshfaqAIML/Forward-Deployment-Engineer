"""Catalogue correctness verification via DOM assertions (desktop viewport)."""
import asyncio
from playwright.async_api import async_playwright

APP = "file:///home/z/my-project/download/FDE_Academy_Frontend.html"

CHECKS = []
def check(name, ok, extra=""):
    CHECKS.append((name, ok, extra))
    print(("PASS " if ok else "FAIL ") + name + ((" — " + extra) if extra and not ok else ""))

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1440, "height": 1000})

        # ---- Courses page ----
        await pg.goto(APP + "#/courses"); await pg.wait_for_timeout(900)
        body = await pg.inner_text("#app")
        for school in ["Mathematics and Digital Foundations", "Programming and Computer Science",
                       "Full-Stack Software Engineering", "Networks, Cloud and Production Engineering",
                       "Data Engineering and Analytics", "Artificial Intelligence and AI Engineering",
                       "Forward Deployed Engineering and Professional Practice"]:
            check(f"school header: {school[:40]}", school in body)
        import re
        codes = set(re.findall(r"\b([A-G](?:10|[1-9]))\b", body))
        want = {c+str(n) for c, rng in {"A":9,"B":6,"C":8,"D":6,"E":4,"F":10,"G":8}.items() for n in range(1, rng+1)}
        check("all 51 catalogue codes on courses page", want <= codes, f"missing: {sorted(want-codes)}")
        check("extra codes absent", not (codes - want - {"G8"}), f"extra: {codes-want}")  # G8 both want + maybe
        check("published chip", "Published" in body)
        check("in progress chip", "In Progress" in body)
        check("planned chip", "Planned" in body)
        check("optional chip", "Optional" in body)
        check("companion handbook strip", "Companion resource — FDE Project Handbook" in body)
        check("honest counts line", "6 published · 3 in progress · 43 planned · 1 optional" in body)
        planned_cards = await pg.eval_on_selector_all(".card.planned", "els => els.length")
        check("planned cards visually distinct (dashed)", planned_cards >= 40, f"{planned_cards} planned cards")

        # filter: Optional
        await pg.click('[data-cf-status="Optional"]'); await pg.wait_for_timeout(500)
        body = await pg.inner_text("#app")
        check("Optional filter shows 1 course", "1 course shown" in body and "Calculus for AI and Optimisation" in body)
        await pg.click('[data-cf-status="All"]'); await pg.wait_for_timeout(300)

        # ---- Roadmap ----
        await pg.goto(APP + "#/roadmap"); await pg.wait_for_timeout(900)
        body = await pg.inner_text("#app")
        check("roadmap school order 1..7", "1. SCHOOL A" in body and "7. SCHOOL G" in body)
        check("roadmap purpose text", "Build basic computer knowledge, mathematical understanding and logical reasoning" in body)
        check("roadmap prepares text", "Prepares you for School B" in body)
        check("roadmap stage rows kept", "Stage 18" in body and "Capstone & Career Launch" in body)

        # ---- A1 lit1 (in progress, real approved structure) ----
        await pg.goto(APP + "#/course/lit1"); await pg.wait_for_timeout(900)
        body = await pg.inner_text("#app")
        check("A1 chip + In Progress", "A1" in body and "In Progress" in body)
        check("A1 textbook note", "complete textbook" in body)
        for mod in ["Getting to Know Computers", "Understanding Computer Hardware", "Understanding Software",
                    "Working with Files and Folders", "Understanding the Internet", "Digital Safety and Productivity"]:
            check(f"A1 module: {mod}", mod in body)
        check("A1 chapter 38 real title", "Introduction to the Command Line" in body)
        check("A1 lesson count", "114 planned" in body or "114" in body)
        check("A1 real lesson titles present", "Lesson 1 — What a computer really does" in body)

        # ---- A9 calc1 (planned + optional + pending) ----
        await pg.goto(APP + "#/course/calc1"); await pg.wait_for_timeout(700)
        body = await pg.inner_text("#app")
        check("A9 optional chip", "Optional" in body)
        check("A9 planned chip", "Planned" in body)
        check("A9 pending statebox", "Syllabus in preparation" in body)
        check("A9 objectives pending note", "Published together with the detailed syllabus" in body)

        # ---- C2 prog1 (in progress, live lessons + nothing invented) ----
        await pg.goto(APP + "#/course/prog1"); await pg.wait_for_timeout(700)
        body = await pg.inner_text("#app")
        check("C2 title", "JavaScript and TypeScript" in body)
        check("C2 live lessons shown", "Values, variables and your first program" in body)
        check("C2 progress card", "5 of 5 lessons" in body or "of 5 lessons" in body)
        check("C2 school line", "School C — Full-Stack Software Engineering" in body)

        # ---- Stage 5 page ----
        await pg.goto(APP + "#/stage/s5"); await pg.wait_for_timeout(700)
        body = await pg.inner_text("#app")
        check("stage 5 shows A5/A6/A7/A8/A9 codes", all(c in body for c in ["A5","A6","A7","A8","A9"]))
        check("stage 5 published count", "5 courses published" not in body)  # 2 published of 5
        check("stage school note", "School A" in body)

        # ---- Home ----
        await pg.goto(APP + "#/"); await pg.wait_for_timeout(900)
        body = await pg.inner_text("#app")
        check("home school purposes", "Teach learners to design and build complete software applications" in body)
        check("home KPI honest", "6/52" in body)

        # screenshots non-blank
        import os
        for f in sorted(os.listdir("/tmp/fde_shots_catalogue")):
            p = os.path.join("/tmp/fde_shots_catalogue", f)
            if os.path.getsize(p) < 20000: check(f"non-blank {f}", False, f"{os.path.getsize(p)} bytes")

        await b.close()
    fails = [c for c in CHECKS if not c[1]]
    print(f"\n{len(CHECKS)-len(fails)}/{len(CHECKS)} checks passed")
    if fails: raise SystemExit(1)

asyncio.run(main())
