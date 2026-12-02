// Course 1 (lit1) — Module 4 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the window's furniture, tested from naming to diagnosing to designing the family's habits. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Separate the trio, once and for all: what is the browser, what is the search engine, what is the internet — and where does each one live?", hint: "A program on your machine (writes letters, shows pages); a finding service in somebody else's shop (words in, addresses out); the roads themselves (everywhere and nowhere). Three places, three jobs." },
      { q: "B2. What is each piece of furniture for — tab, history, bookmark, back/forward, reload? One job each, one sentence.", hint: "Several pages in one window; the automatic diary of where you have been; your own shortlist in folders; walking your own steps; one polite re-ask." },
      { q: "B3. What does 'sponsored' mean on a results page, and what does it NOT mean? Two sentences.", hint: "The slot was bought — rent. It does not mean the shop is best, or honest, or the answer to your question; it means the marketing budget reached the top." },
    ],
    intermediate: [
      { q: "I1. Write the two-bars rule in your own words — what each bar takes, when you use each, what the merged line guesses — and give one real example of each from your own week.", hint: "Places you know, typed exactly (the library's catalogue); questions, words in (lentil soup pressure cooker time). The merged line leans toward the search engine — glance before enter." },
      { q: "I2. Walk one results page in the fixed order and write what happens at each step: labels, addresses, titles, the candidate in a new tab, the first judgment, the walk or the close.", hint: "Shelve the sponsored for a first look; read addresses before titles (whose shop is each?); open the candidate in a new tab (the list stays); judge (does it answer? who wrote it?); walk one deeper or close." },
      { q: "I3. The family member keeps twenty tabs open 'in case' and re-searches the same five sites weekly. Diagnose both habits with the chapter's vocabulary, and give the two fixes with the furniture each uses.", hint: "The swarm: Chapter 1's crowded desk at window scale — desk space and findability; the fix is the tab rule plus the diary (nothing found is ever lost). The re-searching: the shelf's absence — every trip through the rented slots, weekly; the fix is folders and the bookmarks bar." },
    ],
    challenging: [
      { q: "C1. Explain why the trio's confusion causes real harm, not just loose talk — use one diagnosis example and one trust example, and end with the sentence a careful family says instead of 'the internet sent me here'.", hint: "Diagnosis: the merged name checks no part (the crowded window gets a restart, the busy shop gets blamed on the roads). Trust: 'the internet found it' dissolves the question of who suggested the shop — and suggestions can be rented. The careful sentence: 'I typed this and arrived here.'" },
      { q: "C2. Design the family's browser habits as a short policy — five rules at most, each justified in the chapter's vocabulary — covering: the two bars; the results page's reading order; tabs; bookmarks; the comparison habit.", hint: "One rule per habit, each with its reason: known shops by address (the rents and the lookalikes); labels first (rent is not endorsement); one task per tab (desk and drawer); the shelf with folders (repeater shops never ride the results page); two sources before believing (the muscle Chapter 3 formalizes)." },
      { q: "C3. Essay: the window on the town — tell Chapter 1's roads and this chapter's window as one story, placing the furniture in the journey (which piece serves which station?), and end by pointing at Chapter 3: what the address will add that the window cannot.", hint: "The window serves stations one and five (the ask, the assembly); tabs hold several journeys; bookmarks shortlist the destinations; the diary remembers them; the search engine suggests destinations when you don't know them. The address is the one thing the window shows but does not teach you to read — that is next chapter's job." },
    ],
  },

  revision: [
    "A browser is a program — the family's correspondent: it writes request letters (station one) and shows the pages that come back (station five). It is a guest like any other: installed through the ceremony, updated through its channel, removable like any program.",
    "The trio, separated three times: the browser is the window (on your machine), the search engine is a finding service (somebody else's shop), the internet is the roads (everywhere and nowhere). Separated in diagnosis (window, shop, or roads?), in typing (which bar?), and in trust (who found this shop — me, or a suggestion?).",
    "The furniture, one job each: tabs hold several pages in one window (one task per tab); history is the automatic diary (the lost page is findable); bookmarks are your own shortlist in folders (repeater shops never ride the results page); back/forward walk your steps; reload asks once, politely.",
    "The two bars answer different questions: the address bar takes places you know, typed exactly; the search box takes questions, words in. The merged line guesses — name the bar before typing, glance at the guess before enter. Known shop: typed address or bookmark. Unknown territory: search.",
    "A results page is a menu, not a verdict: read it in order — labels first (shelve the sponsored for a first look), addresses next (whose shop is each?), then titles. 'Sponsored' means rent: a fact about the marketing budget, not honesty or fit.",
    "Search is a conversation with a literal clerk: three to six plain nouns, the one distinguishing word included, and when the page disappoints, swap the weakest word and go again. A search is rarely failed — only under-worded.",
    "Open results in a new tab, always, when leaving a list: the results page stays, the candidate opens beside it, and the walk (try one, keep or close, try the next) replaces the guess-and-lose.",
    "The shelf: folders first (FDE for the course, Kitchen, Town, Family), the honest five to ten pages bookmarked with plain names, the most-used folder riding the bar. A page earns its bookmark by being revisited, not by being interesting once.",
    "The diary is the safety net: history, searched by one remembered word, returns the lost page in under a minute — and a successful rescue converts into a bookmark. Fear of the diary is the only real history failure.",
    "The tab swarm is Chapter 1's crowded desk at window scale: every open tab costs desk space (the census shows it) and drawer space (attention). The day's end leaves the alive tasks and nothing else.",
    "The comparison habit begins here: two sources, two tabs, three questions (who wrote each? how old? do the facts agree?) — three sentences on which source won. Chapter 3 formalizes this into the full trust checklist.",
    "The chapter's standing artifact is the FDE folder on the bookmarks bar — the course's own shelf in the family's window, carrying the lessons from here to the module's end.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the client meets every deployment through a window — and the FDE's own working day is tabs and bookmarks too: one tab per environment, the client's pages shelved and named, results read honestly before anything is believed. The trio's discipline ('which part is misbehaving?') is the FDE's triage question at every 'the system is slow' call — window (the client's machine), shop (the service), roads (the connection) — asked before any fix is attempted.",
    "Programming: the browser is itself a program — a guest that speaks the agreed languages, writes requests, and renders answers — and the applications you may one day build will live inside that window. Its furniture (tabs, history, bookmarks) is the programmer's canvas: the craft of this chapter, seen from the other side, is the craft of building pages that behave well in a family's drawer.",
    "Data work: the analyst's dashboards and reports live in tabs, and the discipline transfers one-to-one — one task per tab, the working set bookmarked by name, the sources read labels-first (whose data is this? who paid for the page?), and every surprising number checked against a second source in a second tab before it enters a report.",
    "AI: the AI tools of this season live in the same window — chat pages reached by address or search — and every habit of this chapter applies: the official page bookmarked (never re-searched through the rents), answers treated as one source (the comparison habit asks the second tab), and the sponsored slots around AI tools read exactly as honestly as any other rent.",
    "Your next step in this course: the window is mastered, and the town is navigable — but one thing remains unread: the address itself, shown in the bar every minute and understood by almost nobody. Chapter 3 reads it part by part (the envelope type, the shop's name, the aisle inside), names the lookalike tells, teaches the padlock's honest meaning, and builds the trust checklist that the comparison habit has already begun. The window found the shops; next chapter teaches you to read where you are standing.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The browser is a program on your machine — it writes request letters (asking shops for pages) and shows you the pages that come back: the window on the town.",
        "The search engine is a finding service that lives in somebody else's shop — you type words, it suggests addresses it thinks you mean; the town's help desk, reached through your browser.",
        "The internet is the roads themselves — the cables, radios, and computers, owned by nobody in particular, everywhere and nowhere: the city the window looks onto. Three places (your machine / a stranger's shop / the whole town), three jobs (show and ask / suggest / carry).",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Tab — one page held open inside the window; several pages, one window, one task per tab. History — the browser's automatic diary of where you have been; it answers 'where was that page?' and rescues the lost one.",
        "Bookmark — a page you chose to keep, named and filed in a folder: your shortlist of keepers, one click from the bar. Back/forward — walking your own steps within a tab, one page at a time. Reload — one polite re-ask of the current page: Chapter 1's refresh rule in furniture form.",
        "The pattern behind all five: every piece has exactly one job, and the jobs are visible — which is why the browser, demoted from magic to furniture, is the most learnable program in the household.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "'Sponsored' means the slot was bought: a shop paid to stand at the top (or the edge) of the results page — rent, in small letters.",
        "It does NOT mean the shop is the best answer, the most honest, or the fit for your question — it is a fact about the marketing budget, nothing else. The habit that follows: read the labels first, shelve the sponsored for a first look, and let the honest results below — one or two rows down, where the actually-best answer usually lives — get their chance.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The two-bars rule: the address bar takes places I already know — full addresses, typed exactly, going straight to the shop; the search box takes questions — words describing a want, sent to a search engine that suggests addresses. The merged line guesses which I meant and leans toward the search engine unless the line is unmistakably an address — so: name the bar before typing, glance at the guess before enter.",
        "Real examples from the week: address bar — the library's catalogue page, typed exactly from the family's receipt (one trip, no rents); search box — 'pressure cooker lentil soup time' (a question, nouns plus the distinguishing word, walked in the fixed order).",
        "The point of the glance: when I meant an address and the line is unsure, the guess sends my errand through the results page — where the top slots are rented. Naming the bar and glancing keeps the errand deliberate: 'I typed this and arrived here.'",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Labels: the top rows scanned for 'sponsored' or 'ad' — counted and shelved for a first look (not banned; not first). Addresses: each result's address line read before its title — whose shop is this? (the maker's own site, the big retailer, the forum, the reseller — named in seconds). Titles and snippets: only now, and only for the shops whose addresses fit the question.",
        "The candidate: one result opened in a new tab — the results page stays (the walk, not the guess). The first judgment: does the page answer my question? who wrote it (a name, an about page, or nothing)? — informal now; Chapter 3 gives this its full checklist.",
        "The walk or the close: if the candidate answers, the task closes (results tab closed; the keeper bookmarked if it earns it); if it disappoints, the next candidate opens in another tab — the list is walked, not gambled. One search, two or three tabs, one verdict: the shape every later search follows.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The twenty-tab swarm, diagnosed: it is Chapter 1's crowded desk at window scale — every open tab is a page kept on the desk (memory, which the census shows) and a page kept in the drawer (attention: a drawer of thirty pages is a drawer of none). The fear driving it — 'I'll lose it' — is already answered by the furniture: history, the automatic diary, returns any page by one remembered word.",
        "Fix one: the tab rule — one task per tab, candidates in new tabs (the list stays), tabs closed when the task closes, the day's end leaving alive tasks only. Fix two: the diary trusted — history, searched by a noun from the page, rescues the lost page in under a minute, and a rescue converts into a bookmark when the page earns it.",
        "The weekly re-searching, diagnosed: the shelf's absence — the family's five true shops ride the results page every visit, meeting the rented slots and the lookalike advertisements weekly, forever. The fix: the shelf — folders first (FDE, Kitchen, Town, Family), the honest five to ten bookmarked with plain names, the most-used folder on the bar. Repeaters never ride the results page again: one click, exact address, immune to rents.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The diagnosis example: the page stalls and the family says 'the internet is slow' — a sentence that names all three parts at once, so no part gets checked. The window gets a restart (it was innocent), the busy shop gets blamed on the connection (it was the guilty one), and the four-places test never runs because its first requirement is names. The merged trio makes every incident anonymous, and anonymous incidents teach nothing.",
        "The trust example: a shop appears and the family says 'the internet found it' — a sentence that dissolves the only question that matters: who suggested this shop? The honest answer is usually 'a search engine suggested it, in a slot somebody may have rented' — and suggestions can be bought, lookalikes can advertise (Chapter 3), and nothing about 'the internet sent me' is evidence of anything. The trio's confusion launders a suggestion into a fact.",
        "The careful family's sentence, instead: 'I typed this and arrived here' — the address named, the door chosen deliberately, the arrival owned. That sentence is available only when the trio stays separated: the window (where I typed), the roads (what carried me), the shop (what answered). The separation is not vocabulary for its own sake; it is the difference between navigating a town and being carried through it.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the two bars: known shops by typed address or bookmark; unknown territory by search; name the bar before typing and glance at the guess. (Reason: the address is exact and immune to rents; the search is a suggestion engine whose top slots are for sale.)",
        "Rule two — the results page, read in order: labels first (shelve the sponsored for a first look), addresses next (whose shop is each?), then titles; candidates opened in new tabs. (Reason: rent is not endorsement, and the address says whose shop it is faster than any title.)",
        "Rule three — tabs: one task per tab, candidates beside lists, closed when the task closes; the day's end leaves alive tasks only. (Reason: every tab costs desk space and drawer space, and the diary makes losing impossible.)",
        "Rule four — the shelf: repeater shops bookmarked, named plainly, filed in folders, the most-used folder riding the bar. (Reason: every re-search is a fresh trip through the rents and the lookalikes; the bookmark is the exact address, kept stable.)",
        "Rule five — two sources before believing anything that matters: two tabs, three questions (who wrote each? how old? do the facts agree?). (Reason: the first page found is the first page believed unless the habit interrupts — and the habit is Chapter 3's muscle, growing.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story, whole: Chapter 1 drew the town — many computers, one shared language, roads kept by many keepers, shops answering requests, and one page's journey (the ask, the travel, the answer in numbered pieces, the assembly). This chapter furnished the window through which the family makes every journey: the browser, a program and a guest, whose furniture serves the journey piece by piece — the address bar and search box serve station one (what gets asked, and of whom); the tabs hold several journeys at once (one task per tab, candidates beside lists); the assembly arrives in the active tab; back/forward walk the family's own steps; reload asks once, politely; bookmarks shortlist the destinations worth returning to; and history remembers every journey, so nothing found is ever lost.",
        "The trio inside the story: the search engine is not furniture but a shop — the help desk reached through the window, suggesting destinations when the family does not know them; its suggestions are read honestly (labels first, addresses next) because suggestions can be rented. The internet remains the roads beneath it all — named correctly in every diagnosis (window, shop, or roads?), so the family's troubles get checked in the right place first.",
        "What the window cannot do — and Chapter 3's promise: the window shows the address in its bar every minute, but it does not teach the reading — and the address is the one thing on the screen that says where you actually are: the envelope type (the padlock's honest meaning — a private line, not an honest shop), the shop's name (the domain, where the lookalikes live: the digit standing in for a letter, the extra hyphen), and the aisle inside. Chapter 3 teaches that reading part by part, adds the tells for the fakes, and formalizes the comparison habit this chapter began into the full trust checklist — because in a town with no gatekeeper, the family that can read the address is the family that can trust deliberately. The window found the shops; the reading decides which ones deserve the family.",
      ],
    },
  ],

};
