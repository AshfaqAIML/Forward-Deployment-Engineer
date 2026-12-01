// Course 1 (lit1) — Chapter 3 content, part D: the Answer Key.

module.exports = {

  answers: [
    {
      ref: "B1",
      answer: [
        "Fetch, decode, execute.",
        "Fetch — pick up the next instruction from memory. Decode — work out which kind of instruction it is and what it refers to. Execute — carry it out. Then the cycle returns to fetch, billions of times per second, for as long as the machine is on.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "One bit holds one switch's digit — a single 0 or 1 (bit is short for binary digit).",
        "A byte is a group of eight bits. Eight switches make 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns, which is enough to give every letter, digit, and punctuation mark its own pattern with room to spare.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "2.5 GHz means the processor attempts about two and a half billion instruction cycles per second. (Giga = billion; hertz = cycles per second.)",
        "In the chapter's picture: two and a half billion laps of fetch-decode-execute between two of your heartbeats. And the honest footnote: GHz measures the rhythm, not the whole story of speed — memory and storage also decide how fast real work gets done.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Positions from the right are worth 1, 2, and 4. So 110 = (1 x 4) + (1 x 2) + (0 x 1) = 4 + 2 + 0 = 6.",
        "Check by counting up in binary: 100 is four, 101 is five, 110 is six. Two routes agree, so the answer is trusted.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Because memory (the desk) is fast and storage (the cabinet) is slow. The processor fetches instructions at full speed from the desk beside it; executing straight from the cabinet would mean a slow walk for every single instruction — billions of walks per second — crippling the machine.",
        "So the manager copies the program's list from storage to memory at launch. That is also why the app is still installed after you close it (the cabinet copy remains) while closing frees the desk (the memory copy is cleared).",
      ],
    },
    {
      ref: "I3",
      answer: [
        "GB and GHz measure two different things: 128 GB counts storage capacity — how many billions of bytes (eight-switch patterns) the cabinet can hold. GHz counts processor rhythm — how many billions of instruction-cycle laps per second the clerk attempts.",
        "A phone with a huge cabinet but a slow rhythm stores many photos slowly; a fast rhythm with a tiny cabinet races through one small task at a time. Real speed also needs the desk (memory) and the roads between parts — which is why the chapter says GHz is the heartbeat, not the whole health report.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Doubling from eight switches: 8 switches = 256 patterns; 9 = 512; 10 = 1,024; 11 = 2,048; 12 = 4,096 patterns.",
        "Something that needs at least that many patterns: a colour display. Twelve switches (12 bits) distinguish 4,096 shades — and a camera photo often records far more shades per colour than that. Any photo or video colour depth is a live example of doubling switches until the shades run out.",
        "The method matters more than the memory: each new switch doubles the patterns, so N switches hold 2 to the power N — a rule you will meet again whenever computing meets counting.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Four times the laps per second suggests one quarter of the time: 8 seconds divided by 4 = about 2 seconds.",
        "The honest qualifications: it is an estimate, and it holds only if everything else is equal — which it never quite is. The new chip may do more per cycle (making it even faster than the estimate), or the task may be limited by memory, storage, or waiting for the network (making the speedup smaller). Real speed is a partnership of parts, not one number.",
        "The professional habit shown here: make the estimate, label it as one, then name the conditions it depends on. That sentence pattern is used daily in engineering work.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model five-sentence explanation: A photo is made of tiny dots called pixels. Each pixel has a number that says what colour it is. A number can be written as a pattern of switches — 1 means on, 0 means off. So each pixel is really a row of on-off switches, and the whole photo is a very long list of them. When the phone shows the picture, it is reading those switch patterns and lighting dots on the screen.",
        "Why this works: every link in the chain was taught in this chapter — pixel (Lesson 3), numbering colours (Lesson 2), switches (Lesson 2), patterns (the figure). If your explanation used all three required words and your listener nodded, it counts.",
      ],
    },
  ],
};
