// Course 1 (lit1) — Module 2 Chapter 4 content, part B: Lesson 2 (what
// the numbers hold; full) + terminology. Lesson 3 + worked examples in C.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The numbers: what a terabyte holds, and what full means",
      paras: [
        "Storage numbers are the largest on any specification sheet — hundreds of gigabytes, now terabytes — and therefore the easiest to read without feeling. This lesson turns the big numbers into everyday units you can feel, then walks the arithmetic and the behaviour of a drive that fills up.",
      ],
      concepts: [
        {
          term: "Terabyte — the new everyday unit",
          what: "A terabyte (TB) is about a thousand gigabytes: on Module 1's units ladder, one more rung — byte, KB, MB, GB, TB — each step a thousand times the last.",
          why: "Specification sheets have moved to TB, while daily life still thinks in photos, films, and songs. Without the conversion habit, buyers cannot connect the sheet's number to their own library — and either overbuy in fear or underbuy in ignorance.",
          how: "Climb the ladder with everyday anchors, using the arithmetic the math check verified: one TB is 1,000 GB. Photos at about 3 MB each: 1,000 GB is 1,000,000 MB, and 1,000,000 divided by 3 is about 333,000 photos — a lifetime of taking pictures, kept in a shirt-pocket-sized drive. Films at about 1.5 GB each: 1,000 divided by 1.5 is about 660 films — more than a year of watching one every evening, with weekends off. And the comparison that sizes the rung: 1 TB against 256 GB is 1,000 to 256 — almost four times the keeping (the honest figure is 3.9). Two cautions from Module 1, both still true: usable space is somewhat less than the label (the system and formatting take their share), and media sizes vary — the anchors are estimates, labelled as such.",
          where: "Every current specification sheet; the settings page of your own devices; the shelves of every shop.",
          connects: "Module 1's units ladder gains its top rung here, and the same discipline — match units before dividing, label estimates as estimates — carries straight over. The fullness arithmetic below uses the same ladder, downwards.",
        },
        {
          term: "What fills a drive — the honest census",
          what: "What actually fills home drives, largest first: films and video; photos; games; music (modestly); documents (almost nothing, always). The system and installed programs take their steady share too.",
          why: "Beginners facing a full drive delete randomly — a document here, a contact there — and free almost nothing, because documents were never the problem. The census directs the cleanup to where the bytes actually live.",
          how: "Order the tenants by appetite, with the anchors you own: a film is about 1.5 GB — one film equals roughly five hundred 3 MB photos; a modern game can be tens of gigabytes — one game can outweigh a decade of documents; a song is about 3 to 5 MB — a thousand songs fit in a few GB; and a page of text is a few KB — ten thousand pages weigh less than one minute of video. Then the practical census: your device's settings show storage usage by category, and the truthful picture it draws is almost always video-first. The cleanup order follows the census: films watched and games finished before photos, photos before songs, and documents essentially never.",
          where: "The Settings, then Storage page of any phone or computer; the evening a household spends arguing about what to delete; the shop shelf where the next drive size is priced.",
          connects: "Module 1 Chapter 4's anchors (a page is KB, a photo is MB, an hour of video is hundreds of MB) grow up here into the TB era. The census also feeds the backup lesson: what fills drives is exactly what backup must protect.",
        },
        {
          term: "Full — the diagnosis and the right order of acts",
          what: "A full drive announces itself with warnings and refusals, and often with general sluggishness before the warnings. The remedies, in the right order: delete what is not valued, move what is valued to other media, and only then buy more keeping.",
          why: "Full is the storage limit from Module 1 Chapter 4, and it does not clear on restart — the files are permanent by design. Acting in the wrong order wastes money (buying capacity before finding the duplicate films) or loses treasures (deleting in panic what was never copied elsewhere).",
          how: "The order, with reasons. First the census (the settings page) — you cannot decide what to release until you know what is held. Then delete: the duplicate photos, the finished games, the watched films — value is the question, and it is a human question (the partnership, as always). Then move: the decade of photos to an external drive or the cloud — kept, but off the machine's shelves; this is backup's first cousin and often done the same afternoon. Then, if honest need exceeds honest keeping, buy — the next size up, the design this chapter taught you to choose. One important safety note before deleting anything precious: the backup rule of Lesson 3 comes before deletion, not after — never make the only copy of something the copy you delete.",
          where: "The phone that refuses a wedding photo; the laptop that cannot update for want of 5 GB; the household's free-the-machine afternoon.",
          connects: "This is Module 1 Chapter 4's freeing-space lesson, now with the census habit and the safety ordering. It also sets up the chapter's final lesson: fullness is about capacity, but backup is about survival — related duties, different arithmetic.",
        },
      ],
      figure: {
        file: "lit1_m2_ch4_fig2_backup.png",
        caption: "Figure 2.8 — The 3-2-1 backup rule: three copies, two kinds of media, one copy offsite.",
        reading: [
          "Reading the picture: three boxes for the three copies — copy 1, the original, on your machine; copy 2, on a second kind of media (a USB drive or external drive); copy 3, offsite: cloud storage, or a drive kept at a relative's home. The arrows run from the original to the two others.",
          "Read the two middle lines as the rule's reasons: two kinds of media means the copies do not share one failure (a machine failure, a drive failure, a house event); one copy away from the house means fire, flood, and theft take at most one of the three. A bad day, however bad, is one bad day — not the end of a decade.",
          "Use the picture as a checklist this month: point at your copy 1 (you have it — you are reading this), then decide copy 2's medium and copy 3's home. The bottom line carries the chapter's wisdom: back up what you cannot replace; re-download what you can.",
        ],
      },
      exercise: {
        title: "Exercise — The terabyte tour",
        task: "On paper, using the ladder and the anchors: (1) A 1 TB drive holds photos at about 3 MB each — how many? (2) The same drive holds films at about 1.5 GB each — how many? (3) A 256 GB phone has 40 GB used by the system and apps — how many 3 MB photos fit in the free space? (4) Your library is 6,000 photos (3 MB each) and 40 films (1.5 GB each) — does it fit in 1 TB? Show every sum, and check one answer a second way.",
        hint: "Convert everything to the same rung before dividing: 1 TB = 1,000 GB = 1,000,000 MB. For (4), sum the photos' MB and the films' GB separately, then compare each (or their sum) against the drive.",
        solution: [
          "1 — 1 TB = 1,000,000 MB; 1,000,000 divided by 3 is about 333,000 photos. (Cite as about 333,000 — an estimate on an estimate, honestly.)",
          "2 — 1,000 GB divided by 1.5 GB per film is about 660 films.",
          "3 — Free space: 256 - 40 = 216 GB = 216,000 MB; 216,000 divided by 3 = 72,000 photos.",
          "4 — Photos: 6,000 x 3 MB = 18,000 MB = 18 GB. Films: 40 x 1.5 GB = 60 GB. Total: 18 + 60 = 78 GB against 1,000 GB — it fits with about 922 GB to spare. Second-way check on the films: 60 GB holds 60 divided by 1.5 = 40 films, the number we started from — the round trip agrees.",
          "Score yourself: four correct sums with units matched earns full marks. The check in (4) deserves a note: verifying by the round trip (compute, then convert back) is the habit that catches arithmetic slips — and it is the same two-way check every worked example in this course performs.",
        ],
      },
    },
  ],

  terminology: [
    ["drive", "the storage part: permanent keeping, safe without power, until deliberately deleted — the cabinet, the keeper"],
    ["HDD (hard disk drive)", "the spinning design: information kept on rapidly rotating magnetic disks, read and written by a moving arm — mechanical, larger capacity for less money, slower walks"],
    ["SSD (solid state drive)", "the chip design: information kept in memory chips with no moving parts — silent, faster, shock-proof, costlier per gigabyte"],
    ["terabyte (TB)", "about a thousand gigabytes — the ladder's next rung; roughly 333,000 photos at 3 MB, or about 660 films at 1.5 GB"],
    ["external drive", "a drive in its own case, plugged in by cable when needed — the household cellar, portable"],
    ["cloud storage", "keeping files on other people's servers, reached through the internet — a rented storeroom across town (Module 2 revisits Module 1's definition)"],
    ["census (storage usage)", "the settings page's breakdown of what fills a drive by category — the map that directs any cleanup"],
    ["full (the storage limit)", "the drive at capacity: warnings, refusals, and often sluggishness; remedies in order — delete, move, then buy"],
    ["backup", "a second (and third) copy of precious files, kept somewhere else — the habit that turns a disaster into an inconvenience"],
    ["3-2-1 rule", "the backup standard: three copies of precious files, on two kinds of media, with one copy offsite"],
    ["offsite copy", "the backup copy kept away from the machine and the house — the one a fire cannot reach"],
    ["archive", "kept files that are rarely reached for — the cellar's natural contents, and the HDD's natural customer"],
  ],
};
