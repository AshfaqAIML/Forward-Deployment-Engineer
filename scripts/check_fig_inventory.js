// Verify M1 figure caption scheme (chapter-scoped vs module-scoped) and
// build the full figure inventory per module (ordered, with chapter attribution).
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "curriculum_data");
const ASSETS = path.join(__dirname, "assets");
const MODS = { 1: [5, "lit1_ch"], 2: [6, "lit1_m2_ch"], 3: [5, "lit1_m3_ch"], 4: [7, "lit1_m4_ch"], 5: [8, "lit1_m5_ch"], 6: [7, "lit1_m6_ch"] };

const inventory = {};
for (const [mod, [nCh, prefix]] of Object.entries(MODS)) {
  inventory[mod] = [];
  for (let ch = 1; ch <= nCh; ch++) {
    const parts = ["a", "b", "c", "d", "e"].map((p) => `${prefix}${ch}_content_${p}.js`).filter((f) => fs.existsSync(path.join(DIR, f)));
    const D = parts.map((f) => require(path.join(DIR, f))).reduce((acc, d) => ({ ...acc, ...d, lessons: [...(acc.lessons || []), ...(d.lessons || [])] }), {});
    let idx = 0;
    for (const L of D.lessons || []) {
      if (L.figure) {
        idx++;
        const cap = L.figure.caption || "";
        const m = cap.match(/Figure\s+(\d+)\.(\d+)/);
        inventory[mod].push({ ch, idx, file: L.figure.file, oldLabel: m ? m[0] : `? (${cap.slice(0, 40)})` });
      }
    }
  }
}
for (const [mod, figs] of Object.entries(inventory)) {
  console.log(`M${mod}: ${figs.length} figures`);
  console.log("  ", figs.map((f) => `${f.ch}.${f.idx}=${f.oldLabel}`).join("  "));
}
// M1 check: are old labels chapter-scoped (Figure ch.idx)?
const m1 = inventory[1];
const m1ok = m1.every((f) => f.oldLabel === `Figure ${f.ch}.${f.idx}`);
console.log("\nM1 is chapter-scoped (label == ch.idx):", m1ok);
// M2-6 check: module-scoped (Figure mod.seq)?
for (const mod of [2, 3, 4, 5, 6]) {
  const ok = inventory[mod].every((f, i) => f.oldLabel === `Figure ${mod}.${i + 1}`);
  console.log(`M${mod} is module-scoped sequential:`, ok);
}
fs.writeFileSync(path.join(__dirname, "course1_figure_inventory.json"), JSON.stringify(inventory, null, 2));
console.log("\ninventory saved to scripts/course1_figure_inventory.json");
