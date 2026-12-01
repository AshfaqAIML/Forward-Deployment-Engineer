// Course 1 (lit1) — Module 2 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer, and show the arithmetic — the sums are the skill, and they are short. Answers are in the Answer Key at the very end of this chapter, kept separate so you cannot arrive there by accident.",
    beginner: [
      { q: "B1. What does RAM stand for, and what does random access actually mean?", hint: "The word random is not chaos — it is equal-instant reach. Contrast it with a cassette tape." },
      { q: "B2. Name memory's four properties, one phrase each.", hint: "Fast, working, temporary, shared — the four answers to why unsaved work dies and why closing tabs helps." },
      { q: "B3. Your friend says: I need more memory — my phone is out of storage. Correct the sentence using the desk and the cabinet.", hint: "Which word belongs with files, and which with work in progress? What does the friend actually need more of?" },
    ],
    intermediate: [
      { q: "I1. A machine with 4 GB of memory runs a browser (about 1,800 MB), a call app (about 500 MB), and a spreadsheet (about 700 MB). Show the sum, say whether it fits, and name what happens if the user then opens a 2,500 MB photo editor.", hint: "4 GB is about 4,000 MB. Sum, compare, then add the editor and compare again — and name the manager's response to the overflow." },
      { q: "I2. Explain why restarting a juggling machine makes it feel dramatically faster — and why the feeling is temporary if the same programs are reopened. Use the words desk, juggling, and cleared.", hint: "What does a restart do to the desk at once? What returns to the desk as the session resumes?" },
      { q: "I3. Two machines: A has 4 GB of memory and a fast SSD drive; B has 8 GB and an old spinning drive. For a busy many-tabs life, which machine feels better on an ordinary evening, and which feels better on boot-up mornings? Defend both answers with limits, not numbers alone.", hint: "Ordinary evening = the desk question; mornings = the cabinet question. Each machine wins one of the two contests." },
    ],
    challenging: [
      { q: "C1. Design the memory line for three real purchases: (a) a grandparents' video-call tablet; (b) a home-office machine for documents, many-tab research, and calls; (c) a student laptop that must last six years. State the GB and defend each with the tiers and one honest footnote about time.", hint: "Match the tier to the life, and remember the two footnotes: programs' demands grow with versions, and one tier of headroom is cheap future-proofing. Which of the three cares most about the second footnote?" },
      { q: "C2. A friend's machine shows these symptoms: mornings are slow for ten minutes and then fine; switching between programs is instant all day; a restart changes nothing about the mornings. Diagnose the straining helper, rule out the desk explicitly, and prescribe — including one free habit that helps.", hint: "Instant switching is a clue about the desk — what does it tell you? Slow mornings that survive a restart point where? And the boot habit from Lesson 3 shortens the wait for free." },
      { q: "C3. Explain in five sentences, using at least four chapter terms, why a machine can have plenty of storage space free and still be slow. This single explanation, said well, is the chapter's gift to your household.", hint: "Storage space is the cabinet's emptiness; slowness is often the desk's crowding or the walks between. Walk the whole story: the two keepings, the shared desk, the juggling, the free remedy." },
    ],
  },

  revision: [
    "RAM — Random Access Memory — is the desk: the fast, temporary working space the CPU reaches at beat speed. Random access means any location is reached directly and equally fast — not chaos, but equal-instant reach.",
    "The four properties: fast (beat speed), working (holds work in progress, not files), temporary (cleared at power-off), shared (every running program occupies a stretch). From them flow the two laws: save early, and close what you do not use.",
    "A program's day: copied from drive to desk at launch (the walk that launching is), run from the desk, released at close — the drive's copy remains, which is why closed programs are still installed.",
    "The desk is finite and its size is the GB line: 4 GB for light lives, 8 GB for busy ones, 16 GB or more for heavy open work — with the honest footnotes that demands grow over years and one tier of headroom is cheap future-proofing.",
    "Overflow is slow: when demand exceeds the desk, the manager juggles — swapping idle work to an overflow shelf on the drive and fetching it back. Juggling is work about work; the walking is what slow feels like.",
    "The two remedies: free — close what you do not use, restart when heavy (the desk wiped clean at once); cheap — a broader desk, the classic second-life upgrade for an openable desktop.",
    "The desk is never alone: felt speed is desk plus cabinet plus clerk together. Slow switching means the desk; slow launches and boots mean the drive; work-bound heaviness means the processor. Name the limit before buying any part.",
    "Before moving on: test yourself without notes — recite the four properties, do one desk sum from memory, and tell the overflow story in three sentences. Chapter 4 crosses the room to the cabinet and completes the helpers' tale: HDD versus SSD, the units at scale, and the 3-2-1 backup rule.",
  ],

  engineering: [
    "Programming: memory management is a discipline programmers feel daily — every variable lives on the desk, every object allocated is a stretch claimed, and a program that claims without releasing (a leak) slowly crowds everyone else off. This chapter's desk picture is the working vocabulary of those conversations; the skills come in later schools.",
    "FDE work (Forward Deployed Engineering): sizing a customer deployment is tier logic at company scale — how many users, how many programs, what working sets, therefore how much desk per machine; and the overflow analysis (will it juggle at peak hour?) is exactly Lesson 2's arithmetic with bigger numbers and higher stakes.",
    "Data work: analysts live the desk-cabinet divide every session — loading a dataset means walking it from drive to desk, and the daily craft question is how much of a large dataset fits comfortably in memory before analysis becomes juggling. Knowing whether your tools juggle (and when) separates fast analysts from slow ones.",
    "Artificial intelligence: training modern models is desk-bound work — the parameters and working numbers of the model must sit in memory across many chips at once, and memory capacity, not processor rhythm, is often the binding constraint. The desk decided AI's recent history more than the clerk did.",
    "Your next step in this module: Chapter 4 walks to the far side of the room — the drive, the cabinet, the keeper of everything. HDD versus SSD, terabytes at scale, what full really means, and the 3-2-1 rule that protects your digital life. The desk's story ends here; the cabinet's is next.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Random Access Memory — the computer's working memory, the desk.",
        "Random access means any location can be reached directly, in the same tiny time, without passing through the locations before it — the cook grabbing the salt from any shelf. Its opposite is sequential access, like a cassette tape, where reaching song five means winding past one to four. The word names RAM's equal-instant reach, not chaos.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Fast — reached at beat speed, billions of visits per second. Working — holds work in progress, not files. Temporary — cleared at power-off. Shared — every running program occupies a stretch of the finite desk.",
        "Any phrasing carrying all four earns full credit. If you wrote permanent anywhere, stop and re-fix the desk-cabinet pictures — that property belongs to storage, and mixing them is the one mistake this chapter exists to cure.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The corrected sentence: I need more storage — my phone is out of space for files. Storage is the cabinet, where photos, songs, and apps are kept; memory is the desk, where work in progress runs — and the friend's problem is a full cabinet, not a crowded desk.",
        "The fix it points to is a cabinet fix: delete or move files, or use cloud storage — never a memory upgrade, which would add desk surface to a machine whose problem is shelf space.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The sum: 1,800 + 500 + 700 = 3,000 MB against a 4,000 MB desk — it fits, with about 1,000 MB of room.",
        "Adding the photo editor: 3,000 + 2,500 = 5,500 MB against 4,000 MB — about 1,500 MB over the desk. The manager responds by juggling: idle pieces are swapped to the overflow shelf on the drive and fetched back when needed, and the machine feels slow in proportion to the walking.",
        "The remedies: free — close the browser and spreadsheet while editing (releasing 2,500 MB, which fits the editor with room); cheap — a broader desk (8 GB) that holds the whole day without habits changing.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Why restart helps: a restart clears the desk completely at once — every stretch released, every swapped piece discarded, the juggling stopped before it can begin again. The first minutes of the fresh session run at desk speed, which feels dramatically faster than the juggling it ended.",
        "Why it is temporary: as the session resumes, the same programs return to the desk — the browser's tabs, the paused apps — and the same demand that overflowed the desk before overflows it again. The juggling returns with the tenants; only changed habits or a broader desk remove it permanently.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Ordinary evening: machine B. A busy many-tabs life demands a broad desk, and B's 8 GB holds the day without juggling; A's 4 GB overflows into juggling even beside its fast drive — the desk is the straining limit, and the SSD cannot widen it.",
        "Boot-up mornings: machine A. Mornings are walks — boots and launches from the drive — and A's fast SSD makes every walk short; B's old spinning drive makes each one slow, its broad desk irrelevant while nothing is loaded yet. (B's juggling, when it happens, is also more painful for the same reason — slow walks for every swap.)",
        "The lesson in the pairing: each machine wins one contest because each helper owns one limit. Felt speed is the story of both helpers together — which is why the diagnosis habit (name the limit) precedes every purchase and every verdict.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "(a) The grandparents' tablet: 4 GB is honestly enough — a call app, a photos gallery, and news are light tenants, and the money belongs in the screen and the human support. (Any current tablet will exceed this floor anyway.)",
        "(b) The home-office machine: 8 GB — documents, many-tab research, and calls are the busy tier's emblem, the chapter's fifty-tab arithmetic made real; 8 GB holds the working day with the headroom that keeps the juggling away.",
        "(c) The six-year student laptop: 16 GB — the second footnote carries this answer: programs' demands grow with versions, and a machine that comfortably holds year one's work will juggle year four's. One tier of headroom above the honest need is the cheapest future-proofing in computing, and no purchase needs it more than one that must last six years.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The diagnosis: the drive — the cabinet — is the straining helper. Mornings are walks (boot, first launches, first file reads), and slow mornings that clear once the day's work sits warm on the desk are the signature of slow walks, not slow work.",
        "The desk, ruled out explicitly: switching between programs is instant all day — meaning the desk holds the day's tenants without juggling — and a restart changes nothing about the mornings, which it would if the desk's state were the cause. The desk is healthy; the cabinet is slow.",
        "The prescription: the Chapter 4 remedy — replace the spinning drive with an SSD, the classic second-life upgrade (or accept the mornings). The free habit: start the machine before the coffee — beginning the walks before they are needed hides a minute of them at zero cost. (And the general lesson: the symptom pattern named the helper before any money moved — exactly the module's standing rule.)",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model five sentences: A computer keeps things in two different places: memory, the desk, holds work in progress temporarily; storage, the cabinet, holds files permanently — and space free in the cabinet says nothing about room on the desk. Every running program occupies a stretch of the shared, finite desk, so a machine with a hundred gigabytes of storage free can still have a crowded desk the moment many programs and tabs are open. When the desk overflows, the operating system juggles: it swaps idle work to an overflow shelf on the drive and fetches it back when needed — and juggling is work about work, which is what slow feels like. The walking is thousands of times slower than desk speed, so the machine can be busy, warm, and slow all at once, with its cabinet half empty. The first remedy is free: close what you are not using or restart, clearing the desk — and only slowness that survives a clean desk points at the drive or the processor instead.",
        "Any five sentences using four chapter terms and separating the two keepings earns full credit. If your version explains the paradox — storage free, machine slow — in one breath, you have given your household the chapter's whole gift.",
      ],
    },
  ],
};
