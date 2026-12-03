// Course 1 (lit1) — Module 6 Chapter 2 content, part B: Lesson 2
// (the craft: the settings walked, the app's flow, the backup codes)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The craft: turn it on, log in with it, print the spares",
      paras: [
        "The locks are named; this lesson walks the craft: 2FA turned on (the security page's ceremony), the code app joined (the scanning ceremony), the login with both locks (the thirty-second clock), and the backup codes printed (the spare key, stored by Module 4 Ch7's discipline).",
      ],
      concepts: [
        {
          term: "Turning 2FA on — the security page's ceremony",
          what: "The ceremony lives in every roof's security settings (the account's page: 'security', 'sign-in', 'two-step verification' — the names vary, the shape is constant). The walk: the security page opened (from the bookmarked roof — never from a mail's 'turn on 2FA now!' link: that mail IS the costume), the 2FA option found and chosen, the method picked (the code app — the ladder's standard), the roof shows a picture-code (the QR square) and the code app scans it (the app's 'add account' → the camera → the square), and the roof demands one code immediately (the proof that the join worked) — typed from the app, the door opens, the 2FA is ON.",
          why: "Because the ceremony is where the scammer's favourite mail lives ('enable security now!' — the costume): the walk from the BOOKMARK is what separates the setting from the trap. The ceremony's details also matter: the QR scan joins the app to THIS roof's code stream (each roof gets its own line in the app), and the immediate-code proof is the roof checking the family's app before trusting it — the handshake, felt once.",
          how: "Walk it once, on one door: the mail's security page (from the shelf's bookmark), the two-step option chosen, the app chosen as the method, the QR scanned by the app's add-account camera, the immediate code typed, the confirmation read. The ceremony takes five minutes and the door is double-locked for life.",
          where: "Every roof's security settings; the shelf's bookmarks (the honest route); the app's account list.",
          connects: "Chapter 1's manager extension and the code app are the phone's two tools; and Module 5 Ch4's bookmark habit is the honest route here.",
        },
        {
          term: "The login with both locks — the thirty-second clock",
          what: "The everyday login, both locks: the passphrase typed (the manager fills it), the roof asks for the code, the code app is opened, the door's line shows six digits and a spinning clock (thirty seconds — the digits CHANGE when it empties), the digits read and typed before the clock runs out, and the door opens. The clock's discipline: the code is read WHEN the roof asks (not before — the stale code fails politely and costs a retry), and the digits typed promptly (the thirty seconds are generous at typing speed).",
          why: "Because the clock is the second lock's freshness made visible: the code's million combinations (six digits, ten each) reset thirty-second by thirty-second — the thief's stolen code from Monday is dead, and the code read too early is a polite miss (retry with a fresh one). The rhythm (ask, then read, then type) is the habit that makes the clock a friend, not a stress.",
          how: "Log in twice by the rhythm: the passphrase (filled), the code requested NOW, the app opened NOW, the digits read and typed inside the clock. The second login faster than the first (the rhythm's muscle). The retry met once, calmly (the code expired mid-type — a fresh read, the door opens).",
          where: "Every login; the app's clock; the rhythm's muscle.",
          connects: "Chapter 1's manager fills the first lock (the passphrase) — the two tools working one login; and the clock's freshness is the reason the backup codes (next concept) are one-time.",
        },
        {
          term: "The backup codes — the spare key, printed",
          what: "When 2FA is turned on, the roof offers the BACKUP CODES: a list of one-time codes (each works once, instead of the app's digits) — the spare key for the day the phone is lost, drowned, or traded in. The craft: the codes are printed (paper — never screenshotted to the cloud's photos, never left in the mail's drafts), folded into the backup plan's envelope (Module 4 Ch7's page — the plan and the spares live together), and marked as spent when used (each code works once; the used one is crossed off). The codes' regeneration: new codes generated (the old ones die) whenever the set is spent or suspected.",
          why: "Because the backup codes are the difference between a lost phone's afternoon and a lost phone's crisis: without them, the family is locked out of its own doors (the second lock locked THEM out — the lock works for thieves and owners alike); with them, the lost phone is a rehearsal's errand. The paper discipline is the 3-2-1's cousin: the codes exist in exactly one calm place, not in the cloud's photos (the cloud's copies are the leak's road).",
          how: "Print one door's codes, by the book: the security page's backup codes shown; the print made (paper); the envelope's place found (the backup plan's page — 'the spares: the mail's codes'); one code crossed off as a drill (the rehearsal in Lesson 3), the marking kept. The envelope, closed.",
          where: "The backup plan's envelope; every door's security page; the quarterly hour's check.",
          connects: "Module 4 Ch7's backup plan is the envelope's home; and the drill (Lesson 3) is the codes' rehearsal.",
        },
        {
          term: "The SMS's weakness — and the SIM swap, named",
          what: "The SMS code (the text message's digits) is the ladder's last resort, and its weakness is honest: the code rides the PHONE NUMBER, and the number can be stolen without the phone — the SIM swap (the thief calls the phone company, spins a story, and has the family's number moved to THEIR device: the texts arrive at the thief's hand). The swap is the SMS's whole flaw (the possession is the number, and numbers are administered by people who can be deceived), while the app's code lives INSIDE the phone (the possession is the device and its joined app — no phone company in the chain).",
          why: "Because the beginner's 'I get texts, that's two-factor' is true and incomplete: the SMS IS two-factor (the text is something the family HAS — usually), and the SIM swap is the exception that makes the app the standard. The family that knows the weakness asks the roofs for the app's method first (most roofs offer both), accepts the SMS where nothing else exists, and never relies on the SMS for the mail (the master lock gets the app, minimum).",
          how: "Name the weakness once, at the family's own doors: the roofs' security pages checked — which offer the app, which offer only the SMS? The SMS-only doors accepted with the weakness named ('this door's second lock is the weaker one — its stakes are lower, the risk is priced'), and the app-capable doors moved up the ladder.",
          where: "The roofs' security pages; the ladder's per-door choice; the master lock's standard.",
          connects: "The code app is the ladder's standard; Chapter 3's scams include the phone company's social engineering (the swap's story); and the mail's standard is the app, minimum.",
        },
      ],
      figure: {
        file: "lit1_m6_ch2_fig2_ladder.png",
        caption: "Figure 6.4 — The 2FA ladder: the security key (the strongest — unphishable by design), the code app (the household's standard — six digits, fresh every thirty seconds), the SMS code (the last resort — the SIM swap's weakness named); the backup codes (the spare key, printed and stored) and the lost-phone drill beside.",
        reading: [
          "Reading the picture: the ladder's three rungs, strongest first. The security key (the USB stick that IS the lock — the hardware proof, unphishable); the code app (the household's standard — the six digits and their clock); the SMS (the last resort — the number can be stolen without the phone: the SIM swap's story).",
          "Read the backup codes' panel as the spare key: the roof's one-time codes, printed (never screenshotted), stored with the backup plan — the lost phone's answer, planned in the calm.",
          "Use the drill strip as the lesson's rehearsal: the phone 'lost' deliberately, the backup code used, the app re-joined, the old codes retired and fresh ones generated — walked once while calm, so the real thing is a routine.",
        ],
      },
      exercise: {
        title: "Exercise — The craft, walked",
        task: "Part one: walk the turning-on ceremony on one door (the mail — from the bookmark), naming each step (the page, the option, the QR, the immediate code). Part two: log in with both locks twice — and say the rhythm's rule (ask, then read, then type) and what a mid-type expiry costs (politely). Part three: print one door's backup codes, store them by the discipline, and say why the paper beats the screenshot.",
        hint: "The ceremony: the bookmarked security page, the option, the method, the QR scan, the immediate code. The rhythm: ask, read, type — the expiry is a polite miss. The codes: paper, the plan's envelope, one-time, marked as spent.",
        solution: [
          "The ceremony, walked: the mail's security page opened from the SHELF's bookmark (the honest route — the 'enable 2FA now!' mail from last week named as the costume it was); the two-step option chosen; the code app picked as the method; the roof's QR square scanned by the app's add-account camera (the app's new line: the mail's door); the immediate code demanded and typed (the handshake — the roof checking the family's app); the confirmation read ('two-step verification is on'). Five minutes, one door double-locked.",
          "The logins, and the rhythm: login one — the passphrase filled by the manager, the code requested, the app opened, the digits read and typed inside the clock, in. Login two — faster (the rhythm's muscle). The rule: the code is read WHEN the roof asks (the stale code fails politely — a retry with a fresh read); the mid-type expiry costs one retry, calmly — the clock is generous at typing speed.",
          "The backup codes, by the discipline: the security page's codes shown; the PRINT made (paper — never the cloud's photos: the screenshot is the leak's road); the codes folded into the backup plan's envelope (Module 4 Ch7's page — 'the spares: the mail's backup codes'); one code crossed off as the rehearsal's spend. The paper beats the screenshot because the screenshot travels (the cloud's sync, the photos' backups) and the paper stays where the plan stays — the calm place.",
        ],
      },
    },
  ],

  terminology: [
    ["two-factor authentication (2FA)", "the door needing two proofs: something the family KNOWS and something the family HAS"],
    ["the first lock", "what the family knows: the passphrase (Chapter 1's craft)"],
    ["the second lock", "what the family has: the code app's digits, the security key, or the SMS code"],
    ["code app", "the phone's app generating the door's six digits — fresh every thirty seconds"],
    ["thirty-second clock", "the code's freshness: the digits change when the clock empties — the stolen code dies"],
    ["security key", "the hardware second lock (the small USB/NFC stick) — the strongest: unphishable by design"],
    ["SMS code", "the text message's code — the ladder's last resort: the number can be stolen without the phone"],
    ["SIM swap", "the thief's trick: the family's number moved to the thief's device — the SMS's whole flaw"],
    ["backup codes", "the roof's one-time spare keys — printed, stored with the plan, marked as spent"],
    ["QR square", "the picture-code the app scans to join a roof's code stream — the joining ceremony"],
    ["security page", "the roof's settings where 2FA lives — reached from the bookmark, never from a mail's link"],
    ["the master lock", "the mail's 2FA: whoever holds the mail resets every other door — the audit's first door"],
    ["the rhythm", "the login's shape: ask (the roof asks), read (the app shows), type (inside the clock)"],
    ["the drill", "the lost phone rehearsed: the backup code used, the app re-joined, the codes regenerated"],
    ["the ladder's rule", "the strongest second lock the door accepts — the key, the app, the SMS in that order"],
  ],

};
