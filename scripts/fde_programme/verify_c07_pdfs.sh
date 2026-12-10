#!/usr/bin/env bash
# Verify the four C07 document-edition PDFs (page sweep + required strings).
set -e
cd /home/z/my-project
V=scripts/fde_programme/verify_pdf.py
D=download
python3 $V "$D/FDE_Programme_A1_C07_L01_Programme_Architecture_Stages_Schools_and_the_Hour_Map.pdf" \
  "A1-C07-L01 — Programme Architecture" "hour map" "Python" "SQL" "RAG" "Answer: A" | tail -1
python3 $V "$D/FDE_Programme_A1_C07_L02_Stage_by_Stage_Tour_From_Computing_Foundations_to_Customer_Delivery.pdf" \
  "A1-C07-L02 — Stage-by-Stage Tour" "capstone" "job-ready" "Priya" "Answer: B" | tail -1
python3 $V "$D/FDE_Programme_A1_C07_L03_The_Assessment_Model_Quizzes_Assignments_Projects_and_Gates.pdf" \
  "A1-C07-L03 — The Assessment Model" "progression gate" "rubric" "retake" "Answer: C" | tail -1
python3 $V "$D/FDE_Programme_A1_C07_L04_Portfolio_First_Learning_Evidence_over_Certificates.pdf" \
  "A1-C07-L04 — Portfolio-First Learning" "GitHub Pages" "reflection posts" "teardown" "Answer: C" | tail -1
echo "ALL FOUR C07 PDFs VERIFIED"
