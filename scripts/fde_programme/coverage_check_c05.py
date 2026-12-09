#!/usr/bin/env python3
"""Coverage checker for chapter A1-C05 (fda-13, fda-14, fda-15).

Verifies that the generated lesson texts cover every field of the three
syllabus entries (A1-C05-L01/L02/L03) and every chapter-level term,
example, application and exercise of the A1-C05 syllabus entry in the
master curriculum (v1.0, 2026-12-04), page 28 of the source PDF.

Run from the repo root:  python3 scripts/fde_programme/coverage_check_c05.py
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

FILES = {
    "fda-13": os.path.join(HERE, "fda13_lesson.js"),
    "fda-14": os.path.join(HERE, "fda14_lesson.js"),
    "fda-15": os.path.join(HERE, "fda15_lesson.js"),
}


def load(which):
    with open(FILES[which], encoding="utf-8") as fh:
        return fh.read()


# (unit, field, file, [required substrings — every one must appear])
CHECKS = [
    # ---------------- A1-C05-L01 — The Adoption Curve (1.5 h) ----------------
    ("A1-C05-L01", "lesson id / minutes", "fda-13", ['id: "fda-13"', "minutes: 90"]),
    ("A1-C05-L01", "title", "fda-13", ["The Adoption Curve: Awareness, Pilot, Proof and Production Scale"]),
    ("A1-C05-L01", "concepts", "fda-13", ["adoption stages", "scale-up"]),
    ("A1-C05-L01", "topic 1", "fda-13", ["Awareness and vendor scanning", "vendor scanning"]),
    ("A1-C05-L01", "topic 2", "fda-13", ["Pilot projects and their success criteria", "success criteria"]),
    ("A1-C05-L01", "topic 3", "fda-13", ["Proof-of-value and procurement", "procurement"]),
    ("A1-C05-L01", "topic 4", "fda-13", ["Production rollout and change management", "rollout", "change management"]),
    ("A1-C05-L01", "terminology", "fda-13", ["pilot", "proof of value", "rollout", "change management"]),
    ("A1-C05-L01", "demonstration", "fda-13", ["European insurer", "400-user", "four quarters", "claims"]),
    ("A1-C05-L01", "hands-on activity", "fda-13", ["ten case cards", "adoption curve", "one-line stage justification"]),
    ("A1-C05-L01", "learning objective", "fda-13", ["describe and diagnose the four main stages of enterprise AI adoption"]),
    ("A1-C05-L01", "expected outcome", "fda-13", ["adoption-curve board with justified placements"]),

    # ---------------- A1-C05-L02 — Why AI Pilots Stall (1 h) ----------------
    ("A1-C05-L02", "lesson id / minutes", "fda-14", ['id: "fda-14"', "minutes: 60"]),
    ("A1-C05-L02", "title", "fda-14", ["Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance"]),
    ("A1-C05-L02", "concepts", "fda-14", ["adoption barriers", "mitigation plays"]),
    ("A1-C05-L02", "topic 1", "fda-14", ["Data readiness and quality debt", "quality debt"]),
    ("A1-C05-L02", "topic 2", "fda-14", ["Trust, governance and model risk review", "model governance", "model risk review"]),
    ("A1-C05-L02", "topic 3", "fda-14", ["Skills gaps in customer teams", "skills gap"]),
    ("A1-C05-L02", "topic 4", "fda-14", ["Regulatory and compliance gates", "compliance gate"]),
    ("A1-C05-L02", "topic 5", "fda-14", ["Mitigation plays FDEs can execute", "mitigation play"]),
    ("A1-C05-L02", "terminology", "fda-14", ["data readiness", "model governance", "compliance gate", "mitigation play"]),
    ("A1-C05-L02", "demonstration", "fda-14", ["pharmaceutical", "compliance gate", "unblocked", "validation protocol", "shadow"]),
    ("A1-C05-L02", "hands-on activity", "fda-14", ["five barrier scenarios", "mitigation plays", "draft the first email"]),
    ("A1-C05-L02", "learning objective", "fda-14", ["identify the four common adoption barriers and propose mitigations"]),
    ("A1-C05-L02", "expected outcome", "fda-14", ["barrier-mitigation matching sheet", "mitigation email"]),

    # ---------------- A1-C05-L03 — Where Value Concentrates (0.5 h) ----------------
    ("A1-C05-L03", "lesson id / minutes", "fda-15", ['id: "fda-15"', "minutes: 30"]),
    ("A1-C05-L03", "title", "fda-15", ["Where Value Concentrates: Use Cases That Reach Production"]),
    ("A1-C05-L03", "concepts", "fda-15", ["value concentration", "use case patterns"]),
    ("A1-C05-L03", "topic 1", "fda-15", ["High-frequency document workflows", "exception queue"]),
    ("A1-C05-L03", "topic 2", "fda-15", ["Customer support automation", "deflection"]),
    ("A1-C05-L03", "topic 3", "fda-15", ["Code and developer productivity", "cycle time"]),
    ("A1-C05-L03", "topic 4", "fda-15", ["Proprietary data advantage", "proprietary data"]),
    ("A1-C05-L03", "topic 5", "fda-15", ["Why showcase demos rarely scale", "showcase"]),
    ("A1-C05-L03", "terminology", "fda-15", ["use case", "workflow automation", "proprietary data", "measurable value"]),
    ("A1-C05-L03", "demonstration", "fda-15", ["rank four", "production success", "survey"]),
    ("A1-C05-L03", "hands-on activity", "fda-15", ["six use case cards", "top two", "defend"]),
    ("A1-C05-L03", "learning objective", "fda-15", ["explain which AI use case patterns concentrate durable value"]),
    ("A1-C05-L03", "expected outcome", "fda-15", ["ranked use case list", "two-sentence rationale"]),

    # ---------------- Chapter-level terms (A1-C05 syllabus) ----------------
    ("A1-C05", "chapter term: pilot", "fda-13", ["pilot"]),
    ("A1-C05", "chapter term: proof of concept", "fda-13", ["proof of concept"]),
    ("A1-C05", "chapter term: production", "fda-13", ["production"]),
    ("A1-C05", "chapter term: data readiness", "fda-14", ["data readiness"]),
    ("A1-C05", "chapter term: change management", "fda-13", ["change management"]),
    ("A1-C05", "chapter term: ROI case", "fda-13", ["ROI case"]),

    # ---------------- Chapter-level examples ----------------
    ("A1-C05", "example: retailer stuck at pilot, messy product data", "fda-14", ["retailer", "product data", "pilot"]),
    ("A1-C05", "example: bank scaled document automation after compliance sign-off", "fda-14", ["bank", "document automation", "compliance sign-off"]),
    ("A1-C05", "example: hospital network adoption through nurse champions", "fda-13", ["hospital network", "nurse champions"]),

    # ---------------- Chapter-level applications ----------------
    ("A1-C05", "application: diagnosing adoption stage", "fda-13", ["diagnos"]),
    ("A1-C05", "application: choosing success metrics that match the stage", "fda-13", ["success metrics that match"]),
    ("A1-C05", "application: planning engagement activities that unblock stalled adoption", "fda-14", ["planning engagement activities that unblock stalled adoption"]),

    # ---------------- Chapter-level exercises ----------------
    ("A1-C05", "exercise: sort ten case cards along the adoption curve", "fda-13", ["ten", "adoption-curve board"]),
    ("A1-C05", "exercise: match five common barriers to standard mitigations", "fda-14", ["matching sheet", "five scenarios"]),
    ("A1-C05", "exercise: rank four AI use cases by value concentration", "fda-15", ["rank four", "value concentration"]),

    # ---------------- Chapter learning outcomes ----------------
    ("A1-C05", "outcome: describe the stages of enterprise AI adoption", "fda-13", ["adoption stages"]),
    ("A1-C05", "outcome: diagnose a customer's current adoption stage", "fda-13", ["diagnose"]),
    ("A1-C05", "outcome: identify barriers and select appropriate mitigations", "fda-14", ["barrier", "mitigation"]),
    ("A1-C05", "outcome: explain where value concentrates across AI use cases", "fda-15", ["value concentrates"]),
]


def main():
    texts = {key: load(key) for key in FILES}
    failures = []
    for unit, field, which, needles in CHECKS:
        hay = texts[which]
        missing = [n for n in needles if n.lower() not in hay.lower()]
        if missing:
            failures.append((unit, field, which, missing))

    print(f"Chapter A1-C05 coverage check — {len(CHECKS)} field checks across 3 lessons")
    if failures:
        for unit, field, which, missing in failures:
            print(f"  MISSING [{unit}] {field} (in {which}): {missing}")
        print("COVERAGE: GAPS FOUND")
        sys.exit(1)
    print("COVERAGE: FULL COVERAGE — every lesson field, chapter term, example,")
    print("application, exercise and chapter learning outcome of the A1-C05")
    print("syllabus entry is present in the generated lesson texts.")


if __name__ == "__main__":
    main()
