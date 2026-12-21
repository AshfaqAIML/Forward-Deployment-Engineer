// Course 4 (lg) — Module 2 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (the value that is not a number).

module.exports = {

  meta: {
    course: "Logic, Sets and Proof",
    courseId: "Course 4 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Logical Operations",
    chapter: "Understanding Boolean Values",
    coverTitle: "Understanding Boolean Values",
    coverMeta: [
      "Module 2 — Logical Operations · Chapter 6 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: five chapters of operations — now the output gets its name",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 4 · Logic, Sets and Proof — Module 2, Chapter 6: Understanding Boolean Values · FDE Academy",
    intro: {
      para: "Five chapters computed TRUE and FALSE without ever stopping to study the thing being computed. This chapter stops. A BOOLEAN is a VALUE in its own right — like a number, but with exactly two members: TRUE and FALSE. It can be stored in a variable, copied, compared, passed around a system, produced by a comparison (x > 5), held in a flag (isOpen), carried on a wire as a voltage. The compound's mysterious one-line output becomes a piece of DATA, and the module's arithmetic becomes a machine's state.",
      para2: "The chapter opens the value's three homes. In the ALGEBRA: Boole's 1854 gift — true and false as quantities you compute with — finally visited at full depth, the reason the module exists. In the MACHINE: Shannon's 1937 switches — TRUE a voltage, FALSE no voltage — and the flags, states and feature toggles every system runs on. And in the LANGUAGE: the comparisons — greater than, equal to, longer than five — that PRODUCE Booleans from numbers, the bridge between Course 2's arithmetic and Course 4's logic, walked at last.",
      para3: "Three lessons carry the chapter. Lesson 1 meets the value: the Boolean defined, Boole's story told, comparisons as Boolean producers, and statements become values (Module 1's p, computable at last). Lesson 2 finds the value at work: flags and states, feature toggles, Shannon's silicon, and Module 1's week atlas rendered as Booleans — machine-readable. Lesson 3 is the diploma: the belt of five, the audit-run (three questions per operation), the module's word — OPERATED — and the bridge to Module 3, where every case is computed at once: the truth tables, and the laws (the mirror, named).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The chapter's load-bearing words — Boolean, flag, comparison, state, feature toggle — are the working vocabulary of every system the learner will ever read, and the module's diploma vocabulary is gathered here too.",
    workedIntro: "The worked examples run the value's new life: a comparison computed into a variable and around a small system; a flag flipped and traced through a working day; and the atlas as Booleans — Module 1's week, rendered machine-readable, the module's capstone and the diploma's exhibit A.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a BOOLEAN is: a value with exactly two members, TRUE and FALSE — like a number, but two.",
    "Tell Boole's story: 1854, The Laws of Thought — true and false become quantities you compute with; logic joins algebra.",
    "Read COMPARISONS as Boolean producers: 'the queue is longer than five' is 7 > 5, which computes TRUE.",
    "Turn statements into values: Module 1's p becomes a variable holding TRUE — the sentence, computable.",
    "Read FLAGS and STATE: isOpen, sold_out, banned — Booleans stored, named, and driving behaviour.",
    "Explain FEATURE TOGGLES: the guard rules that ship with the product, flipped without a re-release.",
    "Tell Shannon's story: 1937, logic on switches — TRUE a voltage, FALSE no voltage; every chip since.",
    "Render the week atlas as Booleans: Module 1's 5x5 table as machine-readable values.",
    "Say the Boolean type's names in code: bool (Python), boolean (TypeScript), Boolean (Java) — one value family.",
    "Run the belt's AUDIT: for each of the five operations — what does it demand? when does it fire? what is its width?",
    "Take the module diploma: SORTED, NAMED, VALUED, JOINED, NEGATED, now OPERATED — and cross the bridge to Module 3's truth tables.",
  ],

  familiar: {
    paras: [
      "Sunday, quiet, and Dee shows Ben the last room of the console: not a tool this time but a LOOKING GLASS. 'Every rule you have run this module,' she says, 'ended in one of two things — and you have been printing it on the dashboard all week without meeting it.' She types a line into the console's scratchpad: is_open = (crate AND till) — and then another: queue_long = (count > 5) — and the screen shows what sits in each: TRUE. 'That is a BOOLEAN,' Dee says. 'A value. Not a number, not a word — the third kind of thing, with exactly two members. Boole had the idea in 1854; Shannon put it in silicon in 1937; your dashboard has been speaking it since Module 1.'",
      "Ben tries it himself, and the value's oddness lands. He sets is_open = TRUE, then asks the console to add one — and it refuses: TRUE + 1 is not 3 or TRUE-ish; it is a TYPE error, the machine's way of saying 'that arithmetic does not live here'. But he can copy it (flag = is_open), compare it (flag == TRUE — which computes... TRUE: a Boolean about a Boolean), and feed it to every guard he owns: 'if is_open AND queue_long, call the runner' — the flags ARE the conditions now, no sentences needed. 'The statements became values,' Ben says slowly. 'Module 1's p is a variable.' Dee nods: 'The sentence was the seed; the value is the crop. Now the whole machine can carry it.'",
      "And the machine carries it everywhere. The stock screen's in_stock: a Boolean. The customer's banned: a Boolean. Dee's own feature toggles — new_design_on, checkout_v2 — Booleans, shipped inside the product and flipped from a settings screen without a re-release. Even the week's atlas from Module 1, Amara's five-by-five of statements and days, is a grid of Booleans now — machine-readable, ready for Module 3's tables. The module taught five operations on this value; the chapter finally introduces the value itself — and hands over the diploma: the belt of five, audited, owned, OPERATED.",
    ],
    transition: "We begin where the value begins: with the thing that is not a number.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The value that is not a number: TRUE and FALSE as data",
      paras: [
        "This lesson meets the module's output at last. The BOOLEAN is defined (a value with exactly two members), Boole's story is told (1854 — logic becomes algebra), the comparisons arrive as Boolean PRODUCERS (numbers in, truth out), and Module 1's statements become values: p is a variable now, computable.",
      ],
      concepts: [
        {
          term: "The Boolean — a value with two members",
          what: "A BOOLEAN is a value of its own kind: not a number (no 3, no -7, no 2.5), not a word (no 'hello') — a value with exactly TWO members, TRUE and FALSE. It can be stored in a variable (is_open = TRUE), copied (flag = is_open), compared (flag == TRUE), passed to a function, returned from one, held in a list, printed on a dashboard. The two members are values, not spells: they do not mean 'yes, roughly' or 'probably not' — they are the two nouns of the algebra's entire universe, and every operation of the module (AND, OR, NOT, XOR, the compounds) is a machine that takes Booleans in and gives Booleans out.",
          why: "Because naming the value completes the module's arithmetic: five chapters computed TRUE and FALSE as if they were marks on paper; the Boolean makes them DATA — things a system can store, move and act on. The beginner who sees TRUE as a value (not a verdict) stops being surprised by flags in config files ('is_beta: true'), by functions that return booleans ('isValid(user)'), by columns in databases ('banned boolean default false') — the entire plumbing of every working system, readable at last.",
          where: "Every variable, column, setting and return value that says true or false; every dashboard; every guard the module taught.",
          connects: "Boole (the value's inventor, next concept); the comparisons (the value's producers, two concepts on); Module 1's propositions (p — now a variable).",
          how: "Hold the value three ways, on the console: STORE — is_open = TRUE (a variable, holding one of two values). COPY — flag = is_open (the value travels; both names now hold TRUE). COMPARE — flag == TRUE → TRUE (a comparison of Booleans, producing a Boolean: the value family, feeding itself). Three operations, no numbers anywhere — the third kind of thing, working.",
        },
        {
          term: "Boole's algebra — the 1854 gift, visited",
          what: "The story the course has promised since Module 1, told in full. George Boole, a self-taught English mathematician, published The Laws of Thought in 1854 with one radical move: TRUE and FALSE are QUANTITIES — values you compute with, exactly as numbers are — and reasoning is their arithmetic. The operations Boole defined (and, or, not — the module's belt) turned logic from a philosopher's argument-craft into an ALGEBRA: statements could be added, multiplied and flipped by fixed rules, checked like sums. The move was so early that no machine could run it for ninety years — but when one could, the algebra was waiting, exactly as written.",
          why: "Because the Boolean is not a computer's convenience — it is an idea a mathematician had about THOUGHT itself, a century before hardware existed, and the module the learner just completed is Boole's algebra, walked by hand. The story sets the value's dignity: every flag in every system is a sentence of Boole's, and the learner who knows the provenance reads the machine as the idea's heir, not as a pile of tricks. The course's lineage — Aristotle's shape, Boole's values, Shannon's switches — now has all three visited.",
          where: "Every textbook that writes ∧ ∨ ¬; every language that writes && || !; the module just completed.",
          connects: "Module 1's history stop (Boole, met briefly — now visited); Shannon (the heir, Lesson 2); the belt (Boole's operations, one by one).",
          how: "Say the lineage at the whiteboard, three names and three gifts: ARISTOTLE (~350 BCE) — reasoning's SHAPE (premises → conclusion). BOOLE (1854) — reasoning's VALUES (true and false as quantities: the algebra). SHANNON (1937) — reasoning's BODY (the switches). Then point at the console's TRUE: 'that mark is Boole's idea, running — 172 years old, four chapters old, and brand new to you.'",
        },
        {
          term: "Comparisons — the Boolean producers",
          what: "Where Booleans come FROM, besides statements: COMPARISONS. Numbers (or strings, or sizes) go in; a Boolean comes out: 7 > 5 → TRUE. 3 > 5 → FALSE. count == 0 → TRUE or FALSE, as the world made it. queue_length > 5 — the canon statement 'the queue is longer than five', IS a comparison, and every time the module walked its value, this machine ran. The comparison operators, collected: greater than (>), less than (<), equal to (==), not equal to (!=), and the rest (>=, <=). Each is a tiny machine: two values in, one Boolean out — the bridge between Course 2's arithmetic and Course 4's logic, and the busiest bridge in every working system.",
          why: "Because almost every Boolean in the wild was born in a comparison: the thermostat's heat_on = temperature < 18; the checkout's can_pay = balance >= total; the dashboard's SLA_MET = latency < 200. The beginner who reads comparisons as Boolean PRODUCERS (not as 'conditions', vaguely) sees the whole pipeline: the world's numbers, compared into Booleans, joined by the belt's operations, stored in flags, driving actions. Course 2 taught the numbers; this is where they enter logic — and the canon's own statements were comparisons all along.",
          where: "Every if-statement ever written; every filter, every alert threshold, every SLA and check.",
          connects: "Course 2's arithmetic (the numbers compared); the canon (queue > 5 — a comparison, revealed); the compounds (comparisons inside: (count > 5) AND (hour < 11)).",
          how: "Produce five Booleans from the morning's numbers: 7 > 5 → TRUE (the queue: longer than five). 6 == 6 → TRUE (crates counted: six, as expected). 3 >= 7 → FALSE (helpers present: three, not seven). 'bun' != 'roll' → TRUE (different strings). 0 < 1 → TRUE (banned customers: none... a count compared — and a comparison feeding a NOT, the belt meeting the bridge). Five machines, five Booleans, the morning reduced to values.",
        },
        {
          term: "Statements become values — p is a variable now",
          what: "The module's closing promotion, in slow motion: Module 1's statements — 'the morning crate has arrived', named p, valued TRUE by a check — become VARIABLES holding Booleans: crate = TRUE; till = TRUE; tuesday = FALSE; awning = TRUE; queue_long = TRUE. The sentence was the seed (a human's checkable claim); the variable is the crop (a machine's stored value). From here, the whole module runs on the variables: (crate AND till) OR (preorder AND paid) — no English anywhere, just Boolean variables and the belt's operations — and any rule the market speaks can be transcribed into the machine's own shorthand in seconds.",
          why: "Because this is the moment the course's two worlds — the market's sentences and the machine's state — become one system: the statement-test (Module 1) decides what deserves a variable; the check (the world) sets its value; the belt (this module) computes with it; the flag (Lesson 2) carries it into behaviour. The learner who can move a sentence from speech to variable to compound to action — in both directions, fluently — owns the FDE's core literacy: translating between what the customer says and what the machine holds.",
          where: "Every variable in every program that holds a state; every config flag; every database column of type boolean.",
          connects: "Module 1's propositions (p — promoted); the canon (the five variables, standing); the diploma (the transcription skill, audited).",
          how: "Transcribe the whole canon into the machine's shorthand, one line each: crate = TRUE (the doorstep). till = TRUE (the counter). tuesday = FALSE (the calendar: Sunday). awning = TRUE (the street). queue_long = TRUE (the count: seven). Then run one rule on nothing but variables: (crate AND till) AND (NOT banned) → T AND T AND T → TRUE: open for orders — the market's Monday morning, running as pure data.",
        },
      ],
      figure: {
        file: "lg_m2_ch6_fig1_value.png",
        caption: "Figure 2.16 — The value that is not a number: the Boolean defined (a value with exactly two members — TRUE and FALSE — storable, copyable, comparable, passable); Boole's 1854 gift visited (true and false as quantities you compute with — the lineage completed: Aristotle's shape, Boole's values, Shannon's body); the comparisons as Boolean producers (7 > 5 → TRUE — numbers in, truth out, the bridge from Course 2's arithmetic); and the statements promoted to variables (crate = TRUE, till = TRUE — the sentence was the seed, the variable is the crop, and the whole canon runs as data).",
        reading: [
          "Reading the picture: the left panel is the value — two large tokens, TRUE and FALSE, with the operations a value supports listed beside them (store, copy, compare, pass) and the type error shown (TRUE + 1 — refused: that arithmetic does not live here).",
          "Read the centre panel as the lineage: three name-cards on a line — ARISTOTLE (~350 BCE: reasoning's shape), BOOLE (1854: reasoning's values — The Laws of Thought), SHANNON (1937: reasoning's body) — the line ending at the console's TRUE: Boole's idea, running.",
          "Use the right panel as the producers and the promotion: five comparison machines (7 > 5, 3 >= 7, count == 0...) each emitting a Boolean; and beneath, the canon transcribed — five variables, one rule computed on pure data — the market's morning, machine-readable.",
        ],
      },
      exercise: {
        title: "Exercise — The value, the producers, the promotion",
        task: "Part one: hold a Boolean three ways (store, copy, compare) with values from your own day. Part two: produce five Booleans from five comparisons of your morning's numbers. Part three: transcribe two statements from your own week into variables, then run a one-line rule of your own on them.",
        hint: "Part one: kettle_on = TRUE; flag = kettle_on; flag == TRUE → TRUE. Part two: e.g., 7 > 5, 3 == 3, 2 >= 5, 'bus' != 'train', unread > 0. Part three: e.g., inbox_empty = FALSE, friday = FALSE → inbox_empty OR friday → ... check the values: F OR F = FALSE.",
        solution: [
          "The value, held three ways: STORE — kettle_on = TRUE (the light was green this morning: one of two values, held). COPY — flag = kettle_on (the value travels; two names, one TRUE). COMPARE — flag == TRUE → TRUE (a comparison of Booleans, producing a Boolean — the family feeding itself, and nothing numeric anywhere in it).",
          "The producers (my morning's numbers): 7 > 5 → TRUE (the queue at the bus stop). 3 == 3 → TRUE (three emails read, three expected). 2 >= 5 → FALSE (two biscuits, five wanted). 'tea' != 'coffee' → TRUE (different drinks). unread > 0 → TRUE (nine still unread). Five machines, five Booleans — the morning reduced to values the belt can compute with.",
          "The promotion: inbox_empty = FALSE (nine unread — counted), friday = FALSE (the calendar: Sunday). The rule: inbox_empty OR friday → 'rest allowed' → F OR F = FALSE: no rest yet — computed on pure variables, no English anywhere, the rule spoken first and transcribed second. The sentence was the seed; the variable is the crop.",
        ],
      },
    },
  ],

};
