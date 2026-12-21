// Course 4 (lg) — Module 2 Chapter 1 content, part C: Lesson 3
// (the craft: writing, reading, checking AND) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The craft: writing, reading, checking AND conditions",
      paras: [
        "The tool is defined and seen at work; this lesson makes it yours. Writing an AND that says what it means (no smuggled OR), reading one at speed (the two questions), checking one with the one-false test — and the bridge to Chapter 2, where the join stops demanding and starts accepting.",
      ],
      concepts: [
        {
          term: "Writing an AND — the honest both",
          what: "The writing discipline: when a promise means BOTH, write the AND and let it be strict. The recipe: (1) say the sentence in speech with 'and' where you mean both; (2) list the conditions as checkable statements; (3) join them with AND; (4) read the draft back and ask 'does one false fail this?' — if yes, the AND is honest. The trap it avoids: smuggling an OR into a both ('cash or card accepted' written where the rule needed 'card AND signature') — the draft-back step catches it, because a smuggled OR fails the one-false question in the wrong direction.",
          why: "Because writing conditions is where beginners lose the most truth: the spoken sentence sounds right ('take the order if the stock and the till are ready'), the written join comes out wrong, and nobody checks until production refuses someone or lets someone through. The recipe is four steps and under a minute, and it is the same recipe the FDE runs when converting a customer's prose into a feature flag — the job's daily conversion.",
          where: "Every rule written from prose (the FDE's bread); feature flags; form validation; the learner's own notebook rules.",
          connects: "The guard pattern (the written form's frame); the one-false rule (the draft-back test); Module 4's conditionals (the written rule, formalised).",
          how: "Convert one spoken promise with the recipe: 'send the order if the payment cleared and the address is confirmed' → conditions: payment cleared (check the ledger), address confirmed (check the email); join: AND; draft-back: one false fails it (payment cleared, address missing → do not send). Honest both, written and tested in one minute.",
        },
        {
          term: "Reading an AND — the two questions",
          what: "The reading discipline, for ANDs other people wrote (apps, contracts, cards): ask the TWO QUESTIONS — is p true? is q true? — and the join's value follows without any further thought: both yes → TRUE; anything else → FALSE. No rereading, no weighing, no 'surely': two checks and a rule. The speed matters in the working world, where the learner will read dozens of guards a day; the two questions turn each guard into a ten-second read instead of a paragraph of anxious interpretation.",
          why: "Because the AND's whole character is that it has no interpretation: once the demand is BOTH, the value is mechanical. The two questions also carry the debugging instinct: when a join is FALSE, one of the two questions answered no — and THAT is the lead to follow (which condition failed?), not the mood of the sentence. Reading by questions is reading like a machine, which is the point of a machine's language.",
          where: "Every guard read in code review; every contract clause with two conditions; every dashboard the learner will ever interpret.",
          connects: "The one-false rule (the reading's engine); the guard pattern (what the questions are asked OF); checking (next concept: the one-false test, run after the reading).",
          how: "Read three guards with the questions, timed: 'card AND signature' (card valid? T. signature present? F → join FALSE — the lead: the signature). 'queue AND awning' (queue passed five? T. awning up? F → FALSE — the lead: the awning). 'stock AND open' (stock? F → FALSE — first question already failed; the second need not be asked). Three guards, ten seconds each.",
        },
        {
          term: "Checking an AND — the one-false test",
          what: "The checking discipline, for the learner's own conditions: take the join to the four cases on purpose and confirm the refusals are where they should be. The test: (1) walk the four cases; (2) confirm exactly one TRUE (the both-true case); (3) try to break it — invent a case where you WISH it were true (crate late but till open, everything else perfect) and watch the join refuse; (4) if the refusal is wrong, the rule is wrong — change the rule, never the arithmetic. Step 3 is the honest step: the wish is where rule-bugs hide.",
          why: "Because an unchecked condition is a rumour, and the one-false test is the cheapest complete check in the course: four cases, one minute. The test also trains the separation the profession lives by: the join's arithmetic is fixed (AND refuses) and the RULE is the designer's choice (maybe the crate should not be required) — checking separates the two so the right one gets changed. Debugging is this habit at speed.",
          where: "Every rule the learner writes; code review; the incident review ('the guard worked as written — the writing was wrong').",
          connects: "The four-case walk (the test's steps); the two questions (the reading, before the checking); the bridge (next concept: the door to OR).",
          how: "Check 'queue AND awning → call the runner' with the test: walk the four cases (one TRUE); then the wish-case — queue passed five (T), awning down (F), rain coming: the join refuses, the runner is not called. Is the refusal right? That is a RULE question, taken to Amara — the arithmetic answered itself in one minute.",
        },
        {
          term: "The bridge to OR — when one is enough",
          what: "The chapter's door, opened at the end as the course always does. AND demands both; the market also runs the other promise: AT LEAST ONE — 'cash or card', 'weekend or market day', 'call if the queue passes five OR the phone rings'. That join is OR, the second tool on the belt, and it differs from AND in exactly two of the four cases: at (T,F) and (F,T) — where AND refuses — OR will accept. And in the fourth case (F,F) both refuse. Only the both-true case stays shared ground for now; Chapter 2 walks all four of OR's cases and finds its own character: the generous join.",
          why: "Because the course's belt is taught as one family, and each tool is introduced by the one before it: the learner leaves Chapter 1 already knowing where to look (the two cases where the joins disagree) and carrying a question (what does OR do at both-true?). The bridge also models the working habit of comparison: new operations are learned by diffing them against known ones, not from scratch — AND is now the known one.",
          where: "Every rule that accepts alternatives; the next chapter (its whole subject); the belt (half unlit, one tool to go before the combine).",
          connects: "The four-case walk (the comparison's grid); AND's strictness (the character OR will not share); Chapter 2 (the generous join, next door).",
          how: "Set up the bridge with one sentence from the stall: 'cash or card' — and ask the two questions: card down (F), cash in pocket (T) → does the sale go? AND says no; the market says yes. The join that says yes is OR — the two cases of disagreement named (T,F and F,T), and the question left standing: what happens at T,T? Chapter 2 answers it.",
        },
      ],
      figure: {
        file: "lg_m2_ch1_fig3_craft.png",
        caption: "Figure 2.3 — The craft: writing an AND with the four-step recipe (say it with 'and' · list the conditions · join · read back with the one-false question); reading with the two questions (is p true? is q true? — ten seconds a guard); checking with the one-false test (walk the four cases, then try the wish-case — the arithmetic answers, the rule is the designer's); and the bridge to OR — the two cases where the strict join will start accepting (T,F and F,T), with the question left standing: what happens at both-true?",
        reading: [
          "Reading the picture: the left panel is the writing — the four-step recipe as a card (SAY · LIST · JOIN · READ BACK), with the conversion specimen beneath ('payment cleared AND address confirmed → send') and the smuggled-OR trap crossed out.",
          "Read the centre panel as the reading and checking: the two questions printed as a pair of boxes (p? q?), three guards read in ten seconds each; and beneath, the one-false test with the wish-case flagged (queue T, awning F, rain coming — the join refuses; the RULE question goes to the owner, the arithmetic to nobody).",
          "Use the right panel as the bridge: the four cases drawn as a strip, AND's answers inked (T, F, F, F), OR's two disagreements highlighted at (T,F) and (F,T), and the both-true case marked with a question mark — Chapter 2's whole subject, left standing at the door.",
        ],
      },
      exercise: {
        title: "Exercise — Write, read, check, bridge",
        task: "Part one: write one AND condition from your own world with the four-step recipe, and read the draft back with the one-false question. Part two: read three guards you meet this week with the two questions, and name the failed condition where a join is FALSE. Part three: set up the bridge — find one rule that should accept alternatives, and say in which two cases it disagrees with AND.",
        hint: "Part one: e.g., 'send the email if the draft is saved AND the attachment is in'. Part two: any form, app or card — e.g., 'card AND signature': the failed condition is whichever question answered no. Part three: e.g., 'cash or card' — disagrees with AND at (T,F) and (F,T); the both-true case is Chapter 2's question.",
        solution: [
          "The writing (recipe run): SAY — 'send it if the draft is saved and the attachment is in'; LIST — draft saved (check the folder), attachment in (check the paperclip); JOIN — draft AND attachment; READ BACK — one false fails it (draft saved, attachment missing → do not send; the saved draft rescued nothing). Honest both, one minute.",
          "The reading (two questions, this week): 'card AND signature' at a shop counter — card valid T, signature F → join FALSE, the lead: the signature. 'name AND email AND consent' on a form — email filled, consent unticked → FALSE, the lead: the consent box. 'stock AND open' on a shop's site — stock T, open F → FALSE, the lead: the hours. Each guard, ten seconds; each FALSE, one named lead.",
          "The bridge: the rule 'cash or card' (payment) should accept alternatives — at (T,F) (card down, cash ready) AND refuses but the sale should go; at (F,T) the mirror. The two disagreement cases named; and the both-true case (both work) is the question left standing for Chapter 2 — where OR's character is settled, case by case.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The opening rule, computed case by case",
      setup: "StallLine's rule: 'if the morning crate has arrived AND the till is open, orders are accepted.' Four described mornings are on the slate: Monday 9am (crate in, till open); Monday 7am (no crate, till open from yesterday); Tuesday 9am (crate in, till shut for the count); Tuesday 7am (no crate, till shut). Compute the join and the verdict for each.",
      steps: [
        "Monday 9am: the two questions — crate? TRUE (the doorstep). till? TRUE (the counter). Both true → the join is TRUE → orders accepted. The happy path, earned.",
        "Monday 7am: crate? FALSE (doorstep empty). till? TRUE (yesterday's key). One false is fatal → the join is FALSE → orders refused — and the open till rescued nothing: the lead to follow is the crate.",
        "Tuesday 9am: crate? TRUE. till? FALSE (the count). Join FALSE → refused; the lead is the till. Tuesday 7am: both FALSE → refused. Two happy cases in the book, two refusals beside them — all four, one rule.",
        "The verdict: one permission in four cases. The gate is narrow by design, the arithmetic never weighed, and each refusal came with a named lead (which condition failed) — the trace, not the mood.",
      ],
    },
    {
      title: "Worked example 2 — The two-condition promise, tested against a wobble",
      setup: "The price card: 'while stocks last AND open for business'. On Saturday the stock wobbles (the tray empties at 11) and the shop stays open till 2. At 10:30, 11:15 and 1pm, what is the card worth, and why?",
      steps: [
        "Strip the guard: conditions — stocks last (check the tray), open (check the hours); join: AND; action: the offer stands.",
        "10:30 — stocks TRUE (tray half full), open TRUE → join TRUE → the offer stands, the card is honest.",
        "11:15 — stocks FALSE (the tray is empty), open TRUE → one false is fatal → join FALSE → the card's promise ended at 11, however open the shop remains. 1pm — same: FALSE; the open door rescued nothing.",
        "The verdict: a two-condition promise fails more often than either condition alone — the narrowing, lived. The fix for the card is the world's (bake more), never the join's: change the rule if the rule is wrong; never the arithmetic.",
      ],
    },
    {
      title: "Worked example 3 — AND's width, measured (the chapter's capstone)",
      setup: "Three guards from the stall, widths to be measured on the four-case walk: A = 'crate'; B = 'crate AND till'; C = 'crate AND till AND queue longer than five'. In how many of the four cases is each true? What is the pattern, and what is it worth?",
      steps: [
        "A (crate alone): true at (T,T) and (T,F) — 2 of 4. Whatever the till says, the crate needs only itself.",
        "B (crate AND till): true only at (T,T) — 1 of 4. Adding the till removed one true case: 2 → 1.",
        "C (three conditions): true only at (T,T) — at most 1 of 4, and only if all three hold together; on the described Tuesday 9am (crate T, till T, queue T at eight) exactly 1.",
        "The verdict: every AND takes a case away — 2, 1, 1 — and the widths only narrow, never widen. That is the arithmetic of adding a condition: the more the guard demands, the less often it says yes. Sellers, designers and form-writers are all spending this arithmetic every day; the learner now reads it off the walk.",
      ],
    },
  ],

};
