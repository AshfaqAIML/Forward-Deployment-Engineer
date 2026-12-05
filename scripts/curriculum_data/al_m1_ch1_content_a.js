// Course 3 (al) — Module 1 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (the box; the letter; algebra defined).
// Arithmetic in scripts/al_m1_math_check.py (evaluations, box problems).

module.exports = {

  meta: {
    course: "Algebra: From Expressions to Quadratics",
    courseId: "Course 3 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Introduction to Algebra",
    chapter: "What Is Algebra?",
    coverTitle: "What Is Algebra?",
    coverMeta: [
      "Module 1 — Introduction to Algebra · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Course 2's number universe — now the numbers get LETTERS",
      "Date: 4 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 3 · Algebra: From Expressions to Quadratics — Module 1, Chapter 1: What Is Algebra? · FDE Academy",
    intro: {
      para: "Course 2 built the numbers; this course gives them LETTERS. Algebra is arithmetic grown general: the same verbs (join, take away, repeat, share), the same columns and cares — but written so the recipe works for ANY crates, ANY queue, ANY day. This chapter opens the door gently: the unknown as a BOX on the slate ('24 × □ = 96 — what is in the box?'), the box becoming a LETTER (c, for crates), and the definition, said plainly: algebra is arithmetic where some numbers wear letters — so a rule written once can work a thousand times.",
      para2: "The stall supplies the need, as it always has. Ben — who completed Foundation Mathematics and now runs the stock counts — faces Tuesday's ledger: the same sum every week, only the crates changing. Amara's answer is the course's founding act: stop writing lists, start writing RULES. The chapter builds that idea from the box to the letter to the finished expression, and shows the power it buys: the question arithmetic cannot even ask ('how many crates for 96 rolls?') becomes writable, and — by Module 3 — solvable.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the box and the letter: unknowns made visible, the alphabet of algebra, and the word's own history (al-jabr — the balancing, from ninth-century Baghdad). Lesson 2 makes patterns general: the Tuesday list collapsing into one rule, expressions as recipes, and the planner's job defined. Lesson 3 sets the boundaries honestly — what algebra is NOT (no new arithmetic: the letters obey everything Course 2 taught) and what it gives (the road to equations, and Ben's first signed expression).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary is small on purpose — algebra, unknown, expression, rule, general — because these are the load-bearing words of the whole course, used in these exact ways from here to the quadratics.",
    workedIntro: "The worked examples run the stall's first algebra: the slate's box problem solved by thinking backward; the crate-count written as 24c and evaluated for a real Tuesday; and the Tuesday rule written once, checked twice, and pinned to the wall — the planner's first artifact.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what algebra IS: arithmetic where some numbers wear letters — rules that work for any value.",
    "Read a box-problem ('24 × □ = 96') and state what the box stands for.",
    "Explain why a letter replaces the box: shorter, writable in chains, no chalk needed.",
    "Name the word's origin: al-jabr — 'the balancing' — from al-Khwarizmi's ninth-century Baghdad.",
    "Turn a pattern-list (24 × 1, 24 × 2, 24 × 3...) into one rule (24c).",
    "Read an expression as a RECIPE: input the crates, output the rolls.",
    "Evaluate 24c for c = 1, 2, 3, 5 — the recipe run on real days.",
    "State what algebra is NOT: no new arithmetic — the letters obey every Course 2 rule.",
    "Say the three jobs algebra adds: holding unknowns, stating general rules, carrying recipes forward.",
    "Write the stall's first rule (rolls = 24 × crates, written 24c) and sign it.",
    "Place this course on the road: expressions (here) → equations (M3) → quadratics (M8).",
  ],

  familiar: {
    paras: [
      "Monday, first week of the new season — and Ben's promotion. Amara pins a new slate beside the till: PLANNER, it says, and under it Ben's name. The job: stop writing the same sums every week and start writing RULES. Ben's first assignment is already on the slate, in Amara's chalk: '24 × □ = 96. What is in the box?' Ben stares — Course 2 taught him boxes of a sort (the honest blanks that mean 'unknown'), but this box sits INSIDE a sum, wearing a multiplication. 'Think backward,' Amara says. 'What times 24 lands on 96?' Four, of course — four crates, ninety-six rolls. 'Now,' she says, 'erase the box and write a LETTER. Crates start with c.' The slate reads: 24 × c = 96. Ben has just written his first algebra.",
      "The Tuesday ledger makes the need real. Every Tuesday for a season, Ben has written the same list: one crate — 24 rolls; two crates — 48; three crates — 72; four crates — 96. Four lines, the same multiplication, only the crates changing. Amara draws one line through the list and writes above it: rolls = 24 × crates. 'One rule,' she says, 'for every Tuesday there will ever be. And when you write it SHORT — 24c — it fits on a price card.' The list was arithmetic; the rule is algebra: the same twelve multiplications, written once, general forever. Ben looks at the four erased lines and understands the promotion: the planner does not do more sums — the planner does fewer, forever.",
      "And the word itself has a story worth the telling. 'Algebra,' Amara says, chalk tapping the slate, 'comes from al-jabr — Arabic for the balancing, the mending. A ninth-century writer in Baghdad, al-Khwarizmi, wrote the book that gave the craft its name: broken numbers mended by balancing both sides.' The mender's word for a craft Ben is beginning: the box that is broken (what × 24 = 96?) is mended by balance (four — and the sides sit level). Nine centuries later, the stall's slate runs the same mending — and this course will take Ben from the box (today) to the balanced equation (Module 3) to the great curves (Module 8). One word, one road.",
    ],
    transition: "We begin where algebra begins: with the box, and the letter that replaced it.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The box and the letter",
      paras: [
        "This lesson opens the door. The unknown appears as a BOX — a visible placeholder inside a sum ('24 × □ = 96') — and the box becomes a LETTER, shorter and writable in chains. Algebra is then defined in one sentence, and the word's history is told: al-jabr, the balancing, the craft of mending broken numbers.",
      ],
      concepts: [
        {
          term: "The unknown as a box — the question made visible",
          what: "A BOX is the honest blank from Course 2's records, promoted into arithmetic: '24 × □ = 96' asks the question the sum hides — what number, multiplied by 24, lands on 96? The box is a PLACEHOLDER for a number we do not know YET, and the sum around it is the question's clothing. Box-problems are solved by THINKING BACKWARD: 'what times 24 lands on 96?' — four (Course 2's multiplication facts, run in reverse). The box's discipline: it is not decoration; it is the QUESTION wearing a sum — and everything the box touches (the 24, the 96) is known, which is what makes the backward-thinking possible.",
          why: "Because the box is algebra's seed, met before any symbol-shock: the learner who has FILLED a box ('□ + 7 = 12: the box holds five') already does algebra — the letter that replaces the box changes nothing about the thinking, only about the writing. The box also carries the chapter's deepest idea into plain sight: a sum can BE a question, not just an instruction — arithmetic executes ('24 × 4'), algebra asks ('24 × □ = 96') — and the course's whole business (through Module 3) is turning asked sums into answered ones.",
          where: "Missing-number problems (every textbook's □); the lost receipt (3 × □ = 27: how many bags?); the reverse questions of every trade.",
          connects: "Course 2's honest blanks (records) vs the box (inside sums); the letter (next concept); Module 3's equations (the box, fully grown).",
          how: "Solve three box-problems by backward thinking, the box's meaning said each time: '5 + □ = 12' (the box holds 7 — five joined to what lands on twelve?); '24 × □ = 96' (4 — the repeat-count); '□ ÷ 3 = 6' (18 — eighteen shared three ways is six). Each answer CHECKED forward: put the number in the box, run the sum — the sides must land level.",
        },
        {
          term: "The letter replaces the box — algebra's alphabet",
          what: "The box becomes a LETTER: '24 × □ = 96' written as '24 × c = 96' — c for crates (the letter chosen for what it stands for). The letter's advantages over the box: it is SHORTER (chalk-friendly, card-friendly); it can sit in CHAINS without redrawing ('24 × c, then c − 4 crates sold...'); and it can CARRY MEANING (c whispers 'crates'; x is the mathematician's all-purpose letter — this course prefers meaningful initials: c crates, b bags, n boxes). The writing convention arrives now: multiplication by a letter DROPS the × — 24c means 24 × c (no symbol between a number and a letter means multiply; the × is reserved for digit-times-digit, where it cannot be confused with a letter).",
          why: "Because the letter is the chapter's threshold symbol, and its WHY must come before its use: the box is perfect for one question and clumsy for chains; the letter is the box, compacted — same placeholder, same honesty, better writing. The dropped-× convention (24c) is the first of algebra's dialect rules, and it needs its reason said (24×c would misread as 'twenty-four times see'... no: the reason is ambiguity — 24 × c vs 24 × x: the × and the letter crowd; 24c is unambiguous) — stated once, owned forever. The meaningful-initial habit (c crates, b bags) also plants the course's translation craft (Chapter 6) from the first symbol.",
          where: "Every expression this course will write; the price cards and planning slates of the working world; the formula sheets of science.",
          connects: "The box (same placeholder, dressed lighter); the variables of Chapter 3 (the letter's life when the value varies); Module 3's equations (letters in balance).",
          how: "Rewrite three box-problems as letters, conventions applied: '24 × □ = 96' → '24c = 96' (c crates; the × dropped); '□ + 7 = 12' → 'c + 7 = 12'; '□ ÷ 3 = 6' → 'c ÷ 3 = 6'. Then the check-forward on one: c = 4 in 24c = 96 — 'twenty-four fours: ninety-six — the letter did its job.'",
        },
        {
          term: "Algebra, defined — arithmetic where numbers wear letters",
          what: "ALGEBRA, in one sentence: arithmetic where some numbers wear LETTERS — so a rule written once works for any value. The definition's two halves, both needed: the LETTERS (the box-compacters, the placeholders) and the RULE (the recipe that generalizes: 24c is not one sum, it is every crate-count's sum at once). Everything else the course does — simplifying, solving, graphing — is this one idea, developed. And the boundary, stated honestly: algebra is not NEW arithmetic — the letters obey every Course 2 rule (the columns, the order-care, the honest remainders); algebra is the same arithmetic, wearing generality.",
          why: "Because a clean definition is the chapter's take-home: the learner who can SAY 'arithmetic where numbers wear letters, so one rule works for any value' owns the door, and every later chapter opens a room inside it. The not-new-arithmetic boundary also prevents the beginner's dread ('algebra is a different maths!') — it is the SAME maths, extended: Course 2's 24 × 4 is inside 24c, alive whenever c = 4. The definition is also the course's contract: nothing will be asked that the numbers themselves cannot do.",
          where: "Every rule, formula and expression of the working world; the planner's slate; every science formula and every data model.",
          connects: "The box and letter (the definition's materials); Lesson 2's patterns (the definition's proof by use); the whole course (the definition, developed).",
          how: "Say the definition, then prove it small: 'algebra: arithmetic where some numbers wear letters, so one rule works for any value.' Run 24c at three values (c = 2: 48; c = 4: 96; c = 7: 168) — one rule, three sums, any day. Then the boundary: 'did anything new happen in the multiplying? No — 24 × 7 is Course 2's column, exactly. The letters changed the WRITING; the arithmetic is the same.'",
        },
        {
          term: "The word's story — al-jabr, the balancing",
          what: "The word ALGEBRA comes from the Arabic AL-JABR — 'the restoring, the balancing, the mending' — the title-concept of the ninth-century Baghdad book by al-Khwarizmi (whose name, Latinised, gives ALGORITHM — two words from one scholar). The book's craft: broken problems (an unknown hurt in a sum) mended by BALANCING — doing the same thing to both sides until the unknown stands alone. The mender's image is the course's own: a question ('24 × □ = 96') is a broken balance; the mend is the number that levels it (4). The history's placement: Baghdad's House of Wisdom, the translation centuries, the word's journey through Latin textbooks to every classroom.",
          why: "Because the word's story gives the course its humane frame: algebra was invented by working people mending working problems — taxes, inheritances, trade — and the balancing idea (do the same to both sides) is the exact tool Module 3 will formalise. The learner who knows 'al-jabr = the balancing' meets Module 3's equation-solves as the word's promise kept, not as a new machine. And the al-Khwarizmi → algorithm thread connects the course to Course 1's world: the same scholar's name names both the mending craft and the step-by-step recipes the machines run.",
          where: "The word itself, everywhere; the balancing idea's career (Module 3); the algorithm's name in every computing course.",
          connects: "The box-problems (the broken balances, mended); Module 3's equation-solving (al-jabr formalised); Course 1's algorithms (the name's second child).",
          how: "Tell the story in three beats, then test its idea: 'al-jabr — the balancing; al-Khwarizmi — Baghdad, ninth century; his name — algorithm.' Then the idea-preview on the slate: '24 × c = 96 is a broken balance — what single mending levels it?' (Divide both sides by 24: c = 4 — the balance level, the mending felt; Module 3 will make the moves official.)",
        },
      ],
      figure: {
        file: "al_m1_ch1_fig1_box.png",
        caption: "Figure 1.1 — The box and the letter: the slate's box-problem ('24 × □ = 96' — solved by thinking backward: 4); the letter replacing the box ('24c = 96' — c for crates, the × dropped by convention); the definition printed ('algebra: arithmetic where some numbers wear letters, so one rule works for any value'); and the word's story (al-jabr — the balancing; al-Khwarizmi — Baghdad, ninth century; his name — algorithm).",
        reading: [
          "Reading the picture: the left panel is the box — a chalk slate with '24 × □ = 96' written large, the box highlighted, the backward-thought arrowed ('what times 24 lands on 96? — four'), and the check-forward ticked ('24 × 4 = 96: level').",
          "Read the centre panel as the transition: the box erased, the letter written in its place ('24c = 96, c for crates'), the dropped-× convention noted beneath ('a number beside a letter means multiply'), and the definition printed on a card: 'algebra: arithmetic where some numbers wear letters, so one rule works for any value.'",
          "Use the right panel as the story: three word-cards — AL-JABR ('the balancing, the mending'), AL-KHWARIZMI ('Baghdad, ninth century, the House of Wisdom'), ALGORITHM ('his name, Latinised — the recipe-word of computing') — and the broken-balance drawn (two pans, one carrying '24 × c', the other '96', level after the mend). The word's story, told once.",
        ],
      },
      exercise: {
        title: "Exercise — Boxes, letters, the definition",
        task: "Part one: solve three box-problems by backward thinking, each checked forward: '5 + □ = 12'; '24 × □ = 96'; '□ ÷ 3 = 6'. Part two: rewrite each as a letter-problem with the conventions (meaningful initial, dropped ×). Part three: state the definition of algebra and run one rule at three values to show 'one rule, any value'.",
        hint: "Part one: 7 (five joined to seven lands on twelve); 4 (twenty-four fours); 18 (eighteen shared three ways is six) — each checked forward. Part two: c + 7 = 12 (c for the count... the honest note: the letter initial should match what it stands for — the crate-count's c, the bag's b; here any letter works, chosen and noted); 24c = 96; c ÷ 3 = 6. Part three: the definition, then 24c at c = 2, 4, 7 — 48, 96, 168: one rule, three days.",
        solution: [
          "The boxes, solved and checked: 5 + □ = 12 → the box holds 7 (check: 5 + 7 = 12, level). 24 × □ = 96 → the box holds 4 (check: 24 × 4 = 96, level). □ ÷ 3 = 6 → the box holds 18 (check: 18 ÷ 3 = 6, level). Each solved by thinking backward, each confirmed forward — the mending, felt.",
          "The letters: c + 7 = 12 (the letter chosen and noted: 'c = the hidden count'); 24c = 96 (the × dropped — a number beside a letter means multiply; c for crates); c ÷ 3 = 6. Same questions, lighter clothing — the thinking untouched, the writing compact.",
          "The definition and its proof: 'algebra is arithmetic where some numbers wear letters, so one rule works for any value.' The proof by use: the rule 24c, run at c = 2 (48 rolls), c = 4 (96), c = 7 (168) — one written rule, three days' sums, any Tuesday there will ever be. And the boundary: the multiplying itself (24 × 7 = 168) is Course 2's column exactly — the letters changed the writing, not the arithmetic.",
        ],
      },
    },
  ],

};
