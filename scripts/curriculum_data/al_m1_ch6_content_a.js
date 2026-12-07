// Course 3 (al) — Module 1 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (words to symbols; the verbs' dictionary).
// Arithmetic in scripts/al_m1_math_check.py (translations, evaluations).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "Writing Simple Algebraic Expressions",
    coverTitle: "Writing Simple Algebraic Expressions",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 6 of 6 (the module's closing chapter)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the whole module — the translation craft systematised, and the planner's wall completed",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 6: Writing simple algebraic expressions · FDE Academy",
    intro: {
      para: "The module closes with its writing craft. The stall has been writing expressions all along (24c; 45 + 3b; 12n) — this chapter SYSTEMATISES the writing: the verbs' dictionary (the working world's phrases to symbols: 'per' multiplies; 'more than' adds; 'of' multiplies; 'less than' subtracts BACKWARD), the order-care (the subtraction trap: '5 less than c' is c − 5, never 5 − c), the substitution check (the built expression evaluated against a known day — the build proven), and the planner's wall completed: five expressions, written, checked, and pinned — Module 1's diploma.",
      para2: "The chapter's specimen is Ben's new wall: the five cards the stall actually needs — the crate-rule (24c), the till-card (45 + 3b), the van-card (12n), the fare-card (6 + 3k), the queue-card (2q) — each built from its story, each checked against a known day, each margin-noted. The craft is the module's whole arc, compressed into a repeatable procedure: hear the story, choose the letters, apply the dictionary, assemble the terms, read back, substitute-check, pin.",
      para3: "Three lessons carry the chapter. Lesson 1 teaches the dictionary (the verbs' phrases and their symbols — with the order-trap disarmed). Lesson 2 builds the stall's five cards (the wall, assembled). Lesson 3 closes the module (the substitution check as the build's proof; the five-card wall pinned; and the course's road — Module 2's expression-arithmetic waiting).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the writing craft — translation, dictionary, order-trap, substitution check — is the language of every formula built from words.",
    workedIntro: "The worked examples run the craft end to end: the queue-card built from its story (with the substitution check catching a wrong draft); the fare-card's dictionary-work; and the wall's completion — five cards, five checks, one signature.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Translate the dictionary's verbs: 'per/each/every' → ×; 'more than/plus' → +; 'less than' → − BACKWARD; 'of' → ×; 'half/a third of' → ÷ or the fraction coefficient.",
    "Dodge the order-trap: '5 less than c' is c − 5 (the c comes first); 'c less 5' would be c − 5 too — the STORY decides.",
    "Choose letters and margin-notes from the story (c crates; b bags; k kilometres) — the Chapter 3 craft, applied.",
    "Assemble expressions term by term: one line-item per story-sentence, signs from directions.",
    "Run the substitution check: evaluate the built expression at a known day and match the truth (the build's proof).",
    "Read back losslessly: the built expression retells the story (the grammar of Chapter 4, the check of all checks).",
    "Write the stall's five cards: 24c; 45 + 3b; 12n; 6 + 3k; 2q — each built, checked, margin-noted.",
    "Evaluate 2q at q = 12 and 6 + 3k at k = 6 with the four-step discipline.",
    "State the module's arc: letters (Ch1-3) → citizens (Ch4) → terms (Ch5) → writing (Ch6) — the foundation complete.",
    "Name the road ahead: Module 2 works the expressions (simplifying, adding, multiplying) — the columns in motion.",
  ],

  familiar: {
    paras: [
      "The wall's commission. Amara stands Ben before the empty planning-wall and gives the module's final assignment: 'Five cards. The crate-rule, the till-card, the van-card, the fare-card, the queue-card — built properly: from the story, through the dictionary, checked against a known day, margin-noted, pinned. The wall is the stall's brain, and you are writing it.' Ben's first build — the queue-card — starts from the story ('each customer in the queue buys two rolls: 2 × the queue') through the dictionary ('each' multiplies — the coefficient 2; the letter q for the queue) to the expression 2q — and the substitution check (q = 12: 24 rolls — matching Saturday's known queue-sale) proves the build. Five cards, one craft.",
      "The order-trap ambushes him once. The fare-story: 'the total is five pounds less than the meter's reading, m' — and Ben writes 5 − m ('less than... minus!'). Amara reads it back: 'five minus the meter? The total is SMALLER than the meter by five — the meter is the big one: m − 5.' The dictionary's backward verb: 'LESS THAN' subtracts in the opposite order from how it is said — 'five less than m' is m − 5. The trap is the craft's most famous tooth-mark, and Ben wears it once, publicly, so the wall never does: the read-back check (does the expression retell the story?) catches every ordering slip.",
      "And the module closes on the wall's shape. Five cards, five margin-notes, five check-ticks — the stall's brain, written by the planner. 'Module 1 gave you the language,' Amara says, tapping the cards: 'the letters (Chapters 1-3), their citizens (Chapter 4), their terms (Chapter 5), and now the writing (this one). Module 2 teaches the letters to WORK — simplifying, adding, multiplying: the columns of Course 2, set in motion.' The wall stands; the road points on; the foundation is complete.",
    ],
    transition: "We begin with the dictionary: the working world's phrases, and their symbols.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The dictionary: the verbs' phrases and their symbols",
      paras: [
        "This lesson writes the translation table. The working world's phrases ('per', 'each', 'more than', 'less than', 'of', 'half of') map to symbols — and the map's famous trap (the backward 'less than') is disarmed with the read-back check.",
      ],
      concepts: [
        {
          term: "The multiplying verbs — per, each, every, of",
          what: "The phrases that mean MULTIPLY: 'per' (three pounds per bag → 3 × b → 3b), 'each/every' (two rolls each → 2 × q → 2q; twenty-four rolls per crate → 24c), 'of' (half OF the jars → ½ × b... the fraction-coefficient; 'a quarter of n' → ¼n). The dictionary's rule: the rate-phrases ('per', 'each', 'every', 'of') land as COEFFICIENTS — the attached numbers saying how-many-per. The examples' working: 'twelve jars per box' → 12n; '£2 each customer' → 2q; 'a third of the time' → t/3. The multiplying verbs are the dictionary's largest family — the working world's rates, all flowing here.",
          why: "Because the rate-phrases are the working world's most common mathematics — every price, wage, speed and dose is a 'per' — and mapping them to coefficients makes the translation mechanical: hear 'per', write the attached number, choose the letter. The 'of' family's fraction-landing also connects Chapter 4's disguise (b/2 IS ½b) to its words ('half of b') — the three costumes (bar, words, decimal) one citizen. The dictionary's largest family, owned first.",
          where: "Every rate-phrase of the working world (prices, wages, speeds, doses); the recipe-scalings; Chapter 4's coefficients (the dictionary's products).",
          connects: "Chapter 4's coefficients (the landing-place); Chapter 3's letters (the phrases' variables); the adding verbs (next concept).",
          how: "Translate four rate-phrases, the verb named: '£3 per bag' → 3b ('per' → the coefficient 3); 'two rolls each customer' → 2q ('each' → 2); 'twelve jars every box' → 12n ('every' → 12); 'a quarter of the boxes' → n/4 ('of' → the fraction ¼). Four phrases, four coefficients, the dictionary's first family.",
        },
        {
          term: "The adding verbs — more than, plus, and, increased by",
          what: "The phrases that mean ADD: 'plus' (the float plus the bags → 45 + 3b), 'more than' (three more crates than last week → last + 3: w + 3, w = last week's crates), 'increased by' (the price increased by 50 → p + 50), 'and' (in its summing mood: 'the rolls and the jars' → r + j — used sparingly; 'and' sometimes means something else, and the story decides). The adding verbs' order-freedom: addition commutes (Chapter 5's freedom), so '45 plus 3b' and '3b plus 45' are the same expression — the order-trap does NOT ambush the adding family.",
          why: "Because the adding phrases build the expression's FLOORS and OFFSETS (the standing constants: the float, the flag-fall, the 'more than' adjustments) — and the learner who hears them writes the terms in the story's order, freely. The order-freedom's note matters here: unlike the subtracting family (the famous trap, next concept), the adding family is forgiving — the beginner's first translations are safest when they are additions. The dictionary teaches the forgiving family first.",
          where: "Every base-plus-rate phrase (float plus sales; fee plus distance; rent plus per-desk); the offset stories of every trade.",
          connects: "Chapter 5's terms (the adding family's line-items); the order-freedom (the family's forgiveness); the subtracting verbs (the trap's family, next).",
          how: "Translate four adding-phrases: 'the float 45 plus the bags' takings' → 45 + 3b; 'three more crates than last week (w)' → w + 3; 'the fee increased by 50' → f + 50; 'the rolls and the jars' → r + j. Four phrases, four additions — the forgiving family, fluent.",
        },
        {
          term: "The subtracting trap — 'less than' runs backward",
          what: "The subtracting family, with its famous trap: 'less than' runs BACKWARD — 'five less than the meter m' is m − 5 (the meter, less five: the meter is the big one), NEVER 5 − m. The trap's anatomy: English hides the order ('five less than m' SAYS the five first, but MEANS m − 5); the read-back check catches it ('five minus the meter?' — that is not the story). The family's honest member: 'minus' runs forward ('the float minus the delivery' → 45 − 12 — said in order, written in order). The discipline: for 'less than', write the NAMED quantity first and subtract the number: 'X less than Y' → Y − X. The check: read the expression back — it must retell the story.",
          why: "Because the backward-'less-than' is the translation-craft's most famous tooth-mark — every learner bites it once, and the wall's cards must never. The anatomy of the trap (English order vs mathematical order) explains WHY it bites (the phrase's spoken order is reversed from its meaning), and the read-back check is the disarmer (the story retold catches the reversal). The discipline ('X less than Y → Y − X') is mechanical once stated — and the stall's public tooth-mark (Ben's 5 − m, caught) is the lesson's memory-anchor.",
          where: "Every 'less than' phrase of the working world (discounts, shortfalls, remainders); the expression-writing of every trade; the course's every translation.",
          connects: "Chapter 5's sign-belonging (the subtracting term's direction); the read-back check (the disarmer); the subtracting family's honest member ('minus', forward).",
          how: "Dodge the trap three times: 'five less than the meter m' → m − 5 (the meter first — read back: 'the meter, less five' ✓); 'ten less than the takings t' → t − 10; 'the float minus the delivery' → 45 − 12 (the honest 'minus': forward, in order). Three dodges, the read-back spoken each time — the trap, disarmed.",
        },
        {
          term: "The dividing phrases — half of, a third of, shared between",
          what: "The phrases that mean DIVIDE: 'half of' (half the jars → b/2 — the fraction-coefficient), 'a third of' (a third of the time → t/3), 'shared between' (the bill shared between four → b/4), 'per' in its division mood (kilometres per hour: k ÷ h — the rate as a quotient). The dividing family's landing: the FRACTION-COEFFICIENT (Chapter 4's disguise: the bar, the words, the decimal — one citizen) or the quotient-form (b/4 as written). The family's care: the fraction-coefficient reading (½b = 'one-half of b') and the sharing's honesty (the remainder questions: 10 jars shared between 4 → 2.5 each — the in-between answers of Course 2, alive).",
          why: "Because the dividing phrases complete the dictionary's four families (multiply, add, subtract, divide) — and their landing (the fraction-coefficient) unifies Chapter 4's disguise with the working world's sharing-language. The remainder-honesty (the shared bill's halves and quarters) also keeps Course 2's in-between answers alive inside the translation: the dividing phrases produce the rationals, and the planner writes them without flinching.",
          where: "Every sharing and rate-division phrase (splits, averages, per-time rates); Module 4's decimal work (the quotients, dressed); the fraction-coefficients of Module 2.",
          connects: "Chapter 4's fraction-coefficient (the landing-place); Course 2's rationals (the sharing's answers); the dictionary's four families (complete).",
          how: "Translate four dividing-phrases: 'half the jars' → b/2; 'a third of the time t' → t/3; 'the bill b shared between four' → b/4; 'kilometres k per hour h' → k/h. Four phrases, the family complete — and one honest remainder noted ('10 shared between 4: 2.5 each — the in-between, written').",
        },
      ],
      figure: {
        file: "al_m1_ch6_fig1_dictionary.png",
        caption: "Figure 1.16 — The dictionary: the multiplying verbs ('per/each/every/of' → the coefficients: 3b, 2q, 12n, ¼n); the adding verbs ('plus/more than/increased by' → the floors and offsets: 45 + 3b, w + 3); the subtracting trap ('five less than m' → m − 5, never 5 − m — the read-back check disarming it); and the dividing phrases ('half of/shared between' → the fraction-coefficients: b/2, t/3, b/4).",
        reading: [
          "Reading the picture: the four panels are the dictionary's four families, each a card — MULTIPLY (the rate-phrases and their coefficient-landings), ADD (the forgiving family: the floors and offsets), SUBTRACT (the trap displayed: 'five less than m' with the wrong draft 5 − m crossed and the right m − 5 crowned, the read-back arrow between), DIVIDE (the sharing-phrases and their fraction-landings).",
          "Read the subtracting panel twice: the trap's anatomy ('English says the five first; mathematics wants the meter first') and the disarmer ('read it back: does the expression retell the story?').",
          "Use the whole figure as the table: the four families, one dictionary — the working world's phrases on the left, the symbols on the right, the examples running beneath each. The translation's map, drawn once.",
        ],
      },
      exercise: {
        title: "Exercise — The dictionary, four families",
        task: "Part one: translate four multiplying-phrases ('£2 per journey j'; 'three rolls each customer q'; 'a quarter of the boxes n'; 'five pounds every visit v'). Part two: translate three adding-phrases ('the fee 6 plus the kilometres' cost'; 'two more crates than last week w'; 'the price increased by 50'). Part three: dodge the trap twice ('seven less than the takings t'; 'four less than the queue q') — with the read-back each time. Part four: translate three dividing-phrases ('half the jars b'; 'the bill b shared between five'; 'a third of the time t').",
        hint: "Part one: 2j; 3q; n/4 (¼n); 5v. Part two: 6 + 3k (k: kilometres); w + 3; p + 50. Part three: t − 7 (read back: 'the takings, less seven' ✓); q − 4 (read back ✓). Part four: b/2 (½b); b/5; t/3.",
        solution: [
          "The multiplying family: 2j ('per' → the coefficient 2 on j); 3q ('each' → 3); n/4 ('a quarter of' → the fraction ¼ — the disguise); 5v ('every' → 5). Four rate-phrases, four coefficients — the dictionary's largest family, fluent.",
          "The adding family: 6 + 3k (the fee first, the rate attached to k — the forgiving order); w + 3 ('two more than last week w': last week first, the increase added); p + 50 ('increased by': the price, raised). Additions commute — the family forgives the order.",
          "The trap, dodged: 'seven less than the takings t' → t − 7 (the takings FIRST — the big one; read back: 'the takings, less seven' — the story retold ✓); 'four less than the queue q' → q − 4 (read back ✓). The backward-verb, disarmed by the read-back both times.",
          "The dividing family: b/2 ('half of' → the fraction-coefficient ½); b/5 ('shared between five' → the quotient); t/3 ('a third of' → ⅓). The four families complete: multiply, add, subtract, divide — the dictionary, owned.",
        ],
      },
    },
  ],

};
