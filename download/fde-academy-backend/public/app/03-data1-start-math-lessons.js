lesson({
  id: "st-1", course: "start", stage: "s1", module: "Getting ready", chapter: "Orientation", minutes: 10,
  title: "What is a Forward Deployed Engineer?",
  objectives: ["Say in one sentence what an FDE does", "Name the three skills the academy trains", "Explain why mathematics comes first here"],
  blocks: [
    { t: "p", x: `A ${T("forward-deployed-engineer", "Forward Deployed Engineer")} works directly with customers. When a bakery cannot trust its sales numbers, or a retailer wants an assistant that answers only from its own FAQ, an FDE sits with the people who understand the problem, works out what mathematics and software can honestly deliver, builds it, and explains it in plain language. The job is equal parts listener, modeller, builder and translator.` },
    { t: "p", x: `Many engineers rarely meet customers. An FDE is deployed to the edge — the customer's actual problem — which is why the role is named that way. It is a real, growing job family in consulting firms, product companies and AI teams, and it rewards exactly the skills this academy trains: careful mathematics, honest programming, and clear communication.` },
    { t: "table", caption: "The three skill layers and where the academy teaches them", headers: ["Skill", "What it means", "Taught in"], rows: [
      ["Listen & model", "Turn a customer's story into numbers, rules and requirements", "Stages 1–6 (mathematics and logic)"],
      ["Build & ship", "Write programs, clean data, connect APIs, deploy services", "Stages 7–14"],
      ["Explain & hand over", "Document, demonstrate, and state limitations honestly", "Every project, then Stage 18"] ] },
    { t: "callout", style: "info", x: "Why mathematics first? Because every later skill — programming, data, AI — quietly depends on it. A learner who can compute a break-even point and reason about a graph can learn any engineering tool. So Stage 2 is Foundation Mathematics, and it assumes nothing." },
    { t: "p", x: `One habit matters more than talent here: ${T("verification", "verification")}. Every claim in this academy is checked — answers recomputed, outputs tested, demonstrations ticked against a checklist. You will practise that habit from your very first quiz.` },
  ],
  quiz: [
    { q: "In one sentence, what does a Forward Deployed Engineer do?", options: ["Works only in a head office writing internal tools", "Works directly with customers to model their problem, build the solution and explain it", "Sells software to customers over the phone", "Manages the company's social media"], answer: 1,
      why: "The defining feature is working at the customer's edge: listening, modelling, building and explaining." },
    { q: "Which skill layer does the academy teach FIRST (Stages 1–6)?", options: ["Cloud deployment", "Listen & model — mathematics and logic", "AI engineering", "Interview technique"], answer: 1,
      why: "Stages 1–6 are the foundations: mathematics first, then logic and problem solving." },
    { q: "What does 'verification' mean in this academy?", options: ["Watching the lesson video twice", "Checking answers and outputs against rules or recomputation before trusting them", "Asking a friend to confirm", "Skipping quizzes to save time"], answer: 1,
      why: "Verification is the habit of checking work — recomputing, testing, ticking checklists — before trusting it." },
  ],
});
lesson({
  id: "st-2", course: "start", stage: "s1", module: "Getting ready", chapter: "Orientation", minutes: 12,
  title: "How to study here (and actually finish)",
  objectives: ["Set up a weekly study routine that survives a busy life", "Use the dashboard, notes and bookmarks to support memory", "Explain the academy's honesty rules for quizzes and projects"],
  blocks: [
    { t: "p", x: `The default plan is three sessions of about 30 minutes per week. That sounds small — deliberately. A routine you can keep beats an ambitious plan you abandon in week two. Set your goal on the dashboard; the recommendation engine adapts to what you actually finish, not to what you promise.` },
    { t: "p", x: `Use the tools the way working engineers do. Bookmark lessons you need to revisit. Keep notes in the lesson's notes panel — writing one sentence in your own words ("break-even is where money in equals money out") beats re-reading three times. The ${T("glossary", "glossary")} is one tap away whenever a word is underlined; you never have to leave a lesson to decode a term.` },
    { t: "ul", items: [
      "Sessions: aim for short and regular — 25–30 minutes, three times a week.",
      "Order: follow the roadmap; stages unlock in sequence and mathematics comes first.",
      "Quizzes: attempt honestly before looking at explanations — the retry is booked, never withheld.",
      "Projects: build them for real. The portfolio you will show employers is made of this work." ] },
    { t: "callout", style: "warn", x: "Honesty rules: quiz attempts are recorded as they happen; hints unlock only after a real attempt; project submissions require every demonstration box ticked. This protects the value of your own portfolio — employers can trust what it says." },
  ],
  quiz: [
    { q: "What is the default weekly study plan?", options: ["One 4-hour Sunday session", "Three sessions of about 30 minutes", "20 minutes every single day, no exceptions", "Whatever is left of the weekend"], answer: 1,
      why: "Short and regular beats rare and long — the default is three 30-minute sessions." },
    { q: "What is the best use of the notes panel?", options: ["Copy the lesson text word for word", "Write the idea in your own words", "Leave it empty and re-read instead", "Store links only"], answer: 1,
      why: "Explaining in your own words forces understanding — that is what makes notes work." },
    { q: "When do hints unlock in a lab?", options: ["Immediately", "After one honest attempt at the task", "Never", "After paying"], answer: 1,
      why: "Hints follow attempts — the academy protects the productive struggle that builds skill." },
  ],
});
lesson({
  id: "st-3", course: "start", stage: "s1", module: "Getting ready", chapter: "Orientation", minutes: 10,
  title: "A tour of the platform",
  objectives: ["Find anything in the academy within two clicks", "Know what each section is for", "Complete your first progress action"],
  blocks: [
    { t: "p", x: `Everything is reachable from the top navigation and the footer, and the ${T("dashboard", "dashboard")} always tells you where you are and what is next. Here is the map:` },
    { t: "table", headers: ["Section", "What it is for"], rows: [
      ["Roadmap", "The 18-stage journey; your current stage, prerequisites, books and projects per stage"],
      ["Courses", "The teaching: lessons with objectives, examples, exercises and knowledge checks"],
      ["Books", "The academy's textbooks, readable online and downloadable"],
      ["Labs", "Hands-on practice: coding, maths drills, SQL, APIs and an AI laboratory"],
      ["Projects", "Guided builds with rubrics — your future portfolio"],
      ["Assessments", "Lesson quizzes, topic tests, one mock exam, and your progress report"],
      ["Glossary", "Every technical term in plain language"] ] },
    { t: "p", x: `Your progress only counts when it is verified: a lesson completes when its knowledge check is passed, a book chapter when you mark it read, a project when its checklist passes. That is what makes the numbers on your dashboard honest.` },
    { t: "p", x: `Try it now: open the ${T("dashboard", "dashboard")} and set your weekly goal. Your first recommendation is already waiting.` },
  ],
  quiz: [
    { q: "Where does the platform always tell you what to do next?", options: ["The footer", "The dashboard", "The glossary", "Your email"], answer: 1,
      why: "The dashboard shows current stage and the single recommended next activity." },
    { q: "When does a lesson count as complete?", options: ["When you open it", "When you pass its knowledge check", "After 10 minutes", "When you bookmark it"], answer: 1,
      why: "Completion is verified by the knowledge check — progress means proof." },
    { q: "How many clicks should anything in the academy be from anywhere?", options: ["Ten", "About two", "Exactly five", "One, always"], answer: 1,
      why: "The navigation and footer mirror the whole sitemap — about two clicks to anything." },
  ],
});

/* ---------------- Course: Foundation Mathematics (Stage 2) ---------------- */
lesson({
  id: "fm-1", course: "fm", stage: "s2", module: "Numbers and operations", chapter: "1. Numbers and operations", minutes: 25,
  title: "The four operations, in real shops",
  objectives: ["Choose the right operation for a business question", "Compute with confidence and check the result", "Spot which operation a story problem is really asking for"],
  blocks: [
    { t: "p", x: `Every business question about quantities uses one of the four operations. The skill is not computing — a calculator does that — it is knowing ${T("operation", "which operation")} the story is asking for. Addition brings quantities together ("144 rolls were baked, 57 sold — 201 handled so far"). Subtraction finds what remains or what changed. Multiplication repeats equal groups ("6 crates of 24 rolls"). Division shares or groups ("144 rolls into bags of 6").` },
    { t: "table", caption: "Story cues and the operations they signal", headers: ["The story says", "Operation", "Example"], rows: [
      ["altogether, in total, combined", "Addition", "57 + 144 + 12 = 213 rolls handled"],
      ["left, remaining, difference", "Subtraction", "144 − 57 = 87 rolls left"],
      ["each crate holds…, rows of…", "Multiplication", "6 crates × 24 = 144 rolls"],
      ["shared equally, per box, each gets", "Division", "144 ÷ 6 = 24 rolls per box"] ] },
    { t: "p", x: `Amara runs a market stall. On Friday she baked 144 rolls and sold 57 by noon. In the afternoon she sold rolls in bags of 6. A customer asks: "how many bags can I still buy, and how many rolls would be left over?" That is two operations in one story: first subtract to find what remains, then divide — and the ${T("remainder", "remainder")} is the leftover rolls, not a rounding error to ignore.` },
    { t: "steps", title: "Amara's afternoon bags", steps: [
      { expr: "144 − 57 = 87", note: "Subtract: rolls remaining after the morning." },
      { expr: "87 ÷ 6 = 14 remainder 3", note: "Divide: 14 full bags of 6, because 14 × 6 = 84." },
      { expr: "14 bags, 3 rolls left over", note: "The remainder answers the second half of the question." } ] },
    { t: "exercise", prompt: "A courier carries 250 flyers and delivers them in bundles of 8 to each shop. How many complete bundles can be delivered, and how many flyers stay in the bag?",
      hint: "First operation: none needed — 250 is already the total. Second: 250 ÷ 8, keep the remainder honest.",
      solution: "250 ÷ 8 = 31 remainder 2 → 31 complete bundles (248 flyers), 2 flyers left in the bag." },
  ],
  quiz: [
    { q: "A story says 'shared equally among the stalls'. Which operation?", options: ["Addition", "Multiplication", "Division", "Subtraction"], answer: 2,
      why: "'Shared equally' signals division — splitting into equal groups." },
    { q: "144 − 57 = ?", options: ["97", "87", "77", "91"], answer: 1,
      why: "144 − 57: 144 − 50 = 94, then 94 − 7 = 87." },
    { q: "87 ÷ 6 gives 14 remainder r. What is r, and what does it mean here?", options: ["r = 2 — rounding error to discard", "r = 3 — three rolls left unbought", "r = 3 — add it to the bags", "r = 0 — it divides exactly"], answer: 1,
      why: "14 × 6 = 84, so 3 remain. In this story those are real rolls, not noise." },
  ],
});
lesson({
  id: "fm-2", course: "fm", stage: "s2", module: "Numbers and operations", chapter: "1. Numbers and operations", minutes: 25,
  title: "Fractions you can see",
  objectives: ["Read a fraction as parts of a whole, not two separate numbers", "Compare fractions using pictures and equivalents", "Add fractions with the same denominator"],
  blocks: [
    { t: "p", x: `A ${T("fraction", "fraction")} names a part of a whole. In {3}/{4}, the bottom number (the denominator) says the whole was cut into 4 equal parts; the top number (the numerator) says we took 3 of them. The bar itself is the important part — it means "out of", not "divide whenever you feel like it".` },
    { t: "frac", n: 3, d: 4, label: "Three quarters of the tray" },
    { t: "p", x: `Comparing fractions is easier when the parts are the same size. {2}/{4} and {1}/{2} shade the same amount — they are ${T("equivalent-fractions", "equivalent")}. To compare {2}/{3} with {3}/{4}, cut both wholes into 12: {8}/{12} against {9}/{12}, so {3}/{4} is bigger. Same denominator, compare tops; same top, compare bottoms (smaller bottom = bigger parts).` },
    { t: "p", x: `Adding fractions only works when the parts are the same size already: {2}/{5} + {1}/{5} = {3}/{5}. Amara sells {2}/{5} of her rolls before noon and another {1}/{5} by two o'clock — three fifths gone, two fifths left. When denominators differ, first rename both into a common one, then add tops.` },
    { t: "exercise", prompt: "Amara bakes one big tray. By 10am she has sold {1}/{4} of it, by noon another {2}/{4}. What fraction is left, and is that more or less than half?",
      hint: "Same denominator — add tops, then compare with {2}/{4}.",
      solution: "{1}/{4} + {2}/{4} = {3}/{4} sold, so {1}/{4} remains. A quarter is less than a half." },
  ],
  quiz: [
    { q: "In {3}/{5}, what does the 5 tell you?", options: ["We took 5 parts", "The whole was cut into 5 equal parts", "The answer is 5", "Five people are sharing"], answer: 1,
      why: "The denominator counts the equal parts of the whole." },
    { q: "Which is bigger: {2}/{3} or {3}/{4}?", options: ["{2}/{3}", "{3}/{4}", "They are equal", "Cannot compare"], answer: 1,
      why: "Cut into twelfths: {8}/{12} vs {9}/{12} — three quarters wins." },
    { q: "{2}/{7} + {3}/{7} = ?", options: ["{5}/{14}", "{5}/{7}", "{6}/{7}", "{1}/{2}"], answer: 1,
      why: "Same denominator: add the tops, keep the bottom — five sevenths." },
  ],
});
lesson({
  id: "fm-3", course: "fm", stage: "s2", module: "Numbers and operations", chapter: "1. Numbers and operations", minutes: 25,
  title: "Decimals and money",
  objectives: ["Read decimals as fractions with power-of-ten denominators", "Add and subtract money amounts without alignment mistakes", "Round money honestly — up, down, and to the nearest"],
  blocks: [
    { t: "p", x: `A decimal is a fraction wearing a different uniform: 0.25 is {25}/{100}, 0.5 is {5}/{10} is {1}/{2}. Money makes this concrete — £12.40 is twelve pounds and forty hundredths of a hundred pennies. The place values march by tens: tenths, hundredths, thousandths.` },
    { t: "p", x: `The one rule that prevents most money mistakes: align the decimal points before adding or subtracting. 12.4 + 3.85 is a trap unless you write 12.40 + 3.85 = 16.25. Amara's till does this for her, but an FDE writing a script must do it for the till.` },
    { t: "p", x: `Rounding is a decision with consequences. Round £4.49 down to £4 for the business report and the month's totals drift by pennies that add up. The honest rule: say which way you rounded and why. "Nearest penny" is the default; "round up to whole items" appears whenever you cannot sell two-thirds of a roll.` },
    { t: "p", x: `Try the number line: place 4.49 between its neighbours and watch the nearest-hundredth snaps.` },
    { t: "nl", min: 4.4, max: 4.6, step: 0.01, value: 4.49, label: "Where does 4.49 sit?", unit: " GBP", snap: v => v >= 4.495 ? "Rounds to 4.50 (nearest hundredth)" : "Rounds to 4.49 — right where it is" },
    { t: "exercise", prompt: "The till shows 12.4 + 3.85 + 0.05 for one customer's basket. What is the total, and which alignment mistake would a careless script make?",
      hint: "Write every amount with two decimal places first.",
      solution: "12.40 + 3.85 + 0.05 = 16.30. The classic mistake is adding digits column-by-column without aligning points (12.4 + 3.85 misread as 12.40 + 38.5)." },
  ],
  quiz: [
    { q: "0.5 is the same as which fraction?", options: ["{1}/{5}", "{1}/{2}", "{5}/{100}", "{2}/{5}"], answer: 1,
      why: "0.5 = five tenths = one half." },
    { q: "Before adding money amounts by hand, you should always…", options: ["Round to pounds", "Align the decimal points", "Multiply everything by 100 and never divide back", "Estimate"], answer: 1,
      why: "Aligning decimal points keeps place values in the right columns." },
    { q: "4.49 rounded to the nearest ten pence (0.1) is…", options: ["4.4", "4.5", "4.49", "4.0"], answer: 1,
      why: "4.49 is one hundredth below 4.5 — nearest tenth wins." },
  ],
});
lesson({
  id: "fm-4", course: "fm", stage: "s2", module: "Ratios, percentages and money", chapter: "2. Ratios and proportions", minutes: 25,
  title: "Ratios and best buys",
  objectives: ["Use ratio language and scale recipes or orders", "Compute unit prices and compare them fairly", "Recognise when a 'special offer' is not special"],
  blocks: [
    { t: "p", x: `A ${T("ratio", "ratio")} compares quantities in a fixed relationship. Amara's dough recipe uses flour and water in ratio 5 : 3 — five parts flour to three parts water. Double the flour and you must double the water; the relationship, not the raw numbers, is the rule. Scaling a recipe, an order or a delivery route is always this move: multiply every part by the same factor.` },
    { t: "steps", title: "Scaling the recipe to 2 kg of flour", steps: [
      { expr: "5 : 3 means flour = 5 parts, water = 3 parts", note: "Read the ratio as parts, not absolute weights." },
      { expr: "2 kg flour → 1 part = 2 ÷ 5 = 0.4 kg", note: "Find what one part is worth." },
      { expr: "water = 3 × 0.4 = 1.2 kg", note: "Scale every part by the same factor." } ] },
    { t: "p", x: `The same arithmetic answers every "which is cheaper?" question. Shelf prices compare unfairly when pack sizes differ — a 300 g pack at £1.20 and a 500 g pack at £1.80 are only comparable through their ${T("unit-price", "unit price")}: price per 100 g. First pack: 120 ÷ 3 = 40p per 100 g. Second: 180 ÷ 5 = 36p per 100 g. The bigger pack wins, by 4p per 100 g — but only if you will actually use 500 g.` },
    { t: "exercise", prompt: "Tea comes as 250 g for £3.10 or 400 g for £4.60. Which has the lower unit price, and by how much per 100 g?",
      hint: "Price ÷ size gives price per gram; multiply by 100 for the standard comparison.",
      solution: "310 ÷ 2.5 = 124p/100 g vs 460 ÷ 4 = 115p/100 g. The 400 g pack is 9p per 100 g cheaper." },
    { t: "callout", style: "info", x: "The FDE habit: when a customer says 'the offer is cheaper', recompute the unit price yourself. Special offers are sized to look cheaper; arithmetic is not fooled." },
  ],
  quiz: [
    { q: "A ratio is 5 : 3. You now have 10 parts of the first quantity. How many of the second keeps the ratio?", options: ["3", "6", "8", "5"], answer: 1,
      why: "The factor is ×2, so the second quantity scales to 6." },
    { q: "Which is the fair way to compare a 300 g pack and a 500 g pack?", options: ["Whichever costs less overall", "Compare price per 100 g", "Compare price per pack", "Whichever is on offer"], answer: 1,
      why: "Unit price makes different sizes comparable." },
    { q: "£1.20 for 300 g is what per 100 g?", options: ["36p", "40p", "44p", "24p"], answer: 1,
      why: "120p ÷ 3 = 40p per 100 g." },
  ],
});
lesson({
  id: "fm-5", course: "fm", stage: "s2", module: "Ratios, percentages and money", chapter: "2. Ratios and proportions", minutes: 30,
  title: "Percentages that mean something",
  objectives: ["Compute percentage of an amount, and percentage change, correctly", "Read a percentage as a rate per hundred in context", "Apply discounts and VAT-style markups with clear working"],
  blocks: [
    { t: "p", x: `A percentage is a fraction with a promised denominator: "per hundred". 35% means {35}/{100} of whatever the whole is. The whole is the trap — "sales up 50%" can be honest and still tiny if the starting month was one bad week. Always ask: fifty percent of what?` },
    { t: "pct", pct: 35, of: 60, label: "35% of Amara's 60 morning rolls" },
    { t: "p", x: `Two everyday computations cover most business life. Percentage of an amount: 35% of 60 = 0.35 × 60 = 21 rolls sold in the morning rush. Percentage change: (new − old) ÷ old × 100 — if takings go from £240 to £300, that is 60 ÷ 240 = 25% up. Notice the change is always divided by the ${T("base", "old value")}, not the new one.` },
    { t: "steps", title: "A 20% discount on £18.50", steps: [
      { expr: "20% of 18.50 = 0.20 × 18.50 = 3.70", note: "Find the discount amount." },
      { expr: "18.50 − 3.70 = 14.80", note: "Subtract to get the final price." },
      { expr: "Check: 14.80 ÷ 18.50 = 0.8 → 80%", note: "Paying 80% of the original confirms the 20% off." } ] },
    { t: "exercise", prompt: "A supplier raises flour from £9.60 to £10.80 per 5 kg. What is the percentage increase, and what does a careless calculation get wrong here?",
      hint: "Change ÷ old × 100. The careless version divides by the NEW price.",
      solution: "1.20 ÷ 9.60 = 0.125 → 12.5% increase. Dividing by 10.80 would give ≈11.1% — the wrong base." },
  ],
  quiz: [
    { q: "35% of 60 is…", options: ["18", "21", "24", "35"], answer: 1,
      why: "0.35 × 60 = 21." },
    { q: "Takings rise from £240 to £300. The percentage change is…", options: ["20%", "25%", "60%", "12.5%"], answer: 1,
      why: "60 ÷ 240 = 0.25 → 25%, divided by the OLD value." },
    { q: "Why does a 20% discount followed by a 20% markup not return the original price?", options: ["Because percentages are random", "The second percentage uses a different (lower) base", "Rounding", "It does return it"], answer: 1,
      why: "100 → 80 → 96: the markup is 20% of 80, not 20% of 100." },
  ],
});
lesson({
  id: "fm-6", course: "fm", stage: "s2", module: "Ratios, percentages and money", chapter: "2. Ratios and proportions", minutes: 30,
  title: "Break-even: the first business model",
  objectives: ["Build the break-even equation from a customer's costs", "Compute break-even quantity and interpret the remainder honestly", "Explain what break-even does and does not assume"],
  blocks: [
    { t: "p", x: `The ${T("break-even", "break-even point")} is where money in exactly equals money out — no profit, no loss. Every business question starts here because it is the smallest model that still tells the truth. Amara pays a £20 stall fee whether she sells one roll or three hundred (${T("fixed-cost", "fixed cost")}); each roll sells at £4.00 and costs £1.50 in flour and butter (variable cost), so each roll contributes £2.50.` },
    { t: "ieq", caption: "Break-even explorer — drag the sliders", sliders: [
      { key: "fc", label: "Fixed cost £", min: 0, max: 60, step: 1, val: 20 },
      { key: "p", label: "Price £ per roll", min: 1, max: 8, step: 0.25, val: 4 },
      { key: "c", label: "Variable cost £ per roll", min: 0.25, max: 4, step: 0.25, val: 1.5 } ],
      display: v => v.p <= v.c ? `Contribution = ${v.p} − ${v.c} = ${(v.p - v.c).toFixed(2)} — every roll LOSES money. Break-even is unreachable.` :
        `Contribution = ${v.p} − ${v.c} = £${(v.p - v.c).toFixed(2)} → Break-even = {${v.fc}}/{${(v.p - v.c).toFixed(2)}} ≈ ${Math.ceil(v.fc / (v.p - v.c))} rolls`,
      note: v => v.p <= v.c ? "The stall fee can never be covered — this is why pricing below cost cannot be rescued by volume." :
        `She must round UP to ${Math.ceil(v.fc / (v.p - v.c))} whole rolls — ${Math.floor(v.fc / (v.p - v.c))} rolls would leave her a little short.` },
    { t: "steps", title: "The standard case", steps: [
      { expr: "Contribution = price − variable cost = 4.00 − 1.50 = £2.50", note: "What each sale actually adds toward the stall fee." },
      { expr: "Break-even = {fixed cost}/{contribution} = {20}/{2.50} = 8", note: "Eight rolls covers everything exactly." },
      { expr: "Roll 9 onward earns £2.50 profit each", note: "This is why businesses care about contribution, not just price." } ] },
    { t: "p", x: `What the model assumes matters as much as the number it returns: prices and costs stay the same over the period, every roll sells, and there is exactly one product. An FDE states these assumptions in the handover document — a model that hides its assumptions is a model that will be trusted exactly once too many.` },
    { t: "exercise", prompt: "A coffee cart pays £45 per day for its pitch. Each cup sells at £2.80 and costs £1.05 to make. Compute the break-even number of cups and the profit on the 60th cup.",
      hint: "Contribution first, then divide, then round up if needed.",
      solution: "Contribution = 2.80 − 1.05 = £1.75. Break-even = 45 ÷ 1.75 ≈ 25.7 → 26 cups (25 cups = £43.75, still £1.25 short). Cup 60: profit = (60 − 26) × 1.75 = £59.50." },
  ],
  quiz: [
    { q: "Each roll sells at £4.00 and costs £1.50 to make. The £2.50 difference is called…", options: ["Profit margin on the day", "Contribution per roll", "Fixed cost", "Revenue"], answer: 1,
      why: "Contribution is price minus variable cost — it contributes toward covering fixed costs." },
    { q: "Fixed cost £20, contribution £2.50. Break-even is…", options: ["5 rolls", "8 rolls", "10 rolls", "22 rolls"], answer: 1,
      why: "20 ÷ 2.5 = 8 exactly." },
    { q: "Why round break-even UP to a whole number?", options: ["Rounding is polite", "Selling fewer than the exact value leaves the fee partly unpaid", "Rolls come in tens", "The calculator says so"], answer: 1,
      why: "A fractional roll cannot be sold — the first whole number at or above break-even is the honest answer." },
  ],
});

/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 1 ---------------- */

lesson({
  id: "li-1", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "What a computer really does",
  objectives: ["Define a computer in one plain sentence", "Separate what a computer is from what it is not", "Name the three things every computer does"],
  blocks: [
    { t: "p", x: `Strip away the screens, cables and shopping advice, and a computer is a machine that follows instructions to change information. The instructions are called a program — a list of steps written in advance by a person. The information is called data: numbers, words, pictures, sounds. The machine reads the steps, changes the data, and hands the result back. That is the whole job. Everything else — every app, every website, every game — is that job repeated very fast.` },
    { t: "p", x: `Here is the same idea in the bakery this academy keeps returning to. Kofi, who retired before offices used computers, totals the week's cake orders in a notebook: thirty-one lines, each multiplied by its price, then added. One evening's careful work — and one smudged 7 can quietly become a 1. His daughter Amara types the same orders into a spreadsheet and presses a key: the machine multiplies and adds all thirty-one lines in less time than a blink. Nothing magical happened. The machine simply followed the spreadsheet's built-in instructions, on data Kofi's family typed in.` },
    { t: "table", caption: "The three things every computer does", headers: ["Act", "Plain meaning", "In the bakery"], rows: [
      ["Take in information", "Receives data from a person or a machine", "Kofi types the 31 orders into the spreadsheet"],
      ["Change information", "Follows its instructions on that data", "The machine multiplies and adds every line"],
      ["Give information back", "Shows or stores the result", "The weekly total appears on screen, ready to print"] ] },
    { t: "callout", style: "info", x: "Keep this one sentence: a computer is a machine that follows instructions to change information. If you can say that, you already understand more than most people who own one." },
    { t: "p", x: `Now the honest half of the definition. A computer is not smart. It does not understand the bakery, the numbers or you. It does not want anything and it does not think. It follows instructions exactly as written — including the wrong ones. If the price cell points at the wrong row, the machine multiplies the wrong numbers perfectly, at full speed, without a flicker of doubt. That is why this academy teaches one habit from the very first lesson: ${T("verification", "verification")} — a person checks the result before anyone trusts it.` },
  ],
  quiz: [
    { q: "Which sentence defines a computer most honestly?", options: ["A smart machine that understands what you want", "A machine that follows instructions to change information", "A device for browsing the internet and playing games", "A calculator with a screen attached"], answer: 1,
      why: "The definition has three parts: instructions (the program), data (the information), and change (the processing). Understanding is not on the list." },
    { q: "Amara's spreadsheet gives a different weekly total from Kofi's notebook. The most likely first suspect is…", options: ["The machine made a thinking error", "The machine is too old for the data", "A wrong price or a wrong cell was entered — data or instructions", "Spreadsheets always round wrongly"], answer: 2,
      why: "The machine follows instructions exactly. When the result is wrong, first check the data and the instructions — not the machine's effort." },
    { q: "What are the three things every computer does?", options: ["Think, learn and remember", "Type, print and save", "Take in information, change it, give it back", "Connect, download and upload"], answer: 2,
      why: "Input, processing, output — the same three acts from a phone to a bank's machine, whatever words the advert uses." },
  ],
});

lesson({
  id: "li-2", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "Hardware and software: the two halves",
  objectives: ["Define hardware and software in one sentence each", "Sort real examples into the correct half", "Explain why a computer needs both halves to do anything"],
  blocks: [
    { t: "p", x: `Every computer is really two different things sharing one case. The parts you can touch — the keyboard, the screen, the chips inside — are called hardware. The instructions you cannot touch — the operating system, the apps, the spreadsheet program itself — are called software. Hardware is the machine; software is the instructions the machine follows. Neither half can do anything alone.` },
    { t: "p", x: `The kitchen analogy makes the pair memorable. Hardware without software is a fully fitted kitchen with no recipes and no cook: gleaming, useless. Software without hardware is a perfect recipe book with no kitchen, no ingredients and no cook: clever, equally useless. The meal — the finished work you actually wanted — needs both: machinery to act, and instructions to direct the acting.` },
    { t: "table", caption: "Sorting the halves: name what each example is", headers: ["Example", "Half", "Why"], rows: [
      ["The screen showing the cake order", "Hardware", "A physical part; it shows the result"],
      ["The spreadsheet program", "Software", "A stored list of instructions; you cannot touch it"],
      ["The keyboard", "Hardware", "A physical part that takes in your typing"],
      ["The till app's price list", "Software", "Stored instructions and data, not a physical thing"] ] },
    { t: "callout", style: "warn", x: "Common beginner mistake: seeing 'the computer is broken' as one problem. It is always one of the halves. Frozen screen but the machine is lit and warm? Often software. Dead screen, no lights, no fan? Often hardware — power, screen or a part inside. Naming the half is the first step of every honest repair conversation." },
    { t: "p", x: `Why does the split matter beyond repairs? Because the two halves are bought, fixed and improved in different ways. Hardware is bought once and wears out or breaks; software is copied, updated and replaced — usually without touching a screwdriver. When Amara's tablet received a new version of its till app overnight, nothing physical changed: new instructions simply replaced the old ones. Hold onto that idea. In later stages of this programme, the software you write yourself becomes exactly that — instructions you place onto someone else's hardware.` },
  ],
  quiz: [
    { q: "Which pair is BOTH hardware?", options: ["A printer and a photo-editing app", "A screen and a keyboard", "An operating system and a screen", "A till app and a card reader"], answer: 1,
      why: "Screen and keyboard are both physical parts. The app and the operating system are instructions — software." },
    { q: "'Software without hardware is a recipe book with no kitchen.' What does that mean?", options: ["Software is cheaper than hardware", "Instructions can do no work without a machine to run them", "Recipes should be kept in kitchens", "Hardware breaks more often"], answer: 1,
      why: "The recipe (software) directs; the kitchen (hardware) acts. Work needs both halves present." },
    { q: "Amara's tablet updated its till app overnight. What changed?", options: ["New parts were fitted inside the tablet", "The screen was replaced", "The old instructions were replaced with new ones — software only", "The tablet's memory chips grew"], answer: 2,
      why: "An update is new software: new instructions copied over the old. No physical part changes." },
    { q: "A frozen screen on a machine that is still lit and warm suggests…", options: ["Hardware failure, certainly", "Often a software problem — the instructions are stuck", "The keyboard is broken", "Nothing; screens freeze by themselves"], answer: 1,
      why: "Power is flowing and parts respond, but the program has stopped following its instructions properly. First suspect: software." },
  ],
});

lesson({
  id: "li-3", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "The operating system: your computer's manager",
  objectives: ["Say what an operating system manages", "Name three operating systems you will meet", "Describe what the operating system does when you open an app"],
  blocks: [
    { t: "p", x: `Every computer has one special program that runs before all others and never stops while the machine is on: the operating system, usually written OS. You rarely notice it, because good managing is quiet. The operating system is the machine's manager: it starts and stops programs, shares the machine's memory between them, hands out turns on the processor, talks to the hardware on every program's behalf, and shows you your files and folders. When you tap an app icon, you are really asking the OS — and the OS does the hiring.` },
    { t: "p", x: `Picture the family bakery on a Saturday. The staff — a till app, a messaging app, a camera — are like specialist workers. None of them may walk into the kitchen, grab the oven or dip into the till drawer directly; that way lies chaos. Every request goes through the manager: the OS decides which worker gets which table (memory), passes whose order to the kitchen next (the processor and hardware), keeps the record book (your files), and steps in when a worker misbehaves — a frozen app is closed by the OS, not by you. One manager, many guests, no collisions.` },
    { t: "table", caption: "Operating systems you will actually meet", headers: ["Operating system", "Where you meet it", "Note for later"], rows: [
      ["Windows", "Most office and home desktops and laptops", "The business world's default; most FDE customers run it"],
      ["macOS", "Apple laptops and desktops", "Popular in design and startup teams"],
      ["Android and iOS", "Phones and tablets", "The pocket computers most people use daily"],
      ["Linux", "Behind the scenes — servers, tills, cloud machines", "You will work with Linux servers in later stages of this programme"] ] },
    { t: "callout", style: "info", x: "Why should a beginner care about the manager? Because almost every practical question — can I install this app, why is everything slow, where did my file go, is this update safe — is really a question about what the operating system allows, shares or shows. Later in this course you will meet Windows and Linux properly; in Stage 7 you will work inside Linux every day." },
    { t: "p", x: `So when Zoe taps the till app on the bakery tablet: the manager (Android, in this case) finds the app's instructions, clears it a working space in memory, starts feeding its steps to the processor, and draws its window on the screen. The app never touched the hardware directly — the manager did everything on its behalf. Understanding the manager is understanding why computers stay orderly with a dozen programs open — and, one day soon for you, why servers stay orderly with a dozen customers' programs running at once.` },
  ],
  quiz: [
    { q: "What is the operating system's job, in one phrase?", options: ["Making the computer faster than other computers", "Managing programs, memory, hardware access and files", "Connecting to the internet", "Protecting the screen from damage"], answer: 1,
      why: "The OS manages: it starts and stops programs, shares memory and processor turns, and speaks to hardware on every program's behalf." },
    { q: "Where will you most likely meet Linux in this programme?", options: ["On your phone only", "On servers and cloud machines, from Stage 7 onward", "Nowhere — it is obsolete", "Only in old tills"], answer: 1,
      why: "Linux quietly runs most servers; this programme teaches it as a daily working tool in the developer-tools stages." },
    { q: "You tap an app icon. Who finds the app and starts it?", options: ["The app starts itself", "The operating system — the manager does the hiring", "The screen", "The internet connection"], answer: 1,
      why: "Apps never start themselves or touch hardware directly; the OS finds their instructions, clears memory, and feeds steps to the processor." },
    { q: "Two apps are open at once. What keeps them from grabbing each other's work?", options: ["Polite behaviour between apps", "The operating system shares memory and processor turns between them", "The screen draws them apart", "Nothing — collisions are common"], answer: 1,
      why: "Memory and processor access are shared out by the OS manager — the quiet job that keeps a dozen programs orderly." },
  ],
});
/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 2 ---------------- */

lesson({
  id: "li-4", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "Four big reasons people use computers",
  objectives: ["Name the four big reasons people use computers", "Match each reason to a bakery example", "State the condition under which machine accuracy holds"],
  blocks: [
    { t: "p", x: `Why does a family that baked bread for decades without a computer suddenly want one? Not fashion — arithmetic. Last quarter the bakery sold to 144 customers at the weekend market. Adding those takings by hand took Kofi most of Sunday evening. In the till's monthly summary the same addition finishes before he lifts his pen from the desk. The four big reasons people reach for a computer are exactly the four ways it beats hand work.` },
    { t: "ul", items: [
      "Speed — it repeats each small step billions of times a second. An evening's adding becomes a moment's work.",
      "Volume without fatigue — the 144th customer's receipt is as careful as the 1st. Machines do not get tired, bored or careless at 5pm.",
      "Consistency — the same instructions on the same data give the same result, every single time. A person re-checking 144 lines will drift; the machine will not.",
      "Storage and retrieval — thousands of records stay findable. 'Every receipt from March with a total above forty' is a question the till answers in seconds; a shoebox of paper cannot answer it at all." ] },
    { t: "p", x: `Now the condition attached to the third reason, and the most important sentence in this lesson: consistency is not the same as correctness. The machine is consistent with whatever it was given. If Amara types 4.5 for a cake that costs 4.50, every single receipt for that cake is wrong in exactly the same way — perfectly, consistently, 144 times. The machine's accuracy holds only when the data and the instructions going in are right.` },
    { t: "callout", style: "warn", x: "Trust the machine with speed, volume, consistency and storage. Never trust it with judgement about whether the inputs were right. That check — spot one receipt against the real order — is the human's job, and it takes a minute a day." },
    { t: "p", x: `Notice what was not on the list: understanding, taste, honesty, judgement. Nobody buys a computer because it understands cake. The four big reasons are all muscle, not mind. Keep the list; in the next lesson you will meet the mirror image — the four things people still do better — and the working partnership the two sides form.` },
  ],
  quiz: [
    { q: "The four big reasons people use computers are…", options: ["Speed, fatigue-free volume, consistency, storage and retrieval", "Chatting, shopping, games and videos", "Speed, smartness, honesty, memory", "Typing, printing, scanning, emailing"], answer: 0,
      why: "All four are 'muscle' strengths: fast repetition, tireless volume, identical results, and instantly findable records." },
    { q: "What does 'the 144th receipt is as careful as the 1st' illustrate?", options: ["Speed", "Volume without fatigue", "Storage", "Understanding"], answer: 1,
      why: "Humans drift when tired; machines repeat step 144 exactly like step 1. That is fatigue-free volume." },
    { q: "Every March receipt is wrong by exactly the same 50 pence. Why?", options: ["The machine made 144 mistakes", "Consistency met a wrong input — one wrong price, faithfully used every time", "Machines drift like people do", "The printer failed"], answer: 1,
      why: "Consistency is not correctness: the machine used a wrong input perfectly, 144 times. Spot-checking one receipt would have caught it in a minute." },
    { q: "Which question can the till's records answer in seconds that a shoebox of paper cannot?", options: ["What does a cake weigh?", "'Every March receipt above forty' — filtered retrieval", "Why a customer was unhappy", "Whether the price is fair"], answer: 1,
      why: "Storage and retrieval: findable records answer filtered questions instantly. Judgement questions ('was the price fair?') remain human." },
  ],
});

lesson({
  id: "li-5", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "The partnership: what machines do best, what people do best",
  objectives: ["List what machines do best and what people do best", "Divide one real task between human and machine", "Describe the working loop that keeps results trustworthy"],
  blocks: [
    { t: "p", x: `The last lesson praised the machine's muscle. This one draws the honest dividing line, because the best work in every office — and every FDE engagement — is a partnership, not a handover. Look at the bakery's Saturday stock task. Counting what is left on every tray: a machine could do it in seconds — if a human had defined 'left', 'tray' and 'count'. Deciding whether the leftovers mean 'bake more' or 'stop wasting flour': a human question, because it needs context no machine has.` },
    { t: "table", caption: "The dividing line, in plain words", headers: ["Machines do best", "People do best"], rows: [
      ["Fast, exact repetition", "Noticing that the question itself is wrong"],
      ["Tireless volume — thousands of lines", "Understanding goals, customers and context"],
      ["Identical results every run", "Judgement calls when information is missing"],
      ["Instant retrieval of records", "Responsibility — a machine cannot be blamed or trusted with a decision"] ] },
    { t: "p", x: `From that line comes the working loop used everywhere in this academy and, later, in your career: the human sets the goal and the rules; the machine does the volume work; the human checks the result before anyone relies on it. Amara defines what the till should total. The till totals it. Amara reads one receipt against one real order before the summary goes to the accountant. Each side does what it is best at, and the result is better than either side alone.` },
    { t: "exercise", prompt: "Divide this month's bakery task between human and machine: 'Tell us which three products to keep, using sales records.' Write, for each of the three steps — gathering records, computing the ranking, choosing the three — whether the human or the machine does it, and why.",
      hint: "Ask of each step: does it need volume and exactness, or goals and judgement?",
      solution: "Gathering and computing: the machine — thousands of lines, identical rules, no fatigue. Choosing the three: the human — the records say what sold, but 'keep' weighs margins, oven time, staffing and customers' feelings. A machine can rank; only people can decide. Checking the ranking against one week you remember: human, again." },
    { t: "callout", style: "info", x: "This loop has a name you will use professionally: the human stays in the loop. When you later build AI assistants for customers, the same rule returns — the system drafts and computes; a person reviews; the final word stays human." },
    { t: "p", x: `One caution before the next lesson: the dividing line is about work, not worth. Saying the machine handles repetition is not saying people are slow computers. People are the goal-setters, meaning-makers and responsibility-carriers; machines are the tireless clerks. Keep the partnership respectful in both directions and the work is honest — which is why the academy's first value, verification, is a human act on purpose.` },
  ],
  quiz: [
    { q: "Which task belongs on the machine's side of the line?", options: ["Deciding what 'good sales' means this season", "Adding 3,000 receipt lines identically every month", "Choosing which three products to keep", "Taking responsibility for the report"], answer: 1,
      why: "Volume, exactness and identical repetition are machine strengths. Goals, judgement and responsibility stay with people." },
    { q: "What is the working loop described in this lesson?", options: ["Machine works, human relaxes", "Human sets goal and rules, machine does volume work, human checks before trusting", "Human does half the typing, machine the other half", "Machine sets the rules, human follows them"], answer: 1,
      why: "Each side does what it is best at, and the human check closes the loop — the same loop you will build around AI systems later." },
    { q: "Why is verification a human act 'on purpose'?", options: ["Machines are too slow for checking", "A machine can be consistent with wrong inputs; only a person can judge whether inputs and results make sense", "Checking is unpleasant", "The academy could not automate it"], answer: 1,
      why: "Consistency is not correctness. Judgement about whether the inputs were right — and what the result means — is the human half of the partnership." },
    { q: "The till ranks 'top three sellers' perfectly. Who decides what 'keep' means?", options: ["The machine, from the ranking", "The human — ranking is computing; keeping is a decision with context", "The accountant's software", "Nobody; keep is automatic"], answer: 1,
      why: "A machine can rank records; only people can weigh margins, oven time and customers. Decisions carry responsibility, which machines cannot hold." },
  ],
});

lesson({
  id: "li-6", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "The honest price: costs, dependence, and safety",
  objectives: ["Name the honest costs of using computers", "Explain how dependence is managed rather than avoided", "Describe how a small input error scales into a large problem"],
  blocks: [
    { t: "p", x: `The adverts show only the benefits. A course that calls itself honest has to show the bill. When the bakery bought its tablet and till system, the true cost was never just the price on the box — and a beginner who expects only convenience gets ambushed later. Here is the honest price, item by item.` },
    { t: "ul", items: [
      "Money — the device, then the accessories, then the subscriptions (the till app, the cloud backup), then repairs. Computers are a running cost, like flour, not a one-time purchase.",
      "Learning time — every new system charges hours before it saves them. Kofi's first month with the till cost more time than the notebook did.",
      "Dependence — once orders live in the till, a dead battery stops orders. The tool you rely on is a tool you are exposed to.",
      "Scaled mistakes — a machine applies one wrong input to every single record, at full speed. Hand-work mistakes are small; machine mistakes are industrial.",
      "Safety — valuable records attract thieves. The notebook was hard to steal from a distance; an online account is not." ] },
    { t: "p", x: `Take dependence seriously, because it cannot be avoided — only managed. Market day story: the card terminal lost its connection at 9am. Amara did not panic, because the plan was already written: the paper receipt book came out of the drawer, totals were re-entered at noon, and the day survived. Managed dependence looks like this — a paper backup, a phone hotspot, a written Friday procedure. The honest aim is not independence from machines; it is a fallback for the hours they fail.` },
    { t: "callout", style: "warn", x: "The scaled-mistake rule deserves a box of its own: a wrong price typed once into the till was charged to 144 customers before anyone noticed. Small cause, industrial effect. The cure is not suspicion of machines — it is the spot-check habit: verify one record early, before the error multiplies." },
    { t: "p", x: `So does the bill outweigh the benefit? No — and pretending it might is as dishonest as the adverts. Weighed fairly: the bakery pays perhaps thirty pounds a month in running costs, and gets back Sunday evenings, fewer pricing mistakes (after the one that taught them the spot-check), and records that answer questions instantly. The honest conclusion: use computers where their four strengths beat hand work, pay the running costs with eyes open, and manage every dependence with a fallback. That is what a professional does — and from now on, what you do.` },
  ],
  quiz: [
    { q: "Which item is NOT part of the honest price of the bakery's computer use?", options: ["Subscriptions and repairs", "Learning time before time is saved", "Dependence with no possible fallback", "Small errors scaling to every record"], answer: 2,
      why: "Dependence is real but manageable — paper backup, hotspot, written procedure. 'No possible fallback' is the myth; fallbacks are the management." },
    { q: "Why did Amara's card-terminal failure cost almost nothing?", options: ["She avoided depending on machines at all", "A written fallback existed — the paper receipt book and a re-entry procedure", "The terminal fixed itself", "Customers paid later anyway"], answer: 1,
      why: "Dependence is managed, not avoided: a rehearsed fallback turns a 9am crisis into a small detour." },
    { q: "One wrong price was charged to 144 customers. What is the lesson?", options: ["Never use tills", "Machine mistakes scale — spot-check one record early, before the error multiplies", "Customers should check prices", "Printers cause errors"], answer: 1,
      why: "A small input error becomes an industrial mistake at machine speed. The one-minute spot-check catches it before multiplication." },
    { q: "What is the honest verdict on the bakery's computer use?", options: ["Pure profit, no downside", "Not worth the cost", "Worth it where the four strengths beat hand work — with costs paid knowingly and fallbacks written", "Only worth it for large companies"], answer: 2,
      why: "Weigh the bill honestly: running costs and fallbacks on one side, speed, volume, consistency and retrieval on the other." },
  ],
});
/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 3 ---------------- */

lesson({
  id: "li-7", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "The instruction cycle: the processor's routine",
  objectives: ["Name the part that executes instructions", "Describe the three steps of the instruction cycle", "Explain what a processor's speed figure honestly means"],
  blocks: [
    { t: "p", x: `Inside every computer, on a small chip smaller than a biscuit, works the part that actually follows instructions: the processor, also called the CPU — the central processing unit. This is the machine's worker. Everything you have seen so far — typing, totalling, printing — ends up here, because only the processor executes instructions. Nothing else in the case does.` },
    { t: "p", x: `The processor's whole life is one tiny routine, repeated without end. Read the next instruction — figure out what it means — do it — and fetch the next one. In plain words: fetch, decode, execute. Think of a cook who can only follow one step at a time: 'stir twice', 'take a bowl', 'add 200 grams'. Give that cook a billion steps a second and the result looks like intelligence — but the cook is still doing one small step at a time. The smartness, if any, lives in the recipe (the program), not the cook.` },
    { t: "table", caption: "The processor's routine, one turn of the wheel", headers: ["Step", "Plain meaning", "Bakery version"], rows: [
      ["Fetch", "Read the next instruction from memory", "The cook reads the next line of the recipe"],
      ["Decode", "Work out what the instruction means", "Decides: this is a 'multiply', these are the numbers"],
      ["Execute", "Actually do it — add, compare, move, store", "Performs the multiply and keeps the result"],
      ["Then", "Fetch the next instruction — and on it goes", "Reads the next line; the routine never tires"] ] },
    { t: "p", x: `How fast is this wheel turning? A modern processor runs billions of cycles every second. You will see the figure on the box — a speed measured in gigahertz (GHz), where giga means billion and hertz means cycles per second. A 3 GHz processor attempts roughly three billion cycles each second. Now the honest part: the number is real, but it is not the whole story of 'fast' — how many instructions finish per cycle, how quickly data arrives from memory, and how well the software is written all matter. This course teaches you what the number honestly means; the full speed story waits for the hardware module.` },
    { t: "callout", style: "info", x: "Why does a beginner need the routine at all? Because it explains three mysteries you will meet for years: why computers do exactly what programs say (the cook cannot improvise), why a frozen program is stuck (it is waiting on an instruction that never completes), and why 'more GHz' alone never buys a proportionally faster office." },
  ],
  quiz: [
    { q: "Which part of the computer executes instructions?", options: ["The screen", "The processor (CPU)", "The keyboard", "The battery"], answer: 1,
      why: "Only the processor executes instructions; everything else feeds it data or shows its results." },
    { q: "The three steps of the processor's routine are…", options: ["Type, save, print", "Fetch, decode, execute", "Open, close, restart", "Input, output, storage"], answer: 1,
      why: "Fetch the next instruction, decode what it means, execute it — then repeat, billions of times a second." },
    { q: "What does 3 GHz honestly tell you?", options: ["The computer is three times faster than a 1 GHz one", "The processor attempts roughly three billion cycles per second — one part of the speed story", "It has three processors inside", "It uses three gigabytes of memory"], answer: 1,
      why: "GHz counts cycles, not overall speed: memory, design and software quality all change the experienced speed. The full story comes in the hardware module." },
    { q: "Why does a program freeze rather than improvise?", options: ["The processor gets bored", "The cook cannot improvise — it can only wait for an instruction that never completes", "The screen refuses to draw", "Freezing is random"], answer: 1,
      why: "The processor follows one step at a time; it cannot skip a stuck instruction or invent a way around it. The OS eventually closes the stuck program." },
  ],
});

lesson({
  id: "li-8", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "Switches and the binary system: how a machine counts",
  objectives: ["Explain why electricity suits on and off states", "Count from 0 to 8 in binary", "Say why text and pictures also become numbers"],
  blocks: [
    { t: "p", x: `How does a pile of electricity do arithmetic? The trick is humility. Electricity is terrible at reading handwriting and wonderful at two states: current flowing, or not flowing. So engineers built the processor's smallest parts as microscopic switches — on or off, nothing in between. On is written 1, off is written 0. Each such 1-or-0 is called a bit. That one small decision — to use only two rock-solid states — is the entire foundation of digital machines.` },
    { t: "p", x: `Count with those switches and a second idea appears. With one bit you can say 0 or 1. With two bits you can say 00, 01, 10, 11 — that is 0, 1, 2, 3. Add a third bit and the pattern continues. This way of writing every number using only 0s and 1s is the binary system — counting to base two, the way we usually count is base ten. The wheel below is not decoration: it is how the machine writes every number you have ever typed.` },
    { t: "table", caption: "Counting to eight, the machine's way", headers: ["Decimal (ours)", "Binary (the machine's)", "How to read it"], rows: [
      ["0", "0", "All switches off"],
      ["1", "1", "One switch on"],
      ["2", "10", "Two-bit count: 1 two, 0 ones"],
      ["3", "11", "1 two and 1 one"],
      ["4", "100", "1 four, 0 twos, 0 ones"],
      ["5", "101", "1 four and 1 one"],
      ["8", "1000", "1 eight — the column pattern repeats"] ] },
    { t: "p", x: `If numbers become 1s and 0s, what about the rest? Agreements do it. Long ago, makers agreed that the letter A is number 65, B is 66, and so on — so even text is stored as switch patterns. A photograph is a grid of tiny dots, each dot a number for its colour. A song is numbers for the pressure of sound wave after wave. Everything the machine keeps is, underneath, bits: and eight bits make one byte — one character of text, roughly.` },
    { t: "callout", style: "info", x: "Eight switches give 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 different patterns — which is why 'a byte can hold 256 values' and why old systems struggled beyond 256 characters. You will use these size words in the very next lesson: byte, then kilobyte, megabyte, gigabyte, terabyte." },
    { t: "exercise", prompt: "Predict first, then check. What is 1011 in binary worth in our decimal counting — and what is decimal 6 in binary? Write your prediction for both before revealing the solution.",
      hint: "Read 1011 right to left: one 1, one 2, zero 4s, one 8. For 6: which of 4 and 2 add up to it?",
      solution: "1011 = one 8 + zero 4s + one 2 + one 1 = 11. And 6 in binary is 110 (one 4 + one 2 + zero 1s). If you predicted both, you can already read the machine's numbers." },
  ],
  quiz: [
    { q: "Why do computers use only two states, on and off?", options: ["It saves electricity", "Electricity is extremely reliable at two states — flowing or not — so switches never sit in between", "Three states are illegal", "It makes screens brighter"], answer: 1,
      why: "Reliability is the reason: two rock-solid states beat ten shaky ones. On is written 1, off is written 0 — a bit." },
    { q: "What is binary 101 in decimal?", options: ["3", "5", "101", "6"], answer: 1,
      why: "Right to left: one 1, zero 2s, one 4 — so 4 + 1 = 5." },
    { q: "How does the machine store the letter A?", options: ["As a tiny drawn picture", "As the agreed number 65, written in bits", "As a sound", "It cannot store letters"], answer: 1,
      why: "Agreed codes turn letters into numbers, numbers into bits, bits into switch patterns. Everything stored is bits underneath." },
    { q: "Eight bits (one byte) can hold how many different patterns?", options: ["8", "16", "256", "1,024"], answer: 2,
      why: "Two choices, eight positions: 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 — the origin of the famous 256 limit." },
  ],
});

lesson({
  id: "li-9", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "From list to app: one program's journey",
  objectives: ["Describe what a program physically is", "Trace an app from icon-tap to running instructions", "Explain what 'loading' is and why apps open slowly"],
  blocks: [
    { t: "p", x: `You know a program is a list of instructions. Here is the physical truth: that list is saved as a file on the machine's storage — the same kind of long-term keeping that holds photos. An app on the home screen is only a shortcut to such a file. Nothing runs from storage; the instructions must be brought to the working bench first. This lesson follows that journey, because once you can see it, half of everyday computer behaviour stops being mysterious.` },
    { t: "p", x: `The journey, step by step. You tap the till app's icon. The operating system finds the program's file in storage, copies its instructions into the machine's working memory (called RAM — the desk the processor works from), and hands the first instruction to the processor. From that moment the fetch-decode-execute wheel from the last lesson is turning: line after line, billions a second, the processor works down the list — draw this button, remember that number, add this column — and the app comes alive on screen.` },
    { t: "table", caption: "One real moment, traced through the machine", headers: ["What happens", "Where"], rows: [
      ["Kofi types 6 x 4.50 and presses Enter", "Keyboard sends the characters in — input"],
      ["The keystrokes become numbers in working memory", "RAM — numbers, as bits, on the bench"],
      ["The processor multiplies 6 by 4.50", "The CPU executes the multiply instruction"],
      ["The result, 27, is placed in working memory", "RAM again — the answer held as bits"],
      ["The screen shows 27 on the receipt line", "Output — dots of light driven by numbers"] ] },
    { t: "callout", style: "info", x: "Now 'loading' has an honest meaning. When an app is slow to open, it is not thinking — it is being copied: instructions fetched from storage into working memory, then set running. A bigger program means more copying. And when the machine runs out of working memory, the OS must juggle, and everything feels slower. You will meet both facts again, with names, in the hardware module." },
    { t: "p", x: `Look how far you have come in three lessons. The processor runs its wheel; the wheel turns on bits of on-and-off electricity; and every app you have ever tapped is a stored list, copied to the bench and executed line by line. Nothing in that chain is magic, and none of it is hidden from you any more. The next chapter gives the journey's four stops their proper names — input, processing, output and storage — and walks each one in the bakery's own rooms.` },
  ],
  quiz: [
    { q: "What is an app icon, physically?", options: ["A running program", "A shortcut to a file of instructions in storage", "A picture drawn by the screen", "An internet connection"], answer: 1,
      why: "A program is a stored file of instructions; the icon points to it. Nothing runs until the OS copies it to working memory." },
    { q: "Put the journey in order: storage, RAM, icon-tap, processor executes.", options: ["Icon-tap, processor, RAM, storage", "Icon-tap, storage, RAM, processor executes", "Storage, icon-tap, processor, RAM", "RAM, icon-tap, storage, processor"], answer: 1,
      why: "Tap; the OS finds the file in storage, copies instructions into RAM, and the processor executes them line by line." },
    { q: "What is 'loading', honestly?", options: ["The app warming up", "Copying instructions from storage into working memory, then starting them", "The internet connecting", "The screen refreshing"], answer: 1,
      why: "Slow opens are big copies. When working memory is short, the OS juggles — and everything slows." },
    { q: "In the traced moment, where does the answer 27 live the instant after multiplying?", options: ["On the screen", "In working memory (RAM), as bits, before being displayed", "In storage, as a printed receipt", "In the keyboard"], answer: 1,
      why: "The processor's result lands in RAM first; the screen only shows it afterwards — output follows processing." },
  ],
});
/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 4 ---------------- */

lesson({
  id: "li-10", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "Input and processing: the front of the house",
  objectives: ["Define input and name five input devices", "Say where processing happens", "Explain why input quality decides everything downstream"],
  blocks: [
    { t: "p", x: `Restaurants have a front of the house — everything the customer touches: the door, the counter, the menu, the order pad. Nothing is cooked out front; its whole job is to take the order correctly and pass it back. Computers are built the same way, and this chapter walks you through their rooms one by one. The front of the house is called input: every device that takes information from the world and hands it to the machine.` },
    { t: "p", x: `Look around the bakery and count them. The keyboard takes typing. The mouse and the trackpad take pointing and tapping. The tablet's touchscreen takes touches directly — keyboard, mouse and display fused into one glass surface. The microphone takes voice; the camera takes pictures; the card reader takes payments; the scanner turns paper into machine-readable data. Different doors, same duty: information in.` },
    { t: "table", caption: "The front of the house: input devices at work", headers: ["Device", "What it takes in", "Where it appears"], rows: [
      ["Keyboard", "Typed characters", "Laptop, till terminal"],
      ["Mouse / trackpad", "Pointing, clicks, drags", "Desktop, laptop"],
      ["Touchscreen", "Taps and swipes", "Phone, tablet, card terminal"],
      ["Camera", "Light — pictures of the world", "Phone, tablet, laptop lid"],
      ["Scanner / card reader", "Paper documents; card payments", "Office, bakery counter"] ] },
    { t: "p", x: `Through the door, the kitchen: processing. This is not a single room but the pair you met two lessons ago — the processor executing instructions, with its working memory (RAM) as the bench beside it. The order that came in the front — 6 cakes at 4.50 — goes to the kitchen, where the fetch-decode-execute wheel multiplies, compares and decides. The front of the house never computes; the kitchen never takes orders directly. Every computer, from the bakery tablet to a bank's machine, keeps that separation.` },
    { t: "callout", style: "warn", x: "Input is where quality is decided. The kitchen cannot question a bad order — remember, it follows instructions exactly. Type the wrong price and every receipt inherits the error; scan a document crooked and the machine keeps the crookedness. The phrase professionals use is 'garbage in, garbage out' — and its cure is care at the door." },
  ],
  quiz: [
    { q: "What is the defining duty of an input device?", options: ["Computing an answer", "Taking information from the world and handing it to the machine", "Keeping files safe overnight", "Showing results to people"], answer: 1,
      why: "Input is the front of the house: every device that passes information in — typing, taps, voice, light, cards." },
    { q: "Where does processing happen?", options: ["In the keyboard", "In the processor, working on its RAM bench", "In the screen", "In the storage drive"], answer: 1,
      why: "The kitchen is the pair from earlier lessons: the processor executes instructions with RAM as its working bench." },
    { q: "Which device takes in card payments?", options: ["The camera", "The card reader — input by machine, not by typing", "The printer", "The speakers"], answer: 1,
      why: "Machines feed machines too: the reader is an input door for payment information." },
    { q: "'Garbage in, garbage out' warns you to be careful at which stage?", options: ["Storage", "Output", "Input — the kitchen cannot question a bad order", "Nowhere in particular"], answer: 2,
      why: "Processing follows instructions exactly, so an error at the door is inherited by everything downstream. Care at the door is the cheapest cure." },
  ],
});

lesson({
  id: "li-11", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "Output and storage: the back of the house, and its arithmetic",
  objectives: ["Name the main output devices", "Distinguish working memory from storage", "Use the size words — byte to terabyte — with honest examples"],
  blocks: [
    { t: "p", x: `The kitchen has done its work; now the food must reach the table. Output is every device that hands the machine's results back to the world: the screen drawing this very text, the printer turning receipts into paper, the speakers turning numbers back into sound, the card terminal confirming a payment with one firm beep. If input was the door in, output is the door out — and just as the front of the house never cooks, the back of the house never takes the order.` },
    { t: "p", x: `There is a second duty hidden behind the kitchen, quieter than output: storage — the long-term keeping of information that survives the power going off. Here is the distinction beginners most often blur. Working memory (RAM) is the desk: fast, always beside the processor, wiped clean whenever the power drops. Storage — the drive inside the machine — is the cabinet: slower to reach, but it keeps your photos, files and programs overnight, for years. Work happens on the desk; keeping happens in the cabinet. The hardware module measures both honestly.` },
    { t: "table", caption: "The size words, from one character to a life's archive", headers: ["Unit", "Size", "Honest example"], rows: [
      ["Byte", "8 bits — one character", "The letter A"],
      ["Kilobyte (KB)", "about a thousand bytes", "Half a page of plain text"],
      ["Megabyte (MB)", "about a thousand KB", "One photo from a phone; one song"],
      ["Gigabyte (GB)", "about a thousand MB", "A film; two hundred photos"],
      ["Terabyte (TB)", "about a thousand GB", "A family's photos and documents for years"] ] },
    { t: "callout", style: "info", x: "The arithmetic of the table: each step multiplies by about 1,024 — close enough to a thousand that honest people round it. Why 1,024? Because it is 2 to the power 10 — the machine's binary counting, from last lesson, setting the size of its own shelves." },
    { t: "exercise", prompt: "Estimate before you check: a phone offers 64 GB of storage. Roughly how many photos (at 4 MB each) fit — and would a 500-page book of text (say 1 MB) even dent it? State your estimate as a round number first.",
      hint: "A gigabyte is about a thousand megabytes. So how many 4 MB photos make 64,000 MB?",
      solution: "About 16,000 photos (64,000 MB divided by 4 MB). The book's 1 MB is a rounding error — text is astonishingly cheap next to pictures. Estimating in round numbers is a professional habit; exactness can wait." },
  ],
  quiz: [
    { q: "Which is an output device?", options: ["The keyboard", "The printer", "The touchscreen keyboard", "The card reader"], answer: 1,
      why: "The printer hands results back to the world; keyboards and readers are doors in." },
    { q: "What is the honest difference between RAM and storage?", options: ["RAM is bigger", "RAM is the fast desk that wipes when power drops; storage is the cabinet that keeps files for years", "Storage is faster", "There is no difference"], answer: 1,
      why: "Work happens on the desk; keeping happens in the cabinet. Power off: the desk clears, the cabinet stays." },
    { q: "Which list is correctly ordered from smallest to largest?", options: ["KB, MB, GB, TB", "TB, GB, MB, KB", "MB, KB, TB, GB", "GB, TB, KB, MB"], answer: 0,
      why: "Each step is about a thousand times the last: byte, KB, MB, GB, TB." },
    { q: "Roughly how big is one photo from a modern phone?", options: ["A few bytes", "A few kilobytes", "A few megabytes", "A few gigabytes"], answer: 2,
      why: "Around 3-5 MB — which is why 16,000 of them fit on a 64 GB phone but a book of text barely registers." },
  ],
});

lesson({
  id: "li-12", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "The four stages as one journey, and its limits",
  objectives: ["Trace one real task through all four stages", "State two limits of machines the journey exposes", "Place the human check correctly in the journey"],
  blocks: [
    { t: "p", x: `Four chapters' worth of ideas now fit in one sentence: information comes in, is changed, is handed back, and is kept. Input, processing, output, storage — the four stages of every computer task, ever. To see them as one journey, follow Zoe's Saturday photo at the market stall: the tablet camera takes the photo of the cake display (input). The editing app brightens it (processing). The screen shows the brightened result (output). Zoe taps save, and the photo goes to the cabinet — and, unseen, to the cloud's cabinets too (storage). One journey, four stops, a second of time.` },
    { t: "table", caption: "The four stops of Zoe's photo", headers: ["Stop", "What happened", "What carried it"], rows: [
      ["Input", "Light through the lens became numbers", "The camera"],
      ["Processing", "Numbers were adjusted — brightness up", "Processor with RAM bench"],
      ["Output", "The brightened image appeared on screen", "The display"],
      ["Storage", "The photo was kept for tomorrow", "The drive, then the cloud"] ] },
    { t: "p", x: `Now the honest part of any summary: the limits. First, the journey has no gatekeeper. Whatever comes in — wrong price, crooked scan, misheard word — is processed faithfully and output confidently. The screen never looks embarrassed when the answer is wrong. Second, fast is not the same as correct: the four stages complete in a blink whether the inputs were right or wrong, which means errors travel the whole journey at the same speed as truths.` },
    { t: "callout", style: "warn", x: "The professional placing of the human check: at the door (input) — care stops errors cheaply — and at the exit (output) — the spot-check catches what slipped past. The middle of the journey is the machine's muscle; the two ends belong to people. Every later stage of this academy, including the AI you will build, keeps that shape." },
    { t: "exercise", prompt: "Trace it yourself: Amara's end-of-day report. Customers' purchases were recorded during the day; at 6pm she taps 'Day summary' and the report appears; she reads one line against a paper receipt, then archives the report. Write the four stages for this task, naming the device or part at each stop.",
      hint: "Purchases were recorded at the till (input). What was tapped, what ran, what appeared, what was archived?",
      solution: "Input — each purchase typed on the till during the day. Processing — the summary computed by the processor from RAM-loaded records. Output — the report on screen and printer. Storage — the report archived to the drive or cloud. And the human check sits exactly where this lesson put it: at the exit, one line against one paper receipt, before anyone trusts the day's numbers." },
  ],
  quiz: [
    { q: "Put Zoe's photo journey in the right order.", options: ["Storage, output, processing, input", "Input, processing, output, storage", "Output, input, storage, processing", "Processing, input, storage, output"], answer: 1,
      why: "In through the camera, changed by the processor, shown on screen, kept on the drive — every task, same order." },
    { q: "Which limit does 'the journey has no gatekeeper' describe?", options: ["Computers are slow", "Whatever comes in is processed faithfully and output confidently — right or wrong", "Storage fills up", "Screens are dim"], answer: 1,
      why: "No stage of the machine questions its inputs. The screen never looks embarrassed — care must happen at the doors." },
    { q: "Where do the human checks belong in the journey?", options: ["In the middle, during processing", "At the two ends — care at input, spot-check at output", "Nowhere — machines handle it", "Only after storage"], answer: 1,
      why: "Input care stops errors cheaply; the output spot-check catches what slipped past. The middle is the machine's tireless muscle." },
    { q: "Which stop of Amara's day report is 'she reads one line against a paper receipt'?", options: ["Input", "Processing", "The output spot-check", "Storage"], answer: 2,
      why: "The report was already computed and shown; checking it against reality is the human exit-check — a habit, not a stage of the machine." },
  ],
});
/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 5 ---------------- */

lesson({
  id: "li-13", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "The four personal shapes",
  objectives: ["Name the four personal computer shapes", "Compare their strengths and weaknesses", "Choose the right shape for a given job"],
  blocks: [
    { t: "p", x: `A desktop with a tower under the desk, a laptop that folds shut, a tablet you carry under an arm, a phone in your pocket — four shapes, and inside each one the exact same ideas you now own: instructions and data, hardware and software, a manager, the four stages. The differences are only in how the parts are arranged and how much muscle each shape carries.` },
    { t: "table", caption: "The four shapes, compared honestly", headers: ["Shape", "Power", "Portability", "Input comfort", "Best at"], rows: [
      ["Desktop (screen, tower, full keyboard)", "Most muscle, easiest to repair part by part", "None — it lives on the desk", "Best keyboard and mouse for long work", "Heavy steady work: big spreadsheets, all-day use"],
      ["Laptop", "Near-desktop muscle", "Folds and travels in a bag", "Good keyboard, small screen", "The working compromise: office power that travels"],
      ["Tablet", "Lighter muscle, longer battery", "Under one arm, all day", "Touchscreen only; typing long text tires", "Reading, checking, showing, light till work"],
      ["Smartphone", "Enough muscle for daily jobs", "Always with you — the decisive strength", "Smallest typing surface", "Messages, photos, payments, quick answers"] ] },
    { t: "p", x: `One family, one of each — watch the choice principle at work. Amara keeps a desktop at the bakery's back office for the accounts: hours of spreadsheet work want the big screen and the real keyboard. Kofi takes a tablet to the market stall: light, all-day battery, and the till app needs only taps. Zoe runs the bakery's social photos from her phone, because the camera and the customers are both in her pocket. Nobody chose by fashion; each chose by the work.` },
    { t: "callout", style: "info", x: "When a beginner asks 'which computer should I buy?', the honest answer is a job answer, not a brand answer: What work? How long each day? Where? The table above turns that answer into a choice — and the same job-first reasoning is what you will later use to recommend machines to customers." },
    { t: "p", x: `A caution before the next lesson: muscle is not the only difference, but it is the one adverts sell. The numbers that describe muscle — processor speed, memory size, storage size — mean little until the hardware module teaches you what each honestly buys. Until then, judge shapes by the work they do, and treat 'it felt fast in the shop' as a feeling, not a measurement.` },
  ],
  quiz: [
    { q: "Amara does four hours of spreadsheet work each evening. Which shape fits the job best?", options: ["Phone", "Tablet", "Desktop — big screen, full keyboard, all-day comfort", "Any shape; they are identical"], answer: 2,
      why: "The job decides: long typing and big tables want the desktop's input comfort and steady muscle." },
    { q: "What is the smartphone's decisive strength?", options: ["The most processor muscle", "The biggest screen", "It is always with you", "The best keyboard"], answer: 2,
      why: "Not power — presence. The phone wins the jobs that happen wherever you are: messages, photos, payments, quick answers." },
    { q: "Which is easiest to repair part by part?", options: ["Phone", "Tablet", "Laptop", "Desktop"], answer: 3,
      why: "The tower's parts are big, separate and swappable — one reason offices keep desktops for steady work." },
    { q: "What is identical across all four shapes?", options: ["Screen size", "Battery life", "The ideas: instructions and data, OS, the four stages", "Price"], answer: 2,
      why: "Every shape arranges the same parts differently — this module's concepts travel to all of them unchanged." },
  ],
});

lesson({
  id: "li-14", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "Beyond your pocket: servers, hidden computers, and the cloud",
  objectives: ["Define a server in one sentence", "Name three places computers hide", "Explain what the cloud honestly is"],
  blocks: [
    { t: "p", x: `Your pocket is not where computers end — it is where the visible ones end. When a customer taps a card at the bakery, the terminal talks, through the mobile network, to a bank's computer hundreds of kilometres away. That machine is called a server: a computer with no screen of its own, built to be always on, and to answer many other machines at once. Your phone asks; the server answers. The same pattern carries every website you open and every message you send.` },
    { t: "table", caption: "Personal computer versus server", headers: ["Question", "Personal computer", "Server"], rows: [
      ["Who uses it?", "One person, directly", "Many machines and people, indirectly"],
      ["When is it on?", "When you work", "Always — that is the point"],
      ["Where do you meet it?", "In your hands or on your desk", "In a data centre you never see"],
      ["Its job", "Your work", "Answering requests — pages, payments, messages"] ] },
    { t: "p", x: `Now look closer at the bakery itself: computers hide in plain sight. The oven has one — a tiny computer that holds the temperature programme. The delivery van has several — one managing the engine, one behind the dashboard. The card terminal is a small computer that talks to bigger ones. These hidden workers are called embedded computers: computers inside other machines, doing one job, unseen. They run your washing machine, lifts, and traffic lights exactly the same way.` },
    { t: "p", x: `And the cloud? The honest definition is smaller than the word sounds: the cloud is other people's servers, reached through the internet. When the till's records are 'saved to the cloud', they are saved onto a server in a data centre — a building of always-on machines — that the bakery rents a corner of, along with thousands of other businesses. Nothing floats; everything lives in a cabinet on the ground, someone else's, paid for monthly.` },
    { t: "callout", style: "info", x: "Why does an FDE course introduce servers on day one? Because the job ends here: a Forward Deployed Engineer's work is placing software and data onto customers' machines — increasingly those servers — and proving it answers correctly. In Stage 13 you will run a server yourself; it will look exactly like the table above." },
  ],
  quiz: [
    { q: "What is a server?", options: ["A bigger, faster phone", "A computer built to be always on and answer many machines' requests", "The waiter at the bakery", "A program that shows files"], answer: 1,
      why: "No screen of its own; always on; answers requests — pages, payments, messages — for many machines at once." },
    { q: "The oven's temperature controller is an example of…", options: ["A server", "An embedded computer — a computer hidden inside another machine", "The cloud", "A personal computer"], answer: 1,
      why: "Embedded computers do one job inside another machine — ovens, engines, lifts, washing machines." },
    { q: "'Saved to the cloud' honestly means…", options: ["The file floats on the internet", "The file was saved onto other people's servers, reached through the internet", "The file was deleted from your machine", "The file became air"], answer: 1,
      why: "Nothing floats: data lands in a cabinet in a data centre — someone else's server, rented monthly." },
    { q: "When the customer taps a card, the terminal…", options: ["Stores the payment on its own only", "Asks the bank's server — a request-and-answer pattern", "Prints money", "Phones the bakery owner"], answer: 1,
      why: "Your device asks; the server answers. The same pattern carries every website and message you use." },
  ],
});

lesson({
  id: "li-15", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "The module's close: one story, and what comes next",
  objectives: ["Retell the module as one bakery story", "Pass the module checklist for your own household", "Name what the next module examines"],
  blocks: [
    { t: "p", x: `Five chapters, and everything happened at one Saturday market stall. Watch the whole module in a single story. At 7am Kofi unpacks the tablet (a personal shape chosen for the job — light, all-day battery) and taps the till app (a stored list of instructions, copied to working memory by the manager — the operating system). A customer orders: Kofi taps 'coffee cake x 2' (input, the front of the house), the processor multiplies 2 by 4.50 on its RAM bench (processing — the kitchen), the screen shows 9.00 (output), the tap of a card asks a bank's server far away (beyond your pocket), and the receipt is archived to the drive and the cloud (storage). One story, every idea.` },
    { t: "ul", items: [
      "A computer is a machine that follows instructions to change information — never smart, always exact.",
      "Two halves: hardware you touch, software you cannot; both needed, bought and fixed in different ways.",
      "One manager: the operating system shares memory, guards hardware and starts every app.",
      "Four stages: input, processing, output, storage — with the human check at the two ends.",
      "Many shapes: desktop to phone for people; servers and embedded machines beyond your pocket, and the cloud is other people's servers." ] },
    { t: "exercise", prompt: "The module's practical checklist — the first step of project P1.0. On paper, for your own household: (1) list every computer you live with, including the hidden ones; (2) beside each, name its shape and one job it was chosen for; (3) mark which jobs depend on another machine elsewhere. Ten honest minutes, no technology needed.",
      hint: "Include the ones without screens: the oven, the router, the car, the TV remote's partner.",
      solution: "A strong answer lists at least four items, names each a shape (phone, tablet, laptop, embedded...), ties each to one chosen job — 'the tablet was bought for the stall' — and marks at least one that depends on a server: the card terminal, the streaming TV, the cloud backup. Keep the paper; Module 4 turns it into your household's folder plan." },
    { t: "callout", style: "info", x: "Your knowledge checks are behind you if you answered honestly — verification is this academy's first habit. The module checklist you just did is the evidence: writing beats remembering, and checking beats assuming." },
    { t: "p", x: `What comes next: the machine opens its case. Module 2 examines the hardware itself, part by part — the processor's chip and what a gigahertz honestly buys, the working memory that is a desk, the storage cabinet and what a terabyte truly holds, and every port and cable on the wall. You will never again read a computer advert the same way. Bring the story with you: the bakery stays open in every lesson of this course.` },
  ],
  quiz: [
    { q: "In the closing story, what part did the operating system play when Kofi tapped the till app?", options: ["It multiplied the prices", "It found the app's instructions, cleared working memory, and started the program", "It printed the receipt", "It contacted the bank"], answer: 1,
      why: "The manager does the hiring: apps never start themselves — the OS loads them onto the bench and sets them running." },
    { q: "Which idea explains why the same wrong price appears on every receipt?", options: ["The four shapes", "The machine follows instructions exactly — consistency, not correctness", "The cloud", "Embedded computers"], answer: 1,
      why: "One wrong input, faithfully processed forever — the reason the human spot-check lives at input and output." },
    { q: "Which item belongs in the 'beyond your pocket' group?", options: ["The laptop on the desk", "The tablet at the stall", "The bank's server answering the card terminal", "The phone in your pocket"], answer: 2,
      why: "Servers, hidden embedded machines and the cloud make up the invisible half of computing — and later, your working life." },
    { q: "Module 2 opens with…", options: ["Programming in Python", "The hardware itself, part by part — processor, memory, storage, ports", "The internet", "Job interviews"], answer: 1,
      why: "The case comes off: what each part does, and what the numbers in adverts honestly mean." },
  ],
});

/* ============ 2026 FDE PROGRAMME — Course A1 (fde_a1), Stage ps1 ============
   Educational content generated under the revised Prompt 4 workflow, strictly
   from the master curriculum syllabus entry A1-C01-L01 (page 22 of
   FDE_Programme_Master_Curriculum_Architecture.pdf, v1.0). Titles, module and
   chapter names are the curriculum's own, verbatim. One unit at a time. */

/* ---------------- 2026 Programme: Course A1 — Module A1-M01, Chapter A1-C01, Lesson A1-C01-L01 ---------------- */


/* ================= 2026 FDE PROGRAMME — Course B1 (fde_b1), School B =================
   Complete approved course syllabus. Only B1-C01 has interactive lessons at this release. */
syllabus({
  id: "fde_b1", status: "live", hours: 30,
  note: "Master curriculum B1: 3 modules, 8 chapters and 24 lessons. B1-C01 is published interactively; the remaining structure is approved syllabus, not yet taught.",
  audience: "Absolute beginners who have completed Courses A1 and A2. Computer-systems concepts are introduced from first principles.",
  outcomes: [
  "Learners can explain how a CPU executes instructions and how memory tiers differ in speed and purpose",
  "Learners can convert between decimal, binary and hexadecimal and explain how bits encode text and media",
  "Learners can describe what an operating system manages and distinguish programs, processes and virtual machines",
  "Learners can trace a URL from DNS resolution through IP routing and HTTP to a rendered page",
  "Learners can interpret HTTP status codes, headers and TLS indicators in browser developer tools",
  "Learners can distinguish compiled, interpreted and packaged software and explain dependency conflicts",
  "Learners can compare SaaS, on-premise and cloud delivery models against customer constraints"
],
  tools: [
  "Windows Task Manager and macOS Activity Monitor",
  "Browser developer tools (Network panel)",
  "Hex viewer (HxD or xxd)",
  "Windows Calculator in Programmer mode",
  "nslookup and dig for DNS lookups",
  "VirtualBox for guided virtual machine demonstrations",
  "Wireshark (guided demonstration only)"
],
  assessment: "A written and oral 'explain the machine' examination in which learners walk a non-technical audience from pressing Enter on a URL to seeing a rendered page, plus a practical quiz on binary conversion, HTTP responses and software delivery models.",
  projects: [
  "Anatomy of a Web Page Load — capture and annotate a full DNS-to-render trace of a favourite website using browser developer tools",
  "Data Representation Drill — hand-convert numbers and characters between decimal, binary and hexadecimal, including a short encoded message",
  "Software Journey Map — document the path of one open-source program from source repository to installed, running application",
  "Delivery Model Comparison Matrix — classify ten real software products as SaaS, on-premise or cloud-hosted with justifications"
],
  prereqCodes: ["fde_a2"],
  modules: [
    { title: "Computer Architecture, Data Representation and Operating Systems", chapters: [
      { title: "The Machine Underneath: CPUs, Memory and Storage", lessons: [L("What a Computer Actually Is: Input, Processing, Output", 90), L("Inside the CPU: The Fetch-Decode-Execute Cycle", 90), L("From Registers to Hard Drives: The Memory Hierarchy", 60)] },
      { title: "Bits, Bytes and Number Systems: How Computers Represent Everything", lessons: [L("Counting in Binary: How Two Digits Represent Any Number", 60), L("Hexadecimal: The Programmer's Shorthand for Bit Patterns", 60), L("From Bits to Meaning: Encoding Numbers, Text, Images and Sound", 90)] },
      { title: "What an Operating System Actually Does", lessons: [L("The OS as Manager: Processes, Memory and Devices", 90), L("Programs versus Processes: How Many Apps Run at Once", 60), L("Virtual Machines and Hypervisors: Many Computers on One Host", 60)] }
    ] },
    { title: "Networks, the Internet and the Web Platform", chapters: [
      { title: "How Data Travels: Packets, Addresses and Routing", lessons: [L("What a Network Is and Why Clients Ask Servers", 60), L("IP Addresses, Ports and the Journey of a Packet", 90), L("DNS: How Names Become Addresses", 90)] },
      { title: "HTTP, the Web Platform and How Browsers Work", lessons: [L("Anatomy of an HTTP Request and Response", 90), L("Status Codes, Cookies and Staying Logged In", 60), L("Inside the Browser: Rendering, JavaScript and Where APIs Live", 90)] },
      { title: "TLS, Latency and the Realities of Network Performance", lessons: [L("TLS and the Padlock: What HTTPS Actually Protects", 60), L("Latency versus Bandwidth: Why Fast Connections Still Feel Slow", 60), L("Where APIs Live: Servers, Datacentres and the Cloud", 60)] }
    ] },
    { title: "How Software Is Built, Packaged and Run", chapters: [
      { title: "From Source Code to Running Program", lessons: [L("Source Code, Machine Code and What a Compiler Does", 90), L("Interpreters and Why Python Behaves Differently from C", 90), L("Runtimes and Environments: Why the Same Program Differs Across Machines", 60)] },
      { title: "Packages, Installers and the Software Delivery Models", lessons: [L("What a Package Is: Libraries, Versions and Dependencies", 90), L("Package Managers and Installers: How Software Reaches Machines", 60), L("SaaS versus On-Premise versus Cloud: Where Enterprise Software Runs", 90)] }
    ] }
  ]
});


/* 2026 master curriculum — School B, Course B1. Stage S1 is shared with School A;
   schoolKey identifies the official school independently from the legacy stage phase. */
COURSES.push({
  id: "fde_b1", code: null, stage: "ps1", school: "T", schoolKey: "T",
  subjectKey: "fde", status: "in_progress", sort: 54,
  title: "How Computers, Operating Systems and the Internet Work", subject: "FDE Practice", difficulty: "Beginner",
  blurb: "This course gives absolute beginners a complete, first-principles mental model of the machines they will work on for the rest of their careers. Learners study computer hardware (CPU, memory, storage), binary and hexadecimal data representation, and what operating systems actually do. The second third explains networks: packets, IP addresses, DNS, HTTP, browsers, TLS, latency and bandwidth, ending with where APIs live. The final third follows software from source code to running program: compilers versus interpreters, packages, dependencies, runtimes, and the SaaS, on-premise and cloud delivery models. Every concept is anchored in observable behaviour — the Task Manager, browser developer tools and hex viewers make the invisible visible.",
  prereq: "A1 and A2 — complete the preceding School A courses before starting B1.",
  objectives: ["Learners can explain how a CPU executes instructions and how memory tiers differ in speed and purpose","Learners can convert between decimal, binary and hexadecimal and explain how bits encode text and media","Learners can describe what an operating system manages and distinguish programs, processes and virtual machines","Learners can trace a URL from DNS resolution through IP routing and HTTP to a rendered page","Learners can interpret HTTP status codes, headers and TLS indicators in browser developer tools","Learners can distinguish compiled, interpreted and packaged software and explain dependency conflicts","Learners can compare SaaS, on-premise and cloud delivery models against customer constraints"]
});
