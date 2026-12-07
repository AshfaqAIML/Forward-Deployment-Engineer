// Course 4 (lg) — Module 1 Chapter 2 content, part B: Lesson 2
// (the statement defined; the three-way discipline) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The statement, defined: the three-way discipline",
      paras: [
        "The sorting is owned; this lesson defines the statement exactly. TRUE or FALSE — never both, never neither — and the three-way discipline is tested on the tricky cases (the unknown-but-settled, the opinion-shaped, the contradiction). The definition's payoff: values that machines and arguments can compute on.",
      ],
      concepts: [
        {
          term: "The statement, defined — exactly",
          what: "A STATEMENT is a sentence that is definitely TRUE or definitely FALSE. The definition's three clauses, each load-bearing: DEFINITELY (the check settles it — the world holds one answer); TRUE-OR-FALSE (a binary: the two values of the dashboard); NEVER-BOTH-NEVER-NEITHER (no sentence counts that wobbles). The definition's scope: it is about the SENTENCE'S claim, not the speaker's knowledge — 'the crate arrived at 8:14' is a statement even if nobody knows the time yet: the world settled it at 8:14; the check exists; the sentence is a statement whose value is currently UNKNOWN-BUT-SETTLED.",
          why: "Because the exact definition prevents the two classic mis-sorts: refusing statements whose values we happen not to know ('I can't check the moon's core right now — not a statement?' — wrong: checkable in principle, settled in fact: a statement) and accepting wobbles ('the queue is sort of long' — no threshold, no check: not a statement). The unknown-but-settled case is the definition's most important gift: logic works with sentences whose values the world already fixed — even before we look. Discovery is ours; truth was always the world's.",
          where: "Every recorded fact of the working world; the app's conditions (checked by sensors, not opinions); the course's every statement.",
          connects: "The check-test (the definition's tool); the unknown-but-settled (the value's independence); the three-way discipline (next concept).",
          how: "Test the definition's edges: 'the crate arrived at 8:14' — checkable (the slip), settled (the time happened): statement, value known. 'The exact number of beans in the jar' — checkable (count them), settled (the number exists): statement, value unknown-but-settled. Both count. The wobble ('sort of long') counts as neither: refused.",
        },
        {
          term: "The three-way discipline — never both, never neither",
          what: "Every statement takes EXACTLY ONE value: TRUE or FALSE. Never BOTH (a sentence claiming a contradiction — 'the till is open and the till is not open' — is not two values at once; it is a broken claim, and logic will compute its value as FALSE in Module 2: the conjunction with a negation never holds). Never NEITHER (a sentence with no check — the opinions and wobbles — is not a third value; it is not a statement at all). The discipline's shape: logic's world is two-valued by DESIGN — the dashboard's two words are a choice, the craft's foundation.",
          why: "Because the two-valued design is what makes computation possible: Module 2's connectives and Module 3's truth tables run on exactly two values (the tables have no 'sort of' rows), and every machine Shannon built switches between two states. The learner who accepts the discipline early reads every later tool cleanly; the learner who smuggles in a 'maybe' breaks the tables. The discipline also teaches honesty about the wobbles: they are not third values — they are non-statements, and the sorting floor is where they stay.",
          where: "Every truth table (Module 3); every machine's bit (TRUE/FALSE — two states, by design); the course's whole architecture.",
          connects: "The definition (the discipline's source); Module 2's Boolean values (the two values, computed with); Module 3's tables (the two values, tabulated).",
          how: "Test the discipline on three cases: 'the till is open' — exactly one value (TRUE here): a statement, healthy. 'The till is open AND the till is not open' — a broken claim: not two values; in Module 2 its value computes FALSE. 'The till is sort of open' — no check: not a statement, no value at all. Two-valued by design: the wobble is refused, the contradiction computed, the healthy claim labelled.",
        },
        {
          term: "The value's independence — the world settles it, we discover it",
          what: "A statement's truth value belongs to the WORLD, not to the speaker: 'the crate arrived at 8:14' was TRUE (or FALSE) from the moment the crate moved — before anyone read the slip, before StallLine existed. The reading, the counting, the sensing: DISCOVERY. The settling: the world's business. The discipline's working form: report the value the check found; never confuse 'we have not looked' with 'no value exists' (unknown-but-settled), and never confuse 'I want it true' with 'it is true' (hope is not a check).",
          why: "Because the value's independence is the honesty-engine of the whole course: arguments, tables and proofs all compute on values that must be WORLD-FIXED — and the moment hope or laziness substitutes a value, every downstream computation inherits the corruption. The unknown-but-settled case also dignifies the learner's ignorance: 'I do not know yet' is a fine human state — the statement stands, the value waits, the check is the next step. Discovery is the craft's joy; the truth was never ours to make.",
          where: "Every recorded fact (the value existed before the record); every sensor-read (the world, reported); the course's exercises (the checks, run).",
          connects: "The definition (the world's settling); Chapter 1's dashboard ('it reports the world'); the checking habit (the discovery, made honestly).",
          how: "Trace one value's independence: the crate crossed the doorstep at 8:14 — the fact was FIXED then; the slip recorded it at 8:15 (discovery); StallLine read it at 9:00 (report); Ben learned it at 9:05 (discovery again). Four moments, one value, unchanged throughout: the world settled it; everybody else discovered.",
        },
        {
          term: "The definition's payoff — values machines and arguments compute on",
          what: "The chapter's quiet thesis: the strict definition (definitely one value, world-settled) is what buys the computing. StallLine's rule RUNS because its conditions are statements (the sensor reports TRUE/FALSE, the rule computes); arguments CHECK because their premises are statements (the three beats apply); tables TABULATE (Module 3) because every row is a statement with one value. The payoff's shape: two-valued discipline → computable joins → checkable reasoning → provable conclusions. The loose talk of 'sort of' buys nothing and computes nothing — the strictness is not pedantry; it is the price of the machinery.",
          why: "Because the payoff answers the learner's fairness-question ('why so strict about sentences?') with the machinery: everything the course promises (the joins, the tables, the ifs, the proofs) RUNS on two-valued statements — loosen the input and the machinery stops. The working world's parallel seals it: StallLine's sensors report two states because switches have two states; the dashboard's two words are Shannon's legacy, and the strictness is the bridge between the market's sentences and the machine's bits.",
          where: "Every rule that runs; every table that tabulates; every argument that checks; every machine that computes.",
          connects: "The discipline (the price paid); Module 2's operations (the machinery fed); Module 3's tables (the machinery displayed); Shannon (the machinery embodied).",
          how: "Trace the payoff once: the strict statement ('the crate has arrived' — one value, world-settled) → the rule runs (join computed) → the dashboard reports (OPEN: TRUE) → the argument checks (the premise's beat passes). Loose the first link ('sort of arrived') and every later link fails: the payoff, earned by the strictness.",
        },
      ],
      figure: {
        file: "lg_m1_ch2_fig2_defined.png",
        caption: "Figure 1.3 — The statement, defined: the three clauses (definitely · TRUE-or-FALSE · never both, never neither); the three-way discipline tested (the healthy claim labelled; the contradiction computed FALSE in M2; the wobble refused — no third value); the value's independence (the crate's 8:14: the world settled it, four discoverers followed unchanged); and the payoff (strict statements → the rule runs → the dashboard reports → the argument checks).",
        reading: [
          "Reading the picture: the left panel is the definition — three clause-cards (DEFINITELY · TRUE OR FALSE · NEVER BOTH, NEVER NEITHER) with the edges tested ('the moon's core count' — unknown-but-settled: a statement; 'sort of long' — refused).",
          "Read the centre panel as the discipline: three sentences before the judge — the healthy claim (one value: TRUE, labelled), the broken claim ('open AND not open' — not two values: M2 computes FALSE), the wobble ('sort of open' — no value, no statement) — and the banner: 'two-valued by design.'",
          "Use the right panel as the independence and the payoff: the crate's 8:14 timeline (the fact fixed → the slip's discovery → the app's report → Ben's learning: four moments, one value), and the payoff-chain beneath (strict statements → the rule runs → the dashboard reports → the argument checks — loose the first link, all fail).",
        ],
      },
      exercise: {
        title: "Exercise — The definition, the discipline, the payoff",
        task: "Part one: test the definition's edges — one statement you cannot check today but could in principle, one wobble you can never check; label both with the definition's verdict. Part two: run the three-way discipline on a healthy claim, a contradiction, and a wobble of your own. Part three: trace one value's independence through three discoverers — and state the payoff in one sentence.",
        hint: "Part one: 'the exact number of coins in the jar' (checkable in principle: statement, unknown-but-settled); 'the jar's coins are beautiful' (never checkable: opinion — refused). Part two: 'the kettle is on' (one value); 'the kettle is on AND off' (broken: M2 computes FALSE); 'the kettle is sort of on' (no value). Part three: e.g., the bus's 8:07 arrival: fixed at 8:07 → the timetable's record → the app's report → your sigh.",
        solution: [
          "The edges: 'the exact number of coins in the jar' — checkable in principle (count them, however long), settled in fact (the number exists): a statement whose value is unknown-but-settled — the definition accepts it. 'The jar's coins are beautiful' — no check exists (taste has no doorstep): refused, not a statement. The definition's edge holds both ways: ignorance is no bar; taste is.",
          "The discipline: 'the kettle is on' — exactly one value (TRUE, the light): a healthy statement. 'The kettle is on AND the kettle is off' — a broken claim; not two values at once — Module 2 will compute its conjunction FALSE. 'The kettle is sort of on' — no threshold, no check, no value: not a statement — the wobble stays on the sorting floor. Two-valued by design, all three cases honoured.",
          "The independence: the bus arrived at 8:07 — the fact FIXED at 8:07; the timetable recorded it (8:09 — discovery); the transit app reported it (8:15 — report); you sighed (8:20 — discovery). Four moments, one value, unchanged: the world settled it; the three discoverers found it. The payoff, in one sentence: 'the strict definition is the price of the machinery — joins, tables, arguments and proofs all compute on values the world alone fixes.'",
        ],
      },
    },
  ],

  terminology: [
    ["Statement (defined)", "A sentence definitely TRUE or definitely FALSE — never both, never neither. Logic's unit of material, exactly."],
    ["Check-test", "'Could I, in principle, check this?' — the sorting tool: YES → statement; the NO-reasons sort the rest."],
    ["Question", "A sentence that requests an answer ('how many crates?') — it claims nothing: no truth value."],
    ["Command", "A sentence that requests action ('open the till!') — it directs the world, does not describe it: no truth value."],
    ["Opinion", "A sentence of taste ('the buns are the best') — no check settles preference: no truth value."],
    ["Exclamation", "A sentence of feeling ('what a queue!') — it vents, does not claim: no truth value."],
    ["Soft jacket (cushion)", "A confidence-word ('I think', 'probably', 'maybe') wrapped around a claim — strip it and test the claim inside."],
    ["Disguised statement", "A checkable claim inside a soft jacket: 'I think the crate came early' → 'the crate came early' — a statement."],
    ["Open sentence", "A statement-shape with a hole ('the crate holds x rolls') — true or false only after the hole is filled."],
    ["Fill (of a hole)", "The value substituted into an open sentence's hole ('x = 24') — closing it into a statement."],
    ["Unknown-but-settled", "A statement whose value the world has fixed but we have not discovered — ignorance is no bar: it still counts."],
    ["Three-way discipline", "Every statement takes EXACTLY ONE value: TRUE or FALSE — never both (broken claims compute FALSE), never neither (wobbles are not statements)."],
    ["Broken claim", "A sentence claiming a contradiction ('open AND not open') — not a third value; Module 2 computes it FALSE."],
    ["Wobble", "A sentence with no check ('sort of long') — no threshold, no value, not a statement."],
    ["The value's independence", "The world settles a statement's value; we discover it — hope is not a check, and 'not looked' is not 'no value'."],
    ["The payoff", "Strict statements → the rule runs → the dashboard reports → the argument checks → (one day) the proof proves — the machinery's price, paid."],
    ["Two-valued by design", "Logic's world holds exactly two values — the dashboard's two words, Shannon's two states: a choice, and the course's foundation."],
  ],

};
