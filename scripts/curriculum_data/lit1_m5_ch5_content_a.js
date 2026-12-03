// Course 1 (lit1) — Module 5 Chapter 5 content, part A.
// Chapter: "Searching for Information Online" (Module 5 — Understanding
// the Internet). Chapter 5 of 8 — the town's index, asked well.
// Arithmetic in scripts/lit1_m5_math_check.py (steps count).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "Searching for Information Online",
    coverTitle: "Searching for Information Online",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 5 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's window and sites; Chapter 4's checklist",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 5: Searching for information online · FDE Academy",
    intro: {
      para: "The window is owned and the sites are walked — for the places the family KNOWS. This chapter teaches the tool for the places the family does not: the search engine — the town's index, the librarian's catalogue of nearly every page on the web. The chapter names the tool honestly (what an index is, how its answers arrive, what its ranking means and does not mean), teaches the asking craft (the keywords: nouns plus the distinguishing word), and drills the reading (the results page taken as leads, never as answers — the sponsored box marked, the addresses read, the snippets read, Chapter 4's checklist running on every click).",
      para: "The chapter's honesty is its spine: the index is a librarian's catalogue, not a promise. It lists pages; it does not vouch for them. It only knows what it has read. Its order is a guess keyed to the family's words. Every one of those facts is a safety fact: the catalogue's limits are why the checklist still runs (the listed page is judged on arrival, exactly as Chapter 4 taught); the ranking's word-keyed nature is why the keyword craft matters (better words, better leads); and the sponsored box is why the first result is the last thing the family trusts.",
      para2: "The syllabus's own emphasis — beginner-friendly, nothing assumed — holds: no jargon survives its first use, and the craft is taught as habits (the two bars kept apart, the keywords chosen, the results read in order, the refinement loop) rather than as features of any one search engine. The course's family uses whatever honest major index it chose in Chapter 3's settings; the shapes are the same in all of them.",
      para3: "Three lessons carry the chapter. Lesson 1 names the tool: what the index is, the three honest steps behind every answer, and the two bars kept apart. Lesson 2 teaches the asking: the keyword craft, the results page read honestly, and the refinement loop. Lesson 3 widens: the search in the wild (the tabs, the site's own search, the fresh results), the trust connection (leads, not answers — Chapter 4's checklist runs on every click), and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The searching vocabulary — index, keywords, sponsored, snippet, refine — is the daily language of the family's questions; Chapter 4's checklist rides beneath all of it.",
    workedIntro: "The worked examples run the craft until it is boring: one question asked, refined, and answered; the results page read honestly end to end; and the known-shop rule walked (when to type the address and when to ask the index).",
  },

  objectives: [
    "Say what a search engine is in one sentence — the town's index: it reads the web's pages, keeps a catalogue, and answers questions with a list of leads — and say what it does NOT do (vouch, promise, or answer).",
    "Name the three honest steps behind every answer — the web read, the catalogue kept, the leads ranked — and say what each step's limits are.",
    "Keep the two bars apart forever: the address bar takes places you know (typed exactly); the search box takes questions — and know which one the moment calls for.",
    "Choose keywords with the craft: nouns plus the distinguishing word, no polite padding, refined by adding or removing a word.",
    "Read the results page honestly, in order: the sponsored mark noted, the addresses read (whose roof?), the snippets read before the click, and Chapter 4's checklist run on every arrival.",
    "Refine a search deliberately: too many leads — add a distinguishing word; too few — remove one; the loop repeated until the leads are worth judging.",
    "Use the search in the wild: the tabs (search and errand in parallel), the site's own search box (searching INSIDE a judged roof), and the freshness check (when the answer's date matters).",
  ],

  familiar: {
    paras: [
      "Every town library has a catalogue, and the catalogue's honest powers are taught to every new clerk. The catalogue knows every book the library has CATALOGUED — a book received but not yet catalogued is invisible to it, however excellent. The catalogue answers questions with a LIST of shelf-marks — it does not hand you the book, and it does not promise the book is any good. And the list's ORDER is the catalogue's guess at what you meant — ask for 'cookery' and the guesses begin. The clerk who knows the catalogue's three limits (only what is catalogued; lists, not books; guessed order) is the clerk who finds things; the clerk who believes the catalogue is the library is the clerk who disappoints.",
      "Now the asking craft, because the catalogue's guesses are keyed to the asker's words. Two patrons ask the same catalogue: 'please could you tell me where I might find a book about the history of the town's trains, particularly the old station' — and 'town railway history'. The catalogue's index matches WORDS: the second patron's three nouns hit the catalogue dead centre; the first patron's politeness dilutes the match. The clerk's rule, taught to every newcomer: give the catalogue the nouns and the distinguishing word — the padding is noise, and the noise costs accuracy. And when the list comes back wrong: add a word to narrow it, remove a word to widen it — the asking is a conversation, not a wish.",
      "And one likeness for the results page: the catalogue's list is a shelf of LEADS — the shelf-marks take you to the books, and the books are judged in the hand (the right edition? the honest author? the current year?). The patron who reads the shelf-mark's details before walking (the title, the author, the year — printed on the catalogue's line) arrives at the right shelf sooner. The patron who walks to every shelf blind reads ten wrong books before the right one. The leads are the beginning of the work, never the end of it.",
    ],
    transition: "We begin with the tool itself: what the index is, and what it honestly does.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The index: what the search engine honestly is",
      paras: [
        "The search engine is the family's daily tool and the beginner's biggest mystery ('where do the answers come from?'). This lesson names it honestly: a catalogue of the web, built by three steps, answering questions with lists. The lesson's product is the honest picture — the index's powers AND its limits — because every safe-searching habit in the chapter stands on knowing what the tool does not do.",
      ],
      concepts: [
        {
          term: "The search engine, named — the town's index",
          what: "A search engine is the web's index: a service that reads the web's pages, keeps an enormous catalogue of their words, and answers the family's questions with a list of pages whose words matched. The family meets it in two places: the browser's built-in search (the search box — Chapter 3's second bar) and the index's own roof (the search page). The big names are many; the shapes are the same: a box for words, a list of leads, and the marks and snippets around them. The index is not the web (it is a service ABOUT the web — Chapter 2's sorting applies: another passenger on the roads); and it is not the family's judgement (it lists; the family decides).",
          why: "Because the honest naming is the safety foundation: the beginner who thinks the search engine 'knows things' trusts its first result as an answer; the family that knows it is a CATALOGUE treats every result as a lead — judged on arrival by Chapter 4's checklist, exactly as any stranger's shop. The naming also dissolves the magic that scammers exploit ('it was the first result, so it must be right' — the first result is the ranker's guess and the advertisers' money, not a vouch). The index lists; the family judges; the sentence is the chapter's spine.",
          how: "Name the family's index, once: which service answers the search box (Chapter 3's settings choice — named in the notebook), and where its roof is (the search page's address). Then the sorting drill: the index is a passenger on the roads (not the roads), a service about the web (not the web itself), a catalogue (not a judge). Three sorts, the family's sentence updated: 'the roads carry everything; the web is what the window reads; the index tells us where to look.'",
          where: "Every question the family asks; the browser's search box; the index's roof.",
          connects: "Chapter 3's two-bars rule and default-search choice are this lesson's furniture; Chapter 2's service-sorting is the vocabulary; and Chapter 4's checklist is the judgement the index never supplies.",
        },
        {
          term: "The three honest steps — read, keep, rank",
          what: "Behind every answer are three steps, each with a limit the family should own. Step one, READ: the index's walkers visit pages all over the web and note their words (the walking never ends — the web is too big and too alive; the index is always part-finished). Step two, KEEP: the notes go into the catalogue (the index — the enormous word-list of what was read). Step three, RANK: when the family's keywords arrive, the catalogue is looked up and the matching pages are LISTED IN ORDER — the order is the engine's guess at what the family meant, keyed to the words (and, honestly, to quality signals the engine keeps private).",
          why: "Because each step's limit is a habit's parent. Step one's limit (only what was read): a page the index missed will not appear, however good — the family's answer may live on an unindexed page (the site's own search, Chapter 3's roofs, the specialist catalogue). Step two's limit (the catalogue is not a vouch): the words matched; the page could be anything — the checklist runs. Step three's limit (the order is a guess keyed to words): better words, better leads (the keyword craft); and the first result is a GUESS, not a verdict — the sponsored box above it is money, not merit.",
          how: "Feel the three steps once, deliberately: search a phrase the family knows exists on a small site (the library's summer list) — and then search a phrase from a page the family KNOWS exists but the index has not reached (a brand-new community notice): 'no results' is step one's limit, met safely (the page exists; the index has not read it — the roof's own search finds it). Three limits, each met once, each named.",
          where: "Every search; every 'no results' moment; every first-result temptation.",
          connects: "Chapter 3's roofs and the site's own search box are step one's remedy; Chapter 4's checklist is step two's remedy; and Lesson 2's keyword craft is step three's.",
        },
        {
          term: "The two bars, kept apart — places typed, questions asked",
          what: "Chapter 3's rule returns as the chapter's doorway discipline: the ADDRESS BAR takes places the family knows (typed exactly — the roof, straight away); the SEARCH BOX takes questions (the index answers with leads). The moment's test: 'do I know the place, or am I looking for it?' — known: type it (the honest door); looking: ask (the index's list, then the judgement). The browsers blur the bars (typing words into the address bar often runs a search — the default's convenience), and the family keeps the MENTAL line even where the mechanical line blurs: 'I know this roof' and 'I am asking a question' are different acts, whichever bar performs them.",
          why: "Because the bars' confusion is the lookalike shop's front door: the family meaning to visit the bank types the bank's name into the index, and the results list carries the honest roof AND the lookalike ('town-bank.town' beside 'town-banlk.town') — one hasty click from the wrong teller. The address bar's typed-exact roof has no list, no interception, no lookalike neighbour: it is the honest door. The rule's full form: known places are typed or shelved (Chapter 3's bookmarks); unknown places are searched, judged, and then shelved.",
          how: "Run the test three times this week, aloud: 'do I know the place?' — the mail's roof (known: typed); 'the opening hours of the county library' (a question: asked); 'the library itself' (known: the shelf). Three moments, three right bars — the doorway discipline, felt.",
          where: "Every navigation decision; the shelf's filling; the lookalike's defence.",
          connects: "Chapter 3's two-bars lesson and shelf are the furniture; Chapter 4's checklist is what runs on every searched-and-clicked arrival; and the lookalike roofs are Chapter 4's lookalike-domain lesson, met here at the doorway.",
        },
        {
          term: "Leads, not answers — the index's deepest honesty",
          what: "The chapter's spine, stated as the family's sentence: the index gives LEADS, not ANSWERS. A result is a page's address and a snippet (the index's summary of the page — a few lines pulled from it), nothing more: the page itself is the truth, and the page is judged on arrival (Chapter 4's checklist — the roof read, the content judged, the claims checked against a second source when they matter). The snippet is a taste, not the meal — and it is written by the INDEX (pulling the page's words), not by the page's author choosing what shows: the snippet can be honest and the page rotten, or the snippet odd and the page right. The click is where the judgement begins, not where it ends.",
          why: "Because 'leads, not answers' is the habit that separates searching from trusting, and the beginner's failure is exactly the swap: the snippet read as the answer, the first result taken as the truth, the search's job declared done at the results page. The family's loop is longer and safer: ask → leads → read (the snippet, the address) → click → judge (the checklist) → and when the claim matters, the two-source check (Chapter 4's — a big claim confirmed by a second, independent roof). The loop is searching's whole shape, and every habit in Lessons 2-3 is one of its beats.",
          how: "Say the sentence at the results page, once, aloud: 'these are leads' — and run one lead's full loop: the address read (whose roof?), the snippet read (what does the index say it holds?), the click, the checklist (the roof matches the snippet? the content matches the promise?), the claim weighed (does a second roof say it?). One loop, walked slowly, is the chapter's whole craft in miniature.",
          where: "Every results page; every snippet; every first-result temptation.",
          connects: "Chapter 4's checklist and two-source check are the loop's judgement half; the safety module's scam-hunting is the loop's dark twin (the leads are judged, some are traps); and Lesson 2's keyword craft makes the leads worth looping.",
        },
      ],
      figure: {
        file: "lit1_m5_ch5_fig1_index.png",
        caption: "Figure 5.9 — The town's index: the three honest steps (read the web, keep the catalogue, rank the leads) — and the consequences said plainly: the catalogue is not a vouch, the index only knows what it has read, the order is a guess keyed to the family's words.",
        reading: [
          "Reading the picture: the three steps as three boxes. READ — the index's walkers visit pages and note their words (the walking never ends: the index is always part-finished). KEEP — the notes become the catalogue (the enormous word-list of the web). RANK — the family's keywords are looked up and the matching pages listed in order (the engine's guess, keyed to the words).",
          "Read the three consequences as the chapter's honesty card: the catalogue does not VOUCH (the checklist still runs); the catalogue only knows what it READ (a missed page is invisible — the roofs' own searches reach it); the ORDER is keyed to the WORDS (the keyword craft decides the leads).",
          "Use the bottom panel as the doorway discipline's restatement (Chapter 3's rule, kept): the address bar takes places you know; the search box takes questions — and hands back leads, never answers. The judgement stays the family's.",
        ],
      },
      exercise: {
        title: "Exercise — The index, named and limited",
        task: "Part one: say what a search engine is in one sentence, and name the three steps behind every answer. Part two: meet each limit once — a search that misses a page you know exists (step one), a listed page you judge and reject (step two), and a better lead from better words (step three) — and say what each limit taught. Part three: say the family's sentence about leads, and name which chapter's instrument runs on every click.",
        hint: "The index: reads the web, keeps the catalogue, ranks the leads. The limits: only what was read; the catalogue is not a vouch; the order is keyed to the words. The sentence: the index gives leads, not answers — and Chapter 4's checklist runs on every click.",
        solution: [
          "The naming and the steps: a search engine is the web's index — a service that reads the web's pages, keeps an enormous catalogue of their words, and answers questions with a list of matching pages in order. The steps: READ (the walkers visit and note — never finished: the web is too big and too alive); KEEP (the catalogue built); RANK (the keywords looked up, the matches ordered — the engine's guess at what the family meant).",
          "The limits, met once each: step one — a brand-new community notice the family knows exists, absent from the index ('no results'): the index has not READ it yet; the roof's own search box finds it (Chapter 3's roofs — the remedy named). Step two — a listed page clicked and judged rotten (the claims unsupported): the catalogue matched the WORDS; the page failed the CHECKLIST — the index listed, the family judged. Step three — the same question asked with a distinguishing word ('hours' added) and the right roof rising: the order is keyed to the words — better words, better leads.",
          "The sentence, and the instrument: 'the index gives leads, not answers' — a result is an address and a snippet, nothing more; the page is the truth, judged on arrival. The instrument: Chapter 4's trust checklist (the roof read, the content judged, the claims two-sourced when they matter) — running on every click, every time, exactly as the searching's loop demands.",
        ],
      },
    },
  ],

};
