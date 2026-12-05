// Course 2 (fm) — Module 1 Chapter 6 content, part A: meta, objectives,
// familiar example, Lesson 1 (decimals as power-of-ten fractions; the
// point as the family boundary; reading money).
// Arithmetic in scripts/fm_m1_math_check.py (decimal sums, products, change).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Decimals and Money",
    coverTitle: "Decimals and Money",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 6 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 5's equal parts — now the cuts are powers of ten",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 6: Decimals and money · FDE Academy",
    intro: {
      para: "Chapter 5's tray was cut into halves, thirds, quarters — any fair number of parts. This chapter locks the cuts to ten, a hundred, a thousand: the decimal system, where every fraction below one wears a power-of-ten costume and the decimal point is the family boundary Chapter 1 promised. The live lesson 'Decimals and money' planted the flag with the till and the change; this chapter gives it three full lessons: reading decimals as tenths and hundredths, computing with them (the point aligned, the columns honest), and rounding money with the direction the story demands.",
      para2: "Amara's till supplies every number: a roll at 0.75, the party bill at 42.00, the card payment of 13.25 against a 50.00 note (change 36.75, computed in columns with the points aligned). The decimal's advantage is exactly its money-work: tenths and hundredths share the ten-times ladder of Chapter 1, so the same column arithmetic that adds 144 + 89 adds 4.20 + 12.50 — the point is just a new separator that never moves during + and −.",
      para3: "Three lessons carry the chapter. Lesson 1 reads the decimals: tenths, hundredths, thousandths as the ladder extended below one; the point as boundary; money as the everyday costume (tenths are dimes, hundredths are pence/cents). Lesson 2 computes: alignment as the unbreakable rule, multiplication and division by ten as point-shifts, and decimal × and ÷ with the point placed by estimation. Lesson 3 rounds honestly: to the nearest penny, the nearest ten — and the up/down directions that commerce and fairness demand (the price that must cover, the change that must not shortchange).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the point — tenths, hundredths, place value below one, rounding up or down — is the language of every price, invoice and bank figure the course and the working world print.",
    workedIntro: "The worked examples run the till's day: the three-column float totalled, the change for the 50.00 note, and the price rounded to cover — each computed in columns and checked by the reverse or the estimate.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Read a decimal as a fraction with a power-of-ten denominator: 0.7 is 7/10 (seven tenths); 0.25 is 25/100 (twenty-five hundredths).",
    "Name the places below one — tenths, hundredths, thousandths — as the ten-times ladder extended right of the point.",
    "Say what the decimal point is: the family boundary between wholes and parts, and the anchor that never moves in addition and subtraction.",
    "Read and write money correctly: 4.20 as 'four pounds twenty'; the tenths place as dimes or ten-pence pieces.",
    "Convert between fraction, decimal and the money costume: 3/4 = 0.75 = seventy-five pence.",
    "Add and subtract decimals in columns with the points aligned — the alignment rule before any arithmetic.",
    "Multiply and divide by 10, 100 and 1000 as point-shifts, and say why the digits stay the same while the places change.",
    "Multiply and divide decimals generally, placing the point by estimation (the size signature) before trusting it.",
    "Round money honestly: to the nearest penny by the 5-up rule, and UP or DOWN when the story's verb demands cover or fairness.",
  ],

  familiar: {
    paras: [
      "A customer hands Amara a 50.00 note for a 13.25 card payment. The change is 50.00 − 13.25, and the till's screen says 36.75 — but the market's power flickers, and the screen dies before the drawer opens. Amara computes it by hand, in columns, points aligned: 50.00 − 13.25 — hundredths: 0 − 5, borrow: 10 − 5 = 5; tenths: 0 − 2, borrow: 10 − 2 = 8; ones: 0 − 3, borrow: 10 − 3 = 7; tens: 4 − 1 = 3. Change: 36.75, and the customer counts it out to the penny. The decimal system's whole promise was in that moment: the columns and the ladder did exactly what they did for whole numbers, with the point standing still.",
      "The till's floats and totals run the same discipline. Morning float: 20.00. Coins counted: 4.20 in coppers, 12.50 in silver, 31.30 in notes — total 48.00 when the points align (4.20 + 12.50 + 31.30: hundredths 0 + 0 + 0; tenths 2 + 5 + 3 = 10, carry; ones 4 + 2 + 1 + 3 = 10, carry; tens 1 + 3 + 1 = 5... the sum is 48.00, and the estimate 'about 4 + 13 + 31 = 48' agrees at a glance). The day the columns drift — a 12.5 typed where 12.50 belongs, or a point skipped — is the day the till is out by tens, and nobody can find where.",
      "And the point's deepest secret, taught by the coins themselves: 0.75 is not 'seventy-five something' — it is 7 tenths and 5 hundredths, three quarters, seventy-five pence out of a hundred. The digits after the point are Chapter 5's fractions wearing power-of-ten costumes: 7/10 + 5/100 = 0.75 = 3/4. Money, fractions, decimals — one amount, three wardrobes — and the chapter teaches the switching, because a price tag, a recipe's 3/4 and a bill's 0.75 must all be recognised as the same number at a glance.",
    ],
    transition: "We begin at the point itself: what it separates, what the places below it mean, and why ten is the only number of cuts.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The point and the places: reading decimals",
      paras: [
        "This lesson teaches the reading before the computing. The ten-times ladder extends right of the point (tenths, hundredths, thousandths), the point marks the boundary between wholes and parts, and money supplies the everyday costume — every price tag a decimal, every coin a place value. The lesson closes with the wardrobe switch: fraction, decimal, money, one amount.",
      ],
      concepts: [
        {
          term: "Tenths, hundredths, thousandths — the ladder below one",
          what: "The first place right of the point counts TENTHS (each worth 1/10 — the whole cut into ten); the second counts HUNDREDTHS (each 1/100); the third THOUSANDTHS (1/1000). Each step right divides by ten — the same ladder that multiplied by ten going left (ones ← tens ← hundreds), now descending below one. So 0.7 is 7 tenths (7/10); 0.25 is 2 tenths and 5 hundredths (25/100); 0.125 is 125 thousandths (125/1000). The zero before the point (in 0.75) says 'no wholes' — a proper decimal, the fraction's costume — and it is written ALWAYS, because .75 alone is a slip waiting to happen (a missing zero on an invoice reads as a blank).",
          why: "Because the ladder's continuity is the whole system's elegance: Chapter 1's positions above one and these positions below one are ONE ladder, with the point as the border marker — so every skill of Chapter 1 (place value, dissection, comparison) transfers unchanged. The beginner who sees 0.25 as 'a new kind of number' fears it; the one who sees it as 'the ladder continued — 2 tenths, 5 hundredths' already owns it. And the money connection is instant: tenths are ten-pence pieces (7 of them in 0.70), hundredths are pennies (75 of them in 0.75) — the coins teach the places better than any worksheet.",
          how: "Dissect three decimals aloud, position by position: 0.7 — 'seven tenths, no hundredths'; 0.25 — 'no ones, two tenths, five hundredths: twenty-five hundredths'; 4.307 — 'four ones, three tenths, zero hundredths (said aloud!), seven thousandths.' Then the coin check: count 0.75 in coins — 7 ten-pence pieces and 5 pennies (or 3 quarters, the fraction's costume) — the same amount, counted in places.",
          where: "Every price, every measurement below one (0.5 litres, 2.75 metres), every percentage as a decimal (0.20 = 20% — Chapter 6 of the course's percentage module builds here), every statistic's average.",
          connects: "Chapter 1's ladder and dissection, extended; Chapter 5's fractions (7/10 IS 0.7 — the wardrobe switch, this lesson's last concept); the machine's floating-point numbers (Course 1) are this system with a movable point.",
        },
        {
          term: "The point — family boundary and unbreakable anchor",
          what: "The decimal point separates the whole families from the part families: left of it, ones, tens, hundreds (whole things); right of it, tenths, hundredths, thousandths (parts of one). In Chapter 3's language, the point is the ultimate separator — the comma grouped thousands above one, the point groups parts below it. And the working rule that carries the chapter: in ADDITION and SUBTRACTION the point never moves — the columns align UNDER it (point under point), and every + and − works straight down the columns exactly as for whole numbers. 4.20 + 12.50 + 31.30 aligns as 4.20 / 12.50 / 31.30 — hundredths under hundredths — and the sum 48.00 has its point directly beneath the others.",
          why: "Because alignment is the decimal chapter's one unforgiving discipline: the beginner's classic error (adding 12.5 to 4.20 as if the 5 met the 2) is a MISALIGNMENT — digits in different places added as if colleagues. The point-as-anchor rule converts alignment from a visual guess into a mechanical check: point under point, then the places above and below take care of themselves. The rule also explains WHY 12.5 and 12.50 are the same number (the trailing zero holds a place but adds no amount — Chapter 1's placeholder zero, below one now): both stand on the same address, and both align identically with a third decimal.",
          how: "Align-and-add three sums, points anchored: 4.20 + 12.50 + 31.30 (points stacked; hundredths column 0+0+0; tenths 2+5+3 = 10, write 0 carry 1; ones 4+2+1+1 = 8; tens 3 — 48.00). Then 0.75 + 0.25 (hundredths 5+5 = 10, carry; tenths 7+2+1 = 10, carry; ones 1 — 1.00 exactly: three quarters plus a quarter is one, the fraction fact in decimal costume). Then one misalignment caught: 12.5 + 4.20 written without the trailing zero — rewrite 12.50 first, then add.",
          where: "Every money sum and difference; every decimal column in this course; spreadsheet cells by the thousand.",
          connects: "Chapter 1's separator and placeholder rules, restated below one; Chapter 3's alignment of separators in expressions; the estimate-compute-compare rhythm guards every aligned sum (≈ 4 + 13 + 31 = 48).",
        },
        {
          term: "Money — the decimal's everyday costume",
          what: "Money IS decimal place value, minted: the pound (or dollar, or euro) is the ones place; the ten-pence piece is a tenth (0.10); the penny is a hundredth (0.01). Reading money is reading a decimal with the point moved two places into the name: 4.20 reads 'four pounds twenty' (four wholes, twenty hundredths — two tenths and zero hundredths said as twenty pence); 13.25 reads 'thirteen twenty-five' or 'thirteen pounds twenty-five pence.' Writing money from speech reverses it: 'seven pounds fifty' is 7.50 — the fifty is HUNDREDTHS (pence), so it takes two places, the trailing zero holding the hundredths when speech says only 'fifty.'",
          why: "Because money is where decimals touch every life daily, and where the misalignment errors have visible victims: the bill paid short, the change counted wrong, the invoice's 4.2 that should be 4.20. The speech-to-writing rule ('fifty pence takes two places') is the practical shield: the beginner who hears 'seven fifty' and writes 7.5 has dropped a place — and a zero — and the till is out by 45 pence. The costume view also prepares the percentage bridge: '75 pence in the pound' IS 75% — the same hundredths, three names (fraction 3/4, decimal 0.75, percentage 75%).",
          how: "Write five spoken prices, places counted: 'four twenty' → 4.20 (twenty = hundredths, two places); 'seven fifty' → 7.50; 'twelve pounds five' → 12.05 (five pence: the zero holds the tenths!); 'oh seventy-five' → 0.75; 'a hundred and ten' → 110.00. Then read five written prices aloud, both ways: 36.75 — 'thirty-six seventy-five' or 'thirty-six pounds seventy-five pence.' The trap pair to say aloud: 12.5 (twelve and a half — a measurement) vs 12.50 (twelve pounds fifty — money's two-place costume).",
          where: "Every till, invoice, payslip, price tag and bank statement; the platform's later percentage and business-math modules.",
          connects: "Chapter 5's fraction wardrobe (3/4 = 0.75 — the switch, next concept); Chapter 2's column addition, now with the point anchored; the course's percentage module (Stage 2's later book) builds its 100-costume directly on these hundredths.",
        },
        {
          term: "The wardrobe switch — fraction, decimal, money",
          what: "One amount, three costumes — and the chapter's fluency is switching at sight. FRACTION → DECIMAL: make the denominator a power of ten (Chapter 5's multiply-both): 3/4 = 75/100 = 0.75; 7/10 = 0.7; 3/5 = 6/10 = 0.6. DECIMAL → FRACTION: read the places and simplify: 0.25 = 25/100 = 1/4; 0.125 = 125/1000 = 1/8; 0.6 = 6/10 = 3/5. MONEY joins by the hundred-pence bridge: 3/4 of a pound = 0.75 = 75p; 0.60 = 60p = 3/5 of a pound. The fluent reader sees 0.75, three quarters and seventy-five pence as ONE number with three wardrobes, and picks the costume the moment demands (the recipe says 3/4; the till says 0.75; the count says 75 pennies).",
          why: "Because costume-lock is the silent tax on beginners: the recipe's 3/4 cup and the scale's 0.75 read as different things, so the cooking halve-and-half becomes innumerate at the decimal point. The switch is also the chapter's bridge to percentage (the course's next mathematics book): 75/100 IS 75% — the percentage is just the hundredths costume with a new symbol, and every percentage fact the learner will ever meet is a wardrobe switch away from a fraction they already own. The switch is taught as SIGHT-READING (the common pairs below) plus METHOD (multiply-both for the rest) — sight for speed, method for the unfamiliar.",
          how: "Drill the sight pairs to fluency (say each three ways): 1/2 = 0.5 = 50p; 1/4 = 0.25 = 25p; 3/4 = 0.75 = 75p; 1/5 = 0.2 = 20p; 1/10 = 0.1 = 10p; 1/100 = 0.01 = 1p. Then method-switch two unfamiliar ones: 3/8 — multiply-both ×125 → 375/1000 = 0.375 (37.5p — half a penny's more, rounded in practice); 0.35 — 35/100, both ÷5 → 7/20. Each switch spoken with its move.",
          where: "Recipes ↔ scale readings; discounts ('1/4 off' = 0.25 = 25%); measurements (0.5 litres = 1/2 litre); every percentage in the course ahead.",
          connects: "Chapter 5's multiply-both rule powers the switch; the percentage module (Stage 2) is the hundredths costume formalised; Chapter 7's unit conversions switch costumes constantly (0.5 kg = 500 g).",
        },
      ],
      figure: {
        file: "fm_m1_ch6_fig1_ladder.png",
        caption: "Figure 6.1 — The ladder extended below one: the positions right of the point (tenths, hundredths, thousandths) as the ten-times ladder descending, 4.307 dissected in the columns (4 ones, 3 tenths, 0 hundredths, 7 thousandths), the coin strip beneath (0.75 as 7 dimes + 5 pennies, = 3 quarters), and the wardrobe switch 3/4 = 0.75 = 75p.",
        reading: [
          "Reading the picture: the top is the full ladder — hundreds, tens, ones, POINT, tenths, hundredths, thousandths — with the arrows ×10 going left and ÷10 going right, one system, one border marker. The dissected number 4.307 shows every place named, the zero hundredths said aloud (Chapter 1's rule, alive below the point).",
          "Read the coin strip as the places minted: 0.75 counted in coins — seven ten-pence pieces (tenths) and five pennies (hundredths) — and beside it, three quarters (the fraction costume): one amount, three wardrobes, the switch drawn.",
          "Use the bottom band as the sight pairs to memorise: 1/2 = 0.5 = 50p; 1/4 = 0.25 = 25p; 3/4 = 0.75 = 75p; 1/10 = 0.1 = 10p — the fluent reader's kit, worn smooth by use. Every later decimal fact hangs on these four.",
        ],
      },
      exercise: {
        title: "Exercise — Reading the places, switching the wardrobe",
        task: "Part one: dissect 0.7, 0.25 and 4.307 aloud, position by position (empties said). Part two: write these spoken prices with all places correct: 'four twenty,' 'seven fifty,' 'twelve pounds five,' 'oh seventy-five.' Part three: switch the wardrobe both ways — 3/5 as a decimal; 0.35 as a fraction in simplest form; 3/4 of a pound in pence.",
        hint: "Dissections: seven tenths; twenty-five hundredths (2 tenths, 5 hundredths); four ones, three tenths, zero hundredths, seven thousandths. Prices: 4.20; 7.50; 12.05 (the zero holds the tenths); 0.75. Switches: 3/5 = 6/10 = 0.6; 0.35 = 35/100 = 7/20; 3/4 of a pound = 75p.",
        solution: [
          "The dissections: 0.7 — 'no ones, seven tenths.' 0.25 — 'no ones, two tenths, five hundredths: twenty-five hundredths.' 4.307 — 'four ones, three tenths, ZERO hundredths, seven thousandths' — the empty place said aloud, exactly as above one.",
          "The prices, places counted: 'four twenty' → 4.20 (twenty hundredths: two places). 'Seven fifty' → 7.50. 'Twelve pounds five' → 12.05 — the five PENNIES take the hundredths, and the zero holds the tenths (12.5 would be twelve and a half pounds — the costume trap). 'Oh seventy-five' → 0.75.",
          "The switches: 3/5 — multiply-both ×2 → 6/10 = 0.6. 0.35 — read as hundredths: 35/100; both ÷5 → 7/20 (simplest: 7 and 20 share nothing). 3/4 of a pound — ×25 both → 75/100 → 0.75 → 75 pence. One amount, three wardrobes, switched at sight.",
        ],
      },
    },
  ],

};
