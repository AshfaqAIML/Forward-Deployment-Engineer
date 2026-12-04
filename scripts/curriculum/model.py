"""Shared data constructors for the FDE curriculum architecture.

Every content unit is a plain dict so it can be rendered by the docx,
xlsx and svg generators without transformation.
"""


def ch(num, title, scope, outcome, exercise, hours, lessons, tag="core"):
    """One chapter: a 2-4 hour study unit of 3-4 lessons plus one exercise."""
    return {
        "num": num,
        "title": title,
        "scope": scope,
        "outcome": outcome,
        "exercise": exercise,
        "hours": hours,
        "lessons": lessons,
        "tag": tag,
    }


def mod(num, title, chapters, tag="core"):
    """One module: a themed group of chapters; hours are the chapter sum."""
    return {"num": num, "title": title, "chapters": chapters, "tag": tag}


def course(num, title, desc, objectives, modules, tag="core"):
    """One course: a coherent skill block that ends in an assessment."""
    return {
        "num": num,
        "title": title,
        "desc": desc,
        "objectives": objectives,
        "modules": modules,
        "tag": tag,
    }


def school(num, name, purpose, why, prereqs, outcomes, tools, project, skills, courses):
    """One school: the top-level unit of the programme."""
    return {
        "num": num,
        "name": name,
        "purpose": purpose,
        "why": why,
        "prereqs": prereqs,  # list of school numbers
        "outcomes": outcomes,
        "tools": tools,
        "project": project,  # {"name", "what", "skills"}
        "skills": skills,
        "courses": courses,
    }


def hours_school(s):
    return sum(
        c["hours"] for co in s["courses"] for m in co["modules"] for c in m["chapters"]
    )


def hours_course(co):
    return sum(c["hours"] for m in co["modules"] for c in m["chapters"])


def hours_module(m):
    return sum(c["hours"] for c in m["chapters"])


def chapters_school(s):
    return [c for co in s["courses"] for m in co["modules"] for c in m["chapters"]]


def all_chapters(schools):
    for s in schools:
        for co in s["courses"]:
            for m in co["modules"]:
                for c in m["chapters"]:
                    yield s, co, m, c


TAG_LABEL = {"core": "Core", "optional": "Optional", "specialization": "Specialization"}
