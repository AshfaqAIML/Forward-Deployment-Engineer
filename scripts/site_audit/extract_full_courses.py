"""Extract full course objects and syllabus objects from the site HTML."""
import re, json

html = open('/tmp/site/index.html', encoding='utf-8').read()

def balanced_from(idx):
    """Given index of '{', return the full balanced object string."""
    depth = 0; j = idx; in_str = None
    while j < len(html):
        ch = html[j]
        if in_str:
            if ch == '\\': j += 2; continue
            if ch == in_str: in_str = None
        else:
            if ch in '"\'`': in_str = ch
            elif ch == '{': depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0: return html[idx:j+1]
        j += 1
    return None

def parse_fields(obj):
    """Simple top-level field parser: key: value pairs (strings, numbers, bools, arrays on one line)."""
    out = {}
    for m in re.finditer(r'(\w+):\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`|(\[[^\]]*\]|\{[^{}]*\}|true|false|[\d.]+))', obj):
        k, sv, bv, other = m.groups()
        out[k] = (sv if sv is not None else (bv if bv is not None else other))
    return out

# Course objects: contain status: and sort: and title:
courses = []
for m in re.finditer(r'subjectKey:\s*"[^"]*"', html):
    # find start of the object: search backwards for '{' at same nesting
    start = html.rfind('{', 0, m.start())
    obj = balanced_from(start)
    if obj and 'sort:' in obj and 'title:' in obj and 'blurb:' in obj:
        courses.append(obj)

seen = set()
print("=== COURSE OBJECTS ===")
course_list = []
for obj in courses:
    f = parse_fields(obj)
    key = f.get('title', '?')
    if key in seen: continue
    seen.add(key)
    course_list.append(f)
    print(f"id={f.get('id','-'):10s} stage={f.get('stage','-'):4s} school={f.get('school','-'):3s} status={f.get('status','-'):10s} sort={f.get('sort','-'):>3s} | {f.get('title','?')}")
    print(f"    blurb: {f.get('blurb','')[:110]}")

# Syllabus objects
print("\n=== SYLLABUS OBJECTS (syllabus({...})) ===")
syl = []
for m in re.finditer(r'syllabus\(\{', html):
    obj = balanced_from(html.index('{', m.start()))
    f = parse_fields(obj)
    syl.append(f)
    print(f"id={f.get('id','-'):12s} status={f.get('status','-'):8s} hours={f.get('hours','-'):4s} | {f.get('title', f.get('id','?'))}")
    if 'outcomes' in f:
        print(f"    outcomes: {f['outcomes'][:180]}")

json.dump({"course_objects": course_list, "syllabi": syl}, open('/tmp/site/courses_full.json','w'), indent=2, default=str)
print("\nsaved -> /tmp/site/courses_full.json")
