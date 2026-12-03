// Course 1 (lit1) — Module 6 Chapter 5 content, part B: Lesson 2
// (the patch cycle, the settings, the uninstall, the trust map) + the
// chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The patches: the walls' maintenance, scheduled",
      paras: [
        "The doors are ranked; this lesson teaches the walls' maintenance: the patch cycle (the flaw found, the patch shipped, the install), the auto-update setting (the schedule, once-set), the uninstall revisited (Module 3 Ch5's data question with the sources' map), and the version number as the patch's receipt.",
      ],
      concepts: [
        {
          term: "The patch cycle — why the updates matter, in three steps",
          what: "The patch cycle, in three steps. One: the HOLE is found — a flaw in a guest's wall (the maker learns it first, or — the honest danger — the thieves learn it first). Two: the PATCH is shipped — the maker mends the wall and ships the update to every owner. Three: the INSTALL — the household's machines take the patch (the auto-update's work, the restart's moment). The cycle's edge: the flaw becomes PUBLIC the moment the patch ships (the announcement names the flaw; the thieves read the news too) — the un-patched machine is the known-open door, and the door's address is printed.",
          why: "Because the cycle's edge is the updates' whole argument: the patched machine is mended BEFORE the weather (the thieves work from the same news); the un-patched machine is the house whose open door was just advertised. The beginner's 'it works fine, why update?' is answered by the cycle: the wall's crack is invisible until the weather finds it — and the patch is the mending, shipped at cost, needing only the install.",
          how: "Walk the cycle once, with the family's browser as the guest: the browser's version read (the settings' about page: the number), the update checked (the newer version found and installed — the restart taken), the version re-read (the number IS the patch's receipt). The cycle, walked on the family's own wall.",
          where: "Every guest the household runs; every version number; the news's patch announcements.",
          connects: "Chapter 3's malware is the weather (the doors include the un-patched walls); and the auto-update setting (next concept) is the schedule.",
        },
        {
          term: "The auto-update setting — the maintenance, once-set",
          what: "The auto-update setting is the household's once-set answer to the patch cycle: the SYSTEM's updates on (the operating system's patches — the walls of the house itself), the GUESTS' updates on (the browser, the office suite, the reader — each guest's settings: 'update automatically'), the RESTARTS timed (the household's quiet hour — the restarts happen when they do not interrupt), and the UPDATES' PROOF checked quarterly (the version numbers read — the audit's receipt). The setting is set once, verified quarterly, and the household's walls maintain themselves.",
          why: "Because the schedule is where maintenance survives its own enthusiasm: the manual updating ('I'll update it this weekend') is the hallway's unopened mortar bags (the intention, never the act), and the auto-update is the schedule that does not depend on the mood. The beginner's 'updates interrupt me' is answered by the timing (the quiet hour: the restarts when the household sleeps or eats).",
          how: "Set the household's schedule once: the system's auto-updates on (the quiet hour chosen: 3 am, or the Sunday breakfast); the browser's auto-updates confirmed (the settings: on); each major guest's setting walked (the office, the reader, the vault's sync client — on). The schedule's receipt: 'the walls maintain themselves: the system and the guests auto-patched, the restarts at the quiet hour.'",
          where: "The system's settings; every guest's settings; the quiet hour; the quarterly audit.",
          connects: "Module 3 Ch2's household inventory is the guests' list; and Chapter 3's malware doors are the schedule's reason.",
        },
        {
          term: "The uninstall revisited — the data question, with the sources' map",
          what: "The uninstall returns (Module 3 Ch5's ceremony) with this chapter's addition: the SOURCES' MAP. The uninstall's ceremony: the data question asked first (the guest's files are not the guest's luggage — the family's stay, the guest goes: Chapter 1's line), the uninstall run through the household's proper door (the settings' apps list — not the folder's delete), the leftovers checked (the guest's folders and startup entries — the strays swept), and the sources' map updated (the guest's door named in the audit: store, maker's site, or STRANGER — the strangers' guests uninstalled first).",
          why: "Because the uninstall is the audit's action (the strangers' guests, the stale guests, the duplicate guests — the guests the household no longer needs are the un-patched walls nobody maintains: the guest that stopped receiving updates is a wall that stopped being mended), and the sources' map tells the audit which guests to suspect first (the stranger's door — the fake button's cargo — uninstalled with priority).",
          how: "Uninstall one guest by the ceremony, with the map: the data question asked (the guest's files saved: the family's exported), the settings' apps list walked (the proper door), the uninstall run, the leftovers swept (the guest's folder in Documents: deleted; the startup entry: disabled), the audit's map updated ('the guest: the stranger's door — gone').",
          where: "The settings' apps list; the audit's map; the quarterly hour.",
          connects: "Module 3 Ch5's uninstall ceremony is the parent; the sources' map is this chapter's addition; and Chapter 3's malware is what the stranger's guests become.",
        },
        {
          term: "The version number — the patch's receipt",
          what: "The version number is the patch's receipt: every guest's version (the about page's number — 2.4.1, 2.4.2) says which walls are mended and which are open. The craft: the version read at the audit (the about pages' numbers listed beside the guests' names), the newer number taken when offered (2.4.2 mends what 2.4.1 opened), and the SAME-version check for the household's fleet (the two machines' browsers on the same version — the walls mended equally).",
          why: "Because the version number is the only fact that says 'this wall is mended': the beginner's 'I updated it recently' is a mood; the version number is a fact. The fleet's mismatch matters too: the household's second machine on the old version is the un-patched wall, inside the house.",
          how: "List the household's versions once: the browser's about pages opened on both machines, the numbers read aloud, the mismatch found and mended (the older machine updated to the newer's version). The numbers, the receipt.",
          where: "Every guest's about page; the fleet's both machines; the audit's receipt.",
          connects: "The auto-update setting is what keeps the numbers current; and the audit (Lesson 3) is where the numbers are listed.",
        },
      ],
      figure: {
        file: "lit1_m6_ch5_fig2_patches.png",
        caption: "Figure 6.10 — The patch cycle: the hole found, the patch shipped, the install taken — with the cycle's edge named (the un-patched machine is the known-open door, its address printed in the news), the auto-update setting, and the quarterly audit beneath.",
        reading: [
          "Reading the picture: the cycle's three steps. The HOLE (the flaw found in a guest's wall — the maker learns it first, or the thieves do); the PATCH (the maker mends and ships — the update to every owner); the INSTALL (the household's machines take it — the auto-update's work, the restart's moment).",
          "Read the cycle's edge as the updates' argument: the flaw is PUBLIC the moment the patch ships — the un-patched machine is the known-open door, and the door's address is printed in the news. The patched machine is mended before the weather arrives.",
          "Use the settings and audit panels as the schedule: the auto-updates ON (the system and the guests — the quiet hour's restarts), the version numbers the receipts (2.4.2 mends what 2.4.1 opened), and the quarterly audit (the guests listed, the sources named, the strangers uninstalled).",
        ],
      },
      exercise: {
        title: "Exercise — The cycle, walked and scheduled",
        task: "Part one: walk the patch cycle on the family's browser (the version read, the update taken, the version re-read) and say what the number proved. Part two: set the household's schedule (the system and the guests' auto-updates on, the quiet hour chosen) and name the cycle's edge that argues for it. Part three: uninstall one described guest by the ceremony with the sources' map (the stranger's-door guest), and name the data question's answer.",
        hint: "The walk: the version read, the update taken, the version re-read — the number IS the receipt. The schedule: the system on, the guests on, the quiet hour — the edge: the un-patched machine is the advertised door. The uninstall: the data question (the family's files stay), the proper door, the strays swept, the map updated.",
        solution: [
          "The cycle, walked: the browser's about page opened (the version read: '124.0'); the update checked ('a newer version is available: 124.0.1'); the update taken (the restart at the quiet hour); the version re-read ('124.0.1' — the number advanced: the patch's receipt, in the wall). What the number proved: the wall that was open at 124.0 is mended at 124.0.1 — the receipt is the version itself.",
          "The schedule, set: the system's auto-updates ON (the quiet hour: 3 am — the restarts when the household sleeps); the browser's ON; the office suite's ON; the reader's ON. The edge that argues: the flaw becomes PUBLIC when the patch ships (the announcement names it; the thieves read the news) — the un-patched machine is the known-open door with its address printed. The schedule is the once-set answer: the walls mend themselves before the weather.",
          "The uninstall, with the map: the guest ('the free PDF converter from the download page' — the stranger's door, the audit's map says) — the data question asked first (the guest's files: the family's exported conversions saved to Documents; the guest's own files: the guest's luggage — gone with it); the settings' apps list walked (the proper door — not the folder's delete); the uninstall run; the leftovers swept (the installer's folder deleted; the startup entry disabled); the audit's map updated ('the stranger's-door guest: gone — the wall nobody maintained, retired').",
        ],
      },
    },
  ],

  terminology: [
    ["official doors", "the sources ranked: the store first, the maker's own site second, nothing else"],
    ["the store", "the household's curated shelf: the guests signed, reviewed, auto-updated, cleanly uninstalled"],
    ["the maker's site", "the guest's author's own page — the second door: read whole before the download"],
    ["fake download button", "the page's loud doors — advertisements for strangers' guests; the real door is the quiet one"],
    ["bundle", "the friends riding the installer (the toolbars, the 'optimisers') — the checkboxes' pre-ticked invitations"],
    ["permissions", "the guest's asks: files, contacts, location, microphone — granted by the least-needed principle"],
    ["least-needed principle", "the guest's access matches its job — the torch's contacts refused"],
    ["patch", "the maker's mending, shipped as the update — the wall rebuilt"],
    ["patch cycle", "the hole found, the patch shipped, the install taken — and the flaw public the moment it ships"],
    ["auto-update", "the once-set schedule: the system and the guests patched themselves — the restarts timed"],
    ["version number", "the patch's receipt: 2.4.2 mends what 2.4.1 opened — the fact that says 'this wall is mended'"],
    ["uninstall ceremony", "the data question first (the family's files stay), the proper door (the settings' apps list), the strays swept"],
    ["sources' map", "the audit's column: each guest's door named (store, maker, stranger) — the strangers uninstalled first"],
    ["the software audit", "the guests listed, the sources checked, the updates confirmed, the versions read — quarterly"],
    ["quiet hour", "the household's timed restarts: the patches' installs when nobody is interrupted"],
  ],

};
