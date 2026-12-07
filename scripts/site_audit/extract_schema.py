"""Extract full lesson and syllabus objects to understand the site's content schema."""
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

# 1. Full lesson object st-1 (first lesson) - show schema
m = re.search(r'lesson\(\{', html)
if m:
    obj = balanced_from(html.index('{', m.start()))
    print("=== LESSON st-1 SCHEMA (first 3500 chars) ===")
    print(obj[:3500])
    print(f"\n... total length: {len(obj)} chars")

# 2. Full syllabus object for lit1 (in_progress course)
m = re.search(r'syllabus\(\{\s*id:\s*"lit1"', html)
if m:
    obj = balanced_from(html.index('{', m.start()))
    print("\n\n=== SYLLABUS lit1 (first 4000 chars) ===")
    print(obj[:4000])
    print(f"\n... total length: {len(obj)} chars")
    open('/tmp/site/syllabus_lit1.js','w').write(obj)
