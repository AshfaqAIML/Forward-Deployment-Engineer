// Course 1 (lit1) — Chapter 2 content, part A.
// Chapter: "Why Do We Use Computers?" (Module 1 — Getting to Know Computers).
// Numbers verified in scripts/lit1_m1_math_check.py. Plain ASCII only.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    chapter: "Why Do We Use Computers?",
    coverTitle: "Why Do We Use Computers?",
    coverMeta: [
      "Module 1 — Getting to Know Computers · Chapter 2 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1 (the four stages, hardware and software)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 2: Why do we use computers? · FDE Academy",
    intro: {
      para: "In Chapter 1 you learned what a computer is: a machine that takes information in, works on it, gives results out, and remembers. This chapter asks the question that comes before every purchase, every lesson, and every job: why? What can this machine actually do for a person, and what can it not do?",
      para2: "The answer matters because computers are sold with big promises. Some of those promises are true, and some are marketing. By the end of this chapter you will be able to say, in your own words, what a computer is genuinely good at, where a human being stays essential, and how the two work as partners. That judgement will serve you at home, at work, and in every later chapter of this course.",
      para3: "The chapter has three lessons. Lesson 1 shows the four big reasons people use computers. Lesson 2 draws the honest line between machine strengths and human strengths. Lesson 3 looks at the costs and the safety questions, because a wise user knows both sides of the deal.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. Words you met in Chapter 1 are not repeated here; this table is only for the new ones.",
    workedIntro: "Three worked examples follow, each solved one step at a time. Watch how each step names the idea from the lessons, and how the numbers are checked before being trusted.",
  },

  objectives: [
    "Give the four big reasons people use computers: speed, memory, tirelessness, and connection.",
    "Show, with a small calculation, how much time a computer can save on a writing task.",
    "Explain what computers do best and what people do best, and why both halves matter.",
    "Describe how computers connect people: messages, video calls, shared documents.",
    "Name the real costs of using computers: money, learning time, distraction, and dependence.",
    "List basic safety habits: strong passwords, careful clicking, backups, asking for help.",
    "Decide, for a given everyday task, whether a computer genuinely helps — and say why.",
  ],

  familiar: {
    paras: [
      "Start in a kitchen, not with a machine. You need to slice one onion. You could use a knife you already own, or you could buy an electric food processor: unpack it, wash the bowl, fit the blade, feed in the onion, and wash everything afterwards. For one onion, the knife wins easily. For fifty onions — a family wedding, a restaurant kitchen — nobody argues with the processor.",
      "A computer is the same kind of choice. For one small sum, your own head is faster than switching a machine on. For a thousand sums, a list of ten thousand names, or the same letter to fifty people, the machine wins so completely that doing it by hand stops making sense. The wise cook and the wise computer user share one skill: matching the tool to the size of the job.",
      "Notice the second thing the kitchen teaches: the processor does not cook. It slices. It does not choose the recipe, taste the soup, or decide the meal is ready. The machine handles a part of the work; the person keeps the judgement. That split — machine power, human purpose — is the whole of this chapter in one sentence.",
    ],
    transition: "Now we name the four big reasons the machine gets chosen, one by one, with real numbers attached.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Four big reasons people use computers",
      paras: [
        "Ask a hundred people why they use computers and you will hear a hundred stories, but the stories all sit on four reasons. This lesson names them, shows each one working, and gives the numbers that make them convincing. By the end you will be able to look at any computer use around you and say which reason it belongs to.",
      ],
      concepts: [
        {
          term: "Speed — work done in fractions of a second",
          what: "Speed means finishing work in far less time than a person needs. A computer does not merely do different work; it does the same work in a shockingly smaller time.",
          why: "Time is the one thing nobody can buy more of. Every task a machine shortens returns time to a person — for family, for rest, for the parts of work only people can do.",
          how: "Chapter 1's processor — the clerk — works through instructions one at a time, billions per second. To the clerk, one more name on a list of ten thousand costs almost nothing. To a person, ten thousand names is a week of copying. Here is the writing example in honest numbers: a person writing by hand manages about 20 words per minute, so a 900-word essay takes about 45 minutes. Typing on a computer, the same person manages about 40 words per minute, so the same essay takes about 22.5 minutes. The machine hands back 22.5 minutes of a life, on every single essay.",
          where: "A till adding a basket in a moment. A search answering in half a second. A spreadsheet re-adding a changed column instantly — work that once meant an afternoon with a rubber eraser.",
          connects: "Speed is the first and loudest promise of the machine. But speed alone is not enough: a fast wrong answer is still wrong. The next reason, memory, supplies the trustworthiness that speed needs.",
        },
        {
          term: "Memory — the machine that does not forget",
          what: "Computer memory here means keeping information perfectly and finding it again instantly. Not intelligence — just faithful, searchable storage.",
          why: "Human memory fades, misplaces, and confuses. A business with a thousand customers cannot depend on anyone's recollection; it needs records that answer the same question the same way every time.",
          how: "This is Chapter 1's storage — the filing cabinet — doing its quiet work. Every file is kept until deliberately deleted, and a search can find any word in thousands of files in a moment. The machine does not remember the way you remember a summer; it keeps an exact copy, and an exact copy is what a bank, a hospital, or a school actually needs. (The chapter on files and folders will teach you to make this memory tidy; a messy cabinet still works, but a tidy one works faster.)",
          where: "Your photos from years ago, found by typing one word. A library catalogue. A hospital reading your allergy record at three in the morning. Your own country's records of births and land.",
          connects: "Memory pairs with speed: the machine finds fast because it kept exactly. Together they create the third reason, tirelessness — because the machine that never forgets also never tires.",
        },
        {
          term: "Tirelessness — the same job, ten thousand times, without complaint",
          what: "Tirelessness means doing repetitive work endlessly with the same accuracy on the last item as on the first.",
          why: "People are poor at repetition. Attention drifts, hands ache, and the thousandth copy has mistakes the first copy did not. A computer does not get bored, and boredom is where most human error lives.",
          how: "Go back to the clerk. The clerk has no mood to spoil and no attention to lose. One receipt takes a person about 3 seconds to check by hand, so a thousand receipts take about 50 minutes. The machine does the same thousand checks in about 1 second — three thousand times faster — and the last receipt gets exactly the care of the first. Same idea, smaller scale: a till adding the same basket a thousand times a day, never once losing interest.",
          where: "Sending the same invitation to fifty guests, each with their own name filled in. A machine stamping and checking parts on a factory line. A program checking a million website passwords against the rules. Each is repetition that would crush a person and cost a machine nothing.",
          connects: "Tirelessness is the reason computers took over factory checking, mass mailing, and record keeping. It is also the quiet engine of the fourth reason, connection — because staying in touch with many people at once is, underneath, a repetitive job done well.",
        },
        {
          term: "Connection — many people, one shared space",
          what: "Connection means computers talking to other computers so that people can reach each other: messages, video calls, shared documents, and shared knowledge.",
          why: "A computer alone is a powerful private tool. Connected, it becomes a telephone, a post office, a library, and a meeting room at once — and for a family split across cities or a country, that is not convenience but near-necessity.",
          how: "Two or more computers send information to each other through wires or radio waves (the wireless links Chapter 1 mentioned). Each message is input on your side, travels as a signal, and becomes output — a message on a far screen — in a moment. The full map of how the world's computers find each other is a later chapter in this course; today you only need the idea: your machine can hand a message to another machine, which hands it onward, until it reaches a person you love.",
          where: "A video call with a parent far away. A document that five colleagues edit in five cities, with no version lost. A voice message to a neighbour. A class where one teacher reaches a hundred homes.",
          connects: "Connection is the youngest of the four reasons — the first three belonged to computers for decades before ordinary machines talked to each other. It is also the reason the costs in Lesson 3 exist: a connected machine can be reached by strangers, and that is where safety habits begin.",
        },
      ],
      figure: {
        file: "lit1_ch2_fig1_race.png",
        caption: "Figure 2.1 — The writing race: the same 900-word essay, written by hand and typed.",
        reading: [
          "Reading the picture: the top bar is the essay written by hand — about 45 minutes at roughly 20 words per minute. The bottom bar is the same essay typed — about 22.5 minutes at roughly 40 words per minute. The arrow between the bar ends shows the 22.5 minutes saved.",
          "The caption at the bottom carries the honest reading: the computer did not write better words. It gave the writer time back. Speed is real, but it is time saved — not skill added.",
          "Test yourself with the picture: cover the numbers and estimate which bar is twice as long. Then check: 45 minutes is exactly twice 22.5. The picture is honest to the arithmetic.",
        ],
      },
      exercise: {
        title: "Exercise — Your own speed test",
        task: "Time yourself writing one short paragraph by hand, and count the words. Then type the same paragraph and count the words you typed in the same length of time. Compute your two speeds in words per minute, and the minutes you would save on a 900-word essay at your typing speed. Write your three numbers down.",
        hint: "Words per minute = words divided by minutes. For the saving, first find how long 900 words takes you by hand (900 divided by your handwriting speed), then typed (900 divided by your typing speed), then subtract.",
        solution: [
          "Suppose you measured 30 words in 2 minutes by hand, and 60 words in 2 minutes typed. Then your handwriting speed is 30 / 2 = 15 words per minute, and your typing speed is 60 / 2 = 30 words per minute.",
          "A 900-word essay at 15 words per minute takes 900 / 15 = 40 minutes by hand. At 30 words per minute it takes 900 / 30 = 20 minutes typed.",
          "The saving is 40 - 20 = 20 minutes on one essay. Over a week of essays, that is more than an hour of your life returned — from typing practice alone.",
          "Check yourself: your three numbers should show typing at least as fast as handwriting, and a positive saving. If typing is still slower for you, that is honest and useful knowledge: your speed grows with practice, and this chapter has just given you a reason to practise.",
        ],
      },
    },
    {
      no: 2,
      title: "Lesson 2 — The partnership: what machines do best, what people do best",
      paras: [
        "Lesson 1 may have left you thinking the machine wins everything. It does not — and the places it loses are exactly the places where you stay in charge. This lesson draws the line honestly, then shows the two halves working as one team.",
      ],
      concepts: [
        {
          term: "What computers do best",
          what: "Computers are champions of four things: speed, exact memory, endless repetition, and precision — plus one more they inherit from connection: reaching many people at once.",
          why: "Naming the machine's strengths tells you which tasks to hand over. Any job that is big, repetitive, exact, or far away belongs, at least partly, to the machine.",
          how: "You have already met each strength in Lesson 1. The new step is to see them as one family: all four come from the same source — the fast, literal clerk from Chapter 1. Speed, memory, tirelessness and precision are not four magics; they are one magic (billions of exact steps per second) seen from four angles.",
          where: "Adding a column of a thousand numbers. Keeping a photo exactly as it was taken. Sending one letter to fifty addresses. Checking whether a part is 1 millimetre too small, every second, for years.",
          connects: "Handing these jobs to the machine is not laziness; it is specialisation, the same principle that lets a baker bake and a teacher teach. But specialisation only works when the other half of the team exists — the human half, next.",
        },
        {
          term: "What people do best",
          what: "People are champions of purpose and judgement: choosing goals, deciding what matters, reading meaning and feeling, and staying with another person.",
          why: "Every computer task begins and ends with a human choice. What should be calculated? Is the result sensible? Who should be told, and how should they feel about it? The machine cannot ask these questions — it can only answer the ones it is given.",
          how: "Return one more time to the clerk. The clerk follows instructions exactly, which means the clerk cannot notice that the instruction is wrong, or cruel, or pointless. Noticing is your job. A search engine can find a million pages; only you can decide which page is honest. A spreadsheet can add perfectly; only you can see that the answer is impossible because a number was typed wrong.",
          where: "A doctor reading a machine's measurement and deciding what it means for this patient. A teacher choosing which exercise this child needs today. You, deciding whether the message that says you have won a prize is real or a trap.",
          connects: "This is why Chapter 1 called the computer a tool and never a mind. The partnership picture at the end of this lesson puts both halves in one frame — and it is the frame every workplace already uses.",
        },
        {
          term: "The partnership in practice",
          what: "The partnership means: people decide what and why; machines handle how fast and how many. Neither half is optional.",
          why: "Teams that are all-machine make beautifully executed mistakes at enormous speed. Teams that are all-human drown in work the machine could do instantly. The winning combination is a human hand on the goals and a machine hand on the volume.",
          how: "Take a small shop. The owner decides what to stock and how to greet customers — purpose and judgement. The till records every sale — exact memory. At month end, the owner asks the machine to total each product line — speed and tirelessness — and then the owner reads the totals and decides what to reorder — judgement again. The machine never chose a single thing; the owner never added a single number. Both halves did their half.",
          where: "Every spreadsheet ever built by a wise analyst. Every hospital monitor watched by a nurse. Every letter written by a person, spell-checked by a machine, and signed by a person.",
          connects: "Hold onto this frame through the whole course. When you later meet data analysis, AI tools, and automation, the question to ask is always the partnership question: which half of this job belongs to the human, and how do I keep my half?",
        },
      ],
      figure: {
        file: "lit1_ch2_fig2_partnership.png",
        caption: "Figure 2.2 — The partnership: machine strengths and human strengths, joined.",
        reading: [
          "Reading the picture: the left card (teal) lists what computers are great at — speed, exact memory, endless repetition, precision. The right card (orange) lists what people are great at — choosing goals, judgement, meaning, care. The band at the bottom joins them into one sentence of practice: people decide what and why, computers handle how fast and how many.",
          "Notice what is deliberately missing: no line says computers think, understand, or care, and no line says people are fast or tireless. The picture is honest on both sides — that honesty is what makes it useful.",
          "Use the picture as a sorting game: think of a task from your own week and name which card, or which mix of both cards, it belongs to. Cooking dinner is mostly human; remembering the shopping list is partly machine; the judgement that today the family needs soup is entirely yours.",
        ],
      },
      exercise: {
        title: "Exercise — Sort your own week",
        task: "Take a sheet of paper and draw two columns: Machine best and Human best. From your own last week, place five tasks in the columns — for example, remembering a birthday, adding a long column, choosing a gift, sending news to relatives, calming a worried friend. Some may need both; write them on the line between the columns and say which part is which.",
        hint: "Ask of each task: does it need speed, exactness or repetition (machine), or does it need choosing, judging, meaning or care (human)?",
        solution: [
          "Remembering a birthday — machine best (exact memory: the calendar never forgets). Choosing a gift — human best (meaning and judgement: the machine can suggest, only you know the person).",
          "Adding a long column — machine best (speed and precision). Sending news to relatives — both (the machine carries the message; you choose the words and the tone — connection is a shared job).",
          "Calming a worried friend — human best (care; no machine sits with a person the way a person does).",
          "Check yourself: every task you placed should survive the question could a machine do this part exactly as well? If yes, it belongs to the machine column, whatever it feels like. The point of the exercise is not the right answers — it is noticing that the question has an answer.",
        ],
      },
    },
  ],
};
