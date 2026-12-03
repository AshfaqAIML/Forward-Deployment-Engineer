// Course 1 (lit1) — Module 6 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the keys, the ring, and the audit, tested from diagnosing to building to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Name the three ways weak keys fail, and one habit that answers each.", hint: "Guessable (unexpected keys — the passphrase), leaked (unique keys — the domino cut), reused (the manager's unique keys). The habits answer the failures." },
      { q: "B2. State the strength rule with the passphrase's arithmetic (four words from a 1,000-word list).", hint: "Length AND unexpectedness: 1,000^4 = 1,000,000,000,000 combinations — a thousand billion, in no list anywhere." },
      { q: "B3. What is the password manager, what are its three services, and what does the family memorise?", hint: "The key ring: it invents unique keys per door, remembers them, fills them at the doors. The family memorises ONE sentence: the master passphrase." },
    ],
    intermediate: [
      { q: "I1. Diagnose 'Fluffy2019!' with the three questions, and say which failure is the reuse domino's edge.", hint: "Guessable (the pet's name and the year are public — the profiles and the vet's records); leaked (probably — it predates the course); reused (the memorable key is the shared one). The domino's edge: the reuse — one leak, every door." },
      { q: "I2. Compute the combinations: a four-word passphrase from a 2,000-word list, versus a 6-character key from 36 common characters. Which is bigger, and what does the comparison MISS?", hint: "2,000^4 = 16,000,000,000,000 (sixteen trillion). 36^6 = 2,176,782,336 (about 2.2 billion). The passphrase is ~7,300 times bigger — and the comparison misses the LISTS: the 6-character key's space is walked front-rows-first (the patterns), while the passphrase sits in no row." },
      { q: "I3. Why are the recovery questions answered INVENTED, and where are the invented answers kept?", hint: "The questions ask for public facts (the town's speech, the profiles) — the thief's research answers them honestly. The invented answers (small passphrases) are stored IN the manager's door-entries — only the ring knows them." },
    ],
    challenging: [
      { q: "C1. The family member says: 'my keys are fine — I use a different symbol at the end for each site.' Diagnose the variations-as-disguise, and give the manager's answer.", hint: "The +1 variations are enumerated too (the leaked key tried as its neighbours at the next door): the doors share a STEM — the disguise is the reuse wearing a hat. The manager's keys are unrelated by design." },
      { q: "C2. Design the family's key policy as five rules, each justified — covering: the passphrase method, the uniqueness, the manager, the invented answers, and the shared doors.", hint: "One rule per habit: four random words for the hand-filled doors; one door one key; the ring for the rest (the master said daily, written nowhere); the recovery answers invented and stored; the shared doors' passphrase chosen at the table and changed on departures." },
      { q: "C3. Essay: the keys as the household's floor — connect the three failures to their habits, the manager to the memory's limits, the audit to the census's shape, and the keys to the module's kit (the second lock, the scams, the details). End with the floor's sentence.", hint: "The three failures, the three habits; the manager freeing the memory; the audit as the census for keys; the kit standing on the floor. The sentence: one door, one key — and one sentence to remember them all." },
    ],
  },

  revision: [
    "A password is a lock's key: the thing that proves identity to a roof that cannot see the family — the guard's guard for everything Modules 1-5 built.",
    "Weak keys fail three ways: GUESSABLE (in the thief's lists — tried first, machine-enumerated), LEAKED (taken from somebody else's breach — and tried everywhere it was reused), REUSED (one key on many doors — the domino).",
    "The strength rule: length AND unexpectedness — the four-word passphrase from a 1,000-word list holds 1,000^4 = a thousand billion combinations, in no list anywhere; 'Password123' has 13 characters and sits in the front rows.",
    "The passphrase method: four RANDOM words (no names, no dates, no famous phrases), hyphen-joined, said until it walks itself — the memory's native food, the machine's no-pattern.",
    "The reuse domino: one key on six doors, one leak — six doors fall. The unique key cuts it: one leak, one door. The cure's tool is the manager.",
    "The password manager is the key ring: it INVENTS unique keys per door, REMEMBERS them all, and FILLS them at the doors (the extension offering keys only at the roofs they belong to).",
    "The master passphrase: the ONE memorised sentence (four-plus random words, said daily, written nowhere — never stored inside the ring it opens).",
    "The ring's backup: the manager's export printed and stored with the backup plan (Module 4 Ch7's page) — the paper copy of the keys.",
    "The recovery questions are answered INVENTED (small passphrases stored in the ring) — the true answers are public facts, and the truthful answer is a second key, published.",
    "The four habits: never share a key (the shared doors get shared passphrases chosen at the table); change on suspicion (the breach notice verified by bookmark first); invent the recovery answers; the one sentence written nowhere.",
    "The audit: every door listed, the three questions asked, the failing keys replaced — the notebook's key page, revisited quarterly. The forgotten doors are the leak's favourite rooms.",
    "The keys are the module's floor: the second lock (Chapter 2) makes leaks survivable, the scams chapter (Chapter 3) names the key-catchers, and every layer above assumes strong, unique, ringed keys.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's credentials are the chapter's craft at professional scale — the deployment's service keys are machine-generated, unique per environment, stored in the team's manager (the shared vault, not the chat), and rotated on suspicion (the leaver's keys retired the day they leave). The audit is the credentials review, and the reuse domino is how one leaked staging key becomes a production incident.",
    "Programming: the programmer's keys are the manager's keys (the API tokens, the signing keys — invented, unique, ringed), the secrets NEVER in the code (the repository is a leak waiting to be indexed), and the recovery answers invented where the platforms demand them. The passphrase method is the maintainer's master password for the password-protected everything.",
    "Data work: the analyst's credentials guard the datasets — the census of doors (which roofs hold client data?), the three questions per key, and the manager's ring for the dozens. The domino's lesson is the data breach's lesson: one leaked reusable credential is the whole dataset's door.",
    "AI: the AI tools are doors too — the accounts hold the family's prompts and outputs (Chapter 1 of this module's craft applies), and the AI-era keys are unique and ringed like every other. The invented answers matter double where the AI tool's recovery flow asks the family's history (the profiles leak it).",
    "Your next step in this course: the keys are strong and ringed — Chapter 2 adds the SECOND lock: two-factor authentication (the code app's six digits, the backup codes, the lost-phone drill) — the doors that stay shut when a key leaks. Then the scams' anatomy (Chapter 3), the details' ladder (Chapter 4), the patches (Chapter 5), the tools (Chapter 6), and the terminal (Chapter 7).",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The three failures: GUESSABLE — the key sits in the thief's lists (the dictionary, the birthdays, the patterns) and the machine tries those first; LEAKED — the key was taken from a breach elsewhere and circulates; REUSED — the same key on many doors, so one leak opens all of them.",
        "The habits that answer them: the passphrase (four random words — unexpected, in no list) defeats the guesser; the unique keys (one door, one key) contain the leaks; and the manager makes the uniqueness effortless (it invents and remembers what human memory cannot).",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The rule: length AND unexpectedness — a key must be long (the combinations multiply with every added choice) and random (absent from every list the machine walks front-rows-first).",
        "The arithmetic: four words chosen from a 1,000-word list give 1,000 × 1,000 × 1,000 × 1,000 = 1,000^4 = 1,000,000,000,000 — a thousand billion combinations, computed by the course's script. The passphrase is in NO list (four strangers, no pattern), so the machine's front-rows shortcut finds nothing: the full thousand billion stands between the thief and the door.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The manager is the key ring: a program that INVENTS a unique strong key per door (the machine's randomness), REMEMBERS them all (the encrypted ledger), and FILLS them at the doors (the browser's extension offers the right key at the right roof — and stays silent at the lookalike roofs: the phishing's quiet guard).",
        "The family memorises ONE thing: the master passphrase — the four-plus random word sentence that unlocks the ring, said daily, written nowhere, never stored inside the ring it opens.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "GUESSABLE — yes: 'Fluffy2019!' is built from public facts (the pet's name — the profiles, the vet's records, the holiday cards; the year — the adoption's posts), and the pattern (name+year+symbol) is a tried row in every enumeration.",
        "LEAKED — probably, and unverifiable: the key predates the course, has lived on unknown roofs, and any one of them may have leaked it.",
        "REUSED — the telling one: the key is memorable BECAUSE it serves multiple doors (the memorable key is the shared one by nature).",
        "The domino's edge: the REUSE — the guessable and the leaked are the key's risks; the reuse is what MULTIPLIES them (one leak, every door). The unique keys are what cut the chain: the diagnosis's remedy, not just its verdict.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The computation: the four-word passphrase from a 2,000-word list: 2,000 × 2,000 × 2,000 × 2,000 = 2,000^4 = 16,000,000,000,000 — sixteen trillion. The 6-character key from 36 common characters: 36^6 = 2,176,782,336 — about 2.2 billion.",
        "The comparison: the passphrase's space is roughly 16,000,000,000,000 ÷ 2,176,782,336 ≈ 7,350 times bigger.",
        "What the comparison MISSES: the machine does not walk either space uniformly — it walks the LISTS first (the dictionary, the patterns, the name+year rows). The 6-character key's space contains the front rows (the common patterns are IN it); the passphrase's space contains no rows at all (four random words make no pattern). So the honest statement is stronger than the ratio: the passphrase's combinations are not just more — they are UNREACHABLE by the shortcut the small key's space offers.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The invention, and why: the recovery questions ask for PUBLIC facts — the first school (the relatives' stories, the town's records), the mother's maiden name (the family tree, the profiles), the first pet (the photographs' captions). The thief's research answers them honestly in minutes: the truthful answer is a second key, published in advance.",
        "The invented answers: small passphrases ('green-teapot-1974' — two random words and a number), built by the passphrase's method, stored in the manager's door-entry beside the door's key. Only the ring knows them; the research finds nothing.",
        "Where they are kept: IN the manager (the door's entry notes: 'recovery: first school = green-teapot-1974') — the ring remembers what the family would forget, and the recovery flow's answers travel with the door's key. The side door is bricked, and the brick is labelled.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The disguise, diagnosed: 'a different symbol at the end for each site' means the doors share a STEM ('Fluffy2019' everywhere; '!', '#', '&' at the tips). The thief's machine enumerates the stems' neighbours too: the leaked 'Fluffy2019!' is tried as 'Fluffy2019#', 'Fluffy2019&', and the capitalisation games at every other door — the variations are the reuse wearing a hat, and the hat is in the lists.",
        "Why the disguise fails precisely: the leak reveals the STEM (the pattern), not just the key — and the pattern is what the enumeration walks. The family believes the doors have different keys; the machine knows they are one idea, spelled eleven ways.",
        "The manager's answer: the invented keys are unrelated BY DESIGN — 20 characters of generated noise per door, no shared stem, no +1s, no pattern for the enumeration to follow. One leak stays one door, and the family's memory is never asked for the noise. The disguise retires; the ring takes the shift.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the passphrase method: every key the family's HANDS must fill (the appliances, the TV, the guest wifi) is four random words, chosen by dice or book, never from the family's facts. (Reason: the memory keeps sentences; the lists hold patterns — the passphrase feeds one and starves the other.)",
        "Rule two — the uniqueness: one door, one key — no stems, no +1s, no shared passports between doors. (Reason: the domino — the reuse is how one leak becomes a street.)",
        "Rule three — the manager: every door the BROWSER fills lives in the ring (the generated keys, the extension filling, the lookalike roofs refused silently); the master passphrase is said daily and written nowhere. (Reason: the human memory cannot hold the uniqueness — the ring is the only way the habit survives.)",
        "Rule four — the invented answers: every recovery question is answered with a small passphrase, stored in the ring's door-entry. (Reason: the questions ask for public facts — the truthful answer is a published key.)",
        "Rule five — the shared doors: the household's shared roofs get one shared passphrase, chosen at the table (every member saying it), changed the week anyone leaves the house; the personal doors never share. (Reason: the never-share rule is about the ROADS, not the kitchen table — and the departing key is the leak the family can foresee.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The three failures, as the habits' parents: the guessable key is defeated by the passphrase's unexpectedness (four random words — the arithmetic's thousand billion); the leaked key is contained by the uniqueness (one door, one key — the leak stays a door); the reused key is eliminated by the manager (the ring invents what the memory cannot hold). The three failures are not three problems but one habit-chain — and the craft breaks every link.",
        "The manager, as the memory's answer: the uniqueness habit is impossible for human memory (six unique 20-character keys — nobody holds that), and that impossibility is WHY the reuse habit exists. The manager removes the impossibility: the family memorises one sentence and the ring remembers the dozens. The tool does not just help the habit; it makes the habit possible.",
        "The audit, as the census for keys: Module 4 Chapter 1's census listed the family's files ('what exists, what lives ONLY here?'); the key audit asks the keys' version of the same questions ('which doors exist, which keys guard them, what fails the three questions?'). The same table shape, the same quarterly rhythm, the same lesson: protect what exists, where it exists — the doors named, the keys measured, the weak replaced. The two audits together are the household's ground truth.",
        "The kit, standing on the floor: Chapter 2's second lock (two-factor) makes a leaked key survivable (the door needs the second lock the thief lacks); Chapter 3's scam anatomy names the key-catchers (the phishing doors the costume read refuses); Chapter 4's ladder guards the details the recovery questions would leak. Every layer assumes the floor: strong, unique, ringed keys — because a weak reused key undermines them all (the second lock's door still needs the first lock's key; the scam's refusal is worthless if the key was leaked before the scam arrived).",
        "The floor's sentence: one door, one key — and one sentence to remember them all. The audit named the doors; the ring holds the keys; the family memorises the sentence. The floor is laid, and the module's kit stands on it.",
      ],
    },
  ],

};
