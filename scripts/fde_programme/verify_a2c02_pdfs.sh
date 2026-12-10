#!/usr/bin/env bash
# Verify the four A2-C02 document-edition PDFs (page sweep + required strings).
# Follows verify_a2c01_pdfs.sh exactly.
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A2_C02_L01_Before_the_Meeting_Agendas_Roles_and_Desired_Outcomes.pdf" \
  "A2-C02-L01 — Before the Meeting" "timebox" "pre-read" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C02_L02_Live_Note_Taking_Capturing_Decisions_Actions_and_Open_Questions.pdf" \
  "A2-C02-L02 — Live Note-Taking" "decision log" "action items" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A2_C02_L03_Publishing_Minutes_and_Chasing_Action_Items.pdf" \
  "A2-C02-L03 — Publishing Minutes" "24-hour" "escalation" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A2_C02_L04_Async_First_Collaboration_Channels_Threads_and_Time_Zones.pdf" \
  "A2-C02-L04 — Async-First Collaboration" "response time" "state line" "Answer: C" | tail -1
echo "ALL FOUR A2-C02 PDFs VERIFIED"
