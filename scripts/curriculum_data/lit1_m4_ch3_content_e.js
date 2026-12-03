// Course 1 (lit1) — Module 4 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the build, the gather, and the keeping, tested from executing to certifying to defending. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the builder's order's four steps, and say what each step protects the next one from.", hint: "Plan on paper, build to the plan, gather the cargo, keep it tidy. The plan protects the build from improvisation; the build protects the gather (homes exist); the gather protects the keep (a filled tree is worth two minutes)." },
      { q: "B2. Recite the ceremony's three steps, and say what the tree view adds when you build at scale.", hint: "Open the parent; New Folder; name immediately, Enter. The tree view: the map grows branch by branch as you click — the build is watched, not hoped for." },
      { q: "B3. What is the honest-wait folder, and what are its two rules?", hint: "One plainly named folder for the unidentifiable parcels — a queue with a promised end (Chapter 4's diagnosis). The rules: no deletion by reflex; no filing by guesswork." },
    ],
    intermediate: [
      { q: "I1. Run the one-file-folder audit on this described tree: 'Documents > School (14 letters); Documents > School-Trips (2 files, trip over); Documents > Home (22 records); Documents > Misc (4 unsorted strays); Documents > New folder (2) (1 scan)'. Perform the fixes and name the tool each uses.", hint: "School and Home earn their keep (census families). School-Trips: the fold — two files up into School, the folder to the bin. Misc: the four strays to the honest-wait folder. New folder (2): the fold. The tree loses two rungs and one mystery." },
      { q: "I2. The gather's three passes: say what each pass handles, why the order matters (cheapest first), and what the completion test is.", hint: "The obvious (multi-select kind-drags), the thinkable (one breath per parcel), the unknown (the wait folder). Cheapest first: momentum and trust build on the easy moves before the hard decisions. The test: every parcel filed home or honestly waiting — nothing loose." },
      { q: "I3. Explain why the standard drawers must be worked with, not against — name three tools' defaults that assume them, and describe the cost of a rival tree.", hint: "The browser lands in Downloads; the photo import lands in Pictures; the Save dialog opens in Documents. The rival tree's cost: two walks from every dialog, every tool fighting the family's system, and Chapter 7's backups mirroring a parallel chaos." },
    ],
    challenging: [
      { q: "C1. The family member says: 'the tree is built — organising is done forever.' Correct the claim with the tidy rhythm and the decay arithmetic (what arrives weekly? what drifts quarterly?), and install the two rhythms with their receipts.", hint: "Decay is arithmetic: the next module's downloads arrive weekly; the depth creeps quarterly; the wait folder regrows. The weekly two minutes (fixed slot, fixed route, fixed stop) protects the week; the quarterly hour audits what the weekly kept. Receipts: two notebook lines a month." },
      { q: "C2. The gather finds 11 unknowns. One is a 0 KB fragment, one is 'invoice_FINAL_FINAL(2).pdf', one has no extension at all. For each, say what the honest-wait folder does (and refuses to do), and what Chapter 4's diagnosis will check.", hint: "The wait folder: neither deletes nor guesses — it queues. The diagnosis: the extension (or its absence), the size (0 KB = empty or broken), the name's history ('FINAL_FINAL' = version chaos), the source (where did it come from?). Diagnosed, then filed or named-deleted." },
      { q: "C3. Essay: the build as the module's spine — tell the builder's order as one story (plan, build, gather, keep), connect it to the census (Chapter 1) and the sketch (Chapter 2), and lay the road as the tree's four finishing skills. End with the anti-churn rule as the family's gift to its own memory.", hint: "The census listed what exists; the sketch planned where it lives; the build made it wood; the gather filled it; the rhythm keeps it. The road: Chapter 4 names the leaves, Chapter 5 works the branches, Chapter 6 reads the addresses, Chapter 7 copies the whole. The gift: a stable map means the family's hands keep knowing where things are." },
    ],
  },

  revision: [
    "The builder's order: plan on paper, build to the plan, gather the cargo, keep it tidy — each step protects the next (skipping one moves its cost to a more expensive place).",
    "The build is a sitting, not a project: the sketch's folders created by the ceremony (parent chosen, New Folder, named immediately, Enter), watched in the tree view — a household's level two takes minutes, and the timer retires the 'weekend project' belief.",
    "The standard drawers are load-bearing: Pictures, Music, Video, Downloads stay for their kinds; the family's folders live inside Documents; nothing renamed, nothing rivalled — every tool's defaults cooperate with the standard tree.",
    "Folder names are signposts: plain words that say what lives inside, in the family's language, tested aloud ('would a friend know what to put here?') — no machine names, no mystery abbreviations, no calendar reflex.",
    "The gather runs in three passes, cheapest first: the obvious (multi-select kind-drags), the thinkable (one breath per parcel), the unknown (the honest-wait folder) — momentum and trust build before the hard decisions.",
    "Both ends, always: every move confirmed twice (the destination grew, the origin shrank) — the clerk's care performed until the hands trust it, and spot-checked after they do.",
    "The one-file-folder audit: every folder asked 'what does it hold?' — loners folded up (the file up one level, the folder to the bin), empties deleted honestly, heavy folders split only when the weight demands it.",
    "The honest-wait folder: one plainly named queue for the unidentifiable — no deletion by reflex (unknown is not worthless), no filing by guesswork (wrong guesses plant deeper mysteries) — with a promised end: Chapter 4's diagnosis.",
    "The gather's completion test: every parcel filed home or honestly waiting — nothing loose. 'Mostly tidy' is the shoebox's first lie.",
    "The anti-churn rule: the tree is built once, deliberately, revised quarterly or when life changes — never rearranged weekly. Every reorganisation resets the family's map-memory and multiplies the both-ends error rate.",
    "The tidy rhythm: the weekly two minutes (fixed slot, fixed route: Downloads filed, Desktop cleared, the wait folder glanced) plus the quarterly hour (the tree read against its sketch, three questions aloud). The weekly keeps; the quarterly audits.",
    "The road: Chapter 4 names the leaves (the wait folder's diagnosis), Chapter 5 works the branches (the five clerk-acts), Chapter 6 reads the addresses (paths), Chapter 7 guarantees the tree (three copies, tested restore) — the tree is the module's spine, and the course's centre of gravity.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the deployment folder tree is the FDE's first deliverable at every client site — environments at level one, clients beneath, artefacts at the leaves — built by this chapter's exact order (the sketch approved before the mkdirs, the gather of the client's scattered files, the tidy rhythm left as documentation). The honest-wait folder is the professional's 'quarantine' directory, and the anti-churn rule is why change control exists: reorganising production paths resets every integration that pointed at them.",
    "Programming: a codebase's folder tree is built by exactly this discipline — the plan (the architecture's module boundaries) before the mkdirs, the gather (existing code moved to its homes), and the anti-churn rule expressed as the team's agreement that moving files is a reviewed decision, never a whim. The one-file-folder audit is the code reviewer's structural pass, and 'New folder (2)' in a repository is a firing offence in the making.",
    "Data work: the analyst's project tree (raw, processed, outputs, reports) is built once per project by this chapter's order, and the gather is the data intake — every source file landed in its home before analysis begins. The census's counts become the data dictionary's first page, and the tidy rhythm's receipts are the audit trail that makes the work reproducible six months later.",
    "AI: AI-assisted work multiplies files — drafts, variants, exports — and the tree with its rhythms is what keeps the multiplication organised: every AI-generated artefact lands in a deliberate folder by the same ceremony, and the honest-wait folder catches the outputs nobody can identify (the unnamed exports) until Chapter 4's reading does. The anti-churn rule matters double when generation is cheap: churn at generation speed is how keepers drown.",
    "Your next step in this course: the tree stands, filled and tidy — Chapter 4 names its leaves: file names, extensions, and types, the labels' craft (and the honest-wait folder's promised diagnosis, queue by queue). Chapter 5 works the tree (the five clerk-acts), Chapter 6 reads its addresses (paths), Chapter 7 guarantees it (backups). The build was the middle; the labels are next.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The order, and its protections: plan on paper (Chapter 2's sketch — wrong answers cost an eraser) protects the build from improvisation — no folder is born of a mood. Build to the plan (the ceremony per folder, watched in the tree view) protects the gather — every parcel has a home to arrive at before any parcel moves. Gather the cargo (by kind, both ends) protects the keep — a filled tree is worth maintaining, and the gather's counts become the rhythm's baseline. Keep it tidy (the weekly two minutes, the quarterly audit) protects the whole investment — because decay is arithmetic, not character.",
        "The order's deeper point: skipping a step does not save time, it moves the cost to a more expensive place — skip the plan and the build improvises (the shoebox with extra steps); skip the gather and the tree stays empty; skip the keep and next year is another Chapter 3.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The ceremony: step one — open the parent folder (the place answered before the click); step two — right-click the empty space, choose New Folder; step three — type the name immediately while it is selected, press Enter.",
        "What the tree view adds at scale: the map beside the room. Building one folder blind is a click; building a whole level two with the tree view open is watching the map grow branch by branch — every new folder appears in its place, the structure is visible as it forms, and the discipline's questions (levels, keep, repeat names) answer themselves on screen. The build is watched, not hoped for.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The honest-wait folder: one plainly named folder (inside Documents, seen weekly) holding exactly the parcels the family cannot identify — the 0 KB fragments, the 'final_FINAL(2)s', the missing endings — as a queue with a promised end: Chapter 4's diagnosis (read the extension, weigh the file, open with the right guest), after which every parcel is filed home or named-deleted.",
        "Its two rules: no deletion by reflex — unknown is not worthless, and the family's evidence (the scan that failed to finish; the only copy of a document) is protected; no filing by guesswork — a wrong guess plants a wrong parcel in a right folder, and the family trusts its tree a little less each time. The queue converts both dangers into one honest waiting room, and the institution is permanent (there is always a next batch) while its contents are not.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The audit, folder by folder: School — 14 letters, a census family with more to come: earns its keep, untouched. School-Trips — 2 files, the trip over, nothing more to come: fails the test. Home — 22 records: earns its keep. Misc — 4 unsorted strays: fails as a folder (its contents are the honest-wait folder's job). New folder (2) — 1 scan: fails.",
        "The fixes, with their tools: School-Trips — the fold: the two files moved up into School (Chapter 5's move, both ends confirmed), the folder deleted to the bin (the recovery room — recoverable until emptied). Misc — the four strays moved to the honest-wait folder (they are, by definition, unidentifiable until diagnosed). New folder (2) — the fold: the scan moved into Receipts (the census says scans are records), the folder deleted.",
        "The result: the tree loses two rungs and one mystery; every remaining folder holds a family; and the map gets simpler to remember — which is the audit's whole product: structure with cargo, and nothing else.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The passes: pass one — the obvious, the parcels whose family is instant (the school letters; the receipt PDFs; the photographs), moved by multi-select kind-drags with both ends confirmed. Pass two — the thinkable, the parcels needing one breath each ('record or receipt?' 'draft or final?'), decided aloud and moved singly. Pass three — the unknown, the unidentifiable parcels, moved to the honest-wait folder without exception.",
        "Why cheapest first: the easy moves build the hands' trust (fifty confirmed moves before the first hard decision), build momentum when the pile is at its most discouraging, and clear enough noise that the thinkable parcels can actually be seen. Starting with the hard decisions is how gathers stall at parcel three.",
        "The completion test: every parcel filed home or honestly waiting — nothing loose. Run as the certification: Downloads and the Desktop shown empty (or honestly waiting), the bin reviewed for named reasons, five moves spot-checked. When the sentence can be said truthfully, the gather is done — and 'mostly tidy' is never accepted as done, because 'mostly' is the shoebox's first lie.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The three defaults that assume the standard tree: the browser, which lands every parcel it fetches in Downloads (the arrivals drawer); the camera or photo import, which lands photographs in Pictures; and every Save dialog, which opens in Documents by default (and browses the standard tree when the family looks for a home).",
        "The rival tree's cost, in full: every save and every import is two walks from where the family wants it (the dialog opens at Documents; the rival tree lives elsewhere — the family walks, every time, forever); the tools' 'recent files' and 'quick access' point at the standard locations and miss the family's; and Chapter 7's backups must be taught the rival map (or they mirror the standard one and miss the family's files) — a parallel chaos, copied.",
        "The craft's resolution: work with the household — the media kinds stay in their kind-drawers; the family's folders live inside Documents; Downloads is kept as the arrivals drawer and emptied weekly by filing. The standard tree plus three plain family folders passes the stranger test, cooperates with every tool, and gives the backups a standard map to mirror.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The correction, with the decay arithmetic: 'organising is done forever' fails because the keeper keeps receiving. The next module's downloads deliver parcels weekly (the browser's arrivals drawer fills on schedule); photographs accumulate every weekend (Chapter 1's ladder: twenty megabytes a week is a gigabyte a year); the honest-wait folder regrows quarterly (there is always a next batch of unknowns); and the depth creeps — a folder created here, a subfolder there, and the maze returns by spring. Decay is arithmetic, not character failure — and arithmetic is beaten by rhythm, not by one heroic afternoon.",
        "The two rhythms, installed: the weekly two minutes — a fixed slot (Sunday evening), a fixed route (Downloads emptied by kind-filing, the Desktop surface cleared, the wait folder glanced at), a fixed stop (two minutes — the brevity is what makes it keepable); it protects the week. The quarterly hour — Module 3's standing appointment, one line longer: the tree read against its sketch by the three questions aloud, the wait folder re-founded, small fixes done same-sitting; it audits what the weekly kept. The receipts: two notebook lines a month, which is all the paperwork a tidy tree needs.",
        "The claim's salvageable truth: the BUILD is done forever, in the anti-churn sense — the tree's shape is stable, and only approved growth (quarterly, on paper first) changes it. What is never done is the KEEPING: two minutes a week, one hour a quarter — the garden's wage, paid in small coins.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The 0 KB fragment: the wait folder does nothing to it except protect it — no deletion (the fragment might be an interrupted scan or download whose real content exists at the source) and no filing (an empty parcel tells nothing about its family). Chapter 4's diagnosis checks: the extension (what kind of file CLAIMS to be?), the size history (0 KB now — was it always?), and the source (where did it come from — re-fetchable? If the source still has the original, the fragment is named-deleted; if not, the source is re-fetched).",
        "The 'invoice_FINAL_FINAL(2).pdf': the wait folder refuses the two temptations — filing it under Receipts because the name says invoice (the name is version-chaos, and the parcel's truth is unverified), and deleting it as clutter (it might be the real invoice; the 'FINAL_FINAL' tells a story of versions that Chapter 4's reading will unravel). The diagnosis checks: open it with the right guest for its extension (it is a PDF — the reader opens it), read the contents (whose invoice? is it the current one?), and compare the date against the family's records — then it is filed truly, or named-deleted.",
        "The extension-less file: the wait folder's most interesting resident — no extension means the household's map (the type-guest association) cannot read it. The diagnosis checks: the name (does the words part hint?), the size and date (a 2 MB file with no ending is probably an image; a 30 KB one probably text), and — the honest tool — opening with a safe general guest (the text editor opens anything without danger; the photo viewer refuses politely). Diagnosed, it gets its true extension (Chapter 5's rename) and its true home. In every case the pattern is the same: the wait folder queued, the diagnosis read, the truth filed — never the reflex, never the guess.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The story, as one build: Chapter 1's census listed what exists — the family's files, counted and weighed, the scattered parcels named by their shoeboxes (Downloads, the Desktop pile, the fleet's uniques). Chapter 2's sketch planned where it lives — the families given plain-named folders, the tree drawn on paper and defended against the three questions. This chapter made it wood: the builder's order executed — the build in one sitting (five minutes, the timer's receipt), the gather in one evening (three passes, the counts table, the three rules certified), the keep installed (two minutes weekly, the quarterly hour one line longer). The tree stands, filled, tidy, and — for the first time in the household's computing life — mapped.",
        "The road, as the tree's four finishing skills: Chapter 4 names the leaves — file names, extensions, and types: every parcel in the tree says what it is, and the honest-wait folder empties by diagnosis, as promised at its founding. Chapter 5 works the branches — copying, moving, renaming, deleting, the clerk's five acts done safely with the bin as the recovery room, so reorganisation and growth are never feared. Chapter 6 reads the addresses — paths, the tree's routes written down and followed, so any file's location can travel on paper. Chapter 7 guarantees the tree — three copies, two kinds of media, one off-site, and the tested restore that turns the 3-2-1 promise (Module 2 Chapter 4's) into a fact. Then the next module fills the tree weekly from the roads, and the craft is practiced at full scale.",
        "The anti-churn rule, as the family's gift to its own memory: the tree's greatest asset is not its folders — it is the family's certainty about them ('it's in School, second folder'). Every skill in this module protects that certainty: the build made it true, the gather made it complete, the rhythm keeps it current, and the anti-churn rule keeps it stable — reorganise ideas wait for the quarterly hour, approved changes are re-sketched first, and the map the family memorised stays the map. The gift is said in one sentence on the sketch page: the tree is built once, deliberately — and the family's hands keep knowing where everything is, for as long as the tree stands.",
      ],
    },
  ],

};
