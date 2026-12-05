// Course 2 (fm) — Module 2 Chapter 3 content, part B: Lesson 2
// (the columns: one-digit multipliers with carries; two-digit by
// partial products; three-digit multipliers; money products)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The columns, built from strips: partial products",
      paras: [
        "The array is owned; this lesson works it in writing. The one-digit method runs position by position with carries (the array's rows compressed); the two-digit method is BUILT, not memorised — the array's strip-cut made written, as partial products joined; three-digit multipliers extend the strips; and money products place the point by counting places, guarded by size. The distributive law is the whole lesson: every column method is the array, cut into strips and stacked.",
      ],
      concepts: [
        {
          term: "One-digit multipliers — position by position, carries spoken",
          what: "A multi-digit number × a single digit works right to left, position by position, carrying exactly as addition did: 6 × 24 — ones: 6 × 4 = 24 ('four ones stay, two tens carry'); tens: 6 × 2 = 12, plus the carried 2 = 14 ('four tens stay, one hundred carries'); hundreds: the carried 1. Product: 144. The array view: six rows of 24, each row's ones (4) making six 4s = 24 ones (2 tens + 4 ones), each row's tens (2) making six 2s = 12 tens plus the 2 from the ones — the carries are the strip-joins travelling, and the method is the array compressed into two column-moves.",
          why: "Because the one-digit method is where multiplication's column discipline is learned, and it is Chapter 1's carry discipline transplanted: the exchange sentence ('twenty-four: four stay, two tens up') is the same sentence, now triggered by a product rather than a sum. The beginner's classic error — writing the two-digit product whole into one column (6 × 4 = 24, write '24' in the ones place) — is the carry forgotten in the new costume; the spoken sentence defeats it exactly as before. And the estimate guards the size: 6 × 24 ≈ 6 × 25 = 150, so 144 lands inside and 1,424 or 14.4 fails at the compare.",
          where: "Price × quantity (7 × 0.85); batch counts (6 crates × 24); every product with a one-digit factor — which is most everyday products.",
          connects: "Chapter 1's carry sentence, transplanted; the array's row-compression; the partial products (next concept) are this method's strips, separated and joined honestly.",
          how: "Work four by position, sentences spoken: 6 × 24 = 144 (the drill, above). 7 × 58 = 406 — ones: 7 × 8 = 56 ('six stay, five tens carry'); tens: 7 × 5 = 35, + 5 = 40 ('zero stays, four hundreds carry'); hundreds: 4 → 406. 8 × 47 = 376 — ones: 56, carry 5; tens: 8 × 4 = 32, + 5 = 37 → 376. 9 × 68 = 612 — ones: 72, carry 7; tens: 9 × 6 = 54, + 7 = 61 → 612. Estimate each: ≈ 150; ≈ 7 × 60 = 420; ≈ 8 × 50 = 400; ≈ 9 × 70 = 630 — all land inside.",
        },
        {
          term: "Two-digit multipliers — the partial products, built",
          what: "The two-digit method is BUILT from the distributive law, and the chapter shows the building: 34 × 26. The array has 26 rows of 34 — cut the 26 into 20 + 6: the strips are 34 × 6 (six rows) and 34 × 20 (twenty rows). Strip one: 34 × 6 = 204. Strip two: 34 × 20 = 680 (34 × 2 = 68, times ten — the zero's job, honest). Join the strips: 204 + 680 = 884. The written layout stacks the strips exactly so — 204, then 680 shifted one place left (the twenty's zero position made visible as the shift) — and the join is Chapter 1's column addition, closing Chapter 3's product. 34 × 26 = 884, and the learner has not memorised a procedure: they have CUT AN ARRAY INTO STRIPS AND STACKED THEM.",
          why: "Because the partial-product building is the difference between a method owned and a method feared: the learner who has cut the array can rebuild the method from scratch (forget the layout? re-derive it: what are the strips?), can debug it (a wrong answer is a wrong strip — find the strip, fix the strip), and will recognise the same structure everywhere it recurs — the algebra course's expansion (x + 3)(x + 2) is these very strips, lettered; the machine's multiplier circuit is the strips, wired. The zero-row honesty (the 680's trailing zero written or the shift understood AS the zero) also prevents the classic shift-slip: the strip must sit one place left BECAUSE it is a product of tens.",
          where: "Order pricing (34 trays × 26 rolls); area in two dimensions (3.4 m × 2.6 m — the same strips, decimal); every product with a two-digit factor — the working world's most common shape.",
          connects: "The array's strip-cut (Lesson 1), written; Chapter 1's column addition, closing each product; the distributive law — named in Lesson 3 — is the licence for the cut; Stage 3's algebraic expansion is this method, lettered.",
          how: "Build two products strip by strip, the join shown: 34 × 26 — strips 204 and 680, joined 884 (the layout: 34 × 6 = 204; 34 × 20 = 680, shifted; sum 884). 47 × 23 — strips: 47 × 3 = 141; 47 × 20 = 940; join: 1,081. Then estimate each (≈ 30 × 25 = 750... the closer: 34 × 26 ≈ 35 × 25 ≈ 875; 47 × 23 ≈ 50 × 22 = 1,100 — wait: 47 × 23 ≈ 45 × 22 ≈ 990, call it about 1,000) and let the compare speak. Each product: cut, worked, joined, estimated — four moves, all visible.",
        },
        {
          term: "Three-digit multipliers — more strips, same building",
          what: "A three-digit multiplier extends the strips: 214 × 156. Cut the 156 into 100 + 50 + 6: the strips are 214 × 6 = 1,284; 214 × 50 = 10,700 (214 × 5 = 1,070, times ten); 214 × 100 = 21,400 (times a hundred — two shifts). Join the three strips: 1,284 + 10,700 + 21,400 = 33,384. The layout stacks three partial rows, each shifted by its strip's size (ones, tens, hundreds), and the join is a three-row column sum — Chapter 1's craft again, now serving the repeat verb. The zero-rows (the 10,700 and 21,400's trailing zeros) are written or the shifts are marked: either way, each strip's POSITION says what it is.",
          why: "Because three-digit multipliers are where the layout starts to look like magic (three mysterious shifted rows) and the building view keeps it honest: three strips, three cuts of the multiplier, three rows — nothing mystical, just the array cut at the hundreds, the tens and the ones. The zero-discipline matters double here: the 50-strip sits one place left, the 100-strip two places left, and a slip of one position is a slip of tenfold — the size signature (≈ 200 × 150 = 30,000, so 33,384 lands and 3,338.4 or 333,840 fails) guards the shifts as the estimate always guards the size.",
          where: "Large orders (214 trays × 156 units); annual from monthly (× 12 is two strips: × 10 + × 2); any scale where both factors run to three digits.",
          connects: "The same building, one storey higher; the shift-discipline is Module 1 Chapter 6's point-shift in whole-number costume; Chapter 5's factors work will simplify exactly these products (214 = 2 × 107 — the friendly regrouping).",
          how: "Build one three-strip product in full, shifts marked: 214 × 156 — strips 1,284 (× 6), 10,700 (× 50, shifted one), 21,400 (× 100, shifted two); join: 33,384. Then the annual shortcut as a preview: 2,850 × 12 — strips: 2,850 × 2 = 5,700; 2,850 × 10 = 28,500; join 34,200 ('the year's total, two strips'). Estimate both: ≈ 200 × 160 = 32,000; ≈ 3,000 × 12 = 36,000 — landings inside.",
        },
        {
          term: "Money products — unsigned work, point by counting, size as guard",
          what: "Decimal and money multiplication runs in three moves. (1) Work UNSIGNED: 2.5 × 3.20 → clean the factors of trailing zeros (3.20 → 3.2), then multiply as if whole: 25 × 32 = 800. (2) Count the decimal places in the CLEANED factors (2.5 has one; 3.2 has one — two in total) and give the product that many places: 800 with two places = 8.00. (3) Sign by size: 2.5 kg at about 3 per kilo must be about 8 — 0.8 and 80 both fail, 8.00 passes. The trailing-zero caution is the rule's one subtlety: 3.20's zero is cosmetic (3.20 = 3.2), and counting it would place the point one place too far left — so the discipline is CLEAN FIRST, COUNT SECOND, SIGN THIRD, always.",
          why: "Because the places rule, taught carelessly, is a trap wearing a formula: the trailing zero in 3.20 inflates the naive count (three places claimed, two earned), and the mis-scaled answer (0.800 for 8.00) looks rule-following while being tenfold wrong. The three-move discipline makes the error impossible: cleaning the factors first (3.20 → 3.2) counts only value-carrying places, and the size signature signs every placement. The professional's prices and quantities are almost always decimal (0.85, 2.5, 3.20) — this is the chapter's most-used money skill, and it runs on the same two layers as Module 1's decimal chapter: the rule computes, the estimate proves.",
          where: "Every price × quantity with decimal prices; batch costs (kg × per-kg); areas with decimal sides (2.5 m × 2 m); fuel, fabric, time-and-materials.",
          connects: "Module 1 Chapter 6's place-count rule, now with the trailing-zero caution made explicit; the size signature is Module 1's standing guard, applied at the point; Chapter 8's estimation runs this check at full speed.",
          how: "Work three money products, all three moves spoken: 2.5 × 3.20 — clean: 3.20 → 3.2; unsigned: 25 × 32 = 800; places: one + one = two → 8.00; size: 'about 8' ✓ (second road: 2 × 3.2 = 6.4, plus half of 3.2 = 1.6, total 8.00 ✓). 7 × 0.85 — unsigned: 7 × 85 = 595; two places: 5.95; size: 'seven eighty-fives, just under 7' ✓. 0.25 × 0.4 — no trailing zeros to clean; unsigned: 25 × 4 = 100; places: two + one = three → 0.100 = 0.1; size: 'a quarter of 0.4' ✓. Clean, count, place, sign — four beats, every money product."
        },
      ],
figure: {
        file: "fm_m2_ch3_fig2_columns.png",
        caption: "Figure 2.8 — The columns built from strips: 6 × 24 by position with the carry spoken ('twenty-four: four stay, two tens up'); 34 × 26 as the array cut into strips — 34 × 6 = 204 and 34 × 20 = 680, the layout's shift drawn as the twenty's zero; 214 × 156's three strips (1,284 + 10,700 + 21,400 = 33,384); and the money product 2.5 × 3.2 = 8.00 with the size signature standing guard.",
        reading: [
          "Reading the picture: the top-left panel is the one-digit method with its sentence — the 6 × 4 = 24's split drawn (4 staying, the 2 travelling up to the tens), and the second column receiving it. Chapter 1's discipline, transplanted and spoken.",
          "Read the centre panel as the building: the 34 × 26 array cut into the 6-strip (shaded) and the 20-strip (plain), the two partial products written beneath in the stacked layout — the 680's shift drawn as an arrow labelled 'the twenty's zero: one place left.' The join is a Chapter 1 column sum, and the caption: 'a rectangle's area is the sum of its strips.'",
          "Use the bottom panels as the extensions: three strips for the three-digit multiplier (each shift marked with its strip's size), and the money product's two layers — the unsigned work (25 × 32 = 800), the placed point (8.00), and the size signature ('about 8') signing it. The whole lesson in one drawing: cut, stack, join, place, sign.",
        ],
      },
      exercise: {
        title: "Exercise — Strips, built and joined",
        task: "Part one: 7 × 58 by position, the carry sentence spoken, estimate first. Part two: build 47 × 23 from strips — both partial products, the join, the estimate. Part three: the money products 7 × 0.85 and 0.25 × 0.4 — cleaned, unsigned, placed, size-signed.",
        hint: "7 × 58 ≈ 420: ones 56 ('six stay, five carry'); tens 35 + 5 = 40 → 406. 47 × 23: strips 141 and 940, join 1,081 (≈ 1,000). 7 × 0.85: 7 × 85 = 595, two places: 5.95. 0.25 × 0.4: 25 × 4 = 100, three places: 0.1 — size: a quarter of 0.4 ✓.",
        solution: [
          "7 × 58, estimate ≈ 7 × 60 = 420: ones — 7 × 8 = 56: 'six stay, five tens carry'; tens — 7 × 5 = 35, + 5 = 40: 'zero stays, four hundreds carry'; the carried 4 lands. Product: 406 ('close to 420 — accept').",
          "47 × 23, built: the 3-strip — 47 × 3 = 141; the 20-strip — 47 × 20 = 940, shifted one left (the twenty's zero); the join (Chapter 1's columns): 141 + 940 = 1,081. Estimate ≈ 45 × 22 ≈ 990, call it about 1,000 — 'close, accept.' The method re-derived, not recalled: cut at the tens, work the strips, stack, join.",
          "The money products: 7 × 0.85 — unsigned 7 × 85 = 595; two places: 5.95; size: 'seven eighty-fives: just under seven' ✓. 0.25 × 0.4 — cleaned (no trailing zeros); unsigned 25 × 4 = 100; places one + one = two: 1.00... the honest count: 0.25 has TWO places, 0.4 has ONE: three places on 100 = 0.100 = 0.1; size: 'a quarter of 0.4 is 0.1' ✓. Both placed once, signed by size.",
        ],
      },
    },
  ],

  terminology: [
    ["Multiplication", "The repeat verb: equal groups compressed — 6 × 24 = 144, six groups of twenty-four."],
    ["Factor", "One of the numbers being multiplied: 6 and 24 in 6 × 24."],
    ["Product", "The result of a multiplication: 144 in 6 × 24 = 144."],
    ["Array", "The product's picture: rows of dots — 6 rows of 24 — the rectangle whose count IS the product."],
    ["Commutative law (×)", "Order does not change the product: 6 × 24 = 24 × 6 — the array turned."],
    ["Associative law (×)", "Grouping does not change the product: (2 × 3) × 4 = 2 × (3 × 4) — the re-pairing licence (× 25 as × 100 ÷ 4)."],
    ["Identity (one)", "7 × 1 = 7: one group changes nothing — multiplication's harmless number."],
    ["Annihilator (zero)", "7 × 0 = 0: zero groups IS nothing — zero repeated makes nothing. Joined: harmless; repeated: destructive."],
    ["Times-tables landmark", "A product known at sight to 10 × 10 — the head's stepping stones; shaky ones rebuilt from easy ones (7 × 8 = 7 × 4 doubled)."],
    ["One-digit method", "Position by position, right to left, carries spoken: 6 × 24 — 'twenty-four: four stay, two tens up.'"],
    ["Partial products", "The two-digit method built: 34 × 26 = (34 × 6) + (34 × 20) = 204 + 680 — the array's strips, written and joined."],
    ["The shift", "Each strip sits one place left per its size: the 20-strip shifted once (the zero's position), the 100-strip twice — the layout's honesty."],
    ["Three-strip product", "A three-digit multiplier's building: 214 × 156 = 1,284 + 10,700 + 21,400 = 33,384."],
    ["Places rule (cleaned)", "Decimal ×: unsigned product, then the point at the sum of the factors' decimal places — with trailing zeros dropped first (3.20 counts as one place, not two)."],
    ["Size signature (×)", "The standing guard on products: 2.5 × 3.2 must be about 8 (not 0.8, not 80); small × small shrinks; the estimate signs the point."],
    ["Distributive law", "The cut licence: 6 × (20 + 4) = 6 × 20 + 6 × 4 — a rectangle's area is the sum of its strips; the column method IS this law."],
  ],

};
