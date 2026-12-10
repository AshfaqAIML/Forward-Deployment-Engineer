#!/usr/bin/env bash
# Verify the six C05+C06 document-edition PDFs (page sweep + required strings).
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A1_C05_L01_The_Adoption_Curve_Awareness_Pilot_Proof_and_Production_Scale.pdf" \
  "A1-C05-L01 — The Adoption Curve" "awareness" "proof of value" "success criteria" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A1_C05_L02_Why_AI_Pilots_Stall_Data_Readiness_Trust_Skills_and_Compliance.pdf" \
  "A1-C05-L02 — Why AI Pilots Stall" "quality debt" "compliance gate" "mitigation play" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A1_C05_L03_Where_Value_Concentrates_Use_Cases_That_Reach_Production.pdf" \
  "A1-C05-L03 — Where Value Concentrates" "proprietary data" "unit economics" "showcase" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A1_C06_L01_Buyer_Personas_Who_Signs_and_What_They_Fear.pdf" \
  "A1-C06-L01 — Buyer Personas" "governance" "procurement psychology" "kill switch" "CIO persona card" | tail -1
python3 $V "$D/FDE_Programme_A1_C06_L02_User_Personas_The_People_Who_Actually_Touch_the_System.pdf" \
  "A1-C06-L02 — User Personas" "workflow fit" "60 cases a day" "human in the loop" "adoption pitch" | tail -1
python3 $V "$D/FDE_Programme_A1_C06_L03_Stakeholder_Mapping_for_a_Live_Engagement.pdf" \
  "A1-C06-L03 — Stakeholder Mapping" "influence-interest grid" "RACI" "eleven stakeholders" "communication cadence" | tail -1
echo "ALL SIX PDFs VERIFIED"
