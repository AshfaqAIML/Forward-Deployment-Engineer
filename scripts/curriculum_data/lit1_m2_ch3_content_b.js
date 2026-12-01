// Course 1 (lit1) — Module 2 Chapter 3 content, part B: Lesson 2 (the
// overflow and juggling) + terminology. Lesson 3 + worked examples in C.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The overflow: what slow actually is",
      paras: [
        "Every desk is finite. When the work placed upon it exceeds the desk's size, something must give — and what gives is the subject of this lesson. Understanding the overflow is understanding what slow actually means on a modern machine, and it converts the most frustrating computer experience into a diagnosable, fixable event.",
      ],
      concepts: [
        {
          term: "The desk's size — reading memory numbers",
          what: "A machine's memory size, stated in gigabytes (4 GB, 8 GB, 16 GB), is the desk's total surface: the amount of work-in-progress the machine can hold at once.",
          why: "Specification sheets print the number, shops quote it, and beginners have no picture for it. With the desk picture, the number becomes exactly what it is: how many open programs and how much working material fit before juggling begins.",
          how: "Put rough sizes to the common tenants of the desk — honest, order-of-magnitude figures for building intuition, not precise measurements: a browser tab, some tens to around a hundred megabytes; a music app, a few hundred; a video call, some hundreds; a modern game or a film editor, several gigabytes — the desk's biggest residents. Then the arithmetic writes itself, and the chapter's worked examples do it with real numbers: fifty tabs at about a hundred megabytes each demand about 5,000 MB — comfortable on an 8 GB desk (8,000 MB, with room to spare), a squeeze on a 4 GB one (4,000 MB, a thousand over). One honest caution to carry: programs' demands vary and grow over versions, so treat all such sums as estimates labelled as estimates — Module 1's discipline, unchanged.",
          where: "The memory line on every specification sheet; the Settings page of your own devices, which states the number and often shows the usage live.",
          connects: "Module 1's units ladder does the arithmetic here; Module 1 Chapter 4 named this limit (the crowded bench) and this chapter gives it numbers. The desk-size question leads directly to the overflow mechanism — next.",
        },
        {
          term: "Juggling — the manager's response to overflow",
          what: "When work exceeds the desk, the operating system juggle: it sets aside pieces of idle work, moving them to a reserved stretch of the drive, and fetches them back the instant they are needed. The process has a name — swapping — but juggling is what it is.",
          why: "This mechanism is invisible and therefore magical-seeming, and it is the direct cause of the most common computer frustration: the machine that worked yesterday and crawls today. Naming the mechanism removes the mystery and points at both remedies.",
          how: "Return to the kitchen: the counter overflows, so the cook starts storing half-prepared dishes in the pantry between steps — every return trip costs a walk to the pantry. The walking is the toll. Technically, the manager uses part of the drive as an overflow shelf, and here the Chapter 2 geography lesson becomes experience: the desk is reached at beat speed, the cabinet at task speed — so every swapped piece pays the walk, and the walk is thousands of times slower than the reach. Crucially, juggling is correct behaviour, not a fault: it is the manager keeping everything open rather than closing your work. But juggling is work about work — it produces nothing — and the time it consumes is exactly what slow feels like.",
          where: "The laptop that takes ten seconds to return to a program you left an hour ago (the fetch-back). The machine whose fan spins and disk churns while the screen barely responds (mid-juggle). The evening that improves dramatically after a restart (the desk wiped clean at once).",
          connects: "This is Module 1 Chapter 4's crowded-bench limit, fully explained — the limit's mechanism, its feel, and its remedies. The drive's role as overflow shelf previews Chapter 4, where the drive's own speed becomes part of the story: a fast SSD juggles more gracefully than a slow HDD.",
        },
        {
          term: "The two remedies — free and cheap",
          what: "The overflow has a free remedy — close what you are not using, releasing desk space immediately — and a cheap remedy — a broader desk (more memory), the most cost-effective speed upgrade for an older machine.",
          why: "Everyday slowness is so often treated as inevitable or as a reason to buy a whole new machine. Knowing the two remedies, and which situations call for each, saves households real money and real evenings.",
          how: "The free remedy works instantly: closing a program releases its stretch of desk, and the juggling subsides — which is why closing unused tabs and background apps genuinely helps, why restarting a struggling machine feels like a spa day (the whole desk wiped at once), and why the effect is temporary if the same work is reopened. The cheap remedy fixes the condition: if your honest, typical working day genuinely needs more desk than you have — many programs, big programs, a shared family machine — then more memory removes the overflow at its cause. And the desktop's openable wall (Chapter 1's inside-outside test) is what makes it cheap: memory sticks in slots, and desktop memory is among the friendliest upgrades in all of computing. Laptops sometimes allow it, phones never do — shape decides, as ever.",
          where: "The relative whose five-year-old desktop found a second life after one inexpensive memory upgrade. The evening you closed forty tabs and the machine breathed again. The purchase discussion this chapter's worked examples rehearse.",
          connects: "The remedies are the practical harvest of the whole module so far: the stage model to diagnose, the shapes lesson to know what opens, the partnership to decide honestly whether your work needs the upgrade or only your habits need the closing. Chapter 4 completes the storage side of the same coin — because a machine's felt speed is always the story of both helpers together.",
        },
      ],
      figure: {
        file: "lit1_m2_ch3_fig2_crowded.png",
        caption: "Figure 2.6 — The crowded desk: a 4 GB desk overflows where an 8 GB desk has room.",
        reading: [
          "Reading the picture: both boxes face the same demand — fifty browser tabs at roughly a hundred megabytes each, about 5,000 MB. The left box (orange) is a 4 GB desk: 4,000 MB of surface, so the work is a thousand megabytes too much — and juggling begins. The right box (teal) is an 8 GB desk: the same work fits with about 3,000 MB to spare, and the clerk keeps working without interruption.",
          "Read the middle lines as the mechanism: when the desk overflows, the manager sets pieces of idle work aside and fetches them back — and juggling is work about work, producing nothing, which is what slow feels like. The picture's numbers are estimates (tabs vary), and saying so is part of reading it honestly.",
          "Then read the bottom line as the chapter's gift: the fix is free (close what you are not using) and the upgrade is cheap (a broader desk). If you can explain this figure to someone at a kitchen table, you can diagnose half the slow machines you will ever meet.",
        ],
      },
      exercise: {
        title: "Exercise — Do the desk arithmetic",
        task: "On paper: (1) A machine has 4 GB of memory. Its user keeps open a browser (about 1,500 MB total), an email app (about 500 MB), and a music stream (about 300 MB). Does the work fit, with how much room? (2) The same user then opens a video editor that wants about 3,000 MB. What happens now? (3) Name the free remedy and the cheap remedy, and say which you would recommend here. Show every sum.",
        hint: "4 GB is about 4,000 MB. Add the demands, compare with the surface, and remember what the manager does when the sum exceeds the desk. For (3), look at the user's honest work: is the editor a daily need or a once-a-month event?",
        solution: [
          "1 — The demands sum to 1,500 + 500 + 300 = 2,300 MB against a 4,000 MB desk: the work fits, with about 1,700 MB of room. Comfortable.",
          "2 — Adding the editor: 2,300 + 3,000 = 5,300 MB against 4,000 MB — about 1,300 MB over. The desk overflows and the manager begins juggling: idle pieces walk to the overflow shelf and back, and the machine feels slow exactly in proportion to the walking.",
          "3 — The free remedy: close the browser and the email while editing (releasing 2,000 MB — the editor then fits with room), and restart before the editing session to start with a clean desk. The cheap remedy: a broader desk (8 GB), which fits everything without habits changing. The recommendation here depends on honesty about the work: if editing is a monthly event, the free remedy is the answer; if it is daily — or the machine is shared — the upgrade is among the best value in computing.",
        ],
      },
    },
  ],

  terminology: [
    ["RAM (Random Access Memory)", "the memory — the computer's fast, temporary working space, reached at beat speed and cleared at power-off; the desk"],
    ["random access", "any location can be reached directly and equally fast, without passing through the others — RAM's defining property (not chaos)"],
    ["memory (in everyday speech)", "the desk — work in progress; say RAM when you want to be exact, and never use this word for files"],
    ["memory stick (RAM module)", "one of the small boards that stand in the motherboard's memory slots; desktops usually take two or four of them"],
    ["working set", "the stretch of desk a running program occupies — its instructions plus the data it is working on right now"],
    ["swap / swapping", "the manager's overflow response: idle work is set aside to a reserved stretch of the drive and fetched back when needed — juggling"],
    ["overflow shelf", "the reserved part of the drive where swapped work waits — the pantry's temporary corner, thousands of times slower than the desk"],
    ["memory upgrade", "adding or replacing RAM sticks to broaden the desk — possible in most desktops, some laptops, never in phones"],
    ["virtual memory", "the arrangement by which the juggling lets programs behave as if the desk were larger than it is — at the cost of the walks"],
    ["GB (gigabyte) of RAM", "the desk's stated surface: 4 GB fits light work; 8 GB fits a busy day; 16 GB fits heavy open work — the ladder from Module 1, applied to the desk"],
  ],
};
