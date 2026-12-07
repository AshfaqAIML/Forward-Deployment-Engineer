#!/bin/bash
# Assemble the lit1 Module 1 lessons data file for the FDE Academy site.
set -e
OUT=/home/z/my-project/download/lit1_module1_lessons.js
PARTS=/home/z/my-project/scripts/site_audit/parts

cat > "$OUT" <<'EOF'
/* ================================================================================
   FDE Academy — Course "lit1" (Computer Literacy and Digital Fundamentals, Stage 1)
   Module 1: "Getting to Know Computers" — interactive lessons, chapter by chapter.

   WHAT THIS IS
   15 lesson() definitions (li-1 ... li-15), one per textbook lesson of the
   module's five chapters, exactly matching the titles and 30-minute lengths
   declared in the lit1 syllabus already shipped in the site.

   CHAPTERS COVERED (syllabus titles, verbatim)
   1. What Is a Computer?                        li-1  li-2  li-3
   2. Why Do We Use Computers?                   li-4  li-5  li-6
   3. How Does a Computer Work?                  li-7  li-8  li-9
   4. Input, Processing, Output and Storage      li-10 li-11 li-12
   5. Different Types of Computers               li-13 li-14 li-15

   HOW TO INTEGRATE (two small steps)
   Step 1. Paste this block into the data part where Stage-1 lessons live,
           right after the "start" course lessons and before the data9
           load-time validator runs. (lesson() and T() are already defined
           by the platform.)
   Step 2. In the lit1 SYLLABUS, change its status from "planned" to "live":
               id: "lit1", status: "planned", hours: 57,
           becomes
               id: "lit1", status: "live", hours: 57,
           The validator requires it ("has real lessons but syllabus not
           marked live"). The course record (status "in_progress") needs no
           change: 15 real lessons <= 114 listed, which satisfies the
           in-progress lesson-count contract.

   Nothing else changes: ids li-1..li-15 collide with nothing; module and
   chapter titles are the syllabus's own; quiz answers are 0-based indexes;
   blocks use only existing types (p, ul, table, callout, exercise).
   ================================================================================ */

EOF

cat "$PARTS/ch1.js" "$PARTS/ch2.js" "$PARTS/ch3.js" "$PARTS/ch4.js" "$PARTS/ch5.js" >> "$OUT"

wc -c "$OUT"
echo "assembled OK"
