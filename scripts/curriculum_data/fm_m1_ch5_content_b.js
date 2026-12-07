// Course 2 (fm) — Module 1 Chapter 5 content, part B: Lesson 2
// (the classification craft; costume by costume; the chain fluency)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The classification craft: any number, its family, its chain",
      paras: [
        "The map is closed; this lesson makes it WORK. The classification craft: given any number — in any costume (fraction, decimal, root, word) — determine its family (rational or irrational) and read its full chain (which rings claim it). The method is costume-by-costume: decimals read to their tails, fractions checked for integer-hood, roots checked against the perfect squares, words decoded. The fluency this chapter installs — 'which number is this, and where does it live?' — is what every later chapter assumes.",
      ],
      concepts: [
        {
          term: "The family test — rational or irrational, by costume",
          what: "The first verdict for any real number: which of the two families? THE TEST, by costume: INTEGER (7, −3, 0) — rational by definition (7/1). FRACTION (5/8, −3/4, 22/7) — rational by costume (it is one). TERMINATING DECIMAL (0.85, 2.25, −1.5) — rational (place-read: 85/100, 9/4, −3/2). REPEATING DECIMAL (0.333..., 0.2727...) — rational (the shift-trick captures: 1/3, 3/11). ROOT (√2, √7, √10) — check the perfect squares: √9 = 3 (rational — the clean root); √2, √7, √10 (non-squares) — IRRATIONAL. FAMOUS NAMES (π, e) — irrational, known. The test's order matters: cheapest checks first (is it already a fraction? an integer?), the root-check last (it needs the squares' list).",
          why: "Because classification is the chapter's working skill — the question every assessment asks ('rational or irrational?') and every later chapter assumes answered without hesitation. The costume-by-costume method replaces memorised lists with a DECISION PROCEDURE: whatever the number is wearing, there is a next check, and the verdict follows mechanically. The procedure also keeps the chapter's earlier crafts alive (the tail-reading of Chapter 4, the shift-trick, the perfect-squares list — all recruited, all used), so classification becomes revision-in-action: the whole module's tools, worn in one skill.",
          where: "Every classification question in the course and its assessments; the vocabulary checks of interviews and exams; the working world's number-literacy ('is this figure a count, a measure, or a ratio — and what does that make it?').",
          connects: "Chapter 4's tail-diagnostic and shift-trick; Module 2 Chapter 6's perfect squares; the map's two-family split (rational/irrational), applied.",
          how: "Run the test on eight numbers, costume named at each step: 4 (integer — rational, 4/1); −3/8 (fraction — rational); 0.6 (terminating — rational, 3/5); 0.8333... (repeating — rational, 5/6); √25 (root vs squares: 25 IS a square — √25 = 5, rational); √8 (8 not a square — irrational); π (famous — irrational); e (famous — irrational). Six rational, two irrational, every verdict earned by costume.",
        },
        {
          term: "The chain read — every ring that claims the number",
          what: "The second verdict: the number's full CHAIN — every ring, outermost inward, that claims it. The reading, once the family is known: RATIONAL + between-integers-or-on → check integer-hood: is it a whole-count (0 or positive, no fraction part)? INTEGER → check below-or-above zero: ≥ 0 → WHOLE; ≥ 1 → NATURAL. Examples, full chains: 7 — real, rational, integer, whole, natural (five rings). 0 — real, rational, integer, whole (four — not natural: this course's convention). −3 — real, rational, integer (three). 5/8 — real, rational (two). √2 — real (one). The chain is the number's FULL TITLE, and the fluent read it at sight: '−3: a real number, rational, an integer' — three claims, no more, no fewer.",
          why: "Because the chain is precision in classification — the difference between 'it's a number' and knowing exactly what kind, which later chapters trade on constantly (the algebra's 'x is an integer' restricting solutions; the programming's integer-vs-float types; the data world's count-vs-measure columns). The chain-reading also polishes the module's conventions once and for all: 0's chain (whole, not natural — the course's stated convention, now lived rather than noted), the one-way nesting (a number's chain descends and STOPS — no skipping: −3 is not 'half-whole'), and the irrational's short chain (real only — the family stop at the outermost ring, by definition).",
          where: "Every classification to full precision; the type-thinking of programming (integer/float — the chain, compiled); the variable-constraints of algebra ('integer solutions only').",
          connects: "The map's rings, read as titles; Chapter 2's convention (0: whole, not natural) applied fluently; the one-way nesting (Lesson 1), lived.",
          how: "Read six chains aloud, each from the outside in: 12 — 'real, rational, integer, whole, natural' (the full chain); 0 — 'real, rational, integer, whole' (four — zero's honest title); −5 — 'real, rational, integer' (three); 2.5 — 'real, rational' (two — 5/2: no integer ring); √3 — 'real' (one — the irrational's title); π — 'real' (one). Six numbers, six titles, no ring skipped, none invented.",
        },
        {
          term: "Costume fluency — the same number, any dress",
          what: "Classification across costumes: the same real number wears many, and the fluent classifier sees through them all. 0.75 = 3/4 = 75% (later module) — one rational number, three dresses. 2.5 = 5/2 = 2 1/2 — rational in every costume. √4 = 2 = 2.0 = 2/1 — the clean root, an integer, rational, whole, natural: THE FULL CHAIN hiding behind a root-costume (the test's trap and treasure: check the squares before crying 'irrational'). And the deep costume-case: an IRRATIONAL's decimal greeting — 1.414 (rational) is √2's (irrational) rounded dress: the greeting is not the number. The fluency rule: classify the NUMBER, not the costume — translate first (tail-read, place-read, square-check), then test.",
          why: "Because costume-confusion is where classification actually fails: √4 called irrational ('it's a root!'), 0.333... called not-a-number ('it never ends!'), 1.414 called √2 ('the calculator said so') — every error a costume read as the number. The fluency rule ('classify the number, not the costume — translate first') is the chapter's meta-skill: before testing, ask 'what is this costume wearing? what number is underneath?' — the same discipline as Chapter 1's number-vs-numeral, grown to full strength at the module's top.",
          where: "Every mixed-format problem (fractions, decimals and roots in one expression — later chapters' daily bread); calculator and spreadsheet literacy (screens show costumes); the assessment items that test exactly this trap.",
          connects: "Chapter 1's number/numeral split, matured; Chapter 4's costume-drill (fraction ↔ decimal), extended to roots; Chapter 7's place-value costumes (the big numbers' dress).",
          how: "Translate-then-classify five costume-switchers: √4 → 2 → 'real, rational, integer, whole, natural — the FULL chain behind a root-costume'; 0.50 → 1/2 → 'real, rational'; 2 1/2 → 5/2 → 'real, rational'; 1.414 → 'a rational greeting — 1414/1000 — NOT √2 (the number it approximates): classify what is written, note what is meant'; 3.14 → 'rational (157/50) — π's most famous dress, and not π.' Five translations, five true classifications.",
        },
      ],
      figure: {
        file: "fm_m1_ch5_fig2_classify.png",
        caption: "Figure 1.14 — The classification craft: the family test by costume (integer → rational; fraction → rational; terminating/repeating → rational; root → check the squares: √25 = 5 clean, √8 refuses; famous names π, e → irrational); the chain read (12: five rings; 0: four; −5: three; 2.5: two; √3: one — every number its full title); and costume fluency (√4 hiding the full chain behind a root-dress; 1.414 the rational greeting of an irrational number).",
        reading: [
          "Reading the picture: the left panel is the family test as a flow — costumes at the top (integer, fraction, decimal, root, name), arrows down to verdicts (rational green / irrational red), with the two trap-points flagged: the root-check ('squares first: √25 = 5, clean; √8 refuses') and the famous names (π, e: known irrational).",
          "Read the middle panel as the chains: five numbers with their ring-titles written out — 12 (real, rational, integer, whole, natural), 0 (four — the convention honoured), −5 (three), 2.5 (two), √3 (one) — each title descending from the outermost ring inward, stopping where it stops.",
          "Use the right panel as the costume-fluency: √4 unmasked to 2 (the full chain emerging from behind the root-dress), and 1.414 standing beside √2 with the caption: 'the greeting is rational; the number it greets is not — classify what is written, note what is meant.'",
        ],
      },
      exercise: {
        title: "Exercise — Families, chains, costumes",
        task: "Part one: the family test on six numbers, costume named: 9; −7/10; 0.45; 0.666...; √49; √5. Part two: full chains for: 6; 0; −4; 7/3; √10. Part three: translate-then-classify: √36; 1.5 as a fraction; 0.25; 3.1416 (the calculator's π-dress); 'two and a quarter'.",
        hint: "Part one: 9 — integer: rational; −7/10 — fraction: rational; 0.45 — terminating: rational (9/20); 0.666... — repeating: rational (2/3); √49 = 7 — the clean root: rational; √5 — non-square: irrational. Part two: 6 — five rings; 0 — four (not natural); −4 — three; 7/3 — two; √10 — one (real only). Part three: √36 = 6 — the full chain; 1.5 = 3/2 — rational; 0.25 = 1/4 — rational; 3.1416 — RATIONAL (a dress, not π); 2 1/4 = 9/4 — rational.",
        solution: [
          "The family tests: 9 — integer costume: rational (9/1). −7/10 — fraction costume: rational (itself). 0.45 — terminating tail: rational (45/100 = 9/20). 0.666... — repeating tail: rational (the shift-trick: 2/3). √49 — root vs squares: 49 IS a perfect square (7²): √49 = 7, rational — the clean root. √5 — 5 is not a square: IRRATIONAL. Five rational, one irrational, every verdict by costume.",
          "The chains: 6 — real, rational, integer, whole, natural (the full five). 0 — real, rational, integer, whole (four — the course's convention: not natural). −4 — real, rational, integer (three — below zero stops the chain). 7/3 — real, rational (two — the fraction part stops it). √10 — real (one — 10 not a square: the irrational's title). Five numbers, five titles, each read outside-in.",
          "The costume-switchers: √36 → 6 — 'real, rational, integer, whole, natural': the full chain behind a root-dress. 1.5 → 3/2 — real, rational. 0.25 → 1/4 — real, rational. 3.1416 → 'rational — 3927/1250 — a calculator-dress of π, NOT π: classify what is written.' 'Two and a quarter' → 2 1/4 = 9/4 — real, rational. Every classification of the NUMBER, with the costume seen through.",
        ],
      },
    },
  ],

  terminology: [
    ["Real numbers", "Every point on the number line — the rationals and irrationals together: the complete collection, the course's home system."],
    ["Line-point correspondence", "Every real number is a point on the line; every point is a real number — the foundation of all measurement."],
    ["Completeness", "The no-holes guarantee: every point that should be a number IS one — the diagonal, the circle's ratio, every in-between: all claimed. The reals leave nothing unowned."],
    ["Continuum", "The line's continuous nature: no gaps, no jumps — the reals flow, and measurement reads the flow."],
    ["The map (closed)", "naturals ⊂ wholes ⊂ integers ⊂ rationals ⊂ reals — five rings, each containing all inside it, the module's architecture on one page."],
    ["Chain (a number's)", "Its full title, read outside-in: 7 — real, rational, integer, whole, natural (five rings); √2 — real (one). Every number's membership, complete."],
    ["One-way nesting", "Every natural is a real; not every real is a natural — containment descends, never ascends. The chain runs one way."],
    ["Family test", "The classification procedure by costume: integer → rational; fraction → rational; terminating/repeating tail → rational; root → check the perfect squares; famous names (π, e) → irrational."],
    ["Clean root", "A square-root that lands on an integer: √25 = 5, √49 = 7 — rational (the perfect squares' exception family)."],
    ["Costume fluency", "Classify the NUMBER, not the dress: translate first (tail-read, place-read, square-check), then test. √4 hides a full-chain 2; 1.414 is a rational greeting, not √2."],
    ["Ring vs non-ring (irrationals)", "The honest footnote: the irrationals are the reals' non-rational portion — defined by exclusion, not a ring in the nesting."],
    ["Full title (usage)", "'−5: a real number, rational, an integer' — the spoken chain, the fluency later chapters assume."],
    ["Beyond the reals (signpost)", "Nothing this course needs is missing from the reals; the famous beyond (imaginary numbers, √−1's family) is a later course's story — named here as a signpost only."],
  ],

};
