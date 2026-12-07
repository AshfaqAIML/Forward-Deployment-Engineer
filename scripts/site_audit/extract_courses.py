"""Extract all course records and lesson definitions from the FDE Academy site HTML."""
import re, json

html = open('/tmp/site/index.html', encoding='utf-8').read()

# ---- 1. Course records: look for objects with school/subjectKey/status fields ----
course_pat = re.compile(
    r'\{\s*id:\s*"(?P<id>[^"]+)",\s*school:\s*"(?P<school>[^"]*)",\s*subjectKey:\s*"(?P<subject>[^"]*)",\s*'
    r'status:\s*"(?P<status>[^"]+)",\s*sort:\s*(?P<sort>\d+),\s*title:\s*"(?P<title>[^"]+)",\s*'
    r'subject:\s*"(?P<subjectname>[^"]*)",\s*difficulty:\s*"(?P<difficulty>[^"]*)",\s*blurb:\s*"(?P<blurb>[^"]*)"',
    re.S)

courses = []
for m in course_pat.finditer(html):
    courses.append(m.groupdict())

print(f"=== COURSE RECORDS: {len(courses)} ===")
for c in courses:
    print(f"{c['id']:28s} stage-school={c['school'] or '-':3s} subject={c['subject'] or '-':14s} status={c['status']:10s} sort={c['sort']:>3s} | {c['title']}")

# ---- 2. Lessons: lesson({ id: "...", course: "...", stage: "...", module: "..." ... }) ----
lesson_pat = re.compile(r'lesson\(\{\s*id:\s*"(?P<id>[^"]+)",\s*course:\s*"(?P<course>[^"]*)",\s*stage:\s*"(?P<stage>[^"]*)",\s*module:\s*"(?P<module>[^"]*)"')
lessons = [m.groupdict() for m in lesson_pat.finditer(html)]
print(f"\n=== LESSON DEFINITIONS: {len(lessons)} ===")
by_course = {}
for l in lessons:
    by_course.setdefault(l['course'], []).append(l)
for course_id, ls in sorted(by_course.items()):
    print(f"\nCourse '{course_id}' ({len(ls)} lessons):")
    for l in ls:
        print(f"   {l['id']:10s} stage={l['stage']:4s} module={l['module']}")

json.dump({"courses": courses, "lessons": lessons}, open('/tmp/site/inventory.json', 'w'), indent=2)
print("\nsaved -> /tmp/site/inventory.json")
