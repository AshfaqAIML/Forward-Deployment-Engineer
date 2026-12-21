// Course 5 (ps) — Module 5 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (why good minds take traps: the lazy shortcut).
// Arithmetic verified in scripts/ps_m5_math_check.py.

module.exports = {

  meta: {
    course: "Mathematical Problem Solving",
    courseId: "Course 5 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Checking and Improving Solutions",
    chapter: "Understanding Common Reasoning Errors",
    coverTitle: "Understanding Common Reasoning Errors",
    coverMeta: [
      "Module 5 — Checking and Improving Solutions · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 5 Chapter 2 — every ledger family has a trap that plants it",
      "Date: 7 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 5 · Mathematical Problem Solving — Module 5, Chapter 3: Understanding Common Reasoning Errors · FDE Academy",
    intro: {
      para: "Chapter 2 named the five mistake families — copied wrong, wrong operation, arithmetic slip, skipped step, wrong input — and the sharp reader has already asked the uncomfortable question: WHO makes these mistakes? The same tired hands, the same hasty copies, the same stale sources, week after week — because the mistakes are not random at all. They are caused. Behind every recurring family stands a small set of mental shortcuts that feel like thinking and are not, and this chapter takes them seriously as a subject: what the traps are, why they work on good minds, and how a named trap is already half-caught.",
      para2: "The module's founding specimen was a trap all along. 'Saturday is five crates' was not an arithmetic failure — Ben's arithmetic was flawless — it was the FAMILIAR ANSWER trap: yesterday's answer, warm and trusted, pasted onto today's question before the question was read. And the trap worked precisely because it usually pays: on thirty ordinary Saturdays, five crates WAS right, and the shortcut saved a division every single time. The trap's danger is not that it is wrong — it is that it is right often enough to feel like knowledge, and then quietly costs a festival. Every trap in this chapter has that shape: a shortcut that usually pays, and occasionally loses a week's takings.",
      para3: "Three lessons carry the chapter. Lesson 1 explains why traps exist at all — the lazy shortcut, the brain's economy, and the naming discipline that turns invisible habits into catchable things. Lesson 2 cards the first three traps: the familiar answer, the feels-right check, and one-example-is-enough — the family of trust unearned. Lesson 3 cards the last three: pattern-forever, the reversed if-then, and the round-number wish — the family of range and direction — and the TRAP DECK joins the check page as its third element, beside the verdicts and the ledger.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Three of them carry the craft — the trap, the lazy shortcut, and the deck — because reasoning errors are caught the way everything else in this book is caught: named, carded, and read again.",
    workedIntro: "The worked examples read three traps at full strength: the five-crate morning, replayed as a card; the new supplier's first crate — one example, one rule, one near-miss; and Dee's staging story — the trap that ships broken software at 3 a.m.",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Say what a reasoning trap is: a shortcut that usually pays and occasionally costs a week — and why that makes it dangerous, not evil.",
    "Explain why good minds take traps: shortcuts save real work, fatigue reaches for them, and repetition makes them feel like knowledge.",
    "Run the naming discipline: a trap named is half-caught — you cannot dodge a habit you have never seen.",
    "Read a trap card: the name, why it works on good minds, and the antidote that walks around it.",
    "Catch the familiar answer: yesterday's 'five crates' pasted onto today's card — the festival specimen, defeated by reading the fresh question.",
    "Catch the feels-right check: confidence counted as evidence — a feeling shares everything with the answer it vouches for.",
    "Catch one-example-is-enough: a rule trusted from a single case, tested on nothing, wrong about 24 + 22 = 46 where the rule's word said 2 × 24 = 48.",
    "Catch pattern-forever: a rule extended past its tested range into the fog — 12, 14, 16 stops predicts nothing without a test.",
    "Catch the reversed if-then: 'if all crates hold 24, this one does' is not 'if this one holds 24, they all do'.",
    "Catch the round-number wish: 304 rounded toward the answer you want — walls do not round, and 304 − 300 = 4 over is over.",
    "Keep the trap deck: six cards, read when a verdict fails and the family points at a habit — the check page's third element.",
  ],

  familiar: {
    paras: [
      "Monday morning after the festival, and Mr. Osei arrives with news: his cousin's bakery — the one that supplies half the street — is closing, and there is a new supplier, new vans, new everything. He hands over one crate as a sample. Ben counts it: 24 rolls, same as ever. 'Same as ever,' he writes on the new supplier's card, and starts to write 'crates hold 24' beside it — and stops, because Module 3's honest test is sitting in the front of his mind like a teacher at a desk: ONE crate is one case, and one case is not a test. The old Ben would have written the rule and ordered the festival follow-up by it. The new Ben writes instead: 'crate one holds 24 — rule untested' and counts the next delivery crate by crate.",
      "The count pays by the second van: crate two holds 22 rolls, not 24 — the new bakery packs short. Two crates hold 24 + 22 = 46 rolls where the pasted rule would have promised 2 × 24 = 48 — and an untested 'same as ever' would have shorted the shelf by 2 rolls a crate, quietly, every festival since. Amara, hearing the story, gets the quiet look she gets when a whole lesson walks into the shop wearing an apron. 'That is the third time this month the same shape has caught us,' she says. 'The five crates. The “it felt right”. Now “same as ever”. These are not accidents, Ben — they are HABITS, and habits have names. A market that names its habits catches them at the pen; a market that doesn't catches them at the till.'",
      "Dee, that evening, brings the outside world's version: her team keeps a deck of cards — literally, printed cards — of the reasoning traps that catch engineers, and new hires read the deck in their first week. 'Not because we are uniquely foolish,' she says. 'Because the traps catch EVERYONE — they are shortcuts the brain takes to save energy, and brains love energy. The deck does not make us immune. It makes the traps VISIBLE — and a visible trap at the moment of decision is caught; an invisible one rides the decision all the way to production.' Tonight Ben cuts six cards of card-stock, and the trap deck is born: the market's six named habits, each with its antidote, waiting in the problem book like a fire extinguisher — boring until the exact moment it is not.",
    ],
    transition: "We begin where every trap-catching begins: with what a trap is, and why the smartest mind in the market still takes them.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Why good minds take traps: the lazy shortcut",
      paras: [
        "This lesson explains traps themselves. What a reasoning trap is, why evolution and fatigue both recommend them, and the naming discipline that turns an invisible habit into a catchable card. The new supplier's first crate is the specimen the whole chapter keeps returning to.",
      ],
      concepts: [
        {
          term: "The trap — a shortcut that usually pays",
          what: "A REASONING TRAP is a mental shortcut that usually pays and occasionally costs a week. 'Saturday is five crates' saved Ben a division on thirty ordinary Saturdays — the shortcut was RIGHT, thirty times, and its being right is the trap: repetition paid the shortcut a wage of comfort until it felt like knowledge. A trap is never a stupid move; it is an efficient move whose price arrives late, in a lump, at the worst market hour. That is why traps are dangerous in exact proportion to how often they work.",
          why: "Because understanding this changes what catching means. You cannot catch a trap by trying to be smarter — the shortcut works precisely because it is efficient, and efficiency is what a busy brain reaches for by default. You catch a trap by seeing it AT THE MOMENT OF DECISION — which requires that it be named in advance, waiting in the deck, ready to be recognised. The market proverb holds: the trap you have named is a tool; the trap you have not named is a habit; the trap you have named and ignored is a choice.",
          where: "The five-crate order (familiar answer); 'checked it in my head' (feels-right); 'crate one holds 24, so crates hold 24' (one example); every rule pushed past its tests (pattern-forever); every backwards if-then; every convenient rounding.",
          connects: "Chapter 2's mistake families (traps are the CAUSES; families are the symptoms: the familiar answer plants wrong inputs, the wish plants wrong operations' acceptance); the trap card (this lesson's tool); the honest test (Module 3 — the original antidote, reborn as a card's stamp).",
          how: "Read the founding trap in card form: NAME — the familiar answer. HOW IT WORKS — yesterday's answer, warm from thirty repetitions, pastes itself onto today's question before the question is read. WHAT IT COST — the festival morning: 5 × 24 = 120 against a card that said 144. ANTIDOTE — read the fresh question first: the card at six o'clock, before the mouth says a number. One card, four lines, and the trap is half-caught before it strikes again.",
        },
        {
          term: "The lazy shortcut — the brain's economy",
          what: "THE LAZY SHORTCUT is the engine under every trap: the brain saves energy by reusing what worked, and it cannot tell 'worked' from 'was checked'. Repetition IS the brain's evidence — thirty right-feeling Saturdays outweigh one card, in the brain's court, every time. Fatigue strengthens the shortcut further: a tired mind reaches for the pattern before it reaches for the page, which is why traps strike hardest at the ends of shifts, at the ends of festivals, and at 3 a.m.",
          why: "Because blaming tiredness is useless and blaming people is worse — the economy is structural. The honest response is ARCHITECTURAL: put the fresh card where the tired eyes land (Module 1's stock card at the loading bay), make the read-back a ritual that runs before the mouth (Chapter 2's prevention), and keep the trap deck where the check page lives. You do not out-discipline an economy; you build around it, the way stairs are built around knees.",
          where: "End-of-shift change-making; festival-close order-drawing; late-night study sessions; the 3 a.m. incident, in Dee's world.",
          connects: "Chapter 2's blameless rule (the shortcut is structural, so the prevention is structural); Module 4's gates (a gate is a ritual that runs when judgement is tired — the lazy shortcut's architectural answer); the feels-right trap (next lesson — the shortcut wearing a checking costume).",
          how: "Watch the economy work: the third festival Saturday, tired, Ben reaches for the order form and the hand starts writing 'five' — and stops, because the card hangs where the hand lands, reading 144, and the mouth follows the card instead of the pattern. Nothing heroic happened: the ARCHITECTURE answered the shortcut. That is every prevention line in the error ledger, doing its quiet work forever.",
        },
        {
          term: "The naming discipline — a trap named is half-caught",
          what: "THE NAMING DISCIPLINE is the chapter's method: a trap caught in the wild gets a NAME, a card, and a place in the deck — because unnamed habits are invisible at the moment of decision and unmentionable afterwards. 'I pasted the familiar answer' is a sentence a market can work with; 'I made a mistake' is a sentence that teaches nothing and blames everything. The name must be short (it is used under pressure), honest about the temptation (no 'stupidity error' — the trap works because it is clever), and specific enough to recognise in a passing thought.",
          why: "Because recognition must beat the shortcut's speed, and only a pre-loaded name is fast enough. The shortcut fires in under a second — the name has to already be in the deck, already read twenty times, so the recognition is itself a habit. This is why Dee's team reads the deck in week one, before the traps have caught them: the naming is a vaccination, and it only works if it runs before the exposure.",
          where: "The trap deck (six cards and growing); the error ledger's family column (mistake families get names; so do their causes); every skill in this book, which is naming in disguise: step, chain, gate, wall, verdict.",
          connects: "Chapter 2's five families (names for symptoms; this chapter names the causes); the trap card format (next concept); the whole book's spine (naming turns fog into tools — Module 1 named the parts, Module 2 named the strategies, Module 3 named the rules, and now the traps get theirs).",
          how: "Run the discipline on a fresh catch: festival Monday, Ben almost writes 'crates hold 24' from one sample crate. THE CATCH — the pen stops (Module 3's honest test, sitting in memory). THE NAMING — 'one example is enough' — and the almost-rule is rewritten: 'crate one holds 24 — rule untested.' THE CARD — cut that evening, four lines, into the deck. THE DIVIDEND — crate two's 22 rolls, caught at the pen instead of the shelf, forever after.",
        },
        {
          term: "The trap card — four lines and an antidote",
          what: "A TRAP CARD is four lines: the NAME (short, honest, recognisable — 'the familiar answer'); HOW IT WORKS (the shortcut's true logic, stated without shame — yesterday's answer pastes itself onto today's question); WHAT IT COSTS (a real specimen, in numbers — the festival's 24 short rolls); and the ANTIDOTE (the road back that defeats this trap — read the fresh question before answering anything). The deck's six cards join the check page as its third element, and the reading ritual runs whenever a verdict fails and the family column points at a habit rather than a hand.",
          why: "Because a card is checkable armour and memory is not: six cards can be read in two minutes every Sunday, and every reading reloads all six recognitions at once. The card's fourth line is the reason the deck exists at all — the antidote is useless if it is remembered sometimes; a card carries it to the moment, the way Module 4's gates carried the wall's decision so the tired mind never had to improvise one.",
          where: "The check page, third element; read on Sundays and at festival eves; read at the moment a check fails for no arithmetic reason — when the family column says 'wrong input' and the input was FRESH, the cause is almost always a card in this deck.",
          connects: "The pattern deck (Module 3's artefact — cards of true rules; this deck holds the false moves, and the two decks face each other in the book: what to trust, and what to distrust); Chapter 1's roads (each antidote is a road back, chosen for the trap it defeats); the check page's spine (the four questions, upgraded by six cards).",
          how: "Read one card end to end, slowly — the round-number wish. NAME: the round-number wish. HOW IT WORKS: a number that ALMOST fits gets rounded toward the answer you want — '304 is about 300, and the wall is 300' — hope doing arithmetic. WHAT IT COSTS: a tailgate load at 304 kilograms on a 300 wall — 304 − 300 = 4 kilograms over is OVER. ANTIDOTE: walls round AWAY from the wish — toward the danger — and 'about' is a word for estimates, never for walls. Four lines, and the wish is caught forever after at the syllable 'about'.",
        },
      ],
      figure: {
        file: "ps_m5_ch3_fig1_deck.png",
        caption: "Figure 5.7 — The trap deck, opened: six cards in a row, each with its name in bold and its antidote stamped below — THE FAMILIAR ANSWER (read the fresh question first: the card at six o'clock), THE FEELS-RIGHT CHECK (a feeling shares everything with the answer it vouches for — walk a road), ONE EXAMPLE IS ENOUGH (one crate is one case: test the rule forward before trusting it), PATTERN-FOREVER (rules hold where tested; past the range is fog — re-test, then trust), THE REVERSED IF-THEN (the arrow points one way: 'all crates hold 24' says this crate does; this crate holding 24 says nothing about the rest), and THE ROUND-NUMBER WISH (walls round away from the wish — 'about 300' is over when it is 304) — with the deck's reading ritual written across the bottom: Sundays and festival eves, two minutes, six reloads.",
        reading: [
          "Reading the picture: the six cards are deliberately drawn like Module 3's pattern deck — because the two decks face each other in the problem book: one holds what to TRUST (tested rules), the other what to DISTRUST (the shortcuts that feel like trust).",
          "Read each antidote stamp as a road back, chosen for its trap: the fresh question kills the paste; the walked road kills the feeling; the forward test kills the single case; the re-test kills the fog; the one-way arrow kills the reversal; the away-rounding kills the wish.",
          "Use the bottom ritual as the deck's engine: the cards only catch at the moment of decision if the recognitions were reloaded recently — a deck that is never read is a deck that never fires.",
        ],
      },
      exercise: {
        title: "Exercise — Card the trap you caught",
        task: "Part one: write the four-line card for the one-example trap as it struck on Monday — name, how it works, what it costs, antidote — using the new supplier's numbers: crate one holds 24, crate two holds 22, two crates truly hold 24 + 22 = 46 rolls where the pasted rule promised 2 × 24 = 48. Part two: say which error-ledger family the trap would have planted if the pen had not stopped. Part three: write the ritual line that makes this trap loud forever — where does the counting happen, and when?",
        hint: "Part one: the cost is the 2 rolls a crate the shelf would have silently lost. Part two: which family is 'a perfect chain reading a moved world'? Part three: rituals live at the hand-off — the moment of arrival, before the signature.",
        solution: [
          "The card: NAME — one example is enough. HOW IT WORKS — the first case promises the rule: one crate held 24, so crates hold 24 — a sample size of one, wearing a rule's coat. WHAT IT COSTS — the new supplier's crate two held 22: two crates truly hold 24 + 22 = 46 rolls where the pasted rule promised 2 × 24 = 48, and every festival since would have shorted the shelf 2 rolls a crate, quietly. ANTIDOTE — one case is a CANDIDATE, not a rule: the honest test runs forward — predict, then check — before any order rides the rule.",
          "The family it would have planted: WRONG INPUT — the chain (crate count × rule = rolls) would have run perfectly on a rule the world had quietly broken; the ledger's family column would have read 'wrong input', and the cause column — written on the card — would have read 'one example is enough'.",
          "The ritual line: 'Crates are counted on arrival, before the signature — every crate, every supplier, every time.' The counting happens at the hand-off itself, in the receiving bay, before the load becomes a trusted page-number — which is the only place a trap is cheap to catch: at the pen, never at the shelf.",
        ],
      },
    },
  ],

};
