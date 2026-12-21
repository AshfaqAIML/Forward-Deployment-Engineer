# Where FDEs Sit: Org Charts, Teams and Triggering Conditions

> **A1-C01-L03 · A1 — Chapter: Defining the Forward Deployed Engineer Role and Its Origins**
> **Guided time: 30 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Explain where FDE teams sit in AI companies — under sales, product or services — and what each placement optimises for
- Distinguish the three team shapes: pods, theatres and overlay teams
- Name the deployment triggers — the signals that trigger FDE staffing — and describe the typical team size and seniority mix

This is a compact lesson with a practical purpose: by the end you will be able to explain where FDE teams sit in AI companies and when they are deployed — look at a company and say where its FDE team reports, what shape it takes, and what conditions would make that company staff an FDE on a deal at all. That skill matters sooner than you think — job postings describe the work, but the org chart describes what the company actually optimises for, and interviewers notice candidates who can read it. The lesson closes the chapter: Lesson 1 defined the role, Lesson 2 traced its history, and this lesson places it on the map of a real company.

> **ℹ Note** — The one sentence to carry with you: an FDE team can report into sales, product or services — each placement changes what the team is measured on; the team's shape (pod, theatre or overlay) follows from how customers are grouped; and companies staff FDEs when a deal's value can only be proven on the customer's own ground. Read the reporting line before you read the job title.

First tool: the org chart — the diagram of who reports to whom in a company. This lesson's first concept is organisational placement: which part of the company an FDE team reports into. Where a team sits on that chart decides its incentives, and incentives decide daily life. Two boundary terms fix the map before we place anyone. Pre-sales is everything that happens before the contract is signed: discovery calls, demos, proofs of value on the customer's data. Post-sales is everything after: delivery, integration, adoption, support. FDEs live on both sides of that line — which is exactly why their reporting line varies more than any other engineering role's.

*The three organisational homes for FDE teams*

| Placement | Typical emphasis | What the team is measured on |
| --- | --- | --- |
| Under sales (revenue organisation) | Pre-sales: demos, proofs of value, technical deal support; FDEs embedded in deal teams | Deals won, sales velocity, proof-of-value success rate |
| Under product (or product engineering) | The feedback loop: FDEs as the product's field sensors, carrying customer reality into the roadmap | Product improvements shipped from field learning; deployment friction reduced |
| Under services (professional services) | Post-sales delivery: multi-month integrations, configurations, enablement at customers | Delivery quality, customer adoption, renewal and reference-ability |

None of the three placements is wrong; each one tells you what the company sells. A company whose product needs to be seen working on the customer's own data before anyone signs tends to park FDEs near sales. A company racing to harden a young product tends to park them near product, so every deployment teaches the roadmap. A company selling large transformations parks them in services, alongside consultants. Same role, three optimisations — and a practical reading rule for you: the placement tells you whether your success will be measured in deals, in product learning, or in delivered engagements.

Second topic: team shapes. A pod is a small team — typically two to five people — that owns one customer or one engagement end to end: an FDE or two, often with a product manager, designer or engineer attached for the length of the deployment. A theatre is the enterprise-sales word for a region — Americas, EMEA, Asia-Pacific — and FDE groups organised by theatre stay close to regional customers and their working hours. An overlay team is a team that cuts across the solid lines of the org chart: FDEs sit inside deal teams and delivery teams day to day (dotted line), but report to a central FDE lead who owns standards, hiring and the career path (solid line). Overlays are common because FDE work is inherently cross-functional — the role touches sales, product and services in the same week.

*The three team shapes compared*

| Shape | What it is | When a company uses it |
| --- | --- | --- |
| Pod | A small cross-functional team owning one customer or engagement end to end | High-stakes individual deployments — one pod, one customer, one outcome |
| Theatre | FDE groups aligned to sales regions (Americas, EMEA, APAC) | Many customers spread across time zones; closeness and coverage matter |
| Overlay team | FDEs dotted-line into deal and delivery teams, solid-line to a central FDE lead | Cross-functional work that must still keep one standard, one hiring bar, one career path |

Third topic: deployment triggers — the signals that make a company staff FDEs, whether spinning up the whole function or putting one engineer on a particular deal. Watch for these six: an enterprise deal that cannot close without a proof of value on the customer's own data; a product so integration-heavy that its value appears only once connected to the customer's systems; pilots that keep stalling in the gap between demo and production; a strategic lighthouse customer whose requirements deserve to shape the product; a churn risk on an account that needs on-site rescue; and — the AI-age classic — a product whose demo is easy but whose production use is hard. When two or more of these appear together, companies stop asking whether to staff FDEs and start asking how many.

*Trigger signals and the staffing response*

| Signal | What it looks like | The response |
| --- | --- | --- |
| Deal needs a proof of value | The buyer says 'show it working on our data, then we sign' | An FDE joins the deal team pre-sales |
| Integration-heavy product | Value appears only after the product is connected to existing systems | FDEs run the integration work post-sales |
| Pilots stalling | Demos go well, production use never starts | FDEs embedded to close the last mile |
| Lighthouse customer | One flagship customer's needs should shape the roadmap | A senior FDE pod owns the account |
| Churn risk | An existing customer is failing and may leave | On-site rescue deployment |
| Easy demo, hard production | The AI pattern: brilliant in the demo, unproven on real cases | FDEs build the evaluation and earn trust on site |

Fourth topic, briefly: team size and seniority mix. Young companies run FDE functions of two to five people, nearly all senior — site work demands engineers who can operate alone with a customer, a deadline and no one to escalate to. As the company scales, the team grows into tens, organised into pods or theatres, and the mix widens: a lead per pod, senior FDEs on the hardest deployments, mid-level engineers on repeatable ones, and finally juniors — but only once mentoring structures exist, because an unsupported junior on a customer site is a risk to the customer, not just to the junior. A teaching heuristic you may reuse (state it as a heuristic): one FDE per two to three active engagements, more when integrations dominate, fewer when configurations do.

The demonstration for this lesson is the syllabus's own example: annotate an org chart from a case study to mark where an FDE pod reports and which teams it touches. Here is the case — Northbridge AI, a mid-size document-AI company (a teaching case, not a real firm):

*Northbridge AI — org chart (teaching case), with the FDE annotation*

| Line | Reports to | The FDE annotation |
| --- | --- | --- |
| CEO | — | — |
| Chief Revenue Officer (sales) | CEO | Touched: the pod runs proofs of value for enterprise deals (pre-sales) |
| VP Engineering (product) | CEO | Home: the FDE pod reports here — field learning feeds the roadmap weekly |
| VP Customer Success (post-sales) | CEO | Touched: handover, adoption and renewal after go-live |
| FDE pod (3 engineers) | VP Engineering | The annotation: solid line up to product; dotted lines to sales and customer success; arrows out to the customer's own teams |

Read the annotation the way you will read real charts: the solid line says what Northbridge optimises for (product learning from deployments); the dotted lines say how the pod's week actually splits (pre-sales proofs with sales, handovers with customer success); and the arrows leaving the chart say where the work happens — at the customer. One mark on a chart, three sentences of meaning. That is the whole skill.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: mark two AI company org charts with FDE placement and defend each choice in one written paragraph. The annotated org charts with a short justification note are the lesson's outcome. The two profiles:

*Two AI companies to annotate (teaching profiles)*

| Company A — 'Sales-led GTM' | Company B — 'Product-led, R&D-centric' |
| --- | --- |
| Sells a customer-support AI to large enterprises | Builds a developer-facing AI platform |
| Deals stall without proofs of value on the buyer's own tickets | Enterprises adopt the platform but struggle to integrate it |
| Org: CEO → CRO (large sales org) and CTO (small product org); customer success under the CRO | Org: CEO → CTO (large engineering org) and a small sales team; a nascent professional-services arm |
| Chief complaint from the board: 'great product, deals too slow' | Chief complaint from the board: 'customers sign but stall in integration' |

---

### Exercise

For Company A and Company B: mark on each org chart where the FDE function should sit (solid line), which teams it touches (dotted lines), and the shape it should take first (pod, theatre or overlay). Then write your one-paragraph defence for each choice — the paragraph is the lesson's outcome.

> **Hint** — Follow the trigger signals, then the measurement. Company A's bottleneck is conversion (pre-sales proofs); Company B's is integration in production (post-sales). Ask what each placement would make the team optimise.

> **Worked solution** — Company A: place the FDE function under the CRO, pre-sales emphasis — pod per major deal, measured on proof-of-value success and deal velocity; the trigger signal is 'cannot close without a proof on our own data'. Defence paragraph: A's deals stall at conversion, so the FDE's leverage is highest before the signature; a small senior pod per strategic deal, dotted-line to product so field learning still reaches the roadmap. Company B: place it under the CTO (or its growing services arm), post-sales emphasis — theatre or overlay shape as the customer count grows, measured on integrations delivered and adoption. Defence paragraph: B's customers sign but stall in integration, so leverage is in delivery; keeping the pod under engineering preserves the field-to-roadmap loop while an overlay structure keeps one standard across accounts. If your paragraphs named the trigger, the placement and the measurement, you have the skill.

> **⚠ Common mistakes** — Common mistakes when reading FDE placements. (1) Reading the title, not the reporting line: an 'FDE' team carrying a sales quota is doing pre-sales engineering; an 'FDE' team billed by the day is a services team — the work may still be excellent, but know which incentives you are joining. (2) Assuming a bigger FDE org means a better product: sometimes it means the product is hard to deploy. (3) Treating the org chart as permanent: placements move as companies grow — the sales-adjacent first FDEs often become a product-adjacent function at scale. (4) Forgetting the customer's own org chart: the same reading skill applies there, and later in this programme you will use it to find your stakeholders on the customer side.

Revision — the five points to keep. First: the org chart shows who reports to whom; the FDE team's line on it decides its incentives. Second: the three homes are sales (pre-sales proofs), product (the field-to-roadmap loop) and services (post-sales delivery) — same role, different optimisation. Third: pre-sales is before the signature, post-sales after; FDEs cross the line, which is why their placement varies. Fourth: the shapes are pod (one customer, end to end), theatre (one region) and overlay (dotted-line into teams, solid-line to an FDE lead). Fifth: companies staff FDEs on the six signals — proofs needed to close, integration-heavy value, stalled pilots, lighthouse customers, churn risk, easy-demo-hard-production — and the teams start small and senior before they grow a mentoring structure.

The FDE connection — where this map is used after this lesson. Basic applications, already within reach: reading a job posting's team context well enough to ask one sharp question in an interview ('does this role report into sales or product, and what is it measured on?'); recognising the six trigger signals in a company's situation; sketching any company's FDE placement on a napkin. Advanced applications, for later in the programme and in the job: proposing when your own company should staff an FDE on a deal instead of a solutions architect; designing the pod shape for a flagship engagement; using the same org-chart reading to map a customer's stakeholders before a first call. The boundary is the usual one: reading the map — today — versus drawing it for a real company, which is what the rest of the programme trains you toward.

---

## Knowledge check

**Q1. An FDE team reports into the sales organisation. What is it most likely measured on?**

   A. Product roadmap improvements
✓ B. Deals won, sales velocity and proof-of-value success
   C. Number of support tickets closed
   D. Lines of code written

*Answer: B. Placement decides incentives: a sales-adjacent FDE team lives pre-sales and is measured on conversion — proofs that help deals close.*

**Q2. What is an overlay team?**

   A. A team that only works on one customer
✓ B. A team that cuts across the org chart — dotted-line into deal and delivery teams, solid-line to its own lead
   C. A regional sales grouping like EMEA
   D. A team of contractors

*Answer: B. Overlay = cross-functional by design: FDEs sit inside other teams' work but keep one reporting line for standards, hiring and career.*

**Q3. Which signal most directly triggers pre-sales FDE staffing on a deal?**

   A. The customer asks for a bulk discount
✓ B. The buyer will only sign after seeing the product work on their own data
   C. The product team wants to refactor the codebase
   D. A support ticket backlog grows

*Answer: B. 'Prove it on our data, then we sign' is the classic pre-sales trigger — a proof of value that only customer-site engineering can run.*


