# FDE Master Curriculum — Content Author Brief (READ FULLY BEFORE WRITING)

You are authoring ONE course data file for the master curriculum of the
**Forward Deployed Engineer — Entry-Level to Job-Ready Programme**.

Programme context:
- The learner starts with basic computer skills only (can browse, type, install apps) and no professional software engineering experience. Never assume untaught knowledge. Define every technical term on first use.
- The programme produces entry-level Forward Deployed Engineers: engineers who work directly with customers to build, deploy and operate AI-powered software inside real businesses.
- Every course mixes technical foundations with practical, business-relevant application.

## Content principles (mandatory)
1. SPECIFICITY. Titles name the exact concept, task or question (e.g. "Installing Python on Windows", "What Is a Vector Database and Why Does RAG Need One?"). Never vague ("Basics", "Advanced Topics", "Key Concepts", "Overview", "Miscellaneous").
2. Every lesson description must state what THAT lesson concretely covers. Vary sentence openings; never copy the same sentence template across lessons.
3. Beginner lens: build from first principles; use everyday analogies before formal definitions; connect every topic to a realistic business scenario an FDE would meet (a support team, an operations dashboard, a document pipeline, a customer demo).
4. Practical orientation: most lessons have hands-on activities; coding lessons have demos; theory lessons have concrete examples.
5. Respect scope boundaries in your task plan. Topics assigned to other courses are assumed known (a one-clause reminder is fine; do not re-teach).
6. Titles use Title Case; descriptions use complete sentences, professional US English.

## File rules
- Write exactly the file(s) named in your task plan, under this directory.
- A course file `school_<letter>_c<NN>.py` defines ONE top-level dict: `COURSE = { ... }`.
- If the file becomes too large for a single write, put the first modules in the main file and write remaining modules to `school_<letter>_c<NN>b.py` as `EXTRA_MODULES = [ ... ]` (same MODULE schema). The loader appends them in filename order.
- ASCII characters only: straight quotes ' and ", plain hyphen - (never the Unicode dash), no smart quotes, no em-dash, no ellipsis character, no emoji, no markdown symbols (**, #, bullets, backticks) inside any string values.
- Do not create, modify or delete any other file.

## Schema (exact keys; the validator enforces everything below)

COURSE = {
  "title": str,            # EXACT title from your task plan
  "stage": int,             # from your task plan (1-4)
  "track": "Core" or "Specialization",   # from your task plan
  "description": str,       # 3-5 sentences, at least 40 words
  "study": [str],           # 6-9 items: what the learner will study
  "why_fde": str,           # 2-3 sentences: why this course matters for an FDE
  "prerequisites": [str],   # EXACT course codes from your task plan, e.g. ["C2", "D1"]; [] if none
  "tech": [str],            # 4-8 technologies, tools, libraries used
  "outcomes": [str],        # 6-8 course learning outcomes, action verbs ("Build...", "Design...", "Debug...")
  "assessments": [str],     # 3-5 assessments: knowledge checks, labs, project with rubric
  "assignments": [str],     # 3-5 practical assignments/labs during the course
  "project": str,           # final course project: name - one-sentence description
  "modules": [ MODULE, ... ]   # exact module titles and count from your task plan
}

MODULE = {
  "title": str,             # EXACT title from your task plan
  "description": str,        # 2-4 sentences, at least 30 words
  "purpose": str,           # 1-2 sentences
  "concepts": [str],        # 5-8 concepts and skills covered
  "why": str,               # 1-2 sentences why this module matters
  "prerequisites": [str],   # 2-4 short phrases of prior knowledge (words, not codes)
  "objectives": [str],       # 4-6 learning objectives
  "activities": [str],      # 3-5 practical activities and laboratories
  "competencies": [str],    # 4-6 expected competencies
  "chapters": [ CHAPTER, ... ]  # exact chapter titles and count from your task plan
}

CHAPTER = {
  "title": str,             # EXACT title from your task plan
  "description": str,       # 2-3 sentences, at least 20 words
  "understand": str,        # 1-2 sentences: what the learner will understand afterwards
  "why": str,               # 1 sentence
  "topics": [str],          # 4-7 chapter-level topics and subtopics
  "terms": [str],           # 4-8 technical terms introduced
  "examples": [str],        # 2-4 practical examples to include
  "demos": [str],           # coding demonstrations (may be [] for non-coding chapters)
  "applications": [str],    # 2-4 real-world engineering applications
  "exercises": [str],       # 2-4 exercises and knowledge checks
  "prerequisites": [str],   # 1-3 phrases
  "outcomes": [str],        # 3-5 outcomes
  "lessons": [ LESSON, ... ]
}

LESSON = {
  "title": str,             # specific and descriptive, at least 12 characters
  "description": str,       # 1-3 sentences, at least 12 words, specific to THIS lesson
  "concepts": [str],        # 2-4 items
  "topics": [str],          # 3-6 topics/subtopics; may use "topic: subtopic detail" form
  "objectives": [str],      # 2-4 items with action verbs (Explain/Build/Configure/Compare/Debug/Write)
  "terms": [str],           # 2-5 items
  "examples": [str],        # 1-3 items
  "demos": [str],           # coding demonstrations where applicable, else []
  "activities": [str],      # 1-2 hands-on activities
  "outcome": str,           # 1 sentence: the observable capability after this lesson
  "hours": 0.75             # one of 0.5, 0.75, 1, 1.5, 2
}

## Hour and count rules
- Lesson hours: short conceptual lessons 0.5-0.75; standard lessons 0.75-1; hands-on labs and guided projects 1-2. Hit your course hour target within about 15 percent.
- Lessons per chapter: 3-6 (foundational chapters may have 5-7). Chapters per module: as given in your task plan.
- "hours" values must be exactly one of 0.5, 0.75, 1, 1.5, 2 (use plain numbers).

## Quality bar (checked by the validator AND by review)
- Lesson titles unique within the course; no duplicated chapter titles.
- No two lesson descriptions in the same file may start with the same first four words.
- No banned vague title words: Basics, Advanced Topics, Miscellaneous, Overview (alone), Introduction (alone), Key/Core Concepts (alone), Fundamentals (alone), Other Topics.
- Strings contain no markdown, no smart punctuation, no emoji, no leading/trailing spaces.
- Terminology lists use real, correctly spelled technical terms.
- Objectives are learner-facing and measurable; avoid "understand X" alone - use "explain", "build", "configure", "write", "debug", "compare", "design".

## Validation (mandatory before you finish)
After writing each file, run:

    cd /home/z/my-project/scripts && python3 validate.py curriculum/school_<letter>_c<NN>.py

Fix every FAIL line and re-run until the file passes. Warnings should also be fixed unless there is a stated reason in your task plan. Do not edit validator.py, curriculum.py or any other file.

## Exemplar
Read `/home/z/my-project/scripts/curriculum/school_a_c01.py` before writing. Match its structure exactly (not its content). Note how lesson blocks pack specific, varied content into every field.

## Report back (final message)
Report ONLY these totals for your course: modules, chapters, lessons, total hours, and confirmation that validation passed. Include 5 sample lesson titles (one per module) so the reviewer can check title quality.
