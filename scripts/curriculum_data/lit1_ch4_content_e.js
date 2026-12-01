// Course 1 (lit1) — Chapter 4 content, part E: independent exercises,
// revision summary, engineering connection, and the separate answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer, and show your working for the arithmetic ones — the working is the skill. Answers to all nine questions are in the Answer Key section at the very end of this chapter, kept separate so you cannot read them by accident.",
    beginner: [
      { q: "B1. Name the four stages in order, and give one everyday example of each from your own day.", hint: "Figure 4.1's four boxes; your morning alone supplies all four." },
      { q: "B2. Which is bigger: 500 KB or 1 MB? Say by roughly how much.", hint: "Put both on the same rung of the ladder: 1 MB is about 1,000 KB." },
      { q: "B3. A friend turns off their phone and worries the photos are gone. Using the bench and the storeroom, reassure them in two sentences.", hint: "Which of the two is cleared at power-off, and where do photos live?" },
    ],
    intermediate: [
      { q: "I1. Convert, showing each step: 8 GB into MB; 400 MB into KB; a 250 MB app into GB.", hint: "Down the ladder multiply by 1,000; up the ladder divide. Keep the rungs visible on paper." },
      { q: "I2. Your phone has 128 GB total and 32 GB used. How many MB are free, and how many 5 MB songs would fit in the free space?", hint: "Subtract first, then convert GB to MB, then divide. Two of these steps are in the chapter's math check." },
      { q: "I3. Explain why closing twenty unused browser tabs can make a machine faster, but cannot make a full drive less full. Name the limit each remedy belongs to.", hint: "Bench versus storeroom: which one does closing programs change, and which one only deleting or moving files changes?" },
    ],
    challenging: [
      { q: "C1. You have 60 favourite songs, each about 5 MB. A USB drive is labelled 500 MB. Does everything fit — and if so, with how much room to spare, in MB? Show the arithmetic and one honesty note about labels.", hint: "Multiply songs by size, then compare. For the honesty note: what did the mistakes section say about usable space on a label?" },
      { q: "C2. A 5 GB monthly data plan. Week one uses 900 MB. If the remaining three weeks match week one's pace, does the plan survive the month? Show the working, then name the single habit that most protects this plan.", hint: "Four weeks at that pace: multiply, convert, compare. Then ask which activity spends the most bytes per minute." },
      { q: "C3. Design, in five sentences, a storage plan for a family: photos on the phone, a backup of those photos somewhere else, and a monthly data plan. Use the words storage, backup, cloud, MB or GB, and bench or storeroom at least once each.", hint: "Chapter 2's backup habit plus this chapter's arithmetic: where do the originals live, where does the second copy live, and what does the road cost?" },
    ],
  },

  revision: [
    "The four stages, one line each: input — information arrives; processing — the CPU works on it using memory as its bench; output — the result returns to the world; storage — the keeper, safe without power.",
    "Memory (RAM) is the bench: fast, temporary, wiped at power-off, crowded by too many running programs. Storage (the drive) is the storeroom: permanent, filled by files, freed only by deleting or moving them.",
    "The units ladder, rung by rung: one byte — eight switches, about one letter; one KB — a thousand bytes, about half a page; one MB — a thousand KB, about a photo or a minute of song; one GB — a thousand MB, about a film.",
    "Conversions: down the ladder multiply by 1,000, up the ladder divide; match units before dividing; check by converting back. Worked examples: 2,500 bytes = 2.5 KB; 16 GB holds about 64,000 photos at 250 KB each.",
    "Three limits explain most frustration: a crowded bench (close programs, restart), a full storeroom (delete, move to USB or cloud, or upgrade), a slow road (download at home; watch video less, or at lower quality).",
    "A data plan is a byte budget: video about 700 MB per hour dominates any month; music about 60 MB per hour is minor; text is nearly free.",
    "Before moving on, test yourself without notes: recite the ladder with an everyday example per rung, convert 8 GB to MB, and narrate one photo's full journey. Chapter 5 builds on all of this by asking what shapes the whole machine comes in.",
  ],

  engineering: [
    "Programming: programs live on the bench while running, and every variable you will ever declare is a named stretch of that bench. Understanding memory versus storage is the first step toward understanding why programs have sizes, and why leaking bench space (a real fault you will learn to spot) slows machines to a crawl.",
    "Data work: datasets are sized in MB and GB before anyone looks at their content. An analyst who cannot convert units misjudges what fits where, how long a copy will take, and whether a transfer can finish tonight — the ladder is daily trade equipment in every data job.",
    "Artificial intelligence: modern AI models are enormous files — gigabytes of numbers — and running them moves those numbers across the bench and the road constantly. The four-stage vocabulary is exactly how engineers discuss why a model runs in a data centre rather than on a phone.",
    "FDE work (Forward Deployed Engineering): a deployment plan is this chapter at full size — how many GB the customer must store, how many MB the network must carry, whether the bench on site is big enough. Our engineers write these numbers into plans before any software is installed, and now you know how they compute them.",
    "Your next step in this course: Chapter 5 closes Module 1 by surveying the shapes the machine comes in — desktops, laptops, tablets, phones, and the hidden computers inside everything — and shows that the four stages, the bench, and the storeroom are the same in every one of them.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Input, processing, output, storage.",
        "Any honest everyday set counts. A sample morning: input — typing a good-morning message; processing — the phone preparing it for sending; output — the message appearing on the recipient's screen; storage — it staying in the message history tonight and next year.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "1 MB is bigger — about twice as big.",
        "Put both on the same rung: 1 MB is about 1,000 KB, and 1,000 KB against 500 KB is a two-to-one comparison. The ladder rule (a thousand KB per MB) does all the work.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Two-sentence reassurance: Your photos live in storage, which is the storeroom — it keeps everything safely even with no power, until you deliberately delete. Only memory, the bench, is cleared at power-off, and that holds only the work in progress, like the app you had open at the time.",
        "The pictures do the persuading: storeroom survives the night; the bench is wiped every night by design. Their photos were on shelves, not on the bench.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "8 GB into MB: down the ladder, multiply — 8 x 1,000 = 8,000 MB.",
        "400 MB into KB: 400 x 1,000 = 400,000 KB.",
        "250 MB into GB: up the ladder, divide — 250 divided by 1,000 = 0.25 GB.",
        "Check the third one by the round trip: 0.25 GB x 1,000 = 250 MB, the number we started from. The round trip agrees, so the conversion is trusted.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Free space: 128 GB minus 32 GB used = 96 GB.",
        "Convert: 96 GB = 96 x 1,000 = 96,000 MB.",
        "Songs: 96,000 MB divided by 5 MB per song = 19,200 songs.",
        "The honest aside: the system occupies some of the labelled space, so treat 19,200 as an upper estimate — the method, not the exact count, is what you keep.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Closing tabs frees the bench (memory): each running tab occupies working space, so closing twenty of them gives the rest more room and the machine stops juggling. That is the memory limit, and the remedy belongs to it.",
        "It cannot touch the storeroom (storage): tabs are not files; closing them deletes nothing from the drive. A full drive stays full until files are deleted or moved — that is the storage limit, with its own, different remedies.",
        "The general rule shown: name the limit (bench or storeroom), then apply the remedy that belongs to it. Remedies do not cross limits.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Songs total: 60 songs x 5 MB = 300 MB. The drive holds 500 MB, so everything fits, with 500 - 300 = 200 MB to spare.",
        "Second-way check: 300 MB is 0.3 GB, plainly under 0.5 GB; or 500 MB holds 100 songs at 5 MB, and 60 is comfortably under 100. Both routes agree.",
        "Honesty note: the 500 MB label is the drive's raw size — the mistakes section warned that some of every label is spent before you store anything (formatting and the drive's own housekeeping). Expect slightly less than the full 200 MB of spare room in practice; the conclusion (it fits) is safe.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The pace: week one used 900 MB. Four weeks at that pace: 4 x 900 = 3,600 MB, which is 3.6 GB.",
        "Compare with the plan: 3.6 GB against 5 GB survives, leaving 1.4 GB (about 1,400 MB) of headroom.",
        "The honest reading: it survives at this pace, but one extra evening of video — about 700 MB per hour, so roughly two hours — would consume half the headroom. The budget is tight, not comfortable.",
        "The single protecting habit: reserve video for wireless at home (an unmetered road) and spend the plan's bytes on music, messages, and maps. Video is the only line big enough to sink the month; managing it manages everything.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model plan, sentence by sentence. First: the photos live on the phone — that is the primary storage, the storeroom in every pocket, and it fills at roughly 250 KB a photo, so a 64,000-photo lifetime on a 16 GB phone.",
        "Second: the backup — the same photos copied somewhere else, because Chapter 2's rule says precious files get a second home. Third: the somewhere else is cloud storage (rented storeroom across town) or a USB drive at the family desk; either counts, and both is better.",
        "Fourth: the arithmetic of the plan — the backup copy needs the same MB as the originals, so a growing photo library of 10 GB needs 10 GB of second home, and syncing it over the home wireless road (not the mobile plan) keeps the monthly data budget untouched.",
        "Fifth: the bench note — none of this slows the phone, because storage is the storeroom, not the bench; the plan changes what the family keeps and where, and the machine's day-to-day speed is decided elsewhere.",
        "Any five sentences using the five required words, with quantities that respect the ladder, is a full answer. The plan's shape matters more than its exact numbers: originals on the phone, a second copy elsewhere, video kept off the mobile road.",
      ],
    },
  ],
};
