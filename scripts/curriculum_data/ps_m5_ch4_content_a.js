// Course 5 (ps) — Module 5 Chapter 4 content, part A: meta, objectives,
// familiar example, Lesson 1 (the fence before the number).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Estimating Before Calculating",
    coverTitle: "Estimating Before Calculating",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 5 Chapter 3 — the round-number wish, made honest",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 4: Estimating Before Calculating · FDE Academy",
    intro: {
      para: "Chapter 3 carded the round-number wish — rounding toward the answer you want — and stamped its antidote: walls round away from wishes, toward the danger. This chapter builds the whole honest discipline that the wish was counterfeiting: ESTIMATION, the craft of knowing the rough answer BEFORE the exact one is computed. Where a check walks a road back to an answer that exists, an estimate builds a fence BEFORE the answer exists — and any exact answer that lands outside the fence is caught at the moment of its birth, not after it has paid a visit to the world.",
      para2: "The stall meets the fence on bill day. The festival order runs to three lines — rolls 144 coins, buns 192 coins, juice 72 coins — and Mr. Osei's cousin, quoting for a rival bakery, waves a lazy hand: 'about 300 for the lot.' The old Ben would have reached for the pen and started adding exact numbers; the new Ben writes one estimate line first: rolls run near 150, buns near 190, juice near 70 — near 150 + 190 + 70 = 410 coins, call it about 400. The quote of about 300 lands OUTSIDE the fence, below its floor, before any exact arithmetic has been done — and the exact total, 144 + 192 + 72 = 408, will land inside the fence like a fence post's twin. The quote was not a little wrong; it was a hundred coins wrong, and the fence caught it in one line.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the fence itself: what an estimate is, why it must be written BEFORE the exact work, and the three-line move — estimate, exact, compare — that makes every answer self-checking at birth. Lesson 2 builds the fence's materials: easy numbers, the front-end road, and the anchor side, with the size word that tells a coin problem from a purse problem. Lesson 3 teaches the direction discipline — round toward the danger, never toward the wish — and hangs the ESTIMATE BOX on the check page as its fourth element.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the estimate, the fence, and rounding toward the danger — because a rough answer built honestly catches wrong exact answers for the rest of its life.",
    workedIntro: "The worked examples run three fenced mornings: the festival bill, estimated at about 400 and caught being 408; the quoted number, a hundred coins outside the fence before any arithmetic ran; and the thirty-seven-crate wall — an estimate walked until it BECAME a rule.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what an estimate is: the rough answer, built from easy numbers, written BEFORE the exact one is computed.",
    "Say why written-before is the whole power: an estimate written after the exact work is dragged toward it — hope wearing a fence's coat.",
    "Run the three-line move: estimate line, exact line, compare line — every answer self-checking at birth.",
    "Build easy numbers: round 144 to about 150, 192 to about 190, 72 to about 70 — and add what is easy, not what is exact.",
    "Run the front-end road: take the front digits and count them first — 63 + 96 + 72 fenced at about 230.",
    "Read the anchor side: is the answer more or less than yesterday's, and by roughly how much — the cheapest fence there is.",
    "Say the size word: is this a coin problem, a purse problem or a bank problem — tens, hundreds, or thousands.",
    "Round toward the danger: at a wall, round the load UP; at a floor, round the need UP — the wish rounds the other way.",
    "Fence other people's numbers too: a quote, a price, a promised time — the estimate box checks claims as well as answers.",
    "Walk an estimate into a rule: how the fence 'between 35 and 40 crates' walked to the exact rule of at most 37 crates on a 300-kilogram wall.",
    "Keep the estimate box: the check page's fourth element — one line before every exact answer, forever after.",
  ],

  familiar: {
    paras: [
      "Bill day, and Mr. Osei's cousin has brought his bakery's quote to the festival table. 'Three hundred for the lot,' he says, 'about three hundred' — and the stall's own exact numbers are still three additions away from existing. Ben, warm from the trap deck, hears the word 'about' and feels Chapter 3's wish-antenna rise: about, spoken in front of a price. But the honest answer to the wish is not suspicion — it is a FENCE, and a fence needs building, so he builds one on the back of the order slip: rolls run about 150 (the card says 144, and 144 sits near 150), buns about 190 (192, near 190), juice about 70 (72, near 70); so the lot runs near 150 + 190 + 70 = 410 — call it about 400 coins.",
      "'About four hundred,' says Ben, 'and your card says about three hundred — one of those numbers is a hundred coins adrift, and my fence says it is not mine.' The cousin re-counts his own quote and finds his pen forgot the juice line — twice 72, once the whole order: his honest total was 144 + 192 + 72 = 408, and 'about 300' was the wish's cousin doing arithmetic. The fence caught a hundred-coin error in one estimated line, before a single exact sum was run — and this is the chapter's whole promise: the exact answer took a minute; the fence took ten seconds; and the fence was working the whole time the exact answer was still being born.",
      "Amara, signing the order, writes the chapter's law on the slip's corner: ESTIMATE FIRST, CALCULATE SECOND, COMPARE THIRD. 'The old market hands do this without knowing its name,' she says. 'The fishmonger hears six kilos at forty a kilo and says that is about two hundred and forty, so no surprises when the slip says 236 — the fence is up before the arithmetic starts, and a wrong slip rings against it like a coin on a counter.' Dee, told the story, nods: 'We call it a sanity check, but it is the same fence — a dashboard number lands and the first question is not is it exactly right but is it even the right SIZE — because in our world, as in yours, the wrong size is caught in one second and the wrong digit takes an afternoon.'",
    ],
    transition: "We begin where every fence begins: with the estimate itself — what it is, and why its power lives in its order.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The fence before the number: estimate first",
      paras: [
        "This lesson builds the fence. What an estimate is, why it must be written before the exact work exists, and the three-line move that makes every answer self-checking at birth. The festival bill is the specimen the whole chapter keeps returning to.",
      ],
      concepts: [
        {
          term: "The estimate — the rough answer, built first",
          what: "AN ESTIMATE is the rough answer, built deliberately from easy numbers before any exact work is run. The festival bill's fence: rolls about 150 (from 144), buns about 190 (from 192), juice about 70 (from 72) — a total near 150 + 190 + 70 = 410, called about 400. The estimate is not a smaller version of the exact answer; it is a DIFFERENT KIND of object — a size, a region, a neighbourhood the exact answer must move into — and it is built from numbers chosen for ease, not for truth.",
          why: "Because the fence only catches what it precedes. An exact answer computed first colours every thought after it: ask 'roughly what?' after computing 408 and the mouth says 'about 400, obviously' — dragged, by the exact answer's gravity, into agreement. Ask 'roughly what?' BEFORE, from easy numbers, and the fence stands where it stood for the cousin's quote: a hundred coins from the wish, unmoved, loud. The estimate's power is not its accuracy; it is its INDEPENDENCE — Chapter 1's rule, reborn as an order of operations.",
          where: "Every bill, quote, order, change, load and count the market runs; every promised time and price; every dashboard number in Dee's world.",
          connects: "Chapter 1's independence rule (the estimate shares no moves with the exact answer — easy numbers against exact ones); the anchor road (estimates use anchors as their posts); the trap deck's wish (the counterfeit version of this chapter's craft — rounding toward the answer you want instead of the truth).",
          how: "Build the fence on the festival bill: EASY NUMBERS — 144 goes to about 150, 192 to about 190, 72 to about 70; EASY ARITHMETIC — 150 + 190 + 70 = 410; THE SIZE WORD — 'about 400 coins, a purse-and-a-half problem'. Then, and only then, the exact work: 144 + 192 + 72 = 408. The compare line writes itself: 408 sits inside a fence built at about 400 — inside, born checked.",
        },
        {
          term: "The fence — the region the answer must land in",
          what: "THE FENCE is what an estimate actually builds: not a number but a REGION — 'near 400', 'between 220 and 240', 'more than 45 and less than 60' — that the exact answer must land inside. A fence has a middle (the estimate), a width (how rough the rough numbers were), and a SHAPE: a two-sided fence for ordinary answers (near 400, either side), a one-sided fence for walls (at most 300) and floors (at least 96). The fence's job is not to be close; it is to be LOUD when the exact answer lands outside it.",
          why: "Because fences catch the big families of error cheaply: a dropped digit moves an answer by a factor of ten — outside any honest fence; a wrong operation lands in a different world — outside; a swallowed line in a bill (the cousin's juice, twice forgotten) moves the total by a line's worth — outside a fence built from all three lines. The fence catches what checks catch, but earlier: at the moment of birth, before the wrong answer has been trusted, paid, or shipped.",
          where: "Bills and quotes; walls and floors (one-sided fences); loading plans; any number about to be trusted.",
          connects: "Chapter 1's sense check (the fence is the sense check, pre-built — the squint done in advance); walls and floors (Module 4's walls are fences painted on the world, not on paper); the compare line (the three-line move, next-but-one).",
          how: "Fence the bill three ways, honestly: TWO-SIDED — 'the total sits near 410, between about 400 and 420'. ONE-SIDED AT THE FLOOR — built from easy numbers all rounded DOWN: rolls about 140, buns about 190, juice about 70, so 140 + 190 + 70 = 400, and the honest total cannot sit under about 400: anything below it rings loud. ONE-SIDED AT THE WALL — 'whatever we pay, the single payment cannot exceed 200: the purse wall is a fence with one side, and 408 lands outside it — so the payment splits'.",
        },
        {
          term: "Written-before — the fence only works in order",
          what: "THE WRITTEN-BEFORE RULE is the discipline: the estimate is written, in the book, BEFORE the exact calculation begins — and its power dies the moment the order is reversed. An estimate written after is a description of the exact answer wearing a fence's clothes: it cannot catch what it agrees with by construction. The rule has a physical form: the estimate box sits ABOVE the exact line on the page, and the pen does not move to the exact work until the box holds a number.",
          why: "Because the human mind is a hope machine: shown 408 and asked what would you have guessed, it says a number near 408, always — hindsight drags every guess toward the known. The drag is not dishonesty; it is how memory works, which is exactly why the discipline is an ORDER, not a mood. The market's proverb says it in seven words: a fence built after the cattle have left is a decoration.",
          where: "The check page's estimate box (the order, made structural); the fishmonger's spoken fence before the slip is written; the engineer's sizing question before the benchmark runs.",
          connects: "Chapter 1's redo trap (an after-estimate is a redo of the exact answer's shape — it shares everything, catches nothing); the trap deck's wish (the wish is the after-estimate with an appetite: rounding the known answer toward what it wants to hear); the three-line move (next concept — the order, written as a ritual).",
          how: "See the order save a morning: the van question — will 38 crates ride? — is fenced BEFORE the multiplication: 'forty crates ride at about forty eights — about 320 kilograms, and 320 sits over a 300 wall, so 38 is probably over too; fence: the answer is at most high-30s crates.' THEN the exact work: 38 × 8 = 304, and 304 − 300 = 4 over — inside the fence's prediction, and refused. The fence did not know the exact answer; it knew the REGION, and the region was enough to refuse a wrong morning.",
        },
        {
          term: "The three-line move — estimate, exact, compare",
          what: "THE THREE-LINE MOVE is the chapter's ritual form: LINE ONE, the estimate (easy numbers, easy arithmetic, written first); LINE TWO, the exact answer (the real work, done properly); LINE THREE, the compare (one sentence: inside the fence, or outside — and outside means STOP, hunt, do not trust). Three lines, any size of question, and the third line is where every later chapter's checking lives: an answer with a compare line is born checked, like a crate with its count written on the lid.",
          why: "Because rituals survive mornings that moods do not. A solver who 'sort of keeps estimates in mind' keeps them until the first busy festival, and then the exact numbers arrive alone, unchecked, in a hurry. The three-line move is small enough to run on a receipt, strong enough to catch a hundred-coin quote, and — because lines one and two share no moves by design — it carries Chapter 1's independence rule in its very shape.",
          where: "Receipts, order slips, the problem book's estimate box, Rosa's pay evenings, the load plans at the bay.",
          connects: "The check line (Chapter 1 — the three-line move is the check line, grown an extra line at the front); the verdict word (the compare line ends in a word: inside or outside — verdicts again); the estimate box (Lesson 3 — the three lines, given a permanent home on the page).",
          how: "Run the move on Rosa's festival pay: LINE ONE — '16 stops at 3 coins: call it about 15 × 3 = 45, so near 45, a bit more'; LINE TWO — the exact 3 × 16 = 48; LINE THREE — '48 sits a bit above 45: inside the fence, passed.' Then run it on a trapped version: had line two said 84, the compare line reads '84 is nowhere near 45: OUTSIDE — stop, hunt' — and the mistake is caught at the pen by a fence that cost one line.",
        },
      ],
      figure: {
        file: "ps_m5_ch4_fig1_threeline.png",
        caption: "Figure 5.10 — The three-line move, drawn as a fence being built: the top panel shows LINE ONE, the estimate — 144 rounded to about 150, 192 to about 190, 72 to about 70, added easily as 150 + 190 + 70 = 410, with the size word stamped beneath ('about 400 — a purse-and-a-half problem'); the middle panel shows LINE TWO, the exact work — 144 + 192 + 72 = 408 — still fenced by the region drawn around it ('between about 400 and 420'); the bottom panel shows LINE THREE, the compare — an arrow from 408 landing inside the fence, stamped INSIDE: PASSED — with a second, ghosted arrow landing at 308, stamped OUTSIDE: STOP, HUNT; and across the bottom, the chapter's law in one breath: ESTIMATE FIRST, CALCULATE SECOND, COMPARE THIRD.",
        reading: [
          "Reading the picture: the fence is drawn BEFORE the exact work in the very layout — the top panel exists alone for a reason, and its easy numbers (150, 190, 70) share nothing with the exact ones (144, 192, 72) except the neighbourhood.",
          "Read the bottom panel's two arrows as the whole point: one exact answer lands inside and is born checked; the ghosted 308 lands outside and is stopped — the fence catches the dropped-line, dropped-digit and wrong-operation families at birth, for the price of one easy line.",
          "Use the bottom law as the morning's liturgy: estimate first, calculate second, compare third — and note that the third line always ends in a word (inside, or outside), because verdicts are what fences are for.",
        ],
      },
      exercise: {
        title: "Exercise — Fence the takings before you count them",
        task: "Ledger night again, but fenced this time. The three takings lines read: rolls 63 coins, buns 96 coins, juice 72 coins. Part one: build the estimate line first — easy numbers, easy arithmetic, written before any exact sum. Part two: run the exact total. Part three: write the compare line, and say what the fence would have caught had the exact line said 231 but the ledger's false version said 247. Part four: fence Rosa's festival pay (16 stops at 3 coins) in the same three lines.",
        hint: "Part one: 63 goes to about 60, 96 to about 100, 72 to about 70. Part two: 63 + 96 + 72 = 231. Part three: where does 247 sit against a fence built near 230? Part four: 16 stops is near 15, and 3 × 15 = 45 — so the fence says 'a bit more than 45'.",
        solution: [
          "The estimate line: rolls about 60, buns about 100, juice about 70 — so 60 + 100 + 70 = 230, and the fence says: near 230, between about 220 and 240. Built from easy numbers, written before any exact work: the fence stands.",
          "The exact line: 63 + 96 + 72 = 231 — the real work, done properly, in the fence's shadow.",
          "The compare line: 231 sits inside a fence built near 230 — INSIDE: PASSED. And the trapped version: the false 247 lands OUTSIDE a fence whose ceiling is about 240 — one line, caught before the drawer is opened, exactly as the fence was built to do: the transcription slip of 79-where-63-belonged (a difference of 16, moving the total 16 past the fence) rings against it like a coin on a counter.",
          "Rosa's pay, fenced: LINE ONE — 16 stops is near 15, at 3 coins: 3 × 15 = 45, so about 45, a bit more. LINE TWO — exact: 3 × 16 = 48. LINE THREE — 48 sits a bit above 45: INSIDE, passed. Had a slip said 84, the compare line would have stopped the envelope at the pen.",
        ],
      },
    },
  ],

};
