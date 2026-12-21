# Understanding Two-Factor Authentication

> **Computer Literacy and Digital Fundamentals**
> **Module 6 — Digital Safety and Productivity**
> Module 6 — Digital Safety and Productivity · Chapter 2 of 7
> Learner: absolute beginner — very easy English throughout
> Builds on: Chapter 1's keys and ring — now the second lock per door
> Date: 2 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

- Say what two-factor authentication is — the door that needs something the family KNOWS and something the family HAS — and say which leak each lock answers.
- Explain why one lock fails: the leaked key is tried at every door — and the second lock is what makes the leak survivable.
- Name the second factors' ladder — the security key (strongest), the code app (the household's standard), the SMS code (the last resort) — and say why the SMS is weaker.
- Turn 2FA on for one account: the security page walked, the app joined (the scanning ceremony), the codes confirmed.
- Log in with both locks: the passphrase typed, the code read from the app inside its thirty seconds, the door opened.
- Print and store the backup codes with the backup plan (Module 4 Ch7's page) — the spare key for the lost phone.
- Run the family's 2FA audit: the mail's door first (the master lock), the bank second, the rest in turn — every important door given two locks.

## Introduction

The chapter's arithmetic is small and mighty: the code is six digits — ten choices each, a million combinations — and the code CHANGES every thirty seconds, so yesterday's stolen code is worthless and today's expires before the thief's coffee cools. The lesson's audit is Chapter 1's audit continued: the same doors, now given second locks — the mail FIRST (whoever holds the mail presses 'forgot password' on every other door: the master lock), the bank second, the rest in turn. And the chapter's drill is the lost phone rehearsed: the backup codes (the roof's spare key) used once, calmly, while the stakes are a rehearsal.

## Starting from something familiar

The town's bank card is the oldest two-factor lesson in the world: the card is something the family HAS, the PIN is something the family KNOWS — and the thief who steals the card alone stands at the machine knowing nothing (the card is plastic without the PIN), while the thief who overhears the PIN alone has nothing to feed it into. Two factors, two different thefts — and the door opens only to a thief who managed BOTH thefts at once. The bank has run this ritual for decades because it works: the double lock turns two small thefts into one impossible combination.

Now the door code, because the second factor's freshness is the modern half of the lesson: the office's side door has a keypad whose code changes EVERY MORNING (the cleaner's sheet printed daily, yesterday's code worthless by lunch). The stolen code from Monday opens nothing on Tuesday — the thief's notebook full of old codes is a notebook of scratch paper. The morning-changing code is the machine's invention (the code app's thirty seconds), and its whole point is the same: the stolen answer expires before it can be spent.

And one likeness for the backup codes: the bank's safe-deposit box needs the key AND the passport — and the bank keeps a sealed envelope (the customer's spare key, deposited at sign-up) for the day the key is lost. The envelope IS the backup: the loss is survivable because the spare was planned while nothing was lost. The family's backup codes are that envelope — planned in the calm, spent in the crisis.

*We begin with the locks themselves: what the second factor is, and why one lock is never enough.*

## Lesson 1 — The two locks: knowing and having

The second lock's idea is simple and old (the card and the PIN) and the lesson names it precisely: what 2FA is, which theft each lock answers, why one lock alone fails, the ladder of second factors, and the audit's first rule (the mail is the master lock).

**Terms of this lesson**

**What 2FA is — the door with two locks** — Two-factor authentication is the door that needs TWO proofs: something the family KNOWS (the passphrase — Chapter 1's craft) and something the family HAS (the phone's code app, the security key on the ring, the SMS's code). The roof asks for both, in turn: the passphrase typed, then the code requested, then the code given. The two proofs are of different KINDS on purpose: the knowledge can be copied (a leaked key travels); the possession cannot be copied by phishing alone (the thief needs the physical thing — the phone, the key — in hand).

- *Why it matters*: Because the two kinds answer two different thefts: the knowledge is stolen by LEAK (the phishing roof, the breached shop — Chapter 1's leaks), the possession is stolen by THEFT (the lost phone, the bag). A thief with one theft holds one lock's key — and the door needs both. The beginner's model ('the password protects my account') is half a model; the family's model is the bank card's: two factors, two thefts, one impossible combination.
- *Where you meet it*: Every door the family turns 2FA on; the login's every second step.
- *How it works*: Name the family's two factors, once: what the family KNOWS (the ring's passphrase for the door) and what the family HAS (the phone with the code app — the possession named precisely). The naming is the audit's first beat (Lesson 3).
- *Connects to*: Chapter 1's passphrase is the first lock's craft; the code app is the second lock's tool; and Chapter 3's scams are the thief's attempts at the first lock.

**Why one lock fails — the leak, tried everywhere** — One lock alone fails to the leak's arithmetic: the leaked key is tried at every door the family owns (the addresses are public — Chapter 1's domino), and the phishing roof harvests keys as they are typed. The second lock's whole purpose: the leak SURVIVABLE — the thief with the passphrase stands at the door missing the code (the phone), and the code's freshness (thirty seconds) means even a stolen code is spent or dead. The second lock does not prevent the first theft; it makes the first theft insufficient.

- *Why it matters*: Because the one-lock model's failure is the modern break-in's shape: the family's key leaked on a small shop's breach (not the family's fault), tried everywhere (the domino), and the mail's door — the master — falls to a key the family never misused. The second lock is the apology the roof makes for its own breaches: 'our leak cannot open your door alone.' The audit (Lesson 3) is the family accepting the apology, door by door.
- *Where you meet it*: Every leaked key; every phishing harvest; the audit's every door.
- *How it works*: Walk the leak's fate, twice: with one lock (the leaked key tried at the mail — the door opens: the whole household's reset flow exposed) and with two (the leaked key tried — the code demanded — the thief stops: the phone was not stolen). The comparison, drawn once, is the chapter's argument.
- *Connects to*: Chapter 1's domino is the leak's spread; the second lock is the spread's stop; and Chapter 3's scams are the leak's roads (the key-catchers).

**The second factors' ladder — key, app, SMS** — The second locks come in three strengths. The SECURITY KEY (the small USB/NFC stick — the strongest: the key proves its presence by hardware, unphishable by design — the thief's fake roof cannot extract it). The CODE APP (the phone's six digits, fresh every thirty seconds — the household's standard: strong, simple, no extra hardware). The SMS CODE (the text message's code — the last resort: weaker because the phone NUMBER can be stolen — the 'SIM swap' trick, where the thief convinces the phone company to move the number to their device — and the SMS rides the same roads as the scams). The ladder's rule: the security key where the stakes are highest; the app everywhere; the SMS only where nothing else exists.

- *Why it matters*: Because the ladder is the audit's shopping list: the doors get the strongest second lock they accept, and the SMS's weakness is named so the family knows WHY the app is preferred (the SIM swap is the SMS's whole flaw — the number is the possession, and the number can be stolen without the phone). The beginner's 'I get texts, I'm fine' is honest but half-informed; the family's standard is the app.
- *Where you meet it*: Every door's security settings; the ladder's choice per door.
- *How it works*: Place the family's doors on the ladder, aloud: the mail (the app — or the key, if the stakes demand), the bank (the app; the bank's own key offer taken where offered), the rest (the app). The SMS accepted only where no app exists — and the weakness named at each acceptance.
- *Connects to*: Chapter 1's manager and the code app are the phone's two tools; and the security key is Chapter 1's ring's hardware cousin.

**The mail is the master lock — the audit's first rule** — The audit's first rule: the MAIL gets two locks FIRST, because the mail is the master — whoever holds the family's mail presses 'forgot password' at EVERY other door and receives the reset links. The thief with the mail's key does not need the other keys: the resets come to them. The audit's order: the mail, then the bank, then the vault, then the rest — and the mail's 2FA is the one lock the household checks quarterly (with the hour) before any other.

- *Why it matters*: Because the master lock's insight reorders the whole audit: the beginner protects the bank first (the money's door) and misses that the mail is the keyring of resets (the bank's door can be opened THROUGH the mail). The family's order is the dependency's order: the door that resets all doors is the first door double-locked.
- *Where you meet it*: The mail's security settings; every other door's reset flow; the audit's order.
- *How it works*: Say the dependency aloud once: 'the thief with my mail presses forgot-password at my bank — the reset arrives in my mail — the thief walks in.' Then the order named: 'the mail first, always.' The household's 2FA audit (Lesson 3) starts at the mail and never skips it.
- *Connects to*: Chapter 1's audit listed the doors; this lesson orders them; and the backup codes (Lesson 2) are stored with the plan — the mail's spare key beside the family's paper keys.

![Figure 6.3 — The two locks: what the family KNOWS (the passphrase — stolen by leak) and what the family HAS (the code app's six digits, fresh every thirty seconds — not stealable by phishing alone); the login's four steps and the million-code arithmetic; the mail's master-lock rule beneath.](../../../scripts/assets/lit1_m6_ch2_fig1_twolocks.png)

*Figure 6.3 — The two locks: what the family KNOWS (the passphrase — stolen by leak) and what the family HAS (the code app's six digits, fresh every thirty seconds — not stealable by phishing alone); the login's four steps and the million-code arithmetic; the mail's master-lock rule beneath.*

> **How to read this figure** — ["Reading the picture: the two locks side by side. Lock one (teal): what the family KNOWS — the passphrase (Chapter 1's craft), stolen by leak, guess, or phishing. Lock two (orange): what the family HAS — the app's six digits, fresh every thirty seconds. The door opens to both or neither: the thief with the passphrase stands missing the phone; the thief with the phone stands missing the passphrase.", "Read the login flow as the everyday shape: the passphrase typed, the roof asks for the code, the app's digits read and typed inside their thirty seconds, the door opens. The arithmetic beneath: six digits, ten choices each = 1,000,000 codes — and the clock resets them every thirty seconds (the stolen code from Monday opens nothing on Tuesday).", "Use the red panel as the audit's first rule, learned by the dependency: whoever holds the mail presses 'forgot password' at every other door — the mail with two locks is the household's master lock, and the backup codes are printed with the backup plan."]

### Exercise — The locks, named and placed

Part one: say what 2FA is in one sentence (the bank card's likeness), and name which theft each lock answers. Part two: explain why the leaked key alone fails — and what the second lock changes about the leak's fate. Part three: place the family's doors on the ladder (the security key, the app, the SMS) and say why the mail is first.

> **Hint** — The card and the PIN: two thefts, one impossible combination. The leak: tried everywhere — the second lock makes it insufficient. The ladder: key, app, SMS (the SIM swap's weakness); the mail first (the resets' master).

> **Worked solution** — ["The sentence and the thefts: two-factor authentication is the door needing something the family KNOWS (the passphrase) and something the family HAS (the phone's code or the key) — the bank card's ritual (the card and the PIN), modernised. The knowledge is stolen by LEAK (the phishing roof, the breach); the possession is stolen by THEFT (the lost phone). Two different thefts — one thief rarely manages both.", "The leak's fate, changed: with one lock, the leaked key is tried at every door the family owns (the addresses are public — the domino), and the doors open. With two locks, the leaked key is tried and the CODE is demanded — the thief holds knowledge without possession, and the possession cannot be phished (the fake roof cannot extract the app's digits). The leak becomes insufficient: survivable by design.", "The ladder and the order: the security key (the strongest — unphishable by hardware) for the highest-stakes doors that accept it; the code app (the household's standard — strong and simple) everywhere; the SMS only where nothing else exists (the number can be stolen without the phone — the SIM swap). The mail FIRST: whoever holds the mail resets every other door ('forgot password' delivers to the mail) — the master lock, double-locked before any other."]

## Lesson 2 — The craft: turn it on, log in with it, print the spares

The locks are named; this lesson walks the craft: 2FA turned on (the security page's ceremony), the code app joined (the scanning ceremony), the login with both locks (the thirty-second clock), and the backup codes printed (the spare key, stored by Module 4 Ch7's discipline).

**Terms of this lesson**

**Turning 2FA on — the security page's ceremony** — The ceremony lives in every roof's security settings (the account's page: 'security', 'sign-in', 'two-step verification' — the names vary, the shape is constant). The walk: the security page opened (from the bookmarked roof — never from a mail's 'turn on 2FA now!' link: that mail IS the costume), the 2FA option found and chosen, the method picked (the code app — the ladder's standard), the roof shows a picture-code (the QR square) and the code app scans it (the app's 'add account' → the camera → the square), and the roof demands one code immediately (the proof that the join worked) — typed from the app, the door opens, the 2FA is ON.

- *Why it matters*: Because the ceremony is where the scammer's favourite mail lives ('enable security now!' — the costume): the walk from the BOOKMARK is what separates the setting from the trap. The ceremony's details also matter: the QR scan joins the app to THIS roof's code stream (each roof gets its own line in the app), and the immediate-code proof is the roof checking the family's app before trusting it — the handshake, felt once.
- *Where you meet it*: Every roof's security settings; the shelf's bookmarks (the honest route); the app's account list.
- *How it works*: Walk it once, on one door: the mail's security page (from the shelf's bookmark), the two-step option chosen, the app chosen as the method, the QR scanned by the app's add-account camera, the immediate code typed, the confirmation read. The ceremony takes five minutes and the door is double-locked for life.
- *Connects to*: Chapter 1's manager extension and the code app are the phone's two tools; and Module 5 Ch4's bookmark habit is the honest route here.

**The login with both locks — the thirty-second clock** — The everyday login, both locks: the passphrase typed (the manager fills it), the roof asks for the code, the code app is opened, the door's line shows six digits and a spinning clock (thirty seconds — the digits CHANGE when it empties), the digits read and typed before the clock runs out, and the door opens. The clock's discipline: the code is read WHEN the roof asks (not before — the stale code fails politely and costs a retry), and the digits typed promptly (the thirty seconds are generous at typing speed).

- *Why it matters*: Because the clock is the second lock's freshness made visible: the code's million combinations (six digits, ten each) reset thirty-second by thirty-second — the thief's stolen code from Monday is dead, and the code read too early is a polite miss (retry with a fresh one). The rhythm (ask, then read, then type) is the habit that makes the clock a friend, not a stress.
- *Where you meet it*: Every login; the app's clock; the rhythm's muscle.
- *How it works*: Log in twice by the rhythm: the passphrase (filled), the code requested NOW, the app opened NOW, the digits read and typed inside the clock. The second login faster than the first (the rhythm's muscle). The retry met once, calmly (the code expired mid-type — a fresh read, the door opens).
- *Connects to*: Chapter 1's manager fills the first lock (the passphrase) — the two tools working one login; and the clock's freshness is the reason the backup codes (next concept) are one-time.

**The backup codes — the spare key, printed** — When 2FA is turned on, the roof offers the BACKUP CODES: a list of one-time codes (each works once, instead of the app's digits) — the spare key for the day the phone is lost, drowned, or traded in. The craft: the codes are printed (paper — never screenshotted to the cloud's photos, never left in the mail's drafts), folded into the backup plan's envelope (Module 4 Ch7's page — the plan and the spares live together), and marked as spent when used (each code works once; the used one is crossed off). The codes' regeneration: new codes generated (the old ones die) whenever the set is spent or suspected.

- *Why it matters*: Because the backup codes are the difference between a lost phone's afternoon and a lost phone's crisis: without them, the family is locked out of its own doors (the second lock locked THEM out — the lock works for thieves and owners alike); with them, the lost phone is a rehearsal's errand. The paper discipline is the 3-2-1's cousin: the codes exist in exactly one calm place, not in the cloud's photos (the cloud's copies are the leak's road).
- *Where you meet it*: The backup plan's envelope; every door's security page; the quarterly hour's check.
- *How it works*: Print one door's codes, by the book: the security page's backup codes shown; the print made (paper); the envelope's place found (the backup plan's page — 'the spares: the mail's codes'); one code crossed off as a drill (the rehearsal in Lesson 3), the marking kept. The envelope, closed.
- *Connects to*: Module 4 Ch7's backup plan is the envelope's home; and the drill (Lesson 3) is the codes' rehearsal.

**The SMS's weakness — and the SIM swap, named** — The SMS code (the text message's digits) is the ladder's last resort, and its weakness is honest: the code rides the PHONE NUMBER, and the number can be stolen without the phone — the SIM swap (the thief calls the phone company, spins a story, and has the family's number moved to THEIR device: the texts arrive at the thief's hand). The swap is the SMS's whole flaw (the possession is the number, and numbers are administered by people who can be deceived), while the app's code lives INSIDE the phone (the possession is the device and its joined app — no phone company in the chain).

- *Why it matters*: Because the beginner's 'I get texts, that's two-factor' is true and incomplete: the SMS IS two-factor (the text is something the family HAS — usually), and the SIM swap is the exception that makes the app the standard. The family that knows the weakness asks the roofs for the app's method first (most roofs offer both), accepts the SMS where nothing else exists, and never relies on the SMS for the mail (the master lock gets the app, minimum).
- *Where you meet it*: The roofs' security pages; the ladder's per-door choice; the master lock's standard.
- *How it works*: Name the weakness once, at the family's own doors: the roofs' security pages checked — which offer the app, which offer only the SMS? The SMS-only doors accepted with the weakness named ('this door's second lock is the weaker one — its stakes are lower, the risk is priced'), and the app-capable doors moved up the ladder.
- *Connects to*: The code app is the ladder's standard; Chapter 3's scams include the phone company's social engineering (the swap's story); and the mail's standard is the app, minimum.

![Figure 6.4 — The 2FA ladder: the security key (the strongest — unphishable by design), the code app (the household's standard — six digits, fresh every thirty seconds), the SMS code (the last resort — the SIM swap's weakness named); the backup codes (the spare key, printed and stored) and the lost-phone drill beside.](../../../scripts/assets/lit1_m6_ch2_fig2_ladder.png)

*Figure 6.4 — The 2FA ladder: the security key (the strongest — unphishable by design), the code app (the household's standard — six digits, fresh every thirty seconds), the SMS code (the last resort — the SIM swap's weakness named); the backup codes (the spare key, printed and stored) and the lost-phone drill beside.*

> **How to read this figure** — ["Reading the picture: the ladder's three rungs, strongest first. The security key (the USB stick that IS the lock — the hardware proof, unphishable); the code app (the household's standard — the six digits and their clock); the SMS (the last resort — the number can be stolen without the phone: the SIM swap's story).", "Read the backup codes' panel as the spare key: the roof's one-time codes, printed (never screenshotted), stored with the backup plan — the lost phone's answer, planned in the calm.", "Use the drill strip as the lesson's rehearsal: the phone 'lost' deliberately, the backup code used, the app re-joined, the old codes retired and fresh ones generated — walked once while calm, so the real thing is a routine."]

### Exercise — The craft, walked

Part one: walk the turning-on ceremony on one door (the mail — from the bookmark), naming each step (the page, the option, the QR, the immediate code). Part two: log in with both locks twice — and say the rhythm's rule (ask, then read, then type) and what a mid-type expiry costs (politely). Part three: print one door's backup codes, store them by the discipline, and say why the paper beats the screenshot.

> **Hint** — The ceremony: the bookmarked security page, the option, the method, the QR scan, the immediate code. The rhythm: ask, read, type — the expiry is a polite miss. The codes: paper, the plan's envelope, one-time, marked as spent.

> **Worked solution** — ["The ceremony, walked: the mail's security page opened from the SHELF's bookmark (the honest route — the 'enable 2FA now!' mail from last week named as the costume it was); the two-step option chosen; the code app picked as the method; the roof's QR square scanned by the app's add-account camera (the app's new line: the mail's door); the immediate code demanded and typed (the handshake — the roof checking the family's app); the confirmation read ('two-step verification is on'). Five minutes, one door double-locked.", "The logins, and the rhythm: login one — the passphrase filled by the manager, the code requested, the app opened, the digits read and typed inside the clock, in. Login two — faster (the rhythm's muscle). The rule: the code is read WHEN the roof asks (the stale code fails politely — a retry with a fresh read); the mid-type expiry costs one retry, calmly — the clock is generous at typing speed.", "The backup codes, by the discipline: the security page's codes shown; the PRINT made (paper — never the cloud's photos: the screenshot is the leak's road); the codes folded into the backup plan's envelope (Module 4 Ch7's page — 'the spares: the mail's backup codes'); one code crossed off as the rehearsal's spend. The paper beats the screenshot because the screenshot travels (the cloud's sync, the photos' backups) and the paper stays where the plan stays — the calm place."]

## Lesson 3 — The audit and the drill: every important door, two locks

The craft is owned; this lesson applies it as the audit (Chapter 1's doors, given second locks in order — the mail first) and the drill (the lost phone, rehearsed while calm). The lesson closes with the module's road: the scams the second lock defeats, and the kit's remaining chapters.

**Terms of this lesson**

**The 2FA audit — the doors, in dependency order** — The 2FA audit is Chapter 1's audit continued: the same doors, the second-lock question asked per door ('does this door accept 2FA? which rung — key, app, SMS?'), and the order is the dependency's: the MAIL first (the master lock — the resets' door), the BANK second (the money's door), the VAULT third (the family's copies), then the rest by stakes. The audit's output is the notebook's second column on the key page: the door's key AND its second lock, both named. The doors that accept no 2FA at all are marked honestly (the appliance's door, the small shop's roof) — their stakes priced and their keys made extra unique (the ring's strongest).

- *Why it matters*: Because the dependency order is what the beginner misses (the bank protected, the mail naked — the thief walks in through the resets), and the audit's continuation makes the two locks one conversation (the key page's two columns: the key's craft, the lock's rung). The no-2FA doors' honesty matters too: the family knows exactly which doors are single-locked and prices them (the small stakes' doors stay single-locked; the important ones are moved to roofs that offer 2FA — the migration is the audit's strongest action).
- *Where you meet it*: The notebook's key page (the second column); the quarterly hour's agenda; every roof's security page.
- *How it works*: Run the audit's second pass, one sitting: the key page's doors taken in order (the mail first), each door's security page checked from its bookmark (the 2FA option found? which rung?), the app joined where the rung is right, the codes printed, the second column written. The mail's row completed FIRST, always.
- *Connects to*: Chapter 1's audit is the first column; the backup codes are the plan's envelope; and Chapter 3's scams are what the audit's doors no longer fear (the phished key alone).

**The drill — the lost phone, rehearsed while calm** — The drill is the lost-phone rehearsal, performed deliberately: the phone declared 'lost' (honestly staged), the backup plan's envelope opened, one backup code used to log in (the spare key, spent as designed), the code app re-joined on the family's OTHER device (or the new phone's first hour rehearsed), the OLD backup codes retired and FRESH ones generated and printed (the spent codes die). The drill's product: the calm, bought in rehearsal — the real lost phone becomes an errand (an hour, sequenced by the plan) instead of a crisis (the family locked out of its own life).

- *Why it matters*: Because the second lock's cost is the lockout's risk (the lock works for owners and thieves alike: the lost phone locks the FAMILY out too), and the drill is what turns that cost into a known routine. The un-drilled household's lost-phone morning is panic (the codes never printed, the roof's recovery flow guessed at, the spare key hypothetical); the drilled household's is the envelope, the code, the re-join, the fresh print — thirty minutes, sequenced.
- *Where you meet it*: The household's calendar (annually, or at the quarterly hour's odd quarters); the backup plan's envelope; the second device.
- *How it works*: Run the drill once, fully: the declaration made; the envelope opened; the code used (the login walked with it); the app re-joined on the second device (the QR scanned — the ceremony of Lesson 2, on the new device); the fresh codes generated and printed (the old set crossed out as retired); the envelope re-closed. The receipt: 'the drill: the spare spent, the app re-joined, the codes rotated — thirty minutes, calm throughout.'
- *Connects to*: Module 4 Ch7's plan is the drill's script (the envelope, the sequence); and the drill is Chapter 1's ring-backup's sibling (the printed copies, rehearsed).

**The module's road — the scams, the details, and the kit** — The second lock is on the doors; the road continues. Chapter 3 teaches the scams, phishing, and malware — the key-catchers' anatomy (the costume read grown into the full refusal), the harmful guests' doors, and the guards (the updates, the backups, the calm). Chapter 4: the personal information (the details' ladder, the sharing checklist). Chapter 5: the safe installation and updates (the official doors, the patches). Chapter 6: the documents and productivity. Chapter 7: the command line. The second lock's place in the kit: it is what makes Chapter 1's keys forgivable (the leak survivable) and what Chapter 3's scams are built to defeat (the thief's whole craft is the first lock; the second lock is why the craft fails).

- *Why it matters*: Because the kit is layered and the layers talk: the keys (Ch1) are the floor; the second lock (this chapter) is the floor's insurance; the scams (Ch3) are the attacks the floor and the insurance face; the details (Ch4) are what the keys protect; the patches (Ch5) are the walls' maintenance; and the terminal (Ch7) is the power tool the whole kit runs on. The audit's doors are the kit's map — every chapter armours them further.
- *Where you meet it*: The next five chapters; the course's close.
- *How it works*: Preview the road by the doors: the mail's door (double-locked) meets the scam anatomy (Chapter 3) — the phishing mail that would have harvested the passphrase now meets a door that needs the phone too. One door, two chapters of armour — the kit's layering, felt.
- *Connects to*: The whole module: the kit's chapters armour the audit's doors, one layer per chapter.

### Exercise — The audit, continued; the drill, run

Part one: continue the audit — the mail, the bank, and two more doors checked for 2FA (which rung? — key, app, SMS, none) and the app joined where the rung is right, the mail first always. Part two: run the lost-phone drill fully (the backup code spent, the app re-joined on the second device, the codes rotated and re-printed) and write the drill's receipt. Part three: recite the module's road and say why the second lock makes Chapter 1's keys forgivable.

> **Hint** — The audit: the mail FIRST (the master lock), the bank second, the rung chosen per door, the second column written. The drill: the envelope, the code, the re-join, the rotation — thirty minutes, calm. The forgivable: the leaked key meets a door that needs the phone too.

> **Worked solution** — ["The audit, continued: the mail's door FIRST (the security page from the bookmark; the app joined — the QR scanned; the codes printed into the plan's envelope; the second column written: 'the mail — app rung, codes in the envelope'); the bank second (the app's rung; the bank's own security key offer noted for the family's next upgrade); two more doors (the school's portal: the SMS-only rung — the weakness named and priced; the vault: the app). The no-2FA door found (the small shop's roof): marked honestly, its stakes priced, its key made extra unique.", "The drill, run: the phone declared 'lost'; the envelope opened (the plan's page: 'the spares'); one backup code used at the mail's door (the login walked with the spare — it worked once); the app re-joined on the second device (the QR scanned — Lesson 2's ceremony, on new hardware); the mail's security page visited and the FRESH codes generated (the old set retired — the spent code's siblings die too); the fresh codes printed into the envelope; the envelope re-closed. The receipt: 'the drill: the spare spent, the re-join walked, the rotation done — thirty minutes, calm throughout. The real lost phone is now an errand.'", "The road, and the forgiveness: the road — Chapter 3's scams and malware (the key-catchers' anatomy and the harmful guests), Chapter 4's details ladder, Chapter 5's patches, Chapter 6's tools, Chapter 7's terminal. The forgiveness: Chapter 1's keys CAN leak (the phishing roof, the breach — the family is not perfect), and the second lock is what makes the leak survivable: the thief with the passphrase stands at a door that demands the phone. The keys are the floor; the second lock is the insurance on the floor; and the scams chapter is the study of the thief who now cannot get in."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The second lock's vocabulary — two-factor, the code app, the backup codes, the SIM swap — is the language of every account's security page; the audit makes it the family's.

| Term | Meaning |
| --- | --- |
| two-factor authentication (2FA) | the door needing two proofs: something the family KNOWS and something the family HAS |
| the first lock | what the family knows: the passphrase (Chapter 1's craft) |
| the second lock | what the family has: the code app's digits, the security key, or the SMS code |
| code app | the phone's app generating the door's six digits — fresh every thirty seconds |
| thirty-second clock | the code's freshness: the digits change when the clock empties — the stolen code dies |
| security key | the hardware second lock (the small USB/NFC stick) — the strongest: unphishable by design |
| SMS code | the text message's code — the ladder's last resort: the number can be stolen without the phone |
| SIM swap | the thief's trick: the family's number moved to the thief's device — the SMS's whole flaw |
| backup codes | the roof's one-time spare keys — printed, stored with the plan, marked as spent |
| QR square | the picture-code the app scans to join a roof's code stream — the joining ceremony |
| security page | the roof's settings where 2FA lives — reached from the bookmark, never from a mail's link |
| the master lock | the mail's 2FA: whoever holds the mail resets every other door — the audit's first door |
| the rhythm | the login's shape: ask (the roof asks), read (the app shows), type (inside the clock) |
| the drill | the lost phone rehearsed: the backup code used, the app re-joined, the codes regenerated |
| the ladder's rule | the strongest second lock the door accepts — the key, the app, the SMS in that order |

## Worked examples

The worked examples walk the craft: 2FA turned on for one account; the login with both locks; and the lost-phone drill — the rehearsal that makes the real thing a routine.

### Worked Example 1 — 2FA turned on, by the book

The turning-on ceremony, performed for real on the family's mail door (the master lock): the security page from the bookmark, the method chosen, the QR scanned, the immediate code proved. The example is Lesson 2's ceremony at walking speed.

1. The honest route: the mail's roof opened from the SHELF's bookmark (the typed-exact roof — the 'urgent security' mail from Tuesday named aloud as the costume it was, refused weeks ago).
2. The page: the security settings found ('sign-in & security' → 'two-step verification'); the option chosen; the method list read (the security key — noted for the upgrade; the code app — chosen: the household's standard; the SMS — declined, the weakness named).
3. The join: the roof's QR square displayed; the code app's 'add account' opened; the camera aimed; the square scanned — the app's new line appears ('the mail's door — six digits, spinning').
4. The proof: the roof demands a code NOW (the handshake); the app's digits read inside the clock; typed; 'correct — two-step verification is on.'
5. The receipt: 'the mail's door double-locked: the honest route (the bookmark), the method chosen (the app — the SMS declined by name), the join scanned, the proof typed. The master lock, locked.'

### Worked Example 2 — The login, both locks, one clock

The everyday login, performed with both locks and narrated: the passphrase filled, the code demanded, the thirty-second clock read, the door opened — the rhythm walked twice, the polite expiry met once. The example is the rhythm's muscle, built.

1. The first lock: the mail's login page; the passphrase filled by the manager's extension (Chapter 1's craft — the ring offers the key at the roof it belongs to); the 'next' pressed.
2. The second lock, asked: the roof's code page ('enter the code from your app'); the app opened NOW (the rhythm's rule: ask, then read); the mail's line found; the six digits read aloud ('4-1-8-2-9-9') with the clock spinning at twenty seconds.
3. The typing, inside the clock: the digits typed (ten seconds' work); the door opens. The rhythm, walked once slowly.
4. The polite expiry, met: the second login's code read at the clock's last seconds — mid-typing, the clock empties and the digits change; the roof's answer ('that code has expired — try the current one'); the fresh digits read and typed; in.
5. The receipt: 'two logins, both locks, one clock: the rhythm (ask, read, type) walked twice, the expiry met politely once. The clock is a friend: the thief's stolen code dies in it; the family's slow read retries for free.'

### Worked Example 3 — The lost phone, rehearsed

The drill, performed fully: the phone declared 'lost', the backup plan's envelope opened, the backup code spent, the app re-joined on the second device, the codes rotated — the crisis rehearsed into a routine. The example is the drill's whole walk, timed.

1. The declaration: 'the phone is lost' (the rehearsal's honest staging — the real phone sits in the next room); the household's response begins with the PLAN (the envelope, the sequence), not with panic.
2. The spare, spent: the envelope's codes found ('the spares: the mail's backup codes'); the mail's login opened on the household's other device; the backup code typed (in place of the app's digits — the roof's 'can't use your app?' path); in — the spare key worked, once, as designed.
3. The re-join: the security page's 2FA settings opened; the old phone's app line REMOVED (the lost device's access revoked); the code app on the second device joined (the QR scanned — the ceremony again, on new hardware); the immediate code proved.
4. The rotation: the backup codes regenerated (the fresh set shown; the old set — including the spent code — dead); the fresh set printed and the envelope updated (the old page crossed out, the new page folded in); the drill's receipt written on the plan's page.
5. The receipt: 'the lost-phone drill: the spare spent (once, as designed), the lost device's access revoked, the app re-joined, the codes rotated and re-printed — thirty minutes, calm throughout. The rehearsal is the routine's rehearsal: the real morning will be this morning.'

## Visual learning

Two pictures carry the chapter, and they are the locks and the ladder. The first is the two locks — knowing and having, the login's four steps, the million-code arithmetic, and the mail's master-lock rule. The second is the ladder — the second locks ranked (the key, the app, the SMS) with the backup codes and the drill beside.

- **Figure 6.3** (Lesson 1): The two locks: what the family KNOWS (the passphrase — stolen by leak) and what the family HAS (the app's six digits — fresh every thirty seconds, not phishable); the login's four steps and the arithmetic (1,000,000 codes, reset every thirty seconds); the mail's master-lock rule beneath (whoever holds the mail resets every other door).
- **Figure 6.4** (Lesson 2): The 2FA ladder: the security key (the strongest — unphishable by design), the code app (the household's standard — the six digits and their clock), the SMS code (the last resort — the SIM swap's weakness named); the backup codes' panel (the spare key, printed, stored with the plan) and the lost-phone drill beside.

## Practical application

- Turn 2FA on for the family's MAIL this week, by the ceremony (the bookmarked security page, the app joined, the immediate code proved) — the master lock first, always.
- Walk the login rhythm for a week (ask, read, type) until the thirty-second clock is a friend — and meet one polite expiry calmly (the retry is free).
- Print every turned-on door's backup codes into the backup plan's envelope (paper, never screenshots) — the spares stored with the plan, marked as spent when used.
- Place every door on the ladder (the key, the app, the SMS, none) in the audit's second column — and move one SMS-rung door up to the app where the roof offers it.
- Run the lost-phone drill once this month (the spare spent, the app re-joined on the second device, the codes rotated) — the rehearsal that makes the real thing a routine.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| Declining 2FA as a nuisance — 'the password is enough, the code is a chore'. | The one-lock model's failure is the modern break-in's shape: the leaked key (not the family's fault — somebody else's breach) is tried at every door, and the doors open. The chore is ten seconds per login; the breach is the household's whole digital life. | The bank card's likeness, kept: the family has used two factors at the cash machine for decades without complaint. The code app's ten seconds is the same ritual, at every door — and the second lock is what makes Chapter 1's leaks survivable. |
| Keeping the backup codes as screenshots in the phone's photo cloud. | The screenshots travel: the photo cloud syncs them to every device and backs them up to the cloud (the leak's road — exactly where a thief with the mail's password looks). The codes' paper home (the plan's envelope) is the calm place; the cloud's copy is the exposed one. | The paper discipline: the codes PRINTED (never screenshotted), folded into the backup plan's envelope (Module 4 Ch7's page), marked as spent when used, regenerated when suspected. The spare key lives where the plan lives. |
| Trusting the SMS as the strong lock — 'the text proves it's me'. | The SMS's possession is the phone NUMBER, and the number can be stolen without the phone (the SIM swap — the thief's story at the phone company). The SMS is two-factor's weakest rung, and the beginner's reliance on it leaves the master lock's second bolt made of the phone company's customer service. | The ladder, kept: the app everywhere it is offered (the code lives INSIDE the phone — no phone company in the chain), the SMS accepted only where nothing else exists (the weakness named and the stakes priced). The mail's standard: the app, minimum. |
| Losing the phone and discovering the codes were never printed — the lockout. | The second lock locks out owners and thieves alike: the lost phone takes the app's codes with it, and the un-printed backup codes mean the family is locked out of its own doors (the recovery flow's guesswork begins — exactly the scammer's favourite chaos). | The drill, run: the codes printed BEFORE the loss (the ceremony's beat), the envelope kept (the plan's page), and the rehearsal walked (the spare spent once, calmly). The printed codes are the lock's owners' manual. |
| Approving the code demand that the family did not trigger — 'a code appeared, I'll approve it'. | The unexpected code demand is the thief ALREADY HOLDING THE PASSPHRASE (the leaked key, tried at the door): the push-approval or the SMS code arriving unrequested is the second lock WORKING — the thief at the second bolt — and the approval hands them through. | The rule, sharp: an unexpected code demand is never approved — it is read as the alarm it is ('someone has my passphrase: the keys changed NOW — the manager invents the new ones; the roof's passwords reviewed'), the family told, the door's activity checked by bookmark. The code that arrives unasked is the leak's confession. |
| Turning 2FA on from the mail's link — 'the roof emailed me to secure my account'. | The 'enable security now!' mail is the costume (the phishing's security-flavoured cousin): the link opens the thief's roof, and the family 'enables' 2FA on the THIEF's page — handing the thief the QR (the app joined to the THIEF's code stream) and the passphrase. The security mail is the scammer's best costume because the family wants to comply. | The bookmark route, kept: every security change walked from the roof's OWN page (the shelf's bookmark — the honest roof), never from a mail's link; and the mail's 'enable now' urgency read with the checklist (Module 5 Ch4's): the costume, caught. |

## Guided practice

### Activity 1 — The master lock, locked (20 minutes)

Turn 2FA on for the family's MAIL, by the full ceremony: the shelf's bookmark (the honest route), the security page, the app chosen (the SMS declined by name), the QR scanned, the immediate code proved, the backup codes printed into the plan's envelope. Write the receipt: 'the master lock locked: the app joined, the codes printed, the envelope stored.' The activity is done when the second column's first row is written.

### Activity 2 — The rhythm, built (10 minutes)

Log in three times by the rhythm (ask, read, type), the third faster than the first; meet one polite expiry deliberately (read at the clock's end, retry with the fresh digits) and say what it cost (nothing — one retry). Write the line: 'the clock is a friend: the thief's code dies in it; my slow read retries for free.' The activity is done when the third login needs no narration.

### Activity 3 — The 2FA audit (20 minutes, the chapter's artifact)

Continue the audit in the table below: every door's row gains its second column (the rung — key, app, SMS, none), the mail's row completed FIRST, the app joined where the rung is right, the codes printed where the rung is walked. The no-2FA doors are marked honestly with their stakes priced. The table joins the key page: the household's doors, both locks named.

## Exercises

Nine questions, easy to hard — the locks, the ladder, and the drill, tested from naming to walking to teaching. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.

**B1.** B1. Say what two-factor authentication is, using the bank card's likeness.

> **Hint** — The door needing two proofs: something the family KNOWS (the passphrase — the PIN) and something the family HAS (the app's code — the card). Two thefts, one impossible combination.

**B2.** B2. Name the ladder's three rungs, strongest first, and one weakness of the weakest.

> **Hint** — The security key (unphishable by hardware), the code app (the household's standard), the SMS code (the number can be stolen without the phone — the SIM swap).

**B3.** B3. What are the backup codes, and where are they stored?

> **Hint** — The roof's one-time spare keys — printed (never screenshotted), folded into the backup plan's envelope, marked as spent when used, regenerated when suspected.

**I1.** I1. The thief holds the family's mail passphrase (the phishing roof's harvest). Walk the thief's next five minutes with 2FA on — and say where the walk stops.

> **Hint** — The passphrase typed at the mail's door; the code demanded; the app's digits missing (the phone was not stolen); the stop. The reset flow (every other door) unreachable — the second lock's whole purpose, felt.

**I2.** I2. Compute the code space and the freshness: a six-digit code (ten choices per digit), changing every thirty seconds. How many codes per hour does one door cycle through, and why does the thief's stolen code from midnight fail at noon?

> **Hint** — 10^6 = 1,000,000 codes per thirty-second window; 3,600 ÷ 30 = 120 windows an hour — 120,000,000 fresh codes an hour. The midnight code is one of the midnight window's million — the noon window's million are different: the stolen code is dead by design.

**I3.** I3. Why is the mail's 2FA the audit's FIRST door? Name the dependency and the thief's road through it.

> **Hint** — Whoever holds the mail presses 'forgot password' at every other door — the resets arrive IN the mail. The thief's road: the mail's key → the bank's reset → the reset link in the mail. The master lock first.

**C1.** C1. The family member says: '2FA is pointless — the scammer just asks for the code too (modern phishing shows the code page).' Answer with the code's freshness, the real-time demand's tell, and the hardware key's unphishability.

> **Hint** — The real-time relay is the modern scam (the thief's fake page forwards the code live) — and the defences: the unexpected code demand is the alarm (the passphrase is already stolen: change it NOW); the security key refuses the fake roof by hardware (the key checks the roof's true address); the app's join ceremony is walked from bookmarks.

**C2.** C2. Design the family's 2FA policy as five rules, each justified — covering: the audit's order, the ladder's per-door choice, the backup codes' home, the unexpected-code rule, and the drill.

> **Hint** — One rule per habit: the mail first (the master lock); the strongest rung each door accepts (the app minimum); the codes printed into the plan's envelope (never screenshotted); the unexpected code is the alarm (the keys change); the drill annually (the spare spent, the rotation walked).

**C3.** C3. Essay: the second lock as the keys' insurance — connect Chapter 1's three failures to what 2FA answers, the ladder to the audit's per-door choice, and the drill to the lockout's cost. End with the layered kit's sentence.

> **Hint** — The leak is survivable with the second lock; the ladder's rung is chosen per door; the drill prices the lockout's cost in rehearsal. The sentence: the keys are the floor; the second lock is the insurance; the family's doors need BOTH — and the unexpected code is the alarm that says the floor was breached.

## Revision

- Two-factor authentication is the door needing two proofs: something the family KNOWS (the passphrase) and something the family HAS (the code app's digits, the security key, or the SMS code) — the bank card's ritual, modernised.
- One lock fails to the leak's arithmetic: the leaked key is tried at every door (the addresses are public — the domino). The second lock makes the leak survivable: the thief with the passphrase stands missing the phone.
- The ladder: the security key (the strongest — unphishable by hardware), the code app (the household's standard — six digits, fresh every thirty seconds), the SMS code (the last resort — the number can be stolen without the phone: the SIM swap).
- The code's arithmetic: six digits, ten choices each = 1,000,000 codes per window — and the window is thirty seconds: the stolen code from midnight is dead by noon.
- The turning-on ceremony: the security page from the BOOKMARK (never from a mail's 'enable now' link — the costume), the method chosen, the QR scanned by the app, the immediate code proved.
- The login rhythm: ask (the roof asks), read (the app shows), type (inside the clock) — the polite expiry costs one retry; the clock is a friend (the thief's code dies in it).
- The backup codes: the roof's one-time spare keys — printed (never screenshotted to the cloud's photos), stored in the backup plan's envelope, marked as spent when used, regenerated when suspected.
- The mail is the master lock: whoever holds the mail presses 'forgot password' at every other door — the audit's first door, double-locked before any other.
- The SIM swap is the SMS's whole flaw: the possession is the NUMBER, and numbers are administered by people who can be deceived — the app's possession is the phone itself.
- The unexpected code demand is the alarm: someone already holds the passphrase — the keys change NOW (the manager invents the new ones), the family is told, the door's activity checked by bookmark.
- The drill: the lost phone rehearsed — the backup code spent, the app re-joined on the second device, the codes rotated and re-printed — thirty minutes, calm: the rehearsal is the routine's rehearsal.
- The 2FA audit continues Chapter 1's key page: every door's second column (the rung — key, app, SMS, none), the mail's row first, the SMS rungs priced, the no-2FA doors honestly marked.

## Engineering connection

FDE work (Forward Deployed Engineering): the FDE's credentials carry hardware second factors (the security keys — the deployment accounts' YubiKeys) because the FDE's roofs are the phishers' prime targets (the production access), and the break-glass procedure (the sealed backup codes, the drill rehearsed) is the runbook's first page. The chapter's drill is the on-call rotation's rehearsal, at household scale.

Programming: the programmer's 2FA is on every roof that holds code (the repository, the cloud console, the package publisher) — because a leaked token publishes to the world. The security key signs the releases (the hardware's unphishability), and the unexpected code demand is the token-leak alarm (the rotation run immediately).

Data work: the analyst's 2FA guards the datasets' roofs, and the audit's dependency order is the data's order (the mail — the resets; the warehouse — the data; the BI tool — the views). The SIM swap's lesson is the executive's lesson (the high-profile targets get swapped first): the app is the standard, everywhere.

AI: the AI tools' accounts hold the family's prompts and outputs (the unique cargo of the AI era) — and the 2FA's second lock guards them like every other door. The unexpected code demand's rule matters double where the AI tool's account holds the family's work history (the leak's confession, acted on).

Your next step in this course: the doors are double-locked — Chapter 3 teaches the attacks the locks face: the scams' anatomy (the four moves), the phishing's costumes (the link's true address, grown), the malware's doors (the attachments, the fake buttons), and the guards (the updates, the backups, the calm refusal) — plus the honest morning-after (if a door was opened).

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** The sentence: two-factor authentication is the door that needs two proofs — something the family KNOWS (the passphrase: the PIN) and something the family HAS (the code app's digits or the security key: the card). The thefts each lock answers: the knowledge is stolen by LEAK (the phishing roof's harvest, the breached shop's file — Chapter 1's leaks); the possession is stolen by THEFT (the lost phone, the bag). A thief with one theft holds one lock's key — and the door needs both: two small thefts, one impossible combination.

**B2.** The ladder, strongest first: the SECURITY KEY — the small USB/NFC stick that proves its presence by hardware: unphishable by design (the fake roof cannot extract what the key checks cryptographically). The CODE APP — the phone's six digits, fresh every thirty seconds: the household's standard (strong, simple, no extra hardware). The SMS CODE — the text message's digits: the last resort. The weakest's weakness: the SMS's possession is the phone NUMBER, and the number is administered by people who can be deceived — the SIM swap (the thief's story moves the number to the thief's device, and the texts arrive at the thief's hand). The app's possession is the phone itself and its joined app: no phone company in the chain.

**B3.** The backup codes: the roof's one-time spare keys, shown when 2FA is turned on — each code works once, in place of the app's digits, on the day the phone is lost. The storage: PRINTED on paper (never screenshotted — the screenshot travels: the photo cloud syncs and backs it up, the leak's road), folded into the backup plan's envelope (Module 4 Ch7's page — the spares live with the plan), marked as spent when used (each code once), and regenerated when the set is spent or suspected.

**I1.** The thief's five minutes, walked: the leaked passphrase typed at the mail's door (the first lock's key turns); the roof's second page: 'enter the code from your app'; the thief's hands hold no app, no phone, no backup codes — the page waits; the wait fails; the thief tries the reset flow ('forgot password') — and the reset arrives IN the mail, whose second lock demands... the app's code. The walk stops at the second lock, twice. Where it stops, and what it means: the thief holds ONE theft (the knowledge) and the door needs TWO (the possession too). The household's morning is unchanged; the thief's morning is a failure; and the reset flow — the master lock's whole danger — is unreachable behind the same second lock. The leak is survivable: the chapter's argument, walked.

**I2.** The code space: six digits, ten choices each: 10^6 = 1,000,000 codes per thirty-second window. The freshness arithmetic: an hour is 3,600 seconds = 120 thirty-second windows; 120 × 1,000,000 = 120,000,000 fresh codes an hour. The door's code space is not one million codes — it is one million codes, ROLLED every thirty seconds. The midnight code's fate: the thief's stolen code belonged to the midnight window (one specific million); the noon window's million are entirely different — the midnight code is not in the noon space at all. The clock is the second freshness lock: the thief must use the stolen code inside its thirty seconds AND at the right door — the relay's latency alone kills it.

**I3.** The dependency: the mail is the master because every roof's 'forgot password' delivers to the mail's address — the reset links arrive IN the mail. The thief holding the mail's key does not need any other key: they walk to each roof, press 'forgot password', and collect the resets from the family's inbox. The thief's road through it: the mail's key (the phishing harvest) → the bank's login page → 'forgot password' → the reset link arrives in the family's mail → the thief opens it (they hold the mail) → the bank's password reset → the money's door. The bank's own 2FA is bypassed ENTIRELY when the reset flows through an unlocked mail — the second lock on the bank is worthless while the mail is single-locked. The audit's first rule, earned: the mail is double-locked FIRST (the master lock), because the dependency runs through it — and the reset flow's own second factors (some roofs demand the app even for resets) are the second line. The order is the dependency's order, and the dependency starts at the mail.

**C1.** The modern scam, conceded first: the real-time relay phishing IS real — the thief's fake login page relays the family's passphrase to the true roof, the true roof demands the code, the fake page asks the family for it, the thief relays it live, and the door opens. The old '2FA defeats phishing' was true of the lazy phishing; the relay is the grown form, and the family's awareness of it is not paranoia — it is currency. The defences, named by layer: the UNEXPECTED code demand is the alarm — the code arriving when the family is not logging in means someone is logging in WITH the family's passphrase (the leak's confession): the keys change NOW, the family told, the activity checked. The BOOKMARK route defeats the relay's front half (the fake page is reached only through the family's own clicks — the bookmarked roof is the true roof). And the SECURITY KEY defeats the relay entirely: the key signs the roof's TRUE address cryptographically — the fake roof's request is refused by the hardware, no matter how perfect the costume. The rebuilt model: 2FA is not 'unphishable' as a slogan — it is LAYERED: the app's code raises the thief's cost (the real-time relay needed), the unexpected-code alarm shortens the relay's life (the keys rotate under it), the bookmark habit removes the relay's doorway, and the security key removes it entirely. The family's answer to the relay: the layers, kept, and the alarm obeyed.

**C2.** Rule one — the audit's order: the mail first, the bank second, the vault third, the rest by stakes — every important door double-locked. (Reason: the dependency — the mail's key resets every other door; the order is the dependency's order.) Rule two — the ladder's per-door choice: the strongest rung each door ACCEPTS (the security key where offered and the stakes demand; the app as the household's standard; the SMS only where nothing else exists — the weakness named at each acceptance). (Reason: the second lock is the roof's offer and the family's choice — the ladder makes the choice honest.) Rule three — the backup codes' home: printed, in the backup plan's envelope, marked as spent when used, regenerated when suspected — never screenshotted, never mailed, never drafted. (Reason: the spares are keys, and keys travel badly — the paper in the calm place is the 3-2-1's cousin.) Rule four — the unexpected code is the alarm: the code demand the family did not trigger is never approved — the keys change now, the family told, the activity checked by bookmark. (Reason: the demand is the leaked passphrase's confession — the second lock working, and the leak's only remaining move.) Rule five — the drill: annually (or at the odd quarters' hour) the lost phone is rehearsed — the spare spent, the app re-joined, the codes rotated. (Reason: the lockout is the second lock's cost, and the rehearsal prices it into a routine — the calm is bought before the crisis.)

**C3.** The insurance, per failure: Chapter 1's three failures were guessable, leaked, reused — and the passphrase craft answered all three. What the craft could not answer: the LEAK that has not happened yet (the future breach, the future phishing) — the key that will be stolen tomorrow. The second lock is exactly that answer: the leaked key of tomorrow opens nothing today, because the door demands the phone. The insurance does not prevent the theft; it makes the theft insufficient. The ladder, as the audit's per-door choice: the doors are not equal (the mail is the master; the bank is the money; the small shop's roof is a receipt) — and the ladder lets the family match the lock to the stakes: the security key for the highest doors, the app everywhere, the SMS priced and accepted only where nothing else exists. The audit's second column is the ladder, applied door by door. The drill, as the lockout's price: the second lock's cost is honest — the family can be locked out of its own doors (the lost phone), and the cost is real. The drill pays the cost in rehearsal (thirty minutes, calm, the envelope) so the crisis pays it in routine (the same thirty minutes, sequenced by the plan). The un-drilled household pays the cost in panic — the drill is the panic, pre-spent. The kit's sentence, as the ending: the keys are the floor (Chapter 1); the second lock is the floor's insurance (this chapter); the scams are the attacks the floor and insurance face (Chapter 3); the details are what the doors protect (Chapter 4); the patches are the walls' maintenance (Chapter 5). The layered sentence: one door, one key, one second lock — and the unexpected code is the alarm that says the floor was breached. The family's doors now need both thefts at once, and the kit's next chapters arm the family for the thefts that do not need keys at all.
