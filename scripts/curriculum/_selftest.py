#!/usr/bin/env python3
"""Selftest for validate_school.py using a tiny synthetic skeleton and school Z."""
import json, os, subprocess, sys, tempfile

def build(root):
    os.makedirs(os.path.join(root, "schools"), exist_ok=True)
    os.makedirs(os.path.join(root, "courses"), exist_ok=True)
    sk = {
        "programme": {"title": "t"},
        "stages": [{"code": "S1", "title": "s", "weeks": 1, "schools": ["Z"], "hours": 10, "description": "d"}],
        "schools": [{
            "code": "Z", "stage": "S1", "hours": 10, "diagram_label": "Z",
            "title": "School Z — Test School for Validator Verification",
            "courses": [{
                "code": "Z1", "order": 1, "hours": 10, "tag": "core",
                "title": "Test Course for Validator Verification",
                "desc_hint": "h",
                "modules": [
                    {"code": "Z1-M01", "hours": 5, "title": "First Test Module for the Validator", "hint": "h"},
                    {"code": "Z1-M02", "hours": 5, "title": "Second Test Module for the Validator", "hint": "h"},
                ],
            }],
        }],
    }
    json.dump(sk, open(os.path.join(root, "skeleton.json"), "w"))

    school_meta = {
        "code": "Z", "title": "School Z — Test School for Validator Verification",
        "description": "A synthetic school used purely for validator testing with more than forty words included here so that every single length check that guards against missing or thin descriptions in the real authored curriculum data will clearly pass when this particular fixture file is validated end to end.",
        "purpose": "This synthetic school exists purely and simply for validator testing purposes, making sure that the purpose field comfortably exceeds the required minimum word count.",
        "skills": ["skill one", "skill two", "skill three", "skill four", "skill five", "skill six"],
        "prerequisites": "None — this is the entry point of the programme.",
        "outcomes": ["outcome one", "outcome two", "outcome three", "outcome four", "outcome five"],
        "deliverables": ["deliverable one", "deliverable two", "deliverable three"],
        "fde_relationship": "A synthetic relationship statement that is long enough to pass the minimum word count checks without any trouble at all.",
    }
    json.dump(school_meta, open(os.path.join(root, "schools", "Z.json"), "w"))

    def lesson(n, title, hours=1.0):
        return {
            "n": n, "title": title,
            "description": "This synthetic lesson description contains enough words to comfortably satisfy the minimum word requirement checks.",
            "concepts": ["concept a", "concept b"], "topics": ["topic a", "topic b", "topic c"],
            "terms": ["term a", "term b"],
            "example": "A concrete synthetic example that demonstrates something useful.",
            "hands_on": "Complete a small synthetic activity to verify the tooling works.",
            "objective": "Learners will be able to complete synthetic validation activities.",
            "outcome": "The validator passes cleanly with valid input data.",
            "hours": hours,
        }


    def chapter(n, title, hours, lspecs):
        return {
            "n": n, "title": title, "hours": hours,
            "description": "A synthetic chapter description with more than twenty words so that the validator length checks will pass correctly on this test fixture data.",
            "understanding": "The learner will understand how validation fixtures work here.",
            "why_important": "Validation keeps generated curriculum data consistent.",
            "terms": ["t1", "t2", "t3", "t4"], "examples": ["ex1", "ex2"],
            "applications": ["app1", "app2"], "exercises": ["exr1", "exr2"],
            "prereq_concepts": "Previous chapters of this test course.",
            "outcomes": ["o1", "o2", "o3"],
            "lessons": [lesson(i + 1, t, h) for i, (t, h) in enumerate(lspecs)],
        }

    def module(code, title, hours, chapters):
        return {
            "code": code, "title": title, "hours": hours,
            "description": "A synthetic module description with comfortably more than twenty-five words in it so that the validator will accept this particular fixture without any errors being raised at all.",
            "purpose": "This module exists to test the validator end to end.",
            "concepts_skills": ["c1", "c2", "c3", "c4"], "why_important": "Testing keeps the entire pipeline honest and trustworthy throughout.",
            "prerequisites": "None within this course.",
            "objectives": ["obj1", "obj2", "obj3"], "activities": ["act1", "act2"],
            "competencies": ["comp1", "comp2", "comp3"], "chapters": chapters,
        }

    course = {
        "code": "Z1", "school": "Z", "title": "Test Course for Validator Verification",
        "hours": 10, "tag": "core",
        "description": "A synthetic course description that is comfortably longer than thirty words in total so that all of the validator's many minimum length checks will pass cleanly when this fixture data is included in the end to end selftest run.",
        "studies": ["s1", "s2", "s3", "s4"],
        "why_fde": "This synthetic course matters greatly for testing the FDE pipeline, because it exercises every check end to end.",
        "prerequisites": "None — entry course for this synthetic school.",
        "technologies": ["t1", "t2", "t3"],
        "outcomes": ["Learners can do one thing.", "Learners can do two things.", "Learners can do three things.", "Learners can do four things.", "Learners can do five things."],
        "assignments": ["Assignment one — synthetic", "Assignment two — synthetic"],
        "final_assessment": "A synthetic final assessment for the fixture course.",
        "modules": [
            module("Z1-M01", "First Test Module for the Validator", 5, [
                chapter(1, "How the Synthetic Test Pipeline Works", 2.5,
                        [("What the Synthetic Pipeline Is and Why It Exists", 1.0), ("Running the Synthetic Pipeline Step by Step", 1.0), ("Troubleshooting Synthetic Pipeline Failures", 0.5)]),
                chapter(2, "Configuring the Synthetic Test Environment", 2.5,
                        [("Configuring Inputs for the Synthetic Environment", 0.5), ("Validating Synthetic Outputs Correctly", 1.0), ("Extending the Synthetic Environment Further", 1.0)]),
            ]),
            module("Z1-M02", "Second Test Module for the Validator", 5, [
                chapter(3, "Building Reliable Synthetic Fixtures", 2.5,
                        [("Designing a Reliable Synthetic Fixture", 1.0), ("Writing Fixture Data by Hand", 1.0), ("Reviewing Fixtures for Common Errors", 0.5)]),
                chapter(4, "Shipping the Synthetic Validator", 2.5,
                        [("Packaging the Validator for Reuse", 1.0), ("Running the Validator in CI", 0.5), ("Interpreting Validator Output Reports", 1.0)]),
            ]),
        ],
    }
    json.dump(course, open(os.path.join(root, "courses", "Z1.json"), "w"))

def run(root):
    return subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "validate_school.py"),
                           "Z", "--root", root], capture_output=True, text=True)

def main():
    ok = True
    with tempfile.TemporaryDirectory() as root:
        build(root)
        r = run(root)
        print("VALID CASE STDOUT:\n", r.stdout, r.stderr)
        if "PASS" not in r.stdout or r.returncode != 0:
            ok = False; print("SELFTEST FAIL: valid fixture did not PASS")
        # corrupt: bump one lesson hours
        p = os.path.join(root, "courses", "Z1.json")
        c = json.load(open(p)); c["modules"][0]["chapters"][0]["lessons"][0]["hours"] = 2.5
        json.dump(c, open(p, "w"))
        r = run(root)
        print("INVALID CASE STDOUT:\n", r.stdout, r.stderr)
        if r.returncode == 0 or "ERROR" not in r.stdout:
            ok = False; print("SELFTEST FAIL: invalid fixture did not FAIL")
    print("SELFTEST PASS" if ok else "SELFTEST FAIL")
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()
