// Course 1 (lit1) — Module 6 Chapter 2 content, part A.
// Chapter: "Understanding Two-Factor Authentication" (Module 6 —
// Digital Safety and Productivity). Chapter 2 of 7 — the second lock.
// Arithmetic in scripts/lit1_m6_math_check.py (code space, windows).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Digital Safety and Productivity",
    chapter: "Understanding Two-Factor Authentication",
    coverTitle: "Understanding Two-Factor Authentication",
    coverMeta: [
      "Module 6 — Digital Safety and Productivity · Chapter 2 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's keys and ring — now the second lock per door",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 6, Chapter 2: Understanding two-factor authentication · FDE Academy",
    intro: {
      para: "Chapter 1 gave every door a strong, unique key — and one honest fact remains: a key can still leak (the phishing roof, the breached shop, the shoulder-watched checkout). This chapter adds the second lock: two-factor authentication (2FA) — the door that needs something the family KNOWS (the passphrase) AND something the family HAS (the code app's six digits, fresh every thirty seconds). The thief with the leaked key still stands outside: the second lock's whole purpose is to make the leak survivable.",
      para: "The chapter's arithmetic is small and mighty: the code is six digits — ten choices each, a million combinations — and the code CHANGES every thirty seconds, so yesterday's stolen code is worthless and today's expires before the thief's coffee cools. The lesson's audit is Chapter 1's audit continued: the same doors, now given second locks — the mail FIRST (whoever holds the mail presses 'forgot password' on every other door: the master lock), the bank second, the rest in turn. And the chapter's drill is the lost phone rehearsed: the backup codes (the roof's spare key) used once, calmly, while the stakes are a rehearsal.",
      para2: "The syllabus's emphasis holds: the 2FA is taught as facts to act on (the audit's doors, the settings walked, the codes printed) — not as fear. The course's cross-references ride: the costume read (Module 5 Ch4) guards the 'turn on 2FA NOW!' phishing mail; the backup codes are stored by Module 4 Ch7's discipline (printed, with the plan); and Chapter 3's scams are what the second lock quietly defeats.",
      para3: "Three lessons carry the chapter. Lesson 1 names the locks: what 2FA is, why one lock fails, the second factors, and the mail's master-lock rule. Lesson 2 walks the craft: the settings, the code app's flow, the SMS's weakness, and the backup codes. Lesson 3 runs the audit and the drill: the doors' second locks, the lost-phone rehearsal, and the module's road.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The second lock's vocabulary — two-factor, the code app, the backup codes, the SIM swap — is the language of every account's security page; the audit makes it the family's.",
    workedIntro: "The worked examples walk the craft: 2FA turned on for one account; the login with both locks; and the lost-phone drill — the rehearsal that makes the real thing a routine.",
  },

  objectives: [
    "Say what two-factor authentication is — the door that needs something the family KNOWS and something the family HAS — and say which leak each lock answers.",
    "Explain why one lock fails: the leaked key is tried at every door — and the second lock is what makes the leak survivable.",
    "Name the second factors' ladder — the security key (strongest), the code app (the household's standard), the SMS code (the last resort) — and say why the SMS is weaker.",
    "Turn 2FA on for one account: the security page walked, the app joined (the scanning ceremony), the codes confirmed.",
    "Log in with both locks: the passphrase typed, the code read from the app inside its thirty seconds, the door opened.",
    "Print and store the backup codes with the backup plan (Module 4 Ch7's page) — the spare key for the lost phone.",
    "Run the family's 2FA audit: the mail's door first (the master lock), the bank second, the rest in turn — every important door given two locks.",
  ],

  familiar: {
    paras: [
      "The town's bank card is the oldest two-factor lesson in the world: the card is something the family HAS, the PIN is something the family KNOWS — and the thief who steals the card alone stands at the machine knowing nothing (the card is plastic without the PIN), while the thief who overhears the PIN alone has nothing to feed it into. Two factors, two different thefts — and the door opens only to a thief who managed BOTH thefts at once. The bank has run this ritual for decades because it works: the double lock turns two small thefts into one impossible combination.",
      "Now the door code, because the second factor's freshness is the modern half of the lesson: the office's side door has a keypad whose code changes EVERY MORNING (the cleaner's sheet printed daily, yesterday's code worthless by lunch). The stolen code from Monday opens nothing on Tuesday — the thief's notebook full of old codes is a notebook of scratch paper. The morning-changing code is the machine's invention (the code app's thirty seconds), and its whole point is the same: the stolen answer expires before it can be spent.",
      "And one likeness for the backup codes: the bank's safe-deposit box needs the key AND the passport — and the bank keeps a sealed envelope (the customer's spare key, deposited at sign-up) for the day the key is lost. The envelope IS the backup: the loss is survivable because the spare was planned while nothing was lost. The family's backup codes are that envelope — planned in the calm, spent in the crisis.",
    ],
    transition: "We begin with the locks themselves: what the second factor is, and why one lock is never enough.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The two locks: knowing and having",
      paras: [
        "The second lock's idea is simple and old (the card and the PIN) and the lesson names it precisely: what 2FA is, which theft each lock answers, why one lock alone fails, the ladder of second factors, and the audit's first rule (the mail is the master lock).",
      ],
      concepts: [
        {
          term: "What 2FA is — the door with two locks",
          what: "Two-factor authentication is the door that needs TWO proofs: something the family KNOWS (the passphrase — Chapter 1's craft) and something the family HAS (the phone's code app, the security key on the ring, the SMS's code). The roof asks for both, in turn: the passphrase typed, then the code requested, then the code given. The two proofs are of different KINDS on purpose: the knowledge can be copied (a leaked key travels); the possession cannot be copied by phishing alone (the thief needs the physical thing — the phone, the key — in hand).",
          why: "Because the two kinds answer two different thefts: the knowledge is stolen by LEAK (the phishing roof, the breached shop — Chapter 1's leaks), the possession is stolen by THEFT (the lost phone, the bag). A thief with one theft holds one lock's key — and the door needs both. The beginner's model ('the password protects my account') is half a model; the family's model is the bank card's: two factors, two thefts, one impossible combination.",
          how: "Name the family's two factors, once: what the family KNOWS (the ring's passphrase for the door) and what the family HAS (the phone with the code app — the possession named precisely). The naming is the audit's first beat (Lesson 3).",
          where: "Every door the family turns 2FA on; the login's every second step.",
          connects: "Chapter 1's passphrase is the first lock's craft; the code app is the second lock's tool; and Chapter 3's scams are the thief's attempts at the first lock.",
        },
        {
          term: "Why one lock fails — the leak, tried everywhere",
          what: "One lock alone fails to the leak's arithmetic: the leaked key is tried at every door the family owns (the addresses are public — Chapter 1's domino), and the phishing roof harvests keys as they are typed. The second lock's whole purpose: the leak SURVIVABLE — the thief with the passphrase stands at the door missing the code (the phone), and the code's freshness (thirty seconds) means even a stolen code is spent or dead. The second lock does not prevent the first theft; it makes the first theft insufficient.",
          why: "Because the one-lock model's failure is the modern break-in's shape: the family's key leaked on a small shop's breach (not the family's fault), tried everywhere (the domino), and the mail's door — the master — falls to a key the family never misused. The second lock is the apology the roof makes for its own breaches: 'our leak cannot open your door alone.' The audit (Lesson 3) is the family accepting the apology, door by door.",
          how: "Walk the leak's fate, twice: with one lock (the leaked key tried at the mail — the door opens: the whole household's reset flow exposed) and with two (the leaked key tried — the code demanded — the thief stops: the phone was not stolen). The comparison, drawn once, is the chapter's argument.",
          where: "Every leaked key; every phishing harvest; the audit's every door.",
          connects: "Chapter 1's domino is the leak's spread; the second lock is the spread's stop; and Chapter 3's scams are the leak's roads (the key-catchers).",
        },
        {
          term: "The second factors' ladder — key, app, SMS",
          what: "The second locks come in three strengths. The SECURITY KEY (the small USB/NFC stick — the strongest: the key proves its presence by hardware, unphishable by design — the thief's fake roof cannot extract it). The CODE APP (the phone's six digits, fresh every thirty seconds — the household's standard: strong, simple, no extra hardware). The SMS CODE (the text message's code — the last resort: weaker because the phone NUMBER can be stolen — the 'SIM swap' trick, where the thief convinces the phone company to move the number to their device — and the SMS rides the same roads as the scams). The ladder's rule: the security key where the stakes are highest; the app everywhere; the SMS only where nothing else exists.",
          why: "Because the ladder is the audit's shopping list: the doors get the strongest second lock they accept, and the SMS's weakness is named so the family knows WHY the app is preferred (the SIM swap is the SMS's whole flaw — the number is the possession, and the number can be stolen without the phone). The beginner's 'I get texts, I'm fine' is honest but half-informed; the family's standard is the app.",
          how: "Place the family's doors on the ladder, aloud: the mail (the app — or the key, if the stakes demand), the bank (the app; the bank's own key offer taken where offered), the rest (the app). The SMS accepted only where no app exists — and the weakness named at each acceptance.",
          where: "Every door's security settings; the ladder's choice per door.",
          connects: "Chapter 1's manager and the code app are the phone's two tools; and the security key is Chapter 1's ring's hardware cousin.",
        },
        {
          term: "The mail is the master lock — the audit's first rule",
          what: "The audit's first rule: the MAIL gets two locks FIRST, because the mail is the master — whoever holds the family's mail presses 'forgot password' at EVERY other door and receives the reset links. The thief with the mail's key does not need the other keys: the resets come to them. The audit's order: the mail, then the bank, then the vault, then the rest — and the mail's 2FA is the one lock the household checks quarterly (with the hour) before any other.",
          why: "Because the master lock's insight reorders the whole audit: the beginner protects the bank first (the money's door) and misses that the mail is the keyring of resets (the bank's door can be opened THROUGH the mail). The family's order is the dependency's order: the door that resets all doors is the first door double-locked.",
          how: "Say the dependency aloud once: 'the thief with my mail presses forgot-password at my bank — the reset arrives in my mail — the thief walks in.' Then the order named: 'the mail first, always.' The household's 2FA audit (Lesson 3) starts at the mail and never skips it.",
          where: "The mail's security settings; every other door's reset flow; the audit's order.",
          connects: "Chapter 1's audit listed the doors; this lesson orders them; and the backup codes (Lesson 2) are stored with the plan — the mail's spare key beside the family's paper keys.",
        },
      ],
      figure: {
        file: "lit1_m6_ch2_fig1_twolocks.png",
        caption: "Figure 6.3 — The two locks: what the family KNOWS (the passphrase — stolen by leak) and what the family HAS (the code app's six digits, fresh every thirty seconds — not stealable by phishing alone); the login's four steps and the million-code arithmetic; the mail's master-lock rule beneath.",
        reading: [
          "Reading the picture: the two locks side by side. Lock one (teal): what the family KNOWS — the passphrase (Chapter 1's craft), stolen by leak, guess, or phishing. Lock two (orange): what the family HAS — the app's six digits, fresh every thirty seconds. The door opens to both or neither: the thief with the passphrase stands missing the phone; the thief with the phone stands missing the passphrase.",
          "Read the login flow as the everyday shape: the passphrase typed, the roof asks for the code, the app's digits read and typed inside their thirty seconds, the door opens. The arithmetic beneath: six digits, ten choices each = 1,000,000 codes — and the clock resets them every thirty seconds (the stolen code from Monday opens nothing on Tuesday).",
          "Use the red panel as the audit's first rule, learned by the dependency: whoever holds the mail presses 'forgot password' at every other door — the mail with two locks is the household's master lock, and the backup codes are printed with the backup plan.",
        ],
      },
      exercise: {
        title: "Exercise — The locks, named and placed",
        task: "Part one: say what 2FA is in one sentence (the bank card's likeness), and name which theft each lock answers. Part two: explain why the leaked key alone fails — and what the second lock changes about the leak's fate. Part three: place the family's doors on the ladder (the security key, the app, the SMS) and say why the mail is first.",
        hint: "The card and the PIN: two thefts, one impossible combination. The leak: tried everywhere — the second lock makes it insufficient. The ladder: key, app, SMS (the SIM swap's weakness); the mail first (the resets' master).",
        solution: [
          "The sentence and the thefts: two-factor authentication is the door needing something the family KNOWS (the passphrase) and something the family HAS (the phone's code or the key) — the bank card's ritual (the card and the PIN), modernised. The knowledge is stolen by LEAK (the phishing roof, the breach); the possession is stolen by THEFT (the lost phone). Two different thefts — one thief rarely manages both.",
          "The leak's fate, changed: with one lock, the leaked key is tried at every door the family owns (the addresses are public — the domino), and the doors open. With two locks, the leaked key is tried and the CODE is demanded — the thief holds knowledge without possession, and the possession cannot be phished (the fake roof cannot extract the app's digits). The leak becomes insufficient: survivable by design.",
          "The ladder and the order: the security key (the strongest — unphishable by hardware) for the highest-stakes doors that accept it; the code app (the household's standard — strong and simple) everywhere; the SMS only where nothing else exists (the number can be stolen without the phone — the SIM swap). The mail FIRST: whoever holds the mail resets every other door ('forgot password' delivers to the mail) — the master lock, double-locked before any other.",
        ],
      },
    },
  ],

};
