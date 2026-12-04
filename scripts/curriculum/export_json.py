"""Export the curriculum data as JSON for the docx-js builder."""

import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from meta import (STAGES, SUBJECT_AREAS, ROLE_MAP, ROLES, ASSESSMENT_LEVELS,
                  ASSESSMENT_PHILOSOPHY, RUBRIC_SCALE, AI_USE_POLICY, STUDY_SEQUENCE,
                  PLACEMENT_NOTE, TECH_CHOICES, REFERENCES, PROGRAM_TITLE,
                  PROGRAM_SUBTITLE, DOC_TITLE, DOC_VERSION, DOC_DATE)
from s01 import S1
from s02 import S2
from s03 import S3
from s04 import S4
from s05 import S5
from s06 import S6
from s07 import S7
from s08 import S8
from s09 import S9
from s10 import S10
from s11 import S11
from s12 import S12
from s13 import S13
from s14 import S14
from s15 import S15
from s16 import S16
from s17 import S17
from s18 import S18
from model import hours_school, hours_course, hours_module, TAG_LABEL

SCHOOLS = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18]


def school_stage(num):
    return 1 if num <= 6 else 2 if num <= 12 else 3 if num <= 17 else 4


def hours_str(h):
    return f"{h:g}"


def build_school(s):
    out = {
        "num": s["num"],
        "id": f"S{s['num']}",
        "name": s["name"],
        "stage": school_stage(s["num"]),
        "purpose": s["purpose"],
        "why": s["why"],
        "prereq_ids": [f"S{p}" for p in s["prereqs"]],
        "prereq_label": ", ".join(f"S{p}" for p in s["prereqs"]) if s["prereqs"] else "None",
        "outcomes": s["outcomes"],
        "tools": s["tools"],
        "project": s["project"],
        "skills": s["skills"],
        "hours": hours_str(hours_school(s)),
        "hours_num": hours_school(s),
        "chapter_count": sum(len(m["chapters"]) for c in s["courses"] for m in c["modules"]),
        "lesson_count": sum(len(ch["lessons"]) for c in s["courses"] for m in c["modules"] for ch in m["chapters"]),
        "courses": [],
    }
    for c in s["courses"]:
        co = {
            "num": c["num"],
            "id": f"S{s['num']}-C{c['num']}",
            "title": c["title"],
            "desc": c["desc"],
            "objectives": c["objectives"],
            "tag": TAG_LABEL[c["tag"]],
            "hours": hours_str(hours_course(c)),
            "module_count": len(c["modules"]),
            "modules": [],
        }
        for m in c["modules"]:
            mo = {
                "num": m["num"],
                "id": f"S{s['num']}-C{c['num']}-M{m['num']}",
                "title": m["title"],
                "tag": TAG_LABEL[m["tag"]],
                "hours": hours_str(hours_module(m)),
                "chapters": [],
            }
            for ch in m["chapters"]:
                mo["chapters"].append({
                    "num": ch["num"],
                    "id": f"S{s['num']}-C{c['num']}-M{m['num']}-Ch{ch['num']}",
                    "title": ch["title"],
                    "scope": ch["scope"],
                    "outcome": ch["outcome"],
                    "exercise": ch["exercise"],
                    "hours": hours_str(ch["hours"]),
                    "tag": TAG_LABEL[ch["tag"]],
                    "lessons": [
                        {"n": i + 1,
                         "id": f"S{s['num']}-C{c['num']}-M{m['num']}-Ch{ch['num']}-L{i+1}",
                         "title": l}
                        for i, l in enumerate(ch["lessons"])
                    ],
                })
            co["modules"].append(mo)
        out["courses"].append(co)
    return out


stages_out = []
for st in STAGES:
    schools = [s for s in SCHOOLS if school_stage(s["num"]) == st["num"]]
    hours = sum(hours_school(s) for s in schools)
    chapters = sum(len([ch for c in s["courses"] for m in c["modules"] for ch in m["chapters"]]) for s in schools)
    stages_out.append({
        "num": st["num"], "name": st["name"], "schools": st["schools"],
        "intent": st["intent"], "gate": st["gate"],
        "school_nums": [s["num"] for s in schools],
        "hours": hours_str(hours), "hours_num": hours,
        "chapter_count": chapters,
    })

totals = {
    "hours": sum(hours_school(s) for s in SCHOOLS),
    "courses": sum(len(s["courses"]) for s in SCHOOLS),
    "modules": sum(len(c["modules"]) for s in SCHOOLS for c in s["courses"]),
    "chapters": sum(len(m["chapters"]) for s in SCHOOLS for c in s["courses"] for m in c["modules"]),
    "lessons": sum(len(ch["lessons"]) for s in SCHOOLS for c in s["courses"] for m in c["modules"] for ch in m["chapters"]),
    "core_hours": sum(ch["hours"] for s in SCHOOLS for c in s["courses"] for m in c["modules"] for ch in m["chapters"] if ch["tag"] == "core"),
    "optional_hours": sum(ch["hours"] for s in SCHOOLS for c in s["courses"] for m in c["modules"] for ch in m["chapters"] if ch["tag"] == "optional"),
    "specialization_hours": sum(ch["hours"] for s in SCHOOLS for c in s["courses"] for m in c["modules"] for ch in m["chapters"] if ch["tag"] == "specialization"),
}
totals = {k: (hours_str(v) if "hours" in k else v) for k, v in totals.items()}

data = {
    "program": {"title": PROGRAM_TITLE, "subtitle": PROGRAM_SUBTITLE,
                 "doc_title": DOC_TITLE, "version": DOC_VERSION, "date": DOC_DATE},
    "stages": stages_out,
    "schools": [build_school(s) for s in SCHOOLS],
    "subject_areas": [{"area": a, "home": h, "note": n} for a, h, n in SUBJECT_AREAS],
    "role_map": {"roles": ROLES, "rows": ROLE_MAP},
    "assessment": {"philosophy": ASSESSMENT_PHILOSOPHY, "levels": ASSESSMENT_LEVELS,
                   "rubric_scale": RUBRIC_SCALE, "ai_use_policy": AI_USE_POLICY},
    "study_sequence": STUDY_SEQUENCE,
    "placement_note": PLACEMENT_NOTE,
    "tech_choices": [{"area": a, "choice": c, "why": w, "transfer": t} for a, c, w, t in TECH_CHOICES],
    "references": [{"group": g, "items": [{"name": n, "url": u} for n, u in items]} for g, items in REFERENCES],
    "totals": totals,
}

out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "curriculum.json")
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
print(f"Wrote {out_path} ({os.path.getsize(out_path)/1024:.0f} KB)")
print(json.dumps(totals, indent=1))
