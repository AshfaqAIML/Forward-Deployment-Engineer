// Course 1 (lit1) — Module 2 Chapter 4 content, part A.
// Chapter: "Hard Drives, SSDs and Storage" (Module 2 — Understanding
// Computer Hardware). Arithmetic in scripts/lit1_m2_math_check.py
// (1000-based units; TB conversions verified).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "Hard Drives, SSDs and Storage",
    coverTitle: "Hard Drives, SSDs and Storage",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 4 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: M1 Ch2-4 (backups, the units ladder, the storeroom); M2 Ch1-3",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 4: Hard drives, SSDs and storage · FDE Academy",
    intro: {
      para: "The module has visited the worker and the desk. This chapter walks to the far side of the room, to the helper you own the most of and think about the least: the drive, the cabinet, the keeper of everything. Your photos, your messages, your documents, the programs themselves — all of them live here, on shelves you have never seen.",
      para2: "Storage earned its own chapter for three reasons. First, because it is where your digital life actually resides, and where loss actually happens. Second, because it is the one hardware category where two genuinely different designs compete — the spinning hard disk drive and the silent solid state drive — and choosing between them is a decision you will make for every machine you ever own. Third, because the storage numbers are the biggest on any specification sheet, and this chapter makes them honest: what a terabyte holds, what full really means, and what to do when it arrives.",
      para3: "Three lessons carry the work. Lesson 1 defines the drive's job and meets the two designs. Lesson 2 does the capacity arithmetic — terabytes in everyday units — and the fullness arithmetic: what to delete, move, or buy when the warnings come. Lesson 3 is the chapter's heart: the backup habit made systematic, with the 3-2-1 rule that protects everything you cannot replace.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The storage vocabulary is the most practical in the whole course — these words appear on every box, in every settings page, and in every moment of loss or relief you will ever have with a machine.",
    workedIntro: "The worked examples are the household arithmetic of storage: what a terabyte honestly holds, diagnosing a full drive, and building a real 3-2-1 backup plan for a real family. Each one shows every step, in the units ladder you have owned since Module 1.",
  },

  objectives: [
    "Define the drive's job: permanent keeping, safe without power, until deliberately deleted.",
    "Describe the HDD: spinning magnetic disks, a moving arm, mechanical, larger capacity for less money.",
    "Describe the SSD: memory chips, no moving parts, silent, faster, more shock-proof, costlier per gigabyte.",
    "Compare the two designs honestly for a given life: speed against capacity against price.",
    "Convert terabytes into photos, films, and songs using the units ladder.",
    "Diagnose a full drive and act: delete, move to other media, or upgrade — in the right order.",
    "Build a 3-2-1 backup plan: three copies, two kinds of media, one copy offsite.",
  ],

  familiar: {
    paras: [
      "Two families keep their household possessions. The first family uses a large cellar: wide shelves, room for decades of things, and a lamp you must walk downstairs to switch on. The walk is slow, but the cellar holds everything, and it costs little to add another shelf. The second family uses a wall of cupboards in the kitchen itself: smaller, but everything is one step away, and no stairs are ever climbed.",
      "Neither family is wrong. The cellar is capacity and economy; the kitchen cupboards are speed and convenience. A wise household might use both: the everyday plates in the kitchen, the Christmas decorations in the cellar. The choice is not a contest between good and bad — it is a match between what is kept and how often it is reached for.",
      "The computer industry made exactly this pair of choices. The hard disk drive is the cellar: spinning disks, mechanical, vast capacity for the money, slower to reach. The solid state drive is the kitchen cupboards: chips, silent, quick, smaller for the price. And your machine — like the wise household — may well use both, or may have chosen one for reasons this chapter will teach you to evaluate yourself. By the end, the letters HDD and SSD on a specification sheet will read to you as cellar or kitchen: an honest, decidable trade.",
    ],
    transition: "We begin with the job itself — what a drive is and does — before the two designs compete for it.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The cabinet and its two designs",
      paras: [
        "One job, two ways of doing it. This lesson fixes the drive's definition firmly, then walks both designs slowly enough that their trade-offs become permanent intuitions rather than memorised bullet points.",
      ],
      concepts: [
        {
          term: "The drive, defined — the keeper",
          what: "The drive is the storage hardware: the part that keeps information permanently, safe without power, until it is deliberately deleted. In the chapter's kitchen it is the pantry; in the office it is the filing cabinet.",
          why: "Module 1 defined storage as a stage; this module must define it as a part, because it is the part you buy by size, fill by living, lose by accident, and protect by habit. The definition's last clause — until deliberately deleted — is the one that makes backup a moral duty rather than a technical option.",
          how: "Everything on the drive is files: named containers, organised into folders, kept in order by the operating system — the manager, still doing its job of maintaining the cabinet's catalogue. The drive's two measurable virtues, established in Chapter 2's geography lesson, are capacity (how many bytes of shelves) and speed (how fast the walks). Capacity fills; speed is felt on every launch, every boot, and every save. The two designs of the rest of this lesson trade those virtues differently — that is the whole story.",
          where: "One drive inside every computer, phone, and tablet; the USB stick and memory card are portable drives; servers are rooms of them; the cloud is other people's drives, rented.",
          connects: "This is the last of the three great internals to receive its chapter — the worker (Chapter 2) and the desk (Chapter 3) now stand beside their keeper. The geography lesson's toll — desk speed against cabinet walks — becomes fully concrete in this chapter's second design.",
        },
        {
          term: "The HDD — the spinning cellar",
          what: "A hard disk drive keeps information on rigid magnetic disks that spin rapidly, read and written by a moving arm that skims above their surfaces like a needle over a record.",
          why: "The HDD is the older design and still the champion of cheap capacity — and its mechanical nature explains everything about how it feels: the hum, the seeking clicks, the patient boots, and its vulnerability to shocks while running.",
          how: "Picture the cellar, mechanised: several disks stacked on one spindle, spinning; one arm moving across them to reach the right track. To read a file, the drive must wait for the disk to rotate the right part under the arm — a physical wait, measured in thousandths of a second, which sounds tiny until a machine performs millions of waits. That is the cellar's staircase: each walk costs steps. The rewards are capacity and price: for the money that buys a modest kitchen cupboard of SSD, the cellar offers shelves several times larger — the honest arithmetic of why big archives and tight budgets still choose HDD.",
          where: "Desktop machines where capacity matters more than speed; external backup drives; old laptops still in service; the archives of every large organisation.",
          connects: "Chapter 3's juggling meets this design at its weakest point: an overflowing desk on an HDD machine juggles through slow walks, so the overflow hurts more. The upgrade story of Chapter 3's worked example — the SSD that transforms an old machine — is this chapter's next concept.",
        },
        {
          term: "The SSD — the kitchen cupboards",
          what: "A solid state drive keeps information in memory chips, with no moving parts at all: nothing spins, nothing seeks, nothing hums.",
          why: "The SSD is the design that changed everyday computing's feel — faster boots, instant-feeling launches, silent machines, and survival of the drops that killed spinning drives. Its cost is honest too: more money per gigabyte, so capacity at SSD prices buys less.",
          how: "The cupboard metaphor is exact: the chips are shelves one step away — every reach takes the same tiny time, whatever is reached for. No rotation waits, no arm movements; a file's pieces are gathered in parallel, at electronic speed. This is why the SSD's gift is felt most in the many small walks of daily computing — launching, booting, opening many files — rather than in one giant copy, where both designs get to stretch. The shock-proofing is structural: with no arm to crash into a disk, a drop that would be fatal to a running HDD is often survivable. And the chapter's arithmetic does the buying talk: at typical prices, the same money buys several times more HDD capacity — so the SSD is bought for speed where it is felt, and the HDD for volume where it is kept.",
          where: "Every modern phone and tablet (always); nearly every new laptop; the boot drives of most new desktops; increasingly, the drives of servers.",
          connects: "Chapter 3's morning-slow diagnosis (slow boots that a restart does not change) points here, and its remedy was this design. The HDD-versus-SSD choice is the storage side of the felt-speed story that Chapter 3 told from the desk's side.",
        },
        {
          term: "Choosing between them — the honest trade",
          what: "Choosing storage is matching speed to what you reach for often, and capacity to what you keep: SSD for the machine you live on, HDD for the archive you visit — or both, with the system and programs on the SSD and the archive on the HDD.",
          why: "Shops present the choice as a single line on a sheet (256 GB SSD versus 1 TB HDD, perhaps); buyers see only the numbers. The honest frame is the two families' cellar and cupboards — and once held, the choice becomes easy for any life.",
          how: "Ask the two questions in order. How is the machine used? A daily machine wants an SSD without exception — every boot, launch, and save feels it, and the machine survives life's bumps. What is kept on it? A library of films, photos of decades, or archives wants capacity, and HDD delivers it for the money — as the second drive of a desktop, or the external drive of any household. The wise-household pattern — system on the cupboard shelf, archive in the cellar — is exactly how many desktops and thoughtful setups are built. And one forward-looking note: SSD prices fall year by year, so the cellar's kingdom keeps shrinking to the largest archives — a trend to watch, not a rule to memorise.",
          where: "Every computer purchase; every external-drive purchase; the day you advise a friend with a full laptop and a slow boot.",
          connects: "This is the module's choosing skill (Chapter 2's work question, Chapter 3's tiers) applied to the keeper. It also sets up the chapter's second half: whatever the design, every cabinet can fill — and Lesson 2 is the arithmetic of full.",
        },
      ],
      figure: {
        file: "lit1_m2_ch4_fig1_drives.png",
        caption: "Figure 2.7 — Two cabinet designs: the HDD's spinning disks and moving arm, beside the SSD's silent chips.",
        reading: [
          "Reading the picture: the left box (orange) is the hard disk drive — the circles are the spinning magnetic disks, the dark shape above them the moving arm that reads and writes; the bullets underneath give its character: mechanical (parts that move), larger sizes for less money, slower walks. The right box (teal) is the solid state drive — the small squares are memory chips, no moving parts; its bullets: silent, cool, shock-proof; faster walks, quicker boots; smaller sizes for more money.",
          "Read the bottom line as the figure's frame: both are cabinets — permanent, safe at power-off. The difference is how the shelves are built. Nothing in the picture says one design is better; everything in it says they trade speed against capacity against price.",
          "Use the picture at your next purchase: point at the machine's job, then at the design that serves it. The machine you boot daily points right; the archive of a decade points left; the wise desktop points at both.",
        ],
      },
      exercise: {
        title: "Exercise — Choose the design",
        task: "For each life, choose HDD, SSD, or both (and say what goes where): (1) a student laptop used daily for classes, essays, and streaming; (2) a family desktop that stores ten years of photos and films and is booted a few times a week; (3) a small office machine that runs all day, every day, with modest documents and must never feel slow. One sentence of defence each.",
        hint: "Ask the two questions per life: how is it used (daily speed wanted?) and what is kept (how much volume?). The both answer fits (2) naturally — say which drive holds which.",
        solution: [
          "1 — SSD: a daily-booted, daily-carried machine wants every walk fast and every bump survivable; a student's files are modest, so SSD capacity suffices. The defence names daily use and the drop risk.",
          "2 — Both: the system and programs on an SSD (the few boots each week become painless), the decade of photos and films on an HDD (capacity for the money, and the archive is visited, not lived in). If only one drive is possible, the decision becomes honest budgeting between speed and volume — and external HDD as the archive is the classic household answer.",
          "3 — SSD: all-day everyday use is the SSD's home ground — launches and file opens all day, silence in an office, and shock-proofing for a shared machine's harder life; the documents are modest in size. The defence names the felt speed and the office's daily rhythm.",
        ],
      },
    },
  ],
};
