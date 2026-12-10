#!/usr/bin/env bash
# Verify the three A2-C03 document-edition PDFs (page sweep + required strings).
# Follows verify_a2c02_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C03_L01_Documentation_Types_READMEs_Runbooks_Decision_Records.pdf" \
  "A2-C03-L01 — Documentation Types" "quick start" "decision record" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C03_L02_Writing_for_Rereaders_Structure_Headings_and_Searchability.pdf" \
  "A2-C03-L02 — Writing for Rereaders" "heading hierarchy" "step list" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C03_L03_The_Documentation_Habit_Personal_Knowledge_Bases_and_Team_Norms.pdf" \
  "A2-C03-L03 — The Documentation Habit" "habit loop" "knowledge base" "Answer: B" | tail -1
echo "ALL THREE A2-C03 PDFs VERIFIED"
