// Course 5 (ps) — Module 6 Chapter 4 content, part D: visual, practical,
// mistakes, guided. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the gearing, the line, and the chain. The first draws the rule row as meshed gears, each engraved with its rule and citation. The second draws two anchors and the line between them, dashed where it stretches past its witnesses. The third draws the whole chain as a pipe from dial to plate, with the trim's discard pile labelled beside it.",
    figures: [
      { number: "Figure 6.10", ref: "Lesson 1", note: "The rule row as gearing: four meshed gears — growth, rolls, crates, load — each engraved with its rule and citation, the dial feeding the first, the output landing on the plate's scale; Ms. Ifeoma's caption beneath: a dial is a list of answers, this is the machine." },
      { number: "Figure 6.11", ref: "Lesson 2", note: "Two anchors draw a line: the rain witness at (0, 144) and the honest print run at (3, 168), the solid line between them, dashed beyond to the wall's (6, 192), the middle-notch target at (2, 160), grey refusal past 6 — and the bending doubt written under the rule." },
      { number: "Figure 6.12", ref: "Lesson 3", note: "The chain joined and constrained: the pipe from dial to plate with its four joints, the scale reading slack at 56 of 300 with its wake-up tag, the trim's discard pile labelled with the pages each cut rule belongs to, and two empty hooks on the wall waiting for the answer and the verdict." },
    ],
    tables: [
      "A reading order for the pictures: start at the gears, Figure 6.10, and turn them with your finger — dial to growth, growth to rolls, rolls to crates, crates to load — until the forcing feels mechanical: no joint can decline to turn. Then stand before Figure 6.11 and find the three kinds of line — solid between the witnesses, dashed past them, grey beyond the range — and say what each kind is allowed to promise: answers, fences, nothing. Finish at Figure 6.12 and read the discard pile: the trim is the chapter's quietest skill, and the labels are its proof that cutting a rule is a decision with a destination, not a shrug.",
    ],
  },

  practical: [
    "Write the rule row for one quantity in your own week — spending, minutes, portions — one line per tie, every line cited. Read the row aloud; any line you cannot say as a sentence about the world gets rewritten until you can.",
    "Find a rule you already live by that was never written down ('a bus every ten minutes', 'a portion each plus half') and rebuild it from its anchors: which two settings did the world actually witness? What is the step between them? Where does the line stretch?",
    "Run one middle-notch test this week: take a rule — yours or a shop's — and ask it for a setting it was not built from. If the answer kinks or stalls, you have found either a mis-derived step or a hidden threshold; either way, the test paid.",
    "Seat one constraint at your own table: find a limit you live inside (a data cap, a budget, a bedtime) and write it as a constraint rule with its slack and its wake-up condition: 'used this much of this much — slack so far — re-reads when I pass this.'",
    "Practise the trim on a plan you are building: list every rule the plan implies, then cut everything the question does not ask, and label each cut with where it belongs instead. A trimmed plan is a plan that fits in one argument.",
  ],

  mistakes: [
    { mistake: "Rules that live in the head", why: "The head re-derives its ties differently under pressure — the same inputs tied differently on Tuesday than Monday — and nobody downstream can tell which derivation ran, so nobody can repair the answer when it goes wrong.", fix: "The rule row: every tie on a line, with its citation. What is not written cannot be walked, checked, inherited or re-run — it can only be remembered, badly." },
    { mistake: "Connecting dots into curves", why: "Two anchors invite drama: the hand wants to draw a curve, a jump, a swoop — anything more shaped than a straight line between two witnessed points.", fix: "Two anchors draw a line, and that is all they draw: rise 24 over run 3, step 8. Claiming more shape than the witnesses saw is the first crime of modelling — the page notes the bending doubt instead of inventing the bend." },
    { mistake: "Trusting the stretched line like the witnessed one", why: "The arithmetic runs identically at every notch, so s = 6 feels exactly as solid as s = 3 — but 192 stands on stretched line, and the page that forgets this makes its promises from its fence posts.", fix: "Mark the zones in ink: witnessed between the anchors (the chosen point may live there), stretched past them (fences only), refused beyond the range. Same arithmetic, different trust, written down." },
    { mistake: "Skipping the middle-notch test", why: "The rule was built from its anchors, so it answers its anchors perfectly — a test run only where the rule was born proves nothing and feels like checking.", fix: "Test on a case the rule never met: s = 2 must answer 160, one clean step from each anchor. The test costs one multiplication and catches mis-derived steps, drifted bases and hidden kinks before anyone signs anything." },
    { mistake: "Leaving the world's limits outside the machine", why: "Constraints kept as afterthoughts ('mind the van!') are forgotten at exactly the moment the model grows past them, and the answer ships arithmetically perfect and physically impossible.", fix: "Seat every limit as a constraint rule with its slack and wake-up condition: 'load = crates × 8, against plate 300 — slack 244 — re-read past 30 crates.' The plate votes early, so it never has to shout late." },
    { mistake: "Building the model that shows off", why: "Extra rules feel like thoroughness, and the model grows until it answers the queue, the takings, the weather's mood — every question except the one in the box, none of them well.", fix: "The trim: read the box, keep what it asks, cut the rest — and label each cut with the page it belongs to. The simplest model that answers is the only model that gets argued with properly and re-run on time." },
  ],

  guided: [
    {
      title: "Guided activity 1 — The two-anchor build",
      text: "Take a quantity you can find two witnessed settings for — price and quantity sold from two shop visits, minutes and distance from two walks, portions and guests from two meals. Plot the two anchors on paper, compute the rise and the run, derive the step, and write the rule as a sum AND as a sentence. Then mark the three zones — witnessed, stretched, refused — and write the bending doubt under the rule in one line.",
    },
    {
      title: "Guided activity 2 — The middle-notch drill",
      text: "For the rule you built in the first activity, run the middle-notch test three times: pick one setting between your anchors, one just past them, and one far past — and write what the rule answers at each. Circle which answers you would sign, which you would only fence with, and which you refuse. The drill's lesson is not the arithmetic; it is learning to hear the page's voice change register from witnessed to stretched.",
    },
    {
      title: "Guided activity 3 — Assemble your page's rule row",
      text: "Return to your own model page. With the input row (Chapter 2) and the stamp row (Chapter 3) already written, join the parts: write the rule row — one line per tie, dial to answer, every rule cited — and then walk it once at your chosen setting, naming every joint aloud. Finish with the trim: list anything your page models that the question box does not ask, and label each cut with where it belongs.",
      tableNote: "The rule row, built and walked",
      headers: ["Joint", "Rule (with citation)", "Walk at chosen setting"],
      widths: [16, 46, 38],
      rows: [
        ["Growth", "= pace × days — own pace, logged, dated", "2 × 10 = 20 hours"],
        ["Total", "= base 18 + growth — last exam's log, dated", "18 + 20 = 38 — over the wall; re-cut pace"],
        ["Sessions", "= total ÷ 45-minute slots — the fixed slot rule", "thirty-eight hours is past fifty slots — too many; the fence bites"],
        ["Waste", "= skipped sessions × 45 minutes — priced, not felt", "the wall holds at 26 hours; chosen pace re-cut to 2"],
      ],
      tableAfter: "Note what the walk just did: it found the wall BEFORE the exam — 38 hours breached the 26-hour fence, so the pace re-cut to 2 a day and the model re-ran inside its corridor. That is the whole point of joining the rules: the machine tests your choices against your own fences, in daylight, while there is still time to choose differently.",
    },
  ],

};
