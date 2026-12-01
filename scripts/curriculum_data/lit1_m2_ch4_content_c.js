// Course 1 (lit1) — Module 2 Chapter 4 content, part C: Lesson 3 (the
// 3-2-1 backup rule) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The keeper's duty: backup as a system",
      paras: [
        "Module 1 planted the backup habit in one line: precious files get a second copy somewhere else. This lesson, at the storage chapter's heart, grows that line into a system — the 3-2-1 rule — with the reasoning, the media, the timing, and the plan for a real household. Of everything in this module, this lesson is the one whose absence costs households the most.",
      ],
      concepts: [
        {
          term: "Why backup, said plainly — the one-failure question",
          what: "Backup answers one question: if this drive failed today, or this machine were lost today, what would I never see again? Whatever appears in that answer must exist in more than one place.",
          why: "Drives are hardware, and hardware fails — usually without warning. Phones are carried, and carried things are dropped and lost. The question is not whether a failure will come, but whether it will be an inconvenience or a catastrophe — and that difference is decided entirely before the day, by how many copies exist.",
          how: "The honest exercise takes five minutes and is this lesson's first act: walk your memory through the question — photos of whom? messages from whom? documents of what? — and write the short list of the irreplaceable. The list is almost always family: photographs and videos, letters and messages, records and certificates, and the work of years. The census lesson returns in a new role: not what fills the drive, but what must survive it. Everything else — the apps, the re-downloadable films and songs, the replaceable — needs no backup, and knowing that keeps the backup small and therefore actually done.",
          where: "Every household's drawer of birth certificates (the paper precedent: we already know this rule for documents); the friend whose phone fell in the bath; the neighbour whose laptop was stolen with the only copies of a decade's photographs.",
          connects: "Module 1's partnership frame sharpens here: the machine keeps the copies, but only a person decides what is precious and whether the copies exist. No software can want your photographs on your behalf.",
        },
        {
          term: "The 3-2-1 rule — the standard, explained",
          what: "The 3-2-1 rule is the backup standard used by professionals and households alike: three copies of precious files, on two different kinds of media, with at least one copy kept offsite — away from the machine and the house.",
          why: "Each number answers a specific failure. Three copies, because one copy is no backup and two copies share more risks than is comfortable. Two kinds of media, because media fail in shared ways — one bad drive model, one bad batch, one bad habit. One offsite, because some failures are not about drives at all: fire, flood, theft, and the lost bag take the machine and the drive beside it.",
          how: "Walk the rule for a typical household. Copy 1: the original — the photos on the laptop, as they live now. Copy 2: on a second kind of media — an external drive (the household cellar, from Lesson 1) that is plugged in, updated, and unplugged again; the unplugging matters, because a drive permanently attached shares the machine's electrical and accidental fate. Copy 3: offsite — either cloud storage (the rented storeroom across town, reached through the internet) or a second external drive kept at a relative's home and swapped on visits. Every element of the rule is ordinary household logistics; none of it is technical wizardry — and Figure 2.8 draws the whole arrangement in one picture.",
          where: "Every backup guide in the world, from family technology columns to corporate security policies — because the arithmetic of risk is the same at every scale.",
          connects: "The rule completes Module 1's backup habit and uses both storage designs from Lesson 1 (the external HDD cellar for copy 2; the cloud's servers for copy 3). The last question — when — is the final concept.",
        },
        {
          term: "When and how — the rhythm that makes it real",
          what: "A backup is a rhythm, not an event: precious files copied on a regular schedule, with the offsite copy refreshed on a slower rhythm, and one honest test a year — restore something, and see it return.",
          why: "The failed backup in the wild is almost never an absent backup; it is a stale one — the drive in the drawer last plugged in two years ago, faithfully holding the first half of the decade. A rule without a rhythm becomes that drawer.",
          how: "Choose the rhythm by how much you could bear to lose: monthly suits modest lives; weekly suits families taking photographs daily; automatic cloud sync suits everyone who will forget (which is everyone, sometimes). Attach the rhythm to something that already happens — the first Sunday of the month, the visit to the relative (swap the offsite drive then), the phone's own nightly backup schedule. And once a year, the step everyone skips and no professional does: restore something — copy one photograph back from each medium and open it. A backup is a promise; a restore test is the only proof the promise still holds. (The untested backup is Module 1's estimate discipline in a new coat: labelled as protection, but never verified.)",
          where: "The calendar reminder; the drawer drive's plug-in evening; the annual restore test that takes ten minutes and buys a year of sleeping well.",
          connects: "With rhythm and test, the storage chapter closes the loop the module opened: hardware understood (this chapter), limits named (Module 1), habits systematic (here). The keeper's duty, discharged, is what lets you use every other part of the machine with a light heart.",
        },
      ],
      exercise: {
        title: "Exercise — Write your household's backup plan",
        task: "On one page, write your household's backup plan: (1) the list of the irreplaceable (five minutes of honest memory); (2) copy 2's medium and its rhythm; (3) copy 3's medium and its home, and when it refreshes; (4) the date of this year's restore test. Then mark every item that exists today versus exists in intention — and give the plan a score out of four.",
        hint: "Copy 2 wants a second kind of media (an external drive, unplugged between uses). Copy 3 wants distance (cloud, or a drive at a relative's). The score is honest only if today is the test date.",
        solution: [
          "A model plan: (1) Irreplaceable — the family photographs and videos (about 60 GB), the message histories, the children's schoolwork, the identity documents (photographed), the work files. (2) Copy 2 — the 1 TB external drive in the study drawer; updated the first Sunday of each month, unplugged between updates. (3) Copy 3 — a cloud account for the photographs and documents, syncing automatically; the offsite drive swapped at grandmother's on visits. (4) Restore test — this year on the birthday month: one photograph back from the drawer drive, one from the cloud, both opened.",
          "The honest score: count each of the four items that exists today — the list written, copy 2 plugged in within its rhythm, copy 3 actually distant, the restore test dated (or done). Most households score two on first writing; the plan's value is that the gaps now have names and dates.",
          "The chapter's closing check: a plan of four is 3-2-1 satisfied — three copies (original, drawer, away), two kinds of media (machine drive plus external drive; the cloud adds a third), one offsite. If any number of the rule is missing, the plan says which — and that sentence is the whole reason the rule exists.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — What a terabyte honestly holds",
      setup: "A shop offers a 1 TB external drive. A family wants to know whether it holds their library: 8,000 photographs at about 3 MB each, 60 films at about 1.5 GB each, and 5,000 songs at about 4 MB each. Answer with the ladder, showing every step.",
      steps: [
        "Photographs: 8,000 x 3 MB = 24,000 MB. Convert to GB: 24,000 divided by 1,000 = 24 GB.",
        "Films: 60 x 1.5 GB = 90 GB (already on the GB rung — no conversion needed; matching rungs before multiplying is the discipline).",
        "Songs: 5,000 x 4 MB = 20,000 MB = 20 GB.",
        "Sum: 24 + 90 + 20 = 134 GB against 1,000 GB — the library fits with about 866 GB to spare. The drive could hold roughly seven such family libraries.",
        "Say the honest conclusion with its caveats: it fits, easily — and the estimate carries the two standing cautions (labels overstate usable space slightly; media sizes vary), which is why the spare 866 GB is comfort rather than a promise.",
      ],
    },
    {
      title: "Worked example 2 — Freeing a full phone, in the right order",
      setup: "A 128 GB phone reports storage full: the census page shows 30 GB of system and apps, 45 GB of photos and videos, 40 GB of films, 10 GB of music, and the rest scattered. The owner needs 15 GB free for a system update. Walk the remedy in the right order.",
      steps: [
        "Read the census before touching anything: the big tenants are photos/videos (45 GB) and films (40 GB) — together over half the phone. Music (10 GB) is modest; documents are lost in the rounding, as always.",
        "The safety gate first: before deleting anything, the precious must exist elsewhere — and this phone's photographs have no backup. So step one is not deletion but copying: the 45 GB of photos and videos to the household's external drive (copy 2 of the 3-2-1 rule, begun).",
        "Now delete by value, largest first: the watched films — 40 GB released in an evening's decisions. That alone nearly triples the 15 GB target.",
        "Then move what is kept but rarely reached: the photo library, now safely copied, can be slimmed on the phone (the system's own offer to keep smaller versions is the household-friendly middle path).",
        "State the outcome and the lesson: 40 GB of deletions plus the moved library clears the update and buys years of room — and the order mattered: backup before deletion, census before decisions, value before habit. The phone that began the evening as full is now both emptier and safer than it has ever been.",
      ],
    },
    {
      title: "Worked example 3 — The 3-2-1 plan for a real family",
      setup: "A family of four: two working parents, two photographing children. Precious data: about 80 GB of family photos and videos, documents (about 2 GB), and the children's schoolwork (about 1 GB). Machines: a family laptop and a desktop; budget modest. Build the 3-2-1 plan with media, rhythms, and costs-in-words.",
      steps: [
        "Name the irreplaceable (the one-failure question): the 80 GB of photographs and videos, the documents, the schoolwork — about 83 GB. Everything else (apps, re-downloadable media) needs no backup. The backup is small because the precious is small.",
        "Copy 1 exists by definition: the files on the family machines. Copy 2: one 1 TB external drive — comfortably large, cellar-priced (Lesson 1's HDD economics), kept unplugged in a drawer; rhythm: the first Sunday of the month, both parents' and children's new files copied in a half-hour.",
        "Copy 3, offsite: the cloud, automatic — the photographs and documents sync from the laptop nightly (the forget-proof rhythm), which also upgrades the plan from monthly to near-current for the most-precious category. The alternative for the same budget: a second small drive swapped at the grandparents' on monthly visits — the rule is satisfied by distance, not by brand.",
        "The restore test, dated: one photograph back from the drawer drive and one from the cloud, opened, on the anniversary of starting the plan. Ten minutes, once a year — the only proof that the promise holds.",
        "The plan in one sentence: the original on the machines, the monthly drawer drive for the whole 83 GB, the nightly cloud for the photographs and papers, one tested restore a year — 3-2-1 satisfied for the price of one drive and one small subscription, which is the cheapest insurance a household ever buys.",
      ],
    },
  ],
};
