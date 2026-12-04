"""Post-process the docx for WPS/Office compatibility:
1. Remove docx-js's cached first TOC entry (duplicate of the first placeholder entry).
2. Footer instrText: front-matter footers get PAGE \\* ROMAN, body footers PAGE \\* arabic.
3. Remove empty <w:pgNumType/> from any section.
"""

import re, shutil, sys, zipfile

F = sys.argv[1] if len(sys.argv) > 1 else "/home/z/my-project/download/FDE_Curriculum_Architecture.docx"
TMP = F + ".tmp"

with zipfile.ZipFile(F, "r") as zin:
    names = zin.namelist()
    items = {n: zin.read(n) for n in names}

# ---- 1. remove docx-js cached TOC entry (hyperlink inside the field-start paragraph) ----
doc = items["word/document.xml"].decode("utf-8")
# docx-js emits the field-start paragraph with a cached hyperlink entry of the first heading.
# The placeholder script inserts the full entry list after it, so the cached one is a duplicate.
# Remove any <w:hyperlink ...>...</w:hyperlink> that sits between the TOC separate and the
# paragraph end within the same field-start paragraph.
pattern = re.compile(
    r'(<w:fldChar w:fldCharType="separate"/></w:r>)(<w:hyperlink [^>]*>[\s\S]*?</w:hyperlink>)(</w:p><w:p>)'
)
m = pattern.search(doc)
if m and "PAGEREF" in m.group(2) and "TOC" in doc[max(0, m.start()-800):m.start()]:
    doc = doc[:m.start()] + m.group(1) + m.group(3) + doc[m.end():]
    print("removed docx-js cached TOC first-entry hyperlink (duplicate)")
else:
    print("no cached TOC duplicate entry found (ok)")
items["word/document.xml"] = doc.encode("utf-8")

# ---- 2. footer format switches ----
doc = items["word/document.xml"].decode("utf-8")
rels = items["word/_rels/document.xml.rels"].decode("utf-8")

# find all sectPr blocks in order
sect_blocks = re.findall(r"<w:sectPr[\s\S]*?</w:sectPr>", doc)
print(f"sections found: {len(sect_blocks)}")

footer_rids_by_section = []
for blk in sect_blocks:
    rids = re.findall(r'<w:footerReference[^>]*r:id="(rId\d+)"', blk)
    fmt = re.search(r'<w:pgNumType[^>]*w:fmt="([^"]+)"', blk)
    footer_rids_by_section.append((rids, fmt.group(1) if fmt else None))
    print("  footers:", rids, "fmt:", fmt.group(1) if fmt else None)

rid_to_target = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="([^"]+)"', rels))

for rids, fmt in footer_rids_by_section:
    if not fmt:
        continue
    for rid in rids:
        target = rid_to_target.get(rid)
        if not target:
            continue
        path = "word/" + target if not target.startswith("word/") else target
        if path not in items:
            continue
        xml = items[path].decode("utf-8")
        switch = "ROMAN" if "upperRoman" in fmt else "arabic"
        xml2 = re.sub(
            r"(<w:instrText[^>]*>)\s*PAGE\s*(</w:instrText>)",
            r"\1 PAGE \\* " + switch + r" \\* MERGEFORMAT \2",
            xml,
        )
        if xml2 != xml:
            items[path] = xml2.encode("utf-8")
            print(f"patched {path} -> PAGE \\* {switch}")

# remove empty pgNumType (cover section)
doc2 = doc.replace("<w:pgNumType/>", "")
if doc2 != doc:
    print("removed empty pgNumType elements")
items["word/document.xml"] = doc2.encode("utf-8")

with zipfile.ZipFile(TMP, "w", zipfile.ZIP_DEFLATED) as zout:
    for n in names:
        zout.writestr(n, items[n])

shutil.move(TMP, F)
print("post-processed", F)
