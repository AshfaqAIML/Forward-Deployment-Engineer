// Course 2 (fm) — Module 1 Chapter 6 content, part B: Lesson 2
// (computing with decimals: alignment; ×10 point-shifts; decimal × and ÷)
// + the chapter's terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Computing with decimals: the point anchored, then moved on purpose",
      paras: [
        "The reading is owned; this lesson computes. Addition and subtraction keep the point anchored (columns aligned under it, Chapter 2's arithmetic unchanged); multiplication and division by 10, 100, 1000 MOVE the point (the ladder travelled); and general decimal × and ÷ place the point by estimation — the size signature standing guard over every product.",
      ],
      concepts: [
        {
          term: "Aligned columns — the point under the point",
          what: "Decimal addition and subtraction run by one layout rule: write the numbers so the points stack vertically — point under point — which automatically stacks hundredths under hundredths and ones under ones; then work the columns exactly as Chapter 2 did. The float total: 4.20 + 12.50 + 31.30 = 48.00 (hundredths 0; tenths 2 + 5 + 3 = 10: write 0, carry 1; ones 4 + 2 + 1 + 1 = 8; tens 3). The change: 50.00 − 13.25 = 36.75 (borrowing down the columns, the point anchored throughout). Trailing zeros are WRITTEN to make the alignment visible (12.5 becomes 12.50), exactly as leading zeros are written above one.",
          why: "Because misalignment is the decimal era's 3,250-slide: the digits right, the places wrong, the error invisible to the writer. The point-under-point rule is mechanical — no judgement, no counting of digits, just the anchor stacked — and it makes the places align themselves. The trailing-zero discipline (writing 12.50 for 12.5 in a sum) is the rule's enforcement: every addend shows the same number of places, and the eye checks the column before the hand adds it. The estimate guards the total ('about 48'), and the reverse check (48.00 − 31.30 = 16.70 = 4.20 + 12.50) proves it.",
          how: "Run the till's three sums in writing, anchor checked each time: the float total (4.20 + 12.50 + 31.30 = 48.00 — estimate ≈ 4 + 13 + 31 = 48); the change (50.00 − 13.25 = 36.75 — estimate ≈ 50 − 13 = 37); the split bill (13.25 + 13.25 = 26.50 — doubling is + by repeat). Each sum: points stacked first, columns worked second, reverse or estimate third.",
          where: "Every money sum ever done; invoice totals; budget lines; every decimal column in spreadsheets.",
          connects: "Chapter 2's column craft with a new anchor; Chapter 5's meeting-ground idea made automatic (the point IS the common denominator, built in); the estimate rhythm (Chapter 2) catching size errors.",
        },
        {
          term: "× 10, 100, 1000 — the point travels the ladder",
          what: "Multiplying by ten moves every digit one place LEFT (the point appears to slide right): 0.75 × 10 = 7.5; 7.5 × 10 = 75; 4.20 × 100 = 420 (two places). Dividing by ten moves one place RIGHT: 75 ÷ 10 = 7.5; 0.75 ÷ 10 = 0.075; 4.20 ÷ 100 = 0.042. The digits never change — only their PLACES do, because × 10 is the ladder itself: each position is worth ten of its right-hand neighbour, so 'times ten' IS 'move one rung up.' The zero rules follow: trailing zeros appear when needed (0.75 × 10 = 7.50 → 7.5, the trailing zero optional below the sum's discipline) and leading zeros guard the point's leftward crossing (0.075: the point moved left past the 0).",
          why: "Because point-shifts are the bridge to every unit conversion the course will run (Chapter 7's grams and metres: 500 g = 0.5 kg is ÷ 1000, a three-place slide) and to the percentage arithmetic ahead (× 100 and ÷ 100 are the percentage costume changes). The rule also explains a money mystery beginners meet early: why 0.75 × 10 is 7.50 exactly, not 'about 7 point something' — the ladder is exact, and decimal arithmetic inherits the exactness whole numbers had. The digits-stay-places-change view is the last piece of Chapter 1's place-value story: the system is positions all the way down.",
          how: "Shift three numbers up and down, rungs counted aloud: 0.75 × 10 = 7.5 ('one rung up: tenths became ones'); × 100 = 75 (two rungs); ÷ 10 = 0.075 (one rung down: tenths became hundredths, the leading zero written). Then the money tour: 75p × 10 = 7.50 (ten groups of seventy-five pence); 4.20 × 100 = 420 (a hundred rolls at 4.20 the batch... the estimate agrees: 4 × 100 = 400).",
          where: "Unit conversions (grams ↔ kilograms, millilitres ↔ litres — Chapter 7); percentage costume changes (÷ 100: 75% = 0.75); currency re-denominations; metric scale reading.",
          connects: "Chapter 1's ladder, travelled; Chapter 7 generalises the shifts as unit conversions; the machine's floating-point (Course 1) literally stores numbers this way — a point that travels, digits that stay.",
        },
        {
          term: "Decimal × and ÷ — compute unsigned, place the point by size",
          what: "General decimal multiplication: (1) multiply as if the points were absent (unsigned whole-number work: 0.3 × 0.2 → 3 × 2 = 6); (2) count the decimal places in the factors (one + one = two); (3) give the product that many places (6 → 0.06). Division: shift the DIVISOR's point to a whole number (moving the dividend's point the same way — the balance move of Chapter 5's multiply-both), then divide: 0.75 ÷ 0.05 → 75 ÷ 5 = 15. And over both methods stands the size signature: estimate the answer with rounded factors BEFORE trusting any point placement — 0.3 × 0.2 ≈ 'a third of a fifth... about 0.06' (small × small = smaller); 0.75 ÷ 0.05 = 'seventy-five pence in five-pence pieces: fifteen of them' (the coin check).",
          why: "Because point-placement rules alone are forgettable under pressure, and the size signature is the guard that never sleeps: a product of two numbers under one MUST be smaller than either (0.3 × 0.2 = 0.06, not 0.6 — the classic slip the estimate catches); a division by a number under one MUST come out bigger than the start (dividing by a half doubles — 'how many halves in three quarters?' fifteen five-pences in 75p, more coins than pennies). The coin picture for the division case is the market's own: small denominations mean many of them. The place-counting rule is taught as the FORM, the estimation as the PROOF — both, always.",
          how: "Work three by the two-part discipline (form + signature): 0.3 × 0.2 — form: 3 × 2 = 6, two places: 0.06; signature: 'a small part of a small part: much smaller than either' ✓. 0.4 × 0.5 — form: 4 × 5 = 20, two places: 0.20 = 0.2; signature: 'two-fifths of a half: about a fifth' ✓ (and the sight pair 1/5 = 0.2 confirms). 0.75 ÷ 0.05 — form: 75 ÷ 5 = 15; signature: 'five-pence pieces in seventy-five pence: fifteen' ✓.",
          where: "Price × quantity (2.5 kg at 3.20: 2.5 × 3.20 = 8.00 — form: 25 × 32 = 800, three places: 8.000 = 8); rates and shares; every percentage computation's inner arithmetic (75% of 240 = 0.75 × 240).",
          connects: "Chapter 2's unsigned multiplication, reused; Chapter 5's balance move (the divisor shift) is multiply-both in decimal costume; the percentage module's every calculation runs this form-plus-signature discipline.",
        },
      ],
      figure: {
        file: "fm_m1_ch6_fig2_columns.png",
        caption: "Figure 6.2 — Computing with the point: the anchored columns (4.20 + 12.50 + 31.30 = 48.00 with points stacked; 50.00 − 13.25 = 36.75 borrowed down the columns), the point-shift ladder (0.75 × 10 = 7.5 × 10 = 75, and ÷ 10 = 0.075 with the leading zero), and the form-plus-signature product 0.3 × 0.2 = 0.06 (small × small = smaller).",
        reading: [
          "Reading the picture: the left panel is the anchor rule — two worked column sums with the points stacked on a vertical guide line, the trailing zeros written, the carries and borrows in place. The change sum's borrow chain (10 − 5, 10 − 2, 10 − 3, 4 − 1) is annotated with Chapter 2's exchange sentences.",
          "Read the right panel as the ladder travelled: 0.75 climbing × 10 twice (7.5, then 75) and sliding ÷ 10 once (0.075 — the leading zero drawn as the guard at the border). The digits ride the ladder unchanged; the places do the multiplying.",
          "Use the bottom strip as the two-part discipline on one card: FORM (3 × 2 = 6; one place + one place = two places → 0.06) and SIGNATURE ('small × small must be smaller — 0.06, not 0.6'). The form computes; the signature proves; a decimal answer is only trusted when both agree.",
        ],
      },
      exercise: {
        title: "Exercise — Anchored, shifted, signed",
        task: "Part one: total the float in columns (4.20 + 12.50 + 31.30) with the estimate first and the reverse check after. Part two: shift 0.75 up two rungs and down one (× 100, then ÷ 10), naming the landing places. Part three: by form and signature — 0.3 × 0.2 and 0.75 ÷ 0.05 — state the unsigned work, the point's placement, and the size sentence that proves it.",
        hint: "Float: ≈ 48; columns: tenths 2+5+3 = 10 (carry), ones 4+2+1+1 = 8, tens 3 → 48.00; reverse 48.00 − 31.30 = 16.70 = 4.20 + 12.50. Shifts: 0.75 × 100 = 75 (two rungs: tenths → tens); 75 ÷ 10 = 7.5 (one rung down). Form: 3 × 2 = 6, two places → 0.06 ('small of small'); 75 ÷ 5 = 15 ('five-pences in 75p').",
        solution: [
          "The float: estimate ≈ 4 + 13 + 31 = 48. Columns, points stacked: hundredths 0 + 0 + 0 = 0; tenths 2 + 5 + 3 = 10 — write 0, carry 1; ones 4 + 2 + 1 + 1 = 8; tens 3. Total 48.00. Reverse: 48.00 − 31.30 = 16.70, and 16.70 = 4.20 + 12.50 ✓ — the total is proved.",
          "The shifts: 0.75 × 100 — two rungs up: the 7 climbs from tenths through ones to tens; the 5 from hundredths through tenths to ones: 75. Then 75 ÷ 10 — one rung down: 7.5 (the 7 returns to ones, the 5 to tenths). Digits identical throughout; only the places travelled — the ladder IS × 10.",
          "Form and signature: 0.3 × 0.2 — form: unsigned 3 × 2 = 6; places: one + one = two → 0.06. Signature: 'a small part of a small part must be smaller than both — 0.06, not 0.6.' 0.75 ÷ 0.05 — form: shift both points two right (the balance move): 75 ÷ 5 = 15. Signature: 'five-pence pieces in seventy-five pence: fifteen — more coins than pennies, as small denominations always are.' Both answers trusted: form computed, signature agreed.",
        ],
      },
    },
  ],

  terminology: [
    ["Decimal", "A number written with the point: places below one in power-of-ten costume — 0.75 is 75/100."],
    ["Decimal point", "The family boundary: wholes to the left, parts to the right — and the unbreakable anchor of + and − (point under point)."],
    ["Tenths", "The first place right of the point: each worth 1/10 — the ten-pence piece's place."],
    ["Hundredths", "The second place right: each worth 1/100 — the penny's place."],
    ["Thousandths", "The third place right: each worth 1/1000 — where petrol prices and exact measurements live."],
    ["Trailing zero", "A zero after the last non-zero digit (12.50): holds the place for alignment, adds no amount."],
    ["Leading zero", "The zero before the point (0.75) or guarding a leftward shift (0.075): written always, preventing slips."],
    ["Alignment rule", "Points stacked vertically before any column work — the places then align themselves."],
    ["Point-shift", "× 10, 100, 1000 move digits left (point right); ÷ moves them right — the ladder travelled, digits unchanged."],
    ["Place-count rule", "Decimal ×: unsigned product, then as many decimal places as the factors had combined (0.3 × 0.2 = 0.06)."],
    ["Balance move", "Decimal ÷: shift the divisor's point to a whole number, moving the dividend's the same way — 0.75 ÷ 0.05 = 75 ÷ 5."],
    ["Size signature", "The estimate that guards decimal points: small × small is smaller; dividing by a number under one enlarges."],
    ["Wardrobe switch", "The same amount as fraction, decimal and money: 3/4 = 0.75 = 75p — read at sight, switched by multiply-both."],
    ["Sight pairs", "The fluent kit: 1/2 = 0.5; 1/4 = 0.25; 3/4 = 0.75; 1/5 = 0.2; 1/10 = 0.1; 1/100 = 0.01."],
    ["Costume trap", "12.5 (twelve and a half) vs 12.50 (twelve pounds fifty): speech writes two places for pence — the zero holds the tenths (12.05)."],
    ["Pence bridge", "100 pence = 1 pound: the hundred-pence conversion that makes money a decimal system."],
  ],

};
