#!/usr/bin/env bash
# Verify the three A2-C05 document-edition PDFs (page sweep + required strings).
# Follows verify_a2c04_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C05_L01_Roles_on_a_Delivery_Team_FDE_PM_SWE_and_Customer_Counterparts.pdf" \
  "A2-C05-L01 — Roles on a Delivery Team" "two hidden dependencies" "team charter" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C05_L02_Remote_Collaboration_Tools_Hybrid_Meetings_and_Etiquette.pdf" \
  "A2-C05-L02 — Remote Collaboration Tools" "five-line summary" "decision thread" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C05_L03_Time_Management_for_Field_Engineers_Calendars_Focus_and_Travel.pdf" \
  "A2-C05-L03 — Time Management for Field Engineers" "eight protected focus hours" "weekly review" "Answer: C" | tail -1
echo "ALL THREE A2-C05 PDFs VERIFIED"
