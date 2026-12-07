// Course 2 (fm) — Module 2 Chapter 8 content, part A: meta, objectives,
// familiar example, Lesson 1 (the estimate-first discipline; rounding for
// estimates; the size signature).
// Arithmetic in scripts/fm_m2_math_check.py (estimates, error bounds).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Estimation and Mental Mathematics",
    coverTitle: "Estimation and Mental Mathematics",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 8 of 8 (the module's capstone)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-7 — every head-road, now one system, at speed",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 8: Estimation and mental mathematics · FDE Academy",
    intro: {
      para: "The module closes at speed. Every head-road the chapters built — the landmarks and compensation of Chapter 1, the counting-up of Chapter 2, the doubling chains and rebuilt tables of Chapter 3, the chunking of Chapter 4, the tests of Chapters 5-6, the lane-scans of Chapter 7 — arrives here as ONE SYSTEM under one discipline: estimate first. The three beats (estimate, compute, compare) become the standing method of the working life; the rounding craft (to the nearest ten, hundred, or one significant figure) becomes the estimate's engine; and the size signature — 'is this answer even the right shape?' — becomes the guard that no calculator provides.",
      para2: "Ben's final week is the market's own exam: the queue three deep, the power cut again, the supplier on the phone asking for this week's order in thirty seconds. No columns, no calculator — the head, the landmarks, and the honest answer 'about 220, and I will have the exact by close'. The chapter's thesis is that estimation is not approximated arithmetic but a SEPARATE craft with its own rules: round the numbers to friendly shapes, compute with the roads, and state the answer with its direction and its honesty ('about 220 — a little over, because I rounded the 4.85 down'). The exact answer waits; the estimate acts.",
      para3: "Three lessons carry the chapter. Lesson 1 formalises the discipline: the three beats as a written method, the rounding craft (including one-significant-figure rounding — the estimator's favourite), and the size signature. Lesson 2 assembles the mental system: the road-choice (landmarks, compensation, doubling, chunking, feeding), the friendly numbers, and the special speeds (near-round prices, the 5% and 15% tricks, the halve-and-double family). Lesson 3 runs the module's whole toolkit on the stall's day — the till in the head, the order in thirty seconds, the sanity-check culture — and closes Ben's apprenticeship: the module's diploma is the trader who can say 'about 220' and be right.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of speed and honesty — estimate, significant figure, over- and under-estimate, the size signature, the friendly number — is the language of every quick decision the working world makes.",
    workedIntro: "The worked examples run Ben's final exam: the thirty-second order (estimated on the phone, exact by close); the queue-price (a basket priced in the head while the customer counts coins); and the week's sanity check — one line of figures, one glance, one verdict.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Run the three beats as a standing method: estimate (written), compute, compare (spoken) — on every computation that matters.",
    "Round to the nearest ten, hundred and thousand (Module 1's rule, at speed), and say the direction each time.",
    "Round to ONE significant figure — the estimator's craft: 4,847 → 5,000; 0.048 → 0.05.",
    "Say whether an estimate is OVER or UNDER, and by roughly how much — the honesty sentence that makes estimates trustworthy.",
    "Use the size signature: 'is the answer the right shape?' — small × small shrinks; dividing by less than one grows; a week's takings are not 9.5.",
    "Choose the head-road by shape: landmarks for near-tens, compensation for near-rounds, doubling for the 2-4-8 family, chunking for divisions, feeding for multi-digit removes.",
    "Run the friendly-forms: × 5 as half of × 10; × 15 as × 10 + half; × 25 as ÷ 4 then × 100; × 9 as × 10 − one.",
    "Estimate the four operations: sums and differences by front-digit rounding; products by one-significant-figure; quotients by friendly multiples.",
    "Price a basket in the head: each line by its best road, the lines joined by landmarks, the total stated with its honesty sentence.",
    "Sanity-check any figure met in the wild (a bill, a report, a quote): one glance, one size verdict, one comparison sentence.",
    "Say when NOT to estimate: the exact moments (money to the penny, the final line, the legal figure) — and the sentence 'the estimate frames; the exact signs.'",
  ],

  familiar: {
    paras: [
      "Friday, the supplier calls early: 'I need this week's order in thirty seconds — the van loads at nine.' The week's numbers: about 47 kg of flour at 3.20, 12.5 kg of sugar at 2.40, and the oil that runs about 18 per batch, two batches. 47 × 3.20 = 150.40; 12.5 × 2.40 = 30.00; 2 × 18 = 36.00 — the true total 216.40. No page, no calculator — and Ben, eight weeks trained, runs it in the head, out loud: 'Flour — call it 50 kilos at 3, about 150. Sugar — 12 at 2.50, call it 30. Oil — two batches, 18 each, 36. Total: 150 + 30 + 36 — about 216, and the rounding was mostly down, so a little over 210. Say 220 to be safe.' Thirty seconds, three landmarks, one honesty sentence — and the order placed. The exact invoice will say 216.40 — the estimate landed within half a percent — and more importantly, it was RIGHT NOW.",
      "That is the chapter's whole subject: the arithmetic of 'about', done fast enough to act on. The craft has rules — the rounding is chosen, not grabbed (50 and 3 are deliberate: easy shapes, and their errors partly cancel); the roads are chosen by shape (the flour's × 3 after halving the 3.20... the honest road: 50 × 3.20 exactly is 160 — Ben chose 50 × 3 = 150, rounding the price DOWN and knowing it); and the answer carries its direction ('a little over 210, say 220 to be safe' — the cover instinct from Module 1, running at speed). An estimate without its direction is a guess; with it, it is a decision.",
      "And the module's quiet graduation. Ben began Chapter 1 fearing the columns; he ends the module pricing a week in his head while a phone waits. The craft he runs is every chapter's gift at once: Chapter 1's landmarks, Chapter 2's counting-up, Chapter 3's doubling and rebuilt tables, Chapter 4's chunking, Chapters 5-6's tests, Chapter 7's lane-scans — one system, one discipline, at speaking speed. 'About 220' is not less mathematics than 211.15; it is the same mathematics, compressed by mastery — the module's diploma, spoken in three seconds.",
    ],
    transition: "We begin with the discipline itself: the three beats, the rounding craft, and the honesty that makes an estimate a decision.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The discipline: three beats, rounding craft, and honesty",
      paras: [
        "This lesson formalises the craft. The three beats (estimate, compute, compare) become the standing method with the estimate WRITTEN — the guard that survives distraction; the rounding craft adds one-significant-figure rounding (the estimator's favourite tool); and the honesty sentence (over or under, and by roughly how much) turns every estimate from a guess into a decision.",
      ],
      concepts: [
        {
          term: "The three beats, formalised — estimate written, compare spoken",
          what: "The module's rhythm, now a law of working life: BEAT ONE — estimate, WRITTEN (a number on paper, or a number said aloud and held: '≈ 220'); BEAT TWO — compute, exactly, when the moment allows; BEAT THREE — compare, SPOKEN ('estimate 220, exact 211.15 — close, accept' or 'estimate 80, answer 870 — ten times off: recompute'). The written estimate is the upgrade that matters: the head moves on, the page does not, and a size error that would slip past a distracted mind is caught by the compare because the estimate is still THERE.",
          why: "Because the size error is the one no calculator catches — the machine computes 870 as confidently as 87 — and the three beats are the professional's only complete guard. The module has run the rhythm on every chapter's problems; the capstone makes it the standing method for every computation that matters, and the working world's version is the same: the engineer's back-of-envelope before the model, the analyst's rough total before the query, the trader's spoken price before the till. The rhythm's cost is five seconds; its value is every wrong-size answer it has ever caught.",
          where: "Every computation that matters — bills, orders, reports, models; the pre-flight check on any machine result; the phone estimate that must be right NOW.",
          connects: "Every chapter's compare-sentences, unified; Module 1 Chapter 7's three beats, at module depth; the machine's outputs (Chapter 7's lesson: 'the estimate signs every result').",
          how: "Run three beats on three real computations this week — one sum, one product, one division — the estimate written before each, the compare spoken after. Then the discipline's sentence: 'the estimate frames, the exact signs, and the compare is the receipt that both happened.'",
        },
        {
          term: "One significant figure — the estimator's rounding",
          what: "Round to ONE significant figure: keep the first non-zero digit, round it by its neighbour, replace the rest with zeros. 4,847 → 5,000 (the 8 rounds the 4 up). 3,250 → 3,000. 0.048 → 0.05 (the first significant digit is the 4; the 8 rounds it up). 26.8 → 30. 0.73 → 0.7. The tool's value: it scales — every number, however large or small, becomes one digit and its zeros, and products of such numbers are single-digit tables: 4,847 × 26.8 ≈ 5,000 × 30 = 150,000 (the exact: 129,899.6 — the estimate is 15% high, and the honesty sentence says so: 'a bit over — I rounded both up').",
          why: "Because one-significant-figure is the fastest rounding that keeps the SHAPE of the number: the answer lands within a factor of about 2 of the truth (each factor rounded by at most half its size — the errors compound but bounded), which is exactly the accuracy a sanity check needs and a phone estimate wants. The craft's judgement — when one figure is enough (the sanity check), when two are needed (the pricing estimate), when exact is required (the invoice) — is the estimator's maturity, and the chapter's rule of thumb: one figure to check, two to price, exact to sign.",
          where: "Sanity checks on figures met in the wild; phone estimates; the pre-compute frame on every calculation; the scientist's back-of-envelope (every discipline's first look).",
          connects: "Module 1 Chapter 1's rounding (to tens, hundreds, thousands — the same rule, generalised to any size); the size signature (next concept) as the estimate's partner guard; the honesty sentence as the receipt on every one-figure answer.",
          how: "Round six numbers to one significant figure, direction said: 4,847 → 5,000 ('up — the 8 pushed the 4'); 6,300 → 6,000 ('down'); 26.8 → 30 ('up'); 0.048 → 0.05 ('up'); 728 → 700 ('down'); 0.036 → 0.04 ('up'). Then one product through one-figure: 6,300 × 26.8 ≈ 6,000 × 30 = 180,000 — 'both rounded... one down, one up — the errors partly cancel; the exact (168,840) lands inside.'",
        },
        {
          term: "The honesty sentence — over or under, and by how much",
          what: "Every estimate carries its DIRECTION: whether it sits over or under the exact answer, and roughly by how much. The rounding tells: rounding addends UP makes the estimate OVER; the mixed roundings of Ben's order (50 up from 47, 3 down from 3.20) partly cancel — the honesty sentence weighs them: 'the flour's kilos up by 3, the price down by 0.20 — the over wins, so the true total is a little UNDER my 216... the honest statement: about 216, and the roundings nearly cancel — the true answer sits within a couple either side; call it 220 to be safe.' The sentence's forms: 'a little over' / 'a little under' / 'the errors cancel' / 'up to X off' — and the cover-instinct when the story demands safety: round the ORDER up (Module 1's verb, at speed).",
          why: "Because an estimate without direction is a guess wearing digits: 'about 216' could mean 210 or 260, and the listener cannot act on it. The direction is computable from the roundings (each rounding's sign known as it is made), and stating it costs one clause — 'a little over, because I rounded both prices up' — while turning the estimate into a decision-grade number. The working world's estimates run on exactly this: the engineer's 'about 20% margin, on the safe side'; the analyst's 'roughly 40k, probably under — the joins drop duplicates'. The honesty sentence is the estimate's signature.",
          where: "Every spoken estimate; order and budget roundings (the cover direction); the report's 'approximately' clauses, made honest.",
          connects: "Module 1 Chapter 6's rounding directions (cover vs fair), at speed; the compare beat (the direction predicted, then confirmed by the exact); the professional's culture of stated margins.",
          how: "Attach the sentence to three estimates: 47 × 3.20 ≈ 50 × 3 = 150 — 'the kilos up, the price down: the errors partly cancel; the true (150.40) is near my estimate — well-framed.' 18 × 2 ≈ 36 — 'both exact... the estimate IS the answer here.' 6.2 × 9.8 ≈ 6 × 10 = 60 — 'both rounded down... one down, one up: near-cancel; the true (60.76) just over.' Three sentences, three directions, three decision-grade numbers.",
        },
        {
          term: "The size signature — the shape check",
          what: "The standing guard on every answer: is it the RIGHT SHAPE? The signature's readings: small × small shrinks (0.3 × 0.2 must be under both); dividing by less than one grows (96 ÷ 0.85 must exceed 96); a week's takings are not 9.50 nor 95,000 (the size lives in the story's scale); a per-unit cost is smaller than its total (1.44, not 34.50). The signature runs BEFORE the computation (the frame: 'this should land near 200') and AFTER (the compare: 'it did') — and on figures met in the wild, it runs ALONE: the bill that says 950 for a basket of twenties ('that's ten times my shape — check the decimal'), the report total that moved a comma.",
          why: "Because the size error is the commonest error in the machine age — the calculator computes the mis-keyed, the mis-pointed and the mis-bracketed with equal confidence — and the signature is the human's unique defence: the machine knows digits; the human knows SHAPES. The module has run the signature on every chapter's answers (Chapter 3's products, Chapter 4's quotients, Chapter 7's expressions); the capstone names it as a separate skill, trainable alone: given any figure and its story, say 'right shape' or 'wrong shape' in one glance — the sanity-check culture the FDE's world runs on.",
          where: "Every answer, computed or met; the wild figures (bills, reports, quotes, news numbers); the pre-compute frame and the post-compute compare.",
          connects: "Every chapter's estimate-beats, unified as a named skill; Chapter 7's 'the estimate signs every result'; the working world's review culture (the first glance at any number: 'is this even possible?').",
          how: "Run the signature on five figures: 0.3 × 0.2 = 0.06 ('small of small: under both ✓'). 96 ÷ 0.85 = 112.94 ('divided by less than one: over 96 ✓'). A basket of three 20-ish items: total 61.50 ('near 60: right shape ✓'). The same basket: total 615.00 ('ten times the shape — a decimal has slipped ✗'). A year's rent at 650/month: 7,800 ('650 × 12: about 7,800 ✓'). Five glances, five verdicts — the shape-check, fluent.",
        },
      ],
      figure: {
        file: "fm_m2_ch8_fig1_beats.png",
        caption: "Figure 2.22 — The discipline: the three beats on one card (estimate WRITTEN ≈ 220; compute 211.15; compare SPOKEN 'close — accept', with the rejection case '870 vs 80: recompute'); one-significant-figure rounding (4,847 → 5,000; 0.048 → 0.05 — 'one digit and its zeros'); the honesty sentence's forms ('a little over — I rounded both up'; 'the errors cancel'; 'up to 10 off — say 220 to be safe'); and the size signature's five readings.",
        reading: [
          "Reading the picture: the top panel is the three-beat card — the written estimate in its own box (≈ 220, underlined — 'the page holds what the head forgets'), the computed exact below it, the compare-sentence between them, and the rejection case drawn as a red branch ('ten times off: recompute' — the beat that earns its keep).",
          "Read the middle panels as the rounding craft: a number's digits with the first significant one circled and the neighbour deciding ('the 8 pushes the 4: 5,000'), a second example in the decimals (0.048 → 0.05), and the rule of thumb printed: 'one figure to check, two to price, exact to sign.'",
          "Use the bottom panel as the two guards side by side: the honesty sentence's three forms attached to three estimates (arrows showing each rounding's direction, the net direction bolded), and the size signature's readings as a checklist — 'small × small shrinks; ÷ by less than one grows; the story's scale decides; the per-unit is under the total.' The discipline's whole card: frame, round, state, check.",
        ],
      },
      exercise: {
        title: "Exercise — Beats, figures, honesty",
        task: "Part one: run the three beats on 47 × 3.20 — the estimate written (one significant figure each), the exact, the compare spoken. Part two: round to one significant figure, direction said: 6,300; 0.036; 728; 26.8. Part three: the honesty sentences — attach direction to 6.2 × 9.8 ≈ 6 × 10 = 60 and to Ben's order estimate (≈ 216, from 50-up and 3-down roundings).",
        hint: "Part 1: ≈ 50 × 3 = 150; exact 150.40; 'near — well-framed.' Part 2: 6,000 (down); 0.04 (up); 700 (down); 30 (up). Part 3: 6.2 × 9.8: one down, one up — near-cancel; true 60.76, just over the estimate. Ben's order: kilos up, price down — partly cancel; true just under; order at 220 to be safe.",
        solution: [
          "The three beats on 47 × 3.20: BEAT ONE — one-figure each: 50 × 3 = 150, written. BEAT TWO — exact: 47 × 3.20 = 150.40. BEAT THREE — 'estimate 150, exact 150.40 — close: the roundings nearly cancelled (kilos up 3, price down 0.20). Accept.' The frame held; the beats are the receipt.",
          "One significant figure, directions: 6,300 → 6,000 (down — the 3 did not push the 6); 0.036 → 0.04 (up — the 6 pushed the 3); 728 → 700 (down); 26.8 → 30 (up — the 8 pushed the 2... the honest read: the 6 rounds the 2 to 3). Each: the first digit kept, the neighbour deciding, the rest zeros.",
          "The honesty sentences: 6.2 × 9.8 ≈ 60 — 'one down (6.2→6), one up (9.8→10): the errors nearly cancel; the true 60.76 sits just over my 60.' Ben's order ≈ 216 — 'the kilos rounded up (47→50, +3 kg's worth), the price down (3.20→3, −0.20 × 50): the errors partly cancel, the true total (216.40) sits within a couple either side — I ordered at 220 to be safe.' Direction stated, margin stated, decision made.",
        ],
      },
    },
  ],

};
