// Course 1 (lit1) — Module 2 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "The module's final nine questions. Try them all before looking at any answer — and notice that several of them ask you to use the whole module at once, which is exactly what the next module will assume you can do. Answers are in the Answer Key at the very end of this chapter, kept separate as always.",
    beginner: [
      { q: "B1. Name the five common port families and one sentence of traffic for each.", hint: "The universal door, the electricity door, the pictures-out door, the sound door, and the internet door — Figure 2.11's wall." },
      { q: "B2. What are the two questions that read any cable, and what answers do a cable's plugs give?", hint: "Joins what, carries what — and the plug shapes at both ends name the doors, which names the traffic." },
      { q: "B3. Name the case's three quiet services and one sentence each: the feeder, the calm, and the shelter.", hint: "One converts the wall's electricity; one moves the air; one is the frame and the airflow paths themselves." },
    ],
    intermediate: [
      { q: "I1. A machine's ports line reads: 2 x USB, 1 x screen output, audio jack; wireless yes; no network port. What can this machine not do that its sibling with a network port can, and for which of the two buyers from worked example 1 (student / fixed office desk) does the missing door matter?", hint: "What does the network door offer that the radio does not — and which of the two lives actually uses it? (The trade's three lines answer the first half.)" },
      { q: "I2. Explain the blanket mistake: why does a laptop on a bed slow itself down or roar, using the words vent, airflow, heat budget, and the parts whose job is calm?", hint: "The case is a wind tunnel — what does the blanket do to its planned paths, and what does the machine's own protection then do about the rising heat?" },
      { q: "I3. Your wireless earbuds stutter when you walk from the kitchen to the far bedroom. Name the limit, explain it with the trade's three lines, and give the two honest remedies in cost order.", hint: "Which of the three lines (batteries, walls and distance, capacity) is biting here? The free remedy is positional; the cheap one is a corridor or a better road." },
    ],
    challenging: [
      { q: "C1. You are given a box with a desktop machine, a screen, a wired keyboard, a wireless mouse, a printer, and a router — and no manuals. Describe your build order and your test-at-each-step plan, naming every door and corridor you use, and the two observations that would tell you a step had failed.", hint: "Worked example 2's order — roads first (router), then power and picture, then input, then the printer — with each step's expected light, picture, or page. Which two test observations reveal a mis-cable or a dead part?" },
      { q: "C2. A relative phones in panic: the desktop is completely dead — no lights, no fan, nothing. Walk them through the diagnosis by name and order, using this module's parts and symptoms, and say at which step the conversation becomes a repair shop's rather than a phone call's.", hint: "The completely-dead symptom points to the feeder or its roads before anywhere else — begin at the wall and walk inward. Which checks are phone-safe, and which two findings hand the case to the shop?" },
      { q: "C3. The course's foundation, told as one story: narrate the whole machine and its journey — from the wall's electricity to the letter appearing on the screen — in eight to twelve sentences, naming every part by its module chapter. This is the module's capstone; telling it fluently is the certificate.", hint: "Worked example 3 is your scaffold: the quiet services running before the act, the gate's translation, the work on the desk, the frame built and delivered, the loop beneath, and the keeper guarding the document — every sentence a part with its chapter's name attached." },
    ],
  },

  revision: [
    "Ports are the machine's doorways, shaped by an agreement among makers: the common doors accept only the right plugs, and the right plug is the one that fits without force. Five families cover the daily wall: USB (the universal door), power, screen, audio, network.",
    "USB is the universal door: small, flat, repeated on the wall — carrying power and information at once, taking keyboards, mice, printers, sticks, drives, and chargers.",
    "Cables are corridors, read by job, never by look: joins what, carries what — the plugs answer both. The label-or-let-go rule keeps any drawer a library instead of a swamp.",
    "Wireless is the same job by radio — the invisible road — bought with a price recited in three lines: batteries to feed, walls and distance that degrade, and the wire's capacity that never wavers. Fixed heavy work keeps the corridor; movement takes the road; satisfied households use both on purpose.",
    "The router is the household's corridor hub: the internet's wire arrives there and is shared out by cable and by radio — the room between the doors.",
    "The case's quiet services: the power supply (the feeder — converts the wall's electricity; its completely-dead symptom means wall, cable, then shop; never open it), the cooling (fans and airflow — the wind tunnel; vents clear, dust's roar recognised), and the case itself (the shelter and its engineered air paths).",
    "The whole machine in one picture (Figure 2.12): the motherboard as foundation; the CPU with its cooler, the RAM, and the drive mounted on it; the feeder and the fans; the wall of ports; the peripherals beyond, joined by corridors and roads. Six chapters, one object.",
    "The module's inventory, aloud and without notes: sort anything by touch test and stage and place; translate a specification sheet line by line; name the three limits and their remedies; recite 3-2-1 with reasons; name the five door families; narrate one keypress from wall to lit pixel. What survives the aloud test is permanent; what stumbles is one chapter away.",
    "The module closes as it opened, with a promise kept: the machine has no unnamed parts left. The next module takes the machine you now understand and teaches you to live with it — files and folders, apps, everyday software, safety as reflex.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the last mile of every deployment is this chapter — cables routed, ports matched, vents respected, and the site's corridors labelled. Our engineers carry a labelled cable kit and finish every install by walking the customer's wall with them, naming the doors: the handover meeting is the wall walk of this chapter, professional version.",
    "Programming: the ports and corridors are the boundary your software's users actually touch — a program that ignores the connection's nature (a stuttering road, a slow corridor) feels broken no matter how correct its logic. Interface programming begins with respecting the doors: what arrives, how fast, and how honestly you report when the road degrades.",
    "Data work: data centres are this chapter at building scale — rooms of corridor hubs and wired backbones (capacity, never wavering), with the wireless road reserved for the edges where movement lives. The analyst's uploads and downloads cross exactly the doors this chapter named; knowing which road your data took explains its speed better than any progress bar.",
    "Artificial intelligence: the largest models train across wired backbones precisely because of the capacity line — no laboratory trusts a radio road with a training run. And the voice assistant you may have spoken to today is the module's whole machine in one breath: a microphone at the gate, workers on the desk, a keeper of models, and a speaker at the delivery — joined, all of it, by ports, corridors, and roads.",
    "Your next step in this course: the machine is named; now you learn to live in it. The next module — the practical crafts — organises the keeper (files and folders), manages the manager's guests (installing and removing apps), makes the translators fluent (everyday software), and turns this module's safety knowledge into reflexes. Everything there stands on everything here: the hardware module is the ground floor, and it is poured.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "USB — the universal door: power and information together; keyboards, mice, printers, sticks, drives, chargers. Power — the electricity door: the wall cable in, feeding the machine. Screen port — the pictures-out door: the built frame carried to a monitor or television. Audio jack — the sound door: headphones and speakers (and microphones). Network — the internet door: the clipped-rectangle doorway for the wired road.",
        "Any phrasing that names the five families and gives each its traffic earns full credit. If you named the shapes as well (flat rectangle, round barrel or charging shape, wide keyed, small round, clipped rectangle), you have the recognition habit, not just the list.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The two questions: joins what, and carries what.",
        "The plugs answer both: the plug shapes at the ends name the doors, and the doors name the traffic — a wall plug to a barrel is power (wall to machine); a wide keyed shape at one end is pictures (machine to screen); a small round headphone shape is sound; a USB family plug is the universal carrier; a clipped shape is the network. Read both ends of any cable and its job is spoken.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The feeder — the power supply: converts the wall's electricity into the measured doses the parts drink; its failure is the completely-dead machine, and it is never opened.",
        "The calm — the cooling: the fans and the airflow paths that carry every part's heat away, keeping the worker's sprint permitted and the whole arrangement within its heat budget. The shelter — the case: the frame and panels that house the parts and shape the wind tunnel — the engineered paths the air follows, which is why vents are kept clear.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "What the machine cannot do: take the wired road to the internet. It can reach the same places by radio, but without the network door it cannot have the corridor's capacity — the speed that never wavers — nor the independence from interference and congestion that the wire enjoys at a fixed desk.",
        "For whom it matters: the fixed office desk — the sibling buyer from the worked example — for whom the network door was the desk's reliability choice; a machine without it serves the desk over a road that congestion and walls can degrade. For the student, the missing door is no loss at all: the student's life is the wireless road, and the port would sit permanently empty (as the wall walk probably found).",
        "The deeper point for full credit: a ports line is a doors inventory, and its evaluation is a life question — the missing door matters exactly where the life would have used it.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The mechanism: the case is a wind tunnel — the fans move air along planned paths, in at the vents, across the hot parts, out again — and the whole arrangement exists because every working part spends a heat budget (the worker most of all: its sprint is permitted only while it stays cool).",
        "The blanket's crime: it blocks the vents. The laptop's planned paths close, the air stills, and the heat that the fans were carrying away now accumulates inside. The machine's own protection then does exactly the right thing: it slows the worker — the sprint withdrawn, the rhythm reduced — or drives the fans to their roar, trying to hold the budget with less airflow. The slowdown and the roar are not faults; they are the quiet services fighting for the machine's life.",
        "The remedy, in one line: hard, flat surfaces — a tray on the bed, a desk, a riser — so the vents breathe, the tunnel works, and the budget holds. The blanket mistake is the cheapest of all hardware errors to cure: it costs only attention.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The limit: the wireless road, degraded — the second trade line, walls and distance. The earbuds' radio conversation with the phone weakens as the distance grows and as the house's walls interpose; the stutter is the road's quality dropping below what continuous sound needs.",
        "The explanation with the three lines: batteries are fine (they work near the kitchen), capacity is not the issue (the earbuds alone need little road) — it is the physical degradation of the radio path that bites, the road's honest limit made audible.",
        "The remedies in cost order: first the free positional fix — keep the phone on your person or in the same room (distance and walls are the enemies; halving them cures most stutter), or move the household's router toward the middle of the home where its radio serves all rooms more evenly. Then, if the far bedroom is a daily listening post, the cheap structural fix: a second router-position, or the wired alternative where the situation allows — a corridor, where the road cannot follow.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The build order, roads first: (1) The router — power cable, the internet's incoming wire into its designated door; test: its lights settle into their normal pattern (the house's roads exist). (2) The machine and screen — power to each; the screen cable from the machine's screen port to the screen's input; test: the machine's lights and fan, then the picture on the glass (the dark-screen check from this module: power and picture are separate guests). (3) The keyboard to a USB door, and the wireless mouse's receiver to another; test: typing arrives, the pointer moves (the gate works). (4) The printer — power, then its USB corridor; test: one page (the delivery works, and the nozzles get their exercise).",
        "The two failure observations: (a) at step 2, lights and fan alive but no picture — the corridor or the screen door is the suspect, not the machine (swap or reseat the screen cable before fearing worse); (b) at any step, a device completely silent that the wall socket provably feeds — the feeder diagnosis of the quiet services: wall, cable, then the part, in order, and the phone call's question becomes the shop's question at exactly that point.",
        "For full credit the answer names every door and corridor used (power doors x4, screen port and cable, USB doors x2 and the receiver's, the printer's USB corridor, the router's incoming wire) and tests at each step rather than building blind — because the desk that tests as it builds never spends an hour hunting a fault through five working parts.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The diagnosis, by name and order: the completely-dead symptom — no lights, no fan, nothing — points to the feeder's road before any other part, because the feeder is upstream of everything: if it serves nothing, nothing shows. So: (1) the wall socket — test it with something known-good (a lamp): if the socket is dead, the machine was never guilty. (2) The wall cable — press both ends firmly, try another socket, and if another cable of the same job exists, try it: cables fail before boxes do. (3) Only if the socket feeds and the cable carries does the suspicion arrive at the power supply itself — the feeder, dead.",
        "Where the call becomes the shop's: at finding (3) — a feeder suspect — the conversation hands over, for two reasons the module taught: the power supply is never opened (it holds charge after unplugging), and its replacement is shop work (a part chosen by the machine's model and its power headroom). Equally, any deviation from the completely-dead script — a fan twitch, one light, a click — changes the story (a machine half-alive is a different diagnosis) and belongs to the shop's bench rather than this phone call.",
        "The deeper credit: the order exists because it costs nothing and rules out everything cheap first — wall, then cable, then box — the module's cost-order discipline, performed under panic on behalf of a frightened relative. That is what a foundation module is for.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model narration, wall to light: Behind this keystroke, the quiet services have been running since the machine woke: the power supply (this module's feeder) converting the wall's electricity, the motherboard carrying it to every part, the fans moving the case's air so every worker stays within its heat budget. My finger presses the A key, and the switch beneath it closes (Chapter 5, the gate): the keyboard reports the key's code along its USB corridor, through the universal door (this chapter), and the operating system — the manager on the desk (Chapter 3) — hands the worker (Chapter 2) its instruction: the letter A, at the cursor. The worker runs its laps, the document's list on the desk gains the letter, and the new page is computed — every affected pixel of the screen's grid assigned its colour number, the whole frame rebuilt (Chapter 5) and sent out through the graphics path to the glass, where the light layer sets its dots: the letter appears. Beneath the visible moment, the loop runs on — the grid retold its colours many times a second, the air held moving by the fans, and the document already guarded: saved to the drive (Chapter 4, the keeper) by the habit this course gave me, with the 3-2-1 arrangement standing behind it. Six chapters of named parts, one keystroke, less time than one beat of my heart.",
        "Marking honestly: eight sentences minimum; every part named with its chapter (feeder, wall, door, gate, manager, worker, desk, grid, keeper, the rule); and the two flows visible — electricity feeding everything before the act, and information crossing from finger to light through every stage. If your telling runs without the book and a listener could redraw Figure 2.12 from it, the module's certificate is yours — and the next module's ground floor is confirmed poured.",
      ],
    },
  ],
};
