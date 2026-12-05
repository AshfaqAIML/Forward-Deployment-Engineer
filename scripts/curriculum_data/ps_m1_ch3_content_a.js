// Course 5 (ps) — Module 1 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the fact hunt and the two-column list).
// Arithmetic verified in scripts/ps_m1_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Problems",
    chapter: "Identifying Known and Unknown Information",
    coverTitle: "Identifying Known and Unknown Information",
    coverMeta: [
      "Module 1 — Understanding Problems · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-2's asked line — now the known and unknown lines",
      "Date: 5 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 1, Chapter 3: Identifying Known and Unknown Information · FDE Academy",
    intro: {
      para: "The question is underlined; this chapter empties the note around it. Every real problem arrives with its facts BURIED — folded into sentences, half-hidden in units, mixed with things that are true but useless. Rosa's delivery note is the chapter's specimen: 'Depot to stall is 2.4 km and takes 12 minutes with the morning traffic; the stall to bakery leg is 1.8 km; the bakery is 3.1 km back to the depot; the van radio is broken again; my bag weighed 14 kg leaving the depot.' Six sentences, four facts that matter, one that does not (the radio), one that hides two facts in one line (2.4 km AND 12 minutes). The craft of this chapter is the hunt: pull every fact out, write it where it can be seen, and give each one its unit.",
      para2: "The unknown side needs its own sorting, and the stall supplies the case. Amara asks: 'How many more crates fit Mr. Osei's van?' The WANTED unknown is crates — that is what the answer wears. But the solving passes through a HELPER: the space remaining (300 − 240 = 60 kg), which nobody asked for and the arithmetic needs. Helpers are the unknowns that become knowns on the way — and they are why good solvers do not panic at long problems: the road is just helpers, built in order. Meanwhile some facts are TRAPPERS: true, printed, and never needed — Rosa's 14 kg bag weighs nothing on the question of crates.",
      para3: "Three lessons carry the chapter. Lesson 1 hunts: facts hiding in sentences, pulled onto a two-column list (KNOWN | UNKNOWN) with units on every line. Lesson 2 sorts the unknown side — wanted against helper — and catches both the distractor and the MISSING fact (the one the note should have said and did not; the cure is to ask or measure). Lesson 3 connects the list to the plan: when the unknown column is honest and the known column is fed, the first step usually writes itself — and the book's lines 2 and 3 are filled for real.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The list serves one skill — seeing what a problem actually gives and actually wants — and every term is a tool for that seeing.",
    workedIntro: "The worked examples run the hunt end to end: Rosa's note emptied onto a two-column list (with its distractor caught); the van question's wanted and helper unknowns sorted; and the missing fact found where it was hiding — with the ask-or-measure rule applied.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Explain the two-column list: KNOWN on the left, UNKNOWN on the right, one line per item.",
    "Hunt facts out of sentences — including the sentence that hides two facts (2.4 km AND 12 minutes).",
    "Give every fact its unit: 2.4 kilometres, 12 minutes, 8 kilograms — no bare numbers on the list.",
    "Sort the unknown side: the WANTED unknown (what the answer wears) against the HELPER unknowns (what the solving passes through).",
    "Catch a distractor: a fact that is true, printed, and not needed for this question.",
    "Name a missing fact: what the note should have said and did not — and choose the cure (ask, or measure).",
    "Trace a helper chain: the order the helpers must be built in before the wanted unknown can be answered.",
    "Say when the list is done: the enough-to-start rule — when the first step can be written, stop listing.",
    "Fill the problem book's lines 2 and 3 from the list, one line each, units intact.",
    "Use the list to defuse a big problem: a page of honest lines is smaller-feeling than a paragraph of fog.",
    "Re-read a finished list critically: which knowns does the wanted unknown actually eat, and which are decoration?",
  ],

  familiar: {
    paras: [
      "Wednesday, and Rosa hands Ben her delivery note with the question scrawled at the bottom: 'can the juice ride with the rolls this week?' Ben reads it standing up, the way he reads everything, and by the third sentence he has lost the thread — the note is a story, and stories hide their facts. Dee, passing with her coffee, takes the note and does the thing this chapter teaches: she flips to a blank page, rules two columns, and starts pulling. KNOWN: depot to stall, 2.4 km, 12 minutes with traffic; stall to bakery, 1.8 km; bakery to depot, 3.1 km; van load now, 240 kg; van limit, 300 kg; roll crate, 8 kg; juice pack, 3 kg. UNKNOWN: whether juice plus rolls fits the limit — and, underneath it, the helpers: how much the juice weighs, how much room remains. In two minutes the note's fog is a page of lines, and the lines are readable.",
      "The list does its first piece of work immediately: the radio sentence ('the van radio is broken again, it drives me mad') sits on no line — true, human, irrelevant. Rosa's 14 kg bag goes the same way. 'The list is also a filter,' Dee says. 'Not everything true is useful — the question decides what earns a line.' But the list does something else, quieter: it makes the MISSING fact visible. Nothing on the known side says how many juice packs the stall wants to send — and without that, the weight of the juice cannot be built at all. The note answered everything except the one thing the question eats.",
      "So the hunt ends in the market's oldest technology: a question. Ben walks back to Rosa: 'how many juice packs are we sending?' — 'Three packs, if they fit.' The known column takes its last line (3 packs × 3 kg = 9 kg — Dee runs the bridge arithmetic on the spot), and suddenly the first step writes itself: 300 − 240 = 60 kg of room; 60 ÷ 8 = 7.5, so 7 crates, 56 kg; 56 + 9 = 65 kg of 60 — no. The rolls and juice do NOT ride together, and the answer to Rosa's scrawl is 'not this week' — an answer that took a page of honest lines and two minutes of walking, and would have taken a guess and a broken promise otherwise.",
    ],
    transition: "We begin with the pulling: facts hide in sentences, and the two-column list is where they go once caught.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The fact hunt: pulling the note onto the page",
      paras: [
        "This lesson trains the pull: what a fact looks like inside a sentence, how the two-column list receives it, and why the unit rides on every line or the line is not finished.",
      ],
      concepts: [
        {
          term: "The fact hunt — every sentence is carrying something",
          what: "A FACT is a piece of information with a number and a unit (or a clear state): 'depot to stall is 2.4 km' is a fact; 'the morning is busy' is a mood. The hunt reads the note sentence by sentence and asks one question of each: 'is there a fact in here?' — and if yes, out it comes, onto the page. The hunt's hard case is the double-barrelled sentence: 'depot to stall is 2.4 km and takes 12 minutes' is TWO facts (a distance AND a time), and beginners who catch only the first leave the second buried — and buried facts are exactly what later steps trip on. The hunt's rule: one line per fact; a sentence with two facts gets two lines.",
          why: "Because the buried fact is the beginner's silent leak: the solving does not fail dramatically — it just quietly misses the material it needed, the way a solver who missed the 12 minutes cannot later answer 'how long until the stall?'. The hunt converts the note from prose (where facts hide) to lines (where facts work), and the conversion is mechanical enough to run under pressure. Dee's version: 'I read a bug report once for the story and twice with the hunt — the second read always finds the sentence that hid a version number.'",
          where: "Every note, ticket, message and report; the recipe's paragraph ('two cups of flour, sifted, plus a pinch of salt' — two facts and a method); the exam's story-problem stem.",
          connects: "The two-column list (where the facts land); the unit rule (what makes a line complete); the distractor (the fact that earns no line).",
          how: "Hunt Rosa's note aloud, sentence by sentence: sentence 1 — two facts (2.4 km; 12 minutes), two lines; sentence 2 — one fact (1.8 km); sentence 3 — one fact (3.1 km); sentence 4 (the radio) — no fact, no line; sentence 5 — one fact (14 kg, currently unearned). Five lines from five sentences: the note is open.",
        },
        {
          term: "The two-column list — KNOWN | UNKNOWN, one line per item",
          what: "THE TWO-COLUMN LIST is the chapter's artefact: a ruled page, KNOWN on the left, UNKNOWN on the right, one line per item, units on every line. The left column receives the hunt's catch; the right column starts with the wanted unknown (from the underlined question) and grows as helpers appear. Rosa's list, two minutes in: KNOWN — 2.4 km depot→stall; 12 minutes depot→stall; 1.8 km stall→bakery; 3.1 km bakery→depot; van at 240 kg; van limit 300 kg; crate 8 kg; juice pack 3 kg. UNKNOWN — do juice and rolls fit together? (wanted) · juice weight (helper) · room remaining (helper). The list's power is visual: a problem that filled a paragraph now fits a glance.",
          why: "Because the two columns give the mind handles. The known column says 'this much material is real' — a countable comfort against the fog feeling; the unknown column says 'this is what we owe' — and an honest debt list is less frightening than a vague one. The list also feeds everything after: Chapter 4's rules line, Chapter 5's parts, Module 2's plans — all eat from these columns. The list is the course's second artefact after the problem book, and it lives INSIDE the book's page (lines 2 and 3 are the columns, written out).",
          where: "The book's every page from here; the engineer's notes before coding; the meeting where someone finally rules two columns on the whiteboard.",
          connects: "The fact hunt (what fills the left column); the wanted unknown (what opens the right); the helper unknowns (the right column's growth).",
          how: "Rule two columns for the van question and fill them from the note, aloud, units spoken on every line: 'known: 240 kilograms now; 300 kilograms limit; 8 kilograms a crate; 3 kilograms a juice pack — unknown: crates more (wanted); room left (helper); juice weight (helper).' Six knowns, three unknowns: the note is on the page.",
        },
        {
          term: "The unit rule — no bare numbers on the list",
          what: "THE UNIT RULE: a list line is not finished until it carries its unit — '2.4 km', not '2.4'; '12 minutes', not '12'; '8 kg', not '8'. The rule's reason is Chapter 2's lesson grown permanent: bare numbers are ambiguous citizens (a 12 could be minutes, kilograms, crates or customers), and ambiguity is exactly what a list exists to kill. The rule has a cousin for rates: '12 km/h' carries TWO units by design, and the solver who strips either one has broken the bridge that Rosa's round needs. Units are also the list's first quality check — a line whose unit cannot be named is usually a mood, not a fact ('the morning is busy' has no unit; it earns no line).",
          why: "Because the unit is the fact's identity, and the list is read fast — by you, tomorrow, under pressure. '240' tomorrow could be anything; '240 kg loaded' cannot be misread. The rule also pre-builds every conversion: lines wearing units announce their bridges (kg to crates needs the 8-kg crate line; km to minutes needs the 12 km/h line). A list of unit-wearing lines is a list that Module 2 can spend; a list of bare numbers is a riddle.",
          where: "The list's every line, forever; the engineer's spec ('timeout: 4000 ms', never 'timeout: 4000'); the shopping list ('2 kg rice'); the calendar entry ('40 min').",
          connects: "Chapter 2's unit of the answer (the rule's origin); the conversion bridges (what unit-wearing lines enable); the page check (Chapter 1's beat two, made mechanical).",
          how: "Convert one bare line into a finished one, aloud: 'van at 240' becomes 'van currently loaded: 240 kg' — and its partner lines 'limit: 300 kg', 'crate: 8 kg' now announce their own arithmetic (300 − 240 = 60 kg of room). Three finished lines, one glance, one subtraction: the rule at work.",
        },
        {
          term: "The source test — who says so?",
          what: "THE SOURCE TEST asks one question of every line before it is trusted: 'who says so, and how do they know?' Facts arrive with different pedigrees: Rosa's distances are measured (her round, her wheels); the 300 kg limit is a rule (the van's plate, Mr. Osei's word); the 'about 24 bottles' chest capacity was Ben's estimate (marked 'about' on the list — an estimate, not a fact). The list is allowed to hold all three kinds, but they are MARKED differently: measured facts, rule facts, estimates. The mark matters because estimates are the lines most likely to need firming later — Chapter 1's cooler page said 'about 24 bottles', and the plan's first act was measuring the chest. An unmarked estimate that later acts like a fact is a quiet landmine.",
          why: "Because problems break not only on missing facts but on soft facts wearing hard clothes. The solver who treats 'about 24 bottles' as exact will pack exactly 24 and meet the chest's real 23 with a plan that does not flex. The source test takes seconds — 'who says so?' — and turns the list from a pile of equal-looking lines into a map of trust: measured lines are solid, rule lines are solid, estimate lines get marked and, when they matter, measured. Rosa's distances pass; the chest's 'about' gets its mark and its measure.",
          where: "Every line of every list; the ticket's 'users say it takes forever' (a mood, until timed); the supplier's 'next week' (a claim, until dated).",
          connects: "The missing fact (Lesson 2: what the note never said); Chapter 1's page check (the units beat, now with a trust beat); Module 5 (the estimate, revisited as a checking habit).",
          how: "Run the source test on Rosa's list, line by line, marking as you go: distances — measured (Rosa's wheels) ✓; van limit — rule (the plate) ✓; 'about 24 bottles' — estimate (mark it 'about', plan to measure) ⚠. Three kinds of line, one glance of trust: the list is now honest about what it knows.",
        },
      ],
      figure: {
        file: "ps_m1_ch3_fig1_list.png",
        caption: "Figure 1.7 — The fact hunt and the two-column list: Rosa's note on the left (six sentences, one double-barrelled, one a mood), the KNOWN column filling line by line (2.4 km · 12 min · 1.8 km · 3.1 km · 240 kg loaded · 300 kg limit · 8 kg crate · 3 kg pack), the UNKNOWN column starting with the wanted unknown (do juice and rolls fit together?) and the helpers beneath (juice weight · room left); the radio sentence falling off the page; and the unit rule printed along the bottom: no bare numbers on the list.",
        reading: [
          "Reading the picture: the left panel is the note as it arrived — prose, mood, facts folded into sentences; the centre panel is the same note AFTER the hunt, its facts lined up with units, its radio sentence crossed out below the frame.",
          "Read the right panel as the debt: the UNKNOWN column with the wanted unknown on top and the two helpers queued beneath — the list's promise of what the solving will owe.",
          "Use the bottom strip as the law: every line wears its unit, and a line that cannot name a unit was never a fact.",
        ],
      },
      exercise: {
        title: "Exercise — Hunt, list, unit",
        task: "Part one: hunt the facts out of this note, one line each, units worn: 'Left the depot 9:05 with 14 kg of kit. The stall leg is 2.4 km and traffic made it 12 minutes. Rosa says the bakery leg is 1.8 km. The van's radio is still broken. Bakery to depot is 3.1 km.' Part two: which sentence hid two facts, and what are they? Part three: mark each line measured, rule, or estimate — and say which one line you would mark 'about'.",
        hint: "Four real facts and one mood; the double-barrel is the stall leg; the 'about' belongs to whatever somebody estimated, not measured.",
        solution: [
          "The list, line by line: departure — 9:05 (a fact, unit: a clock time); kit — 14 kg (measured, Rosa's scales); stall leg — 2.4 km AND 12 minutes (two lines, both measured); bakery leg — 1.8 km (measured, though only on Rosa's word — mark it measured-by-Rosa); depot return — 3.1 km (measured). The radio sentence: a mood, no unit, no line. Five fact lines, one mood — the note is open.",
          "The double-barrel: 'the stall leg is 2.4 km and traffic made it 12 minutes' — a distance and a time in one sentence. Miss the 12 minutes and any later 'how long to the stall?' question has no material; the hunt's one-line-per-fact rule exists exactly for this sentence.",
          "The marks: all four distances and the 12 minutes — measured (Rosa's wheels, the morning's clock); the 9:05 — measured; the 14 kg — measured. The line to mark 'about' would be any estimate — this note has none, which is itself worth noticing: a note with no estimates is rare, and the habit is to CHECK for the missing 'about', not to assume it away.",
        ],
      },
    },
  ],

};
