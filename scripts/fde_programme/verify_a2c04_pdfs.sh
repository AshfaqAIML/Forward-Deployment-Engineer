#!/usr/bin/env bash
# Verify the three A2-C04 document-edition PDFs (page sweep + required strings).
# Follows verify_a2c03_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C04_L01_Earning_Trusted-Advisor_Status_Consulting_Behaviours_That_Work.pdf" \
  "A2-C04-L01 — Earning Trusted-Advisor Status" "trusted-advisor ladder" "unrequested competitive analysis" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C04_L02_Expectation_Management_Scope_Timelines_and_Bad_News_Early.pdf" \
  "A2-C04-L02 — Expectation Management" "bad news early" "written confirmation" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C04_L03_Saying_No_Offering_Alternatives_and_Escalating_Well.pdf" \
  "A2-C04-L03 — Saying No, Offering Alternatives" "blameless escalation" "change control" "Answer: B" | tail -1
echo "ALL THREE A2-C04 PDFs VERIFIED"
