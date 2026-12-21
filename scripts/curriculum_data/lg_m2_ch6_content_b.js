// Course 4 (lg) — Module 2 Chapter 6 content, part B: Lesson 2
// (Booleans at work: flags, states, Shannon's switches) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Booleans at work: flags, states, and Shannon's switches",
      paras: [
        "The value is met; this lesson finds it at work. FLAGS and STATE are read (Booleans stored and driving behaviour), FEATURE TOGGLES are introduced (the guard rules that ship with the product), Shannon's story is told (1937 — the Boolean in silicon), and Module 1's week atlas is rendered as Booleans: the whole course's first artifact, machine-readable at last.",
      ],
      concepts: [
        {
          term: "Flags and state — the Boolean remembers",
          what: "A FLAG is a Boolean variable with a job: to REMEMBER one fact for the system — is_open, sold_out, banned, paid, delivered, is_admin. Collected together, the flags are the system's STATE: the whole set of remembered facts that decides what the system does next. When the runner rule fires, it reads flags; when the toggle flips in_stock, it writes one; when the dashboard prints ACCEPT: TRUE, it is reporting a computed read of flags. The lifecycle is the value's economy: a check writes it (the count: seven → queue_long = TRUE), a computation reads it (queue_long AND awning), a behaviour follows it (call the runner) — and the next morning, the world rewrites it all again.",
          why: "Because the flag is where the module's arithmetic becomes a SYSTEM's memory: rules without state are calculators (the same inputs, the same answer, forever); rules with flags are machines that evolve (Monday's sold_out is Tuesday's bake-more). The beginner who reads a flag as 'a Boolean that remembers' stops being confused by the two great patterns of production code: the guard that reads flags set elsewhere, and the toggle that writes the flag another guard reads — the course's own toggle (sold_out = NOT in_stock), now revealed as one link in a state machine's chain.",
          where: "Every system's remembered facts; UI state (loading, empty, error); order pipelines (paid, packed, shipped, delivered); permissions (is_admin).",
          connects: "Chapter 3's toggle (one flag, computed from another — state, wired); the guard pattern (the rules that READ state); the atlas (a week of state, next-but-one).",
          how: "Read one order's state as a flag row: paid = TRUE (the ledger), packed = TRUE (the shelf), shipped = FALSE (the van is out), delivered = FALSE. Then one rule on it: shipped OR delivered → 'on its way': F OR F = FALSE — still with the packer; and NOT shipped AND packed → T AND T = TRUE — packed, awaiting the van. Two rules, four flags, the order's whole story computed from memory.",
        },
        {
          term: "Feature toggles — the guard rules that ship",
          what: "A FEATURE TOGGLE is a flag with a special job: it turns a feature ON or OFF for the whole product, from a settings screen, WITHOUT a re-release. Dee's console runs them: new_design_on, checkout_v2, beta_pricing — each a Boolean, shipped inside the code, read by a guard at every relevant line ('if new_design_on AND NOT legacy_browser, serve the new design'). The economics: features ship dark (toggle FALSE), get enabled for a test market (TRUE for some), and roll back in seconds when something breaks (set it FALSE — no code change, no deployment, one flag). The toggle is the industry's most-used Boolean and its most-used guard, all in one setting.",
          why: "Because the toggle shows Booleans running a BUSINESS, not just a rule: launch timing, market experiments, gradual rollouts, instant rollbacks — all of it is flags read by guards, and all of it is this module's arithmetic wearing a suit. The learner who can read a toggle's guard ('if flag AND conditions, new path; else old path') understands how modern products are actually operated — and why the FDE's customer conversations so often end in a toggle list: 'which of these behaviours do you want on, for whom, under what conditions?'",
          where: "Every modern product's settings screen; launch rollouts and experiments; kill switches; the config files of every deployment.",
          connects: "The guard pattern (the toggle's reader); the flags (the toggle is one); Chapter 5's compounds (the toggle's guards are compounds: flag AND conditions).",
          how: "Read one toggle's guard, parts named: 'if (new_design_on AND NOT legacy_browser) OR is_admin, serve the new design' — the flag (new_design_on: the business switch), the condition coat (NOT legacy_browser: the technical safety), the override arm (is_admin: the team always sees it). Then the rollback story: the design breaks on Safari — new_design_on set FALSE for the affected market, one setting, thirty seconds, no deploy: the Boolean, running the release.",
        },
        {
          term: "Shannon's switches — the Boolean in silicon",
          what: "The third name's story, told in full. Claude Shannon, 1937, a master's thesis: Boole's 1854 algebra can run on ELECTRICAL SWITCHES — a circuit with the switch closed (current flowing) holds TRUE; the switch open (no current) holds FALSE; switches in SERIES compute AND (current must pass both); switches in PARALLEL compute OR (either path passes); a switch's opposite wiring computes NOT. Boole's quantities became voltages, the module's belt became circuits, and every processor since — the phone, the laptop, the console — is that idea stacked to billions of switches, computing the module's five operations (and one more: memory — a circuit that holds its own state, the flag, in silicon).",
          why: "Because the lineage's last link explains why THIS course sits in a digital academy: the learner has spent five chapters computing by hand what silicon computes by physics, and the hand-method is not a toy — it is the same algebra, at human speed. The story also completes the course's dignity arc: Aristotle gave reasoning its shape, Boole gave it values, Shannon gave it a body — and the learner's notebook, the console and the processor are the same craft at three speeds: pen, app, silicon.",
          where: "Every chip ever made; the AND/OR/NOT gates that build every computer; the memory cells that hold every flag.",
          connects: "Boole (the values Shannon wired); the belt (the gates: series AND, parallel OR, inverted NOT); the flags (memory circuits — state, in silicon).",
          how: "Draw the three gates on paper, switches as lines: AND — two switches in SERIES: current passes only if BOTH closed: (closed AND closed) = TRUE flows. OR — two switches in PARALLEL: either path passes: (closed OR closed). NOT — the inverted wiring: press the switch, the light goes OFF: the flip, in copper. Then the sentence: 'every gate in every chip is one of these three lines — and the module's belt is the chip's alphabet.'",
        },
        {
          term: "The atlas as Booleans — Module 1's week, machine-readable",
          what: "The course's oldest artifact, rendered in the module's newest vocabulary: Module 1's week atlas — the five-by-five grid of statements and days, each cell a checked truth value — is a TABLE OF BOOLEANS, and every row a flag across time: crate = [T, T, F, T, T] (Monday to Friday), till = [T, T, T, T, T], tuesday = [F, T, F, F, F], awning = [T, T, F, T, T], queue_long = [T, T, F, F, T]. Machine-readable: any module rule can now be run across the whole week at a stroke — 'open for orders' = (crate AND till) → [T, T, F, T, T]: closed exactly one morning, found without a single re-check of the world.",
          why: "Because this is the bridge to Module 3 in miniature: a truth table IS a grid of Booleans — statements (or compound expressions) down one side, cases (or days) across the top, every cell computed once and complete. The atlas rendered as Booleans lets the learner SEE their own recent history in the shape of the next module's central artifact — the table stops being an abstraction and becomes 'the atlas, formalised'. And the exercise of running one rule across a week is exactly Module 3's work (evaluate the expression for every case), done on the learner's own data first.",
          where: "The bridge to Module 3's truth tables; time-series of flags (every system's history); the diploma's exhibit A.",
          connects: "Module 1's atlas (the artifact, promoted); Chapter 5's compute inward (the rule, run per column); Module 3's tables (the shape, formalised).",
          how: "Run one rule across the rendered week, column by column: 'open for orders' = (crate AND till): Mon (T AND T) = T · Tue T · Wed (F AND T) = F · Thu T · Fri T → [T, T, F, T, T]: closed Wednesday (the crate never came). Then one more, compound: (crate AND till) OR queue_long → [T, T, F, T, T] OR [T, T, F, F, T] = [T, T, F, T, T] — Wednesday stays closed: even a long queue cannot open an un-crated stall. The week, computed.",
        },
      ],
      figure: {
        file: "lg_m2_ch6_fig2_flags.png",
        caption: "Figure 2.17 — Booleans at work: flags and state (the Boolean that remembers — one order's story as a flag row: paid, packed, shipped, delivered, with two rules computed from the memory); feature toggles (the guard rules that ship: flag AND conditions, rolled back in seconds — the Boolean running the release); Shannon's switches (1937: series-switches AND, parallel-switches OR, inverted-wiring NOT — Boole's algebra in copper, every chip since); and the atlas as Booleans (Module 1's five-by-five week rendered as flag rows, one rule run across it: closed Wednesday, found without a re-check).",
        reading: [
          "Reading the picture: the left panel is the flags — one order drawn as a row of four tokens (paid T · packed T · shipped F · delivered F) with two guard-reads computed beneath ('on its way': F — still with the packer; 'packed, awaiting the van': T).",
          "Read the centre panel as the toggles and the silicon: the toggle's guard printed as a card (flag AND NOT legacy_browser, OR is_admin) with the rollback story beneath (one setting, thirty seconds, no deploy); and beside it, Shannon's three circuits — series (AND), parallel (OR), inverted (NOT) — the belt in copper.",
          "Use the right panel as the atlas: the five-by-five grid redrawn as flag rows, all TRUE/FALSE, with the rule (crate AND till) run across the week — the Wednesday column crossed (F): closed, found by computation alone. The diploma's exhibit A, machine-readable.",
        ],
      },
      exercise: {
        title: "Exercise — Flags, toggles, silicon, atlas",
        task: "Part one: read one process from your own week as a flag row (four-plus flags), then compute two rules on it. Part two: find one feature toggle you personally use (dark mode, beta features) and write its guard as you would guess it. Part three: render one repeating pattern of your week as a Boolean row across five days, and run one rule across it.",
        hint: "Part one: e.g., a parcel: ordered T, dispatched T, delivered F, signed F → 'on its way': T OR F... dispatched OR delivered = T. Part two: e.g., dark_mode_on AND NOT legacy_browser. Part three: e.g., gym = [T, F, T, F, T] → 'three sessions' — and (gym AND early): per-day AND of two rows.",
        solution: [
          "The flag row (my parcel): ordered = TRUE (the email), dispatched = TRUE (the tracker), delivered = FALSE (the doorstep — nothing yet), signed = FALSE. Rule one — 'on its way': dispatched OR delivered → T OR F = TRUE (the tracker did it). Rule two — 'complete': delivered AND signed → F AND F = FALSE (both legs outstanding). Four flags, two rules, the parcel's whole story computed from memory.",
          "The toggle (my own): dark mode — the guard as I would write it: dark_mode_on AND NOT legacy_browser, OR is_admin... more honestly: (dark_mode_on AND NOT legacy_browser): the flag (my setting), the coat (the browser that cannot render it), and the team's override arm if there is one. The rollback economics: the feature breaks — the flag flips FALSE for the affected users, one setting, no re-release: the Boolean, running the product.",
          "The atlas row (my week): gym = [T, F, T, F, T] (Mon, Wed, Fri — the habit), early = [T, F, F, F, T] (mornings kept on two of them). The rule — 'a strong day': gym AND early → [T, F, F, F, T]: two strong days, found by running one rule across five columns — the atlas exercise, on my own week, the bridge to Module 3 walked personally.",
        ],
      },
    },
  ],

  terminology: [
    ["Boolean", "A value with exactly two members, TRUE and FALSE — like a number, but two. Named for George Boole; storable, copyable, comparable, passable."],
    ["Boole (1854)", "George Boole, The Laws of Thought: true and false as quantities you compute with — logic becomes algebra, ninety years before a machine could run it."],
    ["Shannon (1937)", "Claude Shannon: Boole's algebra on electrical switches — TRUE a voltage, FALSE none. Every processor since is the idea, stacked."],
    ["Comparison", "A Boolean producer: numbers (or strings) in, truth out — 7 > 5 → TRUE. The bridge from Course 2's arithmetic into logic."],
    ["Comparison operators", "The producer machines: > < == != >= <= — each takes two values and emits one Boolean."],
    ["Flag", "A Boolean with a job: to REMEMBER one fact for the system — is_open, sold_out, banned, paid."],
    ["State", "The system's whole set of remembered facts — the flags together, deciding what happens next."],
    ["Feature toggle", "A flag that turns a feature on or off for the product, from a settings screen, without a re-release — the industry's most-used Boolean."],
    ["Kill switch", "The toggle's emergency use: one flag set FALSE, feature off, seconds — the rollback as a Boolean."],
    ["Series / parallel", "Shannon's wiring: switches in series compute AND (both must pass); switches in parallel compute OR (either path)."],
    ["Gate", "A circuit computing one Boolean operation — AND, OR, NOT — the chip's alphabet, and the module's belt in silicon."],
    ["Type error", "The machine's refusal to mix kinds: TRUE + 1 is not arithmetic — the Boolean is its own kind of value."],
    ["Boolean type", "The value's names in code: bool (Python), boolean (TypeScript), Boolean (Java) — one family, many spellings."],
    ["Machine-readable", "A fact's form when it is a stored Boolean, not a sentence — Module 1's atlas, rendered."],
    ["Atlas (rendered)", "The week's five-by-five grid as Boolean rows — the course's first artifact, now data, and Module 3's truth-table shape in miniature."],
    ["OPERATED", "The module's diploma word — the sixth stamp on the course's belt: SORTED, NAMED, VALUED, JOINED, NEGATED, OPERATED."],
  ],

};
