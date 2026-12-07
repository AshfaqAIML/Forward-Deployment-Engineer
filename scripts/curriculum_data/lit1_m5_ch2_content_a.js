// Course 1 (lit1) — Module 5 Chapter 2 content, part A.
// Chapter: "What Is the World Wide Web?" (Module 5 — Understanding the
// Internet). Chapter 2 of 8 — what the roads carry: the web.
// Arithmetic in scripts/lit1_m5_math_check.py (services count).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "What Is the World Wide Web?",
    coverTitle: "What Is the World Wide Web?",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 2 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's roads — the town, the journey, the services",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 2: What is the World Wide Web? · FDE Academy",
    intro: {
      para: "Chapter 1 built the roads: the internet is many separate computers, connected, agreeing on one letter-language — and everything the family does online is letters travelling those roads. This chapter names the roads' most-visited passenger: the World Wide Web. The web is one service among several — the pages-and-links service, the one the browser reads — and the chapter's work is the distinction, drilled until it is boring: the internet is the roads; the web is what the roads carry for the window. The beginner merges the two words into one mist; the family separates them forever, because the separation is the diagnosis skill ('the roads are fine; the web's shop is slow') and the safety skill (the web's shops are judged; the roads are owned by nobody).",
      para: "The chapter also answers the question underneath the distinction: what IS a web page? The answer keeps a Module 4 promise in a surprising place: a page is a file. Named, typed (.html), kept on a shop's computer, fetched by the browser and drawn on the screen — the web page is Module 4's parcel, travelling the roads, wearing Chapter 1's envelope. The page's magic is its doors: the LINKS, each one an address that opens another document, which is why the web is called a web — documents linked to documents, world-wide.",
      para2: "The chapter's honesty habit holds throughout: the web is not the only passenger (the mail, the calls, the vault ride the same roads — Chapters 7 and 8 teach them), and 'the internet is down' and 'the web won't load' are different diagnoses (Chapter 1's four suspects, asked one service at a time). The syllabus's own emphasis — beginner-friendly, nothing assumed — is kept: no jargon survives its first use; the page's pieces arrive as separate parcels, and the picture explains why pages draw in pieces.",
      para3: "Three lessons carry the chapter. Lesson 1 names the service: the web, the page, the link, and the distinction whole. Lesson 2 follows the journey: a page's trip from shop to window, its pieces arriving one by one, and the doors opening. Lesson 3 widens: websites (collections of pages under one roof — Chapter 3's subject), the web's file nature (Module 4's craft, met again), and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The web's vocabulary — the web, the page, the link, the site — is the daily language of Chapters 3-6; Chapter 1's roads stay beneath all of it.",
    workedIntro: "The worked examples run the distinction until it is boring: one link followed from click to page; the page's pieces arriving as parcels; and the family's whole online evening sorted, service by service, onto the roads.",
  },

  objectives: [
    "Say what the World Wide Web is in one sentence — the pages-and-links service that rides the internet's roads — and separate it cleanly from the internet itself.",
    "Name what a web page is: a file (named, typed .html, kept on a shop's computer) that the browser fetches and draws — Module 4's parcel, met again on the roads.",
    "Explain what a link does: an address that opens another page — and say why the web is called a web (documents linked to documents).",
    "Describe a page's journey: the address, the shop's computer, the page-file travelling, the window drawing it — with the pieces (text first, images after) arriving as separate parcels.",
    "Sort the family's online services onto the roads: the web's pages, the mail, the calls, the vault's copies — and say which ride the roads without being the web.",
    "Use the distinction as a diagnosis: 'the internet is down' versus 'the web won't load' — Chapter 1's four suspects, asked one service at a time.",
    "Say what a website is (a collection of pages under one roof, one address) — and point to Chapter 3, which teaches the window and the sites.",
  ],

  familiar: {
    paras: [
      "The town's roads carry many kinds of traffic, and the town's biggest shop is the news-stand — the place whose papers hang on hooks along the walls, each paper pinned by a clip, each clip holding a notice that points to other notices ('see the timetable, pinned across the hall'). The roads bring customers to the shop; the shop's papers are what the customers actually come to read; and the notices' pointing-clips are what make the collection worth browsing — read one, follow its pointer, read the next. The roads are not the papers; the papers are not the roads; and the pointers are what turn a pile of papers into a web of reading.",
      "Now the news-stand's little secret, which the town's children discover young: every paper on the hooks is written on the same kind of paper, in the same format, by the same rule — because the shop's whole promise is that ANY paper can be read by ANY customer, no appointment, no special glasses. The papers are standard. The rule is what makes the hooks worth building: one reading-skill, learned once, reads every paper in the building. The machine's version of the rule is the page format (called HTML in the trade — the course says 'the page rule' and moves on), and it is why one browser reads every page on Earth.",
      "And one likeness for the distinction the chapter drills: the town's telephones, its post, and its news-stand all ride the same streets. The streets are the internet; the papers are the web; the post is the mail; the calls are the calls. A resident who says 'the streets are broken' means something different from one who says 'the news-stand is closed' — and the town's handymen fix them differently. The family that keeps the two words separate asks precise questions and gets precise help; the family that says 'the internet' for everything waits for repairs it does not need.",
    ],
    transition: "We begin with the service itself: what the web is, and what a page is.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The web: the pages-and-links service",
      paras: [
        "Chapter 1 built the roads and named the letter-language; this lesson names the most-visited thing the roads carry. The web is a service — one of several — and its shape is simple: documents (pages) that hold doors (links) to other documents. The lesson names the service, the page, the link, and the distinction — and keeps the beginner's picture honest: the web is not the internet, any more than the news-stand's papers are the town's streets.",
      ],
      concepts: [
        {
          term: "The World Wide Web — one service riding the roads",
          what: "The World Wide Web — 'the web' for short — is the internet's pages-and-links service: a vast collection of documents (web pages) kept on shop-computers all over the world, each page able to open others by address. The web rides the internet's roads like every other service: a page you request travels to you as letters (packets — Chapter 1's journey), and the browser draws it. The web is the service the family uses most — the shops, the library, the school's notices, the news — but it is ONE service: the mail (Chapter 7), the calls, and the vault's copies (Chapter 8) ride the same roads without being the web.",
          why: "Because the distinction is the module's most-used tool, and the beginner's merged mist ('the internet and the web are the same thing') breaks it in both directions. It breaks the diagnosis: 'the internet is down' (the roads) and 'the web won't load' (the web's shop or the page) are different questions with different answers — the mail can work while the web is closed, and vice versa. It breaks the safety: the roads are owned by nobody and judge nobody; the web's SHOPS are judged, one by one, by Chapter 4's checklist — and the family that knows the web is a service knows the judgement attaches to shops, not to 'the internet'. And it breaks the learning: Chapters 3-6 each add one skill to the web-service (the window, the addresses, the searching, the parcels), while the roads stay exactly as Chapter 1 drew them.",
          how: "Sort the family's evening onto the roads, service by service, aloud. The evening's video call: the roads carrying voices as packets — not the web. The message to a relative: the mail's letters — not the web (the mail APP runs on the web's pages sometimes — a subtlety named honestly: a program can be a web page; the SERVICE it performs is still the mail). The library's timetable, read in the browser: the web — pages and links. The backup finishing upstairs: the vault's copies (Chapter 8) — not the web. Four services, one road system, sorted in a minute — the distinction, made furniture.",
          where: "Every browsing minute; every diagnosis; Chapters 3-6's whole subject.",
          connects: "Chapter 1's roads and four suspects are the foundation; Chapter 3's window is the web's reader; and Chapters 7-8's mail and vault are the fellow passengers named here.",
        },
        {
          term: "The web page — a file the window reads",
          what: "A web page is a file. Named, typed (its type is .html — the page rule), kept on a shop's computer, fetched by the browser when asked, and drawn on the screen. The page's contents are text and pictures laid out by the page rule, and the rule's promise is Module 4's file-promise in a new uniform: the SAME page-file is drawn by EVERY browser on Earth — one reading-skill reads every page. The page is not a program, not a machine, not a place: it is a document — a parcel of text and images — that happens to live on a shop's shelf instead of the family's keeper.",
          why: "Because 'a page is a file' is the chapter's quiet revelation, and it converts the mist into Module 4's furniture. The beginner thinks of pages as floating things ('it's ON the internet'); the family that knows pages are files asks the file questions naturally: where does this page live? (on a shop's computer — a server, Chapter 1's shops); who can change it? (whoever keeps that shop's shelf); how big is it? (the ladder applies — text is light, images are heavy — which is why pages draw in pieces, Lesson 2). And the safety habit inherits directly: a page is a file from a source, met with the same receiving discipline as any parcel — expectation, source, then trust.",
          how: "Meet a page as a file, twice. First, the feel: a page that draws in pieces (text first, then the images land) is the file's pieces arriving as separate parcels — the page-file's text is one parcel, each image its own (Lesson 2's journey). Second, the weight: a news page loads in a blink (light cargo); a photograph-gallery page takes a breath (heavy cargo — the ladder's arithmetic, Module 4's, at road speed). The file nature is felt in the loading, and the ladder explains every pause.",
          where: "Every page the family will ever read; every download's origin (Chapter 6: pages carry files worth keeping).",
          connects: "Module 4 Ch1's definition (a named piece of information saved on a keeper) is the page's definition with a different keeper; Chapter 6's downloads are pages offering files to keep; and Module 6's documents chapter gives the page's own format (.html) its professional cousins.",
        },
        {
          term: "The link — a door that opens another page",
          what: "A link is a door built into a page: a word, a button, or a picture that carries the ADDRESS of another page. Click it, and the browser fetches the page at that address — the doors are how the web is navigated. The web is called a web because of exactly this: documents linked to documents, linked to documents, world-wide — the news-stand's pointing-clips, millions of them, in every paper. Links are styled to be findable (usually blue, often underlined — but the honest rule is the pointer-cursor and the address preview, because styles vary), and a link's true destination is its address — which the family reads BEFORE clicking (Chapter 4's whole subject, previewed).",
          why: "Because the link is both the web's magic and the scammer's favourite door. The magic: the web's whole navigation is links — no clerk, no appointment; a page leads to its neighbours, and the family reads its way through the town. The danger: a link's WRITING (the words on the door) and the link's ADDRESS (where the door actually opens) are two different things — 'click here for your parcel' can open any door in the world. The family's rule, planted here and grown in Chapter 4: the words on a door promise nothing; the ADDRESS under the door is the truth; read the address before the click. The costume trap of Module 4 Ch4 has a web-door cousin, and this lesson is where the family first meets it.",
          how: "Read a link's truth, once, deliberately: rest the pointer on a link (do not click) and watch the address preview appear (the browser's corner strip, or the right-click menu's 'copy link address' — pasted into the notebook). The writing says one thing; the address says where the door truly opens. Then the honest click: the link that leads where its words promised (the library's '→ the summer list' opening library.town/events). Two doors, one read — the habit that Chapters 4 and 6 will make a checklist.",
          where: "Every page's every door; every scam's favourite trick (the costume link); Chapter 4's whole subject.",
          connects: "Chapter 4 reads the addresses the doors carry; Chapter 6's downloads begin at links (the door that offers a file); and the safety module's phishing lessons are this concept's dark twin, grown.",
        },
        {
          term: "The distinction, drilled — internet is the roads, web is the passenger",
          what: "The distinction, stated as the family's sentence: the INTERNET is the roads — the connection of millions of computers, carrying everything; the WEB is the pages-and-links service — the biggest shop in town, the one the window reads. The test that keeps them separate: 'could this still work if the web were closed?' — the mail could, the calls could, the vault could: therefore none of them is the web. And the reverse: 'does it come in pages with links, read in a browser?' — the library's timetable does, the news does, the school's notices do: therefore the web.",
          why: "Because the distinction is drilled, not just stated — the beginner's merged mist returns under stress ('the internet is broken!' during a web outage), and the drill is what makes the separation reflexive. The drilled distinction also pays forward: Chapter 4's URL reading makes sense only when the web's shops are known to be reachable BY ADDRESS (the roads deliver, the address chooses); Chapter 6's uploads and downloads are the roads' file-traffic, sorted by direction; and the safety module's scams live almost entirely in the web's doors (the lookalike links) — the family that knows the web is a service knows WHERE the tricks will come from.",
          how: "Drill the test, five times, on five family services: the mail (passes the web test? the mail app's letters are not pages-with-links-for-navigation — not the web, even when the mail program runs inside a browser window); the video call (not the web); the vault's sync (not the web); the library's catalogue page (the web); the school's notices page (the web). Five services sorted, the test spoken each time — and the family's sentence written in the notebook: 'the internet is the roads; the web is what the window reads.'",
          where: "Every conversation about 'the internet'; every diagnosis; the whole module's vocabulary.",
          connects: "Chapter 1's four suspects (the machine, the shop, the driveway, the roads) gain a fifth question: WHICH service? — and the diagnosis habit sharpens; Chapter 3's window is the web's dedicated reader; and the mail and vault chapters open with this distinction already owned.",
        },
      ],
      figure: {
        file: "lit1_m5_ch2_fig1_roadsweb.png",
        caption: "Figure 5.3 — The roads and the web: the internet's roads (the big box) carrying four family services — the web highlighted as the pages-and-links passenger, beside the mail, the calls, and the vault — with the distinction said plainly and the diagnosis reason beneath.",
        reading: [
          "Reading the picture: the roads (the outer box, Chapter 1's internet) carrying four services as passengers. The web (teal, bold) — pages with links, the service the window reads — is ONE passenger among four: the mail (Chapter 7's letters between houses), the calls and video (voices riding as packets), and the vault (Chapter 8's copies kept elsewhere). The roads carry them all and care about none of them: every service is letters, addressed and answered.",
          "Read the distinction panel as the chapter's sentence, twice over: the internet is the ROADS; the web is ONE PASSENGER — and the town's words make it exact (the streets versus the biggest shop in town). The four-services sort is the drill: every family act lands on the roads as ONE of these passengers.",
          "Use the bottom panel as the distinction's practical payoff: 'the internet is down' (the roads) and 'the web won't load' (the web's shop) are different diagnoses — the mail can ride while the web's shop is closed. Chapter 1's four suspects, asked one service at a time.",
        ],
      },
      exercise: {
        title: "Exercise — The service, named and sorted",
        task: "Part one: say what the web is in one sentence, and what the internet is, and say why the two words must stay separate. Part two: sort these onto the roads — the library's timetable page, a video call with a relative, the mail's letters, the vault's backup, the school's notices page — using the web test. Part three: a page draws its text first and its photograph a breath later — say what is happening, in parcels.",
        hint: "The web: the pages-and-links service the window reads; the internet: the roads. The web test: 'does it come in pages with links, read in a browser?' The drawing: the page-file is one parcel; each image is its own, fetched after.",
        solution: [
          "The sentences: the web is the internet's pages-and-links service — documents kept on shop-computers world-wide, each opening others by address; the internet is the roads — millions of computers, connected, carrying everything. They stay separate because the diagnosis and the safety both depend on it: the roads can carry the mail while the web's shop is closed, and the judgement (Chapter 4's checklist) attaches to the web's SHOPS, never to 'the internet' as a whole.",
          "The sort, by the web test: the library's timetable page — the web (pages with links, read in a browser). The video call — not the web (voices as packets; no pages). The mail's letters — not the web (the mail's own service, even when its program runs inside a browser window: the app is a page, the service is still the mail). The vault's backup — not the web (Chapter 8's copies, riding quietly). The school's notices page — the web. Three web, three not — and the family can now say which word each complaint belongs to.",
          "The drawing, in parcels: the page-file (its text, typed in the page rule) arrives first and is drawn at once — the words appear; each image is a SEPARATE parcel, fetched by its own address after the text lands, which is why photographs arrive a breath later (and why heavy pages draw in pieces: the ladder's arithmetic — text is light, images are heavy — Module 4's, at road speed).",
        ],
      },
    },
  ],

};
