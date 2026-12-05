// Course 5 (ps) — Module 1 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Three pictures carry the chapter, and they are the shape, the test and the road. The first draws the cooler morning as a problem's shape — start, obstacle, goal, with the exercise box beside it for contrast. The second is the test as a funnel with Saturday's six questions falling through, and the four troubles on the shelf. The third is the boundary (honest problem against trick), the month's stream tested, and the six-module road with the problem book riding it.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The problem's shape: START (48 bottles, 12 degrees, 8:15) → OBSTACLE (cooler dead, promise already crossed) → GOAL (cold juice by 10:00) — beside the exercise box (5 × 24 = 120) and the sorting test." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The test as a funnel (Saturday's six questions sorted into three exercises and three problems), the four troubles with their cure-chapters, and the problem book's five lines with the cooler's page filled in." },
      { number: "Figure 1.3", ref: "Lesson 3", note: "The boundary (trick vs honest problem), the month's stream with the test run on each arrival, and the course's road — six modules from understanding to modelling, the book carried throughout." },
    ],
    tables: [
      "A reading order for the pictures: start with Figure 1.1 until you can say the shape from memory (goal — obstacle — no ready method); keep Figure 1.2 beside you when you write your first page (the five lines are printed on it); return to Figure 1.3 at the week's end, when the Sunday review makes the road personal.",
      "The three figures also trace the chapter's teaching order — definition (1.1), tool (1.2), boundary and road (1.3) — so a learner revisiting after a gap can rebuild the whole chapter from the pictures alone, then refill the detail from the lessons.",
    ],
  },

  practical: [
    "Sort your inbox with the test: every request that arrives today gets one honest pass — 'do I know the method?' — and the ones that come out PROBLEM get a page, not a worry.",
    "Write the five lines for one real problem tonight: asked, known, unknown, rules, plan — one sentence per line, units on every fact, the plan five minutes small.",
    "Name one obstacle precisely this week, with a number in it: not 'the commute is bad' but 'the 8:12 bus takes 55 minutes; the 8:24 takes 35; the difference is a choice of bus'.",
    "Catch one problem while small: the leaky bottle, the wobbling shelf leg, the app that logs you out daily — five lines on day one costs minutes; week three costs the promise.",
    "Open your Sunday review: five minutes, the week's pages read in order, each trouble labelled by type (missing facts, unclear question, too big, no method) — the label is the map to the cure.",
  ],

  mistakes: [
    {
      mistake: "Calling every hard question a 'problem'",
      why: "Difficulty and problem-ness feel the same from the inside — a long multiplication is hard work even though its method is fully known.",
      fix: "Run the test, not the feeling: 'do I know the method?' Hard-but-known is an exercise; give it care, not panic.",
    },
    {
      mistake: "Hunting the shelf for a method that is not there",
      why: "Every solver's first reflex is recall — check the mental library for something similar — and it keeps running long after the library has said no.",
      fix: "Give the reflex one honest minute, then switch to reading: the page (asked, known, unknown, rules, plan) is where problems actually get started.",
    },
    {
      mistake: "Writing a worry where the question should be",
      why: "Under stress the mind outputs feelings ('this is a disaster') rather than questions, and a page that begins with a worry cannot be answered.",
      fix: "Force line 1 to be a question with a number and a time: 'how do we get 24 bottles cold by 10:00?' — then the worry has somewhere to stand.",
    },
    {
      mistake: "Bare numbers in the known line",
      why: "Facts feel complete without units — '48' looks finished — and the missing unit bites later when 48 bottles and 48 coins are confused.",
      fix: "Every fact carries its unit or it does not go on the page: 48 bottles, 40 coins, 10:00, −12 degrees.",
    },
    {
      mistake: "Treating the plan line as the destination",
      why: "The relief of writing something concrete is so strong that 'solve it by Tuesday' gets written as a plan, though it names no action at all.",
      fix: "The plan must be an action so small it cannot fail — move the bottles, measure the chest, ask the van driver — never a state to reach.",
    },
    {
      mistake: "Waiting for problems to introduce themselves",
      why: "The stream arrives unlabelled — sighs, messages, small breakages — and unlabelled problems grow quietly until they cost the promise.",
      fix: "Run the test on everything that arrives, and page the real ones the day they land; the Sunday review is the safety net.",
    },
  ],

  guided: [
    {
      title: "Guided activity 1 — The test, run on your own morning",
      text: "Take five questions that reached you this week (messages, requests, small breakages, anything). Write each in one line, run the test aloud — 'do I already know the method?' — and stamp each EXERCISE or PROBLEM. Aim for honesty, not balance: a week can be five exercises, or five problems. Then look at your problems: which of the four troubles does each hide? Name them — the label is the map to the cure.",
    },
    {
      title: "Guided activity 2 — The cooler page, rebuilt from memory",
      text: "Close the book. Take a blank page and rebuild the cooler's problem-book page — the five lines — as well as you can from memory. Then open the book and compare, line by line: what did you keep (the question's time? the units? the forty-coin rule?) and what slipped? The slips are the learning: each one is a line you did not yet own. Rebuild once more with the book open, then once more without.",
      tableNote: "A completed example page (adapt the words, keep the shape)",
      headers: ["Line", "What it holds", "The cooler's entry"],
      rows: [
        ["1 · Asked", "The question — exact, with number and time", "How do we get 24+ bottles to at most 8 degrees by 10:00, and keep them there?"],
        ["2 · Known", "The facts, units on every one", "48 bottles; chest −12 degrees, holds ~24; van at 9:00; ice 10 coins/bag; float 40 coins"],
        ["3 · Unknown", "What is wanted — and the helpers wanted on the way", "Chest's true capacity; whether the van carries ice; exact bottle degrees"],
        ["4 · Rules", "The limits that bind the solving", "Float is 40 coins; the promise is COLD — no warm-juice discounts"],
        ["5 · Plan", "The first step, five minutes small", "Move 24 bottles into the chest now; decide about ice when the van comes"],
      ],
      tableAfter: "Check the rebuilt page with the four beats — question not worry, units on facts, limits not wishes, action for plan. If a beat fails, the line gets rewritten, not excused.",
    },
    {
      title: "Guided activity 3 — The stream hunt",
      text: "Walk one day with the stream in mind. Every time a question arrives — from a person, a screen, a device, your own annoyance — catch it in one written line before it slips. At day's end run the test on each, stamp them, and give every problem its page. Most days produce one or two; that is normal. The craft you are training is the catching, and the proof is the pages at the week's end — which the Sunday review will read.",
    },
  ],

};
