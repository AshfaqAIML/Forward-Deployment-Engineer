// Course 2 (fm) — Module 1 Chapter 1 content, part C: Lesson 3
// (reading and saying large numbers; the separator; comparing; rounding
// to tens/hundreds/thousands) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Reading, writing and comparing numbers safely",
      paras: [
        "The positions are named; this lesson makes them speak. You learn to read large numbers aloud in families (thousands first, then the rest), to write the three-digit separator that guards the boundary, to compare two close numbers position by position without guessing, and to round a number to its nearest ten, hundred or thousand — the honest approximation that powers estimation for the rest of the course.",
      ],
      concepts: [
        {
          term: "Reading aloud in families — thousands first, then the rest",
          what: "A four-digit number is read as two families: the thousands family (everything left of the separator, read as its own number) and then the ones family (the last three digits). 4,307: the thousands family is 4 — 'four thousand'; the ones family is 307 — 'three hundred seven'; together: 'four thousand, three hundred seven.' 20,507 (a five-digit count) reads 'twenty thousand, five hundred seven' — the thousands family is 20. 3,250 reads 'three thousand, two hundred fifty.' The families are always 'how many thousands' then 'what is left', and the comma in speech is the pause between them.",
          why: "Because reading aloud is the stock-sheet's built-in check: the ear catches what the eye slides past (the assistant's 325 would never survive being spoken as 'three hundred twenty-five' when the shelf held 'three thousand two hundred fifty'). And because the family habit scales: a million-count number reads the same way (families of three: 1,250,000 is 'one million, two hundred fifty thousand'), so the skill learned on four digits is already the skill for seven. Speaking numbers is not ceremony — it is verification.",
          how: "Read five numbers aloud, family by family, with the pause: 47 ('forty-seven' — no family needed under a thousand); 112 ('one hundred twelve'); 3,250 ('three thousand — two hundred fifty'); 4,307 ('four thousand — three hundred seven'); 20,507 ('twenty thousand — five hundred seven'). Then reverse: someone says 'seven thousand, four hundred sixty-two' and you write 7,462 — dictation both ways, the stall's Monday ritual.",
          where: "Stock counts read back before ordering; prices said over the phone; every number that must survive being copied.",
          connects: "Chapter 6's money reads the same way with the point as the family boundary ('twelve pounds — forty'); dictation-and-read-back is Course 1's document habit applied to numbers.",
        },
        {
          term: "The separator — the comma that guards the boundary",
          what: "Numbers of four or more digits are written with a comma (or a thin space) every three digits from the RIGHT: 4,307 — 20,507 — 1,250,000. The rule's logic: the comma marks the family boundary — everything before the first comma is the thousands family, and each further comma introduces the next family (millions...). Two habits make it safe: count from the right (never from the left — 3250 becomes 3,250, not 32,50), and treat the comma as a reading aid, not a value: 4307 and 4,307 are the same number; the comma exists for eyes.",
          why: "Because the separator is a cheap guard against exactly the slide this chapter fears: 3,250 with no boundary can be mis-grouped by a tired eye (32/50 or 3/250), and the comma pins the grouping the writer intended. Supplier systems and bank forms both print it for this reason. And because the write-from-the-right habit prevents the classic beginner error on big numbers: writing 'fifty thousand' as 50,000 is right by right-counting (50,000) and wrong by left-counting (500,00 — nonsense). One rule, two protections.",
          how: "Write these with separators, counting from the right each time: 3250 → 3,250; 20507 → 20,507; 1250000 → 1,250,000; 437 → 437 (three digits: no comma needed — the separator only appears from four). Then read each aloud, pausing at the comma. The comma goes where the pause goes; the pause goes where the comma is.",
          where: "Invoices, order forms, bank statements, population figures — everywhere numbers are read by strangers.",
          connects: "Chapter 6's decimal point sits on the same boundary-keeping job from the other side (fractional families after the point); the space-separated style (3 250) is the same rule in a different costume, seen on European packaging.",
        },
        {
          term: "Comparing — position by position, left to right",
          what: "To compare two whole numbers: first count digits (a longer number is bigger: 1,120 beats 999 — four positions beat three); if the counts match, compare digits left to right until they disagree — the first disagreement decides. 3,250 vs 3,560: thousands tie (3 = 3), hundreds decide (2 < 5), so 3,250 is smaller. 4,307 vs 4,370: thousands tie, hundreds tie (3 = 3), tens decide (0 < 7): 4,307 is smaller by 63. The rule is short because the positions are ordered: the biggest position speaks first, and only a tie passes the question down.",
          why: "Because comparing is where guessing creeps in — beginners 'feel' that 972 beats 1,001 (the nines look big) and lose. The position rule replaces the feeling with a procedure that cannot fail, and the digit-count shortcut (more digits wins) settles most comparisons in one glance. And the skill is not just 'which is bigger': the same left-to-right scan finds WHERE two numbers differ (the invoice pair differed in the last two positions), which is the debugging skill — not 'the numbers disagree' but 'they disagree by 63, in the tens and ones.'",
          how: "Compare three pairs aloud, naming the deciding position each time: 3,250 vs 325 (digit count: 4 beats 3 — and by how much? 3,250 − 325 = 2,925: the slide's cost); 4,307 vs 4,370 (tens decide: 4,307 smaller by 63); 20,507 vs 20,570 (tens decide again: 20,507 smaller by 63). Then the trap pair: 999 vs 1,001 — digit count first (4 beats 3), no matter how big the nines look. Say the deciding position every time; the naming is the habit.",
          where: "Choosing the bigger count, the larger invoice, the longer queue; spotting a mistyped number (the position that disagrees is the typo's home).",
          connects: "Chapter 7's estimation compares rounded versions of numbers the same way; Chapter 4's negative numbers make comparing subtler (further LEFT is bigger there) — the position habit survives the sign change.",
        },
        {
          term: "Rounding — the honest approximation",
          what: "Rounding a whole number means replacing it with the nearest simpler number — nearest ten, nearest hundred, nearest thousand — and the rule is fixed: look at the digit ONE position right of the target; if it is 5 or more, round UP; if 4 or less, round DOWN. Round 3,250 to the nearest thousand: the hundreds digit is 2 (less than 5) → 3,000. Round 4,307 to the nearest hundred: the tens digit is 0 → 4,300. Round 47 to the nearest ten: the ones digit is 7 (5 or more) → 50. The answer is honest when you SAY the direction: 'about 3,000, rounded down, because 250 is under halfway.'",
          why: "Because exact numbers are not always needed, and pretending otherwise is its own error: the order needs 'about 3,000 cable ties' long before it needs 3,250. Rounding is estimation's engine — Chapter 7 builds the full estimate-then-calculate habit on it, and every later chapter's sanity checks ('is this answer even the right size?') run on rounded numbers first. The up/down rule is also the first taste of a threshold: halfway goes up, a fixed law, not a mood — mathematics saying 'when in doubt, we agreed: up.'",
          how: "Round three numbers at three targets, saying the deciding digit and the direction each time: 47 → nearest ten: the ones digit 7 says up → 50. 4,307 → nearest hundred: the tens digit 0 says down → 4,300. 3,250 → nearest thousand: the hundreds digit 2 says down → 3,000. Then the borderline: 50 rounded to the nearest hundred — the tens digit is 5, halfway goes up → 100. Say it: 'halfway rounds up, by agreement.'",
          where: "Estimates before exact answers (Chapter 7); rough budgets; reporting ('about 4,300 units this month'); the sanity check on every calculation this course will do.",
          connects: "Chapter 6 rounds money to the nearest penny/ten pence with the same rule; Chapter 7's 'estimate first' discipline is this rule applied to every problem before solving it.",
        },
      ],
      exercise: {
        title: "Exercise — Read, separate, compare, round",
        task: "Part one: read 20,507 aloud in families and say where the pause goes. Part two: compare 3,250 and 3,560 position by position, naming the deciding position and the size of the gap. Part three: round 3,250 to the nearest ten, nearest hundred and nearest thousand, naming the deciding digit and direction each time.",
        hint: "Families: 20 thousand, then 507. Comparing: thousands tie, hundreds decide (2 vs 5). Rounding: the digit one position right of the target decides — 5 or more up, 4 or less down.",
        solution: [
          "20,507 aloud: 'twenty thousand — five hundred seven.' The pause (and the comma) sits after the thousands family: 20 | 507. The thousands family itself is read as its own number: 'twenty.'",
          "3,250 vs 3,560: digit counts tie (4 and 4); thousands tie (3 = 3); hundreds decide — 2 against 5, so 3,250 is smaller. The gap: 3,560 − 3,250 = 310, and every unit of it lives in the positions that disagreed (hundreds, tens).",
          "3,250 rounded: to the nearest TEN — the ones digit 0 says down → 3,250 (already exact). To the nearest HUNDRED — the tens digit 5 says up → 3,300 ('halfway up, by agreement'). To the nearest THOUSAND — the hundreds digit 2 says down → 3,000. Three targets, three deciding digits, three directions — the rule read the positions, not the mood.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The Monday stock count, read by positions",
      setup: "Amara counts the stall's cable ties for the winter re-covering: the box holds 3,250 ties. The order form asks for the amount. Write the number with its separator, take it apart, and read it back aloud as the send-check.",
      steps: [
        "Write the count from the tally: 3250 — then add the separator counting three digits from the right: 3,250.",
        "Take it apart, all four positions, empties aloud: 3 thousands (3,000) + 2 hundreds (200) + 5 tens (50) + 0 ones (0).",
        "Verify the pieces rebuild the number: 3,000 + 200 + 50 + 0 = 3,250. The round trip holds.",
        "Read back for send: 'three thousand — two hundred fifty — comma after the three' — the spoken form the supplier's clerk can re-key with confidence.",
      ],
    },
    {
      title: "Worked example 2 — The invoice rescued (4,307, not 437)",
      setup: "A supplier's invoice arrives showing a line total of 437 pounds. Amara's own worksheet for the same line says 4,307. Compare the two numbers position by position, find where they disagree, and state the size of the discrepancy in plain words.",
      steps: [
        "Count digits first: the invoice shows three digits, the worksheet four — a longer number is bigger, so the two amounts are not near-twins; they are an order apart.",
        "Name the disagreement precisely: the worksheet's 4 thousands has no partner on the invoice; the remaining digits (4 hundreds, 3 tens, 7 ones vs 4 hundreds, 3 tens, 7 ones) agree — the missing piece is exactly the thousands position.",
        "Compute the gap: 4,307 − 437 = 3,870 pounds.",
        "State it in plain words: 'the invoice dropped the thousands digit — we would have been billed three thousand eight hundred seventy pounds less than the goods are worth. The read-back and the position check catch it; query the line before paying.'",
      ],
    },
    {
      title: "Worked example 3 — Two close counts, compared without guessing",
      setup: "Two sacks of spice are counted twice: the morning tally says 1,120 bags, the afternoon recount says 1,102. Which is bigger, by how much, and which positions disagree?",
      steps: [
        "Digit counts tie (4 and 4), so scan left to right: thousands tie (1 = 1), hundreds tie (1 = 1), tens decide: 2 vs 0.",
        "The deciding position says: the morning tally, 1,120, is bigger.",
        "The gap: 1,120 − 1,102 = 18 bags — and the disagreement lives in the tens and ones positions (20 vs 02), exactly where the 18 sits.",
        "Plain words: 'the recounts differ by eighteen bags, in the last two positions — count those two sacks again before blaming the tally.' The position scan did not just rank the numbers; it located the error's home.",
      ],
    },
  ],

};
