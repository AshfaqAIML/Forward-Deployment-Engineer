// Course 1 (lit1) — Module 6 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter, and they are the locks and the ladder. The first is the two locks — knowing and having, the login's four steps, the million-code arithmetic, and the mail's master-lock rule. The second is the ladder — the second locks ranked (the key, the app, the SMS) with the backup codes and the drill beside.",
    figures: [
      { number: "Figure 6.3", ref: "Lesson 1", note: "The two locks: what the family KNOWS (the passphrase — stolen by leak) and what the family HAS (the app's six digits — fresh every thirty seconds, not phishable); the login's four steps and the arithmetic (1,000,000 codes, reset every thirty seconds); the mail's master-lock rule beneath (whoever holds the mail resets every other door)." },
      { number: "Figure 6.4", ref: "Lesson 2", note: "The 2FA ladder: the security key (the strongest — unphishable by design), the code app (the household's standard — the six digits and their clock), the SMS code (the last resort — the SIM swap's weakness named); the backup codes' panel (the spare key, printed, stored with the plan) and the lost-phone drill beside." },
    ],
    tables: [
      "One table supports this chapter: the 2FA audit in Guided practice (the door / the rung / the codes printed / the mail first) — Chapter 1's key page gaining its second column.",
    ],
  },

  practical: [
    "Turn 2FA on for the family's MAIL this week, by the ceremony (the bookmarked security page, the app joined, the immediate code proved) — the master lock first, always.",
    "Walk the login rhythm for a week (ask, read, type) until the thirty-second clock is a friend — and meet one polite expiry calmly (the retry is free).",
    "Print every turned-on door's backup codes into the backup plan's envelope (paper, never screenshots) — the spares stored with the plan, marked as spent when used.",
    "Place every door on the ladder (the key, the app, the SMS, none) in the audit's second column — and move one SMS-rung door up to the app where the roof offers it.",
    "Run the lost-phone drill once this month (the spare spent, the app re-joined on the second device, the codes rotated) — the rehearsal that makes the real thing a routine.",
  ],

  mistakes: [
    { mistake: "Declining 2FA as a nuisance — 'the password is enough, the code is a chore'.", why: "The one-lock model's failure is the modern break-in's shape: the leaked key (not the family's fault — somebody else's breach) is tried at every door, and the doors open. The chore is ten seconds per login; the breach is the household's whole digital life.", fix: "The bank card's likeness, kept: the family has used two factors at the cash machine for decades without complaint. The code app's ten seconds is the same ritual, at every door — and the second lock is what makes Chapter 1's leaks survivable." },
    { mistake: "Keeping the backup codes as screenshots in the phone's photo cloud.", why: "The screenshots travel: the photo cloud syncs them to every device and backs them up to the cloud (the leak's road — exactly where a thief with the mail's password looks). The codes' paper home (the plan's envelope) is the calm place; the cloud's copy is the exposed one.", fix: "The paper discipline: the codes PRINTED (never screenshotted), folded into the backup plan's envelope (Module 4 Ch7's page), marked as spent when used, regenerated when suspected. The spare key lives where the plan lives." },
    { mistake: "Trusting the SMS as the strong lock — 'the text proves it's me'.", why: "The SMS's possession is the phone NUMBER, and the number can be stolen without the phone (the SIM swap — the thief's story at the phone company). The SMS is two-factor's weakest rung, and the beginner's reliance on it leaves the master lock's second bolt made of the phone company's customer service.", fix: "The ladder, kept: the app everywhere it is offered (the code lives INSIDE the phone — no phone company in the chain), the SMS accepted only where nothing else exists (the weakness named and the stakes priced). The mail's standard: the app, minimum." },
    { mistake: "Losing the phone and discovering the codes were never printed — the lockout.", why: "The second lock locks out owners and thieves alike: the lost phone takes the app's codes with it, and the un-printed backup codes mean the family is locked out of its own doors (the recovery flow's guesswork begins — exactly the scammer's favourite chaos).", fix: "The drill, run: the codes printed BEFORE the loss (the ceremony's beat), the envelope kept (the plan's page), and the rehearsal walked (the spare spent once, calmly). The printed codes are the lock's owners' manual." },
    { mistake: "Approving the code demand that the family did not trigger — 'a code appeared, I'll approve it'.", why: "The unexpected code demand is the thief ALREADY HOLDING THE PASSPHRASE (the leaked key, tried at the door): the push-approval or the SMS code arriving unrequested is the second lock WORKING — the thief at the second bolt — and the approval hands them through.", fix: "The rule, sharp: an unexpected code demand is never approved — it is read as the alarm it is ('someone has my passphrase: the keys changed NOW — the manager invents the new ones; the roof's passwords reviewed'), the family told, the door's activity checked by bookmark. The code that arrives unasked is the leak's confession." },
    { mistake: "Turning 2FA on from the mail's link — 'the roof emailed me to secure my account'.", why: "The 'enable security now!' mail is the costume (the phishing's security-flavoured cousin): the link opens the thief's roof, and the family 'enables' 2FA on the THIEF's page — handing the thief the QR (the app joined to the THIEF's code stream) and the passphrase. The security mail is the scammer's best costume because the family wants to comply.", fix: "The bookmark route, kept: every security change walked from the roof's OWN page (the shelf's bookmark — the honest roof), never from a mail's link; and the mail's 'enable now' urgency read with the checklist (Module 5 Ch4's): the costume, caught." },
  ],

  guided: [
    {
      title: "Activity 1 — The master lock, locked (20 minutes)",
      text: "Turn 2FA on for the family's MAIL, by the full ceremony: the shelf's bookmark (the honest route), the security page, the app chosen (the SMS declined by name), the QR scanned, the immediate code proved, the backup codes printed into the plan's envelope. Write the receipt: 'the master lock locked: the app joined, the codes printed, the envelope stored.' The activity is done when the second column's first row is written.",
    },
    {
      title: "Activity 2 — The rhythm, built (10 minutes)",
      text: "Log in three times by the rhythm (ask, read, type), the third faster than the first; meet one polite expiry deliberately (read at the clock's end, retry with the fresh digits) and say what it cost (nothing — one retry). Write the line: 'the clock is a friend: the thief's code dies in it; my slow read retries for free.' The activity is done when the third login needs no narration.",
    },
    {
      title: "Activity 3 — The 2FA audit (20 minutes, the chapter's artifact)",
      text: "Continue the audit in the table below: every door's row gains its second column (the rung — key, app, SMS, none), the mail's row completed FIRST, the app joined where the rung is right, the codes printed where the rung is walked. The no-2FA doors are marked honestly with their stakes priced. The table joins the key page: the household's doors, both locks named.",
      tableNote: "Table 1 — My 2FA audit (the key page's second column)",
      headers: ["The door", "2FA accepted?", "The rung", "The codes printed?", "The note"],
      widths: [20, 16, 18, 20, 26],
      rows: [
        ["(the mail — FIRST)", "(yes)", "(the app)", "(yes — the plan's envelope)", "(the master lock: locked)"],
        ["(the bank)", "(yes)", "(the app; the key offered)", "(yes)", "(the upgrade noted)"],
        ["(the school's portal)", "(SMS only)", "(the SMS — priced)", "(no — the roof's flow)", "(the app requested of the office)"],
        ["(the small shop's roof)", "(no 2FA)", "(none)", "—", "(the stakes priced; the key extra unique)"],
      ],
      tableAfter: "Read the finished table as the doors' armour map: every door's key AND its second lock, the mail's row first, the SMS rungs priced, the no-2FA doors honestly marked. The quarterly hour returns to this table with Chapter 1's (the new doors' rows, the rungs re-checked) — and the kit's first two layers are receipted on one page.",
    },
  ],

};
