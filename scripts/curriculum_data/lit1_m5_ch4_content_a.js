// Course 1 (lit1) — Module 5 Chapter 7 content, part A.
// Chapter: "Understanding Web Addresses (URLs)" (Module 5 —
// Understanding the Internet). Chapter 4 of 8 — the address read, the checklist built.
// Arithmetic in scripts/lit1_m5_math_check.py (parts=3; checklist=6).
// Source of truth: school_a_lit1_syllabus.js — Module 2 chapter 4's
// URL and trust subtopics + the padlock-trap special-attention note.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "Understanding Web Addresses (URLs)",
    coverTitle: "Understanding Web Addresses (URLs)",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 4 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 3's window and shelf; Chapter 1's roads",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 4: Understanding web addresses (URLs) · FDE Academy",
    intro: {
      para: "Chapter 3 furnished the window and taught the family to find shops deliberately. But finding is not trusting, and this chapter teaches the difference — the skill the whole course has been walking toward and the one Module 6's safety half will build on. Two tools carry it: the address, read part by part (every web address is a short sentence about where you are — who owns the shop, what kind of line you are talking over, which aisle you are standing in), and the checklist, run before believing (six plain questions that turn 'is this site trustworthy?' from a feeling into a procedure).",
      para: "The chapter's most important correction is the padlock. Beginners are told 'look for the padlock', and the honest meaning gets lost in the telling: the padlock promises a private line between you and the shop — nothing more. Scammers buy private lines too; the trick page asking for your password can be padlocked from top to bottom. The syllabus flags this as a trap to be named explicitly, and this chapter names it on page one of the lesson: the padlock is about privacy, the checklist is about honesty, and confusing the two is how careful people get taken.",
      para2: "The other correction is quieter: professional-looking is not professional. A clean uniform does not prove honest scales — the market-stall likeness the course keeps using — and on the internet the uniform is cheap: layouts are copied, logos are drawn, confidence is staged. What cannot be staged so easily is the small, checkable furniture of honesty: a named writer, a real date, sources for the numbers, an address with no tricks in it. The checklist reads the furniture, not the costume — and the family that reads furniture stops being impressed by paint.",
      para3: "Three lessons carry the chapter. Lesson 1 reads the address: the envelope type (https and the padlock's honest meaning), the shop's name (the domain — where the lookalike tricks live), and the aisles inside (the path), assembled into the one reading habit: name, then envelope, then aisle. Lesson 2 builds the checklist: six questions in order — who wrote this, when, what is the source, how is it written, any wild claims, any urgency — and the two-source check that outranks them all. Lesson 3 walks the judgement in the wild: a lookalike encounter refused calmly, trust understood as a scale the family keeps (the shelf, the provisional, the refused), and the road ahead — where this chapter's calm procedure becomes the safety module's full discipline.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The address's parts — scheme, domain, path — and the checklist's vocabulary — source, provenance, urgency, the two-source check — are the working words of every trust decision from now on, and the safety module will use them without re-teaching.",
    workedIntro: "The worked examples run the tools until they are boring: one address read aloud into its parts; one surprising claim checked against a second source and written up in three sentences; and the lookalike shop met, read, and refused — the trick seen through in under a minute.",
  },

  objectives: [
    "Read any web address part by part — the envelope type (https://), the shop's name (the domain), the aisles inside (the path) — and say what each part is for.",
    "State the padlock's honest meaning exactly: it promises a private line (privacy), never an honest shopkeeper (trust) — and explain why scammers use padlocks too.",
    "Read a domain name slowly and deliberately: the shop's name before the ending, the ending as the neighbourhood — and spot the three lookalike tells (the digit standing in for a letter, the extra hyphen, the wrong ending).",
    "Run the trust checklist's six questions in order: who wrote this and why; when; what is the source; how is it written; any wild claims; any urgency.",
    "Apply the ten-minute rule to urgency — real institutions survive ten minutes; invented emergencies do not — and refuse to be hurried by a page.",
    "Perform the two-source check on any surprising claim: one more search, a second tab, the facts compared — and write the three-sentence verdict.",
    "Keep trust as a scale, not a switch: the family's shelf (earned), the provisional (unchecked), and the refused (failed the checklist) — and move shops between the levels by evidence, not by feelings.",
  ],

  familiar: {
    paras: [
      "Walk the market town one more time, because it holds both of this chapter's tools. The town's shops have addresses on painted boards: the street, the number, the name. Reading the board is a skill so old nobody calls it one — but notice what a good reader does: they read the shop's NAME first (is this the baker the family knows, or a new shop with a similar board?), then the street (the right part of town?), then the number. A stranger's board saying 'THE BAKERY' in gold letters, on a street one letter away from the family baker's, with the number styled exactly like the original's — that is a board to read slowly, and the gold letters argue for nothing.",
      "Now the shop itself, entered. The honest shop shows its furniture without being asked: the owner's name on a card by the till, the prices dated (this week's, not three years old), the scales with their stamp from the town's inspector, the walls with nothing to hide. The dishonest shop shows a costume instead: fresh paint, big letters, a queue of paid standers-in, and a bell that rings 'today only, last day, decide now' — pressure dressed as news. The good shopper reads furniture, ignores costumes, and walks out of rooms where the bell will not stop.",
      "And the town's oldest rule, held by everyone: one source settles nothing. The claim that the mill's flour is the cheapest in the county is checked at the second mill, not believed at the first. Nobody in the town feels paranoid saying so; it is simply how belief is earned — a claim goes in with a source and comes out with two. The internet is this town, at speed and scale, and this chapter is the shopping skill, taught properly at last.",
    ],
    transition: "We begin with the board: the address, read part by part, because everything else on the page can lie about where you are.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The address, read part by part",
      paras: [
        "Every web address is a short sentence, and it is the one sentence on the page that cannot be redecorated. The page's paint can promise anything; the address says where you actually are. This lesson reads the sentence in its three parts — the envelope type, the shop's name, the aisles inside — and builds the chapter's first habit: read the name, then the envelope, then the aisle, before anything else on the page is believed.",
      ],
      concepts: [
        {
          term: "The envelope type: https, and the padlock's honest meaning",
          what: "The address's first part — the letters before the colon, https:// — names the envelope your conversation with the shop will travel in. The 's' stands for a private line: whatever you and the shop exchange (the page coming to you, the password going from you) travels wrapped, unreadable to the rooms it passes through. Browsers draw the padlock beside it, and the padlock means exactly this and exactly this much: the line is private. It does not mean the shop is honest, registered, safe, or even a real shop — it means nobody eavesdrops on the conversation, whatever the conversation turns out to be.",
          why: "Because the beginner's taught reflex — 'look for the padlock' — becomes the scammer's favourite costume. Trick pages buy private lines exactly like real shops do (the certificate system verifies a domain's ownership, not a shop's honesty), so the fake 'security check' page arrives padlocked, uniformed, and convincing. The syllabus flags this as the trap to name explicitly, and naming it changes behaviour in both directions: the padlock stops being over-trusted (a padlocked stranger is still a stranger), and it starts being correctly valued (never type a password into an UNpadlocked page — the missing line is disqualifying). The line is necessary, never sufficient: that is the honest sentence.",
          how: "Read the envelope as one fact among the checklist's many, and say it precisely. Present on a page asking for secrets: fine — one requirement met; the other six questions still run. Present on a page you reached by typed address from the family's shelf: the ordinary case, no drama. Missing on any page asking for a password or payment: leave — whatever the page says about itself, a naked envelope asking for secrets is the loudest warning an address can carry. The padlock never argues FOR a shop; the missing padlock argues against one.",
          where: "Every address, every day — read in one glance once the habit holds.",
          connects: "Chapter 1's agreed language named the envelope type in passing; here it gets its honest meaning. And the distinction (privacy, not honesty) is the safety module's foundation-stone: its whole phishing lesson stands on the sentence 'the padlock means the line, never the shopkeeper'.",
        },
        {
          term: "The shop's name: the domain, read slowly",
          what: "After the envelope comes the name — the domain, the part that says whose shop this is: www.example.com, the academy's own example style. It has two pieces worth naming: the ending (.com, .org, a country's code — the neighbourhood the shop stands in) and the name proper (the shop itself). The reading discipline is deliberate: read the NAME, slowly, left to right, before anything on the page is believed — because the name is the one thing that tells you whether this is the shop you meant or a shop dressed as it.",
          why: "Because the name is where the tricks live, and the tricks are cheap. The digit standing in for a letter (paypa1 wearing paypal's clothes); the extra hyphen (secure-paypal-login.com — no real shop needs three hyphens to say its name); the wrong ending (a .net where the shop you know is a .com); the rider tacked on (paypal.com.verify-account.example — the true name is the last part, and the last part is not the shop you meant). Every one of these is spotted by the same move: read the name slowly and ask 'is this exactly the shop I meant?' — the question takes five seconds and answers itself.",
          how: "Build the reading habit on the family's known shops first, where the truth is known. Read the bank's address aloud, part by part. Read the course's own address. Then read the trick versions on paper (this chapter's exercises show them): each one, spotted and named — the digit, the hyphen, the ending, the rider. The habit that stays: known shops get reached by typed address or bookmark (Chapter 3's two-bars rule — never by searching their name, which is where the fakes advertise), and any NEW shop gets its name read slowly before its page gets read at all.",
          where: "Every page, every message, every search result — the name is the first thing read and the last thing trusted.",
          connects: "Chapter 3's two-bars rule and shelf are the discipline's stable form (the bookmark holds the true name); the lookalike tells here are the checklist's fastest question; and Lesson 3 walks the full encounter, refused.",
        },
        {
          term: "The aisles inside: the path",
          what: "After the name comes the path — the part beginning with slashes: /school-a/lessons. It says where in the shop this page sits: which department, which shelf, which document. Deep paths are normal and good (the academy's lessons live inside school-a inside the site — that is a building with floors, not a warning sign). Paths can also be long strings of random-looking code — the shop's plumbing, harmless — and they can be disguised: a frightening or official-looking path bolted onto a name that is wrong. The rule survives all three cases: the path tells you the aisle; the name tells you the shop; read the name first.",
          why: "Beginners over-read paths in both directions. Some fear every deep path ('this address looks complicated — danger'), refusing honest shops because their sites have floors. Others under-read the disguise ('the path says account-verification, so this must be the verification page') — when the path was written by whoever owns the (wrong) name, and it can say anything the trickster likes. The path is the aisle, not the shopkeeper: a forged sign inside a forged shop is still a forged shop, and the name settles it.",
          how: "Read the path last, and read it for meaning, not length: school-a/lessons says the lessons aisle of the school-a department; /account/login on the family's true bank address is the honest login aisle (reached by bookmark or typed address, per Chapter 2); /account/login on a name with a trick in it is the trickster's set dressing — the name already refused the shop. One habit covers everything: the name decides; the path describes.",
          where: "Every deep link, every shared page, every 'just click this' message from anywhere.",
          connects: "Chapter 7's email is where disguised paths arrive most often (the link in a message); Lesson 2's checklist and the ten-minute rule handle the pressure those pages carry; and the syllabus's worked example reads a full academy address aloud — this concept's exercise.",
        },
        {
          term: "The whole address, in one habit: name, envelope, aisle",
          what: "Put the three parts together and the reading habit has a fixed order: the NAME first (is this exactly the shop I meant?), the ENVELOPE second (does the conversation get a private line — and what is that worth here? not honesty, privacy), the AISLE third (where in the shop am I?). Five seconds, in that order, run before the page's contents are believed — and run twice as slowly whenever money, passwords, or personal details are about to move.",
          why: "Because the order matters mechanically: the name is the part that can be faked most profitably, so it is read first and read hardest; the envelope is the part that is easy to check but easy to over-trust, so it is read with its honest meaning attached; the aisle is context, read last. A reader who checks the padlock first (the taught reflex) gets the least informative part first and the con's favourite costume upfront. The order — name, envelope, aisle — is the chapter's first habit because it is the cheapest correct one.",
          how: "Practise on paper, then live. Paper: the exercises' addresses, read aloud, parts named, tricks spotted (the digit, the hyphen, the ending, the rider, the noise). Live: one real address a day, read in order, narrated once — 'name: exactly the shop I meant; envelope: private line, fine; aisle: the recipes' — and the narration stops being needed within the week. Then the escalation rule: any page about to receive a password or payment gets the slow reading, out loud if the family is watching, every time, forever.",
          where: "Every page from today; every checkout; every login; every link from any message.",
          connects: "Lesson 2's checklist is the habit's continuation (the address read, the page judged); Chapter 3's shelf is where the verdict gets stored; and the whole reading is Module 3's read-before-clicking discipline, returned at internet scale.",
        },
      ],
      figure: {
        file: "lit1_m5_ch4_fig1_url.png",
        caption: "Figure 5.7 — Anatomy of a web address: the envelope type (https — the private line), the shop's name (the domain — the part to read slowly), and the aisles inside (the path) — each part's meaning, and each part's trick, named.",
        reading: [
          "Reading the picture: one address, cut into its three parts and labelled. The envelope type (teal) — https — promises the private line and nothing else; its honest meaning is spelled out beside it (privacy, never honesty — scammers buy private lines too). The shop's name (orange) — the domain — is THE part to read slowly: the neighbourhood ending, then the name proper, because the digit-for-a-letter, the extra hyphen, the wrong ending, and the bolted-on rider all live here. The aisles (ink) — the path — say where in the shop the page sits: deep paths are normal; disguised paths are set dressing on whatever shop the name already decided.",
          "Read the three panels below the address as the habit's rules: the envelope never argues for a shop (a missing padlock argues against one); the name is read left to right with the ending named as the neighbourhood; the path is read for meaning, not length. The bottom line is the habit's order — name, envelope, aisle — with the escalation rule attached: money, passwords, or personal details get the slow reading, every time.",
          "Use the picture as the chapter's first drill sheet: cover the labels, read the address raw, name the parts, spot the tricks (the exercises' fakes, marked here in words). Every part you can name without the book is a trick that cannot dress itself up in front of you.",
        ],
      },
      exercise: {
        title: "Exercise — The address, read aloud into its parts",
        task: "Read this address aloud, part by part, and say what each part is for: https://www.academy-example.org/library/beginners/lesson-1. Then read these three and name each trick: (a) paypa1.com/secure-login; (b) secure-bank-login.example-verify.net/account; (c) www.shop.example.com deals.click-here-today.biz. Finish with the habit's order, in one sentence.",
        hint: "Envelope, name (ending then name proper), aisle. The tricks: the digit '1' standing in for the letter 'l'; a long frightening costume on a name that is not the bank's; two names in one line — the true shop is the last part, and it is not the shop the first part promised.",
        solution: [
          "The reading, part by part: the envelope — https:// — this conversation travels a private line (privacy promised; honesty not addressed). The name — www.academy-example.org — the ending .org is the neighbourhood, the name is academy-example: read slowly, it says exactly whose shop this is. The aisle — /library/beginners/lesson-1 — the library department, the beginners shelf, lesson one: a building with floors, normal and good. Nothing in this address is disguised.",
          "The tricks, named: (a) paypa1 — the digit '1' standing in for the letter 'l': a different name, whatever the page's paint says; a different shop. (b) secure-bank-login.example-verify.net — the true name (the part before the first single slash's neighbourhood) is example-verify.net, not the family's bank: a frightening costume (secure, bank, login, verify) bolted onto a name the bank does not own. (c) two names in one line: www.shop.example.com deals.click-here-today.biz — the true name is the ending, click-here-today.biz; everything before it is dressing. The name is read last-ish and slowest on purpose.",
          "The habit's order, one sentence: read the name (is this exactly the shop I meant?), then the envelope (a private line — necessary, never sufficient), then the aisle (where in the shop) — and slow down for money, passwords, or personal details, every time.",
        ],
      },
    },
  ],

};
