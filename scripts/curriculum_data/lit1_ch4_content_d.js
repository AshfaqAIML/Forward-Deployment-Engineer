// Course 1 (lit1) — Chapter 4 content, part D: visual learning, practical
// application, common mistakes, guided practice. (Part E: exercises,
// revision, engineering, answers.)

module.exports = {

  visual: {
    intro: "Two pictures carry this chapter. The first follows one photo through all four stages — it is the chapter's whole argument in a single image, and the model to reuse for any journey you want to narrate. The second is the units ladder, the one image from this course most worth carrying in your head to a shop for the rest of your life.",
    figures: [
      { number: "Figure 4.1", ref: "Lesson 3", note: "One photograph's journey: INPUT (light enters the camera, the picture becomes numbers), PROCESSING (checked, shaped, prepared), OUTPUT (the screen lights its dots), and STORAGE below in orange (kept on the drive until deleted), with arrows showing that saving may happen at once or later." },
      { number: "Figure 4.2", ref: "Lesson 2", note: "The units ladder: 1 byte (eight switches, about one letter), 1 KB (a thousand bytes, about half a page), 1 MB (a thousand KB, about a photo or a minute of song), 1 GB (a thousand MB, about a film) — each step marked x 1000." },
    ],
    tables: [
      "Two tables support this chapter: the stage-sorting worksheet in Guided practice (eight everyday items to sort into the four stages) and the storage-budget worksheet (a real device of yours, in real MB and GB). Both are filled with your own life, which is what makes them stick.",
    ],
  },

  practical: [
    "Shopping for a device: the label's GB now translates in your head — a 128 GB phone is room for tens of thousands of photos or a few dozen films, and you can check that against how you actually live before paying.",
    "Reading a data plan: 5 GB per month is a real budget once you know video spends about 700 MB per hour and music about 60. You can forecast your own month before the phone company surprises you.",
    "Freeing a full phone: you can compute, not guess — delete the 2,000 photos you already have copies of and you have made room for about 500 MB more at typical sizes; one deleted film frees more than all of them together.",
    "Choosing where files live: precious photos on the phone only, versus phone plus cloud plus a USB drive — the backup judgement of Chapter 2 becomes arithmetic you can actually perform.",
    "Explaining to family: the bench-versus-storeroom picture settles the classic household argument about whether closing apps helps (bench: yes) and whether turning the device off loses your photos (storeroom: no). Teaching it once buys peace forever.",
  ],

  mistakes: [
    { mistake: "Calling storage memory and memory storage.", why: "Both are measured in GB, the words sound alike, and shops use them loosely. The confusion then misdirects every diagnosis: a full storeroom is treated as a crowded bench, money buys the wrong upgrade.", fix: "Fix the two pictures: the bench (RAM — temporary, fast, wiped at power-off, fixed size) and the storeroom (storage — permanent, survives power-off, filled by your files). Before any sentence about slowness or fullness, name which one you mean. Chapter habit: no diagnosis without a named limit." },
    { mistake: "Multiplying when you should divide on the units ladder.", why: "Up and down the ladder feel symmetrical, so under pressure learners convert 3 KB to 3,000 MB or 2 MB to 0.002 KB. The result is off by a factor of a million, and decisions built on it are nonsense.", fix: "Anchor to the two known rungs: a photo is about 1 MB and a page of text about 2 KB. After any conversion, ask whether the answer respects those anchors — if your arithmetic says the page is bigger than the photo, the conversion went the wrong way. Then check by converting back." },
    { mistake: "Reading a storage label as usable space.", why: "The system, the built-in apps, and formatting occupy part of every device before you store anything. Beginners expect the full label number and feel cheated.", fix: "Expect roughly a tenth of the label to be already spent, plus whatever pre-installed apps came on it. The honest question is never is 16 GB really 16 GB, but what does 14-point-something usable hold for me — and you can now compute that." },
    { mistake: "Treating all MB as equal across media.", why: "A MB of text, a MB of photo, and a MB of video feel interchangeable, so plans are made that assume a film costs like a photo. The month then ends early.", fix: "Keep three everyday anchors: text is cheap (a page, a few KB), a photo about 1-3 MB, an hour of video about 700 MB and up. Any budget you set for yourself should begin with the question which anchor dominates my month — and it is almost always video." },
    { mistake: "Believing closing apps always speeds everything up.", why: "The bench picture is true, so this advice gets repeated everywhere — but it only helps when the bench is the straining limit. Closing apps during a storage-full or weak-network problem fixes nothing and wastes your time.", fix: "Diagnose before acting, every time: stutters and slow switching point to the bench; full-storage warnings point to the storeroom; buffering and slow loading away from home point to the road. One sentence of diagnosis, then the matching remedy. That order is the whole skill." },
  ],

  guided: [
    {
      title: "Activity 1 — The stage-sorting worksheet (10 minutes)",
      text: "Copy the table below and complete it: each row names an everyday item; write which stage it serves (input, processing, output, or storage) and one sentence why. The first row is a completed pattern.",
      tableNote: "Table 1 — Everyday items and their stages",
      headers: ["Item", "Stage", "Why (one sentence)"],
      widths: [26, 20, 54],
      rows: [
        ["A bar-code reader at a shop", "Input", "It carries the stripes' information into the till."],
        ["Headphones", "(fill in)", "(fill in)"],
        ["The phone's drive", "(fill in)", "(fill in)"],
        ["The CPU", "(fill in)", "(fill in)"],
        ["A printer", "(fill in)", "(fill in)"],
        ["RAM", "(fill in)", "(fill in)"],
      ],
      tableAfter: "Answers for checking: headphones — output (they turn numbers into sound); the phone's drive — storage (it keeps files permanently, without power); the CPU — processing (it executes the instructions); a printer — output (numbers become ink on paper); RAM — processing-side memory (the fast temporary bench beside the CPU).",
    },
    {
      title: "Activity 2 — Your own storage budget (10 minutes)",
      text: "Find your own device's storage numbers (Settings, then Storage or About). On paper: write the total size in GB, the used amount, and the free amount; then compute what the free space would hold in photos of 250 KB each, and in films of 1.5 GB each. One division each — and now you know your own machine's real remaining capacity, in your own life's units.",
    },
    {
      title: "Activity 3 — Narrate one journey aloud (5 minutes)",
      text: "Choose any action you did on a device today — sending a message, taking a photo, saving a note. Narrate its four stages aloud in under a minute, using Figure 4.1's shape, and end with the sentence: and it survives because storage happened. Fluency in this narration is the module's capstone skill; test it on a family member and see whether they can do it after hearing you once.",
    },
  ],
};
