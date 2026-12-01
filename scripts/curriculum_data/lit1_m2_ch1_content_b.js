// Course 1 (lit1) — Module 2 Chapter 1 content, part B: Lessons 2-3,
// terminology, worked examples.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Inside and outside: internal parts and peripherals",
      paras: [
        "The stage test sorts parts by job. A second, independent test sorts them by place: inside the sealed case, or outside on the desk. The two tests cross — there are internal and external parts in several stage drawers — and this lesson teaches the second test and why it matters for buying, moving, and mending.",
      ],
      concepts: [
        {
          term: "Internal parts — inside the case",
          what: "Internal parts are the hardware sealed inside the computer's case: the motherboard, the processor, the memory, the drive, the power supply, and the cooling fan.",
          why: "These are the parts beginners cannot name, and therefore cannot reason about. A named part can be discussed with a repair shop, priced in an upgrade, and understood when a specification sheet lists it.",
          how: "Walk the case like a room. The motherboard is the foundation board — a large plate on which everything else mounts and through which everything talks. The processor sits on it, small and vital. The memory sticks stand beside the processor like books on a shelf. The drive sits in its bay, the cabinet. The power supply converts wall electricity into the doses the parts drink. And the fan blows the whole room's heat away — the hum you hear is this part working. Six names, one room, no more mystery.",
          where: "Inside every desktop tower; inside a laptop in the same arrangement, miniaturised and flattened; inside a phone in the same arrangement again, shrunk to a plaque the size of a chocolate bar.",
          connects: "The next three chapters take the three most important internals in turn: the processor (Chapter 2), memory (Chapter 3), and the drive (Chapter 4). This lesson is the hallway that leads to those rooms.",
        },
        {
          term: "Peripherals — the parts you plug in",
          what: "Peripherals are the hardware outside the case, joined by cable or wireless: the screen, the keyboard, the mouse, the printer, the speakers, the USB stick.",
          why: "The word peripheral sounds technical and is actually one of the most useful in daily computing. It names the parts you can add, remove, replace, and carry without opening anything — the flexible edge of the machine.",
          how: "The peripheral test is simple: unplug it and the computer still runs. Unplug the screen and the machine keeps computing blindly; unplug the keyboard and it waits. But unplug an internal part — or rather, you cannot, without opening the case and usually a screwdriver. That asymmetry is the whole test. (The honest edge case: a laptop's screen and keyboard are built in, not plugged — but they are peripheral by nature: parts that serve the person at the edge, which is the older meaning of the word.)",
          where: "Everything on the desk around the case; everything you can borrow from a colleague when yours fails.",
          connects: "Peripherals are mostly input and output hardware — Chapter 5's territory. The word itself returns in Chapter 6, because every peripheral needs a port to plug into and often a cable to travel along.",
        },
        {
          term: "Why the two tests matter — buying, moving, mending",
          what: "Sorting by stage tells you what a part does; sorting by place tells you what you can do with it — buy it separately, move it to another machine, or replace it yourself.",
          why: "Every practical hardware question is one of these three: what does it do, can I add it, can I swap it? A beginner with both sorting tests answers all three calmly; a beginner without them memorises answers case by case and stays dependent.",
          how: "Run the three questions on examples. Buying: more memory or a bigger drive are internal upgrades — possible in many desktops, harder in laptops, usually impossible in phones; a second screen or better speakers are peripheral additions — possible for everything. Moving: a USB stick moves between machines by design; an internal drive can move but only with opening and cables. Mending: a dead peripheral is replaced at the shop in minutes; a dead internal part means the case opens — easy on a desktop, expert work on a phone. Same part names, different practical answers, depending only on which side of the case wall they sit.",
          where: "Every purchase decision, every house move with machines, every repair conversation for the rest of your life.",
          connects: "This lesson is why Module 1 Chapter 5's shape lessons matter: desktops keep their walls easy to open, phones seal theirs. Shape decides how practical the inside-outside test is — and now you can predict that from the shape alone.",
        },
      ],
      figure: {
        file: "lit1_m2_ch1_fig2_inside.png",
        caption: "Figure 2.2 — Inside and outside: the case's internal parts and the peripherals around it.",
        reading: [
          "Reading the picture: the left box (dark border) is the case — inside. Six parts listed: the motherboard (the foundation board), the processor (the worker), the memory (the desk), the drive (the cabinet), the power supply (the battery of the wall), and the cooling fan (keeps it all calm). The right box (teal border) is the peripherals — outside: screen, keyboard, mouse, printer, speakers, USB stick.",
          "Read the line at the bottom as the test: a peripheral can be unplugged and the computer still runs; an internal part cannot. Point at any item in your own home setup and say which box it lives in.",
          "Then do the crossing: pick one item from each box and name its stage drawer from Figure 2.1 — the fan (processing support), the USB stick (storage, outside), the screen (output, outside), the drive (storage, inside). Two tests, two answers per part, complete description. That double naming is this chapter's core skill.",
        ],
      },
      exercise: {
        title: "Exercise — The double-sort of your own desk",
        task: "Draw a table with four columns: Part, Stage drawer, Inside or outside, Why. Fill it for eight parts of the machine nearest to you (your own computer or phone, real names, no invented parts). Include at least one internal part and at least three peripherals. Then answer: which of your eight could you replace tomorrow without a screwdriver?",
        hint: "Name each part first (the honest names from this chapter), then sort by job (Figure 2.1), then by place (Figure 2.2). The last column is one honest sentence per row.",
        solution: [
          "There is no single right table — yours is yours. A sample row set for a laptop with a mouse and printer: screen (output, outside-by-nature) — shows results; keyboard (input, outside-by-nature) — carries words in; mouse (input, peripheral) — carries clicks; processor (processing, internal) — runs the instructions; RAM (processing, internal) — the desk; SSD (storage, internal) — the cabinet; printer (output, peripheral) — puts results on paper; USB stick (storage, peripheral) — a portable drawer.",
          "The replace-without-screwdriver answer: every peripheral row — mouse, printer, USB stick, and on a desktop also the screen, keyboard, and speakers. On a laptop, the built-in screen and keyboard do not count, because although peripheral by nature they are physically built in.",
          "Check yourself: eight real rows, every row carrying both sorts (stage AND place), and a last column that names the job in your own words. If any row has a stage but no place, or a place but no stage, the description is half done — finish it.",
        ],
      },
    },
    {
      no: 3,
      title: "Lesson 3 — The connectors' corridor: a first look at ports and cables",
      paras: [
        "One group of hardware serves no single stage and sits on no single side: the parts that join everything — the ports, the cables, and the wireless links. This lesson gives them their first honest look (Chapter 6 gives them a whole chapter), because no hardware map is complete without the roads.",
      ],
      concepts: [
        {
          term: "Ports — the machine's doorways",
          what: "A port is a socket on the machine's wall: the shaped holes into which cables and devices plug — the USB ports, the power port, the screen port, the audio jack.",
          why: "Every peripheral relationship begins at a port. Recognising the common ones ends the two classic beginner fears: plugging the wrong thing in (ports are shaped to prevent it) and being unable to describe a need (my USB port does not work is a complete, useful sentence).",
          how: "Ports are shaped and keyed so that, for the common kinds, only the right plug fits — a quiet piece of design kindness that has saved billions of wrong insertions. The one every beginner must know is USB: the small flat rectangle that takes keyboards, mice, printers, and sticks. Chapter 6 tells its story properly, along with the power, screen, network, and audio ports. For this chapter, the knowing that doorways have names is enough.",
          where: "The edges of every laptop and desktop; the bottom and sides of phones (fewer, smaller); the front of every desktop machine's screen.",
          connects: "Ports are the reason peripherals can be peripherals: the flexible edge of the machine exists because the wall has doors. Chapter 6 is their chapter.",
        },
        {
          term: "Cables — the corridors information walks",
          what: "A cable is a protected bundle of wires (or optical fibres) carrying power or information between parts: the power cable, the screen cable, the network cable, the USB cable.",
          why: "Wireless feels dominant, but the world's heaviest work still travels by wire — screens, desks, data centres — because wires are the fastest and most reliable roads. Naming cables by their job, not their colour, is a small skill that removes much desk-side confusion.",
          how: "Read a cable by asking what it joins and what it carries: this one carries wall power to the machine; this one carries pictures to the screen; this one carries the network to the machine. The plug shapes differ per job (Chapter 6's subject), but the question — joins what, carries what — works for every cable you will ever hold.",
          where: "Every desk's snaked territory; every data centre's shelves; the walls of every office building.",
          connects: "Cables connect to Module 1's fourth reason (connection): the network cable is the physical road under the internet's journeys. Chapter 6 walks the full corridor.",
        },
        {
          term: "Wireless links — the invisible cables",
          what: "A wireless link is a radio connection between parts that have no cable: wireless keyboards and mice, wireless screens, the wireless network that carries the internet through your home.",
          why: "Beginners treat wireless as a different kind of thing from cables. It is not a different kind; it is the same job — carrying information between parts — done by radio instead of wire. One idea, two roads.",
          how: "Ask the same cable question — joins what, carries what — and the mystery dissolves: the wireless keyboard joins hands to machine and carries key presses; the wireless network joins machine to internet and carries everything. The honest trade-off is the same for all wireless: freedom of movement against batteries to feed and a link that can weaken with distance or walls — Module 1 Chapter 4's road limits, wearing radio clothes.",
          where: "Every phone's every moment; every living room with a wireless router; every pair of wireless earbuds.",
          connects: "Wireless links are why phones can be all-screen and cable-free. They also preview Chapter 6's closing idea: the ports of the future are partly radio — but the cable's speed keeps the wire alive wherever heavy work runs.",
        },
      ],
      exercise: {
        title: "Exercise — The corridor inventory",
        task: "Look at the machine nearest you and its surroundings. List every port you can find (name the ones you recognise; describe the ones you do not, by shape and size). Then list every cable in reach, naming what each joins and carries. Then note every wireless link in the room. Ten minutes, honest eyes, no guessing presented as knowing.",
        hint: "For unfamiliar ports, shape and size descriptions are honest and useful — small flat rectangle, round with a pin inside, the phone's charging shape. Naming what you know and describing what you do not is exactly the professional habit.",
        solution: [
          "A sample inventory from a typical desk: ports — three USB (small flat rectangles), one power (round barrel or the laptop's magnetic/USB-C shape), one screen port, one audio jack (small round, headphone symbol), one network port (the click-in rectangle). Cables — power to the wall; screen to the machine, carries pictures; network to the router, carries the internet; one USB cable charging a phone. Wireless — the mouse, the earbuds, the home network.",
          "Your list may well differ — Apple-shaped ports, older round mouse ports, no network port on a slim laptop. That is fine; the skill is the naming attempt, not matching a sample.",
          "Check yourself: you should have at least four ports found, two cables named with their joins-what-carries-what, and one wireless link spotted. Anything you could not name, you described — and now Chapter 6 has a reason to exist for you: it names them all.",
        ],
      },
    },
  ],

  terminology: [
    ["hardware", "every physical part of a computer system — everything you can point at, tap, or hold"],
    ["internal part", "a hardware part sealed inside the computer's case: motherboard, processor, memory, drive, power supply, fan"],
    ["peripheral", "a hardware part outside the case, joined by cable or wireless: screen, keyboard, mouse, printer, speakers, USB stick"],
    ["motherboard", "the large foundation board inside the case on which the parts mount and through which they all communicate"],
    ["power supply", "the internal part that converts wall electricity into the doses the computer's parts use"],
    ["cooling fan", "the internal part that moves heat away from the working parts — the hum you hear"],
    ["graphics card", "a specialist processor dedicated to building the screen's pictures — common in work and gaming machines"],
    ["hard disk drive (HDD)", "a storage device that keeps information on spinning magnetic disks — mechanical, older, cheaper per gigabyte"],
    ["solid state drive (SSD)", "a storage device that keeps information in chips with no moving parts — faster, quieter, more shock-proof"],
    ["USB stick", "a portable storage device, chip-based, that plugs into a USB port — a cabinet drawer you can carry"],
    ["memory card", "a small portable storage card used in cameras, phones, and other devices"],
    ["port", "a shaped socket on the machine's wall into which cables and devices plug"],
    ["cable", "a protected bundle of wires or fibres carrying power or information between parts"],
    ["wireless link", "a radio connection between parts that have no cable — the same job as a cable, done by radio"],
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Describing a broken machine to a repair shop",
      setup: "A family desktop shows nothing on its screen. The machine's lights are on and the fan hums. You must describe the problem to a repair shop by phone. Use the chapter's sorting system to build the description.",
      steps: [
        "Sort what you know by stage and place. The screen (output, peripheral) shows nothing. The machine's lights and fan (power and cooling, internal) work — so wall power arrives and the case is alive.",
        "Name what the evidence suggests, in the chapter's words: an internal-parts-running, output-failing picture. Either the screen itself, the screen's cable, or the machine's graphics hardware is failing — and the screen and its cable are peripherals: the two things you can check and even replace yourself without a screwdriver.",
        "Check the peripheral half first — the cheapest, easiest suspects: is the screen's power light on? Does its cable sit firmly at both ends? Does another screen, or this screen on another machine, work? (Swapping peripherals to isolate a fault is a repair-shop move you just performed for free.)",
        "Build the phone sentence from the sorted facts: the machine turns on — lights and fan working — but the screen stays dark; I checked the cable at both ends and tried another screen with the same result. That sentence saves the shop an hour of diagnosis and you a fee for that hour.",
        "The general lesson: describe faults with part names sorted by stage and place. The fault is either in the part that carries out, the corridor between, or the part that builds pictures — and your description let the expert start at step three instead of step one.",
      ],
    },
    {
      title: "Worked example 2 — Reading a specification sheet for the first time",
      setup: "A shop page lists a laptop: processor 2.5 GHz, 4 cores; memory 8 GB; SSD 256 GB; screen 14 inches; ports: 3 x USB, 1 x HDMI, audio jack; wireless: yes. Translate the sheet into the chapter's sorting system, line by line.",
      steps: [
        "Processor, 2.5 GHz, 4 cores — internal, processing. The clerk and its rhythm (Chapter 2 gives these numbers their full meaning). Memory 8 GB — internal, processing-side: the desk's size. SSD 256 GB — internal, storage: the cabinet's size, solid state design.",
        "Screen 14 inches — output, built-in (peripheral by nature on a laptop): the diagonal measure of the picture. Ports: 3 x USB, 1 x HDMI (the screen-out port for a second monitor), audio jack — the doorways on the wall. Wireless: yes — the invisible cables, built in.",
        "Notice what the sheet does not say: no mouse, no keyboard, no printer — because on a laptop those are built in or bought separately as peripherals. And no HDD — the SSD line already told you the cabinet's design.",
        "Say the machine in one sorted sentence: an 8-gigabyte desk beside a four-core clerk, a 256-gigabyte solid-state cabinet, a fourteen-inch picture, three USB doorways and friends, and radio instead of wires where possible.",
        "The lesson: a specification sheet is this chapter's sorting system, printed by the shop. Once you can translate it, you can compare machines — which is the practical purpose of every word in this chapter.",
      ],
    },
    {
      title: "Worked example 3 — Upgrading an old family computer",
      setup: "A seven-year-old family desktop has become slow to start and slow to open programs. Someone suggests buying a new machine. Using only this chapter's sorting system and Module 1's limits, decide what question to ask before agreeing.",
      steps: [
        "Recall Module 1 Chapter 4's three limits: a crowded bench (memory), a slow or full cabinet (storage), or a genuinely old clerk (processor). Slow starts and slow program-opens point most strongly at the cabinet and the bench, not the clerk.",
        "Ask the sorting question the chapter trained: which internal parts could be changed in a desktop without replacing the machine? Desktops, Module 1 Chapter 5 taught, keep their walls easy to open — memory and drives are classic desktop upgrades.",
        "The practical follow-up is a specification question: how big is the desk (memory), what design is the cabinet (HDD or SSD), and how full is it? If the machine has a small desk or an old spinning HDD, the two cheapest upgrades — more memory, or a solid state drive — are exactly the two parts this chapter filed as internal-and-swappable in a desktop.",
        "The honest boundary of the analysis: whether those upgrades suit this machine is a question for the shop with the machine's model name (some old machines cannot take the newest parts). But the decision to ask is yours, and it is built entirely from this chapter: name the parts, sort them, and ask which can change.",
        "The general lesson — the partnership again: the shop knows the compatibility details; you now know the map well enough to ask the right question and understand the answer. That division of labour is what every hardware conversation in your life will feel like from now on.",
      ],
    },
  ],
};
