// Course 1 (lit1) — Module 6 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter, and they are the keys and the ring. The first is the keys and the locks — the weak key against the passphrase, the arithmetic shown, the domino named. The second is the key ring — the manager holding the doors' unique keys, the master passphrase memorised, the four habits beneath.",
    figures: [
      { number: "Figure 6.1", ref: "Lesson 1", note: "The keys and the locks: 'Password123' (13 characters, in the front rows of every list — length without unexpectedness) against 'copper-lantern-harbour-mitten' (four random words — 1,000^4, a thousand billion, in no list); the reuse domino (one key, six doors, one leak — six falls) and the key ring beneath." },
      { number: "Figure 6.2", ref: "Lesson 2", note: "The key ring: the manager holding the doors' unique keys (the mail, the bank, the school, the vault — one key each, invented by the ring); the master passphrase named at the face ('the ONE memorised sentence'); the printed backup noted; and the four habits (never share, change on suspicion, the invented answers, the one sentence written nowhere)." },
    ],
    tables: [
      "One table supports this chapter: the key audit in Guided practice (the door / the three questions' verdicts / the new key's craft) — the audit's receipt, kept beside the backup plan.",
    ],
  },

  practical: [
    "Run the audit's first pass this week: every door listed, the three questions asked aloud, the failing keys replaced — the notebook's key page written.",
    "Build the family's one shared passphrase at the table (the dice's four words, every member saying it twice) and re-key the household's shared doors — the departing rule stated.",
    "Adopt the manager if the family has not: the criteria named (the official door, the local encryption, the export), the master passphrase set and said daily, three doors moved in, the extension filling.",
    "Invent the recovery answers for the audit's first three doors (two random words and a number each) and store them in the ring — the side doors bricked.",
    "Say the four habits at the notebook's first page once this week, each with its failure story — the rules remembered as warnings.",
  ],

  mistakes: [
    { mistake: "The clever personal key — 'Ada&Sam2014!' (the names, the year, the bang).", why: "The key LOOKS strong to a human (a symbol! a number! twelve characters!) and fails all three questions: the names and the year are public facts (the guesser's front rows include exactly this pattern), it has lived on every roof since the wedding (leaked somewhere), and it is memorable BECAUSE it is reused. The cleverness is the tell, not the defence.", fix: "The method, kept: four RANDOM words (no names, no dates, no famous phrases) — the strength is the unexpectedness, and the manager's generator supplies it for the doors the family's hands need not fill." },
    { mistake: "The desk note — the symbol soup written where the eyes land.", why: "The unmemorable key forces the memory's failure: the note on the desk, under the keyboard, in the phone's unprotected notes — the worst key-store in the house, readable by every visitor and every borrowed phone. The soup's unmemorability CREATES the note.", fix: "The passphrase for the hand-filled doors (sayable — the memory's food), the manager for the rest (the ring remembers) — and the note retired: nothing key-shaped is written where the eyes land." },
    { mistake: "The reuse with variations — 'Password123', 'Password124', 'Password125'.", why: "The variations are the reuse wearing a disguise: the thief's machine tries the +1s (the leaked 'Password123' is tried as '124' at the next door automatically — the patterns are enumerated too). The family believes the doors have different keys; the machine knows they are neighbours.", fix: "The uniqueness, real: the manager's invented keys are unrelated by DESIGN (no +1s, no shared stems) — one leak stays one door. The hand-built passphrases are four strangers each." },
    { mistake: "The truthful recovery answers — 'first school: Meadow Primary'.", why: "The recovery questions ask for PUBLIC facts: the town's speech, the profiles, the relatives' memories all hold the true answers — and the thief's research (the family's own posts) fills them in minutes. The truthful answer is a second key, published.", fix: "The invention, kept: the answers are small passphrases ('green-teapot-1974'), stored in the ring's door-entries — the questions' side doors bricked, and the truth retired from the family's security vocabulary." },
    { mistake: "The master passphrase stored inside the ring — 'I'll keep a note of it in the manager, for safety'.", why: "The circle: the key that unlocks the ring, kept inside the ring. Locked out of the ring (the master forgotten, the device lost), the family opens the manager to find... the master's note, unreadable without the master. The circle loses everything the ring holds.", fix: "The one sentence, memorised: said daily (the saying is the memory's exercise), written NOWHERE (not in the ring, not on the desk, not in the cloud note) — and the printed export (the ring's paper twin) is the recovery, stored with the backup plan." },
    { mistake: "The breach notice ignored — 'it's spam, they all look like that'.", why: "The breach notices DO look like spam (the costume read's irony: the real warning wears the scam's clothes), and the ignored notice is the leaked key left standing — the thief's machine is trying it at the family's doors while the notice sits unopened.", fix: "The verify-by-bookmark habit (Module 5 Ch4's): the notice's claim checked at the roof's OWN page (the mail's settings, the breach-checking roof — typed, not clicked), and the verified breach met with the change (the manager invents the new key in a minute). Change on suspicion — the suspicion verified first." },
  ],

  guided: [
    {
      title: "Activity 1 — The three questions, on the family's oldest key (15 minutes)",
      text: "Take the family's oldest key (the one that predates the course) and diagnose it aloud: guessable? (is it in the lists — the names, the dates, the patterns?), leaked? (how many roofs has it lived on?), reused? (on how many doors TODAY?). Write the three verdicts and the key's sentence in the notebook. Then REPLACE it by the right craft (the manager's generator, or the passphrase if the door is hand-filled). The activity is done when the receipt reads: diagnosed, replaced, verified both ends.",
    },
    {
      title: "Activity 2 — The shared passphrase, at the table (15 minutes)",
      text: "Choose the household's one shared passphrase at the kitchen table: the dice (or the book's blind pages) rolled four times, the words joined with hyphens, every member saying it twice, the arithmetic named aloud (1,000^4 — a thousand billion). Re-key the household's shared doors with it and state the departing rule ('the week anyone leaves, the shared doors change'). Write the receipt: 'the shared passphrase: built together, said by all, the roofs re-keyed.'",
    },
    {
      title: "Activity 3 — The key audit (25 minutes, the chapter's artifact)",
      text: "Run the family's key audit in the table below: every door a row, the three questions' verdicts, the new key's craft, the recovery answers' status. Keep the finished table beside the backup plan: the audit's standing receipt, revisited quarterly.",
      tableNote: "Table 1 — My key audit",
      headers: ["The door", "Guessable?", "Leaked?", "Reused?", "The new key (craft)"],
      widths: [20, 16, 16, 16, 32],
      rows: [
        ["(the mail)", "(yes — the names+year)", "(probably — twelve years)", "(four doors)", "(the manager's generated key)"],
        ["(the bank)", "(no — ring-generated)", "(no)", "(no)", "(already unique — kept)"],
        ["(the streaming roof)", "(yes — the film title)", "(maybe)", "(the household shares it)", "(the table's shared passphrase)"],
        ["(the router)", "(yes — the default)", "(no — never left the house)", "(no)", "(the hand-built passphrase)"],
      ],
      tableAfter: "Read the finished table as the household's key map: every door's verdicts, every replacement's craft, the shared doors marked. The quarterly hour returns to this table (the new doors' rows added, the verdicts re-asked) — and the audit's rhythm is what keeps the domino cut. The floor of the module's kit, laid and receipted.",
    },
  ],

};
