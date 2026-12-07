"""Extract syllabus objects for key courses and the BOOKS array; check lit1 lessons."""
import re, json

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

# Check lit1 lessons
n = len(re.findall(r'course:\s*"lit1"', html))
print(f'occurrences of course:"lit1" in HTML: {n}')

# How lesson() and syllabus() are defined
m = re.search(r'(function lesson\(|const lesson\s*=|lesson\s*=\s*\()', html)
if m:
    print("\n=== lesson() definition context ===")
    print(html[m.start()-200:m.start()+400].replace('\n',' ')[:600])

m2 = re.search(r'(function syllabus\(|const syllabus\s*=|syllabus\s*=\s*\()', html)
if m2:
    print("\n=== syllabus() definition context ===")
    print(html[m2.start()-200:m2.start()+300].replace('\n',' ')[:500])

for cid in ["start", "fm", "prog1", "ai1"]:
    m = re.search(r'syllabus\(\{\s*id:\s*"' + cid + '"', html)
    if not m:
        print(f"\n### {cid}: no syllabus"); continue
    obj = balanced_from(html.index('{', m.start()))
    print(f"\n### SYLLABUS {cid} ({len(obj)} chars) ###")
    print(obj[:1800])
    print("  ...")
