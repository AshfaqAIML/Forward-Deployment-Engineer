// Course 5 (ps) — Module 3 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (what a sequence is: terms, positions, order).
// Arithmetic verified in scripts/ps_m3_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Patterns and Mathematical Reasoning",
    chapter: "Understanding Sequences",
    coverTitle: "Understanding Sequences",
    coverMeta: [
      "Module 3 — Patterns and Mathematical Reasoning · Chapter 3 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's step rules — the list's places finally get their names",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 3, Chapter 3: Understanding Sequences · FDE Academy",
    intro: {
      para: "Chapter 2 ended at an open door, and this chapter walks through it. A SEQUENCE is a list of numbers where each number has its own PLACE — the first term, the second, the third — and the places change everything: they turn 'what comes next?' (the climber's question) into 'what stands at place twelve?' (the jumper's question), and they let the market's biggest counting jobs collapse from climbs into single multiplications. The crate stair was always secretly a sequence: 24 at place one, 48 at place two, 72 at place three — and this chapter names the places, seats the numbers at them, and teaches the two questions every sequence answers.",
      para2: "The Monday morning supplies it. Ben racks the crates and Amara asks the questions a business actually asks: not 'what comes after 72?' but 'what do the Saturday FIVE hold?' — and Ben, who would have climbed 96, 120, answers '120 rolls' in one breath, because place five of the 24s answers by table row: 24 × 5 = 120. The pack strip is the sixes seated in order; the tray stack is the twelves; even Rosa's pay — 3, 6, 9 — is a sequence with a coin on every seat. And the position table, drawn once on paper, becomes the market's most honest piece of furniture: two rows, places on top, terms underneath, every question answered by pointing.",
      para3: "Three lessons carry the chapter. Lesson 1 names the parts: sequence, term, position — and the position table that seats them. Lesson 2 teaches the two questions and their two honest answers: the climber's 'what comes next?' (walk the step) and the jumper's 'what stands at place N?' (the position rule — term = 24 × position for the crates, the times table standing up straight) — plus reading the table both ways, term-to-position as fair as position-to-term. Lesson 3 mounts Card 3 (the position table: write it before trusting it), faces the honest limits — some lists seat numbers that no step rule will ever explain, and that is a finding — and stands at the door of Chapter 4, where the constant-step family gets its formal name.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the chapter — sequence, term, and position — because a sequence is a list where every number has a seat, and the seat is what lets one multiplication retire a whole climb.",
    workedIntro: "The worked examples run the Monday order: the crate sequence seated and jumped to place ten; the pack sequence read both ways — which position holds 54 bottles, and what position seven holds; and the running total beside the strip — 6 + 12 + 18 = 36, the Saturday bottles standing in one line — where the sum of terms meets the terms themselves, and the two must never be confused.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a sequence is: a list of numbers where each number has its own place, in order.",
    "Name the parts: term (the number at a place), position (the place itself), and first term (the start, seated at position one).",
    "Read and write a position table: positions across the top, terms underneath, one seat per place.",
    "Answer the climber's question — 'what comes next?' — by walking the step from the last known term.",
    "Answer the jumper's question — 'what stands at place N?' — by the position rule: for the market's strips, term = step × position.",
    "Read a position table both ways: position-to-term ('place four?') and term-to-position ('which place holds 48?').",
    "Say what the times tables have to do with sequences: a skip-count strip IS a table seated in order, and the table row IS the jump.",
    "Tell the term list from the running total — 6, 12, 18 against 6, 18, 36 — and say why the two must never be confused.",
    "Say honestly when a seated list is still not a rule's list: Rosa's legs seated at positions one, two, three keep their honest 'no step' verdict.",
    "Mount Card 3 — the position table — and add position-rule entries to the problem-book rules line.",
    "Stand at the door of Chapter 4 knowing what the constant-step family will be called: an arithmetic sequence.",
  ],

  familiar: {
    paras: [
      "Monday, and the week's first delivery comes off Mr. Osei's van. Ben racks the roll crates one at a time, and Amara asks the questions the way business actually asks them: 'What do five crates hold? What do Saturday's five crates and the market's weekend five hold together? And when the order sheet asks for ten crates — what am I ordering, in rolls?' Old Ben would have climbed: 24, 48, 72, 96, 120, counting on his fingers to make sure the fifth riser landed. Monday's Ben writes two rows on paper instead — places one to five across the top, 24, 48, 72, 96, 120 underneath — points his pen at the fifth seat, and says '120 rolls' in one breath, because the fifth seat of the 24s is the fifth row of the six-... no, of the TWENTY-four-times table, and the row says so: 24 × 5 = 120.",
      "The morning keeps supplying the same shape. The juice packs rack beside the crates: 6 bottles at place one, 12 at place two, 18 at place three — the sixes, seated. Amara flips the question, the way customers do: 'the fridge order needs 54 bottles — how many packs is that?' And the table reads BOTH ways: 54 at which seat? Walk the sixes — 6 × 9 = 54 — so place nine; nine packs. Rosa banks her coins at the corner table: 3 at stop one, 6 at stop two, 9 at stop three — her pay is a sequence with a coin on every seat, and 'what does stop twelve bank?' has stopped being a walk and become a row: 3 × 12 = 36.",
      "Dee, logging the week's stock into StallLine over coffee, says the engineer's version of the morning: 'Every list I own is two rows — the key on top, the value underneath. Seats first, numbers second, and then the questions you can answer are only limited by the table.' Ben writes the chapter's first card in the deck's third slot that evening: CARD 3 — THE POSITION TABLE: seat the numbers before you trust them, because a seated number answers by pointing, and a number without a seat is just a pile.",
    ],
    transition: "We begin with the seats themselves: what a sequence is, and what each number's place is called.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The sequence and its seats: term, position, order",
      paras: [
        "This lesson names the furniture. Sequence, term, position, first term — four words that turn any list into a seated table, and the position table that holds the seats. The discipline is small and total: no number is trusted until its seat is named.",
      ],
      concepts: [
        {
          term: "Sequence — a list where every number has a place",
          what: "A SEQUENCE is a list of numbers written in order, where each number has its own PLACE: the crate stair 24, 48, 72, 96 is a sequence — 24 at the first place, 48 at the second, 72 at the third. 'In order' is not decoration: swap two entries and the sequence becomes a different sequence, because the places make the numbers what they are — 72 at place three is a fact about three crates, and 72 at place two would be a lie about two crates. Chapter 2 called these 'lists'; today the list gets its proper name because the places are about to start working.",
          why: "Because the places are where the power is. A list carried as a list can only be walked — next, next, next — and the walk is the counting this module exists to retire. A list carried as a SEQUENCE can be JUMPED to — 'place ten' — because the place number is a handle the arithmetic can grip: ten seats of the 24s is 24 × 10 = 240, one multiplication, no walk. Naming the sequence is the market's move from reciting shelves to reading tables.",
          where: "Every ledger column; every stock count racked in order; every pay, price or distance list with an order worth respecting.",
          connects: "The term and the position (next: the two halves of every seat); Chapter 2's step rules (a step rule with seats is exactly this); Chapter 4 (arithmetic sequence — the constant-step family's formal name).",
          how: "Seat the crate stair: places one, two, three, four across the page; terms 24, 48, 72, 96 underneath. Then say three facts as three facts: 'the term at position two is 48', 'the term at position four is 96', '48 is the term at position two' — the same fact said from both ends, and both ends will be needed.",
        },
        {
          term: "Term and position — the number and its seat",
          what: "Every seat has two halves, and both have names. The TERM is the number at a place: in the crate sequence, the third term is 72. The POSITION is the place itself: 72 sits at position three. The two words are one discipline said twice — never say 'the number is 72' when the honest sentence is 'the term at position three is 72', because a bare number with no seat is how mistakes travel: Rosa's 6 means one thing at pay-position two (6 coins banked after two stops) and another at pack-position two (12 bottles standing... 6 is a pack, not a seat of the packs — see how fast it tangles?). The seat is part of the fact.",
          why: "Because the market's questions are seat questions, always: 'what do five crates hold?' is 'the term at position five of the 24s'; 'how many packs is 54 bottles?' is 'the position of the term 54 in the 6s'. A solver who keeps terms and positions straight can trade between them at will — the whole of Lesson 2 — and a solver who lets bare numbers ride will answer a bottle question with coins. Dee's version: 'every number on my dashboards wears two labels — its value and its key — and the ones that drop their key are the ones that page me at night.'",
          where: "Every table the market keeps: seat numbers on stock lists, stop numbers on pay runs, hour numbers on stock drains.",
          connects: "The first term (next: the start, seated at position one); the position rule (Lesson 2: the arithmetic that trades seats and terms); Chapter 6 (missing values: a term whose seat is known but whose number is hidden).",
          how: "Practise the two-word sentences on Rosa's pay run: 'the term at position two is 6 coins'; 'the term at position three is 9 coins'; 'the position of the term 12 is four — because 3 × 4 = 12, four stops bank 12.' Six sentences of seat-talk, and the vocabulary is owned.",
        },
        {
          term: "First term — the start, seated where all starts sit",
          what: "THE FIRST TERM is the sequence's start — Chapter 2's 'start', seated at position one, the way all market starts stand at the front of their queues. The crate sequence's first term is 24; Rosa's pay first term is 3; the float's downhill sequence first term is 40. The first term carries two jobs: it is where every honest walk begins (you cannot climb a stair from the middle and call it a count), and it is the anchor every position rule will hang from — 'term = step × position' works for the crates because the crate's OWN first term, 24, is exactly one step — a fact Chapter 4 will make precise, and a fact not all sequences share.",
          why: "Because beginners borrow the middle and call it a start: they see 48, 72, 96, treat 48 as 'the start', and then wonder why their position rules answer every seat one off. The first term is the term at position ONE, and if the readable part of a page begins mid-stair, the honest entry says so — 'first term unknown; readable from position two' — exactly the honesty Card 2 demanded of steps. A start assumed is a start labelled, or it is a trap waiting for place ten.",
          where: "The head of every queue the market runs: the first crate racked, the first stop banked, the first hour's stock, the first day of the week.",
          connects: "Chapter 2's start-and-step (the same two numbers, seated); the position rule (Lesson 2 — first term and step are its whole machinery); the assumed starts of damaged pages (Chapter 6 walks to them).",
          how: "Anchor the two families honestly: crates — first term 24 (position one, one crate), step 24; packs — first term 6 (position one, one pack), step 6. Then the sentence that makes the tables work: 'the first term is one step' — 24 is one crate's worth, 6 is one pack's worth — which is why term = step × position will work for both, and why a strip that started at 30 would need Chapter 4's fuller rule.",
        },
        {
          term: "The position table — two rows, one seat each",
          what: "THE POSITION TABLE is the sequence's home on paper: two rows, positions across the top (1, 2, 3, 4, 5...), terms underneath (24, 48, 72, 96, 120), one seat per place, nothing riding without a seat. Its virtues are the market's virtues: it can be pointed at ('place five? — 120'), read backwards ('which seat holds 96? — four'), extended by walking (add the next seat by the step), and audited by a stranger in five seconds — every term over its own seat, every seat over its own term. The table does not replace the rule; it is where the rule is SEEN.",
          why: "Because seats make questions pointable, and pointable questions get answered by anyone, under pressure, without re-deriving anything. 'The Saturday order needs 120 rolls — how many crates?' is, on the table, a finger moving along a row until it finds 120, then up: position five. The same question asked of a spoken list ('twenty-four, forty-eight...' — wait, which was I on?) is a memory test. The market does not pay for memory tests; it pays for tables that point.",
          where: "Every problem-book page with a sequence on it; the rules line's arithmetic wing, drawn; StallLine's stock screens — Dee's whole system is position tables with better lighting.",
          connects: "Card 3 (this chapter's card: the table itself); the two questions (Lesson 2 — the table answers both directions); the running total (Lesson 2's careful distinction: a second table that must never be confused with the first).",
          how: "Draw Monday's table for the crates, seats one to five: 24, 48, 72, 96, 120. Point three times — 'seat three?' (72); 'which seat holds 120?' (five); 'what does seat five hold that seat four does not?' (one more crate: 24). Then extend it one seat honestly: 120 + 24 = 144 at six — the table grows by the same step it displays, and the growing is the checking.",
        },
      ],
      figure: {
        file: "ps_m3_ch3_fig1_anatomy.png",
        caption: "Figure 3.7 — The sequence and its seats: the crate stair drawn as a position table (positions 1, 2, 3, 4, 5 across the top; terms 24, 48, 72, 96, 120 underneath — each term circled with its seat), the two-word sentences printed beside it ('the term at position two is 48', 'the position of the term 96 is four'), and the first term anchored at position one with its double job written out — where every honest walk begins, and the anchor the position rule hangs from; a seat-pointing hand drawn on the seat that answers 'what do five crates hold?' with 24 × 5 = 120.",
        reading: [
          "Reading the picture: the left panel is the table itself — two clean rows, seats over terms, with the vocabulary arrows: TERM points at the numbers, POSITION points at the seats, FIRST TERM points at seat one with its two jobs stamped.",
          "Read the middle panel as the seat-talk sentences, printed as they should be said: term-at-position and position-of-term, both directions, because the market's questions arrive from both directions.",
          "Use the right panel as the pointing hand at work: the question 'what do five crates hold?' answered by one finger on seat five and one multiplication underneath — 24 × 5 = 120 — the walk retired, the jump performed, which is Lesson 2's whole business drawn early so the eye knows where the chapter is going.",
        ],
      },
      exercise: {
        title: "Exercise — Seat the strips",
        task: "Part one: seat the pack strip — write the position table for seats one to five of the 6s (6, 12, 18, 24, 30). Part two: say each fact both ways, term-talk and position-talk: (a) the 48 of the trays; (b) the 18 of the packs; (c) the 12 of Rosa's pay. Part three: extend your pack table two seats honestly by the step, and say what the sixth and seventh seats hold.",
        hint: "Part one: seats across the top, terms underneath — one seat per place, 6 at seat one. Part two: 'the term at position four is 48' and 'the position of the term 48 is four' — both directions, both families. Part three: the step is +6: 30 + 6 = 36 at six, 36 + 6 = 42 at seven.",
        solution: [
          "The seated pack strip: positions 1, 2, 3, 4, 5 across the top; terms 6, 12, 18, 24, 30 underneath — every bottle count over its own seat, the first term 6 anchored at position one.",
          "The six sentences, both ways: (a) trays — 'the term at position four is 48 buns' and 'the position of the term 48 is four' (12 × 4 = 48). (b) packs — 'the term at position three is 18 bottles' and 'the position of the term 18 is three' (6 × 3 = 18). (c) Rosa's pay — 'the term at position four is 12 coins' and 'the position of the term 12 is four' (3 × 4 = 12). Seat-talk is one discipline said from both ends; both ends answer real questions.",
          "The extended table: seat six — 30 + 6 = 36 bottles; seat seven — 36 + 6 = 42 bottles. The table grew by the same step it displays, which is the checking built in: a table that cannot be extended by its own step was never a table of a rule.",
        ],
      },
    },
  ],

};
