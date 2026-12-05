// Course 2 (fm) — Module 1 Chapter 5 content, part A: meta, objectives,
// familiar example, Lesson 1 (the reals defined: every point, one system;
// the complete line; the map closed).
// Arithmetic in scripts/fm_m1_math_check.py (set memberships).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Real Numbers",
    coverTitle: "Real Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 5 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 4's union — rationals + irrationals, the line complete, the map's last ring",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 5: Real numbers · FDE Academy",
    intro: {
      para: "Chapter 4 ended with the union: rationals + irrationals = the REAL numbers, every point on the line owned. This chapter takes the union seriously as a SYSTEM — the course's largest and last number system for this module, and the ocean everything after swims in. The reals are defined from the line upward (every point a number, every number a point — the correspondence that makes measurement possible); the line's COMPLETENESS is felt (no gaps anywhere — the rationals' density was not enough, the irrationals finished the job); and the module's number-universe map closes with all rings drawn: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ reals.",
      para2: "The chapter's craft is CLASSIFICATION and FLUENCY: given any number, name its family (or families — membership is a chain, not a single label: −3 is real AND rational AND integer AND whole... and not natural); given any real-world quantity, know it lives on the line somewhere; and given any two reals, place and compare them by the one rule that has run since Chapter 1: further right is more. The stall's week supplies the whole spread: a price (0.85 — rational), a count (12 — natural, and everything below it in the chain), the shelf's diagonal (√2 — irrational, real), the day's temperature (−3 — integer, rational, real), and π around the pan's rim — one line, one system, every number the market meets.",
      para3: "Three lessons carry the chapter. Lesson 1 defines the reals and closes the map: the line-point correspondence, completeness felt, every ring named with its members' chain-membership. Lesson 2 runs the classification craft: the family test for any number (costume by costume), the chain-labelling (integer = real + rational + integer...), and the 'which number is this?' fluency that later chapters assume. Lesson 3 surveys the reals at work: measurement's full range (any value between any marks — the continuum the instruments read), the density-precision partnership (any tolerance, a rational meets it; the exact value, a real holds it), and the module's forward pointers — Chapter 6's comparison craft and Chapter 7's big-number costumes.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary is small but load-bearing — real number, continuum, completeness, the family chain — because this chapter is the number universe's capstone: the words that name where every later number lives.",
    workedIntro: "The worked examples run the stall's full spread: five numbers from one trading day, each classified down its chain; a measurement chain (a length measured to three precisions — rational greetings to a real value); and the map closed and narrated — the module's number universe, drawn complete.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Define the real numbers: every point on the number line — the rationals and irrationals together, the complete collection.",
    "State the line-point correspondence: every real number is a point on the line; every point is a real number — measurement's foundation.",
    "Say what completeness means in easy words: no holes — every distance, every in-between, every limit-point is owned by some real number.",
    "Close the map: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ reals — every ring drawn, every membership chain visible.",
    "Classify any number down its chain: −3 is real, rational, integer, whole... wait — the honest chain: real, rational, integer (not whole, not natural); 0.75 is real, rational (not integer); √2 is real only (of the families met).",
    "Distinguish the chain's direction: EVERY natural is whole (and integer, rational, real); NOT every real is rational — the chain runs one way.",
    "Place any real number on the line to reasonable accuracy: −√2 (about −1.41), π (about 3.14), 7/3 (about 2.33).",
    "Name the real-world quantities' home: any measurement, any temperature, any price, any count — all real numbers; the line holds everything measurable.",
    "Explain density + completeness as partners: the rationals supply any precision; the reals guarantee no gaps — together, the continuum measurement reads.",
    "Read a number's full title when it matters: '−5: a real number, rational, an integer' — the classification fluency later chapters assume.",
    "Say what the reals do NOT include (the honest edge): nothing this course needs is missing — and the chapter names the famous beyond-the-reals (imaginary numbers) only as a signpost, not a member.",
  ],

  familiar: {
    paras: [
      "The end-of-week stocktake, and Amara spreads one page with the whole trading day on it — five numbers, one system. The roll count: 12. The best price: 0.85. The dawn temperature: −3. The shelf-unit's diagonal (measured for the new fitting): about 1.41 — '√2, near enough'. The pan's rim-ratio, for the kitchen's circle-maths: π. 'Five numbers,' she says, 'and I want you to tell me where each one LIVES.' Ben reads down the page: a count, a price, a below-zero, a diagonal, a circle-ratio — and for the first time sees them as one family: every one of them a REAL number, every one a point on the same line. The count at 12; the price at 0.85, between 0 and 1; the temperature at −3, left of zero; the diagonal at 1.414..., crowding between 1.41 and 1.42; π at 3.14159..., between 3 and 4. One line, five homes, the whole market.",
      "Then the deeper question, Amara's favourite kind: 'Is every point on the line taken? Pick any spot you like — between 1 and 2, between ANY two numbers — is there a number there?' Ben reaches for the rationals' answer — 'between any two, another rational, we proved it' — and Amara nods but pushes: 'Yes, and yet Chapter 4 found points the rationals miss — the diagonal. So: is the line now FULL?' The answer is the reals' defining property: YES — the rationals plus the irrationals leave no point unclaimed. The line is COMPLETE: every point has a number, every number has a point, and there is nothing else the line could hold. Mathematicians worked for centuries to say that precisely; the market version is Amara's sentence: 'Everything measurable has a home, and every home has a number.'",
      "And the map closes. Amara draws the module's whole number universe: the naturals' small ring (1, 2, 3...), the wholes around it (adding 0), the integers around those (adding the mirror), the rationals around those (adding every fraction), and — the last ring — the REALS: all of it, plus the irrationals' contribution, every point on the line. 'This is where the course lives now,' she says. 'Every number you will meet from here — every price, measurement, temperature, coordinate, and every x in the algebra to come — is a real number. The rings inside still matter (an integer is a special KIND of real, and its specialness is useful), but the ocean is the reals.' The module's map, drawn complete; the course's home address, written.",
    ],
    transition: "We begin with the definition itself: the line's points, claimed — and the correspondence that makes mathematics measurable.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The reals: every point claimed, the map closed",
      paras: [
        "This lesson defines the course's home system. The reals are the line's complete collection — every point a number, every number a point (the correspondence that makes measurement possible); completeness is felt as the line's no-holes guarantee (the rationals' density was not enough — Chapter 4's diagonal proved it — but the union leaves nothing); and the number-universe map closes with every ring drawn and every chain-membership visible: the module's whole architecture on one page.",
      ],
      concepts: [
        {
          term: "The real numbers — the line's complete collection",
          what: "The REAL NUMBERS are every point on the number line — the rationals (fraction-writable: terminating or repeating tails) together with the irrationals (fraction-proof: endless rhythmless tails), and nothing else. The definition is spatial on purpose: a real number IS a point on the line — 3 is the point three steps right of 0; −1.5 is the point a step and a half left; √2 is the point near 1.414; π the point near 3.14159. The line has no point without a number and no number without a point: THE CORRESPONDENCE, the foundation of all measurement (when the tape reads 2.25, it is reporting a point; when the price says 0.85, it names one).",
          why: "Because the line-definition does what list-definitions cannot: it makes the reals VISUAL, COMPLETE-feeling, and measurement-ready in one stroke. The learner who holds 'a real number is a point on the line' owns the picture that every later chapter leans on — the algebra's x (a point, somewhere, to be found), the functions' graphs (points in their thousands), the inequalities' solution-ranges (whole stretches of the line). And the definition quietly retires a worry the earlier systems planted: nothing is 'above' the reals in this course's needs — the line is the whole home, and every number met from here forward has an address on it.",
          where: "Every measurement ever taken; every price, temperature, coordinate and count; the algebra's unknowns; every graph's points — the ocean of the working world's quantities.",
          connects: "Chapter 4's union, given its name and its definition; Chapter 6's line mastery (the picture, completed); Chapter 7's big numbers (real numbers in compact costume); everything after — the reals are assumed everywhere.",
          how: "Claim five points, by name: 3 ('the point three right of 0'); −1.5 ('a step and a half left'); 0.85 ('between 0 and 1, near the six-sevenths... the honest read: at 85 hundredths'); √2 ('near 1.414 — the diagonal's point'); π ('near 3.14159 — the circle's point'). Then the correspondence, said both ways: 'every real number, a point — every point, a real number — the line and the system, one thing.'",
        },
        {
          term: "Completeness — the no-holes guarantee",
          what: "The reals' defining property, in easy words: NO HOLES. Between any two reals — however close — lie more reals, without end (density, inherited from the rationals and matched by the irrationals); and — the property the rationals lacked — every point that SEEMS like it should be a number IS one: the diagonal's length, the circle's ratio, every limit of every crowding sequence — each is a real number, exactly, claimed. The rationals alone were dense but incomplete (crowded AND gappy — the paradox Chapter 4 resolved); the reals are dense AND complete: the line with nothing missing. The guarantee's practical face: any measurement, any precision, any in-between value the world presents — a real number owns it; the number line's picture is not an approximation of the number system, it IS the number system.",
          why: "Because completeness is what makes the line trustworthy as the course's home: without it, some quantities would be 'homeless' — real in the world (the diagonal is a length!) but not real in the system, an absurdity mathematics refuses. The historical weight deserves one sentence: the Greeks' crisis (the irrational diagonal) showed the fractions' hole; nineteenth-century mathematics (Dedekind, Cantor) closed it with the precise definition of the reals — the crowding rationals and their limits, all claimed. The learner meets the guarantee in its plain form ('no holes — everything measurable has a home') and inherits two centuries of care in one sentence.",
          where: "Every measurement's exactness-in-principle; every limit and convergence the later mathematics runs (calculus' foundation); the trust that the line IS the system.",
          connects: "Chapter 4's density-plus-diagonal story, resolved; the calculus far ahead (completeness is its license); Chapter 6's comparisons (safe on a hole-free line).",
          how: "Feel the guarantee on three questions: 'is there a number exactly halfway between 0.1 and 0.11?' (yes — 0.105: a real, claimed); 'is there a number exactly at the diagonal's length?' (yes — √2: real, claimed, irrational and proud); 'is there any spot on the line — ANY — with no number?' (no: completeness — the line's every point claimed). Three yes-yes-no answers: the no-holes guarantee, tested.",
        },
        {
          term: "The map closed — every ring, every chain",
          what: "The module's number-universe map, drawn complete: naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ REALS — five rings, each containing all inside it, the reals outermost (with the irrationals as the reals' non-rational portion, not a ring — the ring-picture's honest footnote). The CHAIN-MEMBERSHIP view: any number's classification is a chain read from the outside in — 5 is real (outermost), rational, integer, whole, natural (all five: the full chain); −3 is real, rational, integer (three rings: not whole — below zero — not natural); 0.75 is real, rational (two rings); √2 is real (one ring: the chain stops — nothing inside the reals claims it). The chain runs ONE WAY: every natural is a real; NOT every real is a natural — the containment is a nesting, not an equality.",
          why: "Because the closed map is the module's architecture made visible and permanent: the learner who can draw the five rings and read any number's chain owns the whole number universe this module built — and every later system (the algebra's letters standing for reals; the statistics' data values; the coordinates of every graph) plugs into it by name. The chain-reading also installs the precision that assessments and the working world demand: 'is −3 a whole number?' (no — an integer, not whole); 'is 0 a rational?' (yes — 0/1); 'is π real?' (yes — real and irrational, one ring) — the questions that separate the fluent from the fuzzy, answered by the map at a glance.",
          where: "Every classification question the course and the assessments ask; the vocabulary of number systems for all later mathematics; the module's revision spine.",
          connects: "Every chapter of the module, collected (1: the naturals' ladder; 2: zero and the wholes; 3: the integers' mirror; 4: the rationals' crowd and the irrationals' refusal; 5: the union, closed); Chapter 6-7's crafts, which run on the reals' line.",
          how: "Draw the map once, all five rings labelled, and read four chains aloud: 5 — 'real, rational, integer, whole, natural: the full chain, five rings'; −3 — 'real, rational, integer: three'; 0.75 — 'real, rational: two'; √2 — 'real: one — the chain stops at the ocean.' Then the one-way test: 'is every natural a real?' (yes — the chain descends); 'is every real a natural?' (no — 0.75 and −3 and π are reals and not naturals): the nesting, respected.",
        },
      ],
      figure: {
        file: "fm_m1_ch5_fig1_reals.png",
        caption: "Figure 1.13 — The reals: the line's complete collection (every point a number, every number a point — 3, −1.5, 0.85, √2, π each at their home); completeness, the no-holes guarantee ('the rationals crowded; the diagonal proved the hole; the union claimed every point — the line IS the system'); and the map closed — naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ REALS, with four chains read (5: five rings; −3: three; 0.75: two; √2: one).",
        reading: [
          "Reading the picture: the top panel is the line claimed — a real line with the five familiar numbers marked at their points (3, −1.5, 0.85, √2 near 1.414, π near 3.14159), and the correspondence printed beneath: 'every point, a number; every number, a point.'",
          "Read the middle panel as the guarantee: the line drawn with a magnifier on the stretch between 1 and 2 — the rational marks crowding, the irrational points (√2 flagged) between them, and the caption: 'dense AND complete — no spot unclaimed; the line is not a picture of the system; it IS the system.'",
          "Use the bottom panel as the closed map: five nesting rings, labelled inside-out, with the four chains arrowed — 5 reaching the innermost (natural), −3 stopping at integers, 0.75 at rationals, √2 owned by the reals alone — and the one-way sentence: 'every natural is a real; not every real is a natural: the nesting runs one way.'",
        ],
      },
      exercise: {
        title: "Exercise — The definition, the guarantee, the map",
        task: "Part one: claim five points by name (a negative fraction, a price, a count, an irrational, π) and state the correspondence both ways. Part two: the guarantee on three questions — a number between 0.1 and 0.11? at the diagonal's length? any unclaimed spot? Part three: draw the map and read four chains — 7; −2; 5/8; √7 — then the one-way test both directions.",
        hint: "Part one: e.g., −3/4 ('three-quarters left of 0'), 0.85, 12, √2, π — 'every point a number, every number a point.' Part two: yes (0.105); yes (√2 — claimed, irrational); no (completeness). Part three: 7 — all five rings; −2 — real, rational, integer; 5/8 — real, rational; √7 — real only (7 is not a square). One-way: every natural is a real ✓; every real is a natural ✗.",
        solution: [
          "The points claimed: −3/4 — the point three-quarters of a unit left of 0; 0.85 — at 85 hundredths, between 0.8 and 0.9; 12 — twelve steps right; √2 — near 1.414, the diagonal's home; π — near 3.14159, the circle's. The correspondence, both ways: every real number is a point on the line; every point on the line is a real number — the system and the picture are one thing.",
          "The guarantee: between 0.1 and 0.11 — yes, 0.105 (and infinitely more): a real number claims it. At the diagonal's length — yes: √2, exactly, the irrational claimed by the union. Any unclaimed spot anywhere — NO: completeness — the reals leave no holes; the line is full, and full is the definition.",
          "The map and chains: 7 — real, rational, integer, whole, natural: the full five-ring chain. −2 — real, rational, integer: three rings (below zero: not whole, not natural). 5/8 — real, rational: two rings (a fraction, not an integer). √7 — real: one ring (7 is not a perfect square: the root is irrational; the chain stops at the ocean). The one-way test: every natural is a real (yes — chains descend); every real is a natural (no — 5/8, −2 and √7 are reals and not naturals): the nesting runs one way, always.",
        ],
      },
    },
  ],

};
