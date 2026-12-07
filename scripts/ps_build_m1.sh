#!/bin/bash
# Course 5 (ps) Module 1 — build all 6 chapters: DOCX + TOC + PDF + postcheck + battery
set -u
ROOT=/home/z/my-project
cd "$ROOT"
D=scripts/curriculum_data
OUT=download
PASS=0; FAIL=0

build () {
  local CH=$1; local NAME=$2; local SPEC=$3
  local DOCX="$OUT/FDE_Academy_C5_M1_Ch${CH}_${NAME}.docx"
  echo "=== Ch$CH: $NAME ==="
  node "$ROOT/scripts/ps_ch_textbook_docx.mjs" "$CH" \
    "$ROOT/$D/ps_m1_ch${CH}_content_a.js" \
    "$ROOT/$D/ps_m1_ch${CH}_content_b.js" \
    "$ROOT/$D/ps_m1_ch${CH}_content_c.js" \
    "$ROOT/$D/ps_m1_ch${CH}_content_d.js" \
    "$ROOT/$D/ps_m1_ch${CH}_content_e.js" \
    "$DOCX" || { echo "NODE BUILD FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  python3 skills/docx/scripts/add_toc_placeholders.py "$DOCX" --auto >/dev/null \
    || { echo "TOC FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  soffice --headless --convert-to pdf --outdir "$OUT" "$DOCX" >/dev/null 2>&1 \
    || { echo "PDF FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  local PDF="${DOCX%.docx}.pdf"
  python3 skills/docx/scripts/postcheck.py "$DOCX" > /tmp/ps_postcheck_$CH.txt 2>&1
  local PC=$?
  echo "postcheck exit=$PC ($(grep -ci 'error' /tmp/ps_postcheck_$CH.txt || true) error lines)"
  python3 scripts/lit1_m1_verify.py "$CH" "$PDF" 3 "$SPEC" > /tmp/ps_battery_$CH.txt 2>&1
  local BT=$?
  tail -2 /tmp/ps_battery_$CH.txt
  if [ $BT -eq 0 ] && [ $PC -eq 0 ]; then PASS=$((PASS+1)); echo ">> Ch$CH PASS"
  else FAIL=$((FAIL+1)); echo ">> Ch$CH FAIL (battery=$BT postcheck=$PC)"; fi
}

build 1 "What_Is_a_Problem" 'expectedFigures=Figure 1.1,Figure 1.2,Figure 1.3;termsToCheck=Method bank,Problem book,Obstacle,Page check;conceptCount=12;workedTitles=Sorting the Saturday morning,cooler'"'"'s shape,five lines and a check;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter1ofModule1,Module1—UnderstandingProblems·Chapter1of6;lessonTitles=Lesson 1 — The cooler that died: a goal, an obstacle, no method||Lesson 2 — The test, the four troubles, the book that catches them||Lesson 3 — Boundaries and the road: what a problem is not, and what comes next'

build 2 "Understanding_What_a_Question_Is_Asking" 'expectedFigures=Figure 1.4,Figure 1.5,Figure 1.6;termsToCheck=Asking word,Unit of the answer,Sibling questions,Wrong-question trap;conceptCount=12;workedTitles=guards first,minutes from kilometres,replayed with guards;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter2ofModule1,Module1—UnderstandingProblems·Chapter2of6;lessonTitles=Lesson 1 — Finding the question: the sentence, the word, the underline||Lesson 2 — The unit on the answer, and the questions that share facts||Lesson 3 — Owning the question: the retell, the variants, the coat'

build 3 "Identifying_Known_and_Unknown_Information" 'expectedFigures=Figure 1.7,Figure 1.8,Figure 1.9;termsToCheck=Fact hunt,Two-column list,Helper unknown,Distractor;conceptCount=12;workedTitles=emptied onto the page,wanted, helpers, chain,asked and measured;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter3ofModule1,Module1—UnderstandingProblems·Chapter3of6;lessonTitles=Lesson 1 — The fact hunt: pulling the note onto the page||Lesson 2 — The unknown side: wanted, helper, distractor, missing||Lesson 3 — The list at work: plan, book lines, and knowing when to stop'

build 4 "Identifying_Constraints" 'expectedFigures=Figure 1.10,Figure 1.11,Figure 1.12;termsToCheck=Limit words,Killed answer,Passport run,Cheap order;conceptCount=12;workedTitles=hunted for rules,plan built and stamped,van AND float;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter4ofModule1,Module1—UnderstandingProblems·Chapter4of6;lessonTitles=Lesson 1 — The rule that binds: what a constraint is, and the words that announce one||Lesson 2 — The killed answer: what constraints do, and when to meet them||Lesson 3 — Two judges, the hidden rules, and the ally turn'

build 5 "Breaking_a_Large_Problem_into_Smaller_Parts" 'expectedFigures=Figure 1.13,Figure 1.14,Figure 1.15;termsToCheck=Parts list,Feeding,Cover-the-whole check,stop-splitting rule;conceptCount=12;workedTitles=fully split and ordered,audited and folded,over-split, restored;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter5ofModule1,Module1—UnderstandingProblems·Chapter5of6;lessonTitles=Lesson 1 — The monster and the parts list: questions, not fog||Lesson 2 — Order and feeding: which part first, and what feeds what||Lesson 3 — The audit, the stop rule, and the bridge ahead'

build 6 "Representing_Problems_with_Words_Tables_and_Diagrams" 'expectedFigures=Figure 1.16,Figure 1.17,Figure 1.18;termsToCheck=Two-sentence retell,Column walk,The chooser,completed page;conceptCount=12;workedTitles=under pressure,built and walked,drawn and read;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter6ofModule1,Module1—UnderstandingProblems·Chapter6of6;lessonTitles=Lesson 1 — The retell: words that prove ownership||Lesson 2 — The table: many items, many facts, one glance||Lesson 3 — The diagram, the chooser, and the module'"'"'s diploma'

echo "=================="
echo "BUILD SUMMARY: $PASS passed, $FAIL failed"
exit $FAIL
