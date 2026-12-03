// Course 1 (lit1) — Module 6 Chapter 7 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter, and they are the direct line and the five verbs. The first is the terminal — the prompt, the commands as sentences, the why and the caution. The second is the five commands — as cards, with the two accents' table and the mini-tour rehearsed.",
    figures: [
      { number: "Figure 6.13", ref: "Lesson 1", note: "The terminal: the prompt ('C:\\Users\\Ada>' — where you are, and that the household is listening), the commands as sentences ('cd Documents' — the verb 'walk' and the thing; 'dir' — 'list what's here'; 'type' — 'read aloud'), each annotated; the why (the professionals' road, the power tool) and the caution (NO BIN — walk, read, make; delete nothing while learning)." },
      { number: "Figure 6.14", ref: "Lesson 2", note: "The five commands as cards: pwd/cd ('where am I?'), dir/ls ('what's here?'), cd ('walk'), mkdir ('make a drawer'), cat/type ('read aloud'); the two accents' table (walk cd — both; list dir/ls; read type/cat; make mkdir — both); the mini-tour rehearsed beneath (both windows, one tree)." },
    ],
    tables: [
      "One table supports this chapter: the five verbs in Guided practice (the verb / the sentence / the accent / the receipt) — the session's receipt, kept beside the key page.",
    ],
  },

  practical: [
    "Walk the mini-tour once this week (pwd, cd Documents, cd School, dir, type the letter, cd ..) — the explorer beside, both windows proving one tree.",
    "Read the prompt before every command for one week (the context rule): the address read aloud, then the sentence typed — the both-ends habit's terminal form.",
    "Make one drawer by sentence (mkdir, the name to craft) and see it in the explorer — the sentence's artifact, drawn.",
    "Keep the learning's rule on the terminal's first notebook page: walk, read, make — delete nothing while learning. The no-bin caution, written where the sentences live.",
    "Recite the course's six modules once this week, one sentence each — the certificate, said aloud at the table.",
  ],

  mistakes: [
    { mistake: "Deleting by sentence while learning — 'the terminal's del is like the explorer's delete, right?'.", why: "The no-bin world: the terminal's delete is REAL the moment Enter is pressed (no recovery room, no undo — the explorer's bin does not exist here), and the beginner's first delete-by-sentence is the course's most predictable accident: the family's files, gone without a bin.", fix: "The learning's rule, kept: walk, read, make — delete nothing while learning; the household's deletes live in the explorer's bin (Chapter 5's recovery room), and the terminal's deletes wait for the professionals' lessons, with the habits this course built." },
    { mistake: "Trusting the display name's spelling — typing 'documents' when the tree says 'Documents'.", why: "The literal clerk reads the capitals exactly: 'documents' is not 'Documents' — the command fails (or worse, on some accents, MAKES a new folder with the wrong-case name). The beginner's near-miss spelling is the sentence's failure.", fix: "The exactness, embraced: the names copied exactly (the explorer's spelling read before typing — Module 4 Ch6's addresses), the capitals honoured, and the tab-completion used where the household's terminal offers it (the machine's own spelling, borrowed)." },
    { mistake: "Forgetting where you are — the command run in the wrong folder.", why: "The context rule: the commands happen WHERE THE PROMPT SAYS — the 'make a drawer' typed at the wrong prompt makes the drawer in the wrong folder (the both-ends habit's terminal miss), and the del typed in the wrong folder is the no-bin world's disaster.", fix: "The prompt read before EVERY command (the address read aloud — the both-ends habit's terminal form), the pwd asked whenever in doubt, and the explorer beside as the map (both windows, one tree — the context, visible)." },
    { mistake: "Reading binary files by sentence — the photograph's noise feared as damage.", why: "The type/cat of a photograph prints the pixels as characters (the noise), and the beginner reads the noise as 'the file is corrupted!' — the honest limit mistaken for damage. The file is fine; the tool was text's.", fix: "The honest limit, named: the text tool reads text (the notes, the lists, the exports); the images belong to the viewers (Module 4 Ch4's map — the right guest). The noise is the format's biography, printed: the file untouched, the tool mismatched." },
    { mistake: "The terminal treated as the professionals' only road — 'the explorer is for beginners'.", why: "The over-correction: the terminal's power worshipped, the explorer's strengths refused — the deleting done by sentence (the no-bin world), the visual work done blind (the photographs chosen unread), the discovering walked by memory (the new tree, unexplored). The craftsman's error: the power tool used where the safe tool was the right one.", fix: "The choice, per task: the sentences for the precise and the repeated (the daily walk, saved and reused); the clicks for the visual, the dangerous, and the new (the bin's room, the photographs' eyes, the discovering's walk). The professional's craft is the CHOICE — the household's too." },
    { mistake: "The session abandoned at the first error — 'the machine said no, I'm done'.", why: "The terminal's errors are its TEACHING (the 'not found' names the misspelling; the 'cannot find the path' names the walk's mistake) — and the abandoned session leaves the household's direct line unopened forever, the professionals' road untaken.", fix: "The error read, calmly: the error's words ARE the diagnosis (what the machine could not find, spelled as the machine saw it) — the spelling checked, the prompt's address re-read, the sentence retyped. The errors are the lessons; the session continues.",
    },
  ],
  guided: [
    {
      title: "Activity 1 — The mini-tour, receipted (20 minutes)",
      text: "Walk the mini-tour by sentence, with the explorer beside: pwd, cd Documents, cd School, dir (or ls), type/cat one letter, cd .., pwd. Fill the table below as you walk (each verb's row: the sentence, the response, the explorer's confirmation). The activity is done when the five rows are receipted and both windows proved one tree.",
      tableNote: "Table 1 — My first session's receipt",
      headers: ["The verb", "The sentence typed", "The response read", "The explorer's proof"],
      widths: [14, 30, 28, 28],
      rows: [
        ["pwd", "(where am I?)", "(the address, printed)", "(the explorer's folder matches)"],
        ["cd", "(walk into Documents)", "(the prompt changed)", "(the explorer walked too)"],
        ["dir / ls", "(what's here?)", "(the drawer's contents, written)", "(the files match the listing)"],
        ["cat / type", "(read the letter aloud)", "(the words, printed)", "(the explorer's copy: the same)"],
        ["cd ..", "(up one level)", "(the prompt changed back)", "(the explorer's parent confirmed)"],
      ],
      tableAfter: "Read the finished table as the first session's receipt: five verbs, five sentences, five responses, five confirmations — both windows, one tree. The receipt joins the notebook: the direct line, opened and proven.",
    },
    {
      title: "Activity 2 — The accents' table, filled (10 minutes)",
      text: "Fill the two accents' table for the five verbs (the sentence, the Windows word, the Linux word): walk (cd — both), list (dir / ls), read (type / cat), make (mkdir — both), where (the prompt's address). Say the course's oldest lesson aloud (Module 3 Ch4's: one craft, either household) and write it under the table. The activity is done when the table's ten words are filled and the lesson's sentence is beneath them.",
    },
    {
      title: "Activity 3 — The course's recitation, said aloud (20 minutes, the artifact)",
      text: "Recite the course's six modules, one sentence each, from the table below — first with the book (the artifacts named), then without. The recitation is the household's certificate: said aloud, it is the kit owned. Write the date and the family member who recited it on the plan's page: the course's close, receipted.",
      tableNote: "Table 2 — The course's recitation",
      headers: ["The module", "The craft", "The artifact", "Said aloud?"],
      widths: [18, 40, 26, 16],
      rows: [
        ["Module 1", "the machine: the literal clerk, the household, the four stages", "(the clerk's card)", "( )"],
        ["Module 2", "the body: the parts, the keeper, the ports", "(the parts' inventory)", "( )"],
        ["Module 3", "the software: the guests, the official doors, the two accents", "(the guests' shelf)", "( )"],
        ["Module 4", "the files: the tree, the labels, the five acts, the addresses", "(the backup plan)", "( )"],
        ["Module 5", "the roads: the internet judged, the parcels, the writing, the keeping", "(the results page)", "( )"],
        ["Module 6", "the safety and productivity: the keys, the second lock, the scams, the details, the patches, the tools, the direct line", "(the constitution)", "( )"],
      ],
      tableAfter: "Read the finished recitation as the course's certificate: six modules, six crafts, six artifacts — one kit, owned. The road ahead: Course 2 deepens the craft (the spreadsheets grown, the networks mapped, the programming's seed planted) — and the journeyman's first day begins where the apprenticeship ended: at the direct line.",
    },
  ],

};
