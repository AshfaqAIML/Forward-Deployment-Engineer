# FDE versus Software Engineer: Product Code versus Site Code

> **A1-C03-L02 · A1 — Chapter: FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Contrast product engineering goals with FDE goals: scale versus time-to-value
- Say who owns site code after the FDE leaves, and how fixes hand back to product
- Decide when to pull in a product software engineer instead of building locally

The last lesson sorted what an FDE ships into five families; this one asks who else ships things, and how the same need looks different in their hands. The nearest neighbour is the product software engineer — the SWE. The syllabus frames the contrast in one line: product software engineers build for thousands of users, FDEs build once for one customer environment. This lesson works that contrast into the first two columns of the role comparison matrix you will complete over the chapter, and it does so honestly, because the chapter's stated reason for existing matters here: clear role boundaries prevent both career confusion and on-the-job scope errors — on-the-job scope errors being the moment you build the wrong thing for the wrong audience, and career confusion being the moment you train for one job expecting another. The objective, as the syllabus states it: learners will be able to explain how FDE work differs from product software engineering. The outcome: learners complete the SWE column of the comparison matrix with accurate contrasts — and the exercise at the end of this lesson is exactly that.

> **ℹ Note** — The one sentence to carry with you: the product SWE optimises for scale — one piece of code that serves thousands of customers and must be maintainable for years; the FDE optimises for time-to-value — the shortest safe path to working software at one site, with the quality bar set by that site and the handover built in. Product code lives on a roadmap; site code lives with the customer.

First concept: product engineering. Product engineering is the discipline of building software for many users at once — the product team's code runs for every customer of the company, so every change is multiplied by thousands. Its three goals, exactly as the syllabus lists them under this topic, are scale, maintainability and roadmaps. Scale: one feature must behave identically across every deployment, so generality is designed in from the first line. Maintainability: code the team will still be changing in three years, written to standards — reviewed, tested, documented — because the cost of unmaintainable code is paid by every future engineer. Roadmaps: work is sequenced quarters ahead, traded off against other features, and shipped in releases. Two terms of this trade live here. Technical debt is the accumulated cost of shortcuts: choices that were fast yesterday and are expensive every day after — product teams manage debt deliberately, paying it down in dedicated work, because they own the code forever. Generalisation is the product's core motion: taking something that worked for one customer and making it work for all of them — one site's fix becomes every site's feature.

Second concept: site-specific engineering — the FDE's side of the street. The FDE builds once, for one customer environment, under one deadline that is usually Thursday. The goal that governs everything is time-to-value: the elapsed time between a customer need and working software in their environment that they can operate. Time-to-value is measured in days and weeks, not quarters, because the pilot review does not move. The quality bar is set accordingly — and this is the sentence to get right: the bar is not 'lower than product', it is 'different from product'. Site code must be correct for this site's data, safe to operate, tested enough to trust on the customer's records, and documented for handover — but it does not need to generalise to environments it will never meet. The Meridian mapping fix is the canonical example: an alias for a renamed header, staged in test, demoed on real files, handed to Priya's change process. It would be over-engineered as product code (one customer's header names) and it would be negligent as product code (no test matrix across environments); as site code it is exactly right, because its scope is one site and its life is documented.

Now the syllabus's own demonstration, worked in full: compare a product team's six-month feature cycle with an FDE's two-week site solution for the same need. The need is real — it is the Meridian template rename. On the Tuesday of the case day, a header changed in the operations team's template, and the field mapping silently broke. Two teams could respond, and both did, at their own tempo:

*The same need through two engines: six-month feature cycle versus two-week site solution*

|  | Product feature (six-month cycle) | Site solution (two weeks end-to-end) |
| --- | --- | --- |
| The need | Field mapping that survives template changes — for every customer, forever | The Meridian import must land clean fields on Thursday's pilot review |
| Week 1–4 | Problem framing across customers; design doc for header-resilient mapping; review meetings; competing roadmap items traded off | Day 1: root cause isolated on real files (the case day's midday). The mapping alias is staged in the test environment the same day |
| Week 5–12 | Implementation behind a flag; unit and integration tests across environments; documentation; accessibility and security review | Customer's change process runs in parallel: Priya reviews the template change through the bank's process — the fix waits on the site's governance, not on engineering |
| Week 13–20 | Beta with a handful of customers; feedback cycles; fixes; migration notes for every existing deployment | Friday's weekly re-run validates every file since last Tuesday on real records — the site's own evidence, not a beta |
| Week 21–24 | Staged rollout in percentages; monitoring; rollback plans; support training; announcement | Handover: the runbook entry for the import job, the header-warning check owned by Priya's team, the fix documented in the engagement record |
| Who it serves | Every customer who ever renames a template — including ones not yet signed | One bank, one pilot, one Thursday |
| What it costs to change later | Designed for it: the feature is on the roadmap, tested, and owned | Documented and bounded: if Meridian's needs change, the site artefacts change with them — and the general need is written up for product |

Read the last row twice, because it carries the third concept: ownership models — who owns the code when the FDE flies home. Product code is owned by the product team: they review it, extend it, and carry it on their on-call rota. Site code is owned by the customer, with the FDE's pod on call for the engagement. That asymmetry creates the two obligations that close the loop. Handback to product: when a site fix reveals a general need — and a header that breaks a mapping is a general need — the FDE writes it up (reproduction, evidence, the site's workaround) and hands it to product as a roadmap candidate; that write-up is how one customer's pain becomes every customer's feature, and it is the FDE's main channel of influence on the product. Handover to the customer: when the engagement ends, every artefact from lesson one — fix, configuration, runbook, findings, enablement — must be operable by the named owners without the FDE, which is why the deliverable families were built the way they were.

That ownership line is also where the chapter's second application lives: deciding when to pull in a product SWE instead of building locally. The case day already staged this decision twice, so take it from the record. The snapshot connector — the component that would read the loan archive if the access request ever lands — is product territory: it ships to every deployment, it is tested by the product team, and Marcus is its engineer. The right move was exactly what the case day did: book an hour with Marcus, bounded, with a fallback plan (the archive snapshot) — not write a one-off connector inside the bank, which would duplicate product work the company has already paid for and leave unmaintained site code behind. The decision rules, in table form:

*When to pull in a product SWE instead of building locally*

| Signal in the request | Who builds it | Why |
| --- | --- | --- |
| Many customers will need it, or it touches product internals (connectors, model behaviour, core UI) | Product SWE — pull them in, bounded, with the site evidence | The work will be maintained for years by the product team; building it locally creates a fork nobody owns |
| One site, one deadline, built from the product's existing surfaces (settings, mappings, APIs, queries) | FDE locally | Time-to-value is days; product's cycle is quarters; the artefact is bounded by the site's scope |
| The need is a gap in the product that keeps reappearing across sites | Product, after the FDE writes it up from the sites | The write-up is the handback: reproduction, evidence, workaround. One site's fix becomes every site's feature through generalisation |
| The customer asks for something outside the agreed scope | Neither, yet — it goes to the scope conversation first | Building it silently is the scope error this chapter exists to prevent; the next lesson handles how to say it |

One more topic completes the syllabus's list, and it is the one learners ask about most: career movement between the two roles. The door swings both ways, and the skills overlap enough that each crossing is a real path, not a restart. SWE to FDE: engineers who want customer contact, faster loops and visible impact move into forward deployment; they arrive with strong code discipline and usually need the communication and consulting half (Course A2's territory). FDE to SWE: FDEs who want depth, ownership of a system and a calmer cadence move into product; they arrive with customer instinct, breadth and scar tissue from real deployments, and usually need the testing-and-review discipline that product life demands. What does not transfer automatically is the frame: an FDE who joins a product team must learn to spend a month on a design doc, and an SDE who joins a pod must learn to ship in a week with the customer watching — each thinks the other is doing it wrong for about a quarter, and then the perspective sticks.

> **⚠ Common mistakes at the FDE–SWE boundary** — Common mistakes at the FDE–SWE boundary — each one ends careers or engagements. (1) Building product work locally: duplicating a connector or core feature on site because product is slow this quarter — you leave a fork nobody maintains, and product still builds theirs. (2) Demanding product standards of site work: six weeks of test matrices for a mapping alias that one bank needs on Thursday — over-engineering misses the review and wastes the engagement. (3) The opposite sin, shipping sloppy site code: no test on real records, no runbook, no handover — 'fast' that the customer pays for in incidents. (4) Skipping the write-up: fixing the site and never telling product, so the same pain is rediscovered at the next customer; the handback is one page and it is the FDE's loudest voice. (5) Treating scope as the customer's problem: quietly building whatever is asked until the engagement is an unscoped software shop — the boundary is stated out loud, in writing, at kickoff and at every change. (6) Career confusion in both directions: expecting an FDE role to be a product role with travel, or a product role to be FDE work with a codebase — read the two columns of the matrix before choosing either path.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: fill the FDE and SWE columns of the role comparison matrix with goals, cadence and quality bars. The matrix is the chapter's running artefact: five criteria rows down the side, a column per role; today you fill two columns, and the next lesson completes the matrix with the data scientist and consultant columns. The five rows: primary goal, working cadence, quality bar, code ownership, path in (career movement). Fill the FDE column from everything chapters one and two taught you, and the SWE column from this lesson — then check yourself against the model below.

---

### Exercise

Draw the role comparison matrix with rows for goal, cadence, quality bar, code ownership and career movement. Fill the FDE column and the SWE column, in your own words, one short phrase per cell. Every cell in the SWE column must be a true contrast, not a copy of the FDE cell.

> **Hint** — Anchor each row on a number or a named artefact: cadence in days-versus-quarters; the quality bar in terms of what the code must survive (one site's real records, or every environment for years); ownership in terms of who is on call when it breaks at 02:00. If a cell would be true of both roles, it is not a contrast yet — sharpen it.

> **Worked solution** — A model two-column fill. SWE — primary goal: scale; one feature serving thousands of customers, designed to generalise. Cadence: the six-month feature cycle — design, review, beta, staged rollout; quarters, set by the roadmap. Quality bar: maintainable for years — reviewed, tested across environments, documented to product standards, because the team owns it forever. Code ownership: the product team, with review, releases and on-call; technical debt is managed deliberately. Career movement in: from FDE — bring customer instinct and deployment scar tissue; learn the design-doc month and the test discipline. FDE — primary goal: time-to-value at a single site; the shortest safe path to working software the customer can operate. Cadence: days to weeks — the two-week site solution including the customer's own change process; set by the pilot review, not the roadmap. Quality bar: correct and safe for this site — tested on the customer's real records, bounded by the site's scope, documented for handover; never sloppy, never over-built. Code ownership: the customer with the pod on call for the engagement; fixes that reveal general needs hand back to product as one-page write-ups. Career movement in: from SWE — bring code discipline; learn the communication half: demos, findings decks, expectation-setting. If your cells name the artefacts (the mapping alias versus the header-resilience feature; the runbook versus the release process), the columns are right.

Revision — the six points to keep. First: product engineering optimises for scale — maintainability and roadmaps; site-specific engineering optimises for time-to-value at one site. Second: the quality bars differ in direction, not height: product code must generalise and last years; site code must be correct, safe and handed over — both are disciplines. Third: the same need runs through two engines — the six-month feature cycle and the two-week site solution — and choosing the engine is an engineering decision, not a mood. Fourth: ownership models — product owns product code forever; the customer owns site code with the pod on call, and the write-up hands general needs back to product. Fifth: pull in a product SWE when the work is product territory or many customers will need it; build locally when it is one site built from existing surfaces; take everything else to the scope conversation. Sixth: career movement runs both ways, and each crossing carries its own gap to close.

The FDE connection — where this boundary is used after this lesson. Basic applications, already within reach: in every programme project that follows, decide out loud which engine you are using — course exercises are site work (build, test on the given data, hand over documented), and that decision should appear in your project README; keep the two-column matrix in your portfolio notes and re-score it after Schools C and G. Advanced applications, for later in the programme and the job: the integration and platform courses (Schools C, D, G) teach the surfaces an FDE builds on, which sharpens the build-local line; the capstone's mid-engagement requirement changes are the scope conversation under pressure; and on real engagements the write-up habit is what turns one customer's pain into the next release — the FDE who ships a fix and files the one-pager is remembered at the product review, which is the quietest career accelerator in this profession.

---

## Knowledge check

**Q1. What does each side optimise for?**

   A. Both optimise for maintainability; FDEs just do it faster
✓ B. The product SWE optimises for scale — code that serves thousands and lasts years; the FDE optimises for time-to-value — the shortest safe path to working software at one site
   C. FDEs optimise for code quality, product SWEs for speed
   D. Product SWEs optimise for customer contact, FDEs for code

*Answer: B. Scale versus time-to-value is the axis of the whole lesson: one feature multiplied across every customer, versus one solution working at one site by Thursday. The quality bars differ in direction — generalisation versus handover — not in height.*

**Q2. The Meridian template rename exposed a general need. What is the correct handback to product?**

   A. Silently fix the site and move on — the product team will find it eventually
✓ B. A one-page write-up: reproduction, evidence, the site's workaround — filed as a roadmap candidate, while the site fix keeps the pilot alive
   C. Escalate to the customer's board so they pressure the vendor
   D. Refuse to fix the site until product ships the general feature

*Answer: B. The write-up is the FDE's main channel of influence on the product: one customer's pain becomes every customer's feature through generalisation. The site still needs the two-week solution now — both engines run in parallel.*

**Q3. A request lands: 'read the loan archive and build us a connector into it.' When do you pull in a product SWE instead of building locally?**

   A. Always build locally — FDEs are faster
   B. Never build locally — connectors are too hard for FDEs
✓ C. When it is product territory — ships to every deployment, touches product internals, or many customers will need it; book the product engineer with a bounded ask and a fallback, as the case day did with Marcus and the snapshot connector
   D. Only when the customer offers to pay extra

*Answer: C. Building product work locally duplicates work the company has already paid for and leaves an unmaintained fork. The bounded ask plus a fallback plan keeps time-to-value moving while the work lands with the team that owns it forever.*
