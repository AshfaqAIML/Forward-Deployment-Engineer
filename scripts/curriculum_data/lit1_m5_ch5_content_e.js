// Course 1 (lit1) — Module 5 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the vault, the doors, the time machine, and the module's recitation. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what the cloud is in one honest sentence, and give the vault likeness's three facts: whose building, how you enter, whose the contents are.", hint: "Somebody else's computer, keeping your files on its keeper, reached by proving who you are. The bank: the bank's building; the signature and the question; the money is still the family's." },
      { q: "B2. What is sync — and what is its sharp edge? Two sentences, with the word 'identical' doing its work in both.", hint: "The quiet copying that keeps every copy identical — edits travel everywhere. And identical means deletes travel too: delete on one machine, vanish on all (usually with a grace period in the trash)." },
      { q: "B3. Name the three permission doors and their powers, each with its likeness in one line.", hint: "View — can read, cannot change (the landlord's key). Comment — can talk, cannot rewrite (sticky notes). Edit — can change the work (the flatmate's key, for co-authors)." },
    ],
    intermediate: [
      { q: "I1. Narrate the two-machine walk in its six steps, naming at each step what is actually happening (a copy, a copy, a proof, an edit, a copy, a check).", hint: "Named and placed; uploaded (a copy up to the vault); the second device proved who it was; the edit made on the vault's copy; synced back (a copy down); the copies verified identical." },
      { q: "I2. The family's photographs live only in the vault. Place them on the 3-2-1 rule: what is missing, what each copy should be, and why the vault cannot be all three.", hint: "The rule: three copies, two kinds of media, one off-site. Missing: copies one and two — the keeper and the second media. The vault is one place on one keeper: the rule asks for kinds as well as copies, because keepers fail — including the vault's." },
      { q: "I3. Walk the time-machine drill: the paragraph deleted in panic, the recovery performed — and say the history's honest limits (what it protects, what it does not).", hint: "The pause (nothing typed over the gap), the history opened and read (times, names, states), the version found, the restore — the accident survived in minutes. Limits: the history protects the document, not the files; some versions expire; it remembers states, not conversations." },
    ],
    challenging: [
      { q: "C1. Explain 'anyone with the link' completely: what it honestly is, how links leak, when it is the right tool, and what the family says aloud before using it — with one right use and one wrong use.", hint: "A door with no lock: the link is the only key. Leaks: forwarding, group chats, other people's inboxes. Right: the poster, the menu — public by design. Wrong: the family's address list. The sentence: 'this is public — anyone with the link can read it, possibly forever.'" },
      { q: "C2. Design the family's cloud habits as a short policy — five rules at most, each justified in the chapter's vocabulary — covering: the vault's honesty, the sync edge, the copies, the doors, and the collaboration tools.", hint: "One rule per habit: the vault named honestly (a fact to act on — keep the local ledger); the pause before deleting in synced folders; the 3-2-1 with the vault as one copy and the tested restores; the doors by person and job, named links by default; suggestions over overwrites, and the time machine used before it is needed." },
      { q: "C3. Essay: the module, recited whole — the five chapters as one story (roads, window, judgement, writing, keeping), each with its one artifact — and then the road ahead: what the office-craft module and the safety module will each assume from this module. End with the family's online life, described in one sentence.", hint: "The town map, the furniture card, the checklist card, the letter's anatomy, the vault's doors — one sentence per chapter, artifacts named. the office-craft module assumes the sharing and the attaching; the safety module assumes the checklist and the scale. The one sentence: the family goes online with a model, not a mist." },
    ],
  },

  revision: [
    "The cloud is somebody else's computer: a server keeping your files on its keeper, reached by proving who you are — the vault. The contents stay yours; the keeping is the service; the family keeps its own ledger.",
    "Upload and download are copying with directions — up to the vault's shelf, down to the machines — riding Chapter 1's roads as packets, taking the time the cargo and the driveway honestly need.",
    "Sync is the quiet background copying that keeps every copy of a synced folder identical — edits travel everywhere, offline work waits politely and completes when the roads return.",
    "Sync's sharp edge, named before it bites: sync deletes as well as saves — delete on one machine, vanish on all (usually with a grace period in the vault's trash). The family pauses before deleting in a synced folder, and owns the trash walk.",
    "The 3-2-1 rule does not retire because the vault exists: the cloud counts as ONE of the three copies — the keeper (copy one), the second media (copy two), the vault (copy three, off-site) — and a backup is not a backup until a restore has been tested.",
    "The free tier is a real room with a finite size: read the vault's storage number quarterly, beside the quarterly hour — the stall nobody reads is how 'backed up' quietly stops being true.",
    "The three doors: view (can read, cannot change — the landlord's key), comment (can talk, cannot rewrite — sticky notes anchored to sentences), edit (can change the work — the flatmate's key, for co-authors). Chosen by the person and the job, changed at the same door, closed when the job closes.",
    "A share link is a door in an envelope: the named link keys it to the people (who prove who they are); 'anyone with the link' is the unlocked gate — the link is the only key, links leak by forwarding, and it is for public things, chosen aloud, never the default.",
    "The privacy of the shelf is a decision, not a slide: the public shelf (gate-eligible by design), the family shelf (named doors), the private shelf (keeper and second media, vaulted only where the trade is chosen) — placed at save-time, reviewed quarterly.",
    "Comments are sticky notes anchored to sentences: questions or offers, resolved when handled — feedback that lives where the work lives, with the margin kept tidy.",
    "Suggestion mode edits as offers: changes visible, the owner accepts or declines, the document records the decision — suggesting rather than overwriting, because a flatmate edits and a guest proposes.",
    "Version history is the time machine: the document's earlier states, saved automatically, restorable deliberately — the accident walked back in minutes. Its honest limits: it protects the document, not the files; some versions expire; it remembers states, not conversations. The 3-2-1 copies stand beneath it, unretired.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the vault is the FDE's daily workshop — deployment artifacts on a shared shelf, doors set by team and client (the client sees the staging report through view; the account team collaborates through edit), suggestion mode for contract-adjacent drafts, and version history as the audit trail. The sharp edge is a professional fact too: production deletes propagate — which is why professionals keep the local ledger and test their restores, exactly as the family now does.",
    "Programming: shared repositories are this chapter's doors, grown up — who may read (view), who may propose (comment, the pull request as suggestion mode), who may commit (edit, granted deliberately). Version history is the programmer's own time machine (every change recorded, every accident walkable), and the 3-2-1 rule is the backup discipline of every working repository: the cloud host is one copy, never the whole plan.",
    "Data work: the analyst's datasets live in vaults shared by doors — the raw data behind edit for the team, the report behind comment for the reviewers, the published dashboard behind view for the firm — and the sharing record table is the profession's access ledger in beginner form. Version history on shared spreadsheets has saved more quarterly reports than any other furniture.",
    "AI: AI assistants increasingly work inside the vault — suggesting edits to documents, summarising shared folders — and the chapter's disciplines apply unchanged: the AI works behind a door you set, its changes arrive as suggestions you accept or decline, and the version history remembers what was accepted by whom. The family that learned doors and suggestions this week will read AI collaboration as furniture, not fog.",
    "Your next step in this course: Module 5 closes with the family's online voice complete — it reads, judges, writes, and keeps. the office-craft module takes the voice to the office craft: the first spreadsheet table that adds its own numbers (the first taste of instructing the machine — programming's seed), and the file formats that carry work between people (CSV, PDF, DOCX — the parcels' professional wardrobe). Then the safety module closes the course on the judgement this module laid: the checklist, the scale, and the habits — passphrases, two-step login, tested backups — that keep the whole of it safe.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The sentence: the cloud is somebody else's computer — a server keeping your files on its keeper, reached by proving who you are (the account), with the contents still yours and the keeping the service.",
        "The vault likeness's three facts: whose building — the service's (the bank's building, the bank's vault, kept by their guards and their rules); how you enter — by proving who you are (the signature and the question at the bank; the username and the passphrase at the vault); whose the contents are — the family's (the money in the bank is still the family's money; the files on the vault are still the family's files — and the family keeps its own ledger: the local copy).",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Sync is the quiet background copying that keeps every copy of a synced folder identical: the edit made on the laptop copies up to the vault and down to the phone moments later; offline, the work continues on the local copy and the copying completes when the roads return.",
        "The sharp edge: identical means identical in both directions — delete the file on one machine and the deletion copies everywhere too, so the file vanishes from the phone and the vault as well (usually with a grace period: the file waits in the vault's trash, findable and restorable). The family's defence is the pause before deleting in a synced folder — and the trash walk, drilled once, so the recovery is owned.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "View — can read, cannot change: the landlord's key (sees the flat, touches nothing) — for news and notice.",
        "Comment — can talk, cannot rewrite: sticky notes anchored to the sentences, the tutor's key — for feedback that lives where the work lives, the text itself untouched.",
        "Edit — can change the work itself: the flatmate's key — trusted, chosen deliberately, given to co-authors and to no one else by accident, closed when the job closes.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Step 1 — the file named and placed on the laptop's keeper (a copy exists: copy one). Step 2 — the upload: the file copied up to the vault's shelf (copy three, created by copying). Step 3 — the second device proves who it is (the account, the passphrase: the bank likeness's entry ritual) and opens the file from the shelf. Step 4 — the edit made on the vault's copy through the app. Step 5 — the sync: the change copied back down to the laptop (another copy, made by the quiet worker). Step 6 — the check: all three copies read the same sentence — identical, verified.",
        "What the narration proves: nothing in the walk was magic — it was copying, with a proof at the door and a quiet worker keeping the copies in step. The mist is gone; the vault is a shelf on somebody else's computer, and the family knows how the copies got there.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The photographs' state against the rule: they have one copy (the vault) — the rule asks for three. Missing: copy one, the local copy on the family's own keeper (the laptop's or the household drive's folders); and copy two, the second kind of media (the external drive or USB, updated — a different keeper in a different building).",
        "Why the vault cannot be all three: the rule asks for copies AND kinds — two different kinds of media — because keepers fail, and one keeper's failure takes every copy that lives on it. The vault is one place on one keeper, however 'everywhere' it feels: the account can be lost (the passphrase forgotten, the recovery codes never printed), the service can change its rules or its room, the sync can stall with an unread error. Three copies across two kinds of media, with the vault as the off-site copy, is the plan that survives any single failure — and the proof habit stands: one file restored from each copy, once, makes the plan real.",
        "The family's actions, named: the photographs copied down to the keeper (copy one) and to the external drive (copy two); the vault kept as copy three; the restore test run once from each; and the quarterly hour's new line — the vault's room read, the copies' dates checked.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The drill, walked: the paragraph deleted in panic — and the first move is the pause (nothing typed over the gap: typing buries the accident deeper into the history's present). The version history opened: the document's earlier states listed with times and authors — the document's minutes. The version with the paragraph found (yesterday's, or the last state before the panic); the restore performed deliberately (the diary keeps the current state first, so the rescue destroys nothing); the paragraph walks back, intact — the accident survived in minutes, the receipt written ('10:14 deleted, 10:19 restored — nothing lost').",
        "The history's honest limits: it protects the document, not the family's files — version history is paragraph-level recovery inside the vault, and the 3-2-1 copies stand beneath it, unretired (the vault itself failing is the copies' job). Some services expire old versions (the diary is not infinite — the vault's own rules apply). And it remembers states, not conversations: the why of every change lives in the comments and the threads, which is why the collaboration tools work together.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "What it honestly is: a door with no lock — the share link that requires no proof of identity, because the link itself is the only key: whoever the link reaches may open the document. Every other door keys the lock to named people who prove who they are; the gate keys it to possession of a string of characters.",
        "How links leak: they are forwarded ('send it to your sister'), pasted into group chats, and left working in other people's inboxes forever — each of which is a copy of the key that the family no longer controls. The leak is not an if; it is a when — and the document's privacy travels with the string.",
        "The right tool, and the wrong one: right — the thing public by design (the street-fair poster, the menu, the published list): the gate is not a lapse, it is the requirement, chosen and un-shared when the moment ends. Wrong — the family's address list, the children's schoolwork, the draft with private comments: anything family-shelf material belongs behind named doors, where a leaked link opens nothing.",
        "The sentence said aloud before using it: 'this is public — anyone who has the link can read it, possibly forever.' If the sentence gives the family pause, the document belongs behind a named door; if the pause passes honestly, the gate is deliberate — and the way back (un-sharing, closing the gate) is known before the gate is opened.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the vault, honestly: use it wholeheartedly, and say what it is (somebody else's computer; the bank likeness); keep the local ledger (the local copies on the keeper). (Reason: a fact to act on, not a scare story and not a mist — the family that knows the keeper keeps its own ledger.)",
        "Rule two — the sync pause: nothing is deleted in a synced folder without the pause ('deleting here deletes everywhere'), and the trash walk is known (the grace period is the recovery). (Reason: the sharp edge must be named before it bites; the drill makes it a rule, not a wound.)",
        "Rule three — the copies: 3-2-1 with the vault in its honest place (keeper, second media, vault-as-off-site), and a restore tested from each copy once. (Reason: the vault is one copy on one keeper; the rule that survives any single failure is the one the family can actually restore from.)",
        "Rule four — the doors: view, comment, or edit — chosen by the person and the job, said aloud at the share; named links by default, the gate only for honestly public things with the sentence said; every share recorded in the sharing record and read at the quarterly hour. (Reason: sharing fails as a mood and succeeds as a sequence — auditable doors, closed deliberately.)",
        "Rule five — the collaboration tools: comments anchored as questions or offers; suggestions over overwrites for owned-but-shared text; the time machine opened before panic fixes anything. (Reason: the work is the family's; the tools exist so that improvement never costs destruction — and recoveries are owned by having performed them.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The module, recited as one story: Chapter 1 drew the roads — the internet is computers passing letters; every family act is packets on shared roads, the page's journey known station by station, slowness diagnosed in four places, the services sorted (one medium, many needs). Chapter 2 furnished the window — the browser as a program with furniture (tabs, the two bars, the shelf), the trio separated three times (diagnosis, typing, trust), the results page read honestly, and the comparison habit begun. Chapter 3 taught the judgement — the address read name-envelope-aisle (the padlock meaning privacy, never honesty), the checklist's six questions with the two-source check above them, the ten-minute rule against every bell, and trust kept as a scale (the shelf, the provisional, the refused). Chapter 4 gave the voice — the label first, the one-job body, the corridor rule, the parcel expected in both directions, the desk kept in five minutes. Chapter 5 completed the keeping — the vault honestly named (somebody else's computer), sync with its sharp edge, the 3-2-1 rule unretired, the doors walked by person and job, the time machine beneath everything. The artifacts, named: the town map, the browser's furniture card, the checklist card, the letter's anatomy, the vault's doors.",
        "The road ahead, and what it assumes: the office-craft module assumes this module's sharing and parcels — the first spreadsheet that adds its own numbers will be built, shared through the doors, and carried in the formats whose wardrobe Chapter 4 opened; the 'first taste of instructing the machine' lands on a family that already knows the machine is literal (Module 1) and that its instructions travel as letters (this module). The safety module assumes the checklist and the scale — the phishing lesson is Chapter 3's address-reading and Chapter 4's receiving procedure, grown; the passphrase and two-step login lessons protect the accounts the family now proves itself with daily; the backup drill formalises the tested restores this chapter performed. The syllabus's arc — basics, online, working, safe — is kept exactly, and each stage stands on the last.",
        "The family's online life, in one sentence: the family goes online with a model, not a mist — the roads carry it, the window frames it, the judgement guards it, the writing speaks it, the keeping stores it — and every part of it was learned by doing, verified by evidence, and is owned, not believed.",
      ],
    },
  ],

};
