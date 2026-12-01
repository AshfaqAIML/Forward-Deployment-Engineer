// Course 1 (lit1) — Module 2 Chapter 4 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer, and show the arithmetic — the units ladder does the work, but only if you write it. Answers are in the Answer Key at the very end of this chapter, kept separate as always.",
    beginner: [
      { q: "B1. Name the two drive designs, one mechanism phrase each (what physically does the keeping), and one honest strength each.", hint: "One spins with an arm; one is chips. Strengths: capacity for the money, versus speed and shock-proofing." },
      { q: "B2. What does 1 TB mean on the units ladder, and roughly how many 3 MB photos is that?", hint: "The ladder's next rung past GB — a thousand of them. Then 1,000,000 MB divided by 3." },
      { q: "B3. State the 3-2-1 rule in one sentence, saying what each number protects against.", hint: "Three copies, two kinds of media, one offsite — one sentence with three because-clauses." },
    ],
    intermediate: [
      { q: "I1. A 512 GB laptop drive holds: the system and apps (60 GB), photographs (36 GB at 3 MB each — check the count), and documents (2 GB). How full is the drive, in GB and as a percentage, and how many more 1.5 GB films fit?", hint: "Photographs: 36 GB is 36,000 MB — how many 3 MB photos is that? Then sum, subtract from 512, divide the remainder by 1.5." },
      { q: "I2. A friend's backup arrangement: all family photographs copied to an external drive, which lives permanently plugged into the same computer as the originals. Name the rule it satisfies and the rule it breaks, and prescribe the smallest change that completes 3-2-1.", hint: "Count the copies and the kinds of media. Where does the drive live, and what single failure takes both copies at once?" },
      { q: "I3. Explain why a nearly full phone often becomes slow, using this module's words: the desk, the cabinet, the walks, and the manager's juggling.", hint: "Where does the overflow shelf live (Chapter 3)? What happens to the walks when the cabinet's shelves have no spare room for the shelf's own housekeeping?" },
    ],
    challenging: [
      { q: "C1. Recommend a storage arrangement for a photography student with a laptop: about 200 GB of new photographs each year, daily editing work, and a modest budget. Name the designs, the sizes, and the rhythm — and say where the working set lives versus where the archive lives.", hint: "The daily machine wants SSD speed for editing; the growing archive wants HDD economics — and the one-failure question wants 3-2-1 from year one. The 200 GB per year sizes the archive's growth honestly." },
      { q: "C2. A household says: we back up to the cloud, so we do not need the drawer drive. Evaluate the arrangement against 3-2-1 — what is satisfied, what is arguably missing, and what single event would expose the gap? Defend your verdict in four sentences.", hint: "Cloud plus original is two copies on two kinds of media with one offsite — count honestly. Then ask what a cloud outage, a lapsed subscription, or a forgotten password does to all three numbers at once — and where the family's internet road fits (Module 1's third limit)." },
      { q: "C3. Write the storage chapter of your own life in six to eight sentences: your designs, your sizes, your census's largest tenants, your backup's honest state, and the one action this chapter has given you the words to take. Keep it — it is a snapshot of your household's keeping, and next year's version should be safer.", hint: "Use the chapter's words as the frame: the two designs, the ladder's anchors, the census, the one-failure question, the rule, the rhythm, the test. The last sentence is the action — dated, if you can." },
    ],
  },

  revision: [
    "The drive is the keeper: permanent, safe without power, until deliberately deleted. Capacity (how many shelves) and speed (how fast the walks) are its two measurable virtues.",
    "Two designs, one trade: the HDD — spinning magnetic disks and a moving arm — is the cellar: mechanical, larger capacity for less money, slower walks. The SSD — silent chips — is the kitchen cupboards: faster, shock-proof, costlier per gigabyte.",
    "Choosing: SSD for the machine you live on, HDD for the archive you visit, both for the wise desktop — system and programs on the SSD, the decade's library on the HDD.",
    "The ladder's top rung: 1 TB is about 1,000 GB — roughly 333,000 photos at 3 MB, or about 660 films at 1.5 GB; and 1 TB against 256 GB is almost four times the keeping. Standing caveats: usable space is less than the label; media sizes are estimates.",
    "What fills drives, largest first: video, photos, games, music, and documents essentially never. The census page shows your own order — read it before deleting anything.",
    "Full is the storage limit: warnings, refusals, sluggishness. The remedies in order: census, backup gate (the precious exist elsewhere first), then delete by value, move what is kept, and only then buy.",
    "Backup is a system: the one-failure question names the irreplaceable (usually tens of GB, not terabytes); 3-2-1 — three copies, two kinds of media, one offsite — is the arrangement; a rhythm keeps it current; one dated restore test a year proves it.",
    "Before moving on: test yourself without notes — describe both designs, convert 1 TB to photos, recite 3-2-1 with its reasons, and say the right order of acts on a full drive. Chapter 5 turns from the inside to the parts you actually touch: the input and output devices.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): storage sizing is a daily engineering task — a deployment must fit its data on the customer's drives, and the HDD/SSD trade (capacity against speed against budget) is decided with exactly this chapter's frame, just with more zeros. Our engineers also live the backup rule professionally: a deployment without a tested restore path is not finished, whatever the deadline said.",
    "Programming: programs that handle data must respect the cabinet's speeds — reading a file sequentially (cellar order) versus in random small pieces (stairs per piece) can change a task from seconds to hours. The performance instinct that data access patterns matter begins with the two designs in this chapter.",
    "Data work: every dataset lives on a drive, and the analyst's first questions are storage questions — how big, which design, how many walks to load it onto the desk. The census habit (know what fills the shelves before acting) is the same discipline at any scale.",
    "Artificial intelligence: training data and trained models are among the largest files ordinary organisations ever keep, and the archive tier (the cellar, at scale) exists largely because of them. The rule of thumb this chapter taught — speed where you reach daily, capacity where you keep — is the exact logic of the storage tiers that serve AI work.",
    "Your next step in this module: Chapter 5 leaves the inside entirely and examines the parts you meet with your hands — the input devices that carry the world in, and the output devices that carry the answers out. The module's last two chapters are the ones you can touch.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The HDD (hard disk drive): information kept on spinning magnetic disks, read and written by a moving arm. Strength: larger capacity for less money — the cellar.",
        "The SSD (solid state drive): information kept in memory chips, no moving parts. Strength: faster walks, quicker boots, silence, and shock-proofing — the kitchen cupboards.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "One terabyte is about a thousand gigabytes — the units ladder's next rung: byte, KB, MB, GB, TB, each step a thousand times the last.",
        "In photographs at about 3 MB each: 1 TB = 1,000 GB = 1,000,000 MB; 1,000,000 divided by 3 is about 333,000 photographs — a lifetime of taking pictures, honestly citable as about 333,000 (an estimate, labelled).",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Three copies of the precious files, on two different kinds of media, with at least one copy offsite.",
        "The because-clauses: three copies because one copy is no backup; two kinds of media because copies must not share one failure; one offsite because fire, flood, and theft take the machine and the drive beside it. One sentence, three protections.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Photograph count: 36 GB = 36,000 MB; 36,000 divided by 3 = 12,000 photographs (a useful cross-check of the stated size).",
        "Used space: 60 (system and apps) + 36 (photographs) + 2 (documents) = 98 GB. Against 512 GB, that is 98/512 — about 19 percent full. Free: 512 - 98 = 414 GB.",
        "Films that fit: 414 divided by 1.5 = 276 films. With the standing caveats (usable space is less than the label; sizes are estimates), the honest citation is about 276 films, comfortably over two hundred.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What is satisfied: two copies exist (original and external drive), on two kinds of media — the 3 and the 2 of the rule are present.",
        "What is broken: the 1 — the offsite copy. The drive lives permanently plugged into the same machine as the originals, so the arrangement's copies share every local fate: the power surge, the spilled drink, the theft of the whole setup, the house event. One bad afternoon could take both copies at once.",
        "The smallest completing change: unplug the drive between updates (the drawer rhythm) and — to earn the 1 honestly — either swap to a second drive kept at a relative's home on visits, or add cloud syncing for the photographs. The drawer alone adds separation from the machine's daily fate; the relative's drive or the cloud adds the distance that no house event can cross.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The mechanism, in the module's words: when the desk overflows, the manager juggles — swapping idle work onto an overflow shelf that lives on the drive, in the cabinet. The walks to that shelf are thousands of times slower than desk speed, which is what slow feels like.",
        "A nearly full cabinet squeezes the shelf itself: the drive needs working room of its own to receive the swapped pieces, to rearrange its shelves, and to write new files — and when spare shelves run out, every walk gets slower and some operations stall waiting for room. So a full phone is slow twice over: the desk juggles more (Chapter 3's story), and the cabinet the juggling depends on moves stiffly (this chapter's).",
        "The remedy order follows the mechanism: free cabinet room (delete by value, move the archive) so the walks recover, and the juggling itself eases as the desk's tenants shrink with the cleanup.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "A workable arrangement: the laptop carries an SSD large enough for the working set — the current year's shoots and the editing work — say 512 GB, so launches, edits, and saves run at cupboard speed (the daily machine wants SSD without exception).",
        "The archive lives on an external HDD — 2 TB or more, cellar-priced — receiving each finished year's 200 GB at its close: raw and edited photographs, moved from the laptop's working set to the archive's shelves. At 200 GB per year, a 2 TB archive holds about ten years of the course's growth (2,000 divided by 200), honestly sized.",
        "The rhythm and the rule from year one: the one-failure question answered with the photographer's own words (the shoots cannot be retaken); copy 2 is the archive drive, unplugged between updates; copy 3 is cloud sync for the best of each shoot or the whole working year, whichever the budget allows. The restore test dated annually — one photograph back from each medium, opened.",
        "Where things live, in one sentence: the working set on the laptop's SSD (reached daily), the archive on the external HDD (reached rarely), and the irreplaceable in three places by the rule — speed where reached, capacity where kept, survival by arrangement.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "What is satisfied: the cloud arrangement gives the household copy 1 (the originals) and copy 3 (offsite, on other people's servers) in one move — the rule's most important number, the 1, is genuinely present.",
        "What is arguably missing: the 2 — two kinds of media. Both copies depend on the household's own machines (copy 1) and on the internet road (copy 3): a lapsed subscription, a forgotten password, a provider outage, or a slow road on the day of need leaves the family with one reachable copy. The cloud also syncs deletions in many default configurations — delete on the machine, and the deletion can travel.",
        "The single exposing event: any disaster (or subscription lapse) that arrives while the internet road is unavailable — the fire that takes the machine also takes the router, and the photographs that existed only via that road become unreachable at exactly the wrong moment.",
        "The verdict and the smallest completion: the household is better protected than most, and honestly incomplete — one modest drawer drive, updated monthly and unplugged between updates, adds the second medium and the offline copy that no outage, password, or sync setting can touch. 3-2-1 fully satisfied for the price of one drive.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "There is no single correct chapter — yours is yours. A model shape: My laptop carries a 512 GB SSD — the kitchen cupboards — holding the system, my programs, and my working files; daily use runs at cupboard speed, and the machine has survived the drops that would have hurt a spinning design. My archive — the photographs and the old films, the census's largest tenants by far — lives on a 2 TB external HDD in the study drawer: the cellar, bought for its shelves-per-money. On the ladder I know what that means: room for hundreds of thousands of photographs, or a few years of my family's filming at the rate we actually film. My backup's honest state today: copy 1 on the machines, copy 2 on the drawer drive (monthly, when I remember), and — as of this chapter's exercise — a dated plan for copy 3 at a relative's home and a restore test on my birthday month. The one action this chapter gave me the words to take is dated, not vague: the offsite drive swaps hands on the next visit, and the first restore test opens one photograph from each medium — because a backup is a promise, and a restore is the only proof.",
        "Marking honestly (your own use): does your chapter name both designs with reasons, size the archive in the ladder's units, name the census's largest tenants, state the backup's real state (not the intended one), and end with one dated action? If all five hold, you have written the chapter the module intended — and next year's version will be its own evidence.",
      ],
    },
  ],
};
