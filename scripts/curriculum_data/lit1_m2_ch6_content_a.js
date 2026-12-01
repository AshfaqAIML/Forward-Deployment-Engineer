// Course 1 (lit1) — Module 2 Chapter 6 content, part A.
// Chapter: "Ports, Cables and Other Computer Parts" (Module 2 —
// Understanding Computer Hardware). The module's closing chapter.
// Arithmetic in scripts/lit1_m2_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "Ports, Cables and Other Computer Parts",
    coverTitle: "Ports, Cables and Other Computer Parts",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 6 of 6 (module closing)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: all of Module 2; completes the hardware map begun in Ch. 1",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 6: Ports, cables and other computer parts · FDE Academy",
    intro: {
      para: "Five chapters have walked the machine: the map, the worker, the desk, the keeper, and the touchable parts. One territory remains — the parts that join everything. The ports on the wall, the cables between the machines, the wireless roads through the air, and the few quiet residents of the case that no chapter has yet introduced by name.",
      para2: "This closing chapter also finishes the module's work properly. Its first half completes the map: the common ports named and recognised, the cables read by their jobs, the wireless links understood as the same job done by radio. Its second half gathers the whole module into one picture and one story — the machine entire, from wall electricity to lit pixel — and sends you onward with the inventory skills this course will assume from here.",
      para3: "Three lessons carry the closing work. Lesson 1 walks the wall: the ports, their shapes, and the kindness of keyed design. Lesson 2 walks the corridors: cables by their jobs, wireless by its trade-offs, and the few remaining case residents — power supplies, cases, cooling — given their honest names. Lesson 3 closes the module: the whole machine in one picture, the whole module in one story, and the honest inventory of what you can now do.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. These are the module's last additions to your vocabulary — the joining words, the quiet parts, and the whole-machine terms that the next module will use freely.",
    workedIntro: "The worked examples are the module's practical finale: reading a machine's port line on a specification sheet, cabling a real desk from a box of mixed cables, and the module's capstone — the complete narration of one keypress from finger to lit pixel.",
  },

  objectives: [
    "Name the five common port families — USB, power, screen, audio, network — and say what traffic each accepts.",
    "Recognise any port in a two-second glance: shape family first, symbol second, honest description as the fallback.",
    "Read any cable by its job — joins what, carries what — using the plug shapes at both ends.",
    "Explain the wireless trade in three lines: batteries, walls and distance, and the wire's unwavering capacity — and choose wire or radio by the job.",
    "Name the router as the household's corridor hub, and say what it shares out and how.",
    "Name the case's quiet services — power supply, cooling, the case itself — and their symptoms and safety rules.",
    "Assemble the whole machine in one picture, and narrate one keypress from wall electricity to lit pixel.",
  ],

  familiar: {
    paras: [
      "Think of a house. The rooms are the parts you have visited all module: the kitchen where work is done, the pantry where things are kept, the study where the worker sits. But no house is only rooms. There are doorways — shaped for their purpose, one for people, one for the post, one for the water. There are corridors — the hallways things travel along. And there are the unseen services: the wiring in the walls, the water pipe, the ventilation that keeps every room breathable.",
      "A computer is built exactly like that house. The ports are the doorways — each shaped for its traffic, the universal door (USB) taking most guests, the power door taking electricity, the screen door taking pictures out. The cables are the corridors — protected hallways that carry their traffic between the parts. The wireless links are the same corridors built of radio instead of wire. And the case's quiet services — the power supply, the fans, the case itself — are the wiring, the water, and the ventilation of the machine: unglamorous, unnamed in adverts, and missed within seconds when they fail.",
      "The house's deepest lesson is its kindness: the doorways are shaped so the wrong thing does not fit through. You have met this before at every door in your life — the post slot refuses parcels, the water tap refuses a plug. Computer ports are the same kindness, engineered: the shapes and keys are a quiet agreement among makers that you should never need a manual to plug the right thing in. This chapter teaches you to read the doors, walk the corridors, and respect the quiet services — and then it closes the whole house tour.",
    ],
    transition: "We begin at the wall, with the doorways themselves: what the common ports look like, what each accepts, and how to name any port you meet.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The wall: ports, named and recognised",
      paras: [
        "Module 2 Chapter 1 gave ports their first honest look: the machine's doorways. This lesson completes it — the common ports by name and shape, the one universal door given its full story, and the recognition habit that names any port on any machine in one glance.",
      ],
      concepts: [
        {
          term: "USB — the universal door",
          what: "USB (Universal Serial Bus) is the small, flat, rectangular port that has become computing's universal doorway: keyboards, mice, printers, sticks, drives, chargers — most guests arrive through it.",
          why: "USB is the port you will use thousands of times, and its story is the module's partnership idea in industrial form: makers agreed on one door so that users never sort through a dozen peculiar ones. (Chapter 5's printer history: before the agreement, every printer needed its own doorway — the chaos the universal door ended.)",
          how: "Recognise it by the rounded rectangle, small enough for a fingertip, usually repeated — two or four side by side. Its generations are faster and often smaller-bodied (some are the oval, reversible form you know from phone charging), but the recognition habit needs only the family look: small, flat, rectangular-ish, repeated on the wall. What travels through is both power and information — the door serves electricity and messages at once, which is why the same cable that carries your photos also charges the phone. The one honest confusion to avoid: charging shapes that look similar but belong to different generations — when in doubt, the port that fits without force is the right one, which is the whole chapter's rule.",
          where: "Every computer, laptop, console, and most TVs; the chargers of a decade of devices; the sticks and drives of Chapter 4's backup plans.",
          connects: "USB is why peripherals (Chapter 1's outside-test) can be peripherals: one agreed door makes the flexible edge of the machine genuinely flexible. Chapter 5's device census had a connection column — this lesson fills it.",
        },
        {
          term: "The power, screen, and audio doors",
          what: "Three named doors complete the daily wall: the power port (electricity in from the wall), the screen port (pictures out to a monitor or television), and the audio jack (sound out to headphones and speakers, or in from a microphone).",
          why: "These three plus USB are the ports a household actually touches. Naming them ends the two classic desk confusions: which cable feeds the machine (power), and which carries the picture (the screen port — a cable that, when loose, produces the classic dark-screen panic from Module 2 Chapter 1's worked example).",
          how: "Recognise each. Power: the round barrel or the machine's dedicated charging shape — the port the wall cable's plug fits, and nothing else. The screen port: the wider, keyed rectangle with its unmistakable stepped or clipped shape, made for one job — carrying the built picture out to a second screen. The audio jack: the small round hole, the size of a headphone plug, often marked with a headphone symbol; the older standard carries sound out (and, with the right headset, in). Each is shaped for its traffic — the door's kindness again — and each earns its name in one use.",
          where: "The back of every desktop (where all four doors live together); the sides of every laptop (power and audio, plus the modern combined charging/screen doors); the television's row of inputs, which are screen ports by another name.",
          connects: "The screen port completes Chapter 5's story of the built picture: the grid is assembled, then handed out through this door to the glass that shows it. And the dark-screen diagnosis from Chapter 1 gains its last piece: check the power door, then this door, then the screen — the whole fault found along one wall.",
        },
        {
          term: "The network door — and its wireless twin",
          what: "The network port is the slightly larger, clipped rectangle that takes the network cable — the machine's wired doorway to the internet. Its wireless twin is the built-in radio that reaches the same internet through the air.",
          why: "This is Module 1's connection reason made physical: the road begins at this door or at this radio. Naming both forms explains the household's most common setup question — wire or wireless for a given machine — and the honest trade between them is Lesson 2's subject.",
          how: "Recognise the wired door by its size (a touch wider than USB) and its clip — a small tab that clicks into the cable's plug and holds it in place; the click-in, tug-tested connection is the recognition habit. What travels is everything: the whole of the internet's traffic crosses this door, or crosses the radio instead. A machine with the cable clicked in has chosen the corridor; a machine without it is on the invisible road — and both reach the same places, at different reliabilities.",
          where: "The back of desktops and the routers of every home (a row of them — the router is a corridor hub); offices, where the wired choice still dominates for fixed desks.",
          connects: "The router deserves its own sentence: it is the household's corridor hub, the box where the internet's wire arrives and is shared out — by cables to some rooms, by radio to others. It is the one part of the connection story that is neither door nor corridor but the room between them, and every home network you will ever meet is organised around one.",
        },
        {
          term: "The recognition habit — naming any port",
          what: "The recognition habit is a two-second glance procedure: note the shape family (flat-rectangular USB, wide-keyed screen, round-barrel power, small-round audio, clipped-rectangle network), then read the symbol beside it — makers mark their doors.",
          why: "Beginners fear ports because the wall of an unfamiliar machine looks like a puzzle. The habit dissolves the fear: five shape families cover nearly every door on every machine you will ever meet, and the symbols carry the rest.",
          how: "Practise the glance on any machine nearby: count the doors, name each family, and check the symbol (a lightning bolt or plug for power; a screen or box outline for the screen port; headphones for audio; a link or globe for network; the USB symbol — the trident-like mark — for USB). Then the honest fallback, unchanged from Module 2 Chapter 1's corridor inventory: any door you cannot name, you describe — shape, size, symbol — and the description is a complete sentence for a shop or a manual. The habit's goal is not memorising every port ever made; it is walking to any machine and feeling at home at its wall.",
          where: "Every new device you unbox; hotel desks; the back of the family television; the office conference table's mystery panel.",
          connects: "This is Module 2 Chapter 1's first-look lesson completed, and it feeds the module's closing inventory: the port line of a specification sheet, translated in the worked examples, is this habit applied before purchase — knowing your doors before you own them.",
        },
      ],
      figure: {
        file: "lit1_m2_ch6_fig1_ports.png",
        caption: "Figure 2.11 — The corridor map: the machine's wall of ports, the cables to the peripherals, and the wireless road.",
        reading: [
          "Reading the picture: the left box (dark border) is the machine's wall, with five named doors — USB (the universal door: keyboards, mice, sticks), POWER (the wall's electricity), SCREEN PORT (pictures out to a monitor), AUDIO JACK (sound out and in), NETWORK (the internet's doorway). The teal boxes to the right are the peripherals (screens, keyboards, printers, sticks, drives) and the wireless links (keyboard, mouse, earbuds, the home network).",
          "Read the lines as the traffic: solid dark lines are cables — corridors — carrying power and information between wall and peripherals; the dashed orange line is the wireless road, the same job done by radio. Every peripheral friendship on the picture begins at a port and travels one of those two ways.",
          "Use the map on your own machines this week: walk the wall of each, name the doors by family, and note which peripherals arrive by corridor and which by road. That walk is Guided practice's port inventory — and it is the last column of Chapter 5's device census, completed.",
        ],
      },
      exercise: {
        title: "Exercise — The wall walk",
        task: "Choose the machine with the most ports in your home (the desktop, the laptop, or the television). Without unplugging anything, list every port you find: name the family (USB, power, screen, audio, network, or describe-and-symbol), count them, and note what is currently plugged into each. Then answer: which door is the busiest, and which door is empty?",
        hint: "The glance procedure: shape family first, symbol second, description as the honest fallback. The busiest door is usually USB; the empty one is often the network door on a wireless machine — which is itself an observation about the house's roads.",
        solution: [
          "A sample walk from a typical laptop: two USB doors (family: flat rectangle, trident symbol) — one holding a mouse's wireless receiver, one empty; one power door (round charging shape, plug symbol) — holding the wall cable; one combined screen door (wide keyed shape, screen symbol) — empty; one audio jack (small round, headphone symbol) — holding the earbuds. The busiest: USB, by traffic. The empty: the screen door — and the observation it invites is the second-screen upgrade, one corridor away.",
          "Your counts may differ — a television's wall is mostly screen ports (each a doorway for a device to send pictures in); a desktop's back panel has all five families at once. Naming what you found, with families or honest descriptions, is full credit.",
          "Check yourself: every port found got a name or a description, and the busiest/empty question got an answer with one sentence of why. If you unplug nothing and force nothing, the walk is safe on any machine — the doors' kindness guarantees it.",
        ],
      },
    },
  ],
};
