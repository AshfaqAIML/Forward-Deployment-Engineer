// Course 1 (lit1) — Module 6 Chapter 7 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the direct line, the five verbs, and the course's close, tested from naming to walking to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what the terminal is, and how it differs from the explorer.", hint: "The direct line: commands typed as sentences (verb + thing), executed exactly. The explorer: the same tree, drawn and clicked. Two dialects, one craft." },
      { q: "B2. Name the five verbs as sentences, with each accent's word.", hint: "Where am I (pwd / cd-empty); what's here (dir / ls); walk (cd — both); make a drawer (mkdir — both); read aloud (type / cat)." },
      { q: "B3. State the no-bin caution and the learning's rule.", hint: "The terminal has no recovery room: the delete is real the moment Enter is pressed. The rule: walk, read, make — delete nothing while learning." },
    ],
    intermediate: [
      { q: "I1. Read the prompt 'C:\\Users\\Ada\\Documents>' part by part, and say what mkdir Prices-2026 would do and where.", hint: "The keeper (C:), the household's folder (Users\\Ada), the drawer (Documents). The drawer made HERE — inside Documents (the context rule), seen in the explorer beside." },
      { q: "I2. Walk the tree by sentence from the household's folder to the letter in School — every verb named — and read the letter.", hint: "cd Documents → cd School → dir (the letters listed) → type school-visit-letter.docx (the words printed) — the walk by sentence, the map read live at every prompt." },
      { q: "I3. type park-visit.jpg prints noise. Diagnose with the wardrobe's lesson, and name the right tool.", hint: "The pixels as characters — the text tool's honest limit, not damage. The images belong to the viewers (Module 4 Ch4's map — the right guest for the right type)." },
    ],
    challenging: [
      { q: "C1. The family member says: 'the terminal is dangerous — we'll never use it.' Answer with the learning's rule (walk, read, make), the no-bin world's honesty, and the two-dialects' choice.", hint: "The danger is real (no bin) and the rule contains it (walk, read, make — the five verbs build every skill minus the deletes). The choice per task: the sentences for the precise and repeated; the clicks for the visual, the dangerous, the new." },
      { q: "C2. Design the household's terminal policy as five rules, each justified — covering: the learning's rule, the context rule, the exactness, the accents, and the tool choice.", hint: "One rule per habit: walk, read, make (delete nothing while learning); the prompt read before every command; the names copied exactly (the capitals honoured); both accents learned (one craft, either household); the choice per task (the sentences for the precise; the clicks for the visual)." },
      { q: "C3. Essay: the direct line as the course's graduation — tell the terminal's grammar (the prompt, the sentence), the five verbs as the household's vocabulary, the no-bin world as the power's price, and recite Modules 1-6 as one kit. End with the journeyman's beginning.", hint: "The prompt reads; the sentence executes; the five verbs are the vocabulary; the no-bin is the price; the kit is Modules 1-6. The journeyman's day begins where the apprenticeship ended: at the direct line." },
    ],
  },

  revision: [
    "The terminal is the direct line to the household's tree: the commands typed as sentences (the verb, then the thing), executed exactly — two dialects (the explorer's clicks, the terminal's sentences), one craft.",
    "The prompt is the conversation's face: the address printed (where you are — Module 4 Ch6's accents) and the listening mark; the commands happen WHERE YOU ARE (the context rule).",
    "The command's grammar: the VERB first, then the THING — the machine obeys the sentence exactly (the spelling, the capitals, the order): the literal clerk, met as the interface.",
    "The five verbs: pwd (where am I? — the address printed), dir/ls (what's here? — the drawer's contents, written), cd (walk — into the named folder, '..' one level up), mkdir (make a drawer — created where the prompt stands), cat/type (read aloud — the text file's contents printed).",
    "The two accents: walk — cd (both); list — dir (Windows) / ls (Linux); read — type (Windows) / cat (Linux); make — mkdir (both): one craft, either household (Module 3 Ch4's lesson, at sentence scale).",
    "The no-bin caution: the terminal's delete is real the moment Enter is pressed — no recovery room, no undo; the learning's rule is walk, read, make — delete nothing while learning.",
    "The listing is the tree's reading by sentence: the drawer's inventory printed (the names, the sizes, the dates — Module 4 Ch1's four facts, in lines).",
    "The reading verb is safe: it prints, it cannot execute — the unknown file's contents peeked safely (the diagnosis tool); the binary files print noise (the pixels as characters — the honest limit: the images belong to the viewers).",
    "Both windows, one tree: the drawer made by mkdir is seen in the explorer; the file the explorer shows is the file dir lists — the sentence's artifact, drawn.",
    "The choice per task: the sentences for the precise and the repeated (the daily walk, saved and reused); the clicks for the visual, the dangerous, and the new (the bin's room, the photographs' eyes, the discovering's walk).",
    "The course's close, recited: Module 1 the machine, Module 2 the body, Module 3 the software, Module 4 the files, Module 5 the roads, Module 6 the safety and productivity — one kit, owned.",
    "The journeyman's beginning: Course 2 deepens the craft (the spreadsheets grown, the networks mapped, the programming's seed) — the apprenticeship ended at the direct line, and the journeyman's first day begins there.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's whole craft is the terminal (the servers have no mouse) — the deployments run by sentence, the logs read by sentence, the paths walked by sentence: this chapter's five verbs are the FDE's first day, and the no-bin caution is the production rule (the delete on production is real, and the backups are the only bin).",
    "Programming: the programmer's terminal is the daily road (the code written by sentence, the builds run by sentence, the version control by sentence — Module 6 Ch5's copies) — and the five verbs are the shell's first vocabulary, grown into the scripts that run the world's servers.",
    "Data work: the analyst's pipelines live in the terminal (the scripts that move the data, the queries run by sentence) — and the census's discipline (Module 4 Ch1's) is the data inventory's terminal form: the listings, the walks, the reads — by sentence.",
    "AI: the AI tools are driven by sentences too (the prompts ARE the commands — the verb and the thing) — and the terminal's lesson is the AI's lesson: the machine obeys the sentence exactly, the literalness is the interface, and the care in the sentence is the care in the result.",
    "Your next step in this course: the course is complete — Course 2 begins where the journeyman begins: the spreadsheets' craft grown (the formulas beyond SUM), the networks' roads mapped (the household's own network), the programming's seed planted (the scripts beyond the five verbs). The kit is owned; the craft deepens.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The terminal: the direct line to the household's tree — a program whose window is a conversation: the commands typed as sentences (the verb, then the thing), the machine executing exactly and printing the response.",
        "The difference from the explorer: two dialects, one craft — the explorer draws the tree (the clicks, the windows, the furniture), the terminal addresses it (the sentences, the lines). The drawer made by mkdir appears in the explorer; the file the explorer shows is the file dir lists. One tree, two ways of speaking.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The five verbs, as sentences: 'where am I?' — pwd (the Linux accent) or cd with no argument (the Windows accent): the address printed whole. 'What's here?' — dir (Windows) / ls (Linux): the drawer's contents, written. 'Walk' — cd (both): into the named folder, '..' one level up. 'Make a drawer' — mkdir (both): the folder created where the prompt stands. 'Read aloud' — type (Windows) / cat (Linux): the text file's contents printed.",
        "The accents' lesson: Module 3 Chapter 4's (one craft, either household), at sentence scale — the route is the truth; the word is the household's.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The no-bin caution: the terminal has NO recovery room — the delete command is real the moment Enter is pressed (no undo, no bin, no Chapter 5's room): the deleted file is gone.",
        "The learning's rule: WALK, READ, MAKE — delete nothing while learning. The five verbs build every skill the deletes would teach, minus the irreversibility; the household's deletes live in the explorer's bin (the recovery room), and the terminal's deletes wait for the professionals' lessons — with the habits this course built.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The prompt, read part by part: 'C:' — the keeper (the drive); 'Users' — the machine's households folder; 'Ada' — this household's folder; 'Documents' — the drawer; '>' — the listening mark (the household hears).",
        "The mkdir's act and place: mkdir Prices-2026 creates the folder INSIDE Documents (the context rule: the commands happen where the prompt stands — the both-ends habit's terminal form), and the explorer opened beside it would show Prices-2026 in Documents (both windows, one tree).",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The walk, by sentence: cd Documents (the prompt's address changes: '...\\Documents'); cd School (deeper: '...\\Documents\\School'); dir (the drawer's contents listed: the letters named, sized, dated — Module 4 Ch1's four facts, in lines); type school-visit-letter.docx (the letter's words printed into the terminal).",
        "The map, read live: the prompt's address read at every step (the walk's receipt: keeper > Users > Ada > Documents > School — the route printed as it is walked), the listing confirming the arrival (the drawer's inventory), and the letter's words the walk's destination. The tree walked by sentence — the map read live.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The diagnosis, with the wardrobe's lesson: the photograph is a BINARY file (the pixels' cargo — Module 6 Ch6's heaviest wrapping), and the text tool (type/cat) reads TEXT — the pixels printed as characters are the format's mismatch, not the file's damage.",
        "The right tool: the viewer (Module 4 Ch4's map: the image's guest — the photo viewer or the editor, seated by the type). The terminal's read is the safe general peek (it cannot execute — the diagnosis's tool); the photograph's truth belongs to the picture's guest.",
        "The lesson's sentence: the text tool reads text; the pixels are not text — the noise is the mismatch's biography, and the file is untouched. The right guest for the right type: Module 4 Ch4's map, forever.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The danger, conceded: the no-bin world is real — the terminal's delete is real the moment Enter is pressed, and the household's first delete-by-sentence is the course's most predictable accident. The fear is not foolish; it is UNTRAINED.",
        "The learning's rule, as the answer: WALK, READ, MAKE — the five verbs build every terminal skill the deletes would teach, minus the irreversibility (the walking teaches the addresses; the listing teaches the contents; the making teaches the creation — and the family's deletes live in the explorer's bin until the professionals' lessons).",
        "The two-dialects' choice, as the closing: the household's rule is not 'never the terminal' nor 'always the terminal' — it is the CHOICE per task: the sentences for the precise and the repeated (the daily walk, saved and reused — the professionals' road, opened); the clicks for the visual, the dangerous, and the new (the bin's room, the photographs' eyes, the discovering's walk). The danger is contained by the rule; the power is unlocked by the vocabulary; and the choice is the craft.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the learning's rule: walk, read, make — delete nothing while learning. (Reason: the no-bin world's delete is real; the five verbs build the skills without the danger.)",
        "Rule two — the context rule: the prompt's address read before EVERY command (where am I — printed and spoken); the pwd asked whenever in doubt. (Reason: the commands happen where the prompt stands — the wrong folder's command is the no-bin world's disaster.)",
        "Rule three — the exactness: the names copied exactly (the explorer's spelling read before typing — the capitals honoured), the tab-completion borrowed where offered. (Reason: the literal clerk obeys the sentence exactly — the near-miss spelling is the sentence's failure.)",
        "Rule four — both accents: the five verbs learned in both households' words (the table's ten words). (Reason: one craft, either household — Module 3 Ch4's lesson, at sentence scale; the roads' machines speak both.)",
        "Rule five — the choice per task: the sentences for the precise and the repeated; the clicks for the visual, the dangerous, and the new. (Reason: the tools' honest strengths — the over-correction (the terminal-everything) is the no-bin world's accident; the under-correction (the explorer-everything) is the tedium's tax.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The terminal's grammar: the prompt is the conversation's face — the address printed (where you are) and the listening mark (the household hears); the command is the sentence (the verb, then the thing), executed EXACTLY — the literal clerk of Module 1, met as the interface. The exactness is the power and the caution, in one.",
        "The five verbs, as the vocabulary: where am I (pwd), what's here (dir/ls), walk (cd), make a drawer (mkdir), read aloud (cat/type) — the household's first sentences, in both accents (Module 3 Ch4's lesson, at sentence scale). With the five verbs, the family walks, lists, builds, and reads its tree by sentence — the craft that the explorer's clicks were always performing beneath.",
        "The no-bin world, as the power's price: the terminal has no recovery room — the delete is real, and the learning's rule (walk, read, make) is how the household owns the power without paying the price in its own files. The deletes wait for the professionals' lessons, and the bin lives in the explorer — the two dialects' deepest difference, taught first.",
        "The kit, recited: Module 1 — the machine (the literal clerk, the household, the four stages). Module 2 — the body (the parts, the keeper, the ports). Module 3 — the software (the guests, the official doors, the two accents). Module 4 — the files (the tree, the labels, the five acts, the addresses). Module 5 — the roads (the internet judged, the parcels both ways, the writing, the keeping). Module 6 — the safety and productivity (the keys, the second lock, the scams, the details, the patches, the tools, and this direct line).",
        "The journeyman's beginning: the course's six modules are one kit — the household's complete digital craft — and Course 2 deepens it (the spreadsheets' formulas grown, the networks mapped, the programming's seed planted). The direct line is the graduation's exam: the family SPEAKS to its house in the house's grammar, and the house obeys. The apprenticeship ended; the journeyman's first day begins at the prompt.",
      ],
    },
  ],

};
