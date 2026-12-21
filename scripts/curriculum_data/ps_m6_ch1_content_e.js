// Course 5 (ps) — Module 6 Chapter 1 content, part E: exercises, revision,
// engineering, answers. Arithmetic verified in scripts/ps_m6_math_check.py.

module.exports = {

  exercises: {
    intro: "Nine questions, three sizes. Attempt each on paper before reading its hint; the hints point at the leg of the machine each question trains. The answer key at the end of the chapter carries full worked solutions.",
    beginner: [
      { q: "B1. Say what a mathematical model is, and name its three parts. Then test the sentence 'a model is just a fancy guess' — what does a guess carry, and what does a model carry that a guess does not?", hint: "The three parts are inputs, rules, output. A guess carries a number with a shrug; a model carries the number AND its reasons — birthplaces, stated sums, fences — so it can be argued with, checked and repaired." },
      { q: "B2. Last festival's card reads 144 rolls sold by nine o'clock, and it is dated. Say whether '144' is an input, a rule or an output of the bake model, and write its full dressed form with birthplace.", hint: "It is an input — a number taken from the world, not computed. The dressed form names the source and the date: '144 rolls — shelf card, sold by nine, dated last festival.'" },
      { q: "B3. Write the model line for the festival bake from the chapter's own numbers — last festival 144 by nine, posters inviting 3 streets at about 8 rolls a street, crates of 24. One sentence: number, reason, fence.", hint: "The arithmetic gives 8 × 3 = 24 and 144 + 24 = 168, then 168 ÷ 24 = 7 crates. The line carries the number, the reason, and the corridor: about 168 — floor 144, wall 192." },
    ],
    intermediate: [
      { q: "I1. Dee's juice question was modelled as: inputs 24 bottles by nine (dated), packs of 6, price 3 coins, Rosa's pay 16 stops × 3 coins; rules packs = bottles ÷ 6 and takings = bottles × 3. Run the machine, and say whether the takings cover Rosa's pay with a fence in place. Then name the output's units for the questioner.", hint: "24 ÷ 6 = 4 packs; takings 24 × 3 = 72 coins; pay 16 × 3 = 48 coins; spare 72 − 48 = 24 coins. Even a sag to 20 bottles gives 20 × 3 = 60, which still beats 48 by 12 — the fence holds. Dee orders in packs and thinks in coins." },
      { q: "I2. The van model computed a load of 104 kilograms against the plate's 300. What did the model decide, and why is 'this does not bind' still worth writing on the page? Name the expiry the page should carry.", hint: "The model's answer is a clearance, not an action: 300 − 104 = 196 kilograms spare. It is written so nobody re-weighs until an input moves — and the expiry re-runs it when the bake grows past about 30 crates, because 30 × 8 = 240 kilograms of rolls alone starts to crowd the plate." },
      { q: "I3. Rosa's corner-pitch model line reads: 'Bake 9 trays — 108 buns — the corner did 96 by noon last fair, and this fair is bigger; floor 8 trays, wall 10.' Pull the thread: list the inputs with birthplaces, state the rules, and price the wall's waste in coins.", hint: "Inputs: 96 buns by noon (corner tally, dated), trays of 12 (rule), price 2 coins, day-old 1 coin (price card). Rules: base trays = 96 ÷ 12 = 8; growth about one tray, fenced. At the 10-tray wall, a full tray of day-olds returns 12 × 1 = 12 coins instead of 12 × 2 = 24 — the waste costs 12 coins of hope." },
    ],
    challenging: [
      { q: "C1. Ben's diploma-night sketch said 'bake about 144 to 170'; this chapter's model line says 'bake about 168, floor 144, wall 192'. Explain why both are honest, what the chapter's machine added to the sketch, and why the wall moved from about 170 to 192.", hint: "The sketch was a model by instinct — number, reason, fence — built at the bridge with the numbers he had in his head. The chapter added the machine's discipline: birthplaces, stated rules, the corridor drawn from the street range (0 streets → 144; 6 streets → 192) instead of a felt 170. The wall moved because the honest range of the VARIABLE — six invited streets at 8 each — draws a wider corridor than instinct's round number; Chapter 3 sets the variable properly." },
      { q: "C2. A friend says: 'Your model said 168, and you baked 168, and you still had 12 rolls left at close — the model was WRONG.' Write the defence of the model, using this chapter's words, and say what the page should record about the day.", hint: "A model is defensible, not clairvoyant: its number rides between fences, and 12 rolls of day-old inside a corridor whose wall was 192 − 168 = 24 rolls of grace is the model WORKING, not failing. The page records where the day landed — inside the corridor — and re-dates the inputs for next time. Wrongness is only findable on a page; without the page, the day teaches nothing." },
      { q: "C3. Design the question box for a model you would actually build this month, following the chapter's rules: plain words, the questioner named, the fences inside the question, and the output's units chosen to suit the questioner. Then write its first model line, and say which of the five faint rows you would fill first and why.", hint: "The strongest answers name a real questioner (yourself, a parent, a manager), put the fences IN the question ('covered without waste', 'cheap enough to enjoy'), and choose units the questioner can act in — hours, coins, trays. The input row fills first, because reasons come before rules: a model line without dated inputs is a guess wearing a belt.",
      },
    ],
  },

  revision: [
    "A mathematical model is a small machine of chosen numbers and named rules that turns a real-world question into a number you can defend — question in, arithmetic turns, defensible number out.",
    "The machine's three parts: INPUTS (numbers with birthplaces — source and date on every one), RULES (stated ties, checkable by anyone who can run the sum), OUTPUT (the number that answers the question in the box, in the questioner's units).",
    "A guess is a number with a shrug; a model is the same number standing on three labelled legs — inputs, rules, fences — so it can be tipped, tested, argued with and repaired, one leg at a time.",
    "Unworded questions have no card, no stamp, no given numbers — the modeller's first job is to write the question down, with its fences named inside it.",
    "The model line carries the essentials in one sentence: the number ('about 168'), the reason ('144 dated, posters add about 24'), the fence ('floor 144, wall 192').",
    "Answered questions read numbers that exist; modelled questions build numbers that do not. Sorting every question into its pile is the modeller's first decision.",
    "Defensible is the test: says who (birthplaces), says why (stated rules), says how wrong (drawn fences). No model of the future is correct; a good model's wrongness is FINDABLE.",
    "The model page is the problem book's fourth page, beside the parts page, the flow page and the check page — it opens with the question box and the model line, and grows one element per chapter of this module.",
    "A model that says 'this does not bind' — like the van's 196 kilograms of spare — is still worth its page: it records the clearance and the expiry, so the re-run happens the day an input moves, not the day the van does.",
    "The auditor's welcome stands at the foot of every model page: argue with the page, not with the person — every input re-readable, every rule re-runnable, every fence re-drawable.",
  ],

  engineering: [
    "Every forecast an engineer ships is this chapter's machine: capacity plans, delivery estimates, battery-life predictions — inputs with birthplaces, stated rules, honest fences. The modellers who last are the ones whose numbers survive the three questions when the incident review comes.",
    "The three questions are the skeleton of every code review too: says who (which requirement?), says why (which design rule?), says how wrong (what happens at the boundary?). A change that cannot answer all three is a guess wearing a pull request.",
    "'This does not bind' decisions — the van model's clearance — are the cheapest engineering wins in the world: a small model proves a constraint is far away, and the team stops paying attention to it ON PURPOSE, with an expiry note instead of a vigil.",
    "Estimation in software is modelling, not answering: 'how long will this feature take?' has no card. The teams that suffer are the ones that let answered-question reflexes ('last one took two weeks') stand where model lines belong.",
    "A model kept in a head cannot be inherited; a model kept on a page can be argued with by people who were not there when it was built. That is the whole reason engineers write design documents — the model page is a design document one page tall.",
  ],

  answers: [
    { ref: "B1", answer: [
      "A mathematical model is a small machine of chosen numbers and named rules, built to answer a real-world question the world has not answered yet. Its three parts: INPUTS — numbers taken from the world, each written with its birthplace ('144 rolls — shelf card, dated last festival'); RULES — the stated ties between them ('expected rolls = 144 + 8 × streets'), checkable by anyone; OUTPUT — the number that answers the question in the box, dressed in the questioner's units.",
      "'A fancy guess' undersells the machine on exactly one axis: reasons. A guess carries a number and a shrug — it can be believed or ignored, never repaired. A model carries the number AND its legs: birthplaces to re-read, rules to re-run, fences to re-draw. When the model's number is wrong, the page shows which leg moved; when a guess is wrong, there is nothing to open.",
    ] },
    { ref: "B2", answer: [
      "'144' is an INPUT — a number taken from the world rather than computed by the machine. Dressed in full: '144 rolls — shelf card, sold by nine o'clock, dated last festival.' The birthplace matters because inputs decay: the card ages, the festival changes, and the September argument will be about whether 144 is still the right base — an argument the birthplace lets the page settle by re-reading the source, not the person.",
    ] },
    { ref: "B3", answer: [
      "'Bake about 168 — 7 crates — last festival sold 144 by nine and the posters invite 3 streets at about 8 rolls a street, so 144 + 24 = 168 and 168 ÷ 24 = 7 crates exactly; floor 144, wall 192.' The sentence carries all three legs: the number with its units, the reason with its arithmetic, and the corridor that says how wrong the answer may be.",
    ] },
    { ref: "I1", answer: [
      "The run: bottles stay modest at about 24 — the posters feed the roll shelf more than the juice chest, and the page says so as a fence, not a fake precision. Packs = 24 ÷ 6 = 4 packs. Takings = 24 × 3 = 72 coins. Rosa's pay = 16 × 3 = 48 coins. The takings cover the pay with 72 − 48 = 24 coins spare — and the fence holds through the sag, because even 20 bottles give 20 × 3 = 60 coins, beating the pay by 12.",
      "The output's units for the questioner: Dee orders in PACKS (4) and defends the decision in COINS (72 against 48) — the same answer, walked down the ladder to the units each decision needs.",
    ] },
    { ref: "I2", answer: [
      "The model decided the van does not bind: the load is 56 + 36 + 12 = 104 kilograms against the plate's 300, leaving 300 − 104 = 196 kilograms of clearance. Writing the clearance on the page saves the team from re-weighing every festival — the decision to STOP ATTENDING to a constraint is itself a decision, and it deserves ink.",
      "The expiry: 're-run if the bake model moves above about 30 crates' — because 30 crates × 8 = 240 kilograms of rolls alone would use most of the plate before trays and packs climb aboard. The page says so in advance, so the day the model grows, the van model wakes up on its own.",
    ] },
    { ref: "I3", answer: [
      "Inputs with birthplaces: 96 buns by noon (corner tally, dated last fair); trays hold 12 (the tray rule); buns 2 coins, day-olds 1 coin (the price card); 'a busier fair' (the poster, honestly vague — fenced, not faked). Rules: base trays = 96 ÷ 12 = 8; growth about one tray, chosen inside the fence; chosen point 9 trays = 108 buns; wall 10 trays = 120 buns.",
      "The wall's waste, priced: a full tray of day-olds at close returns 12 × 1 = 12 coins instead of 12 × 2 = 24 — the wall's last tray costs 12 coins of hope, which is exactly why the wall stands at 10 and not at 12.",
    ] },
    { ref: "C1", answer: [
      "Both are honest because both carry number, reason and fence — the sketch was a model built by instinct, and instinct at diploma-night strength was already better than a guess. What the chapter's machine added is discipline: every input dressed with a birthplace (144 from the dated card, 8-a-street from last spring's dated wave), every rule stated as a runnable sum, and the corridor drawn from the variable's honest range instead of a felt number.",
      "The wall moved from about 170 to 192 because the corridor is now drawn by the variable: zero streets gives the floor 144, and the poster's full promise — six streets at 8 rolls — gives 144 + 48 = 192. The instinct's round 170 had no leg behind it; the 192 has six streets' worth. Chapter 3 sets the variable properly, and the wall becomes a computed boundary rather than a feeling.",
    ] },
    { ref: "C2", answer: [
      "The defence: a model is defensible, not clairvoyant — its promise was never '168 sold', it was '168 sits safely between the floor 144 and the wall 192, with the waste inside the wall's grace'. The wall's grace was 192 − 168 = 24 rolls; the day left 12 — the truth landed INSIDE the corridor, nearer the chosen point than the wall, which is the model working, not failing.",
      "The page should record the day honestly: where the truth landed (inside the corridor, 12 rolls of day-old), which leg moved if any (did the streets pull 8 each? did the base hold?), and the re-dated inputs for next festival. Without the page, 'you still had 12 left' is a jab; with the page, it is a data point — the difference between a model that improves and a number that gets argued about.",
    ] },
    { ref: "C3", answer: [
      "A strong box names a real questioner and real fences: 'How many practice hours before the exam — ready without burning out?' — questioner: me; fences: ready (the floor) and without burning out (the wall); output units: hours, because the questioner plans in hours. First model line: 'About 20 — ten days at about 2 hours a day, and last exam needed 18 — floor 15, wall 26.'",
      "Fill the INPUT row first, because reasons come before rules: the 18 (dated — which exam, which result?), the 10 days (from the calendar, dated today). A model line without dated inputs is a guess wearing a belt; the input row is where the belt becomes legs — and every later row (stamps, rules, answer, verdict) stands on it.",
    ] },
  ],

};
