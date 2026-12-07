// Course 1 (lit1) — Module 5 Chapter 3 content, part A.
// Chapter: "Websites and Web Browsers" (Module 5 — Understanding the
// Internet). Chapter 3 of 8 — the window and the sites it visits.
// Arithmetic in scripts/lit1_m5_math_check.py (rooms count).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "Websites and Web Browsers",
    coverTitle: "Websites and Web Browsers",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 3 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's web — the pages-and-links service; Chapter 1's roads",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 3: Websites and web browsers · FDE Academy",
    intro: {
      para: "Chapter 2 named the web — the pages-and-links service — and left two objects on the table: the window that reads the pages and the sites the pages belong to. This chapter gives both their full portrait. The browser is the family's correspondent: the program on the family's keeper that fetches pages, draws them, and walks the doors — with furniture the family must own (tabs, the two bars, back and forward, the shelf). The website is the family's destination: a place with a roof (one address), a front door (the home page), and rooms (the site's pages, reached by the site's own menu).",
      para: "The chapter's craft is deliberate use: one task per tab (several errands, none lost), the address bar versus the search box (places you know versus questions — Chapter 5's subject), reading a site's rooms (the header, the menu, the content, the footer), and reading a LINK's destination before clicking (where does this door open — the same roof, or another shop?). And the chapter builds the family's shelf: the bookmarks, kept in a named folder, so the family's roofs are one click away — the keeper's craft (Module 4's), applied to the web.",
      para2: "The distinction discipline holds: the browser is a program on the family's machine (a guest of Module 3's household — updated, restarted, diagnosed as a program); the website is somebody else's shop (judged, not trusted by default); the internet is the roads (Chapter 1). The trio — window, shop, city — is the chapter's spine, repeated until the family never merges them again.",
      para3: "Three lessons carry the chapter. Lesson 1 masters the window: the browser's furniture, named and used deliberately. Lesson 2 walks the sites: the roof, the front door, the rooms, and the doors' destinations read before clicked. Lesson 3 makes the browser the family's: the shelf built and kept, the browser's own habits (the homepage, the default search), and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The window's vocabulary — tab, address bar, back/forward, reload, bookmark, home page, menu — is the daily language of every later chapter; the shelf is where the family's roofs live.",
    workedIntro: "The worked examples run the window and the sites until they are boring: one website walked from front door to room to back; the family's shelf built and named; two tabs, two errands, none lost.",
  },

  objectives: [
    "Name the browser as a program on the family's keeper (a guest of Module 3's household) whose job is fetching and drawing web pages — and keep it separate from the sites and the roads (the trio).",
    "Use the browser's furniture deliberately: tabs (one task per tab), the address bar (places you know, typed exactly), back/forward (the walk reversed), reload (the journey again), and the shelf (bookmarks).",
    "Say what a website is — a collection of pages under one roof and one address — and walk one: the bare address opens the home page (the front door), the menu opens the rooms (the aisles).",
    "Read a site's rooms — the header, the menu, the content, the footer — and say what each is for.",
    "Read a link's destination before clicking: the address preview says whether the door stays on the roof or opens onto another shop — judged on arrival (Chapter 4's habit, planted).",
    "Build the family's shelf: a named bookmarks folder holding the family's roofs, kept tidy (named plainly, pruned quarterly).",
    "Keep the two bars separate forever: the address bar takes places you know; the search box takes questions (Chapter 5's subject) — and never type a place into the question box.",
  ],

  familiar: {
    paras: [
      "The town's library has a reading room, and the reading room has furniture the regulars own without thinking: the lamps (one per table — several readers, several lights), the catalogue drawer (where you look a book's place up), the return trolley (the book you just finished, kept at hand in case you need it again), and the noticeboard by the door (the books the regulars come back for every week, pinned for one-reach access). The furniture is not the books; the furniture is what makes the room's books usable. A reader who owns the furniture reads faster, finds sooner, and never loses their place.",
      "Now the town's shops, and the honest way regulars use them: each shop has a front door (where every visit starts), rooms behind it (groceries at the back, hardware to the left), a hanging sign naming the shop (the same name on every aisle's sub-sign — Smith's, over groceries and hardware alike), and a shopkeeper's map by the entrance (the aisles listed, so the visitor walks straight to the shelf). The regular does not wander: door, map, aisle, shelf. And the regular who shops at six stores keeps a little card in their pocket with the six stores' addresses — the pocket map, one reach away.",
      "And one likeness for the trio the chapter drills: the town's bus (the vehicle that carries you), the shops it stops at (the places you visit), and the streets (the roads beneath) are three things a resident never merges. The bus's doors are not the shops; the shops are not the streets; and 'the bus is late' is a different complaint from 'the shop is closed' or 'the street is dug up'. The family's browser is the bus; the websites are the stops; the internet is the streets — three words, three diagnoses, one craft.",
    ],
    transition: "We begin with the bus itself: the browser's window and its furniture.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The window: the browser's furniture, owned",
      paras: [
        "The browser is a program (a guest of Module 3's household) whose whole job is the web: fetch pages, draw them, walk the doors. Its window has furniture, and this lesson names each piece and its use: the tabs (several errands at once), the two bars (the address bar and the search box — different tools), the walk-buttons (back, forward, reload), and the page itself. The lesson's discipline is deliberate use — the furniture owned, not discovered by accident.",
      ],
      concepts: [
        {
          term: "The browser, named — a program with one job",
          what: "The browser is a program on the family's keeper — a guest of Module 3's household (installed through the official doors, updated like every guest) — whose single job is the web: it takes addresses (typed or clicked), fetches the page-files from the shops, draws them, and hands the family the doors. The household's browser might be any of the big names; the course teaches the furniture, which every browser shares — the names vary by a syllable, the shapes do not vary at all. The browser is also the trio's first third: it is NOT the sites (somebody else's shops) and NOT the roads (Chapter 1's streets) — it is the family's vehicle.",
          why: "Because naming the browser as a PROGRAM returns it to Module 3's household, where every guest has known manners: it is installed from official doors (not from a page's pop-up — Module 6 Ch5's subject, previewed), it is updated like every guest, it can be restarted when it misbehaves (the first diagnosis: the window is tired — close it, open it), and it is replaceable (another browser installs in minutes — the family is not married to one). The beginner treats the browser as 'the internet' (the mist); the family treats it as the vehicle — owned, maintained, and distinct from the streets.",
          how: "Name the family's browser and its furniture in one walk: which program is it (the name is on the window's frame or the shelf of guests)? Where does it live (the household's guest list — Module 3 Ch2's inventory)? When was it last updated (the household's update habit)? The walk takes a minute and finishes the naming: 'our browser is [name], a guest we keep, whose job is the web.'",
          where: "Every window the family opens; Module 3's guest list; every diagnosis that begins 'is the browser tired?'",
          connects: "Module 3's household and guests are the browser's home (install, update, restart); Chapter 2's web is its job; and Module 6 Ch5's safe installation is where the browser's own updates and sources are taught professionally.",
        },
        {
          term: "The tabs — several errands, none lost",
          what: "A tab is one page's place in the window — and a window holds several tabs at once, each running its own journeys independently: the library's timetable in one, the school's notices in another, a recipe in a third. The discipline is one task per tab: each tab is one errand, opened when the errand starts and closed when it ends (the '×' on its face). The tab strip shows every open errand; switching is one click. Tabs are the household's several-errands answer: the kitchen's several pots, on one stove.",
          why: "Because the tab is the difference between browsing as chaos and browsing as errands. The beginner's single-tab browsing loses places ('where was the timetable? I navigated away'), or opens windows upon windows (each a separate program-window, cluttering the screen). The tab discipline gives the family parallel errands with none lost: the comparison shopping (two tabs, two shops, side by side), the form in one tab and its instructions in another, the reading kept open while the mail is checked. And the closing discipline (close the finished errand) keeps the strip honest — the ten-tab drift is the shoebox's cousin, at window scale.",
          how: "Run two errands in two tabs, deliberately: the school's notices in tab one (open, read, keep open); the library's timetable in tab two (the middle button or Ctrl+T for a new tab, the address typed, read, kept). Switch between them (one click on the strip); close the finished one (the '×'); and feel the several-pots shape. Then the discipline's test: at day's end, the strip shows only the UNFINISHED errands — the rest closed.",
          where: "Every browsing session; the comparison habit (two shops, two tabs); the form-and-instructions pair.",
          connects: "Module 3's census (several guests at once, the desk's cost) is the tab's cost-arithmetic parent (each tab is desk space — Chapter 1's census for the browser); and the closing discipline is Module 4 Ch3's tidy rhythm, at window scale.",
        },
        {
          term: "The two bars — the address bar and the search box, kept apart",
          what: "The window has two bars that beginners merge, and the chapter separates them forever. The ADDRESS BAR (at the top, where the page's address shows): places you know go here, typed exactly — the roof's address (library.town), the page's full address, the addresses the shelf remembers. The SEARCH BOX (on the search engines' pages, or the browser's built-in search): QUESTIONS go here — words handed to Chapter 5's index, which returns a list of leads. The rule, said once: a place is typed; a question is asked — and never the reverse (a place typed into the question box arrives at the index's list, one step from where the family meant to be; a question typed into the address bar either works as a search (the browsers' default) or fails politely).",
          why: "Because the two bars are the beginner's most-confused pair (Module 4's trio lesson named the confusion; this chapter gives the cure), and the confusion costs exactly one step every time: the family meaning to visit the library types 'the town library' into the wrong bar, lands on the index's list, clicks a result — and arrives, having asked the librarian for a place they already knew. The cost is small per incident and enormous per year: the habit of TYPING KNOWN PLACES is also the safety habit (the address bar goes straight to the roof the family chose — no index in between to mislead, no sponsored result to intercept). Chapter 5's searching is for questions; this chapter's address bar is for places.",
          how: "Feel the difference once, side by side: the library's address typed into the ADDRESS bar (Enter — the roof, directly); then the same words typed into a SEARCH page's box (Enter — the index's list, the library's roof somewhere in it, sponsored results above). The two arrivals compared aloud, and the rule written in the notebook: 'places in the address bar; questions in the search box.'",
          where: "Every navigation; the shelf's filling (Chapter 5's search feeds the shelf's roofs); Chapter 5's whole subject.",
          connects: "Chapter 5's searching is the question bar's full treatment; Chapter 4's addresses are what the address bar carries; and the trio lesson (the browser, the search engine, the internet) is this concept's vocabulary parent.",
        },
        {
          term: "The walk-buttons — back, forward, reload; the page drawn",
          what: "Three buttons make the walk reversible and repeatable. BACK: one page back — the browser remembers the family's steps in this tab (the breadcrumbs), and back is the reading's undo (any door that led somewhere strange is one click reversed). FORWARD: one page forward — after going back, re-advance (the crumbs go both ways). RELOAD: the journey again — the same address refetched, the page redrawn (the stale page refreshed, the broken image's parcel refetched — Chapter 2's pieces lesson). And the page area itself is the cargo: the drawn file, whose parts the family reads (Chapter 2's pieces).",
          why: "Because the walk-buttons are the web's safety rails: the beginner's fear of 'getting lost' (each click a commitment) dissolves when BACK is owned — the web is walkable, reversible, risk-free to READ (nothing is bought, sent, or changed by reading). The reload is the refresh reflex done right: a page that looks stale or drew half its pieces is refetched deliberately (not frantically — Chapter 2's calm). And FORWARD matters more than beginners expect: back one page too far, and forward restores the errand without re-navigating.",
          how: "Walk and reverse, deliberately: the library's home page → the events aisle → back → forward → back (the crumbs felt); reload the events page once (the journey again — Chapter 2's stages at speed). Then the safety rail, named: three doors into strange territory and three BACKs — the reading cost nothing. The buttons, once walked, are furniture.",
          where: "Every session; the reading's undo; the stale page's refresh.",
          connects: "Chapter 2's journey (the reload IS the journey again) and the pieces (the refetched parcel); Module 4 Ch5's layered safety (the undo for the freshest second — BACK is the web's); and Chapter 6's downloads (which do NOT undo with BACK — the file stays kept: the one act BACK cannot reverse, named).",
        },
      ],
      figure: {
        file: "lit1_m5_ch3_fig1_window.png",
        caption: "Figure 5.5 — The browser's window: the tabs (one task per tab), the address bar (the page's address, read before trusting), the drawn page (the cargo), the walk-buttons (back, forward, reload, the bookmark) — and the trio kept separate beneath.",
        reading: [
          "Reading the picture: one window, fully furnished. The tab strip on top (two errands open — the library's site and the school's, one task per tab, the '+' for the next). The address bar (the page's address — library.town's summer-reading page — read before trusting: Chapter 4's checklist). The page area (the drawn file: the title, the text, the links in orange — Chapter 2's doors). The walk-buttons beneath (back, forward, reload, the bookmark — the walk reversible, the roof keepable).",
          "Read the buttons as the safety rails: BACK is the reading's undo (any strange door, one click reversed); RELOAD is the journey again (Chapter 2's stages, refetched); the bookmark star is the shelf's quick-add (the roof kept — Lesson 3's shelf).",
          "Use the bottom line as the trio's restatement, kept from Chapter 1: the browser is a program on your machine — the site is a shop's computer — the internet is the roads. The window's furniture serves the first third only.",
        ],
      },
      exercise: {
        title: "Exercise — The furniture, owned",
        task: "Part one: name the family's browser as a program (which guest, kept how, updated when) and say which third of the trio it is. Part two: run two errands in two tabs — the school's notices and the library's timetable — switch between them, close the finished one, and say the discipline aloud. Part three: type the library's address into the ADDRESS bar (the roof, directly), then type the same words into a SEARCH page's box (the index's list) — and say which bar takes places and which takes questions, and why the difference matters.",
        hint: "The browser: a guest of the household, updated, restartable — the vehicle (not the sites, not the roads). The tabs: one task per tab; close the finished errand. The bars: places typed; questions asked — the address bar goes straight to the roof the family chose.",
        solution: [
          "The browser, named: it is a program — a guest of the household (Module 3's list), installed from official doors, updated with the other guests, restartable when tired (close the window, open it — the first diagnosis), and replaceable in minutes (not married to). Its trio-third: the VEHICLE — not the sites (other people's shops) and not the roads (the streets beneath); the family's own bus.",
          "The two errands: tab one — the school's notices (address typed, read, kept open); tab two — Ctrl+T (or the '+'), the library's timetable typed, read, kept. The switch: one click on the strip (errand to errand, nothing lost). The close: the school's errand finished — its '×' pressed, the strip honest (only unfinished errands remain). The discipline, said aloud: one task per tab, opened when it starts, closed when it ends.",
          "The two bars, felt side by side: the library's address in the ADDRESS bar — Enter — the roof, directly (library.town, no intermediary: the place the family chose, straight away). The same words in a SEARCH page's box — Enter — the index's list (sponsored results on top, the library's roof somewhere among the leads: one step from where the family meant to be). The rule, written: places in the address bar (typed exactly — straight to the chosen roof); questions in the search box (Chapter 5's index answers them). The safety note, named: typing known places skips the index entirely — no sponsored interception, no lookalike result; the address bar is the honest door.",
        ],
      },
    },
  ],

};
