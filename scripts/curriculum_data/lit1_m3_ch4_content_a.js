// Course 1 (lit1) — Module 3 Chapter 4 content, part A.
// Chapter: "How Windows and Linux Work" (Module 3 — Understanding
// Software). Chapter 4 of 5.
// Arithmetic in scripts/lit1_m3_math_check.py (1991 -> 35 years).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Understanding Software",
    chapter: "How Windows and Linux Work",
    coverTitle: "How Windows and Linux Work",
    coverMeta: [
      "Module 3 — Understanding Software · Chapter 4 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's five duties and faces; Module 2's machine",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 3, Chapter 4: How Windows and Linux work · FDE Academy",
    intro: {
      para: "Chapters 1 to 3 studied the household in the abstract: the two families, the layers, the manager's five duties — all learned on whatever machine the reader happened to own. This chapter walks the same ideas through two real, named operating systems: Windows, the company household that arrived inside most of the world's personal computers, and Linux, the community household that began as one student's project and now runs much of the world's quieter machinery.",
      para2: "The method is the course's own: the five duties of Chapter 3 are the walking frame. Wake, share, catalogue, guard, deliver — every difference between the two households lands on a named duty, so nothing is trivia and everything is comparable. The honest discipline holds throughout: there is no best household, only fit — who uses the machine, what jobs it does, which apps must live there, and who supports it.",
      para3: "Three lessons carry the chapter. Lesson 1 introduces the two households and their histories and shows the one fact that makes the comparison honest: the same hardware hosts either. Lesson 2 walks the five duties side by side — the boots, the faces, the two accents of a file's address, and the two security styles. Lesson 3 turns to living with a household: where each is met in daily life, why a professional learns both, and the bridge to Chapter 5, where the guests' life-cycle turns out to be the same craft in either house.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The two households' names, their makers and histories, and their accents — distribution, package manager, drive letters, the root — are the vocabulary the last chapter of this module will use freely.",
    workedIntro: "The worked examples walk the two households side by side: the same photo editor installed in two ceremonies; the same file's address read in two accents; and a buying decision advised with the fit questions, honestly answered.",
  },

  objectives: [
    "Say who made each household, in one honest sentence each: Windows, made by Microsoft, the familiar face of the desktop PC; Linux, begun by Linus Torvalds in 1991, kept by a community with its recipe published.",
    "Explain what a distribution is — the same Linux core, furnished differently by different communities — and name Ubuntu, Fedora, and Debian as famous examples.",
    "Explain why the same hardware can host either household (the OS is software — Chapter 1's touch test), and what the choice changes and does not change.",
    "Walk the five duties side by side, naming for each duty one visible difference between the households and the sameness beneath it.",
    "Read the same file's address in both accents: Windows' lettered drives with backslashes, Linux' single root with forward slashes — and read either aloud as a sentence.",
    "Compare the two guard styles honestly — Windows' built-in guard and 'are you sure?' prompts against Linux' separate owner and permission asks — and state the chapter's verdict: safety is mostly habits, not household.",
    "Describe where each household is met in daily life — Windows at the desks, Linux in the internet's back rooms and inside Android's foundation — and why a professional learns to read both.",
  ],

  familiar: {
    paras: [
      "Picture two hotels on the same street, built on identical ground. The first is a company's hotel: one owner, one brand, a familiar uniform in every corridor, the rooms furnished the same way in every city, a front desk with set procedures, and a price worked into your booking. You know exactly what you are getting because millions have stayed there before you — that is Windows: made by one company (Microsoft), arriving inside most new personal computers, wearing a face the whole world recognises.",
      "The second is a hostel run by a community: it began as one person's project (a Finnish student, in 1991), its building plans were published openly, and over the years thousands of volunteers improved it. No single owner, no licence fee to stay, and — the interesting part — several communities furnish versions of the same building for different guests: one furnishes a beginner-friendly version, one a steady long-term version, one a spare craftsman's version. Same core, different furnishings, all free to enter and all open to inspection. That is Linux: the kernel at the middle, the distributions as the furnished versions, and Ubuntu the famous beginner-friendly one.",
      "Now the honest comparison, and the reason this chapter exists: a guest staying in either hotel sleeps, eats, works, and posts letters — the same five daily needs, met with different furniture and different accents. Arguing which hotel is 'best' is a fool's errand without knowing the guest; the useful questions are fit questions. And one ground fact keeps the comparison honest: both hotels stand on the same street, built on identical ground — because the operating system is software, and the same hardware can host either.",
    ],
    transition: "We begin with the two households themselves: who made them, how they grew, and the ground fact that lets us compare them fairly.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Two households, one job",
      paras: [
        "This lesson introduces the households themselves — their origins, their makers, and their ideas — and then establishes the comparison's ground rule: the same machine can host either, so every difference is a choice, not a fate. Keep Chapter 3's frame beside you the whole way: five duties, four faces, one job.",
      ],
      concepts: [
        {
          term: "Windows — the household that came with the PC",
          what: "Windows is an operating system made by Microsoft, one company. It arrived alongside the personal computer's rise, is pre-installed inside most new PCs, and is the household most desks and offices have run for decades: the familiar face, the standard furniture, the widest shelf of ready guests.",
          why: "For most readers, Windows is the household they inherited — Chapter 3's story, named. Knowing who made it and how it arrives (with the machine, its licence cost folded into the price) turns 'the computer' into a known household with a maker, a history, and a support ecosystem — and it sets up the honest comparison, because its strengths (familiarity, the app shelf, the maker's support) are exactly the things to check against the alternative.",
          how: "The facts to hold, briefly and honestly. Maker: one company, Microsoft — software made by a company is called proprietary: the recipe is owned, closed, and sold under licence (Chapter 2's licence words). Arrival: pre-installed — the household comes inside the machine, as Chapter 2's arrival story told it, and its cost is folded into the price of the PC. Strengths, in the course's own lenses: the platform face is the world's most served — the widest shelf of applications and games, written for it because so many machines run it; the support ecosystem is mature — help, guides, and repair shops everywhere assume its face. Face: the desktop, the taskbar, the start button — Chapter 3's front hall and guest ledger, wearing their most familiar clothes. Weaknesses, honestly: familiarity is not the same as fitness for every job, and the closed recipe means the household's inner workings are the maker's business, not the community's.",
          where: "Offices, schools, shops, homes — the desks of daily computing worldwide.",
          connects: "Chapter 2's arrival story (system software comes with the machine) and licence words (proprietary, paid) are Windows' story in the concrete; Chapter 3's familiar faces (taskbar, settings, the update screen) are Windows' furniture that most readers have already met without naming.",
        },
        {
          term: "Linux — the household a community built",
          what: "Linux is an operating system begun in 1991 by Linus Torvalds, a Finnish student, as a free, open project: its kernel — the household's core management code — was published openly for anyone to read and improve. Thousands did. Today Linux is kept by a worldwide community, costs nothing in licence fees, and arrives in many furnished versions called distributions.",
          why: "Linux is the proof of Chapter 2's open-source promise at scale: a recipe published, improved by volunteers for three and a half decades, running much of the world's quieter machinery — and the beginner's most common surprise is that they already depend on it daily (the servers behind the web, and Android's foundation). Knowing what Linux actually is (a community household with a published recipe) replaces the two beginner myths — 'it is a company's product' and 'free means amateur' — with the truth.",
          how: "The ideas to hold, each named once. The kernel: the household's core — the code that does the five duties' central work (slicing, guarding, delivering); Torvalds wrote the first kernel and published it in 1991, and the project is now maintained by a community, with the recipe open for anyone to read, check, and improve. The distribution: because the kernel is open, communities build complete households around it — the kernel plus a face, a set of utilities, a way of installing, furnished for different guests: Ubuntu (the beginner-friendly, most-famous one), Fedora and Debian (older, steady, craftsman-favoured ones), and many more — same core, different furniture, all Linux. The cost: no licence fee — free as in Chapter 2's free (and open: the recipe published, Linux among the open-source champions Chapter 2 named). The support: communities and documentation rather than one company's desk — excellent for the reader who reads, different for the reader who wants a shop to visit.",
          where: "The internet's back rooms — a large share of the world's servers; nearly all the fastest supercomputers; inside Android's foundation, in most pockets; and on a growing number of desktops, where Ubuntu is the usual first host.",
          connects: "Chapter 2's open-source licence word, grown to scale; Chapter 3's five duties, soon walked on this household too; the phone in the reader's pocket (Android's foundation) is the everyday proof that open-source software is neither rare nor fragile.",
        },
        {
          term: "The distributions — same core, furnished differently",
          what: "A distribution is a complete Linux household: the kernel, plus a chosen face, plus chosen utilities and an install method — put together by a community with a particular guest in mind. Ubuntu, Fedora, and Debian are famous distributions; hundreds exist. All are Linux: the same core duties, the same open recipe, furnished differently.",
          why: "Beginners hear 'Linux' and expect one thing, then meet dozens of names and feel lost. The distribution idea dissolves the confusion: there is one Linux (the core, the duties) and many furnishings (faces, utilities, installers, defaults). It also explains the honest advice that follows — a beginner picks a distribution the way a guest picks a hotel: by what it is furnished for, not by its name alone — and Ubuntu's fame as the beginner's first is exactly such a choice, made by reputation and documentation.",
          how: "Read the differences the way the course reads everything: by the five duties. The kernel is the same everywhere (wake, share, guard, deliver at the core). The face differs: each distribution dresses the front hall differently — different desktop furniture, different default screens. The utilities differ: each ships its chosen helpers and its chosen way of installing guests (the package stores of Lesson 2). The guests differ in arrival ease: Ubuntu's store makes a beginner's first week gentle; a craftsman's distribution expects the command line the way a workshop expects tools. And the sameness under all of it: every distribution runs the same kernel family, keeps the same open recipe, and does the same five duties — so skills learned on one travel to the others, which is why the course teaches 'Linux' rather than any single distribution.",
          where: "Choosing a first Linux household; reading about Linux anywhere; understanding why Linux help guides name their distribution before answering.",
          connects: "Chapter 2's birth story (a program is written, translated, bundled — a distribution is a big, deliberate bundle); Chapter 3's faces (each distribution furnishes its own); Chapter 5's installing craft will look slightly different per distribution but work the same.",
        },
        {
          term: "The ground fact — same hardware, either household",
          what: "The operating system is software (Chapter 1's touch test: nothing to touch), saved on the keeper like any program. So the same physical machine can host Windows, or host Linux, or — with enough keeper space and some care — keep both and choose at wake. The machine does not care; the household is a program.",
          why: "This fact anchors honest comparing. It means the Windows-versus-Linux question is never 'which machine' but 'which household on this machine' — a software decision, reversible in principle, with consequences in the guest list (Chapter 2's compatibility: apps are written per household) rather than in the hardware. Beginners who think the OS is part of the metal fear the choice is permanent and skip it; knowing it is a program makes the question a real one that can be asked properly.",
          how: "Hold the fact and its consequences together. The fact: the OS lives on the keeper's shelves and is woken to the desk at boot — Chapter 3's copy step; a different household is different numbers on the same shelves. The setup ceremony (installing an operating system, usually from a memory stick) is the same craft as Chapter 5's guest-installing, done at household scale — and it is genuinely a one-careful-afternoon task, though this course leaves the doing to its later modules and teaches the understanding here. The consequences: the guests must match the household (the Windows app does not run on Linux; the Linux package does not run on Windows — Chapter 2's compatibility, seen from the choosing side); the data travels with care (the family's files move between households, but not by magic — a backup first, always); and the boot may offer a choice (a machine keeping both households can ask, at wake, which one to open — the honest name for this is a dual boot, mentioned once here for vocabulary).",
          where: "Every 'can this laptop run Linux?' question; every PC buyer's real choice; every family's second-machine decision.",
          connects: "Chapter 1's touch test is the ground fact's foundation; Chapter 2's compatibility is its daily consequence; the household-choice idea completes Chapter 3's inherit-then-choose with the knowledge that inheritance is not destiny.",
        },
      ],
      figure: {
        file: "lit1_m3_ch4_fig1_houses.png",
        caption: "Figure 3.7 — Two households, one foundation: the Windows house and the Linux house stand on the same hardware, with the same five duty rooms and different furniture.",
        reading: [
          "Reading the picture: two houses stand side by side — the Windows house (a company's hotel, teal) and the Linux house (a community's hostel, plum) — and both stand on one shared strip: the same hardware, Module 2's machine. The rooms inside each house are the same five named duties — wake, share, catalogue, guard, deliver — but the furniture and the notes differ: drives by letter against one tree from the root, a built-in guard against a separate owner, one front desk against another.",
          "Read the centre arrow as the chapter's method: 'same five duties, different furniture.' Every comparison in Lesson 2 will land on one of these rooms — so before reading Lesson 2, cover the room notes and try to predict one difference per duty; the picture is a quiz as much as a diagram.",
          "Read the bottom line as the chapter's discipline: honest comparing has no 'best household' — only fit: who uses it, what jobs it does, which apps must live there, and who supports it. The picture's houses are equal in dignity by design; the lessons' work is to learn their differences without ranking them.",
        ],
      },
      exercise: {
        title: "Exercise — The two households, introduced",
        task: "From memory: name each household's maker or origin in one honest sentence each (who made Windows? who began Linux, and when?); say what a distribution is, with two famous examples; and state the ground fact that makes the comparison fair — plus its two practical consequences for a family thinking about a change of household.",
        hint: "One company against one student's 1991 project grown into a community; the kernel plus furnishings, Ubuntu among them; the OS is software, so the same machine hosts either — but the guests must match the household, and the data travels with a backup first.",
        solution: [
          "The origins: Windows is made by Microsoft, one company — proprietary software, pre-installed inside most new PCs, the familiar desktop face. Linux was begun in 1991 by Linus Torvalds, a Finnish student, as a free and open project: the kernel published, improved by a worldwide community, with no licence fee and no single owner.",
          "A distribution is a complete Linux household — the kernel plus a chosen face, chosen utilities, and an install method, furnished by a community for particular guests; famous examples are Ubuntu (the beginner's most famous), and Fedora and Debian (older, steady ones). Same core, different furniture, all Linux.",
          "The ground fact: the operating system is software — saved on the keeper, woken to the desk at boot — so the same machine can host either household. Consequences: the guest list must match the household (the Windows app does not run on Linux and vice versa — compatibility is written per household), and the family's data travels only with care — a backup first, always. The choice is real, and it is not a choice of metal.",
        ],
      },
    },
  ],
};
