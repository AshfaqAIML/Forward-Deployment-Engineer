// Course 3 (al) — Module 1 Chapter 2 content, part A: meta, objectives,
// familiar example, Lesson 1 (the three jobs arithmetic cannot do).
// Arithmetic in scripts/al_m1_math_check.py (receipt, plan, what-if).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "Why Do We Need Algebra?",
    coverTitle: "Why Do We Need Algebra?",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's definition — the three jobs arithmetic cannot do, made vivid",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 2: Why do we need algebra? · FDE Academy",
    intro: {
      para: "Chapter 1 defined algebra; this chapter makes the case. Arithmetic is a magnificent worker — Course 2 proved it — but it has three blind spots, and every one of them costs the working world daily. It cannot HOLD a question (the lost receipt's answer arrives or the record stays blank); it cannot GENERALISE (every day's sum must be written separately, forever); and it cannot ASK BACKWARD (the target-question — 'how many crates for 200 rolls?' — is not even phrasable in digits alone). Algebra exists for exactly these three jobs, and this chapter runs each one on the stall's real week.",
      para2: "The cases come from Ben's new planner's desk. The LOST RECEIPT: the bun-bag slips for Tuesday washed clean in the till's wipe-down — the count is gone, but the rule (45 + 3b) holds the question perfectly until the number is remembered or balanced out. The SATURDAY PLAN: the market's big day needs 200 rolls, and the crate-rule (24c) turns the target into a planning answer (8 crates and 8 rolls over — the honest remainder, working). And the WHAT-IF: the bun price rising to £4 — the expression changes by ONE digit (3b → 4b), and every day's sum updates itself.",
      para3: "Three lessons carry the chapter. Lesson 1 names the three jobs (hold, generalise, ask-backward) on the stall's cases. Lesson 2 meets the questions algebra answers — the reverse problems, the planning problems, the what-ifs — and the pinned formula as the stall's memory. Lesson 3 widens the lens: the unknowns of business, science and data — and the course's promise (by Module 3, the held unknowns come back SOLVED).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of NEED — hold, generalise, target, what-if, pinned formula — is the language of planning everywhere, from the stall's slate to the engineer's model.",
    workedIntro: "The worked examples run the three jobs at full strength: the lost receipt held and mended; the Saturday plan target-to-crates with the honest remainder; and the price-rise what-if — one digit changed, every day updated.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the three jobs arithmetic cannot do: HOLD the unknown · GENERALISE the rule · ASK BACKWARD.",
    "Show HOLD: write the lost receipt as 45 + 3b and explain what the letter keeps alive.",
    "Show GENERALISE: one rule (24c) replacing a season's worth of daily lists.",
    "Show ASK-BACKWARD: phrase a target-question ('crates for 200 rolls?') with the letter.",
    "Solve the Saturday plan: 200 ÷ 24 = 8 crates and 8 rolls over — the honest remainder, decided on.",
    "Run a what-if: change 3b to 4b and state what changed and what did not.",
    "Explain the pinned formula as the stall's memory (the rule outlives the day).",
    "Name one unknown each from business, science and data that algebra holds.",
    "State the course's promise: by Module 3, the held unknowns come back solved by balance.",
    "Write the planner's three artifacts for a rule of your own (rule, card, check) — the jobs, used.",
  ],

  familiar: {
    paras: [
      "Wednesday, and the till's wipe-down has taken a victim: Tuesday's bun-bag slips, ink dissolved, count gone. Ben faces the ledger line — 'noon till: 81.00' — and cannot reconstruct the bags. Arithmetic offers nothing: the slips are gone. Amara takes the slate and writes the rule: 45 + 3b = 81. 'The float was 45,' she says, 'three pounds a bag, b bags. The count is LOST — but the question is HELD. The letter b is the slips' ghost, and it will sit here — exact, waiting — until you remember, or until we balance it out.' The wiped slips have not lost the day: the algebra has caught it. Ben stares at the held question and understands the first job: arithmetic writes ANSWERS; algebra holds QUESTIONS.",
      "Thursday brings the second need: the Saturday plan. The market's big day — the awning full, the queue long — and Amara wants 200 rolls ready. Ben reaches for arithmetic: 200 ÷ 24 is... not whole. He writes the honest remainder (Course 2's craft): 8 crates and 8 rolls over. But the DECISION — order 9 crates, or 8 plus loose top-ups — needs the question phrased first, and phrasing it needs the letter: 'crates for 200 rolls?' is not a sum; it is a target wearing a rule (24c vs 200). Amara writes it on the plan: 24c ≥ 200 — 'the crates must COVER two hundred — that symbol is Module 4's story; today, the phrasing is the point.' Algebra does not just answer questions: it lets the working world ASK the ones that matter.",
      "Friday, the third need, arrives by note: the supplier's price list — bun-bags rising to £4 from next month. Ben's heart sinks at the ledger (every day's noon-count to recompute) — until Amara taps the wall-card: 45 + 3b. 'One digit,' she says, and writes the new card beneath: 45 + 4b. 'Every day's sum updates ITSELF — the rule is the list, remember?' The what-if ran in five seconds: the price change touched ONE symbol and the whole season's arithmetic followed. Three days, three needs, one alphabet: the case for algebra, made by the stall itself.",
    ],
    transition: "We begin with the three jobs, named on the cases: hold, generalise, ask backward.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The three jobs arithmetic cannot do",
      paras: [
        "This lesson names the case for algebra. Arithmetic cannot HOLD a question (its records answer or go blank); cannot GENERALISE (every day's sum is a separate line, forever); cannot ASK BACKWARD (the target-question has no digit-phrasing). Algebra exists for these three jobs — and each is run on the stall's week until the need is felt, not just stated.",
      ],
      concepts: [
        {
          term: "Job one: HOLD the unknown — the question that survives",
          what: "Arithmetic's records answer or go blank: a sum without its number is nothing ('24 × ___ = 96' written with a blank is a form, not a held question — the blank does not THINK). Algebra's letter HOLDS: 45 + 3b = 81 keeps the lost bag-count alive as an exact, waiting placeholder — the question survives the wiped slips, the forgotten afternoon, the next week's noise. The hold's discipline: the letter's meaning is margin-noted ('b = bun-bags sold Tuesday'), the rule's other numbers are known (45, 3, 81), and the question sits ready — for memory's return or for balance (Module 3's craft, previewed).",
          why: "Because the hold is the everyday emergency-service of algebra: records get wiped, counts get forgotten, figures go missing — and the difference between a blank (nothing recoverable) and a held letter (the question intact) is the difference between a lost day and a solvable one. The stall's case is every business's case: the invoice with the missing quantity, the log-file with the lost field, the form with the unanswered box. The learner who owns HOLD never again lets a missing number erase a question.",
          where: "Lost receipts and wiped logs; missing fields and unanswered forms; every 'we know everything except one thing' moment of the working world.",
          connects: "Chapter 1's box (the hold, met); Chapter 3's variables (the letter's life); Module 3's equations (the hold, released by balance).",
          how: "Hold one real case: the lost receipt written as 45 + 3b = 81 — the margin note ('b = bun-bags sold'), the knowns listed (float 45, price 3, till 81), the letter's job stated ('the bags' ghost — exact, waiting'). Then the hold's power, said: 'arithmetic lost the slips; algebra kept the question.'",
        },
        {
          term: "Job two: GENERALISE the rule — one card instead of a season of lists",
          what: "Arithmetic writes every day's sum separately: Tuesday 45 + 36, Wednesday 45 + 21, Thursday 45 + 33... a season's ledger of near-identical lines. Algebra writes the RULE once — 45 + 3b — and every day's line is the rule at its own value. The generalisation's test (Chapter 1's faithfulness-check): run the rule at the known days — b = 12 gives 81 ✓ (Tuesday's till), b = 7 gives 66 ✓ (Wednesday's): the card reproduces the season. The generalise-job's scale: the rule covers days not yet lived — next month's, next year's, any day the stall trades.",
          why: "Because generalisation is the efficiency-case for algebra — the promotion's justification: the planner writes once what arithmetic rewrites daily. But the deeper why is the ERROR-case: every hand-written daily line is a fresh chance for a slip (the wrong float, the missed bag), while the rule's arithmetic is written once and checked once — the season's accuracy consolidated into one card. The stall's ledger-quiet after the collapse is the lesson's sound: fewer lines, fewer errors, one source of truth.",
          where: "Every repeating weekly computation; the season's ledgers; the dashboards and rate-cards of every trade.",
          connects: "Chapter 1's collapse (the move); the faithfulness-check (the trust); Chapter 7 of Course 2's three beats (the checks, algebra-fitted).",
          how: "Generalise one season: write three daily lines (45 + 36, 45 + 21, 45 + 33), collapse to 45 + 3b, and run the faithfulness-check at each day (b = 12, 7, 11 → 81, 66, 78 ✓). Then the scale-sentence: 'the rule covers days not yet lived — that is what general means.'",
        },
        {
          term: "Job three: ASK BACKWARD — the target-question phrased",
          what: "Arithmetic's sums run forward: give it numbers, it computes. The working world's most valuable questions run BACKWARD: 'the market needs 200 rolls — how many crates?' 'the till shows 81 — how many bags?' 'the month's target is 5,000 — how many a day?' These questions have no digit-phrasing (200 is not a sum; it is a TARGET) — until the letter arrives: 24c vs 200 is a phrasable, holdable, (in Module 3) solvable question. The ask-backward-job's form: the target stated, the rule aimed at it, the question held (and answered today by backward-thinking: 200 ÷ 24 = 8 crates and 8 over).",
          why: "Because the backward-questions are where the working world LIVES — targets, budgets, quotas, plans — and the learner who cannot phrase them cannot plan. The phrasing itself (rule vs target) is the beginner's unlock: '200 ÷ 24' is arithmetic's answer to a question the worker never asked; '24c vs 200' is the planner's question, held until the crates are chosen. The ask-backward also previews the course's spine: Module 3 solves these questions properly (balance), Module 4 handles the covering ones (the ≥ that appeared on Amara's plan), and Module 5 draws them.",
          where: "Targets, budgets, quotas and plans; every 'how many to reach?' of business and life; the course's Modules 3-4.",
          connects: "The box-problems (backward-thinking, met); the honest remainder (Course 2, alive); Module 3's equations (backward, solved); Module 4's inequalities (the covering questions).",
          how: "Phrase three backward-questions, letters aimed at targets: 'crates for 200 rolls?' (24c vs 200 — answered: 8 crates + 8 over); 'bags for the 81 till?' (45 + 3b = 81 — answered: 12); 'days to 5,000 at 200 a day?' (200d vs 5,000 — answered: 25). Three targets, three phrasings, three answers — the ask-backward, working.",
        },
        {
          term: "One alphabet, three jobs — the toolkit assembled",
          what: "The three jobs share one alphabet: the SAME letter plays all three roles across the week — HOLDING the lost receipt's count (45 + 3b = 81: b the ghost), GENERALISING the daily rule (45 + 3b pinned: b any day's bags), ASKING BACKWARD the target (24c vs 200: c the aim). The unity's insight: algebra is not three tools but one tool with three employments — the letter holds, generalises or aims, depending on what the working moment needs. The planner's kit is therefore small and complete: one alphabet, every job.",
          why: "Because the unity prevents the beginner's fragmentation ('do I need a different letter-kind for each job?'): the same c, b and n serve every employment, and the SKILL is reading the moment (is this a question to hold, a rule to generalise, a target to aim?). The stall's week evidences it: Wednesday held, the wall generalised, Thursday aimed — one alphabet throughout. The toolkit's smallness is its power: learn the letter once, work every job.",
          where: "Every working moment's choice (hold, generalise, or aim); the planner's one alphabet; the course's structure (the same letters, every module).",
          connects: "The three jobs (the employments); Chapter 3's hats (the variable and unknown, the alphabet's two formal roles); the wall (the toolkit's home).",
          how: "Play the unity once: the letter b across the week — held in the ghost-file (Tuesday's question), pinned on the wall (the daily rule), aimed at a target (the month's plan) — three jobs, one letter. Say the toolkit-sentence: 'one alphabet, three employments — the kit is small and complete.'",
        },
      ],
      figure: {
        file: "al_m1_ch2_fig1_jobs.png",
        caption: "Figure 1.4 — The three jobs arithmetic cannot do: HOLD (the lost receipt — the slips wiped, the question held: 45 + 3b = 81, the letter the bags' ghost); GENERALISE (the season's ledger collapsing to one card — the faithfulness-check ticking); ASK BACKWARD (the Saturday plan: 24c vs 200 — the target-question phrased, the honest remainder decided).",
        reading: [
          "Reading the picture: the left panel is HOLD — the till's wipe-down drawn (the slips fading), the ledger line '81.00' alone, and the rescue written above: '45 + 3b = 81 — b = bun-bags sold Tuesday (the bags' ghost, exact, waiting)'.",
          "Read the centre panel as GENERALISE: the season's ledger (three near-identical daily lines) folding into one wall-card (45 + 3b), the faithfulness-check ticked three times (b = 12, 7, 11 → 81, 66, 78 ✓), and the scale-sentence: 'covers days not yet lived.'",
          "Use the right panel as ASK-BACKWARD: the Saturday plan with the target circled ('200 rolls'), the rule aimed at it (24c ≥ 200 — the ≥ flagged 'Module 4's symbol; today, the phrasing'), the honest remainder written (8 crates + 8 over → order 9), and the question's shape noted: 'not a sum — a target, wearing a rule.'",
        ],
      },
      exercise: {
        title: "Exercise — Hold, generalise, ask backward",
        task: "Part one: hold one lost figure from your own week (a wiped note, a forgotten count) as a lettered rule — margin-note it, list the knowns. Part two: generalise one repeating list (three lines minimum) into a rule and faithfulness-check it. Part three: phrase and answer one backward-question with an honest remainder.",
        hint: "Part one: e.g., 'the taxi total was 24, the flag-fall 6, 3 a kilometre' → 6 + 3k = 24 (k = kilometres — held). Part two: e.g., the lunch orders (5 + 4d, 5 + 7d, 5 + 9d) → 5 + 4-style per-person... the honest collapse: cost = 5 + 4n (n = extras); check at the known days. Part three: e.g., 'savings for the 500 target at 45 a week?' → 45w vs 500: 11 weeks and 5 over — 12 weeks to cover.",
        solution: [
          "The hold (example): the taxi receipt lost, the total remembered (24), the flag-fall known (6), the rate known (3/km) — held as 6 + 3k = 24, margin-noted 'k = kilometres'. The knowns listed (6, 3, 24); the letter waits — exact, recoverable (and balanced in a breath: 3k = 18, k = 6 — the hold, released).",
          "The generalise (example): the lunch-order lines (5 + 4d; 5 + 7d; 5 + 9d — base 5, four pounds an extra) collapse to cost = 5 + 4d; the faithfulness-check at the known days (d = 1, 2, 4 → 9, 13, 21 ✓). One card for the whole menu-month.",
          "The ask-backward (example): 'savings for the 500 target at 45 a week?' — phrased 45w vs 500, answered 45 × 11 = 495 (5 short) → 12 weeks to cover (the covering question — Module 4's symbol, felt). The honest planning answer, stated with its remainder.",
        ],
      },
    },
  ],

};
