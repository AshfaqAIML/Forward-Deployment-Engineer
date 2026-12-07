// Course 2 (fm) — Module 1 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the definition, the craft, the work — tested from claiming points to classifying costumes to narrating the map. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define the real numbers in one sentence, state the correspondence, and claim four points by name (a negative, a fraction, a root, π).", hint: "Every point on the number line — the rationals and irrationals together. Correspondence: every real is a point, every point a real. Points: e.g., −2.5 (two and a half left of 0), 3/4 (between 0.7 and 0.8), √2 (near 1.414), π (near 3.14159)." },
      { q: "B2. Full chains, read outside-in: 8; 0; −6; 9/10; √11.", hint: "8 — real, rational, integer, whole, natural (five). 0 — real, rational, integer, whole (four — not natural, the course's convention). −6 — real, rational, integer (three). 9/10 — real, rational (two). √11 — real (one: 11 is not a square)." },
      { q: "B3. Family test, costume named: 15; −4/9; 0.35; 0.777...; √81.", hint: "15 — integer: rational. −4/9 — fraction: rational. 0.35 — terminating: rational (7/20). 0.777... — repeating: rational (7/9). √81 = 9 — the clean root: rational (a perfect square behind the costume)." },
    ],
    intermediate: [
      { q: "I1. Translate-then-classify: √100; 'three-quarters'; 2.6; 0.125; 3.14159 (the display's dress).", hint: "√100 = 10 — the full five-ring chain behind the root-dress. 3/4 — real, rational. 2.6 = 13/5 — real, rational. 0.125 = 1/8 — real, rational. 3.14159 — RATIONAL (314159/100000): a display-greeting of π, not π — classify what is written." },
      { q: "I2. The measurement chain: a rod's true length is some real value; the workshop's digital calliper reads 84.63 mm. State the chain: the real value's role, the greeting (and its fraction), the precision gap if the calliper reads to a hundredth.", hint: "The real value — exact, held by the line (the rod's true length, rational or not, unknowable at this precision). The greeting — 84.63 mm, a rational (8463/100), rounded to the calliper's hundredth. The gap — ±0.005 mm: the instrument's honesty clause. Display = costume; value = point; spec = the binding between them." },
      { q: "I3. The partnership, stated twice: for a spec of ±1 gram, and for a cut of ±0.5 mm — which family meets the spec, and which holds the truth?", hint: "Both cases: the RATIONALS meet the spec (within any tolerance zone, rationals at every fineness — by density); the REALS hold the truth (the exact mass, the exact length: claimed, complete). 'The rationals work; the reals are true — neither is the hero; the line is.'" },
    ],
    challenging: [
      { q: "C1. The trap page: classify all, costumes seen through — √49; 22/7; 0.999...; −√36; π/2 (a famous name divided); 0.101001000100001... (a tail built with growing gaps).", hint: "√49 = 7 — rational, the full chain (the clean root). 22/7 — rational (a fraction; π's famous approximation, NOT π). 0.999... — repeating: rational, and = 1 exactly (the shift-trick: x = 0.999..., 10x = 9.999..., 9x = 9, x = 1 — the greeting that equals the number). −√36 = −6 — rational, integer (three rings). π/2 — irrational (a famous irrational, scaled: still no fraction). 0.101001000100001... — built rhythmless (the 1s separate by growing gaps: no loop can form): irrational." },
      { q: "C2. The chain-table: for each number, every ring it belongs to AND every ring it does not — 1; 0; −1; 1/2; √2; 2.", hint: "1 — belongs: real, rational, integer, whole, natural; excludes: none (the innermost member). 0 — belongs: real, rational, integer, whole; excludes: natural. −1 — belongs: real, rational, integer; excludes: whole, natural. 1/2 — real, rational; excludes: integer and within. √2 — real; excludes: rational and within. 2 — all five rings; excludes: none. The table IS the one-way nesting, read six ways." },
      { q: "C3. Essay: the number universe, narrated. Tell the five-chapter arc as one story — the ladder, zero, the mirror, the crowd and the refusal, the claiming — and close with the map drawn in words: five rings, one line, the conventions honoured (naturals from 1; zero whole-not-natural; irrationals not a ring), and the foundation's role for all that follows.", hint: "Ch 1: the touch-craft and the endless ladder (the naturals). Ch 2: none earns its number (zero; the wholes; blank-vs-fact). Ch 3: the mirror below (integers; direction; the ledger's below-none). Ch 4: the in-between filled (rationals, dense) and the un-shareable met (the diagonal; rhythmless tails). Ch 5: every point claimed (the reals; complete; the line IS the system). The map: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ reals, one-way; the irrationals as the reals' other half. The foundation: every later chapter — operations, costumes, comparisons, algebra's letters — stands on it." },
    ],
  },

  revision: [
    "The real numbers: every point on the number line — rationals and irrationals together, the complete collection.",
    "The correspondence: every real number is a point on the line; every point is a real number — measurement's foundation.",
    "Completeness, plainly: no holes — the diagonal, the circle's ratio, every in-between and every limit: claimed. The line IS the system.",
    "The map closed: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ reals — five rings, nested one-way (every natural is a real; not every real is a natural).",
    "The chain, read outside-in: 7 — real, rational, integer, whole, natural (five rings); 0 — four (not natural); −3 — three; 0.75 — two; √2 — one.",
    "The family test, by costume: integer or fraction → rational; terminating or repeating tail → rational; root → check the perfect squares (clean or refuses); famous names (π, e) → irrational.",
    "Clean roots: √25 = 5, √49 = 7, √81 = 9 — perfect squares behind the costume, integers (even full-chain) hiding in root-dress.",
    "Costume fluency: classify the NUMBER, not the dress — translate first. √36 is 6 (full chain); 3.1416 is a rational greeting, not π.",
    "0.999... = 1 exactly (the shift-trick: 9x = 9) — the greeting that equals the number; endless and repeating: rational.",
    "The measurement chain: a real value (exact, held) — an instrument's rational greeting (rounded) — a precision gap (the spec, the honesty clause).",
    "The partnership: the rationals do the work (any tolerance, a rational meets it — density); the reals hold the truth (the exact values — completeness). Neither is the hero; the line is.",
    "The irrationals are not a ring: the reals' non-rational portion, defined by exclusion — the map's honest footnote.",
    "Beyond the reals: nothing this course needs is missing; the imaginary numbers are a later course's signpost, named not visited.",
    "The module's story: counted (Ch 1) → none given its number (Ch 2) → mirrored below zero (Ch 3) → the in-between filled and the un-shareable met (Ch 4) → every point claimed (Ch 5).",
    "The road ahead: Chapter 6's comparisons in symbols; Chapter 7's place-value costumes and rounding — and everything from Module 2 onward stands on this foundation.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every metric the FDE touches is a real number wearing a working costume — counts (integers), rates and prices (rationals in decimal dress), ratios (rationals from divisions) — and the classification craft is the data-modeller's typing discipline: a count column is INTEGER, a measure column is FLOAT, and the confusion between them (a count stored as 3.0, a measure truncated to 3) is a schema bug the chain-read catches at design time. The measurement chain is the instrumentation honesty the field runs on: every sensor, every log, every dashboard tile reports a rounded rational greeting of a real value, and the precision-spec ('to 2 dp', '±5%') is the contract between them.",
    "Programming: the type system IS the chain, compiled — int (integer: a ring), float (the reals' rational approximations — the machine cannot hold most reals, so it holds greetings), and the classic bugs are the chain-confusions: integer division truncating (a rational forced into an integer ring), float equality failing (two greetings of one value, differing in the rounded tail), and the int-overflow (leaving a ring's range). The reals' completeness is the floating-point standard's unreachable ideal — the engineer who knows the difference writes the tolerances (abs(a − b) < eps) that make peace between the truth the line holds and the greetings the machine gives.",
    "Data work: every column's type is a family-chain decision, and the measurement chain is the report's honesty clause — 'revenue to 2 decimal places' states the greeting's precision; the underlying value is real, the report is rational, and the reader is told which is which. The classification fluency ('is this a count or a measure?') is the first question of every dashboard design, and the density-precision partnership is the analyst's everyday reassurance: any rounding spec the business demands, a rational delivers — the exact value waits on the line, unbothered.",
    "AI: the models are built on the reals and computed in greetings — every weight is a real number (exact, in principle), stored and multiplied as floating-point costumes (rounded, by necessity), and the science of numerical ML is the management of that gap: the loss landscapes are real, the training walks them in rounded steps, and the stability tricks (normalisation, clipping, mixed precision) keep the greetings honest enough to find the true valleys. π runs through the attention mechanisms' rotations; e through the growth curves and the softmax; the irrationals, greeted billions of times a second, quietly holding the geometry of intelligence.",
    "Your next step in this module: Chapter 6 — Number Lines and Comparing Numbers. The completed line gets its own language: every system placed on it, comparisons written in symbols (<, >, =), the ordering craft mastered across all the families — and the picture that every later chapter draws becomes fully, fluently yours.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The definition: the real numbers are every point on the number line — the rationals and the irrationals together, the complete collection. The correspondence: every real number is a point on the line, and every point on the line is a real number — the system and the picture are one thing.",
        "Four points claimed: −2.5 — the point two and a half steps left of 0; 3/4 — at three-quarters of the first unit, between 0.7 and 0.8; √2 — near 1.414, the diagonal's home between 1.41 and 1.42; π — near 3.14159, the circle's point between 3.14 and 3.15. Four costumes, four homes, one line.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The chains: 8 — real, rational, integer, whole, natural (the full five: a counting number wears everything). 0 — real, rational, integer, whole (four: zero's honest title — not natural, by the course's convention).",
        "−6 — real, rational, integer (three: below zero stops the chain). 9/10 — real, rational (two: the fraction part stops it). √11 — real (one: 11 is not a perfect square, the root refuses every fraction — the chain stops at the ocean).",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The tests: 15 — integer costume: rational (15/1). −4/9 — fraction costume: rational (itself; the sign rides along). 0.35 — terminating tail: rational (35/100 = 7/20).",
        "0.777... — repeating tail: rational (the shift-trick: x = 0.777..., 10x = 7.777..., 9x = 7, x = 7/9). √81 — root vs squares: 81 IS a perfect square (9²) — √81 = 9: rational, and moreover an integer in root-dress. Five rationals, zero irrationals, every verdict by costume.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "√100 → 10: 'real, rational, integer, whole, natural' — the full chain behind a root-costume (100 is a perfect square). 'Three-quarters' → 3/4: real, rational. 2.6 → 13/5: real, rational (terminating).",
        "0.125 → 1/8: real, rational. 3.14159 → 'RATIONAL — 314159/100000 — a display's greeting of π, NOT π: classify what is written, note what is meant.' Five translations, five true classifications — the numbers seen through their dresses.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The chain: the REAL VALUE — the rod's true length, an exact point on the line (rational or irrational, unknowable at this precision, irrelevant to the work): held by the complete line. The GREETING — the calliper's 84.63 mm: a rational (8463/100), rounded to the instrument's hundredth — the working costume.",
        "The GAP — ±0.005 mm: the instrument's honesty clause, binding greeting to value. The chain's lesson: the display tells the truth twice (a value, and the precision of that value), and the worker who reads both is never fooled by a number on a screen.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "For ±1 gram: the RATIONALS meet the spec — within any tolerance zone around the true mass, rationals sit at every fineness (density guarantees it); the REALS hold the truth — the exact mass, claimed by the complete line, approached by every greeting.",
        "For ±0.5 mm: the same partnership, the same roles — rationals deliver any workable cut-length inside the zone; the real value holds the exact dimension the spec approximates. The sentence both cases share: 'the rationals do the work; the reals are the truth — neither family is the hero; the line is.'",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The trap page, seen through: √49 = 7 — rational, the FULL chain (a perfect square behind the root-dress: integer, whole, natural, all hiding). 22/7 — rational (a fraction by construction; π's famous approximation, and NOT π — the approximation never wears the number's name).",
        "0.999... — repeating: RATIONAL, and exactly 1 (the shift-trick: x = 0.999...; 10x = 9.999...; 9x = 9; x = 1 — the endless greeting that equals its number: no 'approaching', no 'infinitely almost': equal). −√36 = −6 — rational, an integer (three rings: real, rational, integer).",
        "π/2 — IRRATIONAL (a famous irrational, scaled by a rational: still no fraction lands it — the family survives division). 0.101001000100001... — IRRATIONAL (built rhythmless: the 1s separate by growing gaps — 1, 2, 3, 4 zeros — so no loop can ever form; the tail is its own proof). Three rationals, three irrationals, every trap survived.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The chain-table: 1 — BELONGS: real, rational, integer, whole, natural; EXCLUDES: none (the innermost member: every ring claims it). 0 — belongs: real, rational, integer, whole; excludes: natural (the convention, honoured).",
        "−1 — belongs: real, rational, integer; excludes: whole, natural (below zero stops the descent). 1/2 — belongs: real, rational; excludes: integer, and all within it. √2 — belongs: real; excludes: rational, and all within (the un-shareable: one ring only). 2 — belongs: all five; excludes: none.",
        "The table's teaching: the belongs-column descends ring by ring and STOPS honestly; the excludes-column is the mirror image — and the whole structure is the one-way nesting, read six ways. No number is 'half-in' a ring; membership is exact, and the table is exact about it.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The arc, as one story: mathematics began (for this course) with the touch — one thing, one word, the last word the answer — and the naturals climbed their endless ladder (Ch 1: the counting numbers, smallest 1, no largest). Then none earned its number: the empty tray's matching gave zero, the records learned blank-vs-fact, and the wholes stood complete at the floor (Ch 2).",
        "The world pointed below none — the short till, the sub-zero morning — and the mirror answered: the integers, every whole paired with its below-zero twin, direction joined to size, the ledger's below-none given its numbers (Ch 3). The in-between questions then demanded their own — and the rationals filled the gaps with the fractions' crowd: dense beyond imagining, every share a point, any precision supplied... until the diagonal refused: √2, π, the rhythmless tails — numbers no fraction lands, the un-shareable, met and proved (Ch 4).",
        "And the claiming (Ch 5): rationals plus irrationals — every point on the line owned, no holes, the correspondence complete: the line IS the system, the reals, the course's home. The map drawn in words: naturals within wholes within integers within rationals within REALS — one-way nesting (every natural a real; not every real a natural), the irrationals as the reals' non-rational half (defined by exclusion, not a ring), zero whole-but-not-natural (the convention honoured throughout).",
        "The foundation's role: everything the course builds from here stands on this map — the four operations (Module 2) run on these numbers; the fractions, decimals and percentages (Modules 3-5) are costume-crafts on the rationals; the measurements and units (Module 8) read the continuum; the algebra's letters will stand for reals, and its solutions will be found on this line. Five chapters, five rings, one line: the number universe, built — the crafts begin.",
      ],
    },
  ],

};
