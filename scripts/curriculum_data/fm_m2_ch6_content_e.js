// Course 2 (fm) — Module 2 Chapter 6 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard — the atoms, the sieve, the trees — tested from classifying to sieving to reading recipes. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Classify by the factor count, factors listed: 23, 27, 29, 33.", hint: "23: {1, 23} — prime. 27: {1, 3, 9, 27} — composite (3³). 29: {1, 29} — prime. 33: {1, 3, 11, 33} — composite (3 × 11)." },
      { q: "B2. The edges: why is 1 neither? Why is 0 excluded? Say the uniqueness experiment in one line.", hint: "1: exactly one factor (1 and itself coincide). 0: every number divides it — an endless list. Experiment: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — recipes without end; the exclusion keeps one recipe per number." },
      { q: "B3. At sight, the thirties: 31, 32, 33, 34, 35, 36, 37, 38, 39 — which are prime?", hint: "31: survives 2, 3, 5 — prime. 32: even. 33: digit sum 6. 34: even. 35: ends 5. 36: even. 37: survives — prime. 38: even. 39: digit sum 12. Two primes: 31 and 37." },
    ],
    intermediate: [
      { q: "I1. Test to the root, candidates said: 97 and 119 — verdicts with factors found.", hint: "97: √97 ≈ 9.8 — candidates 2, 3, 5, 7: all reject (97 odd; digit sum 16; ends 7; 97 = 7 × 13 + 6): PRIME. 119: √119 ≈ 10.9 — candidates 2, 3, 5, 7: 119 ÷ 7 = 17 ✓: composite, 7 × 17." },
      { q: "I2. Grow 90's tree two ways — both to prime leaves — and write the recipe with exponents, rebuild checked.", hint: "Way 1: 90 = 9 × 10 → 3 × 3 × 2 × 5. Way 2: 90 = 2 × 45 → 2 × 9 × 5 → 2 × 3 × 3 × 5. Recipe: 2 × 3² × 5. Rebuild: 2 × 9 × 5 = 90 ✓." },
      { q: "I3. The recipe readings on 72 = 2³ × 3²: is it a square (and what would make it one)? Does 24 divide it (24 = 2³ × 3 — atoms checked)?", hint: "72: the 2s are three-deep — not a square; × 2 makes 144 = 2⁴ × 3² ✓. 24 = 2³ × 3: its atoms (three 2s, one 3) all sit inside 72's recipe ✓ — 24 divides 72 (72 = 24 × 3)." },
    ],
    challenging: [
      { q: "C1. The trap collection: 91, 143, 221 — full tests to the root, factors found; then the moral of the traps in one sentence.", hint: "91: candidates 2, 3, 5, 7 — the 7 strikes: 7 × 13. 143: candidates 2, 3, 5, 7, 11 — the 11 strikes: 11 × 13. 221: candidates 2, 3, 5, 7, 11, 13 — the 13 strikes: 13 × 17. Moral: the test is not done until the candidates reach the square root — each trap hides at the LAST candidate." },
      { q: "C2. The recipe engine: 60 = 2² × 3 × 5 and 72 = 2³ × 3². Compute GCD(60, 72) and LCM(60, 72) from the recipes (lowest and highest counts), check the seesaw, and read whether 60 divides 72 (or 72 divides 60) — atoms said.", hint: "GCD: 2² × 3 = 12 (the 5 belongs to 60 alone). LCM: 2³ × 3² × 5 = 360. Seesaw: 12 × 360 = 4,320 = 60 × 72 ✓. Neither divides the other: 72 needs three 2s (60 has two); 60 needs a 5 (72 has none).", },
      { q: "C3. Essay: the atoms and the security of the modern world. Connect the Fundamental Theorem (one recipe per number) to the asymmetry that encryption relies on (multiplying primes is easy; finding the recipe of an enormous product is hard), and the stopping rule to why small numbers are easy but big ones are not; end with the chapter's sentence: 'every number is a unique recipe of atoms — and the world's locks are built on the recipes being hard to read.'", hint: "Uniqueness means the recipe EXISTS and is findable in principle; the test's stopping rule means small numbers fall quickly (candidates to √n); but √n grows with n, and for products of enormous primes the root is still enormous — the candidates are as many as the stars. Multiplication: one page. Factorisation: the world's computers for longer than the universe's age. The sentence closes it." },
    ],
  },

  revision: [
    "A prime has exactly TWO factors — 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 — the atoms of arithmetic.",
    "A composite has three or more factors — breakable into a product: 4, 6, 8, 9, 10, 12 — the molecules.",
    "The class is a COUNT, not a feeling: list the factors, count them, the class is settled.",
    "1 is the loner: exactly one factor — neither prime nor composite; its exclusion protects uniqueness (one recipe per number).",
    "0 is excluded: every number divides it — an endless factor list; the classification runs from 2 upward.",
    "2 is the ONLY even prime: 'even and above 2' means composite at a glance — parity and primality intersect exactly once.",
    "At-sight sorting under 30: three glances (even? ends-5? digit-sum-3?) — the survivors are the primes.",
    "The primality test: divide by each PRIME candidate up to √n — any clean division: composite; none: prime.",
    "Primes only as candidates: a composite candidate's prime factors were tested earlier — testing 4 after 2 re-tests 2's work.",
    "The stopping rule: factor pairs mirror — any factor above √n has a partner below. The lower half is the whole story.",
    "The 91 trap: 91 = 7 × 13, caught at the LAST candidate under √91 — the test must run all the way to the root.",
    "The sieve of Eratosthenes: circle each next unmarked, strike its multiples; stop when the prime's square exceeds the limit — to 50: stop at 7 (11² = 121 > 50); seventeen primes to 60.",
    "The confession: every composite has a prime factor at most its square root — composites confess a small prime; primes have nothing to confess.",
    "The factor tree: split until every leaf is prime — any way down, the same leaves: 60 = 2² × 3 × 5, however grown.",
    "The Fundamental Theorem: every number above 1 has EXACTLY ONE prime recipe (order aside) — existence (trees complete) and uniqueness (same leaves).",
    "The recipe readings: a square's atoms all pair (36 = 2² × 3², root 2 × 3 = 6); divisibility is atom containment (12's atoms sit inside 60's).",
    "The tools re-run: GCD = shared atoms at LOWEST counts; LCM = all atoms at HIGHEST — GCD(60, 72) = 12, LCM = 360 — and the seesaw holds: 12 × 360 = 4,320 = 60 × 72.",
    "The modern world's lock: multiplying primes is easy and unique; reading the recipe of an enormous product is (as far as anyone knows) hard — the asymmetry encryption stands on.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): the atoms are the data world's checksums and keys — hash functions are built to behave like one-way recipes (easy to compute, infeasible to invert), and the FDE's data pipelines shard and bucket by prime counts to avoid collision patterns (a hash table sized to a prime distributes more evenly than one sized to a composite — the atoms' fingerprints again). The GCD/LCM engine from recipes is the scheduler's tool at scale (job cadences that re-align), and the stopping rule is the engineer's complexity instinct: 'the candidates only run to the root' is why primality is cheap for small numbers and the foundation of cost for enormous ones.",
    "Programming: primality and factorisation are the classic algorithms — the sieve is among the oldest programs ever written (and still the fastest way to find ALL primes to a limit), the stopping rule is the naive test's complexity bound, and the Miller-Rabin tests of production cryptography are the stopping rule's descendants wearing probability. RSA is this chapter at industrial scale: multiply two enormous primes (easy), publish the product, and the private key is the recipe nobody can read — Course 1's security chapter, now with the mathematics underneath it.",
    "Data work: prime bucket counts for hash tables and sharded queues (the even-distribution property), coprime strides for sampling without collision (the LCM at work: strides sharing no factor never land on the same row until the full product), and the factor structures of timestamps (60 = 2² × 3 × 5 — why minutes and seconds compose so many ways). The at-sight tests are the data-quality glances: the column that should be all-prime IDs, checked by sieving in memory.",
    "AI: the field's randomness is seeded and hashed through prime arithmetic (the reproducibility of every experiment rests on it), and the batching/clocking structures of training loops re-align on LCMs (the warmup and decay cycles of Chapter 5's note). The encryption that protects model weights and API keys in transit is the chapter's deepest export — the asymmetry that lets two parties who have never met share a secret, because recipes of enormous products are hard to read.",
    "Your next step in this module: Chapter 7 — Order of Operations (BODMAS). The atoms return to the operations: the traffic law that runs all four verbs in one line — brackets, orders (the exponents this chapter used in its recipes), division and multiplication, addition and subtraction. Module 1 met the law; this module's version earns it — every rule the chapters have taught, under one mnemonic, with the worked practice that makes it reflex.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "By the count: 23 — {1, 23}: two factors: PRIME. 27 — {1, 3, 9, 27}: four: COMPOSITE (27 = 3 × 9 = 3³ — the first odd cube). 29 — {1, 29}: PRIME. 33 — {1, 3, 11, 33}: four: COMPOSITE (3 × 11).",
        "Two primes, two composites — and every verdict from the count, not the look: 27 'feels' prime-ish (no small factor leaps out) but the count says composite, 3³.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "1 is neither: its factor list is {1} — exactly ONE factor, and the prime definition demands two (1 and itself, which for the number 1 are the same entry). The loner breaks nothing and builds by repetition (Chapter 3's identity).",
        "0 is excluded: every whole number divides 0 (5 × 0 = 0, 7 × 0 = 0...) — an endless factor list, and the counting classification breaks. The classification runs from 2 upward.",
        "The uniqueness experiment, one line: if 1 were prime, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3... — recipes without end, and the atoms would stop being atoms; the exclusion is the Fundamental Theorem's fine print.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The thirties, at sight: 31 — odd, ends 1, digit sum 4: survives the three glances: PRIME. 32 — even: composite. 33 — digit sum 6 (divisible by 3): composite. 34 — even. 35 — ends 5. 36 — even. 37 — odd, ends 7, digit sum 10: survives: PRIME. 38 — even. 39 — digit sum 12: composite.",
        "Two primes in the thirties (31 and 37), every composite killed by one glance — and the boundary note: the kit's three glances settle everything under 30 outright, and the thirties too (no 7-multiple composites under 40: 49 is the first).",
      ],
    },
    {
      ref: "I1",
      answer: [
        "97: √97 ≈ 9.8 — candidates 2, 3, 5, 7: odd (2 rejects); digit sum 16 (3 rejects); ends 7 (5 rejects); 97 ÷ 7 = 13 r 6 (7 rejects): no candidate divides — PRIME. (And 97 is the largest two-digit prime — the last of its kind.)",
        "119: √119 ≈ 10.9 — candidates 2, 3, 5, 7: odd; digit sum 11; ends 9; 119 ÷ 7 = 17 ✓ — COMPOSITE, 7 × 17. The last candidate again: like 91 and 143, the factor hides at the root's edge.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Way one: 90 = 9 × 10 → 9 = 3 × 3, 10 = 2 × 5 → leaves 3, 3, 2, 5. Way two: 90 = 2 × 45 → 45 = 9 × 5 → 9 = 3 × 3 → leaves 2, 3, 3, 5. Same atoms, order aside — the Fundamental Theorem demonstrated by hand.",
        "The recipe, exponented: 90 = 2 × 3² × 5. The rebuild: 2 × 9 × 5 = 90 ✓ — the receipt. (And the reading: 90 is not a square — the 2 and the 5 stand alone; 90 × 2 × 5 = 900 = 30², the pairing multiplier.)",
      ],
    },
    {
      ref: "I3",
      answer: [
        "72 = 2³ × 3² — the square question: the 3s pair (3²), the 2s are three-deep (a pair and a single standing): NOT a square. The pairing multiplier: one more 2 → 144 = 2⁴ × 3² ✓, and √144 = 2² × 3 = 12 — the half-recipe, the root.",
        "The divisibility: 24 = 2³ × 3 — its atoms (three 2s, one 3) all sit inside 72's recipe (three 2s present, two 3s present): 24 DIVIDES 72 — 72 = 24 × 3 ✓. Containment, read at a glance: no division performed.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "91: √91 ≈ 9.5 — candidates 2, 3, 5, 7: odd; digit sum 10; ends 1; 91 ÷ 7 = 13 ✓ — COMPOSITE: 7 × 13.",
        "143: √143 ≈ 12 — candidates 2, 3, 5, 7, 11: odd; digit sum 8; ends 3; 143 ÷ 7 = 20 r 3; 143 ÷ 11 = 13 ✓ — COMPOSITE: 11 × 13.",
        "221: √221 ≈ 14.9 — candidates 2, 3, 5, 7, 11, 13: odd; digit sum 5; ends 1; 221 ÷ 7 = 31 r 4; 221 ÷ 11 = 20 r 1; 221 ÷ 13 = 17 ✓ — COMPOSITE: 13 × 17. The moral, one sentence: each trap hides at the LAST candidate under the root — the test is not done until the candidates reach the square root, and no 'feeling' substitutes for the final division.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The recipes: 60 = 2² × 3 × 5; 72 = 2³ × 3². GCD — shared atoms at LOWEST counts: 2² (both have at least two 2s), 3¹ (both have at least one 3), and the 5 belongs to 60 alone (count 0 in 72): GCD = 2² × 3 = 12.",
        "LCM — all atoms at HIGHEST counts: 2³ (from 72), 3² (from 72), 5¹ (from 60): LCM = 2³ × 3² × 5 = 360. Seesaw: GCD × LCM = 12 × 360 = 4,320 = 60 × 72 ✓ — the atoms' low and high counts together hold exactly the product's atoms.",
        "The mutual divisibility: neither divides the other — 72 needs three 2s and 60 has only two (72 ∤ 60... the clean statement: 72's atoms do not sit inside 60's — the third 2 is missing); 60 needs a 5 and 72 has none (60's atoms do not sit inside 72's). Containment fails both ways — the recipes say it without a single division.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The theorem's role: uniqueness guarantees that every number above 1 has exactly one prime recipe — the recipe EXISTS (trees complete) and is UNIQUE (same leaves). Existence means factorisation is always possible in principle; uniqueness means the answer, once found, is THE answer.",
        "The asymmetry: multiplying two primes is one page of Chapter 3's craft (the partial products, joined) — and the recipe of the product, unread, is just a big number. Reading it requires finding the atoms, and the stopping rule says the candidates run to the root: for small numbers that is nothing (97: four candidates), but for a product of two 300-digit primes the root is astronomically large and the candidates with it — as far as anyone knows, no shortcut exists. Easy one way, infeasible the other: the asymmetry.",
        "The lock: publish the product (the public key), keep the primes (the private key) — anyone can lock (multiply), only the key-holder can unlock (factor). Every secure website visit, every encrypted message, every signed transaction runs on this: Course 1's RSA handshake is this chapter at industrial scale — the atoms, guarding the modern world.",
        "The sentence, and the chapter closed: every number is a unique recipe of atoms — one recipe per number, findable by trees, readable by containment — and the world's locks are built on the recipes being hard to read. The learner who has grown the trees and met the traps owns both halves: the mathematics and its deepest application.",
      ],
    },
  ],

};
