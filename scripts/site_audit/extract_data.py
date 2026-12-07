"""Extract embedded JS data constants from the FDE Academy site HTML."""
import re, json, sys

html = open('/tmp/site/index.html', encoding='utf-8').read()

def extract_var(name):
    """Extract `const NAME = <value>;` where value is array/object literal or string."""
    for decl in (f"const {name} =", f"var {name} =", f"let {name} ="):
        i = html.find(decl)
        if i == -1:
            continue
        start = i + len(decl)
        while start < len(html) and html[start] in ' \t\r\n':
            start += 1
        if html[start] in '"\'`':
            q = html[start]
            j = start + 1
            while j < len(html):
                if html[j] == '\\':
                    j += 2
                    continue
                if html[j] == q:
                    break
                j += 1
            return html[start + 1:j]
        if html[start] in '[{(':
            depth = 0
            j = start
            in_str = None
            while j < len(html):
                ch = html[j]
                if in_str:
                    if ch == '\\':
                        j += 2
                        continue
                    if ch == in_str:
                        in_str = None
                else:
                    if ch in '"\'`':
                        in_str = ch
                    elif ch in '[{(':
                        depth += 1
                    elif ch in ']})':
                        depth -= 1
                        if depth == 0:
                            return html[start:j + 1]
                j += 1
        return None
    return None

names = ["STAGES", "SUBJECTS", "SYLLABI", "STATUSES", "STATUS_SUMMARY", "STATUS_LABEL", "STATUS_CLASS"]
for n in names:
    val = extract_var(n)
    if val is None:
        print(f"=== {n}: NOT FOUND ===")
        continue
    out = f"/tmp/site/{n}.js"
    open(out, 'w', encoding='utf-8').write(val)
    print(f"=== {n}: {len(val)} chars -> {out} ===")
    prev = val[:600].replace('\n', ' ')
    print(prev)
    print()
