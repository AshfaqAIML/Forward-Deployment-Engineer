// Course 2 (fm) — Module 1 Chapter 1 content, part A: meta, objectives,
// familiar example, Lesson 1 (what a number is; the digits and place value;
// reading and writing large numbers).
// Arithmetic in scripts/fm_m1_math_check.py (place values, digit sums).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "What Numbers Are and How We Write Them",
    coverTitle: "What Numbers Are and How We Write Them",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Course 1's tables and the market stall's stories — now the numbers themselves",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 1: What numbers are and how we write them · FDE Academy",
    intro: {
      para: "Course 1 taught the machine; Course 2 teaches the numbers. This chapter is the foundation of the whole mathematics school: what a number actually is, why ten symbols are enough to write any amount, and how the position of a digit decides its size. Every later chapter — the four operations, fractions, decimals, percentages, ratios, negatives, powers — stands on this one idea: place value. The learner who reads 4,307 correctly, compares it with 437 confidently, and takes it apart into thousands, hundreds, tens and ones will never make the missing-digit mistake that costs real money.",
      para2: "The chapter's setting is the one the live lessons already use: Amara's market stall. Amara counts stock (47 jars of honey, 112 spice bags, 3,250 cable ties for the awning), reads her supplier's prices (an invoice that says 4,307 not 437), and learns the difference a digit's position makes — the new assistant who wrote 3,250 as 325 almost ordered three thousand missing cable ties. One missing digit changed the order by thousands; this chapter makes that mistake impossible.",
      para3: "Three lessons carry the chapter. Lesson 1 names what numbers are and how the ten digits work. Lesson 2 teaches place value properly: the positions, their values, and taking a number apart. Lesson 3 builds the reading and comparing skills: saying large numbers aloud, writing them with separators, and comparing two close numbers safely.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of numbers — digit, place value, number line — is the language every later chapter speaks; learn these words now and the rest of the course reads easier.",
    workedIntro: "The worked examples take real numbers apart until the skill is boring: a stock count read by positions, an invoice rescued from a missing digit, and two close counts compared without guessing.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a number is — an amount written in symbols — and name the ten digits we write amounts with.",
    "Explain place value: why the position of a digit (ones, tens, hundreds, thousands) decides how much it counts.",
    "Take any whole number apart into its positions: 4,307 is 4 thousands, 3 hundreds, 0 tens, 7 ones.",
    "Read and say large numbers aloud in families: thousands first, then the rest.",
    "Write numbers with the separator every three digits from the right, and say why the separator protects the reader.",
    "Compare two close numbers (3,250 and 325; 4,307 and 4,370) position by position, without guessing.",
    "Round a whole number to the nearest ten, hundred or thousand, and say why the rule is honest.",
    "Place numbers on the number line, and use it to see size and distance at a glance.",
  ],

  familiar: {
    paras: [
      "Every Monday, Amara counts the stock in her market stall. She writes numbers like 47 jars of honey, 112 bags of spice, and 3,250 cable ties for the awning frame. Last Monday a new assistant wrote the cable-tie count as 325 — and the supplier's system, reading the order honestly, prepared to send three thousand fewer cable ties than the stall needed before the winter storms. One missing digit, one moved comma, and the order changed by thousands. Amara caught it because she read the number back aloud, position by position, before pressing send.",
      "The town's bank does the same dance every day. An account holds 4,307 pounds; a clerk typing 437 creates a different account, a different person, a different world. The digits are the same alphabet — three symbols in both numbers — but the positions tell the amounts apart. This is the whole secret of how we write numbers: ten symbols, and a place for everything. A person who reads 4,307 correctly, compares it with 437 confidently, and rounds it to about 4,000 sensibly will never make the clerk's mistake.",
      "And one gentler picture for the road ahead: the number line. The stall's street has house numbers along it — 1, 2, 3, walking away from the corner — and every count Amara makes has its place on that street. Two numbers close together are neighbours; a number far to the right is much bigger. When comparing feels hard, the picture of the street settles it. Later chapters will extend the street below zero (Module 1 Chapter 4) and put fractions between the houses — but the street itself is learned here.",
    ],
    transition: "We begin at the very beginning: what a number is, and what it is made of.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — What a number is, and the ten symbols that write them",
      paras: [
        "This lesson names the thing itself. A number is an amount written in symbols — and our everyday system writes any amount, however large, with just ten symbols called digits. You meet the counting numbers, the whole numbers, the odd and even split, and the number line: the street every number lives on. Nothing here is hard; everything here is load-bearing.",
      ],
      concepts: [
        {
          term: "What a number is — an amount, written",
          what: "A number is an amount written in symbols. Seven rolls on the tray and the symbol 7 are the same amount in two costumes — the rolls you can touch, the symbol you can write, read, send and store. When Amara writes 47 on the stock sheet, the paper carries the amount of jars without carrying the jars. That is the whole point: numbers let amounts travel — to the supplier's order form, to the bank's ledger, to next Monday's stock count — without the things themselves moving.",
          why: "Because separating the amount from the things is the first act of every technical job: the engineer who cannot write the amount must carry the jars. And because the beginner's quiet fear ('I am not a math person') starts exactly here — the symbols look like a foreign alphabet, and the fear dissolves the moment the alphabet is counted: ten symbols, all of them, learnable in one sitting. The number line is added because the symbols alone hide the size; the street shows it.",
          how: "Take any count from the day — coins in a pocket, steps to the stall, cups on a shelf — and write it as a symbol beside the thing. Then do the reverse: read a symbol (a price tag, a bus number) and say what amount it names, out loud. Ten minutes of this, today, and the costume switch feels natural: the amount in the head, the symbol on the paper, the same number both ways.",
          where: "Every count the stall makes; every price the supplier quotes; every figure the bank prints.",
          connects: "Course 1's tables (Module 3) stored text in rows; this chapter's numbers are the other great thing tables store — and Chapter 6's money work is amounts written as symbols, all day.",
        },
        {
          term: "The ten digits — the whole alphabet of amounts",
          what: "Our everyday number system uses exactly ten writing symbols, called digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. With only these ten, we can write any amount there is — seven rolls or seven billion rolls — because of the trick the next lesson names: position. A digit is one symbol; a number is one or more digits standing for an amount (7 is a one-digit number; 47 is two digits naming forty-seven). The zero, often sneered at, is the hero: it holds a place empty so the other digits keep their positions — 407 and 47 are different numbers because the 0 guards the tens position.",
          why: "Because the beginner's number-fear is mostly alphabet-fear, and the alphabet is tiny: ten symbols, six of them already known from fingers and dice. Counting the alphabet aloud (0 through 9) once, slowly, replaces 'numbers are endless and alien' with 'symbols: ten; rules: one (position)'. And because the zero deserves its defence early: the assistant's 325-for-3,250 mistake was not a missing 2 — it was every remaining digit sliding one position left because nothing held the places the 2 and 5 vacated. The zero is the placeholder that stops the slide.",
          how: "Write the ten digits in a row, 0 to 9, and say each one. Then write 47 and 407 and 4,307 and notice: same digits reused, different amounts, only the positions changed. Circle the zero in 407 and say its job aloud: 'the tens place is empty, and the 4 stays in the hundreds.' The zero is not nothing — it is the guard of the layout.",
          where: "Every number ever written in the everyday system; prices, counts, phone numbers, years.",
          connects: "Course 1 Chapter 3 met a smaller alphabet (two digits, 0 and 1) inside the machine; this chapter's ten-digit system is the human one the machine translates to and from.",
        },
        {
          term: "Counting numbers, whole numbers — and odd and even",
          what: "The counting numbers (mathematicians say natural numbers) are 1, 2, 3, 4, and so on, upward without end — the numbers you count rolls with. The whole numbers are the counting numbers together with 0: 0, 1, 2, 3, and so on — the numbers a stock sheet uses, because 'zero jars left' is a real entry, not a blank. And every whole number is either even (it shares into two equal whole groups — 8 rolls into 4 and 4) or odd (it cannot — 7 splits into 3 and 4, one short of fair). The even numbers are the ones ending in 0, 2, 4, 6 or 8; the odd ones end in 1, 3, 5, 7 or 9. The last digit settles it.",
          why: "Because the names matter for reading anything mathematical without flinching (a form that says 'enter a whole number' now means what it says), and because odd/even is the first taste of a rule you can test: look at the last digit, done — no counting needed. The habit this builds — 'a quick test answers it' — is the same habit the divisibility and estimation rules of Chapter 7 sharpen. And zero's membership in the whole numbers (but not the counting numbers) is worth one careful minute: it is the number of 'none left', and stock sheets depend on it.",
          how: "Take the stall's counts and sort them: 47 jars (odd — ends in 7), 112 bags (even — ends in 2), 30 crates (even), 25 trays (odd). Then test the sharing claim with something physical: 8 cups split two ways is 4 and 4; 7 cups is 3 and 4 — one left over, odd. The last-digit rule and the sharing picture agree; two views of one fact.",
          where: "Stock sheets (whole numbers, with zero for 'none'); sharing and pairing tasks (odd/even); every later chapter's vocabulary.",
          connects: "Chapter 4 takes the whole numbers below zero (negative numbers); Chapter 7's divisibility tests generalise the last-digit trick (a number ending in 0 or 5 divides by 5, and so on).",
        },
        {
          term: "The number line — the street every number lives on",
          what: "The number line is a straight line with the whole numbers standing on it in order, equal steps apart, starting at 0 and walking right forever: 0, 1, 2, 3, 4, 5... Every number has exactly one house; every house exactly one number. Bigger numbers live further right; smaller numbers further left. Neighbouring houses differ by one step. The line turns 'bigger' from a feeling into a place: 47 is right of 45, left of 50, and the picture of the street is the picture of the comparison.",
          why: "Because comparing is where beginners guess, and the street replaces guessing with seeing. Is 112 more than 98? On the line, 98 lives before 100, and 112 after it — the answer is a location, not a hunch. And because the line is the course's most reused picture: Chapter 4 extends it left of zero (temperatures, debts); Chapter 5 puts fractions between the houses; Chapter 6 does the same with decimals; Chapter 7 uses it for rounding's 'which neighbour is nearer'. Learn the street once, use it for a term.",
          how: "Draw a line, mark 0, and step right with equal jumps, labelling every fifth house: 0, 5, 10, 15, 20. Place the stall's counts on it: 25, 47, 112 (a second stretch of street), 3,250 (far off the page — and that distance IS the size). Then answer comparisons by location only: is 47 left or right of 45? Is 112 left or right of 98? The street answers; the mouth reads the answer aloud.",
          where: "Every comparison in this chapter; the base picture of Chapters 4, 5, 6 and 7.",
          connects: "The thermometer (Chapter 4's negative numbers) is a number line standing up; the ruler, the scale, the axis of every chart Course 1's spreadsheets drew — all the same street.",
        },
      ],
      figure: {
        file: "fm_m1_ch1_fig1_digits.png",
        caption: "Figure 1.1 — The ten digits and the street they live on: the alphabet of amounts (0-9, with the zero holding its place), the number line as the stall's street, and the odd/even houses marked by their last digit.",
        reading: [
          "Reading the picture: the top row is the whole alphabet — ten symbols, no more. Below it, the street: 0 at the corner, the whole numbers stepping right in equal strides, odd and even houses alternating (test: last digit, never counting). The zero is drawn slightly apart on purpose: it is not 'nothing', it is the placeholder that guards positions — remove it from 407 and every digit slides.",
          "Read the street's order as the source of every comparison this chapter makes: further right means bigger, and neighbouring houses are one apart. When two numbers feel close ('is it 3,250 or 325?'), the street shows they are whole neighbourhoods apart — the comma marks the district boundary.",
          "Use the bottom strip later: Chapter 4 extends this exact street below zero, and Chapters 5 and 6 will build houses between the ones you see. The street is not finished — it is the course's most revisited picture.",
        ],
      },
      exercise: {
        title: "Exercise — The alphabet and the street",
        task: "Part one: write the ten digits from memory and say which one guards empty positions. Part two: sort these stall counts into odd and even WITHOUT counting pairs — 47, 112, 3,250, 25 — and say the rule you used. Part three: place 45, 47, 50 and 112 on the street in order, and say which of 47 and 112 lives further right (and what that means in plain words).",
        hint: "The digits are 0 through 9; the zero is the guard. Odd/even: the LAST digit settles it (7 odd, 2 even, 0 even, 5 odd). On the street: right means bigger; 112 is past 100, far right of 47.",
        solution: [
          "The alphabet: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 — ten symbols. The guard is the zero: in 407 it holds the tens position empty so the 4 keeps the hundreds. Delete it and 407 collapses to 47 — the slide the stock sheet fears.",
          "Odd or even, by last digit: 47 ends in 7 — odd. 112 ends in 2 — even. 3,250 ends in 0 — even. 25 ends in 5 — odd. No counting of pairs needed; the rule reads the last digit and answers.",
          "The street, in order: 45, 47, 50 — then 112, far past the 100 marker. 112 lives further right than 47, and in plain words: 112 is the bigger number — about 65 steps beyond 47, which is why confusing the two is never a small error.",
        ],
      },
    },
  ],

};
