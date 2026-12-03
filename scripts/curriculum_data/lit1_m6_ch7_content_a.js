// Course 1 (lit1) — Module 6 Chapter 7 content, part A.
// Chapter: "Introduction to the Command Line" (Module 6 — Digital
// Safety and Productivity). Chapter 7 of 7 — the direct line, and the
// course's close.
// Arithmetic in scripts/lit1_m6_math_check.py (commands, path steps).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 6,
    module: "Module 6 — Digital Safety and Productivity",
    chapter: "Introduction to the Command Line",
    coverTitle: "Introduction to the Command Line",
    coverMeta: [
      "Module 6 — Digital Safety and Productivity · Chapter 7 of 7",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 4 Ch6's paths; the whole course's craft — now the direct line",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 6, Chapter 7: Introduction to the command line · FDE Academy",
    intro: {
      para: "The household's tree has been clicked (Module 4's explorer), swept (Chapter 4's privacy), maintained (Chapter 5's patches), and worked in (Chapter 6's tools) — and this chapter teaches the household's direct line: the command line, the window where the family TALKS to the machine in sentences (verb + thing: 'walk into Documents', 'list what's here') instead of clicking. The terminal is the professionals' road (the servers have no mouse — the FDE's craft lives here) and the household's power tool (every click the explorer makes is a command beneath it).",
      para: "The chapter's caution is taught first, because the direct line is powerful: the terminal has NO BIN (the delete command is real the moment Enter is pressed — no recovery room, no undo), and the learning's rule is walk-and-read-and-make (delete nothing while learning). The five commands are the household's first sentences: pwd ('where am I?'), ls/dir ('what's here?'), cd ('walk'), mkdir ('make a drawer'), cat/type ('read a file') — both accents (Windows' words, Linux' words — Module 3 Ch4's lesson, at sentence scale).",
      para2: "The chapter closes the course: the recitation (Modules 1-6 — the machine, the files, the roads, the safety, the tools, the direct line) is the household's certificate, said without the book. The syllabus's own phrase — 'introduction to the command line' — is taught as the graduation: the family that can address its tree by sentence has completed the craft's introduction.",
      para3: "Three lessons carry the close. Lesson 1 names the direct line: what the terminal is, the prompt, the command-as-sentence, and the no-bin caution. Lesson 2 teaches the five commands: both accents, the paths typed, the drill. Lesson 3 walks the first session (the mini-tour), names when to use the terminal (and when the explorer is better), and closes the course.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The direct line's vocabulary — the terminal, the prompt, the command, the five verbs, the accents — is the professionals' language; the household speaks it from this chapter on.",
    workedIntro: "The worked examples walk the direct line: the first session (the tree toured by sentence); the drawer made by command (both windows proving one tree); and the caution drill (the delete respected, the walk-and-read rule kept).",
  },

  objectives: [
    "Say what the terminal is — the direct line to the household's tree, commands as sentences (verb + thing) — and keep it separate from the explorer (two dialects, one craft).",
    "Read the prompt: where you are (the address, printed) and that the household is listening.",
    "Walk the tree by sentence: cd into folders, .. one level up — Module 4 Ch6's paths, typed.",
    "List and read: dir/ls (the drawer's contents written) and cat/type (the file's contents printed) — the tree read by sentence.",
    "Make a drawer by command: mkdir — and see it in the explorer (both windows, one tree).",
    "Respect the no-bin caution: the delete is real the moment Enter is pressed — the learning's rule (walk, read, make; delete nothing).",
    "Recite the course's close: Modules 1-6 as one kit — the machine, the files, the roads, the safety, the tools, the direct line.",
  ],

  familiar: {
    paras: [
      "Every great house has two ways to reach its staff: the service bell (the button pressed, the request sent in the house's form, the response delivered politely) and the direct word (the family member speaking to the housekeeper directly: 'the blue room, the windows open, by four'). The bell is the explorer (the clicks, the windows, the drawn furniture); the direct word is the terminal (the sentences, the verb and the thing, the response written in lines). The great houses' senior staff learn the direct word FIRST (the bell is built on top of it), and the family that learns both reaches its house twice as well.",
      "Now the clerk's literalness, because the direct line is where it becomes the interface: the note left for the clerk must be EXACT ('the blue room' — not 'the usual room'; the clerk does not guess), the words spelled as the house spells them ('Documents' — not 'documents': the clerk reads the capitals), and the instruction complete ('walk into Documents' — the clerk walks; 'look in Documents' — the clerk lists; the verbs are different jobs). The click-interface forgives (the buttons are labelled, the wrong click is undone); the direct line does not (the sentence is executed exactly, the wrong sentence executed exactly too). The literalness is the power and the caution, in one.",
      "And one likeness for the course's close: the apprentice's graduation. The apprentice who arrived knowing nothing (Module 1's machine) has learned the house's rooms (the files), the town's roads (the internet), the locks and the keys (the safety), the workbench (the tools) — and the graduation's exam is the direct word: the apprentice SPEAKS to the house, in the house's own grammar, and the house obeys. The journeyman's first day begins where the apprenticeship ends: the direct line is not the end of the learning; it is the beginning of the craft.",
    ],
    transition: "We begin with the window itself: what the terminal is, and what the prompt says.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The direct line: the terminal, the prompt, the sentence",
      paras: [
        "The terminal is the household's second window onto the same tree — and its grammar is sentences. This lesson names the window (the terminal program), the prompt (where you are, who's listening), the command-as-sentence (the verb and the thing), and the caution (the no-bin world). The lesson's discipline: the power named before the power is used.",
      ],
      concepts: [
        {
          term: "The terminal, named — the direct line to the tree",
          what: "The terminal (the command line, the console) is a program whose window is a conversation: the family types a command (a sentence: the verb, then the thing), the machine executes it exactly and prints the result, the family types the next. The terminal addresses the SAME tree the explorer clicks (Module 4 Ch6's paths, the same addresses): the drawer made by mkdir appears in the explorer; the file listed by dir is the file the explorer shows. Two dialects, one craft: the clicks and the sentences are two ways of speaking to one household.",
          why: "Because the terminal completes the household's model: the beginner's machine is 'the screen with the windows'; the family's machine is the tree, addressable two ways (the drawn furniture and the written sentences) — and the sentences are where the professionals live (the servers have no mouse: the FDE's craft, the programmers' craft, the analysts' craft — all direct line). The terminal is also the household's graduation: the tree addressed by sentence is the craft's proof of ownership.",
          how: "Open the terminal once, and read it: the window's plainness (no furniture — the sentences ARE the furniture), the prompt's line (the address and the listening mark), one command typed (the verb and the thing) and the response read. The window's plainness is the direct line's honesty: nothing between the family and the tree.",
          where: "The household's machines; every professional's screen; the course's close.",
          connects: "Module 4 Ch6's paths are the addresses; Module 4 Ch3's tree is the thing addressed; and the explorer is the sibling dialect (the same tree, drawn).",
        },
        {
          term: "The prompt — where you are, and that the household is listening",
          what: "The prompt is the terminal's waiting line: the machine's printed address (where you are — 'C:\\Users\\Ada' on Windows, '/home/ada' on Linux — Module 4 Ch6's accents) followed by the listening mark (the blinking cursor: 'the household hears you now'). The prompt is the conversation's turn-taking: the family types at the prompt, the machine answers and prints a new prompt (the next turn). The prompt's address is ALSO the command's context: the commands happen WHERE YOU ARE ('list what's here' — here is the prompt's address; 'make a drawer' — it is made here).",
          why: "Because the prompt is the terminal's map and its discipline: the beginner's lost feeling in the terminal ('where am I? what is listening?') is answered by the prompt's printed address (Module 4 Ch6's reading skill, met as the terminal's own face), and the context rule is the both-ends habit's cousin (the command happens HERE — the here read before the command). The prompt is also the course's vocabulary's exam: the address printed is the path, read part by part.",
          how: "Read the prompt aloud, twice: the address part ('C:\\Users\\Ada — the keeper, the household's folder') and the listening mark ('the cursor: the household hears'). Then the context rule, felt: 'make a drawer' at the prompt — the drawer appears in the address's folder (the explorer opened beside it: the proof, both windows).",
          where: "Every terminal session; every command's context.",
          connects: "Module 4 Ch6's paths and accents are the prompt's content; and the explorer is the proof-window (both windows, one tree).",
        },
        {
          term: "The command as a sentence — the verb, then the thing",
          what: "Every command is a sentence in the machine's grammar: the VERB first (what to do — walk, list, make, read), then the THING (what to do it to — the folder's name, the file's name, the options). 'cd Documents': the verb 'cd' (change directory — walk), the thing 'Documents' (the folder to walk into). 'dir': the verb alone ('list what's here' — the thing is implied: here). The grammar's discipline: the machine obeys the sentence EXACTLY (the spelling exact, the capitals exact, the order exact) — the literal clerk (Module 1's), met as the interface.",
          why: "Because the sentence grammar is the terminal's whole learning curve, and it is short: the verbs are few (five for the household), the things are the family's own tree (the names the family chose — Chapter 4's labels), and the exactness is the course's oldest lesson (the machine obeys what is written, not what was meant). The beginner's terminal fear is the exactness; the family's terminal skill is the exactness, embraced (the sentence said carefully is the sentence executed correctly).",
          how: "Say three commands as sentences before typing them: 'walk into Documents' (cd Documents), 'list what's here' (dir), 'read the letter aloud' (type school-visit-letter.docx) — each said, then typed, then the response read. The sentence, said before typed, is the care.",
          where: "Every command; the terminal's every line.",
          connects: "Module 1's literal clerk is the obedience's parent; Chapter 4's labels are the things' names; and Lesson 2's five verbs are the household's vocabulary.",
        },
        {
          term: "The no-bin caution — the direct line's honesty",
          what: "The terminal's caution, taught first: the terminal has NO BIN — the delete command (del on Windows, rm on Linux) is REAL the moment Enter is pressed: no recovery room, no undo, no Chapter 5's bin. The learning's rule: WALK, READ, MAKE — delete nothing while learning (the five verbs of Lesson 2 include no delete; the deletes come later, in the professionals' lessons, with the habits this course built). The caution's companion: the explorer remains the family's deleting tool (the bin's recovery room lives there — Chapter 5's).",
          why: "Because the no-bin world is the direct line's honest price: the power (the sentences) carries the responsibility (the sentences execute) — and the beginner's first terminal delete is the course's most predictable accident. The learning's rule (walk, read, make) gives the household the terminal's power without the terminal's danger: the five verbs build every skill the deletes would teach, minus the irreversibility.",
          how: "State the caution as the household's rule, aloud: 'the terminal: walk, read, make — delete nothing while learning; the deletes live in the explorer's bin, and the terminal's deletes wait for the professionals' lessons.' The rule written on the terminal's first page of the notebook.",
          where: "Every terminal session; the learning's rule; the professionals' later lessons.",
          connects: "Chapter 5's bin (Module 4's) is the explorer's recovery room; and the no-bin caution is the direct line's honesty, taught first.",
        },
      ],
      figure: {
        file: "lit1_m6_ch7_fig1_terminal.png",
        caption: "Figure 6.13 — The terminal: the prompt (where you are, and that the household is listening), the commands as sentences (cd Documents; cd School; dir; type the letter) — each annotated with its grammar — and the why and the caution beneath.",
        reading: [
          "Reading the picture: one terminal window, drawn as the conversation it is. The PROMPT ('C:\\Users\\Ada>' — the address printed, the listening mark), the commands as sentences ('cd Documents' — the verb 'walk' and the thing; 'cd School' — another walk; 'dir' — 'list what's here'; 'type school-visit-letter.docx' — 'read aloud'), each annotated with its grammar.",
          "Read the annotations as the lesson's vocabulary: the prompt is where you are; the command is the verb and the thing; the paths are Module 4 Ch6's addresses, typed; the response is written in lines (the plainness is the honesty: nothing between the family and the tree).",
          "Use the caution panel as the lesson's first rule, learned before any power: the terminal has NO BIN — the delete is real the moment Enter is pressed. The learning's rule: walk, read, make — delete nothing while learning; the deletes live in the explorer's bin, and the terminal's deletes wait for the professionals' lessons.",
        ],
      },
      exercise: {
        title: "Exercise — The direct line, opened",
        task: "Part one: say what the terminal is (the direct line, the sentences), and how it differs from the explorer (the two dialects, one tree). Part two: read the prompt of a described session ('C:\\Users\\Ada\\Documents>') — the address part by part — and say what 'make a drawer' here would do and where. Part three: state the no-bin caution as the household's rule, and say which course habit the terminal's deletes wait for.",
        hint: "The direct line: the sentences (verb + thing) to the same tree the explorer draws. The prompt: the keeper, the household's folder, Documents — the drawer made HERE, in Documents. The rule: walk, read, make — delete nothing while learning; the bin lives in the explorer.",
        solution: [
          "The terminal and the dialects: the terminal is the direct line to the household's tree — the commands typed as sentences (the verb, then the thing), the machine executing exactly and printing the response. The explorer is the sibling dialect (the same tree, drawn: the clicks and the windows). Two dialects, one craft: the drawer made by mkdir appears in the explorer; the file the explorer shows is the file dir lists.",
          "The prompt, read: 'C:\\Users\\Ada\\Documents>' — the keeper (C:), the household's folder (Users\\Ada), the drawer (Documents) — Module 4 Ch6's path, printed as the terminal's face. 'Make a drawer' here would create the folder INSIDE Documents (the context rule: the commands happen where you are) — the explorer opened beside it would show the new drawer in Documents (both windows, one tree).",
          "The caution, stated: 'the terminal: walk, read, make — delete nothing while learning.' The no-bin fact: the delete command is real the moment Enter is pressed (no recovery room, no undo — the bin lives in the explorer, whose deletes wait in Chapter 5's recovery room). The terminal's deletes wait for the professionals' lessons — and until then, the household's five verbs are walk, read, make, and the tree is safer for it.",
        ],
      },
    },
  ],

};
