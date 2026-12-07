// Course 5 (ps) — Module 2 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the inverse road and its rules).
// Arithmetic verified in scripts/ps_m2_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Problem-Solving Strategies",
    chapter: "Working Backwards",
    coverTitle: "Working Backwards",
    coverMeta: [
      "Module 2 — Basic Problem-Solving Strategies · Chapter 3 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: the step chain (Chapter 2) and the undo partnership (Chapter 1)",
      "Date: 6 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 2, Chapter 3: Working Backwards · FDE Academy",
    intro: {
      para: "Some of the working world's best questions are asked from the wrong end. 'The till held 298 coins at close — what did the day take?' 'Rosa was back at 12:15 — when did she leave?' 'The bottles crossed the cold promise at about 7:35 — how do you know?' Each of these knows the END and asks for the START, and the strategy that answers them is WORKING BACKWARDS: undo each step with the step's inverse, in reverse order, until the question's own number returns. The learner has already done it — Chapter 1's choosing-backwards, Chapter 2's latest departure — and this chapter promotes the instinct to a tool with a name, two rules and a shelf of its own.",
      para2: "The stall supplies the mystery. Sunday evening closes sweet and tired, and Amara banks the day: the till held 298 coins, the float was 40, so the day took 258 — and there the sweetness ends, because the tally sheet's bun line is one long thumb-smudge. The rolls took 96 coins (Ben can read that), the juice took 108 (StallLine can prove that), but the buns are gone. 'Do we re-guess the whole day?' Ben asks. Amara smiles the smile of a person holding the answer's shape: 'We know where it ENDS. Walk it home.' And the smudged bun line walks home in three un-steps: 298 − 40 = 258, 258 − 96 − 108 = 54 bun coins, 54 ÷ 2 = 27 buns — the smudge rebuilt, sold and priced and banked, from the far end of the day.",
      para3: "Three lessons carry the chapter. Lesson 1 builds the inverse road itself: the inverse operations, the reverse-order rule, and the test for when backwards is even the right direction. Lesson 2 runs the till home — the smudged line in three un-steps, the latest departure carried from Chapter 2, and the Sunday start-time rebuilt from a 12:15 return. Lesson 3 teaches the mixed road, where a problem is half-known at both ends and the solving runs forward and backwards to a meeting point in the middle — and mounts Tool 3 on the shelf beside the chooser and the chain.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The heart of the list is the inverse pair — the undo partnership of Chapter 1, now with its rules written down — because working backwards is nothing more than that partnership, walked from the far end.",
    workedIntro: "The worked examples run the day from both ends: the smudged bun line rebuilt in three un-steps and proved by a forward walk that rebuilds the till at 298 exactly; the latest departure computed for two different chains (81.5 minutes and the bakery-slow 93.5); and the bank-run question, where Thursday's 15:00 takings and the 19:00 bank deadline meet in the middle at a needed rate of 31 coins an hour. Each example ends with the rebuilt given — the backwards answer's own proof.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what working backwards is: undoing a chain's steps with inverse operations, in reverse order, from a known end to a wanted start.",
    "Name the inverse pairs off the shelf: addition undone by subtraction, subtraction by addition, multiplication by division, division by multiplication.",
    "Apply the reverse-order rule: the LAST step done must be the FIRST step undone.",
    "Run the direction test: if the END is known and the START is wanted, the road runs backwards.",
    "Rebuild a smudged or missing middle from both its neighbours: the tally line that walks home from the till.",
    "Compute a latest departure: deadline minus chain, rounded to the safe side.",
    "Solve the mixed road: run forward from the known start, backward from the known end, and find the meeting point.",
    "Turn a needed-total into a needed rate: so many coins, so many hours, so many coins per hour.",
    "Prove a backwards answer with a forward walk: the rebuilt start, run forward again, must return the known end.",
    "Recognise when backwards is wasted work — the direction test said no — and solve forward instead.",
    "Mount Tool 3 on the strategy shelf: working backwards, with its two rules and its proof step.",
  ],

  familiar: {
    paras: [
      "Sunday evening, the shutters down, the till open on the counter. Amara counts 298 coins — notes folded, coins stacked — and writes the number on the bank slip. Then she picks up the tally sheet and stops. The bun line is a thumb-wide smudge, Sunday's sun having done its worst: where the buns were written, there is now only a grey ghost. 'Ninety-six on the rolls,' Ben reads, 'one hundred and eight on the juice — the StallLine export proves the juice. But the buns...' The buns are the day's missing tooth.",
      "'We know where the day ENDS,' Amara says, tapping the bank slip. 'Two hundred and ninety-eight at close. The float was forty this morning — I remember setting it. So the day took...' and she is already walking it home: 298 − 40 = 258 coins of takings. Ben catches the rhythm and takes the next un-step: the rolls can be removed because they are readable — 258 − 96 = 162 — and the juice because StallLine proves it — 162 − 108 = 54 coins left over. 'Fifty-four coins,' he says slowly, 'that can only be the buns.' And the last un-step is the price, which never smudged: buns are 2 coins each, so 54 ÷ 2 = 27 buns sold. The grey ghost has a number, and the number walked home from the far end of the day.",
      "The proof is the sweetest part, and Amara insists on it before the slip goes in the envelope: run the day FORWARD again with the rebuilt buns — 27 buns at 2 coins is 54, rolls 96, juice 108, takings 96 + 54 + 108 = 258, plus the 40-coin float = 298. The till at close, rebuilt exactly, from a number that was smudged beyond reading an hour before. 'We did not guess it,' Amara says, sealing the envelope. 'We un-did it.' And Dee, who has been pretending not to listen from the corner table, writes one line in her notebook and turns it around so Ben can read it: 'That is how every reconciliation I have ever run works. You are welcome for the career.'",
    ],
    transition: "We begin with the road itself: the inverses, the reverse order, and the test that says when to walk it.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The inverse road: undo partners and the reverse-order rule",
      paras: [
        "This lesson builds the road backwards walking is done on. The inverse operations as undo partners; the reverse-order rule that keeps the un-steps honest; and the direction test that says whether this road is even the right one.",
      ],
      concepts: [
        {
          term: "The inverse operations — each job's undo partner",
          what: "Every operation has an INVERSE — the operation that undoes it: addition is undone by subtraction (joined piles can be un-joined), subtraction by addition (what was removed can be put back), multiplication by division (repeated groups can be dealt back out), division by multiplication (what was shared can be regathered). The pairs are old friends from Chapter 1's choosing-backwards; tonight they stop being a check and become a ROAD. The stall wears all four: the till's joins (takings + float) are un-joined by subtraction; the 2-coin bun repeats are un-done by division (54 ÷ 2); the 24-roll crates, un-multiplied, say 120 ÷ 5 = 24 rolls per crate where no forward count exists anymore.",
          why: "Because 'undo' is a stronger promise than 'check'. A check says the answer is consistent; an undo says the answer is REACHABLE — it can be walked back to a number the world actually gave. Arithmetic that can be inverted is arithmetic that can be audited, and the market knows it instinctively: the night count un-adds the day's sales, the bank un-divides the bags, the reconciliation un-joins the totals. Every audit the learner will ever run is the undo partnership walking a chain home.",
          where: "Every till recount, bank reconciliation and stock audit; every undo in every piece of software; every 'let me double-check that' ever said with a pen.",
          connects: "Chapter 1's choosing-backwards (the check, promoted); Chapter 2's backwards walk (the whole-chain version); the reverse-order rule (next concept: which undo goes first).",
          how: "Say the four pairs aloud, with a stall specimen each: 96 + 54 + 108 = 258 un-joins as 258 − 108 − 54 = 96; 12 × 2 = 24 coins un-repeats as 24 ÷ 2 = 12 buns; 120 ÷ 24 = 5 crates un-shares as 5 × 24 = 120 rolls; 20 − 3 = 17 un-removes as 17 + 3 = 20, the note. Four roads, four directions, one partnership.",
        },
        {
          term: "The reverse-order rule — last done, first undone",
          what: "THE REVERSE-ORDER RULE is working backwards' one law: the LAST step the chain ran is the FIRST step the un-chain undoes. Socks and shoes: put on socks, then shoes; take off shoes, then socks — the morning's order reversed at night, step for step, because each undo must find the world as the step left it. The till chain ran float-in, then rolls, then buns, then juice, then close-of-till; walking home must start at the close and end at the float. Undo in the forward order and the world's states do not line up: you cannot un-join the rolls from a total before you have un-joined the float that entered after them.",
          why: "Because the law is the difference between walking home and wandering home. A chain is a sequence of worlds — world after step 1, world after step 2 — and each undo restores one world, in reverse. The beginner who undoes in the wrong order gets numbers that are arithmetically perfect and refer to no world that ever existed: a 54 that is not the bun coins because the float was still inside it. Reverse order is not a preference; it is what makes each un-step's output MEAN something.",
          where: "Socks and shoes; undo in every text editor; the reverse of any recipe ('un-bake' the cake by un-mixing before un-heating); every restore point in software.",
          connects: "The step chain (Chapter 2: the chain being un-walked); the named output (each un-step's output must name the world it restores); the smudged line (Lesson 2: the rule doing real work).",
          how: "Write the till's forward chain with worlds: start 40 float → +96 rolls → world 136 → +54 buns → world 190 → +108 juice → world 298. Now walk home: 298 − 108 = 190 (the after-buns world), 190 − 54 = 136 (the after-rolls world), 136 − 96 = 40 (the float world — the morning itself). Three un-steps, three worlds restored in reverse, the last done first undone, exactly.",
        },
        {
          term: "The direction test — when the road runs backwards",
          what: "THE DIRECTION TEST asks one question before any walking starts: which end of the chain does the question KNOW, and which end does it WANT? If the END is known and the START is wanted — the till at close is known, the day's buns are wanted — the road runs backwards. If the start is known and the end is wanted — Rosa leaves at 9:30, when is she back? — the road runs forward, and working backwards would be the long way to a short answer. The test takes five seconds and saves whole wrong roads; its most common verdict, honestly, is 'forward' — backwards is a tool for questions that arrive from the far end, and the working world sends plenty but not all.",
          why: "Because the beginner's newest hammer wants every problem to be its nail: the chapter teaches backwards, so backwards gets tried on everything, including the forward questions it makes longer. The test names the choice BEFORE effort is spent, exactly the way Chapter 1's chooser named the operation before arithmetic — a decision made in five seconds, at the door, instead of a wrong road discovered after twenty minutes of walking it. Tools on this shelf are chosen by their questions, and this tool's question is: 'what did it come FROM?'",
          where: "Every word problem ever read ('the till HELD 298 at close...'); every schedule worked from a deadline; every estimate of what a total used to contain.",
          connects: "Chapter 1's chooser (the same decision-at-the-door discipline); the mixed road (Lesson 3: when the answer is BOTH ends, and the road runs from both); Chapter 6 (estimation, the direction test's rough cousin).",
          how: "Run the test on three real questions aloud: 'The till held 298 — what did the day take?' (end known, start wanted: BACKWARDS). 'Rosa leaves at 9:30 — when is she back?' (start known, end wanted: FORWARD — Chapter 2's road). 'The bank needs 300 by 19:00 and we have 176 at 15:00 — how many coins an hour?' (BOTH ends known: the mixed road, Lesson 3's subject). Three questions, three roads, chosen at the door.",
        },
        {
          term: "The undo chain, written — the operation line, reversed",
          what: "THE UNDO CHAIN is Chapter 1's operation line turned around: the steps written in reverse order, each with its operation swapped for its inverse and each output named for the WORLD it restores. For the till: close − 108 juice = after-buns 190 · after-buns − 54 buns = after-rolls 136 · after-rolls − 96 rolls = float 40. Written before walking — write-before-run survives its own reversal — the undo chain is a plan like any other, and it can be checked link by link exactly as Chapter 2 checked the forward kind. The names carry the meaning: '190' is not a number, it is the till AFTER the buns — a world, restorable and checkable.",
          why: "Because undo chains done in the head go wrong in exactly the way forward chains do: fat steps, skipped steps, unnamed outputs — with the added danger that each un-step's output must name a WORLD THAT ONCE EXISTED, and only the written name proves it did. The undo chain also hands the strategy to a stranger: Amara can audit Ben's un-walk in ten seconds because every un-step says which world it restored, and that auditability is the difference between a solved mystery and a lucky number.",
          where: "The audit trail of every bank and bookkeeper; the back-out plan every engineer writes before a risky change; the reverse of any set of written instructions.",
          connects: "The operation chain (Chapter 1, reversed); the named output (its proudest moment: naming worlds); the proof walk (Lesson 2: the undo chain's final check, run forward).",
          how: "Write the till's undo chain tonight, from the bank slip: 298 close − 108 juice coins = 190 after-buns · 190 − 54 bun coins = 136 after-rolls · 136 − 96 roll coins = 40 float. Four worlds, three un-steps, one morning — and the float that returns is the number Amara remembers setting, which is the walk's own proof arriving on time.",
        },
      ],
      figure: {
        file: "ps_m2_ch3_fig1_undo.png",
        caption: "Figure 2.7 — The inverse road: the four undo pairs as two-way streets (join ↔ remove: 96 + 54 + 108 = 258 and 258 − 108 − 54 = 96; repeat ↔ share: 27 × 2 = 54 and 54 ÷ 2 = 27); the reverse-order rule as socks-and-shoes (the till's worlds walked home: 298 close → 190 after-buns → 136 after-rolls → 40 float, last done first undone); the direction test at the road's mouth ('end known, start wanted? — walk backwards · start known, end wanted? — walk forward · both ends known? — the mixed road, Lesson 3'); and the undo chain written with world-named outputs.",
        reading: [
          "Reading the picture: the left panel is the two-way street — each operation with its undo partner, one stall specimen travelling each way, arrows pointing both directions.",
          "Read the centre panel as the worlds: the till's four states drawn as stepping stones forward and un-stepped in reverse — 298, 190, 136, 40 — with the socks-and-shoes rule stamped under the reversed arrows.",
          "Use the right panel as the road's mouth: the direction test as a signpost with its three verdicts, and the undo chain written beneath in its world-named form. The signpost is the chapter's front door; every worked example walks through it first.",
        ],
      },
      exercise: {
        title: "Exercise — Pairs, worlds, directions",
        task: "Part one: for each computation, say its undo partner and run it: (a) 5 crates × 24 rolls = 120 — un-repeat it; (b) 20 − 6 = 14 — un-remove it; (c) 54 ÷ 3 = 18 each — un-share it. Part two: write the worlds of this morning chain and walk it home: start 40 float → +54 buns → +96 rolls → +108 juice → close. Part three: run the direction test on three questions of your own day — one backwards, one forward, one both-ends (mixed).",
        hint: "Part one: undo is the inverse operation on the answer — the answer of the forward walk is the start of the backward one. Part two: four worlds, three un-steps, names on every world. Part three: 'when did it START?' questions run backwards; 'when does it END?' questions run forward; 'how much per hour from here to there?' questions are mixed.",
        solution: [
          "The pairs, run: (a) un-repeat is divide: 120 ÷ 5 = 24 rolls per crate — the count the crates once contained, rebuilt from the count of crates. (b) un-remove is add: 14 + 6 = 20 — the note, restored. (c) un-share is multiply: 18 × 3 = 54 — the whole, regathered from its parts. Three forwards, three backwards, every answer on the far side proven by the undo.",
          "The worlds, written and walked: start 40 (the float, morning) → +54 buns = 94 after-buns → +96 rolls = 190 after-rolls → +108 juice = 298 close. Walked home, reverse order: 298 − 108 = 190 (the after-rolls world), 190 − 96 = 94 (the after-buns world), 94 − 54 = 40 (the morning itself). The last done was the juice, and the first undone was the juice — the rule holding on a real morning.",
          "My three directions: BACKWARDS — 'the milk carton is empty after 5 days; how much did we drink a day?' (end known, start wanted: the empty carton walked back to its full beginning). FORWARD — 'I leave at 8:15 with 52 minutes of chain; when do I arrive?' (start known, end wanted). MIXED — 'the phone battery is at 40% and must last to 20:00; how much screen time an hour can I spend?' — both ends known, a needed rate in the middle: exactly the bank-run question, wearing a battery.",
        ],
      },
    },
  ],

};
