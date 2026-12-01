// Course 1 (lit1) — Module 2 Chapter 4 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry this chapter. The first — the two cabinet designs — is the buying picture: HDD and SSD drawn with their mechanisms and their honest trade-offs, and it will serve at every purchase for a decade. The second — the 3-2-1 rule — is the keeping picture, and it is the single most valuable image in this module: the arrangement that turns a bad day into an inconvenience.",
    figures: [
      { number: "Figure 2.7", ref: "Lesson 1", note: "Two cabinet designs: the HDD (spinning magnetic disks, a moving arm — mechanical, larger for less money, slower walks) beside the SSD (silent chips — faster, shock-proof, smaller for more money). Both are cabinets: permanent, safe at power-off; the difference is how the shelves are built." },
      { number: "Figure 2.8", ref: "Lesson 2-3", note: "The 3-2-1 backup rule: copy 1 the original on your machine; copy 2 on a second kind of media (a USB or external drive); copy 3 offsite (cloud or a relative's home) — three copies, two kinds, one away, so no single failure takes the decade." },
    ],
    tables: [
      "One table supports this chapter: the storage-census worksheet in Guided practice — your own machine's categories, sizes, and value judgements, ending in a verdict and an action order. It is Lesson 2's census performed on your own drive, and it feeds directly into Activity 2's backup plan.",
    ],
  },

  practical: [
    "Every storage purchase: the two designs' picture turns the specification line into a decision — SSD for the machine you live on, HDD for the archive you visit, both for the wise desktop. You can now buy by design and purpose, not by the largest number.",
    "Reading sizes with feeling: 1 TB is about 333,000 photographs or about 660 films — the conversion habit connects every box's number to your own library, and neither overbuying fear nor underbuying ignorance survives it.",
    "The full-phone evening: the census page plus the right order (backup before deletion, value before habit, move before buy) turns the most common household technology crisis into a quiet hour with a plan.",
    "The family backup plan: this chapter's final lesson is the one to act on this month — the irreplaceable list, the drawer drive's rhythm, the offsite copy's home, and the dated restore test. Everything needed is ordinary logistics.",
    "Advising others: the one-failure question (if this drive failed today, what would I never see again?) is the gentlest and most effective technology conversation you can have with anyone you love. It asks about photographs, not gigabytes.",
  ],

  mistakes: [
    { mistake: "Buying storage by the biggest number.", why: "Specification sheets sort by capacity, and capacity is the easiest number to compare — so buyers take the terabyte over the fast drive, then wonder why the machine still feels slow. The cabinet's size was never the felt part; its speed was.", fix: "Buy by design first (Figure 2.7): the daily machine wants SSD without exception; the archive wants HDD economics. Then buy size within the design. The cellar's shelves are bought by width; the kitchen cupboards are bought by being one step away." },
    { mistake: "Deleting at random when the drive fills.", why: "Panic deletes whatever is easiest to find — usually documents and small items — and frees almost nothing, because documents were never what filled the drive. The census is skipped, value judgements are made in a hurry, and treasures are sometimes lost.", fix: "Follow the order the lesson built: census first (the settings page shows what is actually held), backup gate second (the precious exist elsewhere before anything is deleted), then delete by value from the largest category down. Films before photos, photos before songs, documents essentially never." },
    { mistake: "Believing the backup you never test.", why: "A drive copied once and never checked feels like protection — the drawer is full, the box is ticked — but backups fail silently: the copy stalls halfway, the account lapsed, the cable was loose. The first test most households run is the disaster itself.", fix: "Date one restore test a year: copy one photograph back from each medium and open it. Ten minutes, annually — and the only proof that the promise holds. An untested backup is an estimate; the module's discipline says estimates get verified." },
    { mistake: "Keeping the backup drive permanently attached.", why: "Convenience leaves the external drive plugged in — and a permanently attached drive shares the machine's whole fate: the power surge, the spilled drink, the theft that takes the bag with the drive in it. Copy 2 becomes a second copy of the risk, not of the files.", fix: "The drawer rhythm: plug in, update, unplug, return to drawer. Distance in the same room is enough for copy 2 (different media, different failure); distance across town is copy 3's job. The rule is satisfied by separation, not by ceremony." },
    { mistake: "Confusing full with slow (and fixing the wrong one).", why: "A nearly full drive often runs slowly, so the two problems blur — and owners buy speed (a new machine) when the machine merely needed room, or buy room when the drive was merely a slow design.", fix: "Diagnose with the two questions: does the settings page say full or near-full (capacity problem — the census and the three remedies), or is the machine slow at any fullness (speed problem — the design, or Chapter 3's desk)? One question separates the remedies, and both questions are free." },
  ],

  guided: [
    {
      title: "Activity 1 — Your storage census (15 minutes)",
      text: "Open your machine's settings to the storage page and copy the census into the table — categories, sizes, and your value judgement for each. End with the verdict and the action order. Row one is a completed pattern.",
      tableNote: "Table 1 — My machine's storage census",
      headers: ["Category (as the settings page shows it)", "Size", "Replaceable? (my judgement)"],
      widths: [44, 18, 38],
      rows: [
        ["Photos and videos", "45 GB", "No — the irreplaceable; backup's first duty"],
        ["(your category)", "(fill in)", "(fill in)"],
        ["(your category)", "(fill in)", "(fill in)"],
        ["(your category)", "(fill in)", "(fill in)"],
        ["System and apps", "(fill in)", "Yes — re-installable; never the backup's problem"],
      ],
      tableAfter: "Read the finished table as three sentences: what fills my machine (largest first), what is irreplaceable (the backup list), and what the first action would be if a full warning came tomorrow. That third sentence is the right order of acts, written before the panic — which is the only time it can be written well.",
    },
    {
      title: "Activity 2 — The one-failure inventory (10 minutes)",
      text: "Take five quiet minutes and answer the lesson's question in writing: if this machine failed today, what would I never see again? List the categories and rough sizes — photographs, messages, documents, work, anything else. This list is the irreplaceable, and it is the entire input a backup plan needs. Almost everyone who does this exercise finds the list is small — tens of gigabytes, not terabytes — and that discovery is what makes backup feel possible.",
    },
    {
      title: "Activity 3 — Date the restore test (5 minutes, once a year)",
      text: "Choose this year's restore-test date and write it where you write birthdays: the anniversary of starting, a child's birthday month, the new year — any date that recurs. On the date: copy one photograph back from each backup medium and open it. If everything returns, write done and the date on the plan; if anything does not, you have found the silent failure while it was still free to fix. Ten minutes, once a year, is the entire maintenance cost of sleeping well.",
    },
  ],
};
