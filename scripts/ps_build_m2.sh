#!/bin/bash
# Course 5 (ps) Module 2 — build all 7 chapters: DOCX + TOC + PDF + postcheck + battery
set -u
ROOT=/home/z/my-project
cd "$ROOT"
D=scripts/curriculum_data
OUT=download
PASS=0; FAIL=0

build () {
  local CH=$1; local NAME=$2; local SPEC=$3
  local DOCX="$OUT/FDE_Academy_C5_M2_Ch${CH}_${NAME}.docx"
  echo "=== Ch$CH: $NAME ==="
  node "$ROOT/scripts/ps_ch_textbook_docx.mjs" "$CH" \
    "$ROOT/$D/ps_m2_ch${CH}_content_a.js" \
    "$ROOT/$D/ps_m2_ch${CH}_content_b.js" \
    "$ROOT/$D/ps_m2_ch${CH}_content_c.js" \
    "$ROOT/$D/ps_m2_ch${CH}_content_d.js" \
    "$ROOT/$D/ps_m2_ch${CH}_content_e.js" \
    "$DOCX" || { echo "NODE BUILD FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  python3 skills/docx/scripts/add_toc_placeholders.py "$DOCX" --auto >/dev/null \
    || { echo "TOC FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  soffice --headless --convert-to pdf --outdir "$OUT" "$DOCX" >/dev/null 2>&1 \
    || { echo "PDF FAILED ch$CH"; FAIL=$((FAIL+1)); return; }
  local PDF="${DOCX%.docx}.pdf"
  python3 skills/docx/scripts/postcheck.py "$DOCX" > /tmp/ps_m2_postcheck_$CH.txt 2>&1
  local PC=$?
  echo "postcheck exit=$PC ($(grep -ci 'error' /tmp/ps_m2_postcheck_$CH.txt || true) error lines)"
  python3 scripts/lit1_m1_verify.py "$CH" "$PDF" 3 "$SPEC" > /tmp/ps_m2_battery_$CH.txt 2>&1
  local BT=$?
  tail -2 /tmp/ps_m2_battery_$CH.txt
  if [ $BT -eq 0 ] && [ $PC -eq 0 ]; then PASS=$((PASS+1)); echo ">> Ch$CH PASS"
  else FAIL=$((FAIL+1)); echo ">> Ch$CH FAIL (battery=$BT postcheck=$PC)"; fi
}

build 1 "Choosing_the_Correct_Mathematical_Operation" 'expectedFigures=Figure 2.1,Figure 2.2,Figure 2.3;termsToCheck=Operation chooser,Word-matching,Two-step question,Named output;conceptCount=12;workedTitles=Sorting Tuesday,computed as a chain,A two-step sale;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter1ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter1of7;lessonTitles=Lesson 1 — The four jobs: join, remove, repeat, share||Lesson 2 — The chooser and the trap: structure, not surface words||Lesson 3 — The operation line: the page grows its plan, and the shelf receives its first tool'

build 2 "Solving_Problems_Step_by_Step" 'expectedFigures=Figure 2.4,Figure 2.5,Figure 2.6;termsToCheck=Write-before-run,Running total,Step check,Slack;conceptCount=12;workedTitles=chained and set against the ice van,The bank-bag chain,The latest departure;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter2ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter2of7;lessonTitles=Lesson 1 — The step chain: links, joints, write-before-run||Lesson 2 — Rosa'"'"'s round: the mixed chain, the running total, the order||Lesson 3 — Chain breaks and the backwards road: where chains die, and what runs them in reverse'

build 3 "Working_Backwards" 'expectedFigures=Figure 2.7,Figure 2.8,Figure 2.9;termsToCheck=Direction test,Proof walk,Latest departure,Mixed road;conceptCount=12;workedTitles=The smudged bun line,Two latest departures,The bank run;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter3ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter3of7;lessonTitles=Lesson 1 — The inverse road: undo partners and the reverse-order rule||Lesson 2 — The till walked home: smudges, deadlines, start times||Lesson 3 — The mixed road, the wasted walk, and Tool 3 on the shelf'

build 4 "Drawing_Diagrams" 'expectedFigures=Figure 2.10,Figure 2.11,Figure 2.12;termsToCheck=Diagram chooser,Visible room,Part-whole bar,Timeline;conceptCount=12;workedTitles=The van bar,The stock bar and the comparison bar,priced on the map;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter4ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter4of7;lessonTitles=Lesson 1 — Three families: the bar, the timeline, the map||Lesson 2 — The bar family at work: exact fits, gaps, and measured spaces||Lesson 3 — The line and the map solve: the cooler'"'"'s clock, Rosa'"'"'s shortcut, and Tool 4'

build 5 "Making_Tables" 'expectedFigures=Figure 2.13,Figure 2.14,Figure 2.15;termsToCheck=Many-items law,Fill discipline,Row check,Order form;conceptCount=12;workedTitles=built and audited,Answers read out,The van order form;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter5ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter5of7;lessonTitles=Lesson 1 — The grid: rows, columns, headers, and the many-items law||Lesson 2 — The table checks itself: rows, prices, totals||Lesson 3 — Answers nobody asked for: look-ups, rankings, and the order form'

build 6 "Using_Estimation" 'expectedFigures=Figure 2.16,Figure 2.17,Figure 2.18;termsToCheck=Friendly number,Named assumption,Gap report,Two-stage answer;conceptCount=12;workedTitles=takings: about 310,crate ceiling,estimated twice;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter6ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter6of7;lessonTitles=Lesson 1 — Friendly numbers, estimate-first, and the net'"'"'s first job||Lesson 2 — Assumptions named, safe directions chosen, gaps reported||Lesson 3 — About, then exactly: the professional pair, and Tool 6'

build 7 "Trying_Simple_Cases" 'expectedFigures=Figure 2.19,Figure 2.20,Figure 2.21;termsToCheck=Smallest case,Case table,Honest test,Remainder case;conceptCount=12;workedTitles=The juice shelf,The morning rush,The storeroom hunt;coverChecks=FDEACADEMY·TEXTBOOK,Course5·MathematicalProblemSolving—Chapter7ofModule2,Module2—BasicProblem-SolvingStrategies·Chapter7of7;lessonTitles=Lesson 1 — The ladder: smallest case, next case, the rule, the honest test||Lesson 2 — Climbing the week'"'"'s three ladders: the remainder case, the odd test, the hunt||Lesson 3 — Tool 7 mounted, the whole shelf in one breath, and the bridge to patterns'

echo "=================="
echo "BUILD SUMMARY: $PASS passed, $FAIL failed"
exit $FAIL
