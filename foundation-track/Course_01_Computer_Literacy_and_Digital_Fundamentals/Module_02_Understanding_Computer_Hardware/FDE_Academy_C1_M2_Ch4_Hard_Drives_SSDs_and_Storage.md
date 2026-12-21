# Hard Drives, SSDs and Storage

> **Computer Literacy and Digital Fundamentals**
> **Module 2 — Understanding Computer Hardware**
> Module 2 — Understanding Computer Hardware · Chapter 4 of 6
> Learner: absolute beginner — very easy English throughout
> Builds on: M1 Ch2-4 (backups, the units ladder, the storeroom); M2 Ch1-3
> Date: 1 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

- Define the drive's job: permanent keeping, safe without power, until deliberately deleted.
- Describe the HDD: spinning magnetic disks, a moving arm, mechanical, larger capacity for less money.
- Describe the SSD: memory chips, no moving parts, silent, faster, more shock-proof, costlier per gigabyte.
- Compare the two designs honestly for a given life: speed against capacity against price.
- Convert terabytes into photos, films, and songs using the units ladder.
- Diagnose a full drive and act: delete, move to other media, or upgrade — in the right order.
- Build a 3-2-1 backup plan: three copies, two kinds of media, one copy offsite.

## Introduction

The module has visited the worker and the desk. This chapter walks to the far side of the room, to the helper you own the most of and think about the least: the drive, the cabinet, the keeper of everything. Your photos, your messages, your documents, the programs themselves — all of them live here, on shelves you have never seen.

## Starting from something familiar

Two families keep their household possessions. The first family uses a large cellar: wide shelves, room for decades of things, and a lamp you must walk downstairs to switch on. The walk is slow, but the cellar holds everything, and it costs little to add another shelf. The second family uses a wall of cupboards in the kitchen itself: smaller, but everything is one step away, and no stairs are ever climbed.

Neither family is wrong. The cellar is capacity and economy; the kitchen cupboards are speed and convenience. A wise household might use both: the everyday plates in the kitchen, the Christmas decorations in the cellar. The choice is not a contest between good and bad — it is a match between what is kept and how often it is reached for.

The computer industry made exactly this pair of choices. The hard disk drive is the cellar: spinning disks, mechanical, vast capacity for the money, slower to reach. The solid state drive is the kitchen cupboards: chips, silent, quick, smaller for the price. And your machine — like the wise household — may well use both, or may have chosen one for reasons this chapter will teach you to evaluate yourself. By the end, the letters HDD and SSD on a specification sheet will read to you as cellar or kitchen: an honest, decidable trade.

*We begin with the job itself — what a drive is and does — before the two designs compete for it.*

## Lesson 1 — The cabinet and its two designs

One job, two ways of doing it. This lesson fixes the drive's definition firmly, then walks both designs slowly enough that their trade-offs become permanent intuitions rather than memorised bullet points.

**Terms of this lesson**

**The drive, defined — the keeper** — The drive is the storage hardware: the part that keeps information permanently, safe without power, until it is deliberately deleted. In the chapter's kitchen it is the pantry; in the office it is the filing cabinet.

- *Why it matters*: Module 1 defined storage as a stage; this module must define it as a part, because it is the part you buy by size, fill by living, lose by accident, and protect by habit. The definition's last clause — until deliberately deleted — is the one that makes backup a moral duty rather than a technical option.
- *Where you meet it*: One drive inside every computer, phone, and tablet; the USB stick and memory card are portable drives; servers are rooms of them; the cloud is other people's drives, rented.
- *How it works*: Everything on the drive is files: named containers, organised into folders, kept in order by the operating system — the manager, still doing its job of maintaining the cabinet's catalogue. The drive's two measurable virtues, established in Chapter 2's geography lesson, are capacity (how many bytes of shelves) and speed (how fast the walks). Capacity fills; speed is felt on every launch, every boot, and every save. The two designs of the rest of this lesson trade those virtues differently — that is the whole story.
- *Connects to*: This is the last of the three great internals to receive its chapter — the worker (Chapter 2) and the desk (Chapter 3) now stand beside their keeper. The geography lesson's toll — desk speed against cabinet walks — becomes fully concrete in this chapter's second design.

**The HDD — the spinning cellar** — A hard disk drive keeps information on rigid magnetic disks that spin rapidly, read and written by a moving arm that skims above their surfaces like a needle over a record.

- *Why it matters*: The HDD is the older design and still the champion of cheap capacity — and its mechanical nature explains everything about how it feels: the hum, the seeking clicks, the patient boots, and its vulnerability to shocks while running.
- *Where you meet it*: Desktop machines where capacity matters more than speed; external backup drives; old laptops still in service; the archives of every large organisation.
- *How it works*: Picture the cellar, mechanised: several disks stacked on one spindle, spinning; one arm moving across them to reach the right track. To read a file, the drive must wait for the disk to rotate the right part under the arm — a physical wait, measured in thousandths of a second, which sounds tiny until a machine performs millions of waits. That is the cellar's staircase: each walk costs steps. The rewards are capacity and price: for the money that buys a modest kitchen cupboard of SSD, the cellar offers shelves several times larger — the honest arithmetic of why big archives and tight budgets still choose HDD.
- *Connects to*: Chapter 3's juggling meets this design at its weakest point: an overflowing desk on an HDD machine juggles through slow walks, so the overflow hurts more. The upgrade story of Chapter 3's worked example — the SSD that transforms an old machine — is this chapter's next concept.

**The SSD — the kitchen cupboards** — A solid state drive keeps information in memory chips, with no moving parts at all: nothing spins, nothing seeks, nothing hums.

- *Why it matters*: The SSD is the design that changed everyday computing's feel — faster boots, instant-feeling launches, silent machines, and survival of the drops that killed spinning drives. Its cost is honest too: more money per gigabyte, so capacity at SSD prices buys less.
- *Where you meet it*: Every modern phone and tablet (always); nearly every new laptop; the boot drives of most new desktops; increasingly, the drives of servers.
- *How it works*: The cupboard metaphor is exact: the chips are shelves one step away — every reach takes the same tiny time, whatever is reached for. No rotation waits, no arm movements; a file's pieces are gathered in parallel, at electronic speed. This is why the SSD's gift is felt most in the many small walks of daily computing — launching, booting, opening many files — rather than in one giant copy, where both designs get to stretch. The shock-proofing is structural: with no arm to crash into a disk, a drop that would be fatal to a running HDD is often survivable. And the chapter's arithmetic does the buying talk: at typical prices, the same money buys several times more HDD capacity — so the SSD is bought for speed where it is felt, and the HDD for volume where it is kept.
- *Connects to*: Chapter 3's morning-slow diagnosis (slow boots that a restart does not change) points here, and its remedy was this design. The HDD-versus-SSD choice is the storage side of the felt-speed story that Chapter 3 told from the desk's side.

**Choosing between them — the honest trade** — Choosing storage is matching speed to what you reach for often, and capacity to what you keep: SSD for the machine you live on, HDD for the archive you visit — or both, with the system and programs on the SSD and the archive on the HDD.

- *Why it matters*: Shops present the choice as a single line on a sheet (256 GB SSD versus 1 TB HDD, perhaps); buyers see only the numbers. The honest frame is the two families' cellar and cupboards — and once held, the choice becomes easy for any life.
- *Where you meet it*: Every computer purchase; every external-drive purchase; the day you advise a friend with a full laptop and a slow boot.
- *How it works*: Ask the two questions in order. How is the machine used? A daily machine wants an SSD without exception — every boot, launch, and save feels it, and the machine survives life's bumps. What is kept on it? A library of films, photos of decades, or archives wants capacity, and HDD delivers it for the money — as the second drive of a desktop, or the external drive of any household. The wise-household pattern — system on the cupboard shelf, archive in the cellar — is exactly how many desktops and thoughtful setups are built. And one forward-looking note: SSD prices fall year by year, so the cellar's kingdom keeps shrinking to the largest archives — a trend to watch, not a rule to memorise.
- *Connects to*: This is the module's choosing skill (Chapter 2's work question, Chapter 3's tiers) applied to the keeper. It also sets up the chapter's second half: whatever the design, every cabinet can fill — and Lesson 2 is the arithmetic of full.

![Figure 2.7 — Two cabinet designs: the HDD's spinning disks and moving arm, beside the SSD's silent chips.](../../../scripts/assets/lit1_m2_ch4_fig1_drives.png)

*Figure 2.7 — Two cabinet designs: the HDD's spinning disks and moving arm, beside the SSD's silent chips.*

> **How to read this figure** — ['Reading the picture: the left box (orange) is the hard disk drive — the circles are the spinning magnetic disks, the dark shape above them the moving arm that reads and writes; the bullets underneath give its character: mechanical (parts that move), larger sizes for less money, slower walks. The right box (teal) is the solid state drive — the small squares are memory chips, no moving parts; its bullets: silent, cool, shock-proof; faster walks, quicker boots; smaller sizes for more money.', "Read the bottom line as the figure's frame: both are cabinets — permanent, safe at power-off. The difference is how the shelves are built. Nothing in the picture says one design is better; everything in it says they trade speed against capacity against price.", "Use the picture at your next purchase: point at the machine's job, then at the design that serves it. The machine you boot daily points right; the archive of a decade points left; the wise desktop points at both."]

### Exercise — Choose the design

For each life, choose HDD, SSD, or both (and say what goes where): (1) a student laptop used daily for classes, essays, and streaming; (2) a family desktop that stores ten years of photos and films and is booted a few times a week; (3) a small office machine that runs all day, every day, with modest documents and must never feel slow. One sentence of defence each.

> **Hint** — Ask the two questions per life: how is it used (daily speed wanted?) and what is kept (how much volume?). The both answer fits (2) naturally — say which drive holds which.

> **Worked solution** — ["1 — SSD: a daily-booted, daily-carried machine wants every walk fast and every bump survivable; a student's files are modest, so SSD capacity suffices. The defence names daily use and the drop risk.", '2 — Both: the system and programs on an SSD (the few boots each week become painless), the decade of photos and films on an HDD (capacity for the money, and the archive is visited, not lived in). If only one drive is possible, the decision becomes honest budgeting between speed and volume — and external HDD as the archive is the classic household answer.', "3 — SSD: all-day everyday use is the SSD's home ground — launches and file opens all day, silence in an office, and shock-proofing for a shared machine's harder life; the documents are modest in size. The defence names the felt speed and the office's daily rhythm."]

## Lesson 2 — The numbers: what a terabyte holds, and what full means

Storage numbers are the largest on any specification sheet — hundreds of gigabytes, now terabytes — and therefore the easiest to read without feeling. This lesson turns the big numbers into everyday units you can feel, then walks the arithmetic and the behaviour of a drive that fills up.

**Terms of this lesson**

**Terabyte — the new everyday unit** — A terabyte (TB) is about a thousand gigabytes: on Module 1's units ladder, one more rung — byte, KB, MB, GB, TB — each step a thousand times the last.

- *Why it matters*: Specification sheets have moved to TB, while daily life still thinks in photos, films, and songs. Without the conversion habit, buyers cannot connect the sheet's number to their own library — and either overbuy in fear or underbuy in ignorance.
- *Where you meet it*: Every current specification sheet; the settings page of your own devices; the shelves of every shop.
- *How it works*: Climb the ladder with everyday anchors, using the arithmetic the math check verified: one TB is 1,000 GB. Photos at about 3 MB each: 1,000 GB is 1,000,000 MB, and 1,000,000 divided by 3 is about 333,000 photos — a lifetime of taking pictures, kept in a shirt-pocket-sized drive. Films at about 1.5 GB each: 1,000 divided by 1.5 is about 660 films — more than a year of watching one every evening, with weekends off. And the comparison that sizes the rung: 1 TB against 256 GB is 1,000 to 256 — almost four times the keeping (the honest figure is 3.9). Two cautions from Module 1, both still true: usable space is somewhat less than the label (the system and formatting take their share), and media sizes vary — the anchors are estimates, labelled as such.
- *Connects to*: Module 1's units ladder gains its top rung here, and the same discipline — match units before dividing, label estimates as estimates — carries straight over. The fullness arithmetic below uses the same ladder, downwards.

**What fills a drive — the honest census** — What actually fills home drives, largest first: films and video; photos; games; music (modestly); documents (almost nothing, always). The system and installed programs take their steady share too.

- *Why it matters*: Beginners facing a full drive delete randomly — a document here, a contact there — and free almost nothing, because documents were never the problem. The census directs the cleanup to where the bytes actually live.
- *Where you meet it*: The Settings, then Storage page of any phone or computer; the evening a household spends arguing about what to delete; the shop shelf where the next drive size is priced.
- *How it works*: Order the tenants by appetite, with the anchors you own: a film is about 1.5 GB — one film equals roughly five hundred 3 MB photos; a modern game can be tens of gigabytes — one game can outweigh a decade of documents; a song is about 3 to 5 MB — a thousand songs fit in a few GB; and a page of text is a few KB — ten thousand pages weigh less than one minute of video. Then the practical census: your device's settings show storage usage by category, and the truthful picture it draws is almost always video-first. The cleanup order follows the census: films watched and games finished before photos, photos before songs, and documents essentially never.
- *Connects to*: Module 1 Chapter 4's anchors (a page is KB, a photo is MB, an hour of video is hundreds of MB) grow up here into the TB era. The census also feeds the backup lesson: what fills drives is exactly what backup must protect.

**Full — the diagnosis and the right order of acts** — A full drive announces itself with warnings and refusals, and often with general sluggishness before the warnings. The remedies, in the right order: delete what is not valued, move what is valued to other media, and only then buy more keeping.

- *Why it matters*: Full is the storage limit from Module 1 Chapter 4, and it does not clear on restart — the files are permanent by design. Acting in the wrong order wastes money (buying capacity before finding the duplicate films) or loses treasures (deleting in panic what was never copied elsewhere).
- *Where you meet it*: The phone that refuses a wedding photo; the laptop that cannot update for want of 5 GB; the household's free-the-machine afternoon.
- *How it works*: The order, with reasons. First the census (the settings page) — you cannot decide what to release until you know what is held. Then delete: the duplicate photos, the finished games, the watched films — value is the question, and it is a human question (the partnership, as always). Then move: the decade of photos to an external drive or the cloud — kept, but off the machine's shelves; this is backup's first cousin and often done the same afternoon. Then, if honest need exceeds honest keeping, buy — the next size up, the design this chapter taught you to choose. One important safety note before deleting anything precious: the backup rule of Lesson 3 comes before deletion, not after — never make the only copy of something the copy you delete.
- *Connects to*: This is Module 1 Chapter 4's freeing-space lesson, now with the census habit and the safety ordering. It also sets up the chapter's final lesson: fullness is about capacity, but backup is about survival — related duties, different arithmetic.

![Figure 2.8 — The 3-2-1 backup rule: three copies, two kinds of media, one copy offsite.](../../../scripts/assets/lit1_m2_ch4_fig2_backup.png)

*Figure 2.8 — The 3-2-1 backup rule: three copies, two kinds of media, one copy offsite.*

> **How to read this figure** — ["Reading the picture: three boxes for the three copies — copy 1, the original, on your machine; copy 2, on a second kind of media (a USB drive or external drive); copy 3, offsite: cloud storage, or a drive kept at a relative's home. The arrows run from the original to the two others.", "Read the two middle lines as the rule's reasons: two kinds of media means the copies do not share one failure (a machine failure, a drive failure, a house event); one copy away from the house means fire, flood, and theft take at most one of the three. A bad day, however bad, is one bad day — not the end of a decade.", "Use the picture as a checklist this month: point at your copy 1 (you have it — you are reading this), then decide copy 2's medium and copy 3's home. The bottom line carries the chapter's wisdom: back up what you cannot replace; re-download what you can."]

### Exercise — The terabyte tour

On paper, using the ladder and the anchors: (1) A 1 TB drive holds photos at about 3 MB each — how many? (2) The same drive holds films at about 1.5 GB each — how many? (3) A 256 GB phone has 40 GB used by the system and apps — how many 3 MB photos fit in the free space? (4) Your library is 6,000 photos (3 MB each) and 40 films (1.5 GB each) — does it fit in 1 TB? Show every sum, and check one answer a second way.

> **Hint** — Convert everything to the same rung before dividing: 1 TB = 1,000 GB = 1,000,000 MB. For (4), sum the photos' MB and the films' GB separately, then compare each (or their sum) against the drive.

> **Worked solution** — ['1 — 1 TB = 1,000,000 MB; 1,000,000 divided by 3 is about 333,000 photos. (Cite as about 333,000 — an estimate on an estimate, honestly.)', '2 — 1,000 GB divided by 1.5 GB per film is about 660 films.', '3 — Free space: 256 - 40 = 216 GB = 216,000 MB; 216,000 divided by 3 = 72,000 photos.', '4 — Photos: 6,000 x 3 MB = 18,000 MB = 18 GB. Films: 40 x 1.5 GB = 60 GB. Total: 18 + 60 = 78 GB against 1,000 GB — it fits with about 922 GB to spare. Second-way check on the films: 60 GB holds 60 divided by 1.5 = 40 films, the number we started from — the round trip agrees.', 'Score yourself: four correct sums with units matched earns full marks. The check in (4) deserves a note: verifying by the round trip (compute, then convert back) is the habit that catches arithmetic slips — and it is the same two-way check every worked example in this course performs.']

## Lesson 3 — The keeper's duty: backup as a system

Module 1 planted the backup habit in one line: precious files get a second copy somewhere else. This lesson, at the storage chapter's heart, grows that line into a system — the 3-2-1 rule — with the reasoning, the media, the timing, and the plan for a real household. Of everything in this module, this lesson is the one whose absence costs households the most.

**Terms of this lesson**

**Why backup, said plainly — the one-failure question** — Backup answers one question: if this drive failed today, or this machine were lost today, what would I never see again? Whatever appears in that answer must exist in more than one place.

- *Why it matters*: Drives are hardware, and hardware fails — usually without warning. Phones are carried, and carried things are dropped and lost. The question is not whether a failure will come, but whether it will be an inconvenience or a catastrophe — and that difference is decided entirely before the day, by how many copies exist.
- *Where you meet it*: Every household's drawer of birth certificates (the paper precedent: we already know this rule for documents); the friend whose phone fell in the bath; the neighbour whose laptop was stolen with the only copies of a decade's photographs.
- *How it works*: The honest exercise takes five minutes and is this lesson's first act: walk your memory through the question — photos of whom? messages from whom? documents of what? — and write the short list of the irreplaceable. The list is almost always family: photographs and videos, letters and messages, records and certificates, and the work of years. The census lesson returns in a new role: not what fills the drive, but what must survive it. Everything else — the apps, the re-downloadable films and songs, the replaceable — needs no backup, and knowing that keeps the backup small and therefore actually done.
- *Connects to*: Module 1's partnership frame sharpens here: the machine keeps the copies, but only a person decides what is precious and whether the copies exist. No software can want your photographs on your behalf.

**The 3-2-1 rule — the standard, explained** — The 3-2-1 rule is the backup standard used by professionals and households alike: three copies of precious files, on two different kinds of media, with at least one copy kept offsite — away from the machine and the house.

- *Why it matters*: Each number answers a specific failure. Three copies, because one copy is no backup and two copies share more risks than is comfortable. Two kinds of media, because media fail in shared ways — one bad drive model, one bad batch, one bad habit. One offsite, because some failures are not about drives at all: fire, flood, theft, and the lost bag take the machine and the drive beside it.
- *Where you meet it*: Every backup guide in the world, from family technology columns to corporate security policies — because the arithmetic of risk is the same at every scale.
- *How it works*: Walk the rule for a typical household. Copy 1: the original — the photos on the laptop, as they live now. Copy 2: on a second kind of media — an external drive (the household cellar, from Lesson 1) that is plugged in, updated, and unplugged again; the unplugging matters, because a drive permanently attached shares the machine's electrical and accidental fate. Copy 3: offsite — either cloud storage (the rented storeroom across town, reached through the internet) or a second external drive kept at a relative's home and swapped on visits. Every element of the rule is ordinary household logistics; none of it is technical wizardry — and Figure 2.8 draws the whole arrangement in one picture.
- *Connects to*: The rule completes Module 1's backup habit and uses both storage designs from Lesson 1 (the external HDD cellar for copy 2; the cloud's servers for copy 3). The last question — when — is the final concept.

**When and how — the rhythm that makes it real** — A backup is a rhythm, not an event: precious files copied on a regular schedule, with the offsite copy refreshed on a slower rhythm, and one honest test a year — restore something, and see it return.

- *Why it matters*: The failed backup in the wild is almost never an absent backup; it is a stale one — the drive in the drawer last plugged in two years ago, faithfully holding the first half of the decade. A rule without a rhythm becomes that drawer.
- *Where you meet it*: The calendar reminder; the drawer drive's plug-in evening; the annual restore test that takes ten minutes and buys a year of sleeping well.
- *How it works*: Choose the rhythm by how much you could bear to lose: monthly suits modest lives; weekly suits families taking photographs daily; automatic cloud sync suits everyone who will forget (which is everyone, sometimes). Attach the rhythm to something that already happens — the first Sunday of the month, the visit to the relative (swap the offsite drive then), the phone's own nightly backup schedule. And once a year, the step everyone skips and no professional does: restore something — copy one photograph back from each medium and open it. A backup is a promise; a restore test is the only proof the promise still holds. (The untested backup is Module 1's estimate discipline in a new coat: labelled as protection, but never verified.)
- *Connects to*: With rhythm and test, the storage chapter closes the loop the module opened: hardware understood (this chapter), limits named (Module 1), habits systematic (here). The keeper's duty, discharged, is what lets you use every other part of the machine with a light heart.

### Exercise — Write your household's backup plan

On one page, write your household's backup plan: (1) the list of the irreplaceable (five minutes of honest memory); (2) copy 2's medium and its rhythm; (3) copy 3's medium and its home, and when it refreshes; (4) the date of this year's restore test. Then mark every item that exists today versus exists in intention — and give the plan a score out of four.

> **Hint** — Copy 2 wants a second kind of media (an external drive, unplugged between uses). Copy 3 wants distance (cloud, or a drive at a relative's). The score is honest only if today is the test date.

> **Worked solution** — ["A model plan: (1) Irreplaceable — the family photographs and videos (about 60 GB), the message histories, the children's schoolwork, the identity documents (photographed), the work files. (2) Copy 2 — the 1 TB external drive in the study drawer; updated the first Sunday of each month, unplugged between updates. (3) Copy 3 — a cloud account for the photographs and documents, syncing automatically; the offsite drive swapped at grandmother's on visits. (4) Restore test — this year on the birthday month: one photograph back from the drawer drive, one from the cloud, both opened.", "The honest score: count each of the four items that exists today — the list written, copy 2 plugged in within its rhythm, copy 3 actually distant, the restore test dated (or done). Most households score two on first writing; the plan's value is that the gaps now have names and dates.", "The chapter's closing check: a plan of four is 3-2-1 satisfied — three copies (original, drawer, away), two kinds of media (machine drive plus external drive; the cloud adds a third), one offsite. If any number of the rule is missing, the plan says which — and that sentence is the whole reason the rule exists."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. The storage vocabulary is the most practical in the whole course — these words appear on every box, in every settings page, and in every moment of loss or relief you will ever have with a machine.

| Term | Meaning |
| --- | --- |
| drive | the storage part: permanent keeping, safe without power, until deliberately deleted — the cabinet, the keeper |
| HDD (hard disk drive) | the spinning design: information kept on rapidly rotating magnetic disks, read and written by a moving arm — mechanical, larger capacity for less money, slower walks |
| SSD (solid state drive) | the chip design: information kept in memory chips with no moving parts — silent, faster, shock-proof, costlier per gigabyte |
| terabyte (TB) | about a thousand gigabytes — the ladder's next rung; roughly 333,000 photos at 3 MB, or about 660 films at 1.5 GB |
| external drive | a drive in its own case, plugged in by cable when needed — the household cellar, portable |
| cloud storage | keeping files on other people's servers, reached through the internet — a rented storeroom across town (Module 2 revisits Module 1's definition) |
| census (storage usage) | the settings page's breakdown of what fills a drive by category — the map that directs any cleanup |
| full (the storage limit) | the drive at capacity: warnings, refusals, and often sluggishness; remedies in order — delete, move, then buy |
| backup | a second (and third) copy of precious files, kept somewhere else — the habit that turns a disaster into an inconvenience |
| 3-2-1 rule | the backup standard: three copies of precious files, on two kinds of media, with one copy offsite |
| offsite copy | the backup copy kept away from the machine and the house — the one a fire cannot reach |
| archive | kept files that are rarely reached for — the cellar's natural contents, and the HDD's natural customer |

## Worked examples

The worked examples are the household arithmetic of storage: what a terabyte honestly holds, diagnosing a full drive, and building a real 3-2-1 backup plan for a real family. Each one shows every step, in the units ladder you have owned since Module 1.

### Worked example 1 — What a terabyte honestly holds

A shop offers a 1 TB external drive. A family wants to know whether it holds their library: 8,000 photographs at about 3 MB each, 60 films at about 1.5 GB each, and 5,000 songs at about 4 MB each. Answer with the ladder, showing every step.

1. Photographs: 8,000 x 3 MB = 24,000 MB. Convert to GB: 24,000 divided by 1,000 = 24 GB.
2. Films: 60 x 1.5 GB = 90 GB (already on the GB rung — no conversion needed; matching rungs before multiplying is the discipline).
3. Songs: 5,000 x 4 MB = 20,000 MB = 20 GB.
4. Sum: 24 + 90 + 20 = 134 GB against 1,000 GB — the library fits with about 866 GB to spare. The drive could hold roughly seven such family libraries.
5. Say the honest conclusion with its caveats: it fits, easily — and the estimate carries the two standing cautions (labels overstate usable space slightly; media sizes vary), which is why the spare 866 GB is comfort rather than a promise.

### Worked example 2 — Freeing a full phone, in the right order

A 128 GB phone reports storage full: the census page shows 30 GB of system and apps, 45 GB of photos and videos, 40 GB of films, 10 GB of music, and the rest scattered. The owner needs 15 GB free for a system update. Walk the remedy in the right order.

1. Read the census before touching anything: the big tenants are photos/videos (45 GB) and films (40 GB) — together over half the phone. Music (10 GB) is modest; documents are lost in the rounding, as always.
2. The safety gate first: before deleting anything, the precious must exist elsewhere — and this phone's photographs have no backup. So step one is not deletion but copying: the 45 GB of photos and videos to the household's external drive (copy 2 of the 3-2-1 rule, begun).
3. Now delete by value, largest first: the watched films — 40 GB released in an evening's decisions. That alone nearly triples the 15 GB target.
4. Then move what is kept but rarely reached: the photo library, now safely copied, can be slimmed on the phone (the system's own offer to keep smaller versions is the household-friendly middle path).
5. State the outcome and the lesson: 40 GB of deletions plus the moved library clears the update and buys years of room — and the order mattered: backup before deletion, census before decisions, value before habit. The phone that began the evening as full is now both emptier and safer than it has ever been.

### Worked example 3 — The 3-2-1 plan for a real family

A family of four: two working parents, two photographing children. Precious data: about 80 GB of family photos and videos, documents (about 2 GB), and the children's schoolwork (about 1 GB). Machines: a family laptop and a desktop; budget modest. Build the 3-2-1 plan with media, rhythms, and costs-in-words.

1. Name the irreplaceable (the one-failure question): the 80 GB of photographs and videos, the documents, the schoolwork — about 83 GB. Everything else (apps, re-downloadable media) needs no backup. The backup is small because the precious is small.
2. Copy 1 exists by definition: the files on the family machines. Copy 2: one 1 TB external drive — comfortably large, cellar-priced (Lesson 1's HDD economics), kept unplugged in a drawer; rhythm: the first Sunday of the month, both parents' and children's new files copied in a half-hour.
3. Copy 3, offsite: the cloud, automatic — the photographs and documents sync from the laptop nightly (the forget-proof rhythm), which also upgrades the plan from monthly to near-current for the most-precious category. The alternative for the same budget: a second small drive swapped at the grandparents' on monthly visits — the rule is satisfied by distance, not by brand.
4. The restore test, dated: one photograph back from the drawer drive and one from the cloud, opened, on the anniversary of starting the plan. Ten minutes, once a year — the only proof that the promise holds.
5. The plan in one sentence: the original on the machines, the monthly drawer drive for the whole 83 GB, the nightly cloud for the photographs and papers, one tested restore a year — 3-2-1 satisfied for the price of one drive and one small subscription, which is the cheapest insurance a household ever buys.

## Visual learning

Two pictures carry this chapter. The first — the two cabinet designs — is the buying picture: HDD and SSD drawn with their mechanisms and their honest trade-offs, and it will serve at every purchase for a decade. The second — the 3-2-1 rule — is the keeping picture, and it is the single most valuable image in this module: the arrangement that turns a bad day into an inconvenience.

- **Figure 2.7** (Lesson 1): Two cabinet designs: the HDD (spinning magnetic disks, a moving arm — mechanical, larger for less money, slower walks) beside the SSD (silent chips — faster, shock-proof, smaller for more money). Both are cabinets: permanent, safe at power-off; the difference is how the shelves are built.
- **Figure 2.8** (Lesson 2-3): The 3-2-1 backup rule: copy 1 the original on your machine; copy 2 on a second kind of media (a USB or external drive); copy 3 offsite (cloud or a relative's home) — three copies, two kinds, one away, so no single failure takes the decade.

## Practical application

- Every storage purchase: the two designs' picture turns the specification line into a decision — SSD for the machine you live on, HDD for the archive you visit, both for the wise desktop. You can now buy by design and purpose, not by the largest number.
- Reading sizes with feeling: 1 TB is about 333,000 photographs or about 660 films — the conversion habit connects every box's number to your own library, and neither overbuying fear nor underbuying ignorance survives it.
- The full-phone evening: the census page plus the right order (backup before deletion, value before habit, move before buy) turns the most common household technology crisis into a quiet hour with a plan.
- The family backup plan: this chapter's final lesson is the one to act on this month — the irreplaceable list, the drawer drive's rhythm, the offsite copy's home, and the dated restore test. Everything needed is ordinary logistics.
- Advising others: the one-failure question (if this drive failed today, what would I never see again?) is the gentlest and most effective technology conversation you can have with anyone you love. It asks about photographs, not gigabytes.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| Buying storage by the biggest number. | Specification sheets sort by capacity, and capacity is the easiest number to compare — so buyers take the terabyte over the fast drive, then wonder why the machine still feels slow. The cabinet's size was never the felt part; its speed was. | Buy by design first (Figure 2.7): the daily machine wants SSD without exception; the archive wants HDD economics. Then buy size within the design. The cellar's shelves are bought by width; the kitchen cupboards are bought by being one step away. |
| Deleting at random when the drive fills. | Panic deletes whatever is easiest to find — usually documents and small items — and frees almost nothing, because documents were never what filled the drive. The census is skipped, value judgements are made in a hurry, and treasures are sometimes lost. | Follow the order the lesson built: census first (the settings page shows what is actually held), backup gate second (the precious exist elsewhere before anything is deleted), then delete by value from the largest category down. Films before photos, photos before songs, documents essentially never. |
| Believing the backup you never test. | A drive copied once and never checked feels like protection — the drawer is full, the box is ticked — but backups fail silently: the copy stalls halfway, the account lapsed, the cable was loose. The first test most households run is the disaster itself. | Date one restore test a year: copy one photograph back from each medium and open it. Ten minutes, annually — and the only proof that the promise holds. An untested backup is an estimate; the module's discipline says estimates get verified. |
| Keeping the backup drive permanently attached. | Convenience leaves the external drive plugged in — and a permanently attached drive shares the machine's whole fate: the power surge, the spilled drink, the theft that takes the bag with the drive in it. Copy 2 becomes a second copy of the risk, not of the files. | The drawer rhythm: plug in, update, unplug, return to drawer. Distance in the same room is enough for copy 2 (different media, different failure); distance across town is copy 3's job. The rule is satisfied by separation, not by ceremony. |
| Confusing full with slow (and fixing the wrong one). | A nearly full drive often runs slowly, so the two problems blur — and owners buy speed (a new machine) when the machine merely needed room, or buy room when the drive was merely a slow design. | Diagnose with the two questions: does the settings page say full or near-full (capacity problem — the census and the three remedies), or is the machine slow at any fullness (speed problem — the design, or Chapter 3's desk)? One question separates the remedies, and both questions are free. |

## Guided practice

### Activity 1 — Your storage census (15 minutes)

Open your machine's settings to the storage page and copy the census into the table — categories, sizes, and your value judgement for each. End with the verdict and the action order. Row one is a completed pattern.

### Activity 2 — The one-failure inventory (10 minutes)

Take five quiet minutes and answer the lesson's question in writing: if this machine failed today, what would I never see again? List the categories and rough sizes — photographs, messages, documents, work, anything else. This list is the irreplaceable, and it is the entire input a backup plan needs. Almost everyone who does this exercise finds the list is small — tens of gigabytes, not terabytes — and that discovery is what makes backup feel possible.

### Activity 3 — Date the restore test (5 minutes, once a year)

Choose this year's restore-test date and write it where you write birthdays: the anniversary of starting, a child's birthday month, the new year — any date that recurs. On the date: copy one photograph back from each backup medium and open it. If everything returns, write done and the date on the plan; if anything does not, you have found the silent failure while it was still free to fix. Ten minutes, once a year, is the entire maintenance cost of sleeping well.

## Exercises

Try every exercise before looking at any answer, and show the arithmetic — the units ladder does the work, but only if you write it. Answers are in the Answer Key at the very end of this chapter, kept separate as always.

**B1.** B1. Name the two drive designs, one mechanism phrase each (what physically does the keeping), and one honest strength each.

> **Hint** — One spins with an arm; one is chips. Strengths: capacity for the money, versus speed and shock-proofing.

**B2.** B2. What does 1 TB mean on the units ladder, and roughly how many 3 MB photos is that?

> **Hint** — The ladder's next rung past GB — a thousand of them. Then 1,000,000 MB divided by 3.

**B3.** B3. State the 3-2-1 rule in one sentence, saying what each number protects against.

> **Hint** — Three copies, two kinds of media, one offsite — one sentence with three because-clauses.

**I1.** I1. A 512 GB laptop drive holds: the system and apps (60 GB), photographs (36 GB at 3 MB each — check the count), and documents (2 GB). How full is the drive, in GB and as a percentage, and how many more 1.5 GB films fit?

> **Hint** — Photographs: 36 GB is 36,000 MB — how many 3 MB photos is that? Then sum, subtract from 512, divide the remainder by 1.5.

**I2.** I2. A friend's backup arrangement: all family photographs copied to an external drive, which lives permanently plugged into the same computer as the originals. Name the rule it satisfies and the rule it breaks, and prescribe the smallest change that completes 3-2-1.

> **Hint** — Count the copies and the kinds of media. Where does the drive live, and what single failure takes both copies at once?

**I3.** I3. Explain why a nearly full phone often becomes slow, using this module's words: the desk, the cabinet, the walks, and the manager's juggling.

> **Hint** — Where does the overflow shelf live (Chapter 3)? What happens to the walks when the cabinet's shelves have no spare room for the shelf's own housekeeping?

**C1.** C1. Recommend a storage arrangement for a photography student with a laptop: about 200 GB of new photographs each year, daily editing work, and a modest budget. Name the designs, the sizes, and the rhythm — and say where the working set lives versus where the archive lives.

> **Hint** — The daily machine wants SSD speed for editing; the growing archive wants HDD economics — and the one-failure question wants 3-2-1 from year one. The 200 GB per year sizes the archive's growth honestly.

**C2.** C2. A household says: we back up to the cloud, so we do not need the drawer drive. Evaluate the arrangement against 3-2-1 — what is satisfied, what is arguably missing, and what single event would expose the gap? Defend your verdict in four sentences.

> **Hint** — Cloud plus original is two copies on two kinds of media with one offsite — count honestly. Then ask what a cloud outage, a lapsed subscription, or a forgotten password does to all three numbers at once — and where the family's internet road fits (Module 1's third limit).

**C3.** C3. Write the storage chapter of your own life in six to eight sentences: your designs, your sizes, your census's largest tenants, your backup's honest state, and the one action this chapter has given you the words to take. Keep it — it is a snapshot of your household's keeping, and next year's version should be safer.

> **Hint** — Use the chapter's words as the frame: the two designs, the ladder's anchors, the census, the one-failure question, the rule, the rhythm, the test. The last sentence is the action — dated, if you can.

## Revision

- The drive is the keeper: permanent, safe without power, until deliberately deleted. Capacity (how many shelves) and speed (how fast the walks) are its two measurable virtues.
- Two designs, one trade: the HDD — spinning magnetic disks and a moving arm — is the cellar: mechanical, larger capacity for less money, slower walks. The SSD — silent chips — is the kitchen cupboards: faster, shock-proof, costlier per gigabyte.
- Choosing: SSD for the machine you live on, HDD for the archive you visit, both for the wise desktop — system and programs on the SSD, the decade's library on the HDD.
- The ladder's top rung: 1 TB is about 1,000 GB — roughly 333,000 photos at 3 MB, or about 660 films at 1.5 GB; and 1 TB against 256 GB is almost four times the keeping. Standing caveats: usable space is less than the label; media sizes are estimates.
- What fills drives, largest first: video, photos, games, music, and documents essentially never. The census page shows your own order — read it before deleting anything.
- Full is the storage limit: warnings, refusals, sluggishness. The remedies in order: census, backup gate (the precious exist elsewhere first), then delete by value, move what is kept, and only then buy.
- Backup is a system: the one-failure question names the irreplaceable (usually tens of GB, not terabytes); 3-2-1 — three copies, two kinds of media, one offsite — is the arrangement; a rhythm keeps it current; one dated restore test a year proves it.
- Before moving on: test yourself without notes — describe both designs, convert 1 TB to photos, recite 3-2-1 with its reasons, and say the right order of acts on a full drive. Chapter 5 turns from the inside to the parts you actually touch: the input and output devices.

## Engineering connection

FDE work (Forward Deployed Engineering): storage sizing is a daily engineering task — a deployment must fit its data on the customer's drives, and the HDD/SSD trade (capacity against speed against budget) is decided with exactly this chapter's frame, just with more zeros. Our engineers also live the backup rule professionally: a deployment without a tested restore path is not finished, whatever the deadline said.

Programming: programs that handle data must respect the cabinet's speeds — reading a file sequentially (cellar order) versus in random small pieces (stairs per piece) can change a task from seconds to hours. The performance instinct that data access patterns matter begins with the two designs in this chapter.

Data work: every dataset lives on a drive, and the analyst's first questions are storage questions — how big, which design, how many walks to load it onto the desk. The census habit (know what fills the shelves before acting) is the same discipline at any scale.

Artificial intelligence: training data and trained models are among the largest files ordinary organisations ever keep, and the archive tier (the cellar, at scale) exists largely because of them. The rule of thumb this chapter taught — speed where you reach daily, capacity where you keep — is the exact logic of the storage tiers that serve AI work.

Your next step in this module: Chapter 5 leaves the inside entirely and examines the parts you meet with your hands — the input devices that carry the world in, and the output devices that carry the answers out. The module's last two chapters are the ones you can touch.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** The HDD (hard disk drive): information kept on spinning magnetic disks, read and written by a moving arm. Strength: larger capacity for less money — the cellar. The SSD (solid state drive): information kept in memory chips, no moving parts. Strength: faster walks, quicker boots, silence, and shock-proofing — the kitchen cupboards.

**B2.** One terabyte is about a thousand gigabytes — the units ladder's next rung: byte, KB, MB, GB, TB, each step a thousand times the last. In photographs at about 3 MB each: 1 TB = 1,000 GB = 1,000,000 MB; 1,000,000 divided by 3 is about 333,000 photographs — a lifetime of taking pictures, honestly citable as about 333,000 (an estimate, labelled).

**B3.** Three copies of the precious files, on two different kinds of media, with at least one copy offsite. The because-clauses: three copies because one copy is no backup; two kinds of media because copies must not share one failure; one offsite because fire, flood, and theft take the machine and the drive beside it. One sentence, three protections.

**I1.** Photograph count: 36 GB = 36,000 MB; 36,000 divided by 3 = 12,000 photographs (a useful cross-check of the stated size). Used space: 60 (system and apps) + 36 (photographs) + 2 (documents) = 98 GB. Against 512 GB, that is 98/512 — about 19 percent full. Free: 512 - 98 = 414 GB. Films that fit: 414 divided by 1.5 = 276 films. With the standing caveats (usable space is less than the label; sizes are estimates), the honest citation is about 276 films, comfortably over two hundred.

**I2.** What is satisfied: two copies exist (original and external drive), on two kinds of media — the 3 and the 2 of the rule are present. What is broken: the 1 — the offsite copy. The drive lives permanently plugged into the same machine as the originals, so the arrangement's copies share every local fate: the power surge, the spilled drink, the theft of the whole setup, the house event. One bad afternoon could take both copies at once. The smallest completing change: unplug the drive between updates (the drawer rhythm) and — to earn the 1 honestly — either swap to a second drive kept at a relative's home on visits, or add cloud syncing for the photographs. The drawer alone adds separation from the machine's daily fate; the relative's drive or the cloud adds the distance that no house event can cross.

**I3.** The mechanism, in the module's words: when the desk overflows, the manager juggles — swapping idle work onto an overflow shelf that lives on the drive, in the cabinet. The walks to that shelf are thousands of times slower than desk speed, which is what slow feels like. A nearly full cabinet squeezes the shelf itself: the drive needs working room of its own to receive the swapped pieces, to rearrange its shelves, and to write new files — and when spare shelves run out, every walk gets slower and some operations stall waiting for room. So a full phone is slow twice over: the desk juggles more (Chapter 3's story), and the cabinet the juggling depends on moves stiffly (this chapter's). The remedy order follows the mechanism: free cabinet room (delete by value, move the archive) so the walks recover, and the juggling itself eases as the desk's tenants shrink with the cleanup.

**C1.** A workable arrangement: the laptop carries an SSD large enough for the working set — the current year's shoots and the editing work — say 512 GB, so launches, edits, and saves run at cupboard speed (the daily machine wants SSD without exception). The archive lives on an external HDD — 2 TB or more, cellar-priced — receiving each finished year's 200 GB at its close: raw and edited photographs, moved from the laptop's working set to the archive's shelves. At 200 GB per year, a 2 TB archive holds about ten years of the course's growth (2,000 divided by 200), honestly sized. The rhythm and the rule from year one: the one-failure question answered with the photographer's own words (the shoots cannot be retaken); copy 2 is the archive drive, unplugged between updates; copy 3 is cloud sync for the best of each shoot or the whole working year, whichever the budget allows. The restore test dated annually — one photograph back from each medium, opened. Where things live, in one sentence: the working set on the laptop's SSD (reached daily), the archive on the external HDD (reached rarely), and the irreplaceable in three places by the rule — speed where reached, capacity where kept, survival by arrangement.

**C2.** What is satisfied: the cloud arrangement gives the household copy 1 (the originals) and copy 3 (offsite, on other people's servers) in one move — the rule's most important number, the 1, is genuinely present. What is arguably missing: the 2 — two kinds of media. Both copies depend on the household's own machines (copy 1) and on the internet road (copy 3): a lapsed subscription, a forgotten password, a provider outage, or a slow road on the day of need leaves the family with one reachable copy. The cloud also syncs deletions in many default configurations — delete on the machine, and the deletion can travel. The single exposing event: any disaster (or subscription lapse) that arrives while the internet road is unavailable — the fire that takes the machine also takes the router, and the photographs that existed only via that road become unreachable at exactly the wrong moment. The verdict and the smallest completion: the household is better protected than most, and honestly incomplete — one modest drawer drive, updated monthly and unplugged between updates, adds the second medium and the offline copy that no outage, password, or sync setting can touch. 3-2-1 fully satisfied for the price of one drive.

**C3.** There is no single correct chapter — yours is yours. A model shape: My laptop carries a 512 GB SSD — the kitchen cupboards — holding the system, my programs, and my working files; daily use runs at cupboard speed, and the machine has survived the drops that would have hurt a spinning design. My archive — the photographs and the old films, the census's largest tenants by far — lives on a 2 TB external HDD in the study drawer: the cellar, bought for its shelves-per-money. On the ladder I know what that means: room for hundreds of thousands of photographs, or a few years of my family's filming at the rate we actually film. My backup's honest state today: copy 1 on the machines, copy 2 on the drawer drive (monthly, when I remember), and — as of this chapter's exercise — a dated plan for copy 3 at a relative's home and a restore test on my birthday month. The one action this chapter gave me the words to take is dated, not vague: the offsite drive swaps hands on the next visit, and the first restore test opens one photograph from each medium — because a backup is a promise, and a restore is the only proof. Marking honestly (your own use): does your chapter name both designs with reasons, size the archive in the ladder's units, name the census's largest tenants, state the backup's real state (not the intended one), and end with one dated action? If all five hold, you have written the chapter the module intended — and next year's version will be its own evidence.
