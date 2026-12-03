// Course 1 (lit1) — Module 6 Chapter 1 content, part A.
// Chapter: "Creating Strong Passwords" (Module 6 — Digital Safety and
// Productivity). Chapter 1 of 7 — the keys and the locks.
// Arithmetic in scripts/lit1_m6_math_check.py (combinations).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Digital Safety and Productivity",
    chapter: "Creating Strong Passwords",
    coverTitle: "Creating Strong Passwords",
    coverMeta: [
      "Module 6 — Digital Safety and Productivity · Chapter 1 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 5's judgement (the checklist, the costume read) — now the family's keys",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 6, Chapter 1: Creating strong passwords · FDE Academy",
    intro: {
      para: "Module 5 gave the family the roads, the window, the judgement, and the parcels — and every door the family opens online is guarded by a key: the password. This chapter teaches the keys' craft: why weak keys fail (they are guessable, leaked, or reused), what makes a key strong (length AND unexpectedness — the four-word passphrase), and the habit that cuts the domino (one door, one key). It ends with the tool that makes it all effortless: the password manager — the key ring, one memorised sentence guarding dozens of unique, machine-invented keys.",
      para: "The chapter's arithmetic is the honest kind: a key's strength is the number of tries a guessing machine would need — and the number is computable. The four-word passphrase from a modest thousand-word list holds a thousand billion combinations; the clever-looking 'Password123' sits in the dictionary of keys tried FIRST. Length beats cleverness, unexpectedness beats both, and the arithmetic — computed, not guessed — says why.",
      para2: "The syllabus's own emphasis — beginner-friendly, nothing assumed — holds: no jargon survives its first use, and the craft is taught as habits (the passphrase, the uniqueness, the manager, the invented recovery answers) that the family installs this week. The course's cross-references ride throughout: the costume read (Module 5 Chapter 4) guards the keys from phishing; the 3-2-1 rule (Module 4 Chapter 7) backs up the key ring; and the two-factor chapter that follows adds the second lock to every door.",
      para3: "Three lessons carry the chapter. Lesson 1 names the locks: what passwords guard, why weak keys fail, what strength is, and the domino of reuse. Lesson 2 teaches the craft: the passphrase built, the manager adopted, the recovery answers invented. Lesson 3 runs the audit: the family's doors listed, the weak keys replaced, and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The keys' vocabulary — passphrase, manager, master passphrase, recovery answers — is the language of every later safety chapter; the audit is where it becomes the family's.",
    workedIntro: "The worked examples run the craft until it is boring: one weak key diagnosed and replaced; the passphrase built; the manager adopted and the first doors moved in.",
  },

  objectives: [
    "Say what passwords guard — the locks that prove identity to the roofs — and name the three ways weak keys fail (guessable, leaked, reused).",
    "State the strength rule — length AND unexpectedness — and explain it with the arithmetic (the four-word passphrase's thousand billion combinations).",
    "Build a passphrase by the method: four random words, sayable and typeable, enormous inside.",
    "Explain the reuse domino — one key on six doors means one leak opens six — and name the cure (unique keys, invented by the manager).",
    "Adopt the password manager: one master passphrase memorised, the unique keys invented and remembered by the ring, the ring backed up (printed).",
    "Invent the recovery answers (not the truth — the truth is public) and store them in the ring.",
    "Run the family's key audit: the doors listed, the weak keys replaced, the shared doors' passphrases chosen.",
  ],

  familiar: {
    paras: [
      "Every town's bank has a key ritual, and the ritual's wisdom is old. The strong key is not the complicated one — it is the UNEXPECTED one: long, random, unconnected to its owner (the town's locksmith can pick a 'clever' key by its pattern in minutes; a random key's pattern is noise). The bank's second rule: one key per door — the office key does not open the house, because ONE stolen key must not become a stolen street. And the bank's third rule: the keys are kept in a ring behind the counter — one guarded place holds the dozens, so the staff memorise one code and carry nothing.",
      "Now the guessing machine, because the modern thief does not try keys by hand: the thief's machine tries MILLIONS of keys a second, and it tries them in order — the dictionary first ('password', '123456', the family's name), the birthdays second, the pet's names third, and the clever patterns ('Password123', 'qwerty!') right behind them. The machine does not think; it enumerates — and any key that sits in its lists, however clever it looks to a human, is tried before the coffee cools. The strong key is the one NOT in any list: the random one, whose pattern is noise.",
      "And one likeness for the manager, the chapter's tool: the church's organ loft. The organist does not memorise every stop's setting for every hymn — the loft's ledger holds them, and the organist memorises ONE thing: the loft's door code. The ledger is locked, the code is strong, the hymns are played. The family's passwords are the stop-settings: dozens, unique, impossible to memorise — and not meant to be. The family memorises one sentence; the ledger (the manager) keeps the rest.",
    ],
    transition: "We begin with the locks themselves: what the keys guard, and why the weak ones fail.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The locks: what the keys guard, and why they fail",
      paras: [
        "Every password is a lock's key — the thing that proves 'this is really Ada' to a roof that cannot see her. This lesson names what the keys guard, the three ways weak keys fail, the strength rule (length and unexpectedness, proven by arithmetic), and the reuse domino — the one habit that turns a single leak into a stolen street.",
      ],
      concepts: [
        {
          term: "What passwords guard — proving identity to the roofs",
          what: "A password is the key that proves identity: when the family logs in, the roof cannot see the family — it can only check the key. The key's whole job is answering 'how do I know this is Ada?' in a world of thieves with guessing machines. Every door the family owns (the mail, the bank, the school, the vault) has a key, and the keys' craft is the household's front-line defence: the locks hold the mail's letters, the bank's money, the vault's copies — everything Modules 1-5 built.",
          why: "Because the keys' importance is invisible until the first lock fails: the beginner treats passwords as a nuisance between the family and its things; the family that knows the keys ARE the doors treats their craft as the household's front gate. And the gates matter more as the family's life moves onto the roads: the letters, the records, the photographs, the accounts — every chapter of this course guards something, and the key is the guard's guard.",
          how: "List the family's doors, aloud, from the census and the shelf: the mail, the bank, the school's portal, the vault, the shops. One sentence per door: 'this lock holds [what].' The list is the audit's beginning (Lesson 3) — and the reason the craft is worth an hour.",
          where: "Every door the family owns; every chapter's protections; the module's whole subject.",
          connects: "Module 5 Chapter 4's checklist guards the family's ARRIVALS; the keys guard the family's DOORS; and the two craft chapters that follow add the second lock and the personal details.",
        },
        {
          term: "The three failures — guessable, leaked, reused",
          what: "Weak keys fail in three ways, and the three are different. GUESSABLE: the key sits in the thief's lists (the dictionary words, the birthdays, the pet's names, the clever-looking patterns — 'Password123' is tried FIRST, because it is common); the guessable key fails to a machine's enumeration. LEAKED: the key was taken from somebody else's breach (the roof that stored keys badly lost them — and the family's key for THAT roof now circulates); the leaked key fails wherever it was reused. REUSED: one key on many doors — the failure multiplier (one leak becomes six doors). Most real break-ins are the second and third: not the key guessed, but the key leaked elsewhere and reused here.",
          why: "Because the three failures name the three habits that answer them: unexpected keys defeat the guesser (the passphrase); unique keys contain the leaks (the domino cut); and the manager makes both effortless (the ring invents and remembers). The beginner's 'clever' key ('Ada&Sam2014!') fails all three tests at once: it is guessable (the names and date are public), it is leaked wherever the roof leaked, and it is reused on every door the couple shares. The craft replaces the cleverness with the arithmetic.",
          how: "Diagnose one key honestly (the family's oldest): is it guessable (in the lists? built from public facts?), leaked (used on a roof that had a breach?), reused (on more than one door)? The three questions, answered aloud — the diagnosis that Lesson 3's audit repeats for every door.",
          where: "Every key the family owns; the audit's three questions.",
          connects: "Module 5 Ch4's costume read is the leak's most common road (the phishing key-catcher); the manager (Lesson 2) is the three failures' cure; and Chapter 3's scam anatomy names the key-catchers.",
        },
        {
          term: "The strength rule — length AND unexpectedness, by arithmetic",
          what: "A key's strength is the number of tries a guessing machine needs — and the number is computable. The four-word passphrase from a modest 1,000-word list: 1,000 × 1,000 × 1,000 × 1,000 = 1,000,000,000,000 combinations — a thousand billion. The 'clever' 8-character key from 36 common characters: 36^8 ≈ 2,800,000,000,000 (bigger, BUT — the machine does not try all combinations equally: the dictionary and the patterns come first, and 'Password123' is in the front rows while 'copper-lantern-harbour-mitten' is in no list at all). The rule: length AND unexpectedness — long (the combinations multiply) AND random (not in any list). The passphrase delivers both, and it is SAYABLE — the human's memory works on sentences, not on symbol soup.",
          why: "Because the arithmetic is the confidence: the beginner's 'I can't remember complicated keys' is answered by the passphrase's shape (four words — the memory's native food), and the 'but it's only words!' objection is answered by the combinations (a thousand billion, before the manager's random keys multiply it further). The rule also explains the weak keys' failure precisely: 'Password123' has 13 characters (long!) but sits in the front rows of every list — length without unexpectedness is a long queue-jumper.",
          how: "Compute it once, by hand and by script: the passphrase's combinations (1,000^4 = 1,000,000,000,000) and the 8-character key's (36^8) — and the honest comparison (the machine's lists try the front rows first: the passphrase is in no row; the clever key is in the first). The arithmetic, done with the course's scripts, is the rule's proof.",
          where: "Every key the family builds from now; the passphrase method (Lesson 2).",
          connects: "The manager's invented keys multiply the arithmetic further (the machine's randomness, unlimited length); and Module 6's math check keeps the numbers honest.",
        },
        {
          term: "The reuse domino — one key, six doors",
          what: "The reuse domino is the reuse's arithmetic: the same key on six doors means ONE leaked key opens ALL SIX — the thief tries the leaked key at every door the family has (the addresses are public; the key is the only secret). The unique key cuts the domino: one leaked door stays one door (the other five's keys are different, unknown, unbroken). The domino is not hypothetical: the breaches happen monthly somewhere, and the leaked keys are TRIED everywhere else within days — the reuse is how one small shop's failure becomes the family's mail, bank, and vault.",
          why: "Because the reuse is the beginner's most common and most dangerous habit (the one memorable key, everywhere — understandable, and catastrophic), and the domino's arithmetic makes the danger concrete: six doors, one key, one leak — the fraction of the family's life that one small leak opens is six-sixths. The cure's cost is the memory problem (six unique keys to remember — impossible for humans), which is exactly what the manager solves (the ring remembers; the family memorises one sentence). The domino names the disease; the manager is the cure.",
          how: "Draw the domino once: the reused key on six doors, one leak marked — the six doors fall. Then the unique keys: one leak marked — one door falls, five stand. The drawing, done in the notebook, is the habit's argument — and the manager (Lesson 2) is its cure.",
          where: "Every multi-door household; the audit's third question.",
          connects: "The manager is the cure's tool (Lesson 2); Chapter 3's scams are the leaks' roads (the phishing key-catcher); and the two-source check (Module 5 Ch4) verifies the breach notices.",
        },
      ],
      figure: {
        file: "lit1_m6_ch1_fig1_keys.png",
        caption: "Figure 6.1 — The keys and the locks: the weak key ('Password123' — 13 characters, yet in the front rows of every guessing list) against the four-word passphrase ('copper-lantern-harbour-mitten' — a thousand billion combinations, in no list at all); the reuse domino and the key ring beneath.",
        reading: [
          "Reading the picture: the two keys side by side. The weak key (red): long — and useless, because LENGTH without UNEXPECTEDNESS is a long queue-jumper (the machine tries the common patterns first). The passphrase (teal): four random words — sayable, typeable, memorable — and enormous inside: 1,000^4 = a thousand billion combinations, in no list anywhere.",
          "Read the domino strip as the reuse's arithmetic: one key on six doors, one leak — six doors fall. The unique keys: one leak, one door, five standing. The manager (below) makes the unique keys effortless: it invents them and remembers them.",
          "Use the key-ring panel as the chapter's tool: one memorised master sentence guards the ring; the ring invents and remembers the dozens; the recovery answers are INVENTED (the truth is public) and stored in the ring.",
        ],
      },
      exercise: {
        title: "Exercise — The key, diagnosed and rebuilt",
        task: "Part one: diagnose this key with the three questions — 'Sam2014!' (the couple's names and wedding year): guessable? leaked? reused? Part two: build a passphrase by the method (four random words) and compute its combinations from a 1,000-word list. Part three: state the domino's arithmetic for a reused key on six doors, and the cure's name.",
        hint: "The names and the wedding year are public (the town's speech); the key is on every door the couple shares. The passphrase: four words that do not make a famous phrase. The domino: one leak, six doors; the cure: the manager.",
        solution: [
          "The diagnosis: GUESSABLE — yes, catastrophically: the couple's names and wedding year are public facts (the town's speech, the social profiles, the relatives' knowledge), and the guessing machine's lists include exactly such patterns (name+year+symbol is a tried row). LEAKED — unknowable but likely: any roof that ever stored it badly has it. REUSED — almost certainly: the memorable key is memorable BECAUSE it is used everywhere. Three failures, one key.",
          "The passphrase, built: four random words — 'copper-lantern-harbour-mitten' (no famous phrase, no personal fact, sayable, typeable). The combinations: 1,000 × 1,000 × 1,000 × 1,000 = 1,000,000,000,000 — a thousand billion, computed by the course's script. The key is in no list, and the machine's enumeration has no front row to start from.",
          "The domino and the cure: the reused key on six doors — one leak (any roof's breach) is tried at all six doors (the addresses are public), and all six fall: the mail, the bank, the vault. The cure: unique keys per door — one leak, one door — and the manager (the key ring) invents and remembers the unique keys, so the human's impossible memory is never asked.",
        ],
      },
    },
  ],

};
