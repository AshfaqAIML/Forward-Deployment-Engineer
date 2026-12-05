// Course 2 (fm) — Module 1 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the alphabet, the positions, the reading and the rounding, tested from naming to dissecting to catching errors. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the ten digits, and say which one is the placeholder that guards empty positions.", hint: "0 through 9 — and the zero is the guard: in 407 it holds the tens place so the 4 keeps the hundreds." },
      { q: "B2. Is 3,250 odd or even — and what single digit settles it?", hint: "Do not count pairs. The LAST digit settles odd/even: 0 is even, so 3,250 is even." },
      { q: "B3. Which is bigger, 999 or 1,001 — and what rule decided it before any digit was compared?", hint: "Digit count first: four positions beat three. The 9s look big, but a digit one position left is worth at least ten of them." },
    ],
    intermediate: [
      { q: "I1. Dissect 20,507 into all five positions (empties aloud) and verify the pieces sum back.", hint: "Right to left: 7 ones, 0 tens, 5 hundreds, 0 thousands, 2 ten-thousands. The two zeros are said aloud — they guard the tens and thousands." },
      { q: "I2. The tally says 1,120 and the recount says 1,102. Which is bigger, by how much, and in which positions do they disagree?", hint: "Digit counts tie; scan left to right — thousands tie, hundreds tie, tens decide (2 vs 0). The gap: 1,120 − 1,102. The disagreement lives in the tens and ones." },
      { q: "I3. Round 4,307 three ways — nearest ten, nearest hundred, nearest thousand — naming the deciding digit and direction each time.", hint: "The digit one position RIGHT of the target decides: 5 or more rounds up, 4 or less down. Nearest ten looks at the ones (7 → up); nearest hundred at the tens (0 → down); nearest thousand at the hundreds (3 → down)." },
    ],
    challenging: [
      { q: "C1. A number has the digits 4, 3, 0, 7 used once each. Write the arrangement that makes the LARGEST number and the arrangement that makes the SMALLEST, dissect both, and state the gap between them.", hint: "Largest: biggest digits leftmost (7,430). Smallest: smallest non-zero digit first — but the zero cannot lead (7,043's cousin 0,347 is not a four-digit number; the smallest four-digit arrangement is 3,047). The gap: subtract." },
      { q: "C2. Design a 'send-check' for a stock order as three spoken steps, each justified by an idea from this chapter — the check that would have caught the 3,250-written-as-325 error.", hint: "Three steps, three ideas: the separator (write with the comma from the right), the read-back (speak in families with the pause), and the dissection (positions named, empties aloud). Each step catches the slide differently." },
      { q: "C3. Essay: place value as the foundation of the course. Connect the ten-times ladder to the four operations (Chapter 2), to decimals (Chapter 6), and to the machine's binary positions (Course 1 Chapter 3), and end with the sentence: 'ten symbols and one rule.'", hint: "The ladder is why carrying/borrowing moves digits between positions; the decimal point extends the ladder below one; binary is the same rule with two symbols and a ladder of twos. The sentence lands itself: ten symbols, one rule (position), every amount there is." },
    ],
  },

  revision: [
    "A number is an amount written in symbols — the amount travels (to orders, ledgers, counts) without the things themselves moving.",
    "The alphabet is ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9. Ten symbols, one rule (position), every amount there is.",
    "The zero is the placeholder: it holds an empty position so the other digits keep their places (407 vs 47 — the zero guards 360 of value).",
    "Counting numbers are 1, 2, 3...; whole numbers add the 0 — the stock sheet's numbers, because 'none left' is an entry, not a blank.",
    "Odd or even: the LAST digit settles it (0, 2, 4, 6, 8 even; 1, 3, 5, 7, 9 odd) — a quick test, never a count.",
    "Place value: the position decides the size — ones, tens, hundreds, thousands, each worth ten of the position to its right (the ten-times ladder: 1 → 10 → 100 → 1,000).",
    "Dissection: take a number apart into ALL positions (empties said aloud) and verify the pieces sum back — 4,307 = 4,000 + 300 + 0 + 7. A dissected number cannot be misread.",
    "Reading aloud in families: the thousands family first, then the rest, with the pause at the comma — 'four thousand — three hundred seven.' The ear is the check the eye cannot be.",
    "The separator: comma every three digits FROM THE RIGHT — 3,250; 20,507; 1,250,000. The comma marks the family boundary; count from the right, never the left.",
    "Comparing: digit count first (more positions wins — 1,001 beats 999); equal counts: scan left to right and let the first disagreement decide. Name the deciding position; compute the gap.",
    "Rounding: nearest ten/hundred/thousand — the digit one position right of the target decides; 5 or more up, 4 or less down; halfway goes up by agreement. Say the direction: honesty in approximation.",
    "The number line is the street every number lives on: right means bigger, neighbours differ by one. Chapter 4 extends it below zero; Chapters 5 and 6 build between the houses.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE reads and transcribes numbers for a living — inventory counts, contract figures, dashboard totals — and the transposition error (3,250 as 3,205 or 325) is the classic silent failure of data entry. The read-back ritual and the position scan are the FDE's first data-quality tools: every critical figure is spoken in families and every discrepancy is located by position ('differ by 63, in the tens and ones'), not merely noticed.",
    "Programming: every programming language stores numbers in the base-ten costume you write them in and the machine's base-two underneath (Course 1 Chapter 3 met the binary ladder: 1, 2, 4, 8). Place value is the shared idea — a digit, a base, a position — and the programmer who owns the idea reads hex addresses, byte counts and file sizes as positions, not noise. Chapter 7's powers of two grow directly from this ladder.",
    "Data work: datasets live or die by digit integrity — a customer ID mistyped by one position joins the wrong record, and a price column with the separator stripped (3250 for 3,250) misleads every total downstream. The dissection habit is the analyst's first integrity check, and the comparison scan is how two 'different' reports get debugged: find the deciding position, compute the gap, name the error's home.",
    "AI: the models count in enormous numbers — parameters in the billions — and their reports are read by humans who must not be fooled by magnitude. Rounding to the nearest thousand/million, with the direction stated, is how an honest report communicates scale ('about 175 billion parameters, rounded down'); the family-reading skill ('one hundred seventy-five billion') is the same two-family pause learned on 4,307.",
    "Your next step in this course: Chapter 2 puts the positions to work — the four operations, done column by column, with carrying and borrowing as digits travelling the ten-times ladder. Every skill in this chapter (dissection, the table layout, the read-back) is the layout the arithmetic will run on.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The ten digits: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 — the whole alphabet of amounts, learnable in one sitting.",
        "The placeholder is the ZERO: in 407 it holds the tens position empty so the 4 keeps the hundreds. Delete it and 407 collapses to 47 — the value the zero was guarding was 360, and the guard's whole job is to keep the other digits standing where they belong.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "3,250 is EVEN, and the single digit that settles it is the last one: 0.",
        "The rule: a number is even exactly when its last digit is 0, 2, 4, 6 or 8 — the last position is the only one the test needs. As a sharing check: 3,250 splits into two equal whole groups of 1,625 — the rule and the picture agree.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "1,001 is bigger, and the rule that decided it before any digit was compared is the DIGIT COUNT: 1,001 has four positions, 999 has three.",
        "Why the count is enough: each position is worth ten of the position to its right, so the smallest four-digit number (1,000) is still bigger than the largest three-digit number (999) — by exactly 1. The 9s look formidable, but position beats symbol every time; that is the whole point of place value.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "20,507 dissected, right to left, empties aloud: 7 ones (7) + 0 tens (0) + 5 hundreds (500) + 0 thousands (0) + 2 ten-thousands (20,000).",
        "The pieces sum back: 20,000 + 0 + 500 + 0 + 7 = 20,507. The round trip holds, and the two spoken zeros (tens and thousands) are the guard on duty — 20,507 read aloud in families: 'twenty thousand — five hundred seven,' the pause exactly where the comma stands.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The comparison, by the scan: digit counts tie (4 and 4); thousands tie (1 = 1); hundreds tie (1 = 1); the TENS decide — 2 against 0 — so the morning tally, 1,120, is bigger.",
        "The gap: 1,120 − 1,102 = 18 bags. The disagreement lives in the tens and ones positions (20 vs 02) — exactly where the 18 sits. In plain words for the recount note: 'the tallies differ by eighteen, in the last two positions — recount those two sacks before blaming the tally.'",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Nearest TEN: the deciding digit is the ones digit, 7 — 5 or more rounds up → 4,310. ('Four thousand three hundred ten, rounded up, because 7 is past halfway.')",
        "Nearest HUNDRED: the deciding digit is the tens digit, 0 — 4 or less rounds down → 4,300. Nearest THOUSAND: the deciding digit is the hundreds digit, 3 — down → 4,000.",
        "Three targets, three deciding digits, directions read from the positions: 4,310 / 4,300 / 4,000. The rule never consults the mood; that is what makes the approximation honest.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The LARGEST arrangement puts the biggest digits leftmost: 7,430 — dissected, 7 thousands + 4 hundreds + 3 tens + 0 ones; check 7,000 + 400 + 30 + 0 = 7,430.",
        "The SMALLEST four-digit arrangement: the smallest non-zero digit leads (a leading zero is not allowed — 0,347 is just 347, a three-digit number), then the rest ascending: 3,047 — 3 thousands + 0 hundreds + 4 tens + 7 ones; check 3,000 + 0 + 40 + 7 = 3,047. (The zero guards the hundreds.)",
        "The gap: 7,430 − 3,047 = 4,383. The same four digits, rearranged, span four thousand three hundred eighty-three of value — the strongest single demonstration in the chapter that the position, not the digit, carries the size.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Step one — WRITE WITH THE SEPARATOR, counted from the right: 'three-two-five-zero becomes 3,250.' The comma pins the family boundary so the eye cannot regroup; the rule it leans on is the separator rule (count from the right, every three digits).",
        "Step two — READ BACK IN FAMILIES, with the pause: 'three thousand — two hundred fifty.' The ear cannot hear '325' as 'three thousand': the families make the slide impossible to speak. The rule it leans on is place-value reading (thousands family first, then the rest).",
        "Step three — DISSECT BEFORE SEND, empties aloud: 'three thousands, two hundreds, five tens, zero ones — pieces sum to 3,250.' The dissection pins every digit to a named position, and the sum-back is arithmetic verification, not vibes. Each step catches the slide differently: the comma blocks it visually, the read-back blocks it audibly, the dissection blocks it arithmetically — three locks on one door.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The foundation: our system writes every amount with ten symbols and one rule — the position of a digit multiplies it. The ten-times ladder (1 → 10 → 100 → 1,000) is the rule drawn as steps, and every later chapter is the ladder with work stacked on it.",
        "To the four operations (Chapter 2): column arithmetic IS the ladder in motion — carrying moves ten ones up one rung to become one ten; borrowing moves one ten down to become ten ones. The dissection table of this chapter is literally the layout the columns stand in; the operations are dissection with additions attached.",
        "To decimals (Chapter 6): the decimal point does not change the ladder — it extends it below one, adding tenths (a step of one-tenth) and hundredths. 12.40 is the same family-reading skill with a point as the new boundary: 'twelve — forty.' And to the machine (Course 1 Chapter 3): binary is the identical idea with two symbols — positions worth 1, 2, 4, 8 — which is why the machine and the human agree about amounts at all: same rule, different base.",
        "The sentence, and the course's floor: ten symbols and one rule. Every amount there is, written by anyone, read by anyone — the foundation the whole mathematics school stands on.",
      ],
    },
  ],

};
