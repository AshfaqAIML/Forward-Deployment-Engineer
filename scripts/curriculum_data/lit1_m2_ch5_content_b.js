// Course 1 (lit1) — Module 2 Chapter 5 content, part B: Lesson 2 (the
// delivery: screen, speakers, printer) + terminology. Lesson 3 + worked
// examples in file C.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The delivery: output devices, with the screen as centrepiece",
      paras: [
        "The gate's staff are translators; so are the delivery's. This lesson walks the output side, giving the screen the close reading it deserves — it is the device you stare through for hours a day — and then honest paragraphs for the speakers, the headphones, and the printer.",
      ],
      concepts: [
        {
          term: "The screen — a grid of told dots",
          what: "A screen is a grid of pixels: tiny dots, each told its colour many times a second by the machine. What you see as a picture is a built thing — assembled from instructions, not received like a photograph through a window.",
          why: "This one idea reorganises everything about screens. Resolution figures, refresh rates, dead pixels, and why a graphics card exists all become readable once the grid is seen: the screen is the delivery end of a construction project.",
          how: "Walk the construction. The machine holds a description of the picture; the processor (or the graphics specialist from Chapter 1) decides each dot's colour; the grid is sent, dot by dot, row by row; the screen's own electronics set every pixel to its told colour — and the whole grid is rebuilt many times a second. A common grid is 1920 by 1080 — Full HD: multiply and the count is 2,073,600 dots, over two million, each with its own colour number, rebuilt sixty times a second. (The math check verified both products.) That is why screens want graphics hardware: the work is enormous, repetitive, and constant — Chapter 2's tirelessness, painted in light.",
          where: "Every device's face; the laptop lid; the television — a screen with a radio attached; the projector, a screen throwing its grid onto a wall.",
          connects: "The pixel is Module 1 Chapter 3's word, and the grid is the camera's output read backwards: the camera turns light into a grid of numbers; the screen turns a grid of numbers back into light. The two devices are each other's mirror, and the pair closes the loop the module drew in Chapter 1.",
        },
        {
          term: "Resolution and colour — reading the screen's numbers",
          what: "Resolution states the grid's dimensions — 1920 x 1080 means 1,920 columns and 1,080 rows. Colour depth states how many shades each dot can take — the common standard allows over sixteen million.",
          why: "These numbers fill every screen advert, and they are honest but incomplete: resolution alone does not say how sharp a screen looks, because the dot size depends on the screen's physical size. The missing idea is pixel density — dots per physical distance — and once you hold it, screen comparisons become simple.",
          how: "Two screens can share 1920 x 1080 while one is a 14-inch laptop panel and the other a 60-inch television: the same count over different areas means different dot sizes — small and dense on the laptop, large and sparser on the television. Detail comes from dot size at viewing distance, not from the count alone. And the colour number: the common standard gives each dot its shade from a palette of over sixteen million (the math check's 24-bit figure — two to the power twenty-four), which is far more than the eye distinguishes; it is a generosity of engineering, not a shopping number. The honest buying translation: for a phone or laptop you hold close, higher density reads as crispness; for a television across the room, the distance forgives larger dots.",
          where: "Every screen specification; the letters HD, Full HD, 4K and friends in every advert (each a resolution name — a grid size); the settings pages where your own device states its grid.",
          connects: "The multiplication habit is Module 1's arithmetic discipline applied to hardware: the grid count is computed, not remembered, and the density idea extends it honestly. The refresh rate — the grid's rebuild rhythm — arrives in the worked examples with its own translation.",
        },
        {
          term: "Speakers and headphones — numbers to air",
          what: "Speakers and headphones are the microphone's mirror: they turn the machine's list of numbers back into air pressure — the sound wave rebuilt, thousands of adjustments per second.",
          why: "Sound output is the delivery half of every call, every song, every notification — and the privacy dimension (public speakers versus private headphones) is a daily choice worth naming consciously.",
          how: "The membrane moves as the numbers instruct — out for a positive number, in for a negative one — thousands of times per second, and the air carries the wave to your ear. It is the microphone's process reversed exactly: pressure to numbers at the gate, numbers to pressure at the delivery. The headphone is the same translator with one honest addition: a small, private room of air. The daily choices follow from the translation: volume is how far the membrane pushes (and the ear's patience is the limit — a habit, not a specification), and quality is how faithfully the numbers become pressure (felt as clarity, and honestly judged only by listening, never by advert words).",
          where: "Every call, song, film, and ping; the earbuds of every commuter; the smart speaker on the kitchen shelf.",
          connects: "The gate-delivery symmetry completes with sound: microphone and speaker are one translation, run in the two directions. And the privacy note from Lesson 1 returns inverted — the camera and microphone guard what comes in; the speaker chooses what the room hears out.",
        },
        {
          term: "The printer — numbers to ink (and the honest truce)",
          what: "The printer is the screen's cousin with a slower grid: it places dots of ink on paper, and the page's picture is built — one pass, then held, rather than rebuilt sixty times a second.",
          why: "The printer is the most complained-about device in households, and the complaints are mostly this chapter's ideas wearing paper: a printer is a mechanical, precise grid-builder, and precision mechanics plus cheap consumables make its economics what they are.",
          how: "The translation runs like the screen's: numbers describe the page, the printer places dots (ink sprayed in tiny droplets, or powder fused by heat, per the design), and the grid becomes ink on paper. The honest economics: the precision lives in the ink or toner, and the pricing follows — cheap printers, dear cartridges is a business model, not an accident, and the buyer's defence is the partnership question: how many pages a month do you truly print? (A household that prints rarely is often best served by the cheapest possible machine plus an occasional print shop visit; a busy home office prices the cost per page before buying.) The maintenance habit belongs to the mechanism: printers want regular use — idle weeks let ink dry in the nozzles, which is the mystery behind most it prints badly stories.",
          where: "The family desk's least-loved corner; the office that still signs things; the school term's homework pipeline.",
          connects: "The printer is Chapter 1's most classic peripheral — unplugged-and-still-runs is exactly its test — and Chapter 6's ports and cables story has a printer-shaped chapter of history: the universal port (USB) exists partly because printers once each needed their own peculiar doorway.",
        },
      ],
      figure: {
        file: "lit1_m2_ch5_fig2_grid.png",
        caption: "Figure 2.10 — The screen's grid: pixels told their colours, and the touchscreen's two stacked layers.",
        reading: [
          "Reading the picture: the left box shows a magnified patch of the grid — individual pixels, some lit in teal, some pale, some dark, each one dot holding one colour. The whole screen is this patch, millions of times over: each dot is told its colour many times a second, and what you see as a picture is the crowd of them together.",
          "The right boxes carry the numbers and the merger: the resolution box computes the common grid — 1920 x 1080 = 2,073,600 pixels, over two million dots; and the touchscreen box names the stack — an output surface (the grid you see) over an input surface (the layer that senses your touch), two devices in one glass, Lesson 3's subject arriving early.",
          "Use the picture at your next screen purchase: the grid is the truth behind resolution figures (multiply to count), density is the truth behind crispness (count over glass size), and the rebuild rhythm is the truth behind refresh figures. Then do Activity 2's magnified look — the grid, seen with your own eyes, turns every number honest.",
        ],
      },
      exercise: {
        title: "Exercise — Compute the grid",
        task: "On paper: (1) A screen of 1920 x 1080 — how many pixels? (2) A second screen of 3840 x 2160 (the 4K grid) — how many, and how many times more than (1)? (3) A third screen, also 1920 x 1080, but 60 inches wide instead of 14 — same count or different, and what does that say about dot size? (4) At 60 rebuilds per second, how many pixel-updates does the 1920 x 1080 screen perform each second? Show every product.",
        hint: "Grids multiply: columns times rows. For (2), the ratio comes from dividing the two counts (or noticing each side doubled). For (4), count times rebuild rate.",
        solution: [
          "1 — 1920 x 1080 = 2,073,600 pixels: over two million dots.",
          "2 — 3840 x 2160 = 8,294,400 pixels — four times the first grid (each side doubled, and 2 x 2 = 4; check by division: 8,294,400 divided by 2,073,600 = 4).",
          "3 — The same count: 1920 x 1080 on both — but spread over sixty inches instead of fourteen, so each dot is roughly four times wider. Same grid, larger dots: this is the resolution-versus-density lesson in one arithmetic fact.",
          "4 — 2,073,600 pixels x 60 rebuilds = 124,416,000 pixel-updates per second: over one hundred and twenty-four million colour decisions, every second, just for the picture you are looking at. (This product is in the math check — computed, not remembered.)",
        ],
      },
    },
  ],

  terminology: [
    ["input device", "a part that carries information from the world into the machine — a translator from a human action to the machine's numbers"],
    ["output device", "a part that carries information from the machine back to the world — a translator from numbers back to light, sound, or ink"],
    ["keyboard", "the input device that translates key presses into character codes"],
    ["mouse / trackpad", "the pointing devices: translators of hand movement into position numbers and clicks"],
    ["microphone", "the input device that translates air pressure into sampled numbers — thousands per second"],
    ["camera", "the input device that translates light into a grid of numbers, one per sensor dot"],
    ["scanner", "the input device that translates a page's reflected light into a grid of pixels"],
    ["pixel", "one dot of the screen's grid — the smallest piece of a built picture"],
    ["resolution", "the grid's dimensions, stated as columns x rows — 1920 x 1080 means over two million dots"],
    ["pixel density", "how tightly the grid's dots are packed on the physical screen — the honest cause of visible crispness"],
    ["refresh rate", "how many times per second the whole grid is rebuilt — commonly sixty or more"],
    ["speaker / headphones", "the output devices that translate numbers back into air pressure — the microphone's mirror"],
    ["printer", "the output device that builds the page as a grid of ink dots — the screen's slower, permanent cousin"],
    ["dead pixel", "a single dot of the grid stuck in one colour — a hardware flaw, small, and worth knowing by name"],
  ],
};
