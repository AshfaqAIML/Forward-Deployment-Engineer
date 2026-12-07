// Course 2 (fm) — Module 1 Chapter 7 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the columns, the point's mirror and the greetings. The first is the position trick with the dissection and the placeholder's wall. The second is the decimal point's two-directional system, money's coins-as-columns, and the ladder deepened. The third is the rounding rule, the two directions, the precision statements, and the module's seven crafts gathered.",
    figures: [
      { number: "Figure 1.19", ref: "Lesson 1", note: "The position trick (4,307's digits valued by column; ten-times arrows); the dissection dealt and rebuilt; the placeholder's wall (407 → 47: 360 lost; 007 = costume); the periods — 2,400,000 read, the K/M note." },
      { number: "Figure 1.20", ref: "Lesson 2", note: "The mirror line (leftward ten-times, rightward ten-tenths; 3.25 dissected); money's home (£4.85 as coins-in-columns; the two-place convention); the ladder deepened (4,307 vs 4,388 — the tens; 0.3 vs 0.299 — 'more digits never wins')." },
      { number: "Figure 1.21", ref: "Lesson 3", note: "The rounding rule (deciding digits named; the line's snap-to-nearer); the directions (cover vs fair, named on every greeting); the precision statements ('the statement is the honesty'); the module's seven crafts, gathered." },
    ],
    tables: [
      "One table supports this chapter: the greeting record in Guided practice (the value / the precision / the deciding digit / the rounded result / the direction and statement) — the rounding craft, receipted on your own numbers.",
    ],
  },

  practical: [
    "Dissect three numbers from your week (a price, a count, a big figure): each taken apart by places, read aloud, rebuilt as the check.",
    "The period-drill: read three big numbers aloud (populations, view-counts, sales figures), and write two from words — zeros' seats held, both directions fluent.",
    "The erase-test on five zeros met in the wild (prices, codes, figures): load-bearing or costume, one second each, the sentence spoken.",
    "Greet one measured value at three precisions daily (a length, a time, a sum): nearest, tenth, whole — each with its precision-statement, one of them deliberately to cover.",
    "Close the module personally: the seven working verbs on one page, each with a real number from your week worked by that chapter's craft.",
  ],

  mistakes: [
    { mistake: "The digit-name read: '4,307' read as 'four-three-oh-seven' — digits named, value unheard.", why: "The costume is read symbol-by-symbol instead of by places: each digit named, no column's value attached. The reader can say the number but cannot hear it — and the dissection (four THOUSANDS, three HUNDREDS) never happens, leaving place-value unpractised behind a fluent-sounding surface.", fix: "The dissection-drill, once per big number met: silently take it apart (4,000 + 300 + 0 + 7), then read by places ('four thousand, three hundred and seven'). The drill takes five seconds and converts every met number into place-value practice — the fluency that Module 2's column arithmetic will demand." },
    { mistake: "The tidied zero: 2,050 written as 205 — 'the zero adds nothing.'", why: "The placeholder's job is invisible at a glance: the 0 contributes 0 to the value, so it reads as removable — but it holds the hundreds' seat, and its removal collapses the number tenfold. The Chapter 2 lesson, forgotten at scale.", fix: "The erase-test, run on every suspicious zero: erase it — 2,050 → 205: the value changed by 1,845: LOAD-BEARING, restore it. Interior and point-left zeros hold seats; leading and point-right-trailing wear costume — and the one-second test sorts every zero ever met." },
    { mistake: "The always-up rounder: every rounding rounds up 'to be safe.'", why: "Cover-rounding is over-generalised: the direction that serves orders (must not fall short) is applied to reports and comparisons (where the NEARER value is the honest representative). The result: systematically inflated reports ('about 4,400' for 4,307 — 93 high, when 4,300 is 7 away) — a small bias that compounds across a hundred figures into a big one.", fix: "The direction-question before every rounding: 'does this number NEED to cover (an order, a promise, a stock), or does it need to REPRESENT (a report, a comparison, a headline)?' Cover: round up, and say 'to cover'. Represent: round to the nearer, and say 'nearest'. The question takes a second; the bias it prevents is permanent." },
    { mistake: "The bare rounding: 'about 4,300' with no precision stated.", why: "The precision is in the rounder's head ('to the nearest hundred, obviously') and never written — but the reader cannot read heads: is 'about 4,300' the nearest hundred (4,250-4,349), the nearest thousand (3,500-4,499), or a wilder guess? The same digits carry very different honesty.", fix: "The statement, attached always: '≈ 4,300, to the nearest hundred' — three words that complete the greeting. The rule: no rounded number travels without its precision (and its direction, when cover) — the statement is the honesty, and the reader's trust is built on it." },
    { mistake: "The place-skip in comparison: 0.299 judged bigger than 0.3 '— more digits.'", why: "The length-instinct again, now on the decimal side: three digits read as more value than one. But the places SHRINK rightward: the tenths decide first (3 vs 2), and the 99 thousandths — worth less than a tenth together — can never appeal the tenths' verdict.", fix: "The ladder, aligned at the point: compare column by column from the left — 0.3 vs 0.299: tenths: 3 beats 2: done, 0.3 greater. 'First difference rules; more digits never wins' — the one sentence that retires the length-instinct on both sides of the point." },
    { mistake: "The midpoint muddle: '2.25 to the nearest tenth — it's exactly halfway, so... 2.2? 2.3? either?'", why: "The exactly-halfway case (the deciding digit is 5, with nothing after) is genuinely ambiguous by distance — 2.25 is exactly as near 2.2 as 2.3 — and the rule's reason ('nearer') cannot settle it. The learner stalls, or flips a coin, or decides 'down' because '5 is small.'", fix: "The convention, stated plainly: the world AGREED that the halfway case rounds UP — 2.25 → 2.3 — not because up is nearer (it is not: it is equidistant), but because a shared rule beats case-by-case coin-flips. '5 and up rounds up' includes the exactly-5; the convention is the tie-breaker; and knowing it is a convention (not a truth) frees the learner from demanding a reason that does not exist." },
  ],

  guided: [
    {
      title: "Activity 1 — One number, fully dressed (10 minutes)",
      text: "Take one real number from your week (a takings figure, a measurement, a count over a thousand) and process it completely: dissected by places, read aloud, greeted at three precisions (each with its deciding digit named and its statement attached) — one of the three deliberately to cover.",
      tableNote: "Table 1 — My number, dressed",
      headers: ["The step", "The working", "The result"],
      widths: [30, 42, 28],
      rows: [
        ["(the dissection)", "(4,000 + 300 + 0 + 7-style)", "( )"],
        ["(the reading)", "(by places, aloud)", "( )"],
        ["(greeting 1: nearest)", "(deciding digit: )", "≈ ( ), nearest ( )"],
        ["(greeting 2: finer)", "(deciding digit: )", "≈ ( ), nearest ( )"],
        ["(greeting 3: to cover)", "(direction deliberate)", "order ( ), to cover"],
      ],
      tableAfter: "Read the finished table as one number fully served: anatomy, reading, three greetings — precision named, direction named, honesty attached. The chapter's craft, complete on your own figure.",
    },
    {
      title: "Activity 2 — The zero-audit (10 minutes)",
      text: "Collect five numbers from your paperwork with zeros in them (prices, codes, big figures) and run the erase-test on each zero: load-bearing or costume, the sentence spoken. Close with the tally: how much value do the load-bearing zeros of your five numbers hold, in total?",
    },
    {
      title: "Activity 3 — The greeting record (15 minutes, the module's closing artifact)",
      text: "Collect five real values from your week (a measurement, a sum, a count, a time, a big figure) and greet each twice — once fair (nearest, stated), once with intent (cover or a chosen scale, stated). Close the record with the module's page: the seven working verbs, one line each, a real number worked by each craft.",
      tableNote: "Table 2 — My greeting record (the module's diploma)",
      headers: ["The value", "Greeting 1 (fair)", "Greeting 2 (with intent)", "The statements"],
      widths: [20, 26, 28, 26],
      rows: [
        ["(my value 1)", "≈ ( ), nearest ( )", "( ) to cover / at scale", "( )"],
        ["(my value 2)", "( )", "( )", "( )"],
        ["(my value 3)", "( )", "( )", "( )"],
        ["(my value 4)", "( )", "( )", "( )"],
        ["(my value 5)", "( )", "( )", "( )"],
        ["(the module's seven verbs)", "count · record · walk · place · claim · sort-and-range · dress-and-greet", "", ""],
      ],
      tableAfter: "Keep the finished record: five values, ten greetings, every statement attached — and the seven verbs beneath, the module's crafts made permanent. Module 2 sets the columns in motion: the four operations, the carry and the borrow, the honest remainder — the place-value system you now own, at work.",
    },
  ],

};
