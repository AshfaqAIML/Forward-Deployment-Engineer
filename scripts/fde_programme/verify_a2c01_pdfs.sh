#!/usr/bin/env bash
# Verify the four A2-C01 document-edition PDFs (page sweep + required strings).
# Follows verify_c08_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C01_L01_Email_Anatomy_Subject_Lines_Opening_Context_and_One_Clear_Ask.pdf" \
  "A2-C01-L01 — Email Anatomy" "subject line" "BLUF" "one ask" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C01_L02_The_Weekly_Status_Update_Progress_Plan_Risks_and_Asks.pdf" \
  "A2-C01-L02 — The Weekly Status Update" "risk register" "cadence" "CR-118" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C01_L03_Tone_Register_and_Plain_Language_for_Customer_Facing_Engineers.pdf" \
  "A2-C01-L03 — Tone, Register and Plain Language" "jargon" "register" "first reading" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C01_L04_The_Editing_Pass_Cutting_Words_Formatting_for_Skimmers_Proofreading.pdf" \
  "A2-C01-L04 — The Editing Pass" "skimmability" "checklist" "ninety words" "Answer: C" | tail -1
echo "ALL FOUR A2-C01 PDFs VERIFIED"
