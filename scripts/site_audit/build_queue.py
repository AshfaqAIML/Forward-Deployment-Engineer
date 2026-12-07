"""Build the definitive course inventory + remaining work queue from extracted site data."""
import json, re

data = json.load(open('/tmp/site/courses_full.json'))
courses = data['course_objects']

# lesson counts per course from inventory
inv = json.load(open('/tmp/site/inventory.json'))
counts = {}
for l in inv['lessons']:
    counts[l['course']] = counts.get(l['course'], 0) + 1

# syllabus listed lesson counts per course
html = open('/tmp/site/index.html', encoding='utf-8').read()

def balanced_from(idx):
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

syl_counts = {}
syl_status = {}
syl_modules = {}
for m in re.finditer(r'syllabus\(\{', html):
    obj = balanced_from(html.index('{', m.start()))
    cid = re.search(r'id:\s*"([^"]+)"', obj).group(1)
    st = re.search(r'status:\s*"([^"]+)"', obj).group(1)
    mods = re.findall(r'title:\s*"[^"]+",\s*chapters:\s*\[', obj)
    n_lessons = len(re.findall(r'L\("', obj))
    has_modules = bool(re.search(r'modules:\s*\[\s*\{', obj))
    syl_status[cid] = st
    syl_modules[cid] = has_modules
    syl_counts[cid] = n_lessons

print(f"{'sort':>4s} {'id':10s} {'status':12s} {'live':>4s} {'listed':>6s} {'real':>4s} {'stage':5s} title")
rows = []
for c in sorted(courses, key=lambda x: int(x.get('sort', 0))):
    cid = c['id']
    rows.append({
        'sort': c.get('sort'), 'id': cid, 'status': c.get('status'), 'stage': c.get('stage'),
        'title': c.get('title'), 'real_lessons': counts.get(cid, 0),
        'listed_lessons': syl_counts.get(cid, 0), 'syllabus_status': syl_status.get(cid),
        'has_module_plan': syl_modules.get(cid, False), 'hours': None,
    })
    print(f"{c.get('sort'):>4s} {cid:10s} {c.get('status'):12s} {syl_status.get(cid,'-'):>4s} {syl_counts.get(cid,0):>6d} {counts.get(cid,0):>4d} {c.get('stage','?'):5s} {c.get('title')}")

json.dump(rows, open('/home/z/my-project/scripts/site_audit/queue.json', 'w'), indent=2)

# lit1 module breakdown for the queue
m = re.search(r'syllabus\(\{\s*id:\s*"lit1"', html)
obj = balanced_from(html.index('{', m.start()))
open('/tmp/site/syllabus_lit1.js', 'w').write(obj)
mods = re.findall(r'\{ title: "([^"]+)", chapters: \[', obj)
print("\nlit1 modules:", mods)
ch_counts = [len(re.findall(r'title: "([^"]+)", lessons:', seg)) for seg in obj.split('}, { title: "') if 'chapters' in seg]
# simpler: count chapters per module
import re as r2
titles = r2.findall(r'\{ title: "([^"]+)", chapters', obj)
print("module titles:", titles)
