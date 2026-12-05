// Course 2 (fm) — Module 1 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (what negative numbers are; the street
// extended below zero; reading the minus sign).
// Arithmetic in scripts/fm_m1_math_check.py (signed sums, temperature gaps).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 1,
    module: "Module 1 — Understanding Numbers",
    chapter: "Negative Numbers",
    coverTitle: "Negative Numbers",
    coverMeta: [
      "Module 1 — Understanding Numbers · Chapter 4 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's number line and Chapter 3's lanes — now the street grows a south end",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 1, Chapter 4: Negative numbers · FDE Academy",
    intro: {
      para: "The stall's winter begins the chapter: one Tuesday morning the market's thermometer reads −3°C, and by noon it has climbed 10 degrees. Amara owes the flour supplier 40 pounds from last week (a debt of 40, written −40), takes 60 pounds at the till, and ends the day 'up 20' — a sentence that is three signed numbers travelling: −40 + 60 = +20. Negative numbers are the amounts below zero — debts, freezes, withdrawals — and this chapter makes them as ordinary as the counting numbers they extend.",
      para2: "The plan of attack is the number line, extended. Chapter 1 drew the street of whole numbers walking right from zero; this chapter adds the mirrored half — the same street walking LEFT, degree for degree, debt for debt. Every rule the chapter teaches is a picture on that street first and a rule second: adding a positive walks right; adding a negative walks left; the size of a number (its absolute value, how far from zero) is a distance, and distances are never negative.",
      para3: "Three lessons carry the chapter. Lesson 1 names what negatives are and where they live (thermometers, debts, bank balances, floors below ground). Lesson 2 teaches the moves: adding and subtracting signed numbers as walks along the street, including the famous double minus (−(−5) = +5 — removing a debt is a gain). Lesson 3 meets multiplication and division with signs, the sign rules, and the two-sign family (plus and minus as one system of opposites).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of below-zero — negative, positive, absolute value, opposite, sign — is the language of every bank statement, thermometer and coordinate the rest of the course touches.",
    workedIntro: "The worked examples run the winter day: the temperature climb (−3 + 10), the debt paid down (−40 + 60), and the signed week's total — each walked on the street first, computed second, and verified by position.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a negative number is — an amount below zero — and name four everyday places it lives (debts, temperatures, withdrawals, floors below ground).",
    "Extend the number line left of zero and place negative numbers on it: −3 three steps left of 0, the mirror of +3.",
    "Read the two meanings of the minus sign — the sign of a number and the subtraction operation — and tell them apart in writing.",
    "Compare signed numbers by street position: −7 is SMALLER than −2 (further left), even though 7 > 2.",
    "Find a number's absolute value (its distance from zero) and its opposite (the number across zero).",
    "Add and subtract signed numbers as walks: −3 + 10 = 7; 5 − 8 = −3; and the double minus −(−5) = +5.",
    "Multiply and divide with signs, applying the sign rules: same signs → positive, different signs → negative.",
    "Solve money and temperature stories in signed numbers — debts, gains, freezes, climbs — and check each answer by street position.",
  ],

  familiar: {
    paras: [
      "The market in winter. The thermometer by the awning reads −3 in the morning — three degrees BELOW freezing, three steps left of zero on the temperature street. By noon it reads +7 — seven degrees above, seven steps right. The morning-to-noon story is one addition: −3 + 10 = 7 (start at −3, walk 10 steps right, land on 7). Nobody at the market is confused by this; the thermometer has trained them all. The chapter's job is to notice that you already read negatives fluently — and to extend that fluency from thermometers to every number street.",
      "The stall's ledger tells the same story in money. Amara starts Tuesday owing the flour supplier 40 — on the money street she stands at −40. The morning's till takes in 60: she walks 60 right, landing at +20 (twenty ahead — the debt cleared and a surplus gained). One sentence, three signed numbers: −40 + 60 = +20. And if the afternoon is slow and she spends 30 on the evening's stock without selling, she walks back: +20 − 30 = −10 — ten behind by close, a debt to tomorrow. The ledger's whole vocabulary is position on a street where zero means 'even.'",
      "One caution before the rules: the minus sign wears two costumes, and telling them apart is half the chapter. In '5 − 3' the sign is an OPERATION (subtract: walk 3 left). In '−3 degrees' the sign belongs to the NUMBER (three below zero: stand three left of zero). The costumes share a symbol because the ideas are cousins — subtracting 3 lands you where −3 lives — and the chapter uses that cousinship instead of fighting it. By the end, you will read both costumes at a glance, and the famous double minus (−(−5) = +5) will be a street walk, not a mystery.",
    ],
    transition: "We begin at zero itself: the street's corner, and the half of it you already walk every winter.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Below zero: what negatives are and where they live",
      paras: [
        "This lesson grounds the idea before the rules. You meet the negative numbers as the number line's other half, learn to read the sign as part of a number's NAME, place and compare signed numbers on the street, and collect the two tools that make the rest of the chapter easy: absolute value (distance from zero) and opposite (the number across zero).",
      ],
      concepts: [
        {
          term: "What a negative number is — an amount below zero",
          what: "A negative number is an amount less than zero: written with a minus sign before it (−3, −40, −0.5) and spoken as 'minus three' or 'negative three.' Zero is the reference point — freezing on the temperature street, 'even' on the money street, ground level on the lift's floor list — and negatives count how far BELOW it. The counting numbers Chapter 1 met now get their formal family name: the POSITIVE numbers (sometimes written with an explicit +, as +7, more often with no sign at all — 7 means +7). Together, positives, zero and negatives form the integers: ..., −3, −2, −1, 0, 1, 2, 3, ...",
          why: "Because quantities genuinely go below zero, and pretending they do not is a lifelong handicap: the debt is real, the sub-zero morning is real, the overdraft is real. Mathematics without negatives cannot even write 'I owe 40' as a number — it must write a sentence and hope. With negatives, owing 40 IS a number (−40), and every operation of Chapters 2 and 3 applies to it mechanically. The integers are the smallest number family in which 'subtract anything from anything' always works — which is exactly why they were invented.",
          how: "Collect the day's below-zeros on one page: the morning temperature (−3), the debt (−40), the bank balance after the rent (−120), the lift's basement (−1). For each, say the reference point and the distance below: 'freezing, three under'; 'even, forty behind.' Then write each as a position: draw a zero, walk left, mark the number. The abstract sign becomes a place you have stood.",
          where: "Thermometers (winter), bank statements (overdrafts), ledgers (debts), lifts (basement floors), game scores (below par), time zones (GMT−5), and every coordinate system the later courses draw.",
          connects: "Chapter 1's number line is this street's upper half; Chapter 6's decimals extend both halves below one; the machine Course 1 met stores its temperatures and its underflows as signed values — the two's-complement negatives are this chapter's idea, wired.",
        },
        {
          term: "The street extended — placing and comparing negatives",
          what: "The number line grows its left half as a mirror: zero in the middle, positives walking right in equal steps, negatives walking left in the same steps — −1 one step left, −3 three left, −40 forty left. Placing a negative is the mirror of placing a positive. And COMPARING is still position: further RIGHT is bigger, further LEFT is smaller — now with a twist that catches everyone once: −7 is SMALLER than −2 (seven steps left beats two steps left), even though 7 > 2 among the positives. The deepest debt is the furthest left; the coldest morning is the most negative. Zero sits between: every negative is smaller than every positive ('−3 < 0 < 2' in one breath).",
          why: "Because the mirror is where intuition flips: the beginner 'knows' 7 beats 2 and carries the rule across zero, deciding −7 > −2 — and the error is invisible until the thermometer or the ledger disagrees. The street picture fixes it permanently: comparisons are about LOCATION, and the negative half runs backwards relative to digit size. The phrase to say aloud: 'further left, smaller — no matter what the digits are doing.' And the debt framing makes it concrete: owing 7 is worse (smaller) than owing 2; −7 is smaller than −2.",
          how: "Place six numbers on one drawn street: −7, −2, 0, 3, −5, 1 — then read them aloud in order, left to right (−7, −5, −2, 0, 1, 3): that reading IS the size order, smallest to biggest. Then answer three comparisons by pointing at the street, not by digit instinct: −7 vs −2 (−7 smaller); −1 vs 0 (−1 smaller); −3 vs 2 (−3 smaller — every negative loses to every positive).",
          where: "Every comparison involving debts, freezes or withdrawals; ordering bank balances; reading charts whose axes cross zero.",
          connects: "Chapter 1's comparison rule (right is bigger) survives untouched — only the street grew; Chapter 7's number-line work with powers (10⁻¹ style thinking in conversions) returns to this same extended street.",
        },
        {
          term: "Absolute value and opposite — the two tools",
          what: "ABSOLUTE VALUE is a number's distance from zero, written with bars: |−3| = 3 (three steps from zero), |3| = 3 (also three steps), |0| = 0. It answers 'how big, ignoring direction' — the size of the debt, the severity of the freeze, the magnitude before the sign. OPPOSITE is the number across zero, the same distance on the other side: the opposite of 3 is −3; the opposite of −3 is 3; the opposite of 0 is 0. Two notations say it: the minus-before-parentheses (−(−3) = 3: the opposite of the opposite is the original) and the plus/minus family line.",
          why: "Because nearly every signed-number rule compresses into these two tools. Adding negatives is 'walk |a| steps in the sign's direction'; the sign rules for multiplying (next lesson) are about opposites (negating a number reflects it); and the double minus that confuses everyone (−(−5) = 5) is simply 'the opposite of the opposite lands you home' — the street's mirror-of-mirror, the same reason a double reflection in a hallway mirror shows the original. Owning the two tools turns the chapter's rules from memorised sentences into street facts.",
          how: "Drill the pair on five numbers: for −4 — absolute value 4 (four from zero), opposite +4 (across zero); for 7 — |7| = 7, opposite −7; for 0 — both 0. Then the mirror sentence, spoken: 'the opposite of the opposite of 5 is 5: −(−5) = +5.' Walk it on the street once: stand at 5, reflect to −5, reflect again — home.",
          where: "Absolute value: distances, error sizes ('off by |difference|'), temperature swings, debt sizes. Opposites: gains/losses, reflections, reversing transactions (the undo of a +60 sale is a −60 refund).",
          connects: "Chapter 2's reverse-check is the opposite in action (subtracting the answer reverses the addition); the machine's negative numbers (Course 1) are built so that doubling (reflecting) a reflection returns the original — the same algebra.",
        },
        {
          term: "The minus sign's two costumes — sign and operation",
          what: "The symbol '−' is one glyph wearing two jobs. As an OPERATION it sits between two numbers: 5 − 3 means 'from 5, remove 3' (Chapter 2's subtraction). As a SIGN it sits before a number and belongs to its name: −3 means 'the number three-below-zero.' You tell the costumes apart by position: between numbers (with a number both sides) it is the operation; at the front (start of a line, after a bracket or an equals) it is the sign. So '5 − 3' has one operation; '−3 + 5' has one sign and one operation; '5 − (−3)' has an operation and a sign — subtract the number negative-three.",
          why: "Because the two-costume reading resolves the chapter's most confusing moments before they happen. '5 − (−3)' terrifies until parsed by costume: 'from 5, subtract (the number) −3' — and Lesson 2's walk shows the answer is 8 (removing a debt of 3 is a gain). Beginners who never separate the costumes read every minus as 'take away' and cannot parse expressions with signed numbers at all; the costume rule is a ten-second grammar lesson that the whole chapter stands on. It is also honest mathematics: the symbol sharing is not an accident — subtracting 3 lands you at −3's address — and Lesson 2 will USE the cousinship rather than hide it.",
          how: "Parse four lines aloud, naming each minus: '5 − 3' (operation: subtract 3); '−3 + 5' (sign: the number −3; operation: add); '−(−3)' (sign twice: the opposite of −3); '5 − (−3)' (operation subtract; sign: the number −3). Then say each line's meaning in street words: 'start at 5, walk 3 left' / 'start at −3, walk 5 right' / 'reflect −3 across zero' / 'start at 5, remove the debt of 3.'",
          where: "Every expression with signed numbers; bank statements (the sign before the amount); thermometers; the platform's later algebra course, where the costume grammar is assumed.",
          connects: "Chapter 3's lanes keep both costumes orderly (the sign belongs to the number when parsing); Chapter 5's fractions carry signs the same way; programming uses a distinct operator (−) and negation (also −, by position — the same costume rule, in code).",
        },
      ],
      figure: {
        file: "fm_m1_ch4_fig1_street.png",
        caption: "Figure 4.1 — The street extended below zero: −5 to +5 mirrored around 0, the winter morning (−3) and the noon (+7) marked, the debt (−40) far left; absolute value as distance-from-zero shown for −3 and +3, and the opposite as the reflection across zero.",
        reading: [
          "Reading the picture: the street runs −5 (left edge) to +5, zero in the middle, equal steps both ways — the mirror is the design. The thermometer's story is drawn on it: start at −3 (three left of zero, freezing side), the noon walk drawn as an arrow crossing zero to +7. Crossing zero is the negative half's whole novelty: the walk does not stop at 0, it passes through.",
          "Read the two labelled distances: |−3| = 3 and |+3| = 3 — both three steps from zero, opposite directions. Absolute value is the length of the walk, sign-free. And the reflection arrows show the opposite: 3 ↔ −3, mirror twins across zero; reflect twice and you are home (−(−3) = 3).",
          "Use the debt inset (the −40 marker, far left, labelled 'owing forty') as the money street's anchor: 'even' at zero, ahead to the right, behind to the left. Every rule in Lessons 2 and 3 is a walk or a reflection on this one drawing.",
        ],
      },
      exercise: {
        title: "Exercise — The street, placed and compared",
        task: "Part one: place −7, −2, 0, 3, −5 and 1 on a drawn street and read them smallest-to-biggest by position alone. Part two: answer by pointing, not by digits — which is smaller, −7 or −2? −1 or 0? −3 or 2? Part three: for −4 and for 7, state the absolute value and the opposite, and write the mirror sentence for 5.",
        hint: "Smallest to biggest is left to right: −7, −5, −2, 0, 1, 3. Comparing: further left = smaller (−7 < −2; −1 < 0; −3 < 2 — negatives always lose to positives). Tools: |−4| = 4, opposite +4; |7| = 7, opposite −7; mirror sentence: −(−5) = +5.",
        solution: [
          "The street, placed: −7 far left, then −5, then −2, then 0, then 1, then 3 rightmost. Read left to right — smallest to biggest: −7, −5, −2, 0, 1, 3. The reading is the comparison: position IS size.",
          "The three comparisons, by position: −7 vs −2 — −7 sits further left, so −7 is smaller (the bigger digit, the deeper debt). −1 vs 0 — −1 is left of zero, so −1 is smaller. −3 vs 2 — the negative is left of zero, the positive right of it, so −3 is smaller: every negative is smaller than every positive.",
          "The two tools: for −4 — absolute value |−4| = 4 (four steps from zero: the debt's size), opposite +4 (the refund that clears it). For 7 — |7| = 7, opposite −7 (the withdrawal that empties it). The mirror sentence for 5: the opposite of the opposite of 5 is 5 — −(−5) = +5 — reflect twice, land home.",
        ],
      },
    },
  ],

};
