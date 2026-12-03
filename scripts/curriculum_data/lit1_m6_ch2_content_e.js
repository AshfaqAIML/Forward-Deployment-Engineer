// Course 1 (lit1) — Module 6 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the locks, the ladder, and the drill, tested from naming to walking to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Say what two-factor authentication is, using the bank card's likeness.", hint: "The door needing two proofs: something the family KNOWS (the passphrase — the PIN) and something the family HAS (the app's code — the card). Two thefts, one impossible combination." },
      { q: "B2. Name the ladder's three rungs, strongest first, and one weakness of the weakest.", hint: "The security key (unphishable by hardware), the code app (the household's standard), the SMS code (the number can be stolen without the phone — the SIM swap)." },
      { q: "B3. What are the backup codes, and where are they stored?", hint: "The roof's one-time spare keys — printed (never screenshotted), folded into the backup plan's envelope, marked as spent when used, regenerated when suspected." },
    ],
    intermediate: [
      { q: "I1. The thief holds the family's mail passphrase (the phishing roof's harvest). Walk the thief's next five minutes with 2FA on — and say where the walk stops.", hint: "The passphrase typed at the mail's door; the code demanded; the app's digits missing (the phone was not stolen); the stop. The reset flow (every other door) unreachable — the second lock's whole purpose, felt." },
      { q: "I2. Compute the code space and the freshness: a six-digit code (ten choices per digit), changing every thirty seconds. How many codes per hour does one door cycle through, and why does the thief's stolen code from midnight fail at noon?", hint: "10^6 = 1,000,000 codes per thirty-second window; 3,600 ÷ 30 = 120 windows an hour — 120,000,000 fresh codes an hour. The midnight code is one of the midnight window's million — the noon window's million are different: the stolen code is dead by design." },
      { q: "I3. Why is the mail's 2FA the audit's FIRST door? Name the dependency and the thief's road through it.", hint: "Whoever holds the mail presses 'forgot password' at every other door — the resets arrive IN the mail. The thief's road: the mail's key → the bank's reset → the reset link in the mail. The master lock first." },
    ],
    challenging: [
      { q: "C1. The family member says: '2FA is pointless — the scammer just asks for the code too (modern phishing shows the code page).' Answer with the code's freshness, the real-time demand's tell, and the hardware key's unphishability.", hint: "The real-time relay is the modern scam (the thief's fake page forwards the code live) — and the defences: the unexpected code demand is the alarm (the passphrase is already stolen: change it NOW); the security key refuses the fake roof by hardware (the key checks the roof's true address); the app's join ceremony is walked from bookmarks." },
      { q: "C2. Design the family's 2FA policy as five rules, each justified — covering: the audit's order, the ladder's per-door choice, the backup codes' home, the unexpected-code rule, and the drill.", hint: "One rule per habit: the mail first (the master lock); the strongest rung each door accepts (the app minimum); the codes printed into the plan's envelope (never screenshotted); the unexpected code is the alarm (the keys change); the drill annually (the spare spent, the rotation walked)." },
      { q: "C3. Essay: the second lock as the keys' insurance — connect Chapter 1's three failures to what 2FA answers, the ladder to the audit's per-door choice, and the drill to the lockout's cost. End with the layered kit's sentence.", hint: "The leak is survivable with the second lock; the ladder's rung is chosen per door; the drill prices the lockout's cost in rehearsal. The sentence: the keys are the floor; the second lock is the insurance; the family's doors need BOTH — and the unexpected code is the alarm that says the floor was breached." },
    ],
  },

  revision: [
    "Two-factor authentication is the door needing two proofs: something the family KNOWS (the passphrase) and something the family HAS (the code app's digits, the security key, or the SMS code) — the bank card's ritual, modernised.",
    "One lock fails to the leak's arithmetic: the leaked key is tried at every door (the addresses are public — the domino). The second lock makes the leak survivable: the thief with the passphrase stands missing the phone.",
    "The ladder: the security key (the strongest — unphishable by hardware), the code app (the household's standard — six digits, fresh every thirty seconds), the SMS code (the last resort — the number can be stolen without the phone: the SIM swap).",
    "The code's arithmetic: six digits, ten choices each = 1,000,000 codes per window — and the window is thirty seconds: the stolen code from midnight is dead by noon.",
    "The turning-on ceremony: the security page from the BOOKMARK (never from a mail's 'enable now' link — the costume), the method chosen, the QR scanned by the app, the immediate code proved.",
    "The login rhythm: ask (the roof asks), read (the app shows), type (inside the clock) — the polite expiry costs one retry; the clock is a friend (the thief's code dies in it).",
    "The backup codes: the roof's one-time spare keys — printed (never screenshotted to the cloud's photos), stored in the backup plan's envelope, marked as spent when used, regenerated when suspected.",
    "The mail is the master lock: whoever holds the mail presses 'forgot password' at every other door — the audit's first door, double-locked before any other.",
    "The SIM swap is the SMS's whole flaw: the possession is the NUMBER, and numbers are administered by people who can be deceived — the app's possession is the phone itself.",
    "The unexpected code demand is the alarm: someone already holds the passphrase — the keys change NOW (the manager invents the new ones), the family is told, the door's activity checked by bookmark.",
    "The drill: the lost phone rehearsed — the backup code spent, the app re-joined on the second device, the codes rotated and re-printed — thirty minutes, calm: the rehearsal is the routine's rehearsal.",
    "The 2FA audit continues Chapter 1's key page: every door's second column (the rung — key, app, SMS, none), the mail's row first, the SMS rungs priced, the no-2FA doors honestly marked.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the FDE's credentials carry hardware second factors (the security keys — the deployment accounts' YubiKeys) because the FDE's roofs are the phishers' prime targets (the production access), and the break-glass procedure (the sealed backup codes, the drill rehearsed) is the runbook's first page. The chapter's drill is the on-call rotation's rehearsal, at household scale.",
    "Programming: the programmer's 2FA is on every roof that holds code (the repository, the cloud console, the package publisher) — because a leaked token publishes to the world. The security key signs the releases (the hardware's unphishability), and the unexpected code demand is the token-leak alarm (the rotation run immediately).",
    "Data work: the analyst's 2FA guards the datasets' roofs, and the audit's dependency order is the data's order (the mail — the resets; the warehouse — the data; the BI tool — the views). The SIM swap's lesson is the executive's lesson (the high-profile targets get swapped first): the app is the standard, everywhere.",
    "AI: the AI tools' accounts hold the family's prompts and outputs (the unique cargo of the AI era) — and the 2FA's second lock guards them like every other door. The unexpected code demand's rule matters double where the AI tool's account holds the family's work history (the leak's confession, acted on).",
    "Your next step in this course: the doors are double-locked — Chapter 3 teaches the attacks the locks face: the scams' anatomy (the four moves), the phishing's costumes (the link's true address, grown), the malware's doors (the attachments, the fake buttons), and the guards (the updates, the backups, the calm refusal) — plus the honest morning-after (if a door was opened).",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The sentence: two-factor authentication is the door that needs two proofs — something the family KNOWS (the passphrase: the PIN) and something the family HAS (the code app's digits or the security key: the card).",
        "The thefts each lock answers: the knowledge is stolen by LEAK (the phishing roof's harvest, the breached shop's file — Chapter 1's leaks); the possession is stolen by THEFT (the lost phone, the bag). A thief with one theft holds one lock's key — and the door needs both: two small thefts, one impossible combination.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The ladder, strongest first: the SECURITY KEY — the small USB/NFC stick that proves its presence by hardware: unphishable by design (the fake roof cannot extract what the key checks cryptographically). The CODE APP — the phone's six digits, fresh every thirty seconds: the household's standard (strong, simple, no extra hardware). The SMS CODE — the text message's digits: the last resort.",
        "The weakest's weakness: the SMS's possession is the phone NUMBER, and the number is administered by people who can be deceived — the SIM swap (the thief's story moves the number to the thief's device, and the texts arrive at the thief's hand). The app's possession is the phone itself and its joined app: no phone company in the chain.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The backup codes: the roof's one-time spare keys, shown when 2FA is turned on — each code works once, in place of the app's digits, on the day the phone is lost.",
        "The storage: PRINTED on paper (never screenshotted — the screenshot travels: the photo cloud syncs and backs it up, the leak's road), folded into the backup plan's envelope (Module 4 Ch7's page — the spares live with the plan), marked as spent when used (each code once), and regenerated when the set is spent or suspected.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The thief's five minutes, walked: the leaked passphrase typed at the mail's door (the first lock's key turns); the roof's second page: 'enter the code from your app'; the thief's hands hold no app, no phone, no backup codes — the page waits; the wait fails; the thief tries the reset flow ('forgot password') — and the reset arrives IN the mail, whose second lock demands... the app's code. The walk stops at the second lock, twice.",
        "Where it stops, and what it means: the thief holds ONE theft (the knowledge) and the door needs TWO (the possession too). The household's morning is unchanged; the thief's morning is a failure; and the reset flow — the master lock's whole danger — is unreachable behind the same second lock. The leak is survivable: the chapter's argument, walked.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The code space: six digits, ten choices each: 10^6 = 1,000,000 codes per thirty-second window.",
        "The freshness arithmetic: an hour is 3,600 seconds = 120 thirty-second windows; 120 × 1,000,000 = 120,000,000 fresh codes an hour. The door's code space is not one million codes — it is one million codes, ROLLED every thirty seconds.",
        "The midnight code's fate: the thief's stolen code belonged to the midnight window (one specific million); the noon window's million are entirely different — the midnight code is not in the noon space at all. The clock is the second freshness lock: the thief must use the stolen code inside its thirty seconds AND at the right door — the relay's latency alone kills it.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The dependency: the mail is the master because every roof's 'forgot password' delivers to the mail's address — the reset links arrive IN the mail. The thief holding the mail's key does not need any other key: they walk to each roof, press 'forgot password', and collect the resets from the family's inbox.",
        "The thief's road through it: the mail's key (the phishing harvest) → the bank's login page → 'forgot password' → the reset link arrives in the family's mail → the thief opens it (they hold the mail) → the bank's password reset → the money's door. The bank's own 2FA is bypassed ENTIRELY when the reset flows through an unlocked mail — the second lock on the bank is worthless while the mail is single-locked.",
        "The audit's first rule, earned: the mail is double-locked FIRST (the master lock), because the dependency runs through it — and the reset flow's own second factors (some roofs demand the app even for resets) are the second line. The order is the dependency's order, and the dependency starts at the mail.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The modern scam, conceded first: the real-time relay phishing IS real — the thief's fake login page relays the family's passphrase to the true roof, the true roof demands the code, the fake page asks the family for it, the thief relays it live, and the door opens. The old '2FA defeats phishing' was true of the lazy phishing; the relay is the grown form, and the family's awareness of it is not paranoia — it is currency.",
        "The defences, named by layer: the UNEXPECTED code demand is the alarm — the code arriving when the family is not logging in means someone is logging in WITH the family's passphrase (the leak's confession): the keys change NOW, the family told, the activity checked. The BOOKMARK route defeats the relay's front half (the fake page is reached only through the family's own clicks — the bookmarked roof is the true roof). And the SECURITY KEY defeats the relay entirely: the key signs the roof's TRUE address cryptographically — the fake roof's request is refused by the hardware, no matter how perfect the costume.",
        "The rebuilt model: 2FA is not 'unphishable' as a slogan — it is LAYERED: the app's code raises the thief's cost (the real-time relay needed), the unexpected-code alarm shortens the relay's life (the keys rotate under it), the bookmark habit removes the relay's doorway, and the security key removes it entirely. The family's answer to the relay: the layers, kept, and the alarm obeyed.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Rule one — the audit's order: the mail first, the bank second, the vault third, the rest by stakes — every important door double-locked. (Reason: the dependency — the mail's key resets every other door; the order is the dependency's order.)",
        "Rule two — the ladder's per-door choice: the strongest rung each door ACCEPTS (the security key where offered and the stakes demand; the app as the household's standard; the SMS only where nothing else exists — the weakness named at each acceptance). (Reason: the second lock is the roof's offer and the family's choice — the ladder makes the choice honest.)",
        "Rule three — the backup codes' home: printed, in the backup plan's envelope, marked as spent when used, regenerated when suspected — never screenshotted, never mailed, never drafted. (Reason: the spares are keys, and keys travel badly — the paper in the calm place is the 3-2-1's cousin.)",
        "Rule four — the unexpected code is the alarm: the code demand the family did not trigger is never approved — the keys change now, the family told, the activity checked by bookmark. (Reason: the demand is the leaked passphrase's confession — the second lock working, and the leak's only remaining move.)",
        "Rule five — the drill: annually (or at the odd quarters' hour) the lost phone is rehearsed — the spare spent, the app re-joined, the codes rotated. (Reason: the lockout is the second lock's cost, and the rehearsal prices it into a routine — the calm is bought before the crisis.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The insurance, per failure: Chapter 1's three failures were guessable, leaked, reused — and the passphrase craft answered all three. What the craft could not answer: the LEAK that has not happened yet (the future breach, the future phishing) — the key that will be stolen tomorrow. The second lock is exactly that answer: the leaked key of tomorrow opens nothing today, because the door demands the phone. The insurance does not prevent the theft; it makes the theft insufficient.",
        "The ladder, as the audit's per-door choice: the doors are not equal (the mail is the master; the bank is the money; the small shop's roof is a receipt) — and the ladder lets the family match the lock to the stakes: the security key for the highest doors, the app everywhere, the SMS priced and accepted only where nothing else exists. The audit's second column is the ladder, applied door by door.",
        "The drill, as the lockout's price: the second lock's cost is honest — the family can be locked out of its own doors (the lost phone), and the cost is real. The drill pays the cost in rehearsal (thirty minutes, calm, the envelope) so the crisis pays it in routine (the same thirty minutes, sequenced by the plan). The un-drilled household pays the cost in panic — the drill is the panic, pre-spent.",
        "The kit's sentence, as the ending: the keys are the floor (Chapter 1); the second lock is the floor's insurance (this chapter); the scams are the attacks the floor and insurance face (Chapter 3); the details are what the doors protect (Chapter 4); the patches are the walls' maintenance (Chapter 5). The layered sentence: one door, one key, one second lock — and the unexpected code is the alarm that says the floor was breached. The family's doors now need both thefts at once, and the kit's next chapters arm the family for the thefts that do not need keys at all.",
      ],
    },
  ],

};
