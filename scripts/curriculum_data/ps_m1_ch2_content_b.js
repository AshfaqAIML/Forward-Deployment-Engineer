// Course 5 (ps) — Module 1 Chapter 2 content, part B: Lesson 2
// (the answer's unit, the sibling questions, the wrong-question trap) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The unit on the answer, and the questions that share facts",
      paras: [
        "The asking word announced the answer's kind; this lesson finishes the job with the UNIT — rolls or crates, coins or bottles — and meets the sibling questions that share one fact set while wanting three different answers.",
      ],
      concepts: [
        {
          term: "The unit of the answer — what the answer must wear",
          what: "Every question's answer wears a UNIT — rolls, crates, coins, bottles, minutes, kilograms — and the question usually prints it. 'How many CRATES of rolls for Saturday?' wants crates; the 120 that Ben computed wears rolls; the two numbers are related (120 rolls ÷ 24 rolls per crate = 5 crates) but not interchangeable. The unit rule of solving: an answer that does not wear the asked unit is wrong, even when its number is perfect. The unit also often needs a conversion step the question does not mention: rolls-to-crates is division by the pack size; minutes-to-hours is division by 60; the solver's job is to notice which unit the question asked for and build the bridge to it.",
          why: "Because the unit is where correct-looking answers go to die. Ben's 120 was perfect arithmetic wearing the wrong clothes — and the person waiting did not want clothes at all, they wanted crates. The working world is strict about units: a mechanic asked 'how many litres?' who answers '1.9 kilograms' has not almost answered; the bridge (density) was theirs to build. The learner who treats the unit as part of the ANSWER — not decoration on it — stops shipping numbers that need explanations.",
          where: "Every order and invoice (units: things, coins); every journey and schedule (units: minutes, km); every recipe, prescription and engineering spec.",
          connects: "The asking word (the unit's announcer); the conversion step (the bridge between units); the unit check (Lesson 3: the answer tried on its unit).",
          how: "Convert one answer across its bridge, aloud: the count says 120 rolls; the question said CRATES; the bridge is the pack size — 120 ÷ 24 = 5 crates. Then check the bridge's direction: rolls to crates divides; crates to rolls would multiply (5 × 24 = 120 back).",
        },
        {
          term: "The sibling questions — total, left, each",
          what: "One fact set breeds SIBLING questions — same facts, different asking word, different arithmetic, different answer. The stall's Saturday rolls breed three: TOTAL — 'how many rolls do we have?' (5 × 24 = 120); LEFT — 'after selling 96 rolls, how many are left?' (120 − 96 = 24); EACH — 'if the 120 rolls sell evenly over 5 days, how many each day?' (120 ÷ 5 = 24). Notice the arithmetic follows the asking word, not the facts: multiplication, subtraction, division — all fed by the same 120. Siblings are also the vague request's anatomy: 'the Saturday numbers' is usually two or three siblings wearing one coat.",
          why: "Because siblings are the beginner's second trap after the unit: the solver reads the facts, computes something true, and ships it — when the asker's sibling was a different one. The cure is structural: after underlining the question, say WHICH sibling it is (a total grows things together; a left takes away; an each shares out). The naming also organises Module 2: each sibling has a favourite operation, and Chapter 1 of that module teaches the pairing openly.",
          where: "Every budget (total spent, left to spend, each person's share); every stock list (in stock, sold, remaining); every shared bill.",
          connects: "The asking words (the siblings' labels); Chapter 1 of Module 2 (the operation each sibling loves); the vague request (the siblings in a coat).",
          how: "Run the three siblings on the 120-roll fact, aloud, each naming its operation: total — 5 crates × 24 = 120 (multiply); left — 120 − 96 = 24 rolls (subtract); each — 120 ÷ 5 days = 24 rolls (divide). Same facts, three questions, three operations — and the asker's word picks the winner.",
        },
        {
          term: "The wrong-question trap — perfect arithmetic, useless answer",
          what: "THE WRONG-QUESTION TRAP: answering a question nobody asked — usually the setting's implied question, or a sibling of the real one. Ben's morning is the type specimen: 'how many crates?' answered with '120 rolls'. The number was computed correctly, checked mentally, typed fast — and useless, because the question's unit was crates. The trap's second face is subtler: answering the LAST number mentioned rather than the question ('the van is at 240 kg... how many more crates?' — answering 240 or 60-kg-space when the ask was crates). The trap's antidote is mechanical: the underlined question, checked against the answer, every time.",
          why: "Because the trap is invisible from the inside: the solver feels busy, the arithmetic feels right, the answer feels earned — everything except the one check that matters, 'is this the question?'. The cost is also asymmetric: the asker does not see the hard work, only the wrong-shaped answer, and trust leaks. The market's rule is blunt and kind: a right number to the wrong question is a wrong answer — there is no partial credit at the counter.",
          where: "Every reply-all that answers the wrong thread; every report that totals what was asked to count; every exam mark lost to the final sentence unread.",
          connects: "The underline habit (the trap's first guard); the unit check (the trap's second guard, Lesson 3); the retell (the trap's third guard: say the question back).",
          how: "Walk the trap once, slowly, to feel it: read 'how many crates of rolls for Saturday?', skip the hunt, compute 5 × 24 = 120 (true!), answer '120 rolls' — and meet Amara's reply. Then run the guards in order: underline (crates, circled) → arithmetic (120 rolls) → bridge (÷24) → answer '5 crates'. Same effort; a different ending.",
        },
        {
          term: "The unit check — trying the answer on",
          what: "THE UNIT CHECK is the chapter's closing guard, run at the END of the solving: read the underlined question, look at the answer, and ask 'does my answer wear the unit the question asked for?' — 5 wears crates ✓; 120 would have failed it ✗. The check has a second question for word problems: 'does the size make sense?' (7 crates in a van — plausible; 700 — not). The unit check is the asked line's twin at the answer's end: the line graded the question at the start; the check grades the answer at the close. Together they close the loop Chapter 1 opened: question in, answer out, same question, same unit.",
          why: "Because checking is not Module 5's business alone — it starts HERE, at the cheapest possible point. The unit check costs five seconds and catches the exact failure mode this chapter taught: the right number in the wrong clothes. The size-glance catches its cousin, the absurd magnitude ('48 crates? in THAT van?'). Dee's version: 'I read the ticket's ask, then my answer, then ask myself the two questions — it is the cheapest code review I run.'",
          where: "The end of every problem, from here to the course's last page; the reply before pressing send; the form before pressing submit.",
          connects: "The asked line (graded at the start); the unit of the answer (what the check verifies); Module 5 (checking grown into a full craft).",
          how: "Run the check on the van question's answer, aloud: question — 'how many MORE crates fit under 300 kg with 240 kg loaded?'; arithmetic — 60 kg of space ÷ 8 kg per crate = 7.5, whole crates only → 7; check — does 7 wear crates? yes ✓; does 7 make sense for a van's spare 60 kg? yes ✓. Sent.",
        },
      ],
      figure: {
        file: "ps_m1_ch2_fig2_unit.png",
        caption: "Figure 1.5 — The unit and the siblings: the 120-roll fact set feeding three sibling questions (TOTAL: 5 × 24 = 120 rolls · LEFT: 120 − 96 = 24 rolls · EACH: 120 ÷ 5 = 24 rolls a day), each sibling with its favourite operation; the unit bridge (120 rolls ÷ 24 = 5 crates — divide to go up, multiply to come back); and the wrong-question trap drawn as a fork — '120 rolls' (perfect arithmetic, wrong unit) against '5 crates' (the ask, answered).",
        reading: [
          "Reading the picture: the left panel is the sibling family — one fact set (five crates, 24 a crate) branching into three questions, each stamped with the operation its asking word loves.",
          "Read the centre panel as the bridge: the count in rolls crossing to crates by dividing by the pack size — and the return lane marked (multiply), because bridges work both ways.",
          "Use the right panel as the warning: the fork where the morning went wrong — one arm ships 120 rolls (true, unanswered), the other ships 5 crates (the ask) — and the unit check standing at the fork, asking both its questions.",
        ],
      },
      exercise: {
        title: "Exercise — Units, siblings, the trap",
        task: "Part one: name the unit each question wants before solving: (a) 'how many juice packs for 36 bottles?'; (b) 'how much do 48 buns cost at 2 coins?'; (c) 'how long is the 7.3 km round at 12 km/h?'. Part two: write the three siblings (total, left, each) for the 48-bun fact set at 2 coins each. Part three: Ben answered '60' to the van message. Name the two mistakes inside that near-miss and the guards that catch each.",
        hint: "Part one: packs; coins; minutes — each announced by its asking word. Part two: total = 48 × 2; left takes away some sold count; each divides by a share count. Part three: a unit mistake (60 is kilograms, the ask is crates) and a constraint mistake (7.5 crates is not a whole crate).",
        solution: [
          "The units, named first: (a) PACKS — 36 bottles ÷ 6 bottles per pack = 6 packs (how many → count → things); (b) COINS — 48 buns × 2 = 96 coins (how much → money); (c) MINUTES — the round is 7.3 km at 12 km/h, and the bridge from km to minutes is the speed; 7.3 ÷ 12 of an hour ≈ 0.608 h ≈ 36.5 minutes (how long → time). Three questions, three units, all announced before arithmetic.",
          "The bun siblings, on 48 buns at 2 coins: TOTAL — 'how much are all the buns worth?' 48 × 2 = 96 coins (multiply). LEFT — 'after selling 30 buns, how many are left?' 48 − 30 = 18 buns (subtract; and its money sibling would be 96 − 60 = 36 coins taken). EACH — 'if 4 customers share the 48 evenly, how many each?' 48 ÷ 4 = 12 buns (divide). Same facts, three asks, three operations — the asking word picks.",
          "The near-miss, dissected: '60' is the SPACE REMAINING (300 − 240 = 60 kilograms) — mistake one, the unit (kilograms shipped where crates were asked); and even aimed correctly, 60 ÷ 8 = 7.5 crates is not loadable — mistake two, the whole-crate CONSTRAINT. Guard one, the underline (MORE CRATES circled); guard two, the unit check (does 7 wear crates? yes). Both mistakes were printed on the question; the guards are ten seconds each.",
        ],
      },
    },
  ],

  terminology: [
    ["Question sentence", "The one sentence in a note or message that could be answered with a number, a name or a time — usually last."],
    ["Asking word", "The word that announces the kind of answer wanted: how many, how much, how long, which, when."],
    ["How many", "Asking word for counts — its answers wear things: crates, bottles, people."],
    ["How much", "Asking word for amounts — most often money, sometimes quantity left or needed."],
    ["How long", "Asking word for time — its answers wear minutes, hours or days."],
    ["Which", "Asking word for a choice — its answer picks from a short list and says why."],
    ["When", "Asking word for a moment — its answer is a time: a day, a date, an hour."],
    ["Unit of the answer", "What a correct answer must wear — rolls or crates, coins or minutes; printed on the question for the reader who looks."],
    ["Unit rule", "An answer that does not wear the asked unit is wrong, even when its number is perfect."],
    ["Conversion step", "The bridge between units — rolls to crates divides by the pack size; minutes to hours divides by 60."],
    ["Sibling questions", "Questions sharing one fact set but wanting different answers: total, left, each."],
    ["Total", "The sibling that grows things together — multiplication or addition."],
    ["Left", "The sibling that takes away — subtraction, often after a sale or a spill."],
    ["Each", "The sibling that shares out — division by a count of days, people or boxes."],
    ["Wrong-question trap", "Answering a question nobody asked — the setting's question or a sibling — with perfect arithmetic and a useless result."],
    ["Underline habit", "Ten seconds before arithmetic: underline the question sentence, circle the asking word, name the unit."],
    ["Unit check", "The end-of-solving guard: does the answer wear the asked unit, and does its size make sense?"],
    ["Asked line, sharpened", "The problem book's line 1 with three parts: the question, its asking word, the answer's unit."],
  ],

};
