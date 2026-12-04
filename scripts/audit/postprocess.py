#!/usr/bin/env python3
"""Post-process the audit report docx for WPS/Office compatibility:
1. Patch footer PAGE field with explicit arabic format switch.
2. Remove empty <w:pgNumType/> from sections that did not set page numbers.
"""
import re
import shutil
import sys
import zipfile

DOCX = "/home/z/my-project/download/FDE_Master_Curriculum_Audit_Report.docx"
TMP = DOCX + ".tmp"

zin = zipfile.ZipFile(DOCX, "r")
zout = zipfile.ZipFile(TMP, "w", zipfile.ZIP_DEFLATED)

patched_footers = []
removed_pgnum = 0
removed_dup_toc = 0
for item in zin.infolist():
    data = zin.read(item.filename)
    if re.match(r"word/footer\d*\.xml", item.filename):
        xml = data.decode("utf-8")
        new_xml, n = re.subn(
            r"(<w:instrText[^>]*>)\s*PAGE\s*(</w:instrText>)",
            r"\1 PAGE \\* arabic \\* MERGEFORMAT \2",
            xml)
        if n:
            patched_footers.append((item.filename, n))
        data = new_xml.encode("utf-8")
    elif item.filename == "word/document.xml":
        xml = data.decode("utf-8")
        new_xml, n = re.subn(r"<w:pgNumType/>", "", xml)
        removed_pgnum += n
        # De-duplicate the first TOC entry: add_toc_placeholders.py injects one
        # hyperlink entry (no cached page number) for the first heading in
        # addition to the plain placeholder entries. Keep the plain entries.
        new_xml2, m = re.subn(
            r'<w:hyperlink w:history="1" w:anchor="_Toc1">.*?</w:hyperlink>',
            "", new_xml, flags=re.S)
        if m:
            removed_dup_toc += m
        data = new_xml2.encode("utf-8")
    zout.writestr(item, data)

zin.close()
zout.close()
shutil.move(TMP, DOCX)
print("patched footers:", patched_footers, "| removed empty pgNumType:", removed_pgnum)
