// Course 1 (lit1) — Module 5 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the service, the page, and the distinction, tested from sorting to diagnosing to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what the World Wide Web is in one sentence, and what the internet is, using the town's words.", hint: "The web: the pages-and-links service the window reads — the biggest shop in town. The internet: the roads — millions of computers, connected, carrying everything." },
      { q: "B2. What is a web page, exactly? Name its type and say who keeps it.", hint: "A file — named, typed .html (the page rule), kept on a shop's computer (a server), fetched by the browser and drawn on the screen." },
      { q: "B3. What does a link do, and why is the web called a web?", hint: "A link is a door carrying another page's address: the click fetches that address. The web: documents linked to documents, world-wide." },
    ],
    intermediate: [
      { q: "I1. Sort these onto the roads with the web test: the school's notices page, a voice call, the mail's letters, the vault's backup, a recipe page, a video call's 'join in your browser' door.", hint: "The notices and the recipe: the web. The call and the mail and the vault: not the web. The 'join in your browser' door: the DOOR is the web's; the call is not — the web test sorts the service, not the program." },
      { q: "I2. A page draws its words, then three photographs land one by one, then one frame stays grey. Name each moment's cause (the journey's stages and the pieces), and say what the reload does.", hint: "The words: the page-file's parcel, drawn at once (stage four). The photographs: separate parcels, fetched after. The grey frame: one parcel failed or stale — the reload refetches that one; the text survived because the pieces are independent." },
      { q: "I3. 'The internet is broken!' — but the video call is working perfectly. Diagnose with the distinction, and name the real suspect's neighbourhood.", hint: "The roads are fine (the call rides them). The web's shop or page is the suspect: the library's server, the page's shelf, or the family's browser — Chapter 1's suspects, asked one SERVICE at a time." },
    ],
    challenging: [
      { q: "C1. The family member says: 'the mail program runs in my browser, so the mail IS the web.' Answer with the web test, the door-versus-service distinction, and the diagnosis it protects.", hint: "The WINDOW is the web's (a page the browser draws); the SERVICE is the mail's (letters between houses — not pages-with-links-for-navigation). The distinction protects the diagnosis: the mail can fail while the web works, and vice versa." },
      { q: "C2. Design the family's 'precise complaint' card — five sentences the household may use instead of 'the internet is broken', each naming the suspect's neighbourhood — and say which of Chapter 1's four suspects each sentence points at.", hint: "'The library's page won't load' (the shop); 'the mail isn't sending' (the mail's service); 'the call keeps dropping' (the roads or either driveway); 'the vault won't sync' (the vault's service or the roads); 'nothing loads at all' (the driveway or the roads — the machine checked first)." },
      { q: "C3. Essay: the web as the roads' most-visited passenger — tell the service (pages-and-links), the page (a file, per Module 4's definition), the doors (the links and their honest danger), and the distinction's two payoffs (the diagnosis and the safety). End with the family's sentence.", hint: "The web is a service; a page is a file; a link is an address wearing words. The diagnosis: which passenger? The safety: the judgement attaches to shops, not roads. The sentence: the internet is the roads; the web is what the window reads." },
    ],
  },

  revision: [
    "The World Wide Web is the internet's pages-and-links service — the documents the window reads — and the internet is the roads: the two words stay separate because the diagnosis and the safety both depend on it.",
    "A web page is a file: named, typed .html (the page rule), kept on a shop's computer (a server), fetched by the browser and drawn — Module 4's parcel, travelling the roads.",
    "The page rule (HTML) is the agreed format every page is written in — one reading-skill reads every page on Earth; the shop's promise, in machine clothes.",
    "A link is a door carrying another page's address: the click hands the browser the ADDRESS (the writing on the door promises nothing — the address is the truth).",
    "The web is called a web because of the doors: documents linked to documents, world-wide — the news-stand's pointing-clips, millions of them.",
    "The page journey's four stages: the address (given or clicked), the request (the browser's short formal letter), the travel (the file as packets, reassembled), the drawing (the browser reads the page rule and draws).",
    "The pieces arrive separately: the text is IN the page-file (drawn first); each image is its own parcel (fetched after) — pages draw in pieces, and one failed piece is a gap, not a blank page.",
    "The 404 is the shop's honest answer: 'no page at this address' — mistyped, moved, or a stale door; the roads worked, the shop answered, the address is the suspect.",
    "The web test sorts every family act: 'does it come in pages with links, read in a browser?' — the mail, the calls, and the vault ride the roads without being the web; the mail-in-a-browser window is the web's door to the mail's service.",
    "A website is a collection of pages under one roof and one address — the home page is the front door, the menu leads to the aisles, and the roof's name in the address is the first honest trust-signal (Chapter 4's first check).",
    "The web carries files worth keeping: the download is the bridge (the page's link offering a file; the parcel arriving in the Downloads drawer) — and Module 4's receiving discipline rides along whole.",
    "The family's sentence: the internet is the roads; the web is what the window reads — and 'the internet is down' is retired for 'which roads, which shop, which passenger?'",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's debugging starts with the web-versus-roads split — 'the API is down' (the service) versus 'the network is down' (the roads) versus 'the DNS is down' (the address book) — and the page-as-file model is the deployment's whole vocabulary (the client's dashboard is pages; the data moves as files). The family's distinction is the professional's first triage question, learned at beginner scale.",
    "Programming: the web page is the programmer's first deliverable — a file written in the page rule (HTML), fetched by the browser, drawing in pieces — and the pieces' independence (the text first, the images after) is the programmer's first performance lesson: every parcel is the ladder's weight at road speed. The link-as-address is the web's whole architecture: one skill, infinite doors.",
    "Data work: the analyst's reports travel as web pages and their files — the dashboard (pages, links) and the exports (downloads: CSV, PDF — Chapter 6's bridge). The 'page is a file' fact is why exports work at all: the web's shelf holds files the family can keep, and the receiving discipline is the analyst's data-intake hygiene.",
    "AI: AI tools live in the browser as pages with doors — the chat page, the settings aisle — and every AI download is the bridge (a file from a page, met with the name read). The distinction also guards the AI family's expectations: the tool's PAGE is the web's; the SERVICE it performs is the tool's own — the same sorting the mail-in-a-browser taught, applied to the newest passenger.",
    "Your next step in this course: the web is named and the page is met — Chapter 3 gives the window and the websites their full portrait: the browser's furniture (tabs, the bars, the shelf), the sites walked door to door, and the family's shelf built (the roofs kept for one-click returns). Then Chapter 4 teaches the addresses — the doors' grammar, read part by part, judged by the checklist.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The web: the biggest shop in town — the pages-and-links service, the documents the window reads. Full sentence: the World Wide Web is the internet's service of web pages, kept on shop-computers world-wide and linked to each other by addresses.",
        "The internet: the roads — millions of separate computers, connected by cables and radios, agreeing on one letter-language, carrying everything. The town's words keep the sentence honest: the streets are the internet; the biggest shop's papers are the web — and the two words name two different things, which is why the family keeps them separate.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "A web page is a file — a named piece of information saved on a keeper (Module 4 Ch1's definition, met again): its name ends in .html (the page rule — the agreed format every page is written in), and its keeper is a shop's computer (a server — Chapter 1's shop, named properly).",
        "The browser fetches the file when asked and draws it on the screen: the same page-file is drawn by every browser on Earth, because the page rule is agreed — one reading-skill reads every page. The quiet revelation: the web's magic is ordinary files, linked.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "A link is a door built into a page — a word, a button, or a picture that carries the ADDRESS of another page: clicking it hands the browser that address, and the page journey runs again for the new page.",
        "The web is called a web because of the doors: every page can open others, and those open others — documents linked to documents, world-wide, the news-stand's pointing-clips in millions of papers. The name is the architecture, drawn.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The school's notices page — the web: pages with links, read in a browser (the web test passes). The recipe page — the web, likewise.",
        "The voice call — not the web: voices travelling as packets, no pages anywhere. The mail's letters — not the web: the mail is its own service (letters between houses), even though a mail PROGRAM can run inside a browser window. The vault's backup — not the web: Chapter 8's copies, riding quietly.",
        "The video call's 'join in your browser' door — the subtlest sort: the DOOR is the web's (a page with a link), but the service it opens is the call's. The web test sorts the SERVICE, not the program or the door — the mail-in-a-browser lesson, repeated for calls.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The words appearing first: stage four (the drawing) — the page-file's parcel landed, and its text (which lives IN the page-file) was drawn at once. The reading is ready before the heavy cargo.",
        "The three photographs landing one by one: the pieces — each image is a SEPARATE file with its own address, fetched after the page-file lands, each taking its place as it arrives. Their staggered arrival is the roads' honest timing, priced by the ladder (Module 4 Ch1: images are the heavy cargo).",
        "The grey frame: one image-parcel failed on the roads or its address went stale — the pieces' independence means the page's text survived (a gap, not a blank page). The reload refetches that one parcel: the whole journey runs again, and the frame usually completes (if the shop's shelf truly lacks the file, the gap is the page's own honest limit — noted, not feared).",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The diagnosis, with the distinction: the video call works, so the ROADS are fine (the call rides them — voices as packets, delivered). 'The internet is broken' is therefore retired as a sentence: the broken thing is the WEB — the library's shop (its server busy or down), the specific page (moved or mistyped), or the family's browser (the window itself).",
        "The real suspect's neighbourhood, named: start with the shop — can OTHER pages load (the school's notices)? If yes: the library's shop or that page is the suspect (wait, or check the address for typos). If no page loads but the call rides: the family's browser is the suspect (restart the window — the guest, Module 3's craft). If NOTHING works — the call included — then the roads or the driveway (Chapter 1's four suspects, in order).",
        "The lesson the diagnosis teaches: the merged mist costs repair time; the distinction produces a precise sentence ('the library's page won't load, but everything else works') — which is the sentence a helper can act on, and the family can be proud of.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The web test, applied: the mail program running in a browser window is a PAGE (pages with links, drawn by the browser — the web test's surface passes), but the SERVICE it performs is the mail's: letters between houses, addressed to people, not pages linked for navigation. The window is the web's; the service is the mail's.",
        "The door-versus-service distinction: the web's pages can be DOORS to other services — the mail's window, the call's 'join in your browser' page, the vault's dashboard. The family's sorting question is never 'is it in a browser?' but 'what travels?' — letters (the mail), voices (calls), copies (the vault), pages-with-links (the web). The browser is the family's universal reader; it is not the definition of the cargo.",
        "The diagnosis it protects: the mail can fail while the web works perfectly (the mail's service is the suspect — the mail's shop, the account, the letter's address), and the web can fail while the mail rides. The family that knows the window from the service asks 'which passenger?' first — and the merged-mist household ('the internet is broken') waits for repairs it does not need, at exactly the moment it needs precision.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "'The library's page won't load' — the suspect: the web's SHOP (the library's server busy or down) or that specific page (moved or mistyped); Chapter 1's suspect: the shop. First checks: another page (does the school's load?), the address re-read for typos.",
        "'The mail isn't sending' — the suspect: the mail's service (the mail's shop, the account, or the letter's address); the roads are probably fine if browsing works. Chapter 1's suspect: the shop (a different shop than the web's).",
        "'The call keeps dropping' — the suspect: the roads' quality (the family's driveway — the wifi — or the stretch between), or either end's machine. Chapter 1's suspects: the driveway or the roads. First checks: the driveway (closer to the router), then the call again.",
        "'The vault won't sync' — the suspect: the vault's service (its shop) or the account; the roads are proven by anything else that works. Chapter 1's suspect: the shop (Chapter 8's vault).",
        "'Nothing loads at all' — the suspect: the driveway or the roads (the family's machine checked FIRST — Module 3's diagnosis order: is the browser alive? is the wifi on?). Chapter 1's suspects: the machine, then the driveway, then the roads. The card's design lesson: each sentence names the passenger, so each repair starts in the right neighbourhood — the mist retired, five precise sentences in its place.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The service: the World Wide Web is the internet's pages-and-links service — the family's most-visited passenger on Chapter 1's roads. The roads carry four passengers (the web, the mail, the calls, the vault), and the web is the one the window reads: the shops, the library, the school's notices — documents kept on shop-computers world-wide, each opening others by address.",
        "The page: a file — Module 4 Ch1's definition exactly (a named piece of information saved on a keeper), wearing the page rule (.html) as its type and a shop's shelf as its keeper. The browser fetches it and draws it; the pieces arrive separately (the text parcel first, each image its own), which is why pages draw in pieces and why the ladder prices every wait. The file nature is the quiet revelation: the web's magic is ordinary files, linked.",
        "The doors: links carry addresses, and the click hands the browser the address — the writing on the door promises nothing, the address is the truth, and the reading decides. The honest danger is named here and grown later: a door's words can promise a parcel while its address opens a stranger's shop — the costume trap's web-door cousin, met first by the pointer's preview and later by Chapter 4's checklist.",
        "The distinction's two payoffs: the DIAGNOSIS — 'which roads, which shop, which passenger?' replaces 'the internet is broken' (the mail rides while the web's shop is closed, and the family names it in one sentence); and the SAFETY — the judgement attaches to the web's SHOPS (each judged by Chapter 4's checklist), never to 'the internet' as a whole: the roads are owned by nobody and judge nobody, and the family's trust is spent shop by shop, address by address.",
        "The sentence: the internet is the roads; the web is what the window reads. Eight words that turn the town's mist into a map — the module's second chapter, and the ground every later chapter stands on.",
      ],
    },
  ],

};
