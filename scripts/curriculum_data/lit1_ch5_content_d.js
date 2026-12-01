// Course 1 (lit1) — Chapter 5 content, part D: visual learning, practical
// application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures close the module. The first shows the four personal shapes side by side with the same stage line under each — it is the shopping picture, and the answer to am I choosing well? The second is the size spectrum from embedded chip to supercomputer — the map of the whole computer world, and the picture to keep for reading technology news for the rest of your life.",
    figures: [
      { number: "Figure 5.1", ref: "Lesson 1", note: "Four shapes — desktop (separate parts, stays put, easiest to repair), laptop (one folding slab, travels in a bag), tablet (glass slab, touch only), phone (pocket slab, always with you) — with input - processing - output - storage written under every column: the stages never change." },
      { number: "Figure 5.2", ref: "Lesson 2", note: "The size spectrum: embedded (hidden inside one machine) - phone - desktop - server (serves many users at once) - supercomputer (science at national scale), on one line running outward from your pocket. Every stop runs the same four stages and the same literal clerk." },
    ],
    tables: [
      "Two tables support this chapter: the shape-comparison table in the lessons (four shapes against work, distance, hands, repair) and the spectrum-sorting worksheet in Guided practice (ten everyday machines to place). Both train the same eye: see the shape, then see the stages inside it.",
    ],
  },

  practical: [
    "Every future purchase: the three questions — work, distance, hands — decide the shape before any brand or number enters the conversation. You can now shop for yourself and advise anyone in your family with calm, defensible reasons.",
    "Reading technology news: a story about data centres, car chips, or weather models lands on Figure 5.2's spectrum and becomes placeable — you know what kind of machine is being discussed and what it serves.",
    "Household decisions: the worked examples' lessons generalise — first machine chosen for the heaviest work, second machine chosen to be different, and the shared-vs-personal question decided by who needs which hours.",
    "Understanding your own device collection: you can now inventory your household — the phone in every pocket, the tablet in the kitchen, the hidden computers in the washing machine and the car — and see it as one coherent system rather than a pile of gadgets.",
    "The retold story: this module's narrative is something you own and can give away. Explaining the four stages at a kitchen table is the surest sign the learning is permanent — and the nicest gift a technically confident person can offer a beginner they love.",
  ],

  mistakes: [
    { mistake: "Believing one shape is the real computer and the others are lesser.", why: "The desktop came first historically and looks most like the textbook picture, so learners rank shapes: desktops as serious, phones as toys (or phones as everything, desktops as obsolete). Both rankings are wrong for the same reason — the shapes are siblings, not competitors.", fix: "Use the shoe picture from the chapter's opening: no one asks which shoe is real. Ask instead what work, what distance, what hands — and let the answer pick the shape. A phone is not a failed desktop; it is a full computer shaped for a pocket." },
    { mistake: "Buying power instead of shape.", why: "Labels shout numbers — processor speed, storage size — so beginners compare numbers across different shapes, then wonder why a powerful-feeling purchase frustrates them. A very fast tablet still fights a novelist's manuscript, because the mismatch was shape, not speed.", fix: "Decide shape first with the three questions; only then compare numbers inside that shape. The module's rule: get the shape right and almost any model serves; get it wrong and no number compensates." },
    { mistake: "Imagining the cloud as somewhere airy or as your own machine.", why: "The word cloud suggests something without location, so beginners either mystify it or assume their photos float harmlessly in the sky. The truth is physical and knowable: other people's servers, in buildings, holding your data.", fix: "Say the demystified sentence until it is reflexive: the cloud is a rented storeroom across town. Then its decisions become ordinary storeroom decisions — what to store, who keeps it, and whether precious things also live somewhere else (Chapter 2's backup rule, unchanged)." },
    { mistake: "Forgetting the hidden computers when counting.", why: "Embedded computers wear no screen and no keyboard, so they vanish from a beginner's count of the computers in a room. The room then looks like it has one computer in it when it has dozens.", fix: "Practise the hidden-computer eye: lift, till, card reader, microwave, the car outside, the traffic lights on the way home. Name their fixed jobs and you will never again mistake the visible shapes for the whole population — they are a minority." },
    { mistake: "Treating module completion as knowing it all.", why: "Finishing a module feels like an ending, and the vocabulary is fresh — so learners overestimate their fluency and skip the honest inventory. Weeks later, unused parts have quietly faded.", fix: "Do the Lesson 3 inventory unprompted: stages, partnership, ladder, limits, spectrum. Mark every item you can do, re-read the one chapter behind any item you cannot, and retell the module story to a person. Learning you can retell is learning you keep." },
  ],

  guided: [
    {
      title: "Activity 1 — The spectrum-sorting worksheet (15 minutes)",
      text: "Copy the table and place each machine on the spectrum, adding half a sentence on what it serves. Row one is a completed pattern. Answers are below the table — attempt all ten first.",
      tableNote: "Table 1 — Ten machines, one spectrum",
      headers: ["Machine", "Place on spectrum", "What it serves (half a sentence)"],
      widths: [26, 26, 48],
      rows: [
        ["A cash machine (ATM)", "Embedded", "One fixed job at the bank's street corner: counting money and checking cards."],
        ["The school's shared file store", "(fill in)", "(fill in)"],
        ["A doctor's charting tablet", "(fill in)", "(fill in)"],
        ["A traffic light controller", "(fill in)", "(fill in)"],
        ["A novelist's home tower", "(fill in)", "(fill in)"],
        ["A courier's route phone", "(fill in)", "(fill in)"],
        ["A weather service's model runner", "(fill in)", "(fill in)"],
        ["The kitchen microwave", "(fill in)", "(fill in)"],
        ["A video call service's machines", "(fill in)", "(fill in)"],
        ["A student's two-in-one lecture notebook", "(fill in)", "(fill in)"],
      ],
      tableAfter: "Answers for checking: school file store — server (many users' files); doctor's tablet — tablet (one person, touch-first charts); traffic light — embedded (one fixed job); novelist's tower — desktop (heavy typing, stays put); courier's phone — phone (one person, always moving); weather model — supercomputer (national-scale science); microwave — embedded (one program, hidden); video call machines — servers (millions of callers at once); student's two-in-one — laptop (travels daily, keyboard for notes). Score eight or better and the spectrum eye is trained.",
    },
    {
      title: "Activity 2 — Your household inventory (10 minutes)",
      text: "Walk your home with the spectrum in mind. List every computer you find — visible and hidden. Most homes hold a phone or two, maybe a laptop or tablet, and then the hidden ones: the washing machine, the microwave, the television, the car key. For each, write its place on the spectrum and its single fixed job or personal role. You are counting what almost nobody counts; the total usually surprises.",
    },
    {
      title: "Activity 3 — The retold module (15 minutes)",
      text: "The final guided activity of the module is the Lesson 3 exercise in spoken form: tell the module's whole story aloud to a listener, in under five minutes, touching all five chapters. Then invite one question and answer it with the vocabulary you own. Teaching the story is the module's last test and its certificate — no paper version compares.",
    },
  ],
};
