// Course 1 (lit1) — Module 5 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the chapter's model, tested from naming to diagnosing to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what the internet is in one honest sentence, then name the town's five parts and the real thing each stands for. Finish with the ownership answer: who owns the roads, who owns the shops, and what does the family pay for?", hint: "Many separate computers, connected, one shared language. House, shop, road, sorting office, driveway — machines, servers, cables and radios, routers, the ISP's link. The last part has three answers, and none of them is 'one company owns it all'." },
      { q: "B2. In the request-answer shape: who is the customer, who is the shop, what travels between them, and what does the sorting office read? One sentence each.", hint: "Your machine asks; the server answers; the goods go back as numbered pieces; the sorting office reads only the address — never the letter's contents." },
      { q: "B3. What is a packet, and why are pages cut into pieces instead of sent whole? Name the one thing that guarantees the pieces come back in order.", hint: "One small numbered piece of a bigger message. Why cut: roads are shared — small letters weave around traffic, and a lost piece costs one re-request. What guarantees order: the numbers (the machine obeys them literally)." },
    ],
    intermediate: [
      { q: "I1. Narrate a full page load, end to end, in five stations — naming what moves between stations (the letter, the pieces) and where the address book's translation happens.", hint: "You ask (name → number first), it travels (sorting offices, address only), the shop answers (server cuts and numbers the pieces), the pieces return (different roads, out of order), the window assembles (by number). Two kinds of cargo: the request letter going out, the numbered pieces coming back." },
      { q: "I2. A page half-loads. Say what is literally true at that moment, the three-move procedure in order, and what you refuse to conclude. Then say why the refusal matters as much as the procedure.", hint: "True: some pieces arrived, the rest are still travelling; the window shows what it has. Procedure: breathe, refresh once, then test (another page, another device). Refused: 'my machine broke'. Why the refusal matters: the panic response — twelve refreshes, a restart — costs real evenings for a gap that was filling itself." },
      { q: "I3. 'The internet is slow tonight.' Name the four places slowness can live, give one test for each, and put them in cost order — cheapest first — with the reason the order is the right one.", hint: "Machine (the census), shop (another site — does a known-fast one fly?), driveway (pause the film and the backup), roads beyond (every device, everywhere slow). Cost order: the first three cost seconds and are in your walls; the last costs a call — and the fast-site test can acquit the roads before you ever pick up the phone." },
    ],
    challenging: [
      { q: "C1. Explain 'no single owner' as a fact to think with, in two directions: what it means for diagnosis (who mends what, when something breaks), and what it means for trust (why Chapter 4's checklist must exist at all).", hint: "Diagnosis: your driveway and box are yours; the local road is the ISP's; the far roads and shops belong to keepers and shopkeepers elsewhere — the isolation test checks them in that order. Trust: no owner means no gatekeeper — nobody checked the shop for you, so the checking must be yours: reading the address, judging the page." },
      { q: "C2. The family's evening: the film stutters, the shopping page crawls, but messages still send instantly. Using the services picture (one medium, many services) and the four places, explain each symptom and give the evening's likely verdict — including what you would test to confirm it.", hint: "The film needs a wide, steady lane (first to suffer when the driveway narrows); the page waits on a shop (crawl = busy counter, or the same crowded driveway); messages are small letters (they squeeze through). Tests: another site (shop vs driveway), pause the film (does the page recover?). One evening, three symptoms, one or two verdicts." },
      { q: "C3. The module's map, as an essay: tell the roads story as one journey — the town, the request-answer shape, the numbered pieces, the four places, the services — and then place the module's seven coming chapters on that map (Chapter 2 the web; Chapter 3 the window and the websites; Chapter 4 reading and judging; Chapter 5 searching; Chapter 6 the parcels; Chapter 7 writing; Chapter 8 keeping and sharing), saying what each adds to the same model. End with the course's promise: what the safety module will build on Chapter 4's judgement.", hint: "One paragraph per idea, in the chapter's own words — and the placement is the point: the window is where you ask, the address is what you read before trusting, the email is what you write, the cloud is where your copies live. The last sentence: no gatekeeper exists, so the safety module turns Chapter 4's judgement into full professional habits." },
    ],
  },

  revision: [
    "The internet is many separate computers, connected by cables and radios, agreeing to one shared language — the roads themselves, not any one app, page, or mist. Everything online is traffic on those roads.",
    "The town's five parts: the house (your complete machine), the shop (a server — a computer whose job is answering), the road (cables and radios), the sorting office (a router, reading only addresses), and the driveway (your ISP-paid link from the house to the nearest road).",
    "Every connected machine has a number-address; people use friendly names (domain names); and the internet's address book translates name to number every single time, invisibly. 'Server not found' usually means the translation failed — the name was mistyped or the shop has moved.",
    "Protocols are the agreed post-office rules: how a letter is addressed, sized, sent, and answered. The web's pages and email ride different rule-sets on the same roads — and the web address's front letters name the envelope type (Chapter 4 reads it closely).",
    "Nobody owns the internet: many keepers hold the roads under agreements, millions of shopkeepers run the shops, and your family pays one company (the ISP) for the driveway. The fact works twice — for diagnosis (who mends what) and for trust (no gatekeeper, so the checking is yours).",
    "The request-answer shape is the whole web's work: your machine (the customer) writes a short letter asking for one thing; a server (the shop) reads and answers; the conversation ends. Shop silent = the shop's or the roads' trouble; shop answered and the result looks wrong = your side.",
    "The answer travels as packets — small numbered pieces that each find their own way through sorting offices and arrive out of order. Small letters weave around traffic; a lost piece costs one quiet re-request, not the whole page. The numbers, not the routes, put the page back together.",
    "The half-load is the honest gap: pieces still travelling, the window showing what it has. The procedure: breathe, refresh once, then test (another page, another device). Late is not broken — and each extra refresh adds fresh letters to a road that was already busy.",
    "Slowness lives in four places: your machine (run the census), the shop (is only this site slow?), your driveway (pause the film and the backup), and the roads beyond (everything slow everywhere). Test in cost order — machine, shop, driveway, roads — and the verdict chooses the remedy.",
    "More signal bars means a better radio link to the box — the last few metres, never the roads. The bars find walls; the four-places test finds guilty stretches.",
    "Your side of the driveway has three parts: the device's radio, the box (the house's own sorting office — lights, then the thirty-second unplugging, then two minutes, then the useful sentence on the call), and the road beyond, which belongs to the keeper you pay.",
    "One medium, many services: pages, messages, calls, backups, and cloud copies ride the same roads with different needs — a wide steady lane for the film, brief lanes for messages, a patient lane for the backup. That is why one service suffers while another works, and why 'the internet is broken' is almost never the right sentence.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every client deployment rides these roads, and the packet model is the FDE's daily diagnosis tool — 'slow where?' is asked of client systems exactly as the family asks it of a page (the machine, the driveway, the roads, the shop), and the answer routes the fix to the right place instead of the loudest complainer. The FDE who can narrate a page's journey can narrate a slow integration, a stalled upload, and a flaky connection at a client site — the same five stations, wearing work clothes.",
    "Programming: the request-answer shape is the web's whole grammar, and every program you will ever write that touches the internet is one side of it — asking, answering, or both. The protocols you met as post-office rules are the programmer's API contracts, and the beginner habit built here ('what did I actually ask for, and what exactly came back?') is the professional's first debugging move.",
    "Data work: the analyst's reports, dashboards, and downloads are all packets on shared roads, and 'the dashboard is slow' gets the four-places test before anyone rebuilds it — machine, shop (the server's load), driveway (the office's width), roads. The isolation table is, honestly, the profession's triage sheet in beginner form.",
    "AI: a model's answer travels to you exactly like a page — request out, response back in numbered pieces, assembled at your window — and AI tools live on shops (servers) whose busy evenings look precisely like the shopping site's. Knowing the roads means knowing why an AI answer can stall at dinnertime: the shop and the roads, not the machine on your desk.",
    "Your next step in this course: the roads are built, and the module now teaches the riding. Chapter 2 gives the web its portrait — what the roads carry. Chapter 3 gives the window its full portrait — the browser mastered deliberately, and the trio (browser, search engine, internet) separated three times over. Then Chapter 4 reads the address part by part and teaches the trust checklist that the safety module will build on. The town is drawn; now the town is used.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The sentence: the internet is many separate computers, connected by cables and radios, agreeing to speak one shared language — and everything you do online is letters travelling those roads between them.",
        "The five parts, matched: a house is any complete machine like yours (Module 3's household, guests, and keeper still apply to it); a shop is a server — a computer whose job is handing out pages or files when asked; a road is the cables under streets and seas and the radios between rooms and towers; a sorting office is a router — a machine that reads only a packet's address and forwards it one stretch closer; a driveway is your own link — the cable or radio connection your ISP installed, ending at the box in the hall.",
        "The ownership answer: nobody owns the whole internet. The roads are kept by many keepers (companies, universities, governments) under agreements with each other; the shops are run by millions of separate shopkeepers; and what your family pays for is the driveway — one company, the ISP, connecting your house to the nearest public road. The town works by agreement, not by ownership.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The customer is your machine (with the browser as its correspondent): it writes and sends the request. The shop is the server: a computer whose whole job is reading requests and answering them with the goods.",
        "What travels: the request letter goes out (short, in the agreed language, addressed after the address book's translation); the response comes back as the goods — cut into numbered packets and posted individually.",
        "What the sorting office reads: the address only, never the letter's contents — each router forwards each packet one stretch closer to home, which is why the goods can take different roads and still arrive as one page.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "A packet is one small numbered piece of a bigger message — pages, files, and messages all travel as packets; nothing on the roads goes uncut.",
        "Why cut: the roads are shared by millions of conversations, and one huge parcel would jam every road it crossed for its whole journey. Small pieces weave — they fill gaps in traffic, take the quiet road when the bridge is busy, and if one piece is lost, only that piece is re-asked and re-sent, not the whole page. The illustration from the chapter: a 3,000 KB page cut into 100 pieces gives pieces of about 30 KB each (3,000 ÷ 100 = 30) — small enough to weave, cheap enough that losing one is a gap that fills itself.",
        "What guarantees order: the numbers. The pieces are numbered before posting, and the receiving machine lays them out by number, re-asking quietly for any that went missing. The routes are nobody's to predict; the numbers are exact — the literal clerk at town scale.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Station 1 — you ask: the click names a page; the browser asks the address book to translate the friendly name into the number-address (the translation happens here, first, invisibly), then writes the request letter in the agreed language and addresses it to the number. Station 2 — it travels: the letter crosses the driveway and passes through sorting offices, each reading only the address and forwarding it one stretch closer to the shop.",
        "Station 3 — the shop answers: the server reads the request, fetches the page, cuts it into numbered pieces, and posts each piece separately. Station 4 — the pieces return: they take whatever roads look shortest right now, arriving out of order, with any missing piece quietly re-requested. Station 5 — the window assembles: the machine lays the pieces out by number and the page appears, whole and in order, however tangled the journey.",
        "The cargo, named: two kinds — the request letter going out (one letter, addressed), and the numbered pieces coming back (many packets, reassembled by number). The translation sat between the click and the letter: name to number, before anything moved.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What is literally true: some of the page's numbered pieces have arrived and the rest are still travelling; the window is assembling and displaying what it has, which is why text may be present while pictures are missing. Nothing is corrupted and nothing on the machine has failed — the page is simply not all here yet.",
        "The procedure, in order: breathe (one to three seconds — most stragglers land and the page completes itself); refresh once (a polite re-ask — a fresh request, a fresh batch of pieces, usually arriving together); then, only if it recurs, test (another page — does a known-fast site fly? another device — does the same page load fine on the phone?).",
        "What is refused: 'my machine broke' — and the actions the false reading produces: a dozen refreshes (each sending fresh letters down an already busy road), a restart for a page that was one second from finishing, a worried call to the family expert.",
        "Why the refusal matters as much as the procedure: the false reading costs real evenings and teaches the wrong reflex (panic, force, more clicking), while the honest reading costs nothing and trains the right one — diagnose before acting, exactly as Module 3 taught for the machine's own troubles. Late is not broken; the notebook line proves it ('completed itself after a breath — no action').",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The four places: your machine (the desk crowded, guests busy); the shop (the site's own server under load); your driveway (the family's shared connection carrying everyone at once); and the roads beyond (a stretch between your ISP and the shop, busy or broken — nobody in your town controls it).",
        "The tests: machine — run the census (Module 3's habit: is the machine itself busy?); shop — load a known-fast site (if it flies, the roads and driveway are fine and the slow site's shop is the suspect); driveway — count and pause the heavy users (the film, the backup; does the page recover when the wide lane empties?); roads beyond — is everything slow, on every device, everywhere (the outside-the-walls verdict).",
        "The cost order and its reason: machine first (a census costs seconds and is the most common household culprit); shop second (one page load tests it); driveway third (pausing the film for a minute tests it); roads last (the verdict of elimination — and the one that ends in the box ritual and a call to the keeper you pay). Cheapest first means most evenings end at row one or two, with the phone never lifted: the fast-site test acquits the roads before you pay for the call.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The fact, stated plainly: nobody owns the internet. The roads are kept by many keepers under agreements; the shops are run by millions of separate shopkeepers; your household controls exactly one part — the driveway and the box — and pays one company (the ISP) to connect it to the roads.",
        "For diagnosis: the ownership map is the checking order. Your side (machine, box, driveway) is yours to test — the census, the box ritual, the pause-the-film test. The local road is the ISP's — theirs to mend, and the call is the remedy, with the useful sentence ('the box has power, the lights are steady, and the road is still not answering') earned by the ritual. The far roads and the shops belong to keepers and shopkeepers elsewhere — the honest remedies are patience and coming back. 'Slow where?' is answered by walking the ownership map in cost order.",
        "For trust: no owner means no gatekeeper. Nobody approved the shop you are about to visit, checked its scales, or vouched that the address in front of you is the address you meant. The padlock (Chapter 4's subject) will turn out to promise a private line, not an honest shopkeeper — because scammers use private lines too. So the checking must be yours, by skill: reading the address before trusting it, judging the page against a checklist, confirming a big claim against a second source. That is why Chapter 4 exists: the checklist is not paranoia; it is the town's own civic sense, learned — the trust discipline that the safety module will later make fully professional.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The services picture explains the pattern first: one medium, many services, each with different needs on the same roads. The film needs a wide, steady lane — thousands of small packets arriving in step — so it is the first service to stutter when the shared driveway narrows or the roads get busy. The messages need only brief lanes — small letters that squeeze through gaps — so they still send instantly while the wide lane suffers. The shopping page needs a brief lane and a fast shop — so its crawl is either the same crowded driveway or its shop's busy counter.",
        "The four places narrow it: the machine is quickly acquitted (messages fly, so the device's lane works; the census would confirm the desk is calm). The shop versus the driveway is the evening's real question, and one test separates them: load a known-fast site. If it flies, the roads and driveway carry traffic fine and the shopping page's shop is busy — wait or come back. If the fast site also crawls, the driveway is the suspect: the film is most of its width.",
        "The confirming test for the driveway: pause the film for one minute. The shopping page recovering (and any message lag clearing) convicts the driveway — the wide lane was squeezing the brief ones. The likely verdict, stated as the notebook line: 'film stutter + page crawl at dinnertime; messages unaffected — driveway crowded (the film) and one busy shop; machines innocent; roads innocent (fast site flew). Action: sequenced the evening — film after the shopping was done.' No money, no restarts, no blame: one evening, two verdicts, chosen by evidence.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The journey, as one story: the town is many complete computers — houses, shops, sorting offices — joined by roads of cable and radio, all speaking one agreed language, and nobody owns the whole (many keepers, one shared language, one paid driveway). Every visit is the same shape: your machine asks (the address book translating the friendly name to a number first); the letter travels, sorted by address only; the shop answers with the page cut into numbered pieces; the pieces find their own roads home; and the numbers — the literal clerk at town scale — put the page back together at your window. When it is slow, the slowness lives in one of four places (machine, shop, driveway, roads), testable in cost order; when one service suffers while another works, that is the services picture, not a mystery (a wide lane for the film, brief lanes for messages, a patient lane for the backup).",
        "The chapters, placed on the map: Chapter 2 gives the web its portrait — what the roads carry: the pages-and-links service, the internet's most-visited passenger, distinct from the roads themselves. Chapter 3 gives the window and the websites their portrait — the browser mastered deliberately (tabs, history, bookmarks, the address bar) and the websites as places: pages, rooms, links, the home page. Chapter 4 teaches the reading and the judgement — the address part by part (the envelope type, the shop's name, the aisle inside), the padlock's honest meaning (a private line, not an honest shop), the lookalike names, and the checklist that turns 'can I trust this?' into a procedure. Chapter 5 teaches the searching — the index asked with good keywords (nouns plus the distinguishing word), the results page read honestly, sponsored set apart. Chapter 6 teaches the parcels — arriving (the download, the Downloads drawer, the name read before opening) and leaving (the upload: the attachment, the form, the cloud). Chapter 7 teaches the writing — email that gets read: subjects that earn their opening, bodies with one job, attachments sent deliberately, tone that gets answers. Chapter 8 teaches the keeping and sharing — the cloud honestly named (someone else's computer, a vault in a shop), sync with its sharp edge (deleting on one machine deletes everywhere), the permission doors (view, comment, edit) walked with a real document, and version history as the time machine.",
        "The course's promise, as the ending: every chapter adds a skill to the same model, and the model holds because it is true. And Module 6 — the safety module — will build on exactly one chapter's foundation: Chapter 4's judgement. Because nobody owns the town, nobody checks the shops for you; the safety module turns that fact into full professional habits — the warning-sign checklist, the passphrase and backup disciplines, the calm refusal of urgency — standing on the address-reading you will learn here. The roads are drawn; the riding is seven chapters; and the judgement you build on the way is what Module 6 builds on.",
      ],
    },
  ],

};
