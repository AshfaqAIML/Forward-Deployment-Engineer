// Course 1 (lit1) — Module 2 Chapter 5 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer. Several questions ask you to compute — show the products, as always. Answers are in the Answer Key at the very end of this chapter, kept separate so you cannot arrive there by accident.",
    beginner: [
      { q: "B1. State the one rule that sorts every device, and use it on: a printer, a microphone, and a vibration motor.", hint: "Which way does the information cross — in at the gate, or out at the door? Say it three times, once per device." },
      { q: "B2. What is a pixel, and what does 1920 x 1080 mean? Compute the count.", hint: "One dot of the grid; the figures are columns and rows; multiply." },
      { q: "B3. Name the two layers of a touchscreen and the job of each — then say why a glove often fails to work on one.", hint: "One layer shows, one layer senses. The common sensing method involves the finger's electricity and the glass's faint field." },
    ],
    intermediate: [
      { q: "I1. Two screens: a 14-inch laptop and a 60-inch television, both 1920 x 1080. Which has smaller dots, roughly by how much (use the widths), and what does that mean for viewing distance?", hint: "Same count, different glass: the dot size scales with the screen's physical size. The bigger the dots, the farther back the eye forgives them." },
      { q: "I2. Translate honestly: a screen advert reads 144 Hz. What is rebuilt 144 times per second, why does a fast game benefit, and why would a novelist not notice?", hint: "The whole grid, every rebuild. What kind of picture content shows rebuild rhythm — steady text, or fast motion?" },
      { q: "I3. During a video call the other person sounds muffled on your side only. Using the chapter's stages, list three suspects on your side, in the order you would test them, and say why that order.", hint: "Your delivery is involved (their voice, your speakers) — but first ask what the road delivered, then what your machine's settings did with it, then the hardware itself. Cost order: free tests first." },
    ],
    challenging: [
      { q: "C1. Design the input-and-output side of two stations: (a) a village classroom with one desktop, forty learners, and a projector; (b) a home office for a podcaster. Name the devices and defend each with hands, work, place.", hint: "The classroom's place is shared and its work is demonstration — what output device serves forty eyes at once, and what input device survives forty hands? The podcaster's work centres on one translator above all: which gate device, and what care does it need?" },
      { q: "C2. A friend says: more megapixels means a better camera, so I will buy the phone with the biggest number. Write the honest four-sentence reply — what the megapixel count actually measures, what it cannot promise, what else decides photo quality, and how a buyer should really judge.", hint: "Megapixels are the grid count — detail capacity, in good light. What decides the pictures you actually get: the lens, the light gathering, and the software's processing. And how do you judge a translator whose quality numbers mean least?" },
      { q: "C3. Write the two-device biography of one touchscreen interaction: you tap an app icon and it opens. Walk the full journey in order — every layer, every translation, every device named — from finger to opening screen, in six to eight sentences.", hint: "Two layers do two jobs: the sensing layer reports coordinates (input), the software responds, the processor builds the new frame, and the light layer shows it (output). Then the loop the eye never notices: the grid rebuilt, many times a second, for every moment the screen is on." },
    ],
  },

  revision: [
    "One rule sorts every device: which way does the information cross? In at the gate (input) or out at the door (output). Name plus direction plus translation is a complete description of any device you will ever meet.",
    "The gate's six daily translators: keyboard (presses to codes), mouse and trackpad (movement to position numbers), touchscreen (taps to coordinates), microphone (pressure to sampled numbers), camera (light to a grid of numbers), scanner (paper to pixels).",
    "Nothing is understood at the gate — translation only. Understanding, if any, is software's business on the other side; the habit of asking what program receives the numbers separates device faults from program limits.",
    "The screen is a grid of pixels, each told its colour many times a second: 1920 x 1080 = 2,073,600 dots, rebuilt 60 times a second = over 124 million pixel-updates per second. The picture is built, not sent.",
    "Resolution is the grid's dimensions; density (count over physical size) is the honest cause of crispness; refresh rate is the rebuild rhythm that smooths motion. Three numbers, three jobs — never one score.",
    "Speakers and headphones are the microphone's mirror: numbers back to air pressure. Printers build the page as a grid of ink dots — precision mechanics whose economics live in the consumables, and whose health wants a weekly page.",
    "The touchscreen is two devices in one glass: an output surface (the pixel grid) stacked with an input surface (a sensing layer reporting touch coordinates). The layers fail independently — the picture can show while a patch stops feeling.",
    "Choosing devices: hands (keys or glass), work (typing, pointing, speaking, viewing), place (desk, bag, pocket) — fit before figures, and camera and speaker quality are judged by real output, never by advert numbers.",
    "Care is mechanism maintenance: wipe the sensing glass, shake the keyboard, give the mouse a mat, print a page weekly, keep liquids away. Minutes buy years.",
    "Before moving on: test yourself without notes — recite the six input translators, compute one grid count, explain the two layers of a touchscreen, and run the call-quality queue from memory. Chapter 6 closes the module with the parts that join everything: ports, cables, and the corridors between.",
  ],

  engineering: [
    "Programming: every program you write ends at these devices — its output becomes pixel-updates, its sound becomes air pressure, its input arrives as key codes and touch coordinates. Programmers who understand the translation boundaries write better software: they respect the device's rhythm (the rebuild, the sample rate) instead of fighting it.",
    "FDE work (Forward Deployed Engineering): site surveys inventory exactly these devices — the gate and delivery equipment of a customer's operation, from scanners on a factory line to screens in a shop. Our engineers check the translation chain end to end (sensor to software to screen), because a deployment fails at its weakest translator, and the weakest is rarely where the complaint pointed.",
    "Data work: every dataset begins life at a gate — a camera, a scanner, a microphone, a sensor grid — and the analyst who knows what was translated, and how faithfully, trusts the data appropriately. Grid arithmetic (the resolution habit) sizes images and video daily in data work.",
    "Artificial intelligence: the camera and microphone are AI's front doors — the world translated into numbers, then processed by models. Voice assistants and image recognisers are this chapter's gate devices married to Chapter 2's workers; neither half understands, and the pair still serves — the partnership, seen from the doors.",
    "Your next step in this module: Chapter 6 — the final chapter — joins everything. The ports on the wall, the cables between the parts, the wireless links, and the few remaining parts (power supplies, cases, cooling) complete the hardware map, and the module closes by putting the whole machine in your hands.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The rule: which way does the information cross — in at the gate (input), or out at the door (output)?",
        "A printer: out — the machine's numbers become ink dots on paper. A microphone: in — air pressure becomes sampled numbers. A vibration motor: out — one number (on) becomes movement you feel. Direction named, device filed.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "A pixel is one dot of the screen's grid — the smallest piece of a built picture.",
        "1920 x 1080 means 1,920 columns and 1,080 rows of dots; 1920 x 1080 = 2,073,600 pixels — over two million, each told its colour many times a second.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The two layers: an output surface — the pixel grid that shows — and an input surface — the sensing layer that reports where the glass is touched, as coordinates. Two devices, one pane, stacked.",
        "A glove often fails because the common sensing method is capacitive: the glass carries a faint electric field that a finger's touch distorts, and ordinary glove material insulates the finger's electricity from the field — so the layer sees nothing. Touch-friendly gloves carry conductive thread at the fingertips to let the finger's field through.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The laptop has smaller dots, by roughly four to five times: the same 2,073,600 dots spread over 14 inches instead of 60 means each dot scales with the glass — a dot about a quarter the width on the laptop (the ratio of the widths, 60 to 14, is a little over four).",
        "What it means for viewing distance: bigger dots are forgiven by distance — the television's grid is invisible from the sofa, while the laptop's grid must survive reading distance. That is the whole resolution-versus-density lesson: the count says the grid's detail capacity; the glass size sets the dot size; the viewing distance decides what the eye forgives.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "144 Hz means the whole grid — every pixel of the picture — is rebuilt one hundred and forty-four times per second, against the common sixty.",
        "A fast game benefits because motion is where rebuild rhythm shows: at higher rebuild rates, a moving object is redrawn at more positions per second, and the eye reads continuity — flow — where lower rates can read as stepping or blur.",
        "The novelist would not notice because steady text changes almost nothing between rebuilds: the page she is writing is the same picture sixty or one hundred forty-four times a second, and the eye cannot honour a rhythm with nothing moving in it. Her honest purchase is the same grid at 60 Hz — the saving belongs to her budget.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Suspect one, tested first (free, and most likely): the road and the moment — is the call degraded at this hour generally, on other devices too? Muffle from congestion is common at household peak times; retest off-peak or with others' streaming paused before blaming anything you own.",
        "Suspect two (free): your machine's delivery settings and geometry — the speaker volume and placement, and any case or cover partially blocking the speaker grille; a phone face-down on a table muffles its own delivery by geometry alone.",
        "Suspect three (free, then cheap): the speaker hardware itself — test it with another sound source (a song, a video) at good quality: if music plays clean, the speaker is cleared and the fault sits upstream (the call's road or the other end). Only if music also muffles does the speaker stand convicted — and the order was chosen so that the wallet opens last.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "(a) The classroom: the projector is the station's heart — one output device serving forty pairs of eyes at once (place: shared sight lines beat huddling round a small screen); the desktop's keyboard and mouse remain the teacher's input (hands: one competent operator, real keys); a screen beside the desktop mirrors the projector for the teacher's working view; and a durable, lockable cabinet or trolley is the honest fourth item (place: forty learners, one machine — protection is a device decision too). If budget allows one more input device, a second mouse or a pointer lets learners take turns at the desk.",
        "(b) The podcaster: the microphone is the station — the single translator on which the whole work stands, so the budget concentrates there (work: voice quality is the product), with a pop filter and a shock mount as its care kit; headphones, not speakers, are the delivery (place: a home room — speakers feed the microphone echoes, the feedback loop every podcaster meets once); a large or second screen for editing (work: waveform editing wants space); and any keyboard the hands already love (hands: hours of editing). The microphone's care habit leads: the dust cover and the gentle gain — the gate's health is the livelihood.",
        "The defences should name hands, work, or place per device — and note what both stations share: every choice is fit-first, figures-second, and the two most expensive items (projector, microphone) were chosen by the work, not by the numbers on their boxes.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The honest reply, sentence by sentence. The megapixel count measures the grid — how many dots the camera's sensor carries — which sets the detail capacity of a photograph, especially for cropping and large prints, in good light.",
        "It cannot promise better pictures: a larger count crowded onto a small sensor can mean each dot receives less light, and low-light and indoor photos can come out worse than a smaller-count sensor that gathers light better.",
        "What else decides quality: the lens (the light's first door), the sensor's size and light gathering, and the software's processing — the program that turns the raw grid into the picture you see, which varies enormously between makers and years.",
        "How to judge: use the translator's own rule — quality is judged by real output, never by figures: take the same photograph on both phones in the shop or in reviews you trust (a dim corner and a bright window), and let your own eyes read the two grids. The megapixel count tells you the capacity; the photograph tells you the camera.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model biography in order: My finger lands on the glass, and the sensing layer — the input surface — notices the touch as a distortion in its faint electric field, reporting the where of it as coordinates into the machine: input crossed at the gate. The operating system, the manager, receives the report and matches the coordinates against its map of the screen, finding the app's icon there; it decides what happens next: the tap becomes a command — launch this program. The processor begins the launch, and among its first instructions are ones that build the app's opening screen: every pixel of the grid is assigned its colour number, the frame assembled dot by dot. The finished frame is sent to the screen's electronics, which set every pixel of the light layer — the output surface — to its told colour: the app's first picture appears under my finger. And the picture holds because the grid keeps being rebuilt — every pixel retold its colour, many times a second, for as long as the screen is on; the stillness I see is a rhythm too fast to perceive. Two devices, one pane, four stages, and a loop running beneath every glance: that is what happened when I tapped.",
        "Marking honestly: the biography must name both layers and their two jobs, the manager's decision, the frame-building, and the rebuild loop — six sentences minimum, every device named. If your version says the screen understood the tap, re-read the gate's rule and rewrite that sentence: the layers translate; the software decides; the picture is built.",
      ],
    },
  ],
};
