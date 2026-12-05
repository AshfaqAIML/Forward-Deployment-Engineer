// Course 2 (fm) — Module 2 Chapter 3 content, part A: meta, objectives,
// familiar example, Lesson 1 (the repeat verb; the array picture;
// commutative and associative laws; one the identity; zero the annihilator).
// Arithmetic in scripts/fm_m2_math_check.py (products, tables, arrays).

module.exports = {

  meta: {
    course: "Foundation Mathematics",
    courseId: "Course 2 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Basic Arithmetic",
    chapter: "Multiplication",
    coverTitle: "Multiplication",
    coverMeta: [
      "Module 2 — Basic Arithmetic · Chapter 3 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-2 — now the join, compressed and repeated",
      "Date: 3 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 2 · Foundation Mathematics — Module 2, Chapter 3: Multiplication · FDE Academy",
    intro: {
      para: "Ben's third week opens with the stall's most powerful verb. Multiplication is the join REPEATED: 6 crates of 24 rolls is 24 + 24 + 24 + 24 + 24 + 24, compressed to 6 × 24 = 144 — and the compression is not convenience but strength: the trader who can multiply prices every order, scales every recipe, and squares every area moves through work the adder cannot reach. Module 1 met the repeat verb as a story cue; this chapter masters it: the array picture that makes the times-tables visible, the laws it shares with addition (and the two identities addition never had), the full column method for two-digit and three-digit multipliers, and the head-strategies — doubling, halving, distributing — that make the stall's everyday products a glance.",
      para2: "The stakes scale up deliberately. A single price is a product (7 rolls at 0.85); a batch is a product (2.5 kg at 3.20 — Module 1's decimal work, now with the method behind it); the week's flour is a chain (5 batches at 2.5 kg at 3.20); and the stall's first break-even sketch arrives as a product family: 144 rolls at 0.85 against costs of 96 — the multiplication and subtraction working together that the business module will formalise. Ben's own arc turns a corner here: the boy who feared the columns finds the tables becoming landmarks — and landmarks, Amara says, are what make a trader.",
      para3: "Three lessons carry the chapter. Lesson 1 names the verb and its structure: factors and product, the array, the laws (commutative and associative, shared with the join), and the two special numbers — one the identity, zero the annihilator. Lesson 2 masters the columns: the one-digit method with carries, the two-digit method built from partial products, three-digit multipliers, and money products with the point placed by counting. Lesson 3 builds the head-strategies — doubling chains, the distributive trick, the times-tables as a landmark map — and runs the chapter's chains into the stall's first break-even sketch.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The vocabulary of the repeat — factor, product, array, partial product, the distributive law — is the language of every price, batch, area and scale the working world computes.",
    workedIntro: "The worked examples run Ben's pricing week: a morning order priced three ways (array, columns, head), the batch cost as a decimal product, and the break-even sketch that asks the stall's first real business question — how many rolls must sell to cover the day?",
  },

  objectivesIntro: "By the end of this chapter, you should be able to do all of the following. Read the list now, read it again when you finish, and be honest about any line that still feels shaky.",

  objectives: [
    "Name the parts of a product: factors and product — and read 6 × 24 aloud in story words ('six groups of twenty-four').",
    "Draw the array picture: 6 × 24 as 6 rows of 24 — and use it to SEE the commutative law (turn the array: 24 × 6).",
    "State and use the commutative law for multiplication: 6 × 24 = 24 × 6 — and choose the friendlier order.",
    "State and use the associative law: (2 × 3) × 4 = 2 × (3 × 4) — regrouping to make easy products (× 25 as × 100 ÷ 4).",
    "Say what one and zero do: one the identity (7 × 1 = 7), zero the annihilator (7 × 0 = 0) — and why zero must annihilate (empty groups).",
    "Multiply multi-digit by one-digit in columns: position by position, carries written, 6 × 24 = 144 with the carry spoken.",
    "Build the two-digit method from partial products: 34 × 26 = (34 × 6) + (34 × 20) = 204 + 680 = 884.",
    "Work three-digit multipliers as extended partial products, with the zero rows placed honestly.",
    "Multiply money and decimals: the unsigned product, then the point placed by counting places — 2.5 × 3.20 = 8.00, checked by size.",
    "Use the head-strategies: doubling chains (× 8 as three doublings), the distributive trick (6 × 99 = 600 − 6), and halving-doubling (12 × 35 = 6 × 70).",
    "Know the times-tables to 10 × 10 as landmarks — and rebuild any shaky one from the easy ones (7 × 8 from 7 × 4 doubled).",
    "Run the chapter's chains: order, batch, break-even sketch — products feeding joins and removes on named lines.",
  ],

  familiar: {
    paras: [
      "The supplier's order form, Wednesday. Six crates of flour, each crate baking 24 rolls' worth. Ben writes the total as a join — 24 + 24 + 24 + 24 + 24 + 24 — counts the six 24s, and Amara nods: 'That is 6 × 24. The join, repeated — and the shorthand is the skill.' She draws it as an array, six rows of twenty-four dots, and Ben SEES the product for the first time: the rectangle of dots IS the amount, the rows ARE the crates, and the count-by-rows (six twenties-four) and the count-by-columns (twenty-four sixes) walk the same rectangle in two directions — 144 both ways, the commutative law as a physical fact.",
      "Then she prices the morning: 7 rolls at 0.85 each. The product 7 × 0.85 runs in Ben's head by the new tricks — 0.85 doubled is 1.70, doubled again 3.40, and once more 6.80; plus one more 0.85: 7.65 — three doublings and an add, no page, no calculator. Amara's nod is the chapter's thesis: the tables and the tricks are not schoolroom relics but the trader's speed — the difference between quoting a price in a breath and reaching for a machine while the customer waits.",
      "And the week's real question arrives as a product family. The day's bake: 144 rolls. The price: 0.85. The costs: flour and fuel, 96.00 for the day. Does the day pay? The takings are 144 × 0.85 — a product; the profit is takings minus costs — a remove; and the break-even question ('how many rolls cover the 96?') is a division waiting to happen (Chapter 4's cliffhanger, previewed honestly). Ben writes the three lines, named, and the stall's first business sketch stands on the page — the repeat verb, joining the module's chains.",
    ],
    transition: "We begin with the verb's anatomy: the factors, the array that makes them visible, and the laws the array cannot hide.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The repeat verb: factors, arrays, and the laws",
      paras: [
        "This lesson names the compression. You meet the parts of a product (factors, product), the ARRAY — the rectangle of dots that makes every product visible and every law physical — the two laws multiplication shares with addition (commutative, associative), and the two special numbers addition never had: one the identity, zero the annihilator, each with its picture and its proof.",
      ],
      concepts: [
        {
          term: "The repeat verb — factors and product",
          what: "Multiplication REPEATS equal groups: 6 × 24 = 144 — six groups of twenty-four, the join compressed. The numbers being multiplied are the FACTORS (6 and 24); the result is the PRODUCT (144); the sentence reads 'six times twenty-four' or, better for the picture, 'six GROUPS OF twenty-four.' The compression is honest: 6 × 24 and 24 + 24 + 24 + 24 + 24 + 24 are the same amount by definition, and the product is what the join becomes when the addends are equal — which is why Chapter 1's associative law will transfer (repeated joins regroup freely).",
          why: "Because naming the structure (equal groups, compressed) tells the learner WHEN the verb applies: the story must say 'equal' — six IDENTICAL crates, a price PER item, a rate PER hour. Unequal groups do not compress (24 + 31 + 24 cannot be a product — no single factor repeats), and the equal-groups test is the story-cue the chapter's word problems run on. The factor-product grammar also feeds the module: Chapter 4's division asks 'given the product and one factor, find the other' — the exact mirror of Chapter 2's missing addend.",
          where: "Price × quantity on every invoice; rate × time on every wage; batches, trays, crates; areas (length × width — Module 1 Chapter 7's squares, now with the method); every scale and every recipe.",
          connects: "Chapter 1's join, compressed (the associative law is the compression's engine); Chapter 4's division is this verb's mirror; Module 1 Chapter 2 met the story cues ('each crate holds') — here the verb gets its full craft.",
          how: "Read five products in groups-of language: 6 × 24 — 'six groups of twenty-four: 144.' 7 × 0.85 — 'seven eighty-fives: 595 pence, 5.95.' 12 × 12 — 'twelve twelves: 144' (the square that closes the tables). 9 × 6 — 'nine sixes: 54.' 25 × 4 — 'twenty-five fours: 100' (the friendly pair). Then expand one product to its join and back: 4 × 13 = 13 + 13 + 13 + 13 = 52 — the compression seen from both sides.",
        },
        {
          term: "The array — the product made visible",
          what: "The ARRAY is the product's picture: 6 × 24 drawn as 6 rows of 24 dots — a rectangle whose dot-count IS the product. The array makes everything visible at once: the rows are the groups (count 24, six times); the COLUMNS are the commutative law (count 6, twenty-four times — the same rectangle turned); the row-splits are the distributive law (a row of 24 as 20 + 4: six 20s and six 4s — 120 + 24 = 144, the partial products of Lesson 2 drawn as rectangles); and the doubling tricks are geometric (two arrays side by side: the × 2 as a rectangle twice as long).",
          why: "Because multiplication's rules are all AREA facts, and the array is the area drawn: the commutative law is a rectangle turned on its side (6 × 24 and 24 × 6 are the same rectangle — of course they agree); the distributive law is a rectangle cut into strips (6 × (20 + 4) is a 6 × 20 strip plus a 6 × 4 strip — of course they add); the associative law is three-dimensional for three factors (2 × 3 × 4 as a box: slice it either way). The beginner who sees the array once stops asking 'why does the rule work?' — the rule is a picture of dots, and pictures do not lie.",
          where: "Tiled floors, printed pages, pixel screens (Course 1's 1920 × 1080 — an array of pixels); crate stacking; every 'rows of' story; the times-tables grid itself — which IS an array of arrays.",
          connects: "Module 1 Chapter 7's areas (m² as length × width — the array with metre-squares); Lesson 2's partial products are array strips; the times-table landmark map (Lesson 3) is the array learned by heart.",
          how: "Draw the 6 × 24 array once, on paper or in the mind: six rows of twenty-four. Count by rows (six 24s: 144), then turn the page and count by columns (twenty-four 6s: 144). Then cut a row into 20 + 4 and count the strips: six 20s (120) and six 4s (24), joined 144 — the distributive law, drawn before it is named. One drawing, three laws visible.",
        },
        {
          term: "The laws — commutative and associative, again",
          what: "Multiplication shares addition's two freedoms. COMMUTATIVE: 6 × 24 = 24 × 6 — the array turned; the factors swap and the product stands. The working face: choose the friendlier order — 24 × 6 invites '20 sixes and 4 sixes' (120 + 24), while 6 × 24 invites the same by rows; in the head, × 7 after a number is often easier than × 7 before it (5 × 7 vs 7 × 5 — the landmark map decides). ASSOCIATIVE: (2 × 3) × 4 = 2 × (3 × 4) = 24 — three factors group any way. The working face is the re-pairing trick: × 25 as '× 100, then ÷ 4' (16 × 25 = 1,600 ÷ 4 = 400); × 15 as '× 10, plus half' (12 × 15 = 120 + 60 = 180); × 8 as 'three doublings' (7 × 8: 14, 28, 56).",
          why: "Because the laws are the licence for every head-trick in Lesson 3: re-pairing, halving-doubling, the × 25 shortcut — each is a regrouping the associative law makes legal, exactly as Chapter 1's laws licensed the friendly order and the running total. And the comparison with subtraction is instructive: the remove has NO commutative freedom, but the repeat does — because the array turns while the number-line walk does not. The laws are also the machine's arithmetic: multiplication's commutativity is why 2 × 3 and 3 × 2 share a circuit (Course 1's hardware, living this chapter).",
          where: "Re-pairing awkward factors (× 25, × 15, × 50); choosing the friendly order in the head; the distributive law's partial products (Lesson 2) rest on the associative structure.",
          connects: "Chapter 1's laws, met again in the repeat costume (the join's freedoms transferred); Lesson 2's column method is the distributive law — the array strips, worked in writing; Chapter 4's division inherits the mirror (division is NOT commutative — the mirror is directional, like subtraction).",
          how: "Use each law once, the regrouping spoken: commutative — 25 × 4 × 7 reordered as (25 × 4) × 7 = 100 × 7 = 700 (the friendly pair first). Associative — 16 × 25 = 16 × (100 ÷ 4) = (16 × 100) ÷ 4 = 400, or the halving-doubling road: 16 × 25 = 8 × 50 = 4 × 100 = 400 (two halvings, two doublings, the product standing still). Say the licence: 'the factors may reorder and regroup; the product does not care.'",
        },
        {
          term: "One and zero — the identity and the annihilator",
          what: "Multiplication has TWO special numbers where addition had one. ONE is the identity: 7 × 1 = 7 — one group of seven is seven; seven groups of one is seven (seven single rolls). The array: one row of seven, or seven rows of one — either way, seven dots. ZERO is the annihilator: 7 × 0 = 0, and 0 × 7 = 0 — zero groups of seven is NO groups, which is nothing; seven groups of zero is seven empty trays, still nothing. The picture is the array with an empty side: zero rows, or zero columns — either way, an empty page, zero dots.",
          why: "Because zero's role CHANGES between the operations, and the change confuses beginners: for addition zero was harmless (the identity — adding nothing), for multiplication it is destructive (the annihilator — multiplying by nothing MAKES nothing). The array explains the difference better than any rule: addition's zero is an empty row JOINED to a pile (the pile stands); multiplication's zero is the pile REPEATED zero times (no repetition happens — there is nothing there). The annihilator also powers the place-value system: 407 × 1 keeps each digit in place, and the zero in 407 annihilates the tens contribution — the placeholder's two jobs, unified. And the caution flag: division by zero is NOT this chapter's business but is coming (Chapter 4's forbidden wall) — zero as a factor annihilates; zero as a divisor is undefined. Different jobs, same digit.",
          where: "The identity: unit prices (1 roll at 0.85 IS 0.85), unit rates, the 1-row arrays. The annihilator: empty batches, zero quantities on order lines (a zero-quantity line contributes nothing to the total), the placeholder zeros of place value.",
          connects: "Chapter 1's identity zero (harmless there) — the contrast teaches both; Module 1 Chapter 1's placeholder zero (407 — the annihilator at work inside the number); Chapter 4's division-by-zero wall, flagged early.",
          how: "Run the four sentences with their arrays: 7 × 1 = 7 ('one group: just the seven'); 1 × 7 = 7 ('seven single rolls'); 7 × 0 = 0 ('no groups at all: nothing'); 0 × 7 = 0 ('seven empty trays: still nothing'). Then the trap test: what does 0 × 0 make? Zero — no groups of nothing. And the place-value echo: 407 = 4 × 100 + 0 × 10 + 7 — 'the zero annihilates the tens, and the 7 keeps its place.'",
        },
      ],
      figure: {
        file: "fm_m2_ch3_fig1_array.png",
        caption: "Figure 2.7 — The repeat verb and its array: 6 × 24 as six rows of twenty-four (144 dots, the product made visible); the commutative law as the array turned (24 × 6, the same rectangle); the distributive law as the strip-cut (6 × (20 + 4): the 6 × 20 strip and the 6 × 4 strip, 120 + 24); and the two special numbers — one row of seven (identity) and the empty array (annihilator).",
        reading: [
          "Reading the picture: the centre is the 6 × 24 array — six rows of dots, the count IS the product, the rows ARE the groups. The label beneath: '6 groups of 24 — the join, compressed.' The turn-arrow beside it rotates the array: twenty-four columns of six, the same rectangle, the same 144 — the commutative law as a physical fact, no memorisation involved.",
          "Read the strip-cut as the chapter's method preview: the array cut into a 6 × 20 block and a 6 × 4 block — the two partial products 120 and 24 shaded differently, joined to 144. Lesson 2's column method is exactly this cut, worked in writing; the array shows why it must work (a rectangle's area is the sum of its strips).",
          "Use the bottom panels as the two special numbers, drawn: seven dots in one row (7 × 1: the identity — the group just stands) and the empty frame (7 × 0: no groups, or seven empty trays — either way, zero dots). The caption: 'zero joined is harmless; zero repeated is nothing' — the digit's two jobs, told apart.",
        ],
      },
      exercise: {
        title: "Exercise — The verb, the array, the laws",
        task: "Part one: expand 4 × 13 to its join and back, and say the equal-groups test aloud. Part two: use each law once, spoken — 25 × 4 × 7 by the friendly pair; 16 × 25 by halving-doubling. Part three: the four special-number sentences with their arrays, and the place-value echo for 407.",
        hint: "4 × 13 = 13 + 13 + 13 + 13 = 52 — equal groups only: unequal groups do not compress. Friendly pair: (25 × 4) × 7 = 100 × 7 = 700. Halving-doubling: 16 × 25 = 8 × 50 = 4 × 100 = 400. Special: 7 × 1 = 7; 1 × 7 = 7; 7 × 0 = 0; 0 × 7 = 0. Echo: 407 = 4 × 100 + 0 × 10 + 7.",
        solution: [
          "The expansion: 4 × 13 is four groups of 13 — the join 13 + 13 + 13 + 13 = 52 — and the product is the compression of that join. The equal-groups test, aloud: 'the story must say EQUAL — identical crates, a price per item. Unequal addends (24 + 31 + 24) cannot compress: no single factor repeats.'",
          "The laws: commutative pairing — 25 × 4 × 7: pair the 25 and 4 first (25 × 4 = 100), then × 7 = 700; the factors reordered, the product standing. Associative halving-doubling — 16 × 25: halve the 16, double the 25 (8 × 50), again (4 × 100): 400 — two regroupings, the licence spoken: 'the factors may regroup; the product does not care.'",
          "The special numbers: 7 × 1 = 7 (one group: the seven stands — one row of seven dots); 1 × 7 = 7 (seven single rolls); 7 × 0 = 0 (no groups: nothing); 0 × 7 = 0 (seven empty trays: still nothing). The echo: 407 = 4 × 100 + 0 × 10 + 7 — the zero ANNIHILATES the tens contribution while holding the place: the placeholder's job is the annihilator's job, inside the number.",
        ],
      },
    },
  ],

};
