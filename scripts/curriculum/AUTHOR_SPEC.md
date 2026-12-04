# Curriculum Authoring Specification (MANDATORY — read fully before writing anything)

You are authoring part of the master syllabus for the **Forward Deployed Engineer — Entry-Level to Job-Ready Programme**. Your output is structured JSON data that will be compiled into the official master curriculum document and spreadsheet. It must be complete, precise and machine-validatable.

Global input: `/home/z/my-project/scripts/curriculum/skeleton.json` — the source of truth for School codes/titles/hours, Course codes/titles/hours/tags, and Module codes/titles/hours. **Titles and hours in skeleton.json are fixed. Never change, renumber, add or remove any school, course or module.** The `hint` and `desc_hint` fields define the intended content scope of each module/course — follow them.

## Files you must write

1. `/home/z/my-project/scripts/curriculum/schools/{X}.json` — one file for your School (X = your school letter, e.g. `A`).
2. `/home/z/my-project/scripts/curriculum/courses/{CODE}.json` — one file per course of your school (e.g. `C1.json`).

Write valid UTF-8 JSON: double quotes, no trailing commas, no comments, no duplicate keys.

## File 1: schools/{X}.json

```json
{
  "code": "A",
  "title": "<EXACT title from skeleton.json>",
  "description": "4-6 sentences describing the school",
  "purpose": "2-3 sentences on purpose and importance",
  "skills": ["6-10 skills the learner will develop"],
  "prerequisites": "1-2 sentences naming prerequisite schools/courses, or 'None — this is the entry point of the programme.'",
  "outcomes": ["5-8 learning outcomes, each starting with a verb"],
  "deliverables": ["3-6 practical deliverables produced in this school"],
  "fde_relationship": "3-4 sentences on the relationship to Forward Deployed Engineering"
}
```

## File 2: courses/{CODE}.json

```json
{
  "code": "C1",
  "school": "C",
  "title": "<EXACT title from skeleton.json>",
  "hours": 55,
  "tag": "core",
  "description": "3-5 sentences",
  "studies": ["4-6 items describing what the learner will study"],
  "why_fde": "2-3 sentences on why this subject matters for an FDE",
  "prerequisites": "1-2 sentences with prerequisite course codes (e.g. 'Learners should have completed C1 and D2.')",
  "technologies": ["4-8 technologies, libraries and tools used"],
  "outcomes": ["5-8 course learning outcomes, each starting with 'Learners can ...'"],
  "assignments": ["2-4 practical assignments/projects, each 'Name — one-line description'"],
  "final_assessment": "1-2 sentences describing the end-of-course assessment",
  "modules": [
    {
      "code": "C1-M01",
      "title": "<EXACT title from skeleton.json>",
      "hours": 11,
      "description": "3-4 sentences",
      "purpose": "1-2 sentences",
      "concepts_skills": ["5-8 concepts and skills covered"],
      "why_important": "1-2 sentences",
      "prerequisites": "1 sentence (course codes or 'None within this course')",
      "objectives": ["4-6 learning objectives, verb-first"],
      "activities": ["2-4 practical activities and laboratories"],
      "competencies": ["3-5 expected competencies"],
      "chapters": [
        {
          "n": 1,
          "title": "Descriptive Chapter Title",
          "hours": 5.5,
          "description": "3-4 sentences",
          "understanding": "1-2 sentences: what the learner will understand after studying it",
          "why_important": "1 sentence",
          "terms": ["4-7 technical terms introduced"],
          "examples": ["2-4 practical examples to include"],
          "applications": ["2-3 real-world engineering applications"],
          "exercises": ["2-4 exercises and assessments"],
          "prereq_concepts": "1 sentence naming prerequisite concepts",
          "outcomes": ["3-5 expected learning outcomes, verb-first"],
          "lessons": [
            {
              "n": 1,
              "title": "Exact Lesson Title",
              "description": "2-3 sentences (25-50 words) describing the lesson",
              "concepts": ["2-3 key concepts covered"],
              "topics": ["3-6 topics and subtopics"],
              "terms": ["2-4 terms introduced"],
              "example": "1 sentence describing a concrete practical example or coding demonstration; use '—' only if purely theoretical",
              "hands_on": "1 sentence describing the hands-on activity",
              "objective": "1 sentence: 'Learners will be able to ...'",
              "outcome": "1 sentence: the observable expected result",
              "hours": 2.0
            }
          ]
        }
      ]
    }
  ]
}
```

## Structural rules (validated — HARD constraints)

1. Chapter count: **exactly 2 or 3 chapters per module** (use 3 only when the module needs the spread).
2. Chapter `n` is a **single sequence across the whole course**, starting at 1 and incrementing by 1 (module M01 may hold chapters 1-2, M02 holds 3-5, etc.). Chapter codes are generated as `{COURSE}-C{n:02d}` and lesson codes as `{COURSE}-C{n:02d}-L{lesson n:02d}`.
3. Lesson count: **3 to 5 lessons per chapter**.
4. Lesson `n` starts at 1 within each chapter, increments by 1.
5. Hours: lesson hours are multiples of 0.5, between 0.5 and 3.0; lessons in a chapter sum EXACTLY to the chapter hours; chapters in a module sum EXACTLY to the module hours from skeleton.json.
6. Module codes, titles, hours must match skeleton.json exactly and appear in skeleton order.
7. Every title (chapter, lesson) must be unique within the whole school file set.
8. All JSON string fields must be present and non-empty (use '—' for `example` only when purely theoretical).

## Writing quality rules

- **Titles must be specific and descriptive.** Good: "What Is Python and Why Is It Used?", "Installing Python on Windows", "Writing JOIN Queries Across Three Tables", "Debugging a Training Run That Will Not Converge". Bad (forbidden): "Introduction to Concepts", "Understanding Basics", "Advanced Topics", "Overview", "Miscellaneous Topics", any title of one or two vague words.
- Sequence lessons logically: concepts first, then practice, then integration/troubleshooting where relevant.
- Write in clear professional English for a syllabus read by educators and learners. Third person ("Learners ..."). No marketing language.
- Stay inside your module's `hint` scope. Other schools cover adjacent material at different depths — your chapter must take ITS angle (stated in the hint) and not drift into another school's content.
- `terms` must be genuine technical terminology, 1-4 words each.
- `hands_on` and `example` must be concrete and executable/demonstrable, e.g. "Write a bash script that backs up a folder to a timestamped archive", "Demo: calling the weather API and printing the parsed JSON".
- Estimated hour values must be realistic for the content described.

## Validation (mandatory before you finish)

Run from `/home/z/my-project`:

```
cd /home/z/my-project && python3 scripts/curriculum/validate_school.py X
```

Fix every `ERROR` until the validator prints `PASS`. Warnings should be fixed when reasonable.

## Hard limits

- Do NOT modify `skeleton.json`, `AUTHOR_SPEC.md`, `validate_school.py`, or any file belonging to another school.
- Do NOT create any file other than the ones listed above.
