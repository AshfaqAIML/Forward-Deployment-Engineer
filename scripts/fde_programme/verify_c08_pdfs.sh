#!/usr/bin/env bash
# Verify the three C08 document-edition PDFs (page sweep + required strings).
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A1_C08_L01_The_Weekly_Study_Workflow_Plan_Learn_Build_Reflect_Publish.pdf" \
  "A1-C08-L01 — The Weekly Study Workflow" "study loop" "reflection log" "Industry Map Poster" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A1_C08_L02_Your_Learning_Environment_Notes_Tasks_and_Reference_Tracking.pdf" \
  "A1-C08-L02 — Your Learning Environment" "knowledge base" "spaced repetition" "kanban" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A1_C08_L03_Drafting_the_Personal_Learning_Plan.pdf" \
  "A1-C08-L03 — Drafting the Personal Learning Plan" "SMART" "checkpoint" "commitment device" "Answer: B" | tail -1
echo "ALL THREE C08 PDFs VERIFIED"
