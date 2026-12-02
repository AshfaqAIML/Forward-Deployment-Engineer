// Course 1 (lit1) — Module 4 Chapter 2 content, part A.
// Chapter: "Browsers, Websites, and Search Engines" (Module 4 — Going
// Online). Chapter 2 of 5 — the window on the town.
// Arithmetic in scripts/lit1_m4_math_check.py (trio=3; furniture=5).
// Source of truth: school_a_lit1_syllabus.js — Module 2 "Going online",
// Lesson 11 (first half) "Browsers and websites: finding and judging",
// plus the browser/search-engine/internet separation taught three times.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 4,
    module: "Module 4 — Going Online",
    chapter: "Browsers, Websites, and Search Engines",
    coverTitle: "Browsers, Websites, and Search Engines",
    coverMeta: [
      "Module 4 — Going Online · Chapter 2 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's roads — the town, the journey, the services",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 4, Chapter 2: Browsers, websites, and search engines · FDE Academy",
    intro: {
      para: "Chapter 1 drew the roads and walked one page's journey. But the journey has a window, and the window has furniture, and the furniture is where the family's online life actually happens — the tabs crowded along the top, the bar where addresses go (except when questions go there instead, which is most of the time, and that sloppiness is this chapter's central warning). This chapter gives the browser its full portrait: what the program is, what its parts are for, and how to use each part deliberately — the course's standing theme, stated by Module 3 and now applied to the family's most-used guest.",
      para: "The chapter also performs the single most valuable separation in beginner computing: the trio that gets merged into one blur — the browser, the search engine, and the internet itself. Beginners say 'the internet is slow' when a page stalls, 'the internet found it' when a search engine suggested a shop, and 'closed the internet' when they closed a window. The syllabus's own instruction is that the lesson must separate them three times, with the window-shop-city picture; this chapter does exactly that, and then keeps the separation working as a diagnosis tool (which part is misbehaving?) and a trust tool (who found this shop for you — you, or a suggestion?).",
      para2: "The browser, it turns out, is not special — and that is the most calming fact in it. It is a guest like the photo editor of Module 3: a program with one job (writing request letters and showing pages), installed through the same ceremonies, updated through the same channels (Module 3 Chapter 5's channel walk named it first among the guests that matter). Several well-known ones exist and matter equally; every household arrives with one already seated, and the family may seat another — the job is the job. Knowing the browser is 'just another program' converts it from magic into furniture, and furniture can be learned.",
      para3: "Three lessons carry the chapter. Lesson 1 draws the window: the browser as a program, the trio separated (three times, as promised), and the browser's own furniture — tabs, history, bookmarks — each named and given its one job. Lesson 2 teaches finding: the address bar against the search box (the most confused pair on the screen), how search results are ordered and what 'sponsored' honestly means, and the craft of better search words. Lesson 3 makes the browser yours: bookmarks kept in folders, tabs used deliberately, history as the safety net — and the comparison habit begins here, because the skill of judging what a page tells you is Chapter 3's whole subject and its groundwork is laid today.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The furniture's names — tab, address bar, search box, bookmark, history — are the daily vocabulary of going online; the trio's names — browser, search engine, internet — are the vocabulary of every diagnosis and every trust decision this module will make.",
    workedIntro: "The worked examples run the furniture until it is boring: one website reached three ways (by address, by search, by bookmark — and what each way is for); a results page read honestly, sponsored labels first; and yesterday's lost page recovered from history and promoted to a bookmark.",
  },

  objectives: [
    "Say what a browser is in one sentence — a program that writes request letters and shows pages — and place it correctly among the household's guests (installed, updated, removed like any other).",
    "Keep the trio separated, three times over: the browser is the window, the search engine is a finding service, the internet is the roads — and use the separation to diagnose ('window, shop, or roads?') and to trust ('who found this shop — me, or a suggestion?').",
    "Name the browser's furniture and each part's one job: tabs (several pages, one window), history (the log of where you have been), bookmarks (your own shortlist, kept in folders), back/forward (walking your own steps), reload (one polite re-ask).",
    "Tell the address bar from the search box — the most confused pair on the screen — and choose deliberately: known shops by typed address, unknown territory by search.",
    "Read a results page honestly: notice the 'sponsored' labels before anything else, skip them for a first look, and reach the honest results below.",
    "Search better with plain-word craft: say what you want, add the one distinguishing word, and retry with different words — a conversation with a literal clerk, not a wish.",
    "Begin the comparison habit: open the same story on two sites in two tabs and start asking who wrote each — the groundwork of Chapter 3's trust checklist.",
  ],

  familiar: {
    paras: [
      "Every town has a window, and every visitor learns it fast: the window of the bus shelter, where the timetable is posted. The timetable is not the roads. The glass is not the roads. The window is one townspiece that shows you one thing clearly — and everything it shows is about the town, reached by the town's roads. Confuse the glass with the roads and every town conversation goes wrong: 'the window is slow' (no — the bus was late), 'the window found me this shop' (no — the timetable lists it; you chose to go).",
      "Now the town's help desk, because the window has a helper everyone uses. In the bus shelter's corner stands an information clerk: you describe where you want to go — 'somewhere that fixes bicycles' — and the clerk suggests three addresses, in some order. The order, you learn later, is partly honesty and partly rent: some suggestions stand at the top because someone paid for the top spot, and the clerk marks those cards 'sponsored' in small letters, hoping you will not look. The clerk is genuinely useful — but the clerk is not the town, does not vouch for any shop, and the habit of the good visitor is to read who suggested what before walking anywhere.",
      "One likeness finishes the picture: the family that uses the window deliberately keeps it tidy — one errand per trip, a shortlist of the shops it trusts written in a notebook by the door (the bookmarks), and the trips it has taken written in a diary at the back (the history), which saves the day the family wants to return to somewhere it half-remembers. The family that uses the window accidentally opens every shop at once, loses the good ones, and re-asks the clerk the same question every week. Same window, same town — the difference is furniture, used on purpose.",
    ],
    transition: "We begin with the window itself: what the browser is, and the trio it must never be merged into.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The window on the town",
      paras: [
        "The browser is the family's most-used guest and the least-known one — opened daily, understood rarely. This lesson fixes that: the program named and placed (a guest, like every other, from Module 3's whole frame), the trio separated the promised three times, and the furniture inventoried — each part given its one job, so that by the lesson's end nothing on the screen is anonymous.",
      ],
      concepts: [
        {
          term: "The browser is a program — a guest with one job",
          what: "A browser is a program that does two things: it writes request letters (Chapter 1's station one — the ask, addressed after the address book's translation), and it shows you the pages that come back (station five — the assembly). That is the whole job description. It is not the internet, it is not the roads, it is not the shops; it is the family's correspondent — the guest who knows how to talk to shops and lay out their replies. Several well-known browsers exist and they matter equally; every household arrives with one already seated, and others can be seated as guests like any program.",
          why: "Beginners make the browser magical, and the magic costs them twice. It costs in diagnosis: 'the internet is broken' is what gets said when the window is merely crowded or a page's shop is busy — Chapter 1's four-places test needs the parts named, and the window is one part, not all of them. It costs in skill: a magical thing cannot be learned, but a program can — and this program is the most learnable one in the household, because its every part sits visibly on the screen with a name. Demoting the browser from magic to furniture is what makes this chapter possible.",
          how: "Place the browser in Module 3's frame, where it has been all along. It is a guest: seated through the install ceremony, fed updates through its official channel (Module 3 Chapter 5's channel walk named the browser first among the guests that matter most), removable like any other guest. It runs on the household: its pages assemble on the desk, its history and bookmarks live on the keeper. When it misbehaves, the census applies (is the window crowded? has the guest been left un-updated for a year?), and when the machine changes households, the browser moves with the same craft. Nothing about the browser needs a new model — only new furniture, named.",
          where: "Every connected minute: the weather page at breakfast, the recipe at noon, the evening's film listing — all windows onto the same town, all the same program.",
          connects: "Chapter 1's journey gives the browser its two stations (the ask, the assembly); Module 3's life-cycle gives it its maintenance; and Lesson 2 gives its most-used furniture the closer look it deserves.",
        },
        {
          term: "The trio, separated three times — window, shop, city",
          what: "The separation the syllabus demands, stated plainly: the browser is the window (a program on your machine that shows pages); the search engine is a shop (a service whose job is finding pages — you type words, it suggests addresses); the internet is the city (the roads themselves, carrying everything). Three different things at three different places: one lives on your machine, one lives in somebody else's shop, one lives everywhere and nowhere. They work together a hundred times a day, and they are never the same thing.",
          why: "Because the merge is not a slip of the tongue — it is a working error with working consequences. Say 'the internet is slow' and the diagnosis cannot even start (Chapter 1's four places need names); say 'the browser found it' and the trust question dissolves (the browser found nothing — a search engine suggested it, and suggestions can be bought); say 'closed the internet' and the family learns nothing about what actually happened (a window closed; the roads carry on). The trio's confusion is also where the module's later dangers live: lookalike domains arrive through search suggestions, and the beginner who thinks 'the internet found it' has no question to ask about who, exactly, did the finding.",
          how: "Separate it three times, as promised, each time as a working habit rather than a definition. First, in diagnosis: when a page misbehaves, say which part — my window (the machine's crowding, the tab's own trouble), the shop (the page's server busy, or the search engine slow), or the roads (the connection). Second, in typing: when you type, know which bar you are typing into — the address bar takes places you know; the search box takes questions (Lesson 2's whole subject). Third, in trust: when a shop appears, ask who reached it — you typed its address (deliberate), a search suggested it (a suggestion, to be judged), or a friend sent it (a referral, still to be judged). Three habits, one separation, kept for life.",
          where: "Every page, every search, every trust decision — the trio is the module's working vocabulary from here to Chapter 5.",
          connects: "Chapter 1 drew the city; this chapter furnishes the window; the search engine gets its honest portrait in Lesson 2; and Chapter 3's trust checklist is the third separation's payoff — 'who found this shop' is the checklist's first question in disguise.",
        },
        {
          term: "Tabs — several pages, one window",
          what: "A tab is one page held open inside the browser window — and a modern window holds many at once, lined along the top like folders in a filing drawer. Each tab is its own complete page, with its own journey (Chapter 1's five stations run per tab); the active tab is the one showing, and the others wait, alive but unseen. Tabs are how one window does the work that used to need ten: the recipe in one, the weather in another, the news in a third.",
          why: "The tab is the beginner's first lesson in doing several things at once without losing any of them — and in the cost of pretending that cost is zero. Every open tab is a page the machine is keeping on the desk (Module 1's memory lesson at window scale): dozens of tabs mean a crowded desk, a slower machine, and a drawer so full that nothing in it can be found again. The tab is also where a key habit lives — opening a result in a new tab keeps your place: the search results stay put in their tab while the candidate shop opens in its own, and losing your way back becomes impossible.",
          how: "Use tabs deliberately, three rules. One task per tab: the recipe tab holds the recipe, not the recipe and the weather and the news — mixed tabs are the digital version of the kitchen counter with everything on it. Open in a new tab, always, when leaving a list (a results page, a course page): right-click the link and choose 'open in new tab', or hold the key that does it — the list stays, the candidate opens beside it. And close tabs when the task closes: the drawer stays findable, the desk stays clear, and the family's census stays calm. Two dozen tabs is not productivity; it is Chapter 1's crowded desk, wearing a browser.",
          where: "Every browsing session; the comparison habit of Lesson 3 and Chapter 3 (two sources, two tabs, side by side) is built on this furniture.",
          connects: "Module 1's memory lesson scales down honestly (tabs cost desk space — the census shows it); Module 3's census habit extends to the window (a crowded drawer is a crowded desk); and Lesson 3's deliberate-use rules assume the tab is mastered.",
        },
        {
          term: "History and bookmarks — the past kept, the keepers shortlisted",
          what: "The browser keeps two records for you, and they are different in kind. History is the automatic log of where you have been — every page, with its date — the diary written whether or not you wanted one. Bookmarks are the opposite: the shortlist you write yourself, deliberately, of pages worth returning to — filed in folders you name. History answers 'where was that page I saw yesterday?'; bookmarks answer 'which pages do I trust and use weekly?'. One is a record, the other is a decision.",
          why: "Because the two record-keeping failures have opposite costs. The family without bookmarks re-searches the same five sites every week — and every re-search is a fresh trip through the results page, where a lookalike domain can appear on any visit (the danger is not once, it is every time); the bookmark goes straight to the true address, learned once, kept exactly. The family that fears history has misunderstood it: the diary is the safety net — yesterday's lost recipe, the page that half-loaded before the laptop's battery died, the shop whose name nobody remembers — all findable in seconds. The records cost nothing and are kept anyway; the only skill is choosing which pages earn a bookmark.",
          how: "Work both, once, deliberately. History: open it from the browser's menu, read yesterday's and last week's entries, and find one page you half-remembered — the record proves itself. Bookmarks: bookmark the pages the family actually returns to (the course's lesson page, the library's catalogue, the recipe box), and file them, not loose — a folder called FDE for the course's pages (the syllabus's own exercise), folders for the recipe box and the town library. Loose bookmarks are a junk drawer; foldered bookmarks are a shelf. Then put the FDE folder on the bookmarks bar, where the family sees it daily.",
          where: "Every return visit; every 'what was that site called?' rescue; and the family's trust habit, which bookmarks make stable (the trusted shops, kept by exact address).",
          connects: "The bookmark's exact address is Chapter 3's subject arriving early (the address is the trust anchor); Lesson 3's lost-page recovery runs on history; and the FDE folder is this chapter's standing artifact — the course's own shelf in the family's window.",
        },
      ],
      figure: {
        file: "lit1_m4_ch2_fig1_trio.png",
        caption: "Figure 4.3 — The window, the shop, and the city: the trio beginners merge, drawn apart — with the three-times rule written beneath it as the working habits it must become.",
        reading: [
          "Reading the picture: three boxes, three places. The browser (teal) lives on your machine — a program that writes request letters and shows pages. The search engine (orange) lives in somebody else's shop — a service: words in, suggested addresses out. The internet (grey) is the roads themselves — everywhere and nowhere, owned by nobody. The arrows are the daily cooperation: your words go to the help desk, the help desk reads the roads, and the page travels back through the roads to your window.",
          "Read the bottom panel as the chapter's working rule, not a slogan: the three-times rule turns the separation into habits — diagnose (window, shop, or roads? — Chapter 1's four-places test needs the names), type (which bar am I in?), trust (who found this shop — me, or a suggestion?). A separation that is never used is a definition; a separation used three ways is a discipline.",
          "Use the picture as the diagnosis card it is: any online trouble, named into one of the three boxes first — then the right test (the census for the window, another site for the shop, Chapter 1's four places for the roads). Every later chapter of this module assumes this card is in the family's hand.",
        ],
      },
      exercise: {
        title: "Exercise — The trio and the furniture, named",
        task: "Without the book: say what a browser is (one sentence, two jobs), then separate the trio — browser, search engine, internet — naming where each one lives. Then name the furniture: tabs, history, bookmarks, back/forward, reload — one job each. Finish with the three separations as habits: diagnosis, typing, trust.",
        hint: "The window writes letters and shows pages; the search engine is a service in someone else's shop; the internet is the roads, everywhere and nowhere. Furniture: several pages in one window; the automatic diary; your own shortlist in folders; walk your steps; one polite re-ask. The habits: which part is misbehaving? which bar am I typing? who found this shop?",
        solution: [
          "The browser: a program on your machine that writes request letters (asking shops for pages) and shows you the pages that come back — the family's correspondent, a guest like any other.",
          "The trio, separated: the browser is the window — it lives on your machine. The search engine is the finding service — it lives in somebody else's shop, and you reach it through your browser. The internet is the city — the roads themselves, owned by nobody, carrying everything. The window shows the town; the clerk helps you find shops; the roads carry you there. Three places, three jobs, three things.",
          "The furniture, one job each: tabs — several pages held open in one window, one task per tab; history — the automatic log of where you have been, the diary that answers 'where was that page?'; bookmarks — the shortlist you write yourself, in folders, of pages worth returning to; back/forward — walking your own steps within a tab; reload — one polite re-ask of the current page (Chapter 1's refresh rule, in furniture form).",
          "The three habits: diagnosis — window, shop, or roads (Chapter 1's four places, with the window named); typing — the address bar for known shops, the search box for questions; trust — you typed the address (deliberate), a search suggested it (a suggestion, to be judged), a friend sent it (a referral, still to be judged).",
        ],
      },
    },
  ],

};
