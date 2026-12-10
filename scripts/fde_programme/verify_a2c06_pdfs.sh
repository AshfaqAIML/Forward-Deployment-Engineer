#!/usr/bin/env bash
# Verify the three A2-C06 document-edition PDFs (page sweep + required strings).
# Follows verify_a2c05_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C06_L01_Giving_and_Receiving_Feedback_The_SBI_Model_in_Practice.pdf" \
  "A2-C06-L01 — Giving and Receiving Feedback" "no hard feelings" "observer" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C06_L02_Professional_Ethics_Data_Privacy_Honesty_and_Scope_Boundaries.pdf" \
  "A2-C06-L02 — Professional Ethics" "decile view" "conflict of interest" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C06_L03_Your_First_90_Days_as_a_Junior_FDE.pdf" \
  "A2-C06-L03 — Your First 90 Days" "30-60-90" "fantasy" "Answer: B" | tail -1
echo "ALL THREE A2-C06 PDFs VERIFIED"
