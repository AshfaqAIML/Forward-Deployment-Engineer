#!/usr/bin/env python3
"""Post-process FDE_Master_Curriculum_v1.0.docx for WPS/Word compatibility (toc.md rules):
1. Remove empty <w:pgNumType/> from the cover section.
2. Patch footer PAGE fields with explicit format switches: the front-matter footer
   gets \\* ROMAN, the body footer gets \\* arabic (mapped via document.xml section order).
"""
import re, shutil, sys, zipfile, os

SRC = "/home/z/my-project/download/FDE_Master_Curriculum_v1.0.docx"
TMP = SRC + ".tmp"

with zipfile.ZipFile(SRC, "r") as z:
    names = z.namelist()
    files = {n: z.read(n) for n in names}

doc = files["word/document.xml"].decode("utf-8")

# 1. remove empty pgNumType (docx-js emits it even when no pageNumbers is set)
before = doc.count("<w:pgNumType/>")
doc = doc.replace("<w:pgNumType/>", "")

# 1b. TOC dedup: the docx-js TableOfContents field emits its own first entry
# (_Toc1, no cached page number) which duplicates the placeholder script's entry.
# Move the field-control runs (begin/instrText/separate) into the next paragraph
# and drop the duplicate hyperlink paragraph.
sdt_start = doc.find("<w:sdtContent>")
if sdt_start != -1:
    import re as _re
    sdt_end = doc.find("</w:sdt>", sdt_start)
    sdt = doc[sdt_start:sdt_end]
    m = _re.search(
        r'(<w:p>(?:(?!</w:p>).)*?<w:instrText[^>]*>\s*TOC[^<]*</w:instrText>(?:(?!</w:p>).)*?</w:p>)',
        sdt, _re.S)
    if m:
        p1 = m.group(1)
        if 'w:anchor="_Toc1"' in p1:
            runs = _re.findall(r'<w:r>(?:(?!</w:r>).)*?(?:fldChar|instrText)(?:(?!</w:r>).)*?</w:r>', p1, _re.S)
            control_runs = "".join(runs[:3])  # begin + instrText + separate
            # remove P1 entirely
            sdt2 = sdt.replace(p1, "", 1)
            # prepend control runs into the next paragraph (first placeholder entry)
            m2 = _re.search(r'(<w:p><w:pPr>(?:(?!</w:p>).)*?</w:pPr>)', sdt2, _re.S)
            if m2 and control_runs:
                sdt2 = sdt2.replace(m2.group(1), m2.group(1) + control_runs, 1)
            doc = doc[:sdt_start] + sdt2 + doc[sdt_end:]
            print("TOC dedup: removed duplicate first entry, moved field-control runs")


# 2. map sections -> footer rIds (in order of sectPr appearance)
sect_blocks = re.findall(r"<w:sectPr[^>]*>.*?</w:sectPr>", doc, re.S)
rels = files["word/_rels/document.xml.rels"].decode("utf-8")
rid_to_target = dict(re.findall(r'Id="(rId\d+)"[^>]*Target="([^"]+)"', rels))

section_footers = []  # list of footer xml file names per section
for blk in sect_blocks:
    m = re.search(r'<w:footerReference w:type="default" r:id="(rId\d+)"', blk)
    section_footers.append(rid_to_target.get(m.group(1)) if m else None)
print("sections:", len(sect_blocks), "footers per section:", section_footers)

def patch_footer(name, fmt):
    key = "word/" + name if not name.startswith("word/") else name
    xml = files[key].decode("utf-8")
    xml2, n = re.subn(
        r"(<w:instrText[^>]*>)\s*PAGE\s*(</w:instrText>)",
        rf"\1 PAGE \\* {fmt} \\* MERGEFORMAT \2",
        xml)
    files[key] = xml2.encode("utf-8")
    print(f"patched {key}: {n} PAGE field(s) -> {fmt}")

# section order: 0 = cover (no footer), 1 = front matter (ROMAN), 2 = body (arabic)
if len(section_footers) >= 3:
    if section_footers[1]:
        patch_footer(section_footers[1], "ROMAN")
    if section_footers[2]:
        patch_footer(section_footers[2], "arabic")

files["word/document.xml"] = doc.encode("utf-8")

with zipfile.ZipFile(TMP, "w", zipfile.ZIP_DEFLATED) as z:
    for n in names:
        z.writestr(n, files[n])
shutil.move(TMP, SRC)
print(f"removed {before} empty pgNumType; saved {SRC}")
