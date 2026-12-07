// Course 2 (fm) — Module 1 Chapter 2 content, part C: Lesson 3
// (multiplication as repeated groups; division — sharing and grouping;
// the honest remainder) + the chapter's worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Repeat and share: multiplication, division, and the honest remainder",
      paras: [
        "Joining and removing are owned; this lesson completes the four. Multiplication is taught as addition's shortcut for equal groups (with its own carries), division as multiplication's reverse in two flavours — sharing (how many does each get?) and grouping (how many groups?) — and the remainder is kept honest throughout: it is named, used, and never quietly discarded.",
      ],
      concepts: [
        {
          term: "Multiplication — repeated equal groups, worked by position",
          what: "Multiplication answers 'how many in several equal groups?': 6 crates of 24 is 24 + 24 + 24 + 24 + 24 + 24, written shortly as 6 × 24 = 144. By hand, a multi-digit number times a one-digit number works position by position from the right, carrying exactly as addition does: 6 × 4 = 24 (write 4, carry 2); 6 × 2 = 12, plus the carried 2 = 14 (write 14): 144. The carry is the same ladder exchange as before — the 2 carried from the ones column means two TENS (because 6 × 4 = 24 ones = 2 tens + 4 ones).",
          why: "Because the repeat-verb is everywhere a business is: crates, trays, price-per-item, hours-per-day. And because the position-by-position method generalises: once 6 × 24 is comfortable, 6 × 2.40 (money) and 12 × 24 (two-digit multiplier, built as two partial products added) are the same skill wearing new clothes. The shortcut view also explains why multiplication is commutative (6 × 24 = 24 × 6: six twenties-four or twenty-four sixes — the same array of rolls, turned): two routes to one product, and a free self-check.",
          how: "Work two products in writing, saying the carries: 6 × 24 — ones: 6 × 4 = 24 ('two tens up, four stay'); tens: 6 × 2 = 12, + 2 = 14; answer 144. Then 12 × 24 as partial products: 2 × 24 = 48 and 10 × 24 = 240, joined: 240 + 48 = 288 (twelve crates would be 288 rolls' worth). Estimate first both times: 6 × 25 = 150; 10 × 24 = 240 plus a bit — right-sized.",
          where: "Crates and trays; price × quantity on every invoice; hours × rate on every wage slip; rows × columns in every table (Course 1's spreadsheets).",
          connects: "Division (next concept) is this in reverse; Chapter 3's order rule multiplies before it adds; Chapter 6's money multiplication (6 × 2.40) reuses the carries exactly; Chapter 7's powers are multiplication repeated (10 × 10 × 10).",
        },
        {
          term: "Division — sharing and grouping, one operation, two questions",
          what: "Division answers two different questions with one operation. SHARING: '87 rolls shared equally among 6 shops — how many per shop?' (14 each, remainder 3: 6 × 14 = 84, and 87 − 84 = 3 cannot make another whole share). GROUPING: '87 rolls into bags of 6 — how many bags?' (14 bags, remainder 3 rolls left over). The numbers are identical (87 ÷ 6 = 14 r 3); the story's DIRECTION differs — sharing asks 'how many each?', grouping asks 'how many groups?' Both are checked by reversing: quotient × divisor + remainder must rebuild the total (14 × 6 + 3 = 84 + 3 = 87).",
          why: "Because the two questions feel different to beginners ('divided among' vs 'divided into groups of'), and naming both as division — with the story direction stated — removes the last guessing ground. The reverse check (multiply back, add the remainder) is division's proof, and it is the check the till, the recipe and the delivery route all run. And the sharing/grouping pair previews where each flavour lives: recipes and wages (per-item: sharing), packing and routing (batch counts: grouping).",
          how: "Answer both question-flavours for the same numbers: '87 rolls among 6 shops' — 14 each, 3 left over (sharing). '87 rolls into bags of 6' — 14 bags, 3 loose rolls (grouping). Then the check, both times: 14 × 6 = 84, 84 + 3 = 87. Say the direction sentence aloud for each: 'how many EACH' vs 'how many GROUPS.'",
          where: "Sharing: wages, recipes, portions, per-shop allocation. Grouping: bags, bundles, crates, bus loads, print runs.",
          connects: "Multiplication is division's reverse and its check; Chapter 5's fractions arrive exactly where division leaves a non-zero remainder (3 leftover rolls = half a bag = the fraction 3/6, simplified next chapter's way); the platform's fm-1 live lesson runs this exact 144 − 57 then 87 ÷ 6 story.",
        },
        {
          term: "The honest remainder — named, used, never discarded",
          what: "When division does not come out even, the remainder is a FACT about the world, and the chapter's discipline is to treat it honestly: name it (3 rolls), say what it means (three rolls cannot make another full bag of 6), and — when the story demands a DECISION — use the right rounding direction: the courier carrying 250 flyers in bundles of 8 delivers 31 bundles (248 flyers), and 2 flyers stay in the bag — you do not deliver '31.25 bundles'; but the shop needing 250 gift bags that come in packs of 8 must BUY 32 packs (256 bags), because 31 packs (248) would leave two customers without — the remainder, rounded UP. Same arithmetic, opposite decisions, both honest because the remainder was read, not dropped.",
          why: "Because 'just ignore the remainder' is where beginner arithmetic quietly stops telling the truth: the remainder is often the answer's whole point (the leftover rolls ARE the day's last question; the two extra packs ARE the budget's line item). The two decisions have names in the working world: round toward what you HAVE when counting what exists (31 bundles, 2 flyers over), round toward what you NEED when buying what must cover (32 packs). Choosing the direction is a judgement about the story — and the judgement is exactly what an FDE's spreadsheet must encode.",
          how: "Run both decisions on one number: 250 ÷ 8 = 31 remainder 2. Delivery story: '31 complete bundles, 2 flyers stay in the bag' (have-counting: round down). Purchase story: '250 gift bags needed, packs of 8 → buy 32 packs (256), 6 spare' (need-counting: round up). Then say the rule aloud: 'the story's verb — deliver vs must cover — chooses the direction; the arithmetic just states the remainder.'",
          where: "Bags, bundles, packs, bus seats, print runs, server capacity — every 'how many wholes, and what about the leftovers?' question.",
          connects: "Chapter 5 turns remainders into fractions (the honest in-between answer: 31 1/4 bundles); Chapter 6 turns them into decimals (31.25); Chapter 7's rounding rule (5-up, 4-down) is the NEUTRAL version, for when the story has no have/need verb.",
        },
        {
          term: "Two-step stories — operations in sequence",
          what: "Real stories chain operations: the afternoon bags ran SUBTRACT then DIVIDE (144 − 57 = 87, then 87 ÷ 6 = 14 r 3), and the wage story runs MULTIPLY then ADD (6 hours at 12.50 plus 2 overtime hours at 18.75: 6 × 12.50 = 75.00, 2 × 18.75 = 37.50, total 112.50). The discipline for chains: one step per line, the intermediate result NAMED (87 = rolls remaining), and the second step built on the named result — never on a mental scratchpad. Each line is its own little estimate-compute-verify.",
          why: "Because multi-step stories are where beginners lose the thread: the numbers blur, the steps reorder in memory, and the final answer borrows from a half-remembered intermediate. Writing the named intermediate ('remaining: 87') externalises the thread — the paper holds the state, the head holds only the current step. And the platform's own exercise (fm-1's afternoon bags) is a two-step story, so the discipline directly transfers: the trace table in Guided practice is this habit's paper form.",
          how: "Work the wage story in three named lines: 'regular: 6 × 12.50 = 75.00' / 'overtime: 2 × 18.75 = 37.50' / 'total: 75.00 + 37.50 = 112.50.' Then the bags story in two: 'remaining: 144 − 57 = 87' / 'bags: 87 ÷ 6 = 14 r 3.' Every line named, every line's result written — the story reads back as arithmetic.",
          where: "Every word problem with more than one question; every budget with sections; every recipe scaled and then costed.",
          connects: "Chapter 3's order of operations is the RULE for writing such chains in one line (brackets, then × ÷, then + −); the trace table here is its hand-worked form.",
        },
      ],
      figure: {
        file: "fm_m1_ch2_fig3_division.png",
        caption: "Figure 2.3 — Division's two directions and the honest remainder: 87 rolls shared among 6 shops (14 each, 3 over) versus grouped into bags of 6 (14 bags, 3 loose), the reverse check 14 × 6 + 3 = 87 beneath, and the two rounding decisions (deliver: round down; must cover: round up) in the bottom strip.",
        reading: [
          "Reading the picture: the top two panels are the same division wearing two stories — left, sharing (6 shops, 14 rolls each, the 3 remainder drawn apart); right, grouping (bags of 6, 14 bags, the 3 loose rolls beside the stack). Same numbers, different direction questions: 'how many EACH' vs 'how many GROUPS.'",
          "Read the middle band as the proof: the quotient rebuilt by multiplication, the remainder added back — 14 × 6 = 84, 84 + 3 = 87. Division is the only operation whose reverse check needs TWO moves (undo the sharing, return the leftovers); the band shows both.",
          "Use the bottom strip as the decision rule: 'deliver' stories count what exists (31 bundles, 2 flyers stay — round down); 'must cover' stories buy what suffices (32 packs, 6 spare — round up). The verb chooses the direction; the remainder is always named first.",
        ],
      },
      exercise: {
        title: "Exercise — The afternoon bags, end to end",
        task: "Part one: run the two-step story with named lines — 144 baked, 57 sold by noon, bags of 6 in the afternoon. Part two: state the remainder's meaning in the grouping story, and what it would mean if the question were 'shared among 6 shops.' Part three: the courier has 250 flyers in bundles of 8 — how many bundles delivered, how many flyers stay? And if the shop must cover 250 gift bags from packs of 8, how many packs are bought?",
        hint: "Named lines: remaining 144 − 57 = 87; bags 87 ÷ 6 = 14 r 3. Grouping: 3 loose rolls. Sharing: 3 rolls left over after 14 each. Courier: 250 ÷ 8 = 31 r 2 (31 delivered, 2 stay). Purchase: 31 packs = 248 is short — buy 32.",
        solution: [
          "The two-step story, named: 'remaining: 144 − 57 = 87 rolls' (estimate 140 − 60 = 80 — close); 'bags: 87 ÷ 6 = 14 bags, remainder 3' (estimate 90 ÷ 6 = 15 — close). The customer can buy 14 bags.",
          "The remainder's two meanings: GROUPING ('bags of 6') — 3 rolls stay loose on the tray, not enough for a 15th bag. SHARING ('among 6 shops') — each shop takes 14 and 3 rolls are left unshared. Same arithmetic, same 3, two different stories' leftovers — both honest because the remainder is named.",
          "The courier and the purchase: 250 ÷ 8 = 31 remainder 2 (check: 31 × 8 = 248, + 2 = 250). Delivery story — 31 complete bundles go out, 2 flyers stay in the bag. Purchase story — 31 packs hold 248 bags, two short of 250, so the shop BUYS 32 packs (256 bags, 6 spare). The direction was chosen by the verbs: deliver (have) rounds down; must cover (need) rounds up.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — The day's till, joined in columns",
      setup: "At close, the till holds 31.30 in notes, 12.50 in silver, 4.20 in coppers. The float that opened the day was 20.00. What is the day's take?",
      steps: [
        "Estimate first: round to 31 + 13 + 4 = 48 in the till; the take is the till minus the 20 float, so roughly 28.",
        "Join the columns, points aligned: hundredths 0 + 0 + 0 = 0; tenths 2 + 5 + 3 = 10 (write 0, carry 1); ones 4 + 2 + 1 + 1 = 8; tens 3 — the till holds 48.00.",
        "Remove the float: 48.00 − 20.00 = 28.00. Answer, compared to the estimate: 'about 28, exact 28.00 — right-sized.'",
        "Reverse-check the join: 48.00 − 31.30 = 16.70, and 16.70 = 12.50 + 4.20. The columns survive the reversal; the take is 28.00.",
      ],
    },
    {
      title: "Worked example 2 — The crate order, multiplied by position",
      setup: "The supplier quotes flour in crates of 24 rolls' worth. Amara wants 6 crates now and plans a 12-crate week. What are the two totals?",
      steps: [
        "Estimate: 6 crates ≈ 6 × 25 = 150; 12 crates ≈ 12 × 25 = 300 (twice the first — a free cross-check between the two answers).",
        "Work 6 × 24 by position: ones 6 × 4 = 24 (write 4, carry 2 tens); tens 6 × 2 = 12, plus 2 = 14. Product: 144 rolls' worth.",
        "Work 12 × 24 as partial products: 2 × 24 = 48 and 10 × 24 = 240; join them: 240 + 48 = 288 rolls' worth for the week.",
        "Cross-check: 288 is exactly 2 × 144 (two six-crate orders), matching the doubling estimate. Both products verified two ways — by estimation and by structure.",
      ],
    },
    {
      title: "Worked example 3 — The bundle run, remainder read honestly",
      setup: "A courier carries 250 flyers and delivers them to shops in bundles of 8. How many complete bundles go out, how many flyers stay, and how would the answer change if the shop must instead COVER 250 gift bags that come in packs of 8?",
      steps: [
        "Estimate: 250 ÷ 8 ≈ 250 ÷ 10 = 25 — but bundles of 8 are bigger than tens, so expect MORE than 25: about 30.",
        "Divide: 8 × 30 = 240, remainder 10 — one more bundle fits: 8 × 31 = 248, remainder 2. So 31 complete bundles (248 flyers), 2 flyers stay in the bag.",
        "Reverse-check: 31 × 8 = 248, and 248 + 2 = 250. The division is proved.",
        "The purchase turn: 31 packs hold 248 bags — two shops' worth short of 250 — so the shop buys 32 packs (256 bags, 6 spare). Deliver rounds down (count what exists); must-cover rounds up (buy what suffices). The remainder was named first, and the verb chose the direction.",
      ],
    },
  ],

};
