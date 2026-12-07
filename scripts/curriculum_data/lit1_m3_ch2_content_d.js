// Course 1 (lit1) — Module 3 Chapter 2 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry the chapter. The first draws the two families as a household standing on the hardware — the operating system at the centre, drivers and utilities in its service ring, the application guests around it and connected to it alone. The second is the course's third map: the four layers, with one print job descending as a request and ascending as a result.",
    figures: [
      { number: "Figure 3.3", ref: "Lesson 1", note: "The two families: the system household (operating system, drivers, utilities) standing on the hardware, and the application guests around it — productivity, communication, creativity, entertainment — every guest connected to the household and to nothing else." },
      { number: "Figure 3.4", ref: "Lesson 3", note: "The four layers — you, applications, system software, hardware — with one print job's handshake: the request descending (app prepares, manager queues, driver translates, printer prints) and the result ascending. Each layer asks the one below and serves the one above." },
    ],
    tables: [
      "Two tables support this chapter: the household census in Guided practice (your machine's manager, translators, and helpers, named and duty-listed) and the app reading (a store page analysed by family, licence, and household). Together they complete the two-halves census begun in Chapter 1: the software half now has its full org chart.",
    ],
  },

  practical: [
    "Every 'which app should I get?' conversation: run the three lenses — family (what job?), licence (what terms?), household (does it live here?) — before any money or any install; a choice shown through the lenses is a choice you can defend a year later.",
    "The subscription audit, yearly: list what the household pays monthly or yearly for software, ask which are still used, and cancel the rest — the same discipline as any recurring cost, and one most households have never run once.",
    "The trial calendar: every free trial gets its expiry date written down the day it starts, with the decision (keep, or replace with a free alternative) made before the charge, not after.",
    "The new-hardware routine: plug in, let the household find the part, let it fetch the maker's driver from the official source — and if a part ever misbehives, update its driver before anything else (the household's own first remedy).",
    "Every computer problem, from now on: 'which layer?' — four free questions (does the app respond? is the job queued? does the machine see the part? does the part report an error?) before any money, any shop, or any panic.",
  ],

  mistakes: [
    { mistake: "Believing the app does the work directly — 'the word processor prints the page'.", why: "From the user's chair, the app is the whole experience, so beginners credit it with everything visible. The layers are invisible by design — their whole purpose is that you never notice them.", fix: "Adopt the one-sentence correction: the app asks, the household delivers. Say it over every print, save, and sound for a week — the layers will surface in daily life without any further study, and every future troubleshooting conversation ('does the app respond? is the job queued?') will already have its grammar." },
    { mistake: "Treating 'free' and 'safe' as the same word — or as opposites.", why: "Two confusions share one mistake. Some beginners read 'free' as 'trusted' (and install anything gratis); others read 'open source' as 'unofficial' (and pay for everything, fearing what they cannot see inside). Both errors come from not knowing what the licence words actually say.", fix: "Learn the words exactly: free sets the price, not the safety; open source means the recipe is published — public eyes on it, a real trust argument, and Linux among its champions. The safety question is settled elsewhere entirely: official source, always — the licence lens and the safety check are two different lenses, and the chapter's worked example 2 runs both." },
    { mistake: "Installing 'the free version' of a paid app from a strange site.", why: "The perfect-copy property (Chapter 1) makes look-alike bundles trivial to make, and 'free version of a paid thing' is an offer built to be clicked. The user was not careless — the trap is designed to be reasonable-looking.", fix: "Make official-source a reflex, not a decision: the maker's own site, or the machine's own trusted store, and nowhere else. The habit costs nothing, covers every install, and retires the entire category of trap in one move. Chapter 5 builds the full safe-installing craft on this foundation." },
    { mistake: "Letting trials expire into charges, then resenting the app.", why: "Trials are designed to be forgotten: the offer is made once, the expiry is weeks away, and the charge arrives silently. Beginners treat the charge as a betrayal rather than a calendar failure — the resentment is real, but it is aimed at the wrong layer of the problem.", fix: "The trial calendar: the day a trial starts, its expiry goes in the calendar with a one-line decision note (keep, or replace with a free alternative). Meet the expiry with a decision, not a charge — and audit the whole subscription list yearly alongside it. The habit converts the trial system from a trap into the free tasting it was offered as." },
    { mistake: "Expecting any app to run on any machine — 'it's software, it should work everywhere'.", why: "The birth story is invisible: users see the same app's name everywhere and reasonably assume the same bundle travels. Compatibility — one translation per household — is never shown on the surface, so the surprise repeats with every new machine.", fix: "Check households before any install or machine move: which OS does my machine run (Lesson 1's census), and does the program's page name it? Browsers are the great everywhere-program, and much of daily work now lives in them; but for installed apps, the household check is one question with a printed answer on every store page." },
    { mistake: "Fearing that one bad app can ruin the machine.", why: "Crashes are dramatic, screens go strange, and beginners reasonably apply physical logic: something that makes the machine behave badly must be damaging the machine. The constitution — layers, front desk, outranking — is invisible from the user's chair.", fix: "Hold the constitution's promise: the household outranks every guest, and no guest reaches past the front desk. An app can waste your time and lose its own work; it cannot harm the house or the hardware. The remedies are always the household's to grant — close the guest, restart the house — and the guest list is yours to keep honest: uninstall what you do not use (Chapter 5's craft), and the house stays quiet." },
  ],

  guided: [
    {
      title: "Activity 1 — The household census (20 minutes)",
      text: "Complete the household's org chart for your own machine. Find and name: the operating system (name and version — the 'About' screen); one driver (any device in the settings' device or printer list — name the part it translates for); one utility by its job (backup, clean-up, checking, or security — whatever your machine calls it). Then complete the census table: three finds, three duty-lines.",
      tableNote: "Table 1 — My machine's household",
      headers: ["Member", "Its name (as my machine shows it)", "Kind", "Its duty, in my words"],
      widths: [18, 30, 16, 36],
      rows: [
        ["the operating system", "(fill in)", "the manager", "runs the house: wake, share, catalogue, guard, deliver"],
        ["one driver", "(fill in)", "a translator", "(fill in)"],
        ["one utility", "(fill in)", "a helper", "(fill in)"],
      ],
      tableAfter: "Read the finished census as Lesson 1 in one table: one manager, its ring of translators, its quiet helpers — your machine's household, named and duty-listed. Keep the table: Chapter 3 (the operating system in full) and Chapter 4 (two real households walked) both build on it, and the year's housekeeping (driver updates, utility settings) starts from exactly this list.",
    },
    {
      title: "Activity 2 — The app reading (15 minutes)",
      text: "Choose one app your household actually uses (or one you are considering). Read its store page or official site, and complete the analysis in writing: family (which of the four, and what job names it); licence (free, open, trial, subscription, paid, or a mix — quote the page's own price line); household list (which operating systems it offers versions for — does yours appear?); and the buyer's two questions: what would you own if you clicked install, and what happens after a year of not paying? Bring the analysis to the next study session — the group's collection of readings makes the store's front page a known place.",
    },
    {
      title: "Activity 3 — The handshake narration drill (10 minutes)",
      text: "Cover the book. Narrate the print job's full handshake aloud, both directions: the descent (click, app prepares, manager queues, driver translates, printer prints) and the ascent (report, confirmation, 'done'). Then swap the job: narrate the same four layers for a Save (click Save, app prepares the numbers, manager finds the shelf, drive stores; confirmation climbs back). If both narrations ran without a peek, the layers picture is yours — and every computer problem you meet from today has its first question ready: which floor?",
    },
  ],
};
