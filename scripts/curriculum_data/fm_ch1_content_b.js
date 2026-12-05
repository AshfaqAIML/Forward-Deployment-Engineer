// Course 2 (fm) — Module 1 Chapter 1 content, part B: Lesson 2
// (place value: the positions, their values, taking a number apart)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Place value: the position decides the size",
      paras: [
        "Ten digits write every amount — but only because of the rule this lesson teaches: the position of a digit decides its size. In 347, the 3 does not mean three; it means three hundreds. You meet the four positions of everyday numbers (ones, tens, hundreds, thousands), the ten-times rule that marches up them, and the skill of taking a number apart — the dissection that makes misreading impossible.",
      ],
      concepts: [
        {
          term: "The four positions — ones, tens, hundreds, thousands",
          what: "In our system, a digit's value depends on where it stands. Reading from the right: the first position counts ONES (the digit says how many single items); the second counts TENS (each 1 there is worth ten ones); the third counts HUNDREDS (each worth ten tens); the fourth counts THOUSANDS (each worth ten hundreds). So 3,250 reads: 3 thousands, 2 hundreds, 5 tens, 0 ones — three thousand two hundred fifty. The same digit 5 means five in the ones position (5), fifty in the tens (50), five hundred in the hundreds (500), five thousand in the thousands (5,000). The digit is fixed; the position does the multiplying.",
          why: "Because place value is the difference between the assistant's near-disaster and Amara's calm read-back. '3,250' and '325' share digits; the positions disagree — and the order disagreed by 2,925 cable ties. A learner who takes numbers apart position by position cannot slide digits: the dissection pins each digit to its place, the way a printed form pins each fact to its box. And because every operation in the next chapter is done position by position, this lesson is literally the layout the arithmetic will stand on.",
          how: "Take a real number apart with a four-column table: columns headed thousands / hundreds / tens / ones. For 3,250: write 3 under thousands, 2 under hundreds, 5 under tens, 0 under ones — then read the table aloud right to left: 'zero ones, five tens, two hundreds, three thousands.' Then rebuild: 3×1,000 + 2×100 + 5×10 + 0×1 = 3,250. Take apart, put back — the number survives the round trip, and the reader owns it.",
          where: "Every whole number read or written; money (Chapter 6 extends the positions right of the point); the four operations (Chapter 2 works them column by column).",
          connects: "Chapter 2's carrying and borrowing are position moves; Chapter 6's decimals are the same ladder extended below one (tenths, hundredths); Course 1's Chapter 3 met the machine's version (binary: positions worth 1, 2, 4, 8 — same idea, base two).",
        },
        {
          term: "The ten-times rule — why each position is ten times bigger",
          what: "Walk up the positions and each step multiplies by ten: ten ones make one ten (10 × 1 = 10); ten tens make one hundred (10 × 10 = 100); ten hundreds make one thousand (10 × 100 = 1,000). Walk down and each step divides by ten: one thousand is a hundred tens is a thousand ones. This is why the system is called base ten — and why the human hand is its monument: ten fingers, and the positions count 'how many hands-worth, how many hands of hands-worth'. The rule also explains the zero's job from inside: moving a digit one position left multiplies it by ten; the zero is what you write when a position is empty but must stay put.",
          why: "Because the rule turns a list of position names into a machine you can reason with. The question 'which is bigger, 9 ones or 1 ten?' stops being a memory test: one ten is ten ones, so one ten wins — the positions have a fixed exchange rate, and knowing the rate is knowing the system. It also pre-loads Chapter 2: multiplying 3,250 by 10 is 'every digit moves one position left' (32,500) — a preview that makes the operation chapter's shortcuts feel like place value doing what it already does.",
          how: "Build the ladder physically once: 1 roll; bag 10 rolls — that bag is one 'ten'; box 10 bags — one 'hundred'; crate 10 boxes — one 'thousand'. Then hold up 3 crates, 2 boxes, 5 bags, 0 loose rolls and say the amount: three thousand two hundred fifty. The hands remember what the eyes skip. Finally say the exchange rate aloud: '1 crate = 10 boxes = 100 bags = 1,000 rolls' — ten at every step.",
          where: "The design of the whole number system; the metric measurements of Chapter 7 (grams to kilograms: the same ladder); money (100 pence = 1 pound: the ladder's most familiar rung).",
          connects: "Chapter 6's decimal point is the ladder extended downward (tenths: a step of one-tenth); Chapter 7's powers (10, 100, 1,000 = 10^1, 10^2, 10^3) name the rungs with exponents.",
        },
        {
          term: "Taking a number apart — the dissection habit",
          what: "Taking a number apart means naming each digit's position and value: 4,307 is 4 thousands (4,000) + 3 hundreds (300) + 0 tens (0) + 7 ones (7) — and the check that the pieces sum back: 4,000 + 300 + 0 + 7 = 4,307. The habit's discipline: always all four positions, including the empty ones (the 0 tens is said aloud, not skipped), and always right to left (ones first — the direction reading starts from). The dissection is the antidote to sliding digits: a number you have taken apart cannot be misread, because each digit is pinned to its position by name.",
          why: "Because the near-disaster at the stall was a dissection skipped: the assistant read '325' as a shape, not as positions, and the missing thousand went unnoticed. Amara's read-back ('three thousand, two hundred, five tens, zero ones') is the dissection spoken — and it caught the error in one sentence. The habit also pays forward into every operation: Chapter 2's column arithmetic IS dissection with work attached (add the ones, then the tens...), and Chapter 6's money work dissects after the decimal point. Learn the pinning habit once; every chapter leans on it.",
          how: "Dissect three numbers, in writing, today: 47 (4 tens + 7 ones; check: 40 + 7 = 47), 112 (1 hundred + 1 ten + 2 ones; check: 100 + 10 + 2 = 112), 4,307 (all four positions, the 0 said aloud; check: 4,000 + 300 + 0 + 7 = 4,307). Then have someone dictate a number and dissect it as you write — the dictation version is the stock-sheet skill itself.",
          where: "Reading invoices and orders; the four operations' column layout; every 'is this number what I think it is?' moment in the course.",
          connects: "Chapter 6 dissects money the same way with two more positions (tenths, hundredths after the point); Chapter 7's estimation first rounds each position's piece — dissection, rounded.",
        },
      ],
      figure: {
        file: "fm_m1_ch1_fig2_place.png",
        caption: "Figure 1.2 — Place value, drawn: the number 4,307 in the four-column table (4 thousands, 3 hundreds, 0 tens, 7 ones), the ten-times ladder beside it, and the near-disaster strip below (3,250 read as 325 — every digit one position short).",
        reading: [
          "Reading the picture: the centre is the four-column table — thousands, hundreds, tens, ones — with 4,307's digits pinned one per column. Below each digit, its value (4,000 / 300 / 0 / 7) and the sum that rebuilds the number: 4,000 + 300 + 0 + 7 = 4,307. The digit is the symbol; the column is the position; the value is the multiplication the position does.",
          "Read the ladder on the left as the exchange rate: each rung up multiplies by ten (1 → 10 → 100 → 1,000). This is why '1 ten beats 9 ones' is arithmetic, not opinion — and why the zero's placeholder job matters: a skipped position slides every digit left one rung.",
          "Read the bottom strip as the chapter's cautionary tale: 3,250 with the thousands digit missing becomes 325 — not 'a bit smaller' but almost ten times smaller (2,925 short). The comma (next lesson's separator) marks the boundary the eye must never skip.",
        ],
      },
      exercise: {
        title: "Exercise — The dissection, run three times",
        task: "Part one: take 3,250 apart into all four positions (say the empty one aloud) and verify the pieces sum back. Part two: the invoice says 4,370 but the order was 4,307 — dissect both and name the positions where they differ. Part three: write a number where the digit 5 is worth 50, and another where 5 is worth 5,000; dissect both to prove it.",
        hint: "All four positions, right to left, empties said aloud: 3,250 = 3 thousands + 2 hundreds + 5 tens + 0 ones. For the invoice pair, compare column by column. The 5-worth-50 number has 5 in the tens position; the 5-worth-5,000 number has 5 in the thousands.",
        solution: [
          "3,250 dissected: 3 thousands (3,000) + 2 hundreds (200) + 5 tens (50) + 0 ones (0). Check: 3,000 + 200 + 50 + 0 = 3,250. The zero ones is said aloud — the last position is never skipped.",
          "The invoice pair, column by column: thousands 4 = 4; hundreds 3 = 3; tens 7 vs 0 — differ; ones 0 vs 7 — differ. The numbers disagree by 70 - 7 = 63 in the last two positions: 4,370 - 4,307 = 63. Both are 'four thousand three hundred and something' — and the something is exactly what dissection catches.",
          "The two fives: 58 has 5 in the tens position — 5 tens = 50 (check: 50 + 8 = 58). 5,049 has 5 in the thousands position — 5 thousands = 5,000 (check: 5,000 + 0 + 40 + 9 = 5,049; note the zero holding the hundreds). Same digit, positions thirty-fold apart in exchange rate — the whole system in one exercise.",
        ],
      },
    },
  ],

  terminology: [
    ["Number", "An amount written in symbols, like 7 or 4,307 — the amount travels without the things."],
    ["Digit", "One of the ten writing symbols: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9."],
    ["Natural number", "A counting number: 1, 2, 3, 4, and so on, upward without end."],
    ["Whole number", "A counting number together with 0: 0, 1, 2, 3, and so on — the stock sheet's numbers."],
    ["Place value", "The rule that a digit's position decides its size: ones, tens, hundreds, thousands."],
    ["Ones position", "The first position from the right; the digit there counts single items."],
    ["Tens position", "The second position from the right; each 1 there is worth ten ones."],
    ["Hundreds position", "The third position from the right; each 1 there is worth ten tens (100 ones)."],
    ["Thousands position", "The fourth position from the right; each 1 there is worth one thousand."],
    ["Base ten", "The name of our number system: ten digits, and each position ten times the one to its right."],
    ["Placeholder zero", "A 0 that holds an empty position so other digits keep their places (the 0 in 407)."],
    ["Number line", "A straight line with numbers in order, equal steps apart — the street every number lives on."],
    ["Even number", "A number sharing into two equal whole groups; its last digit is 0, 2, 4, 6 or 8."],
    ["Odd number", "A number that cannot share into two equal whole groups; its last digit is 1, 3, 5, 7 or 9."],
    ["Compare", "To say which of two numbers is bigger (or that they are equal), by positions or by the street."],
    ["Digit sum", "The sum of a number's digits — 4,307's is 4 + 3 + 0 + 7 = 14 (a check used in Chapter 7)."],
  ],

};
