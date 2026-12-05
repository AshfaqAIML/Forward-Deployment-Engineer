// Course 4 (lg) — Module 1 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the grammar, the market and the decomposition. The first is the atom and the build — simples, compounds, connectives, the computed value. The second is the market read — rules parsed, idioms unmasked, censuses run, moods heard. The third is the reverse craft — decomposition, independence tested, nests computed, the hand-off written.",
    figures: [
      { number: "Figure 1.8", ref: "Lesson 1", note: "The atom (p, q, r — one claim each, independent values); the compound built ('p AND q' — the morning call parsed); the connective as the join's verb (AND · OR · NOT-coat); the computed value (the machine run twice: T,T → T · F,T → F)." },
      { number: "Figure 1.9", ref: "Lesson 2", note: "StallLine's rules parsed (the guard-pattern); the price cards unmasked ('no card, no sale' — NOT in coat); the components' census (three legs, three failure-modes); OR's two moods (inclusive · exclusive — differing at the both-true case)." },
      { number: "Figure 1.10", ref: "Lesson 3", note: "The three-step decomposition (NAME · FIND · TRACE); the parts' independence tested (Wednesday: q flips, p stands — 'a broken join is not a broken world'); the nest computed inward ('p AND (q OR s)'); the hand-off (the open question: four blank cells)." },
    ],
    tables: [
      "One table supports this chapter: the decomposition record in Guided practice (the compound / the components / the connective / the trace) — your world's compounds, parsed.",
    ],
  },

  practical: [
    "Pick three simple statements from your morning — the atom-test run on each (no join inside).",
    "Parse three rules from an app or appliance you use (components, connective, action — the guard-pattern).",
    "Unmask three printed idioms (a NOT-coat, an AND, an OR) from signs and fine print around you.",
    "Run a components' census on one compound you depend on — checks counted, failure-modes named.",
    "Flip one component's value in a compound you rely on — record what moved (the join) and what did not (the other parts).",
  ],

  mistakes: [
    { mistake: "The compound treated as one indivisible claim: 'orders stopped — everything is broken.'", why: "The compound is read whole ('OPEN: FALSE') without decomposing — so the diagnosis is global ('everything broken') when the truth is local (q: F — the till alone; the crate stands). Over-mourning follows: fixes aimed at the world instead of the part.", fix: "The decompose-first rule: OPEN: FALSE → components? (p, q) → values? (p: T, q: F) → the JOIN failed on q. The fix targets the till; the crate is fine. 'A broken join is not a broken world' — decomposition is the diagnosis's first move." },
    { mistake: "The connective misheard: 'cash AND card accepted' read as 'you must pay with both'.", why: "The AND's mood is missed: acceptance-AND (both welcome — either works) is read as requirement-AND (both needed). The customer produces two payment methods; the queue chuckles. The sentence's JOB (offering vs requiring) decides the AND's meaning.", fix: "The job-test on every connective: is this AND requiring (both needed: 'signature AND ID') or accepting (both welcome: 'cash AND card accepted')? Same word, different contracts — hear the sentence's purpose, then state the contract in your parse." },
    { mistake: "The OR's mood missed: 'rolls OR buns, one per customer' — the both-taker points at the card.", why: "The inclusive mood is assumed for every OR — but the limiting clause ('one per customer') makes it exclusive: exactly one. The both-true case yields F here, T for a plain inclusive OR — the compound's value differs exactly where the moods differ.", fix: "The mood-hearing: does the sentence ACCEPT both (inclusive: 'cash or card') or LIMIT to one (exclusive: 'one per customer')? State the mood in the parse ('OR — exclusive'), and Module 2's tables will formalise it (OR's row vs XOR's row differing at (T, T))." },
    { mistake: "The value invented for the compound: 'p AND q feels true — we're basically open.'", why: "The compound's value is guessed from the mood instead of computed from the parts — the mush returns at the compound layer. But the computed value is the whole point: parts' values + contract → value, no feelings involved.", fix: "The compute-don't-feel rule: read the parts (p: T — the slip; q: F — the counter), run the contract (AND demands both → F), accept the computed value (OPEN: FALSE). 'Basically open' is not a value; the machine's output is. Feelings may file complaints with the parts." },
    { mistake: "The census skipped: the compound trusted because it fired today.", why: "One successful firing is mistaken for health: the compound 'p AND q AND s' fired Monday, so it is trusted all week — while its three legs (slip, counter, hooks) each age toward failure silently. The census exists to prevent the surprise.", fix: "The census-habit: count the leans (three components — three checks — three failure-modes), and schedule the checks (each leg's source, each morning). The compound is only as healthy as its weakest component; the census is how you know which one to watch." },
    { mistake: "The nest read flat: 'p AND q OR s' computed left-to-right without brackets.", why: "The nesting is ignored — 'p AND (q OR s)' is read as '(p AND q) OR s' — and the two computations differ on real mornings (p T, q F, s F: nested → F; flat → F... but p F, q T, s F: nested → F; flat → F; and p T, q T, s F: both T — the difference hides until the storm-day: p T, q F, s T: nested → T; flat → F). The rule's meaning changed silently.", fix: "The bracket-discipline: nested compounds carry their brackets EXPLICITLY ('p AND (q OR s)'), and the computation runs INNERMOST-first. No brackets, no meaning — demand them before computing (and before signing anything with layered conditions). Module 2 will make the precedence official; the habit starts here." },
  ],

  guided: [
    {
      title: "Activity 1 — The parse floor (10 minutes)",
      text: "Collect five compounds from your world (two app-rules, two printed idioms, one spoken condition) and parse each: components named (whole sentences), connective found (the verb beneath the idiom), action or consequence stated.",
      tableNote: "Table 1 — My parse record",
      headers: ["The compound (as found)", "The components", "The connective", "The action / consequence"],
      widths: [30, 24, 14, 32],
      rows: [
        ["(example: crate's in and till's open, so orders", "p, q", "AND", "orders fire"],
        ["(my compound 1)", "( )", "( )", "( )"],
        ["(my compound 2)", "( )", "( )", "( )"],
        ["(my compound 3)", "( )", "( )", "( )"],
        ["(my compound 4)", "( )", "( )", "( )"],
        ["(my compound 5)", "( )", "( )", "( )"],
      ],
      tableAfter: "Read the finished record as the grammar, working: five compounds parsed — components, verbs, actions — the market's language, transparent.",
    },
    {
      title: "Activity 2 — The census and the mood (10 minutes)",
      text: "Run a components' census on your most important compound (how many checks? how many failure-modes? which leg would you watch?) — then mood-check two ORs in your world (inclusive or exclusive?), stating the both-true case for each.",
    },
    {
      title: "Activity 3 — The flip and the nest (15 minutes, the chapter's artifact)",
      text: "Take one compound you depend on: decompose it fully (three steps), flip one component's value and record what moved and what did not (the parts' independence, witnessed), then build and compute one nested compound of your own on two occasions (innermost first). Close by writing your open question for Module 2 — the four blank cells of 'p AND q'.",
      tableNote: "Table 2 — My decomposition record",
      headers: ["The step", "The working", "The result"],
      widths: [26, 44, 30],
      rows: [
        ["(decompose)", "(components · connective · trace)", "(the compound, parsed)"],
        ["(the flip)", "(one component's value changed)", "(the join moved; the other parts stood)"],
        ["(the nest)", "(innermost first, two occasions)", "(computed both days)"],
        ["(the open question)", "'when is p AND q true? (T,T) (T,F) (F,T) (F,F)'", "(four blank cells — M2 fills them)"],
      ],
      tableAfter: "Keep the record: one compound decomposed, one flip witnessed, one nest computed, one question written — the grammar handed over with its contracts alive. Module 2 fills the cells.",
    },
  ],

};
