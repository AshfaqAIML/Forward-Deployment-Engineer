// Course 2 (fm) — Module 2 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the share verb; the missing factor;
// sharing vs grouping; the forbidden wall).
// Arithmetic in scripts/fm_m2_math_check.py (quotients, remainders, checks).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Division",
    coverTitle: "Division",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 4 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3 — now the repeat verb, mirrored and undone",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 4: Division · FDE Academy",
    intro: {
      para: "The module's fourth week answers the question Chapter 3 left hanging: 96 ÷ 0.85 — the exact break-even, found directly. Division is the repeat verb's mirror: given the product and one factor, find the other — and this chapter owns it as the stall owns it: the share that splits a total fairly (87 rolls among 6 shops), the group that counts the batches (14 days of flour at 3 days each), the long division craft that works any pair, and the remainder's honest decisions (round for what EXISTS, up for what must COVER — Module 1's lesson, now at full strength). And one wall stands at the chapter's edge, the only forbidden operation in arithmetic: division by zero, met with its reason, not just its rule.",
      para2: "Ben's arc reaches its steepest ground and then levels: long division is the module's most procedural craft — a cycle of ask, multiply, subtract, bring down, repeated position by position — and the chapter teaches it as a story told in columns (the shopkeeper's method: 'how many sixes in eighty-seven?'), not as a ritual of arrows. The head-strategies run alongside (the halving road, the friendly-factor road, the chunking that traders do), and the chapter's close chains everything: the break-even computed at last, the per-unit costs that pricing needs, and the fair shares the market's partnerships run on.",
      para3: "Three lessons carry the chapter. Lesson 1 names the verb: dividend, divisor, quotient, remainder; the two directions (sharing and grouping); the missing-factor reframe; and the forbidden wall with its reason. Lesson 2 masters the craft: short division, the long division cycle run by the story-sentence, and decimal quotients that finish the break-even exactly. Lesson 3 builds the head-roads and the chains: chunking, halving, friendly factors; the remainder's decisions; and the per-unit pricing that the business module will scale.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the share — dividend, divisor, quotient, remainder, and the wall's name — is the language of every rate, split, batch count and fair portion the working world computes.",
    workedIntro: "The worked examples run Ben's pricing week to its close: the break-even computed directly (96 ÷ 0.85 — the chapter's promised answer), the fair split of a festival day's takings, and the batch count with its honest remainder deciding the reorder.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the parts of a division: dividend, divisor, quotient, remainder — and read one aloud in story words.",
    "Tell the two directions apart: sharing ('how many each?') and grouping ('how many groups?') — and give a story for each.",
    "Reframe a division as the missing factor: 96 ÷ 0.85 asks 'what times 0.85 makes 96?'",
    "Work short division by one digit, position by position, remainders carried honestly: 5,835 ÷ 6.",
    "Run the long division cycle on two-digit divisors: ask, multiply, subtract, bring down — 87 ÷ 6 = 14 r 3; 96 ÷ 0.85 by the balance move.",
    "Finish divisions into decimals where the story needs exactness: 96 ÷ 0.85 = 112.94 (to 2 dp).",
    "State the two-move check: quotient × divisor + remainder = dividend.",
    "Say why division by zero is forbidden — the no-groups picture and the any-answer collapse — and spot it in formulas.",
    "Use the head-roads: chunking (87 ÷ 6 as 60 + 24 + 3), the halving road (÷ 4 as two halvings), friendly factors (÷ 15 as ÷ 5 ÷ 3).",
    "Decide the remainder's direction by the story's verb: count what exists (round down), must cover (round up), exact (decimal).",
    "Compute per-unit costs (the total ÷ the count) and chain them into pricing decisions.",
  ],

  familiar: {
    paras: [
      "Chapter 3 ended at a wall with a door in it: the stall's day pays from the break-even roll count, 113 by the check (113 × 0.85 = 96.05, just over; 112 × 0.85 = 95.20, under) — but the exact boundary needs the fourth verb: 96 ÷ 0.85. Ben's fourth week opens with Amara writing that expression on the training table and saying: 'Everything on this stall that matters runs through this. Splits, batches, rates, break-evens. The share verb.' The week's work is learning to run it — by hand, by head, and with the remainder's judgement attached.",
      "The verb's two faces show up in the first hour. The festival day's takings — 438 to split among 6 helpers — is SHARING: 'how many does each get?' (73 each, exactly: 6 × 73 = 438 — a clean split, the lucky day). The flour count — 14 days of stock, each batch using 3 days — is GROUPING: 'how many batches?' (4 full batches and 2 days' worth left: 14 ÷ 3 = 4 remainder 2, the countdown chain of Chapter 2 compressed to one line). Same verb, same arithmetic, two different questions — and the story always says which.",
      "And the wall. Ben asks the question every learner asks: 'what is 5 ÷ 0, then?' Amara does not say 'you can't' — she shows: 'Zero groups of what size makes five? No size — no groups is no amount, whatever the size. And the other way: five split into groups of zero — the groups never start.' The equation 0 × ? = 5 has no answer, and that is the whole wall: division by zero is not forbidden by rule but by MEANING — there is nothing there to divide by. The chapter plants the flag and moves on; the machine's error messages and the spreadsheet's #DIV/0! are this wall, wearing costumes.",
    ],
    transition: "We begin with the verb's grammar: the four parts, the two directions, and the question division is really asking.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The share verb: parts, directions, and the missing factor",
      paras: [
        "This lesson names the mirror of Chapter 3. You meet the four parts (dividend, divisor, quotient, remainder), the two directions (sharing and grouping — same arithmetic, different questions), the missing-factor reframe that turns every division into Chapter 3's question backwards, and the forbidden wall — division by zero — met with its reason, so the rule never has to be memorised.",
      ],
      concepts: [
        {
          term: "The share verb — dividend, divisor, quotient, remainder",
          what: "Division SHARES or GROUPS: 87 ÷ 6 = 14 remainder 3. The starting total is the DIVIDEND (87 — what is being shared); the number of shares (or the size of each group) is the DIVISOR (6); the answer is the QUOTIENT (14 — how many each, or how many groups); the leftover is the REMAINDER (3 — what could not make another full share). The four parts fit one sentence: '87 rolls shared among 6 shops: 14 each, 3 left over' — and every division story in the chapter names all four.",
          why: "Because the four names carry the grammar the checks and decisions run on: the two-move check (quotient × divisor + remainder = dividend: 14 × 6 + 3 = 87) uses all four parts by name, and the remainder's DECISIONS (round down for what exists, up for what must cover, into decimals for exact) are decisions about the remainder's meaning in the story. The names also connect the family tree: division is multiplication's mirror exactly as subtraction was addition's — the dividend is the product, the divisor the given factor, the quotient the missing factor. Two mirrors now, and the module's structure complete.",
          where: "Fair splits (wages, shares, portions); batch and pack counts; rates (per-unit costs, per-hour speeds); the break-even boundary; every 'how many each / how many groups' question.",
          connects: "Chapter 3's factors and product, mirrored; Chapter 2's missing-addend reframe, repeated as the missing-factor; Module 1 Chapter 2's honest remainder, now with its full decision kit.",
          how: "Name the four parts of five divisions aloud, each with its story: 87 ÷ 6 = 14 r 3 ('rolls among shops'); 438 ÷ 6 = 72 r 6? — check: 6 × 72 = 432, remainder 6... the honest count: 438 ÷ 6 = 73 exactly (6 × 73 = 438) — the festival split, clean; 14 ÷ 3 = 4 r 2 ('days of flour into batches'); 100 ÷ 7 = 14 r 2 ('a hundred split into sevenths'); 96 ÷ 0.85 = 112 r 0.80? — the preview: 0.85 × 112 = 95.20, remainder 0.80 (not enough for another whole roll's price — the boundary sits at 112 whole rolls plus a fraction, computed exactly in Lesson 2).",
        },
        {
          term: "Sharing and grouping — the two directions",
          what: "Division answers two different questions with one arithmetic. SHARING: the divisor is the NUMBER OF SHARES — '438 among 6 helpers: how many each?' (73 — the total is given, the per-share is asked). GROUPING: the divisor is the SIZE OF EACH GROUP — '14 days into batches of 3: how many batches?' (4 remainder 2 — the total is given, the count of groups is asked). The distinction is the story's, not the arithmetic's: both compute 438 ÷ 6 or 14 ÷ 3 by the same method — but the QUOTIENT means different things (an amount each vs a count of groups), and the REMAINDER means different things (unshared leftovers vs a part-group that cannot run).",
          why: "Because the direction determines the decision: a sharing remainder of 3 rolls (87 among 6) is 'three left on the tray' — count what exists; a grouping remainder of 2 days (14 into 3s) is 'a batch that cannot run' — and the reorder question reads it. The two questions also preview where each flavour lives: recipes and wages (per-item: sharing), packing and scheduling (batch counts: grouping) — and the direction test ('which number is given: the shares or the size?') is the same givens-and-ask discipline that Chapter 1 of Module 1 installed for the 'each' trap.",
          where: "Sharing: wages, portions, allocations, per-unit costs. Grouping: bags, batches, buses, print runs, capacity plans.",
          connects: "Module 1 Chapter 2's sharing/grouping pair, now with the full craft; the direction test extends the 'each' direction test; Chapter 5's factors will make the grouping counts systematic (which numbers divide cleanly).",
          how: "Give both readings of two divisions, all four parts named in each: 87 ÷ 6 — sharing: 'six shops, 14 rolls each, 3 unshared'; grouping: 'bags of 6, 14 full bags, 3 loose rolls.' 14 ÷ 3 — sharing: 'three kitchens, 4 days each, 2 undistributed'; grouping: 'batches of 3 days, 4 full batches, 2 spare days.' Say the direction test once: 'is the divisor the NUMBER of shares, or the SIZE of groups? The story says.'",
        },
        {
          term: "The missing factor — division's true question",
          what: "Every division is a multiplication questioned backwards: 96 ÷ 0.85 asks 'what FACTOR times 0.85 makes 96?' — and the answer (112.94..., the exact break-even) is the missing factor. The reframe is exact: dividend = product, divisor = given factor, quotient = missing factor, and the two-move check IS the reframe run forward (112.94 × 0.85 ≈ 96 ✓). The reframe also powers estimation: 96 ÷ 0.85 ≈ 96 ÷ 0.8... the friendly road: 0.85 × 100 = 85, and 96 is a bit more — so the answer is a bit more than 100: about 110-115, narrowed in the working.",
          why: "Because the reframe converts division from 'the hardest operation' into 'multiplication, read backwards' — and every road of the chapter is the better for it: the head-roads ask 'what times the divisor gets near the dividend?' (the chunking question), the long division cycle asks it position by position (the story-sentence of Lesson 2), and the decimal finishes ask it one place further (0.80 more ÷ 0.85 — the fraction of a roll). The reframe is also the algebra course's second template: 'solve 0.85x = 96' IS this division, lettered — and the learner who owns the missing factor owns the template before the letters arrive.",
          where: "Every rate question (per-unit cost: 'unit price times what makes the total?'); the break-even boundary; any 'find the other factor' problem in the course ahead.",
          connects: "Chapter 2's missing addend, repeated one level up; Chapter 3's factors, queried backwards; Stage 3's equation-solving is this reframe wearing letters.",
          how: "Ask four divisions as missing factors, then estimate by friendly multiples: 96 ÷ 0.85 — 'what times 0.85 makes 96? 0.85 × 100 = 85; 0.85 × 110 = 93.50; 0.85 × 115 = 97.75 — the answer sits between 110 and 115, nearer 113.' 438 ÷ 6 — '6 × 70 = 420, 6 × 73 = 438: exactly 73.' 14 ÷ 3 — '3 × 4 = 12, 3 × 5 = 15: 4 and a bit — 4 r 2.' 5,835 ÷ 6 — '6 × 900 = 5,400; 6 × 970 = 5,820: about 970.'",
        },
        {
          term: "The forbidden wall — division by zero, and its reason",
          what: "Division by zero is undefined — the only forbidden operation in arithmetic — and the reason is meaning, not rule. Two pictures: SHARING by zero ('5 rolls among 0 shops: how many each?') — there are no shops, so the question hands out nothing to no one: no answer exists. GROUPING by zero ('5 rolls into bags of 0: how many bags?') — the bags hold nothing, so no number of them ever reaches 5: no answer again. The mirror makes it precise: 5 ÷ 0 asks 'what factor times 0 makes 5?' — and 0 × anything = 0 (the annihilator, Chapter 3), so NO factor makes 5. The question has no answer, and a question with no answer is not answered by inventing one; it is refused.",
          why: "Because the wall is where mathematics says 'this operation has no meaning here,' and learners who meet only the rule ('don't divide by zero') meet it as arbitrary authority — while learners who meet the reason meet it as sense: the annihilator kills the mirror. The wall also lives everywhere in the working world: the spreadsheet's #DIV/0!, the program's 'division by zero' crash, the average of an empty list — every one is this chapter's wall, wearing a costume, and the FDE's formulas are guarded against it (the 'if count = 0' checks that production code runs). One more honest note: 0 ÷ 5 IS defined (zero shared among five: nothing each — quotient 0); the wall is only when ZERO is the DIVISOR. The wall has one door, and it is one-way.",
          where: "Spreadsheet errors (#DIV/0!); program crashes; averages of empty sets; any formula with a variable divisor — the wall checked before the compute.",
          connects: "Chapter 3's annihilator (0 × anything = 0) is the wall's foundation; the machine's error handling is the wall, wired; Chapter 8's estimation guards quotients' sizes, and the wall guards their existence.",
          how: "Walk the wall once, both pictures: '5 ÷ 0 — among zero shops: nothing is handed to no one: no answer. Into bags of zero: the bags never fill: no answer. The mirror: what times 0 makes 5? The annihilator says nothing does.' Then the one-way door: '0 ÷ 5 = 0 — nothing shared among five is nothing each: defined.' Then the costume check: 'what does the sheet show when a formula divides by an empty cell? #DIV/0! — the wall, named by software.'",
        },
      ],
      figure: {
        file: "fm_m2_ch4_fig1_share.png",
        caption: "Figure 2.10 — The share verb: the four parts named on 87 ÷ 6 = 14 r 3 (dividend, divisor, quotient, remainder, each with its story role); the two directions drawn — sharing (6 shops, 14 each, 3 over) against grouping (bags of 6, 14 bags, 3 loose); the missing-factor mirror (96 ÷ 0.85 asks 'what times 0.85 makes 96?'); and the forbidden wall with its reason (0 × ? = 5 has no answer — the annihilator).",
        reading: [
          "Reading the picture: the top panel names the four parts on the drill division — 87 ÷ 6 = 14 r 3 — with the story roles attached (the rolls, the shops, the shares, the tray's leftovers). The two-move check written beneath: 14 × 6 + 3 = 87 — all four parts in one sentence.",
          "Read the middle panels as the two directions on one number: the sharing picture (six shops, the arrows handing 14 to each, three rolls left on the tray) beside the grouping picture (fourteen bags of six, three loose rolls) — same arithmetic, and the caption: 'the story says which; the quotient means a different thing in each.'",
          "Use the bottom panels as the mirror and the wall: the missing-factor diagram (0.85 × ? = 96, the break-even bracketed between 112 and 113 by Chapter 3's checks) and the wall drawn as a genuine wall with its reason printed on it ('what times zero makes five? NOTHING — the annihilator') and its one-way door marked (0 ÷ 5 = 0 is fine; 5 ÷ 0 is refused). The wall has a reason, and the learner has now met it.",
        ],
      },
      exercise: {
        title: "Exercise — The grammar, the directions, the wall",
        task: "Part one: name the four parts of 14 ÷ 3 = 4 r 2 in story words, and run the two-move check. Part two: give both readings (sharing and grouping) of 100 ÷ 7, remainders included. Part three: the wall, both pictures and the mirror — and the one-way door (0 ÷ 7 vs 7 ÷ 0).",
        hint: "Parts: dividend 14 (the days), divisor 3 (the batch size), quotient 4 (full batches), remainder 2 (spare days); check 4 × 3 + 2 = 14. Readings of 100 ÷ 7 = 14 r 2: sharing — 'seven shares, 14 each, 2 unshared'; grouping — 'groups of 7, 14 groups, 2 left.' Wall: among zero — no answer; groups of zero — no answer; mirror: 0 × ? = 7, nothing. Door: 0 ÷ 7 = 0 (defined); 7 ÷ 0 (refused).",
        solution: [
          "The parts, in story words: dividend 14 — the days of flour, what is being shared; divisor 3 — the batch size, what each group takes; quotient 4 — the full batches; remainder 2 — the spare days that cannot run. Check: 4 × 3 + 2 = 14 ✓ — the two-move check using all four parts.",
          "Both readings of 100 ÷ 7 = 14 r 2: SHARING — 'a hundred shared among seven: 14 each, 2 unshared' (the quotient is an amount per share). GROUPING — 'a hundred into groups of seven: 14 groups, 2 left over' (the quotient is a count of groups). Same arithmetic; the story's direction test — 'is seven the NUMBER of shares or the SIZE of groups?' — tells which meaning attaches.",
          "The wall: sharing picture — '7 among 0 shares: nothing is handed to no one: no answer exists.' Grouping picture — '7 into groups of 0: the groups hold nothing, so no count of them reaches 7: no answer.' The mirror: 7 ÷ 0 asks 'what times 0 makes 7?' — and the annihilator (0 × anything = 0) says nothing does. The one-way door: 0 ÷ 7 = 0 (defined — nothing shared among seven is nothing each); 7 ÷ 0 is refused. The wall is the divisor's alone.",
        ],
      },
    },
  ],

};
