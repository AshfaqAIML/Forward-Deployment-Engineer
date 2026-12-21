// Course 5 (ps) — Module 6 Chapter 1 content, part B: Lesson 2 + terminology.
// Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The parts of the machine: inputs, rules, output",
      paras: [
        "This lesson takes the machine apart. What an input is and why it must carry a birthplace, what a rule is and how it is stated, what the output is and what makes it an ANSWER rather than a noise — and the one test, defensible, that decides whether the machine's number can leave the workshop.",
      ],
      concepts: [
        {
          term: "The input — a number with a birthplace",
          what: "An INPUT is a number the model takes from the world rather than computes: last festival's 144 rolls sold by nine, the poster pull of about 8 rolls a street, the crate that holds 24, the van that holds 300 kilograms. An input is never allowed to arrive naked. Every input is written with its BIRTHPLACE — where the number came from and when: '144 — the shelf card, dated last festival'; '8 a street — last spring's poster wave, dated'; '24 — Osei's crate stamp, holds until the line changes.' A number without a birthplace is not an input; it is a smuggled guess.",
          why: "Because the whole strength of a model flows from its inputs, and inputs decay silently: the card ages, the spring's pull may not repeat, the crate line may change. When the model's answer is challenged — and every good model's answer is challenged — the argument is never about the arithmetic; it is about the inputs. A named birthplace turns 'I used 144' into 'I used the card's 144, dated last festival' — a claim someone can re-read, re-date, or replace without touching the rest of the machine.",
          where: "The input row on the model page (Chapter 2 draws it in full); the given in Module 1's parts page; every forecast's data sources; every recipe's ingredients list — the eggs matter more than the stirring.",
          connects: "The given with a source (Chapter 2 — the input row formalised); the freshness test (Module 5 Chapter 5 — inputs go stale exactly like notes); the assumption stamp (Chapter 3 — some inputs are frozen on purpose and carry expiry dates).",
          how: "Dress the festival model's inputs properly: '144 rolls — shelf card, sold by nine, dated last festival'; '3 streets — the fair's poster, pinned this week'; 'about 8 rolls a street — last spring's poster wave over 3 streets sold 24 extra, so 24 ÷ 3 = 8'; '24 rolls a crate — Osei's stamp'; '300 kilograms — the van's plate.' Five inputs, five birthplaces, and the model is already half-built before any arithmetic runs.",
        },
        {
          term: "The rule — how inputs tie",
          what: "A RULE is a stated tie between inputs and other numbers: 'expected rolls = 144 + 8 × streets' ties the base, the pull and the poster count into one number; 'crates = rolls ÷ 24' ties rolls to the orderable unit; 'load = crates × 8 kilograms' ties the order to the van. Rules are written as sentences or sums — never as feelings — because a rule's whole job is to be checkable: anyone can run 8 × 3 = 24 and 144 + 24 = 168 and see whether the rule was followed honestly.",
          why: "Because without stated rules, every run of the model is a fresh act of improvisation — the same inputs tied differently on Tuesday than on Monday, and nobody able to say why. A stated rule is the machine's gearing: fixed, visible, and identical every time it turns. When a model is wrong, the rules are where the repair happens — 'the pull per street was too hopeful' is a rule that can be re-cut with the next spring's data.",
          where: "The rule row on the model page (Chapter 4 builds it); the crate rule and the tray rule from Module 2's stamps; every pricing table ('buns are 2 coins each'); the relationship 'distance = speed × time' that governs Rosa's delivery runs.",
          connects: "The relationship (Chapter 4 — rules built properly, two anchors at a time); the constant step (Module 3 — the street rule is an arithmetic step, 144, 152, 160, 168, each street +8); the flow page (Module 4 — a rule is a tie between boxes, said in numbers instead of arrows).",
          how: "State the festival model's rules in one breath: growth = 8 × streets; expected rolls = 144 + growth; crates = expected rolls ÷ 24; load = crates × 8. Four rules, and the machine's gearing is complete — feed it 3 streets and it must answer 7 crates, every time, on every run, or the rules are lying.",
        },
        {
          term: "The output — the number that answers the question",
          what: "The OUTPUT is the number the machine hands back: 168 rolls, 7 crates, 56 kilograms of load, 432 coins of expected takings. An output is not 'a number the model produced' — it is the number that ANSWERS THE QUESTION IN THE BOX. The question asked HOW MANY ROLLS, so 168 is the output; 7 crates is its orderable shadow and 56 kilograms its load shadow — every output dressed in the units the questioner needs, walked down the unit ladder until it can act in the world.",
          why: "Because models that answer questions nobody asked are the most expensive kind: a machine can happily produce takings estimates, weight diagrams and street-by-street breakdowns for a question that only wanted one number — bake how much? The question box disciplines the machine. When the output comes out in the wrong units (rolls when Ben orders crates, crates when Amara counts coins), the model has not finished; the ladder walk of Chapter 2 finishes it.",
          where: "The answer row on the model page (Chapter 5); every dashboard's headline number; the one number a manager wants at the top of a report, with every other number below it as support.",
          connects: "The unit ladder (Chapter 2 — rolls to crates to coins, walked both ways); the answer row and its fences (Chapter 5 — the output travels inside a corridor, never naked); the sense stamp (Chapter 6 — the output is held beside the world before it is believed).",
          how: "Read the festival machine's outputs in their units: 3 streets in, and the rules hand back rolls — 144 + 24 = 168; then crates — 168 ÷ 24 = 7; then kilograms — 7 × 8 = 56, safe under the van's 300. The question asked for rolls; the counter needs crates; the van plate needs kilograms. One output, dressed three ways — and all three are the same answer.",
        },
        {
          term: "Defensible — the number that survives 'says who?'",
          what: "DEFENSIBLE is the test every model's number must pass before it leaves the workshop: does it survive the stranger's three questions — SAYS WHO (every input has a birthplace), SAYS WHY (every rule is stated, not vibes), SAYS HOW WRONG (every answer carries its fences)? A defensible number is not a correct number — no model of the future is correct, because the future has not happened. It is a number whose wrongness, when it comes, will be FINDABLE: some named input will have aged, some stated rule will have bent, and the page will show exactly where.",
          why: "Because the market does not need Ben to be right about September; it needs Ben to be ARGUABLE about September. A defensible bake number lets Amara challenge the pull, Osei challenge the crate rule, Dee challenge the waste wall — each piece separately, on the page, before a single crate is ordered. The undefensible number ('I just feel it is 7') can only be accepted or rejected whole, and rejecting it teaches nobody anything.",
          where: "The auditor's welcome at the bottom of the model page; every design review; every budget defence; the code review that asks 'says which requirement?' — the same three questions, wearing a lanyard.",
          connects: "The because-chain (Module 5 Chapter 6 — defensible is the because-chain aimed forward); the stranger test (Module 5 — the stranger who must be able to run your rule on a number it never met); the verdict row (Chapter 6 — where the defence is written down and signed).",
          how: "Put the festival answer through the three questions. SAYS WHO — the 144 is the dated card, the 8-a-street is the dated spring pull, the 24 is Osei's stamp: all named. SAYS WHY — the rules are four stated sums, runnable by anyone. SAYS HOW WRONG — the floor is 144, the wall is 192, and the answer sits at 168 between them. Three answers, one defensible number, ready for the counter.",
        },
      ],
      figure: {
        file: "ps_m6_ch1_fig2_speeches.png",
        caption: "Figure 6.2 — Guess versus model, drawn as two speeches over the same question. On the left, the guess: a speech bubble holding only a number and a shrug — 'about 7 crates, probably' — with nothing underneath it, because there is nothing to pull. On the right, the model: the same number standing on three labelled legs — INPUTS (144 dated, 8 a street dated, 24 stamped), RULES (four stated sums), FENCES (floor 144, wall 192) — so the number can be tipped, tested, argued with and repaired, one leg at a time. Between the two, the chapter's one-line law: a number you cannot argue with is a number you cannot trust.",
        reading: [
          "Reading the picture: the two numbers are identical on purpose — the difference is never the number, it is what stands underneath the number, and only one of the two can be repaired when the world disagrees.",
          "Tip the right-hand number mentally: remove the pull leg and the answer drops to 6 crates — still standing on the dated card; remove the card too and it falls to the floor. That is what fences are for: the model admits which legs it can lose.",
          "Use the left bubble as a detector for the rest of your working life: any forecast that cannot show its three legs is a guess wearing a crank, no matter how confidently it is said.",
        ],
      },
      exercise: {
        title: "Exercise — Run the machine, then defend it",
        task: "The juice question arrives: 'how many juice bottles for the festival stall, and will the takings cover Rosa's pay?' Last festival sold 24 bottles by nine; bottles ride in packs of 6; juice sells at 3 coins a bottle; Rosa's festival pay is 16 delivery stops at 3 coins a stop. Part one: name the inputs with birthplaces, state the rules, and run the machine. Part two: hold the output up to the stranger's three questions.",
        hint: "Part one: the honest model keeps juice modest — the posters pull rolls more than juice; if you expect about the same pull as last year plus a little, say so as a fence, not a fake precision. Part two: says who, says why, says how wrong — in that order.",
        solution: [
          "A defensible run: INPUTS — 24 bottles by nine (tally, dated last festival); packs hold 6 (the pack rule); price 3 coins a bottle (the price card); Rosa's pay 16 stops × 3 coins (the run sheet, agreed). RULES — keep the base modest: the posters feed the roll shelf more than the juice chest, so expected bottles stay about 24, with the fence 'not above about 30'. Packs = bottles ÷ 6, so 24 ÷ 6 = 4 packs; takings = bottles × 3, so 24 × 3 = 72 coins; Rosa's pay = 16 × 3 = 48 coins. The takings cover the pay with 72 − 48 = 24 coins spare.",
          "The three questions: SAYS WHO — every input above has a dated tally, a stamped rule or an agreed sheet. SAYS WHY — four stated sums, runnable by anyone. SAYS HOW WRONG — the fence admits bottles could reach about 30 (5 packs, 30 × 3 = 90 coins) or sag to the 20s; even the sag covers Rosa, because 20 × 3 = 60 beats 48 by 12. The answer is defensible — not because it is right, but because when September disagrees, the page will show exactly which leg moved.",
        ],
      },
    },
  ],

  terminology: [
    ["Model", "A small machine of chosen numbers and named rules that turns a real-world question into a number you can defend."],
    ["Input", "A number the model takes from the world — written with its birthplace: where the number came from, and when."],
    ["Rule", "A stated tie between numbers — 'expected rolls = 144 + 8 × streets' — checkable by anyone who can run the sum."],
    ["Output", "The number that answers the question in the box, dressed in the units the questioner needs."],
    ["Model line", "The model's answer in one sentence: the number, its strongest reason, and its fence."],
    ["Guess", "A number with a shrug — it may be right, but it carries no reasons, so it cannot be argued with, only believed."],
    ["Unworded question", "A question the world asks without a card — 'how many rolls for the festival?' — which the modeller must first write down."],
    ["Defensible", "The test a model's number must pass: it survives 'says who?', 'says why?', and 'says how wrong?'."],
    ["Birthplace", "The source and date written beside every input, so the number can be re-read, re-dated or replaced."],
    ["Fence", "The honest boundary around an answer: the floor it will not fall below and the wall it should not climb over."],
    ["Floor", "The lower fence — for the festival bake, 144 rolls: last festival's own number, defended by the shelf's fear of stock-outs."],
    ["Wall", "The upper fence — for the festival bake, about 192 rolls: the point where day-old waste costs more than the extra sales."],
    ["Chosen number", "A number the modeller picks on purpose and signs — the model's answer sits between its fences because someone chose it there."],
    ["Machine of chosen numbers", "The picture at the heart of the module: the model as a crank-handled box whose every part is named and visible."],
    ["Day of reckoning", "The day the model meets the world — the counts come in, and every stamp, rule and fence is re-read in the morning light."],
    ["Forecast", "An engineer's name for a model aimed at the future — the same craft: chosen inputs, stated rules, honest fences."],
    ["Model page", "The problem book's fourth page — question box, input row, stamp row, rule row, answer row, verdict, expiry — grown one element per chapter."],
  ],

};
