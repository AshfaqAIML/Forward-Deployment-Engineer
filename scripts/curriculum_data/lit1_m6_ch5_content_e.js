// Course 1 (lit1) — Module 6 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the doors, the patches, and the audit, tested from ranking to walking to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Rank the official doors and say why each earns its rank.", hint: "The store first (curated, signed, auto-updated, cleanly uninstalled); the maker's own site second (the author's page — read whole); nothing else (the strangers' trays)." },
      { q: "B2. What is the fake download button, and how does the family find the real door?", hint: "The page's loud doors — advertisements for strangers' guests. The real door: the quiet link, its address verified (the maker's domain or the store)." },
      { q: "B3. Walk the patch cycle's three steps, and name the cycle's edge.", hint: "The hole found, the patch shipped, the install taken. The edge: the flaw is PUBLIC when the patch ships — the un-patched machine is the known-open door, its address printed." },
    ],
    intermediate: [
      { q: "I1. Read a described installer's three screens: 'also install quick-toolbar' [ticked]; 'set the homepage' [ticked]; 'the guest needs to read all files' [the permission]. Give each your answer and the principle's name.", hint: "The toolbar: unticked (the bundle's friend). The homepage: unticked (the family's ground). The permission: refused (the least the guest needs — Module 6 Ch4's principle, grown to the guests)." },
      { q: "I2. The browser's version is 124.0 and the update page offers 124.0.1. What does the number prove, and why is the un-updated state MORE dangerous after the update ships than before?", hint: "The number is the patch's receipt (124.0.1 mends what 124.0 opened). The edge: the flaw becomes PUBLIC when the patch ships — before, the thieves had to find it; after, the un-patched machine's hole has a printed address." },
      { q: "I3. Distinguish the free trap's two halves: the household's browser (free, from the maker's site) and the converter (free, from the download page). Why is one kept and one refused?", hint: "The SOURCE, not the price: the maker's site is the official door (kept); the download page is the stranger's tray (refused — the free was the disguise)." },
    ],
    challenging: [
      { q: "C1. The family member says: 'updates are how they get you — the update IS the attack.' Answer with the sources' map (the update's road: the store's pipeline and the maker's signed channel), the cycle's edge, and the honest exception (the update from the stranger's door).", hint: "The update from the STORE or the MAKER's signed channel is the patch (the walls' maintenance — the pipeline's provenance); the update from the STRANGER's door is the attack wearing the update's name. The map decides; the cycle's edge says the un-patched machine is the printed door." },
      { q: "C2. Design the household's maintenance policy as five rules, each justified — covering: the official doors, the checkboxes, the auto-updates, the versions, and the strangers' uninstall.", hint: "One rule per habit: the store first, the maker's site second, nothing else; every checkbox read, every bundle unticked; the auto-updates on, the restarts at the quiet hour; the version numbers read quarterly; the strangers' guests uninstalled first." },
      { q: "C3. Essay: the maintenance as the kit's silent layer — connect Chapter 3's malware doors to the un-patched walls, the patch cycle to the weather's metaphor, and the audit to the household's other receipts (the key page, the ladder). End with the maintenance's sentence.", hint: "The malware's doors include the un-patched walls (the printed addresses); the cycle is the mending before the weather; the audit is the census's sibling. The sentence: the walls maintain themselves — the schedule, once-set, is what every other protection stands on." },
    ],
  },

  revision: [
    "The official doors, ranked: the STORE first (curated, signed, auto-updated, cleanly uninstalled), the MAKER'S OWN SITE second (the author's page — read whole before the download), NOTHING ELSE (the aggregators, the pop-ups, the 'free' pages: the peddler's trays).",
    "The fake download button: the page's loud doors are advertisements for strangers' guests — the real door is the quiet one, its address verified (the maker's domain or the store). The loudest button is the last one clicked.",
    "The install's checkboxes are the bagging moment: every screen read, the bundles' friends unticked, the permissions matched to the job (the least the guest needs) — the guest installed alone, the household checked afterwards.",
    "The permissions: the guest's asks read at install time, granted by the least-needed principle (the torch's contacts refused), the unreasonable asks refused (the guest that wants everything gets nothing).",
    "The patch cycle: the hole found, the patch shipped, the install taken — and the flaw becomes PUBLIC the moment the patch ships: the un-patched machine is the known-open door, its address printed in the news.",
    "The auto-update setting, once-set: the system's updates on, every major guest's on, the restarts at the quiet hour — the walls maintain themselves, and the schedule does not depend on the mood.",
    "The version number is the patch's receipt: 2.4.2 mends what 2.4.1 opened — the fact that says 'this wall is mended'; the fleet's machines mended equally.",
    "The uninstall ceremony, with the sources' map: the data question first (the family's files stay), the proper door (the settings' apps list), the strays swept, the map updated (the strangers' guests first).",
    "The sources' map: the audit's column — each guest's door named (store, maker, stranger), the strangers' guests uninstalled first (the abandoned walls nobody maintains).",
    "The free trap's distinction: FREE is not the trap — the UNKNOWN SOURCE is. The free from the official doors is the household's best economy; the free from strangers is refused on the source, not the price.",
    "The software audit, quarterly: the guests listed, the sources named, the versions read, the updates confirmed, the strangers uninstalled — the sources' map beside the key page and the ladder's receipt.",
    "The maintenance is the kit's silent layer: the locks, the refusals, and the details all stand on walls that must be mended — and the schedule is what keeps them standing.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's patch discipline is this chapter at deployment scale — the client's machines' patches tracked (the version numbers as the receipts), the dependencies updated on the maker's signed channels (the supply chain's provenance), and the strangers' guests absent from every deployment (the sources' map, contractual). The patch cycle's edge is the FDE's change-window argument: the un-patched production machine is the advertised door.",
    "Programming: the programmer's updates are the dependencies' patches — the versions read (the lockfile's receipts), the updates taken from the official registries (the signed channels), and the strangers' packages refused (the typosquatting is the fake button's cousin). The auto-update is the CI's schedule, and the version number is the build's receipt.",
    "Data work: the analyst's tools are patched guests (the database clients, the BI tools — the versions read), the plugins from the official marketplaces only (the store's shelf), and the un-patched data tool is the pipeline's open wall. The sources' map is the data lineage's first column.",
    "AI: the AI tools update constantly (the models' versions, the apps' releases) — and the family's craft applies: the updates from the official doors (the store, the maker's app), the versions read (the model's date — the freshness check's cousin), and the strangers' 'better model' installers refused (the fake button's AI costume). The maintenance keeps the AI tools' walls as mended as their models are new.",
    "Your next step in this course: the walls are maintained — Chapter 6 teaches the digital documents and productivity: the formats' wardrobe (what each keeps and loses), the live table (the numbers that calculate — the syllabus's SUM), the productivity kit (one tool per job), and the cloud docs' habits. Chapter 7 teaches the terminal (the direct line) and closes the course.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The store FIRST: curated (the shelf's guests reviewed), signed (the guests' files verified), auto-updated (the patches ride the store's pipeline), cleanly uninstallable (the proper door): the first door for every guest it carries.",
        "The MAKER'S OWN SITE second: the guest's author's own page — the update road and the support road, the page read whole before the download (the roof checked, the real button found): the second door for the guests the store does not carry.",
        "NOTHING ELSE: the aggregators, the pop-ups, the 'free' pages — the peddler's trays (the stranger's door, the malware's cargo): not doors at all. The rank's logic: the provenance is the trust — the traceable, signed, maintained doors first; the untraceable trays never.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The fake download button: the loud, flashing 'DOWNLOAD NOW' banners on download pages — advertisements for strangers' guests (the 'download managers', the 'runners', the bundled installers), four or five on a page, designed for the eye's first landing.",
        "The real door's finding: the quiet link (the small, plain one at the content's end — the real door does not shout), its address VERIFIED before the click (the maker's domain or the store's — the pointer's preview, Module 5 Ch3's habit), and the maker's name checked (Module 5 Ch4's roof-reading). When the quiet door also fails the check: the page refused whole, the maker's site found by name.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The cycle's three steps: the HOLE found (a flaw in a guest's wall — the maker learns it first, or the thieves do); the PATCH shipped (the maker mends the wall and ships the update to every owner); the INSTALL taken (the household's machines apply it — the auto-update's work, the restart's moment).",
        "The cycle's edge: the flaw becomes PUBLIC the moment the patch ships — the announcement names the flaw, and the thieves read the news too. The patched machine is mended BEFORE the weather (the thieves work from the same announcement); the un-patched machine is the known-open door, and the door's address is printed. The 'it works fine' machine is working with a published hole.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "'Also install quick-toolbar' — UNTICKED: the bundle's friend (the toolbar is the stranger's guest, riding the installer's defaults), and the friend's cargo is the browser's hijack and the data's trickle.",
        "'Set the homepage' — UNTICKED: the browser's ground is the family's choice (Chapter 3's shelf and homepage, set deliberately) — the guest's homepage offer is the guest's advertising, not the family's.",
        "'The guest needs to read all files' — REFUSED: the photo editor (or whatever the guest is) needs the least its job requires (the photos' folder, perhaps) — the whole-keeper's ask is the over-reach that becomes the breach when the guest is later compromised (the guest's permissions are its future reach). The principle: the least the guest needs (Module 6 Ch4's, grown to the guests); the guest that insists on everything is uninstalled.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What the number proves: 124.0.1 is the patch's receipt — the wall that was open at 124.0 is mended at 124.0.1, and the version number is the only fact that says so ('I updated it recently' is a mood; the number is a fact).",
        "Why the un-updated state is MORE dangerous after the update ships: before the patch, the flaw was the maker's secret (the thieves had to find it themselves); the moment the patch ships, the announcement NAMES the flaw (the news's patch notes are the thieves' work order — the exact door, the exact machine). The un-patched machine is the known-open door with its address printed: the danger is not the flaw's existence but its PUBLICATION, which the patch's ship-date triggers.",
        "The household's answer: the auto-update's schedule (the patch taken before the announcement's weather arrives), and the version number read quarterly (the receipt checked: the household's walls are the mended ones).",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The browser (free, from the maker's site): KEPT — the official door (the maker's own page: the author's update road, the support road, the roof checked before the download). The free was never the question: the door was.",
        "The office suite (free, from the store): KEPT — the curated shelf (the store's guests signed, reviewed, auto-updated through the pipeline): the first door's guest.",
        "The converter (free, from the download page): REFUSED — the stranger's door (the aggregator's page: the loud buttons, the quiet door leading elsewhere): the free was the disguise, the cargo was the harm.",
        "The distinction's sentence: FREE is not the trap — the UNKNOWN SOURCE is. The household's best economy is the free-from-official-doors (the store's and the makers' guests: the golden age's software), and the refusal is decided by the SOURCE (the door), never by the PRICE (the label). The price decides nothing; the provenance decides everything.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The sources' map, first: the UPDATE's road decides what it is — the store's pipeline (the curated shelf's patches: signed, provenance-tracked) and the maker's signed channel (the author's own update road) are the PATCH (the walls' maintenance, shipped by the parties whose reputation is the mending's bond). The stranger's door ('update now!' from the pop-up, the aggregator's 'new version') is the ATTACK wearing the update's name (the costume's maintenance-flavoured cousin).",
        "The cycle's edge, restated: the update's alternative is the un-patched wall — and the wall's hole is PUBLIC when the patch ships (the announcement names the flaw; the thieves' work order is printed). The fear of updates ('the update IS the attack') leaves the machine on the published hole: the fear chooses the printed door over the signed channel.",
        "The honest exception, named: updates from the STRANGER's door ARE attacks (the 'update' that installs the harmful — Chapter 3's door, met again) — and the sources' map is what tells them apart: the store's pipeline and the maker's signed channel are the patch; everything else is the costume. The family's rule: the update's road is checked (the store's app, the maker's site — the map's doors), and the stranger's 'update' is refused on the source.",
        "The answer's ending: the update from the signed channel is the walls' maintenance (the craft of every maintained house in the world); the update from the stranger's door is the attack's costume. The map tells them apart — and the map is this chapter's artifact.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the official doors: every guest enters through the store or the maker's own site, nothing else — the page read whole, the roof checked, the real button found. (Reason: the provenance is the trust — the signed and maintained doors first, the trays never.)",
        "Rule two — the checkboxes: every installer's screen read, the bundles' friends unticked, the permissions matched to the job (the least the guest needs). (Reason: the bagging moment is where the strangers' guests hitchhike — the defaults are their invitation.)",
        "Rule three — the auto-updates: the system's and every major guest's updates ON, the restarts at the quiet hour. (Reason: the cycle's edge — the flaw is public when the patch ships; the schedule mends before the weather, and the schedule does not depend on the mood.)",
        "Rule four — the version numbers: read quarterly (the about pages listed beside the guests' names), the fleet's machines mended equally. (Reason: the number is the receipt — the fact that says the wall is mended; the mismatch is the house's internal open wall.)",
        "Rule five — the strangers' uninstall: the sources' map's STRANGER rows uninstalled first (the data question asked, the proper door used, the strays swept). (Reason: the abandoned walls nobody maintains are the malware's favourite houses — and the map tells the family exactly which walls those are.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The malware's doors, and the un-patched walls: Chapter 3's malware arrived by four doors — and one of them was the UN-PATCHED WALL (the machine whose known flaw was never mended: the door whose address the patch announcement printed). The attachments and the fake buttons needed the family's click; the un-patched wall needed nothing — the weather found it alone. The patches chapter is the wall's answer: the mending, scheduled.",
        "The cycle, as the weather's metaphor: the wall's crack is found (the flaw), the mortar ships (the patch), the owner applies it (the install) — and the weather (the thieves, working from the same announcement) tests every wall that skipped the application. The metaphor's edge is the cycle's edge: the un-applied patch is a signpost (the mortar bag's address, written on the bag in the hallway). The maintenance is only maintenance when applied — and the auto-update is the application, scheduled.",
        "The audit, as the household's third receipt: the household's notebook now holds three standing receipts — the key page (Chapter 1's audit: the doors and their keys), the ladder's receipt (Chapter 4's sort: the details and their rungs), and the sources' map (this chapter's audit: the guests and their doors). All three are the census's children (Module 4 Ch1's shape: what exists, where, what fails the questions), all three walked quarterly, all three the household's ground truth.",
        "The maintenance's sentence, as the ending: the walls maintain themselves — the schedule, once-set, is what every other protection stands on. The locks guard doors whose walls must hold; the refusals turn away guests whose walls must be mended; the details live in a house whose walls must be sound. The maintenance is the silent layer — unglamorous, once-set, and the reason every other chapter's protections are standing when the weather arrives.",
      ],
    },
  ],

};
