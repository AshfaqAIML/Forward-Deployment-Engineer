# Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement

> **A1-C03-L01 · A1 — Chapter: FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Name the five FDE deliverable families and say who consumes each one
- Match a customer request to the artefact family that answers it
- Inspect a redacted runbook and identify its audience and maintenance owner

Chapters one and two defined the role and walked its day; this chapter inventories what it actually ships. The two days at Meridian produced things you could point at: a staged mapping fix, a demo, a handover note, a status report. The FDE is judged by those artefacts — the chapter's understanding statement says it plainly: FDEs are judged by artefacts that make customers successful, and the role blends the neighbouring skills of builder, analyst and advisor. This lesson tours the five deliverable families in the syllabus's deliverable taxonomy, and the artefact consumers — who actually reads, runs or maintains each thing an FDE leaves behind. The syllabus's objective for this lesson: learners will be able to name the five FDE deliverable families and describe when each is appropriate. The outcome is a personal artefact you will reuse for the rest of the programme: a one-page deliverable reference sheet with example artefacts.

> **ℹ Note** — The one sentence to carry with you: a deliverable is an artefact the customer can use without the FDE present — if it only works while you are in the room, it is not a deliverable yet, it is a demonstration. The five families are working integrations, configurations, analyses and findings documents, runbooks, and enablement material; every one of them is built for a named consumer who owns it after you leave.

First concept: the deliverable, and the taxonomy that organises them. A deliverable is a concrete artefact, produced on an engagement, that a named person on the customer side can use, operate or read without the FDE standing next to them. That definition has teeth: the demo you ran at 16:00 on Tuesday is not a deliverable — the artefact behind it, the mapping fix now running in the import queue, is. The deliverable taxonomy is the classification of FDE output into five families, and its whole point is the decision it supports: choosing the right artefact for a given customer request — the first of this chapter's real-world applications. Here are the five families, each with its definition, its typical consumer, and a case example:

*The five deliverable families (the deliverable taxonomy)*

| Family | What it is | Typical consumers | Case example |
| --- | --- | --- | --- |
| 1. Working integration | Code or wiring that connects the product to a customer system so data or actions flow between them | The customer's operations team that runs the pipeline daily; the product team if the wiring generalises | The Meridian import fix: the nightly job that moves loan files into the platform now imports clean — the fix is staged in test and goes to the queue |
| 2. Configuration | A settings package that adapts one generic product to one customer's workflow — no new product code, the product bent to the site | The customer's power users and administrators who change it as the workflow changes | A configuration package that adapts a generic AI product to one retailer's workflow: the product's approval thresholds, store categories and exception rules set to match how that retailer actually runs promotions |
| 3. Analysis and findings document | A written investigation: what was asked, what was examined, what was found, what it means, what to do next | Non-technical executives and steering groups who must decide on the basis of it | A findings deck that explains a data investigation to non-technical executives: the nightly import failures, the root cause in the template rename, the fix and its expected effect, told in their language |
| 4. Runbook | A step-by-step operational document that lets the customer's own team run, restart or check a process safely without the FDE | The night-shift operations team who face the failure at 02:00; the ops lead who maintains it | A runbook that lets a customer operations team restart a nightly job safely: checks before, exact restart steps, what to verify after, when to escalate instead |
| 5. Enablement material and training sessions | Docs, walkthroughs and live sessions that transfer the skill of using the system to the people who will live with it | The customer's analysts and new starters; the champions who will train the next wave | The 30-minute walkthrough of the import queue for Priya's team, plus the one-page quick reference pinned in their channel |

Read the third column before the others, because it carries this lesson's second concept: artefact consumers. Every artefact has a named consumer — the person who uses it after the FDE's last day on site — and the consumer is decided before the artefact is built, not discovered after. This is the difference between an artefact that lands and an artefact that decays in a shared drive. Ask two questions at the moment of request: who will use this weekly, and who will maintain it when it breaks? A runbook whose maintenance owner is named in its header survives; a findings document with no named reader gets written, filed and never opened. The Meridian handover note from the case day already worked this way — it named the Singapore podmate as its consumer, so it carried exactly the five things she needed and nothing else.

Now the demonstration, exactly as the syllabus specifies it: inspect a redacted runbook from a logistics deployment and identify its audience and maintenance owner. Here is that runbook, redacted to the teaching skeleton — every runbook worth the name carries these six sections, in this order:

*A redacted runbook from a logistics deployment (teaching reconstruction)*

| Section | Content (redacted) |
| --- | --- |
| Title and purpose | 'Nightly shipment reconciliation — restart procedure.' One line on what the job does: matches the day's dispatch records against carrier confirmations and files the exceptions |
| Audience | 'For: night-shift operations team, [retail client] — the operators who monitor the 01:30 run.' The audience is named in the document, not guessed from context |
| When to use it | 'Use when: the 01:30 run has failed or stalled, and the on-call engineer has confirmed the failure is the known restart-safe class (not a data corruption case — for that, escalate, do not restart)' |
| Steps | Seven numbered steps, each one command or one check: pause the queue, verify the last committed batch, snapshot the log, restart in order, replay the failed window, compare counts, mark the incident. Each step says what 'done' looks like |
| Escalation | 'If any step fails or counts do not match after replay: stop, do not retry, page the ops lead on duty and the FDE on-call rota. Do not improvise a second restart' |
| Maintenance owner | 'Owner: [customer] operations lead, reviewed with the FDE monthly until handover, then quarterly by the ops team.' The maintenance owner is a named role with a review cadence — this line is what keeps the runbook alive |

Inspect it the way the exercise asks: the audience is the night-shift operations team — the people awake at 01:30 when the job fails — and the maintenance owner is the customer's operations lead, who reviews it with the FDE monthly until handover and quarterly after. Note what the runbook does not contain: no architecture history, no explanation of why the design is elegant, no material the operator cannot act on at 02:00. It is written for its consumer in the consumer's situation. That is the pattern to copy: first name the consumer and the moment of use, then write the smallest document that fully serves both.

With the five families and the consumer test in hand, the chapter's first application becomes a table you can actually use in a customer conversation — choosing the right artefact for a given customer request. Requests arrive as sentences; the FDE's job is to hear the artefact family inside the sentence:

*Choosing the right artefact for a given customer request*

| The customer says | The artefact they need | Why |
| --- | --- | --- |
| 'The nightly job failed twice this week and we panic each time' | A runbook (family 4) | They are describing an operational moment without you: the artefact must make that moment safe. A restart procedure with escalation rules is the answer, not more code |
| 'Can the system fit how we run promotions in our stores?' | A configuration package (family 2) | The product already supports the knobs; what the site needs is the settings that match their workflow, plus a note on who changes them when the workflow changes |
| 'Our board wants to know what went wrong with the numbers last month' | A findings document (family 3) | Executives need the story and the recommendation in their language; the investigation happened in the midday, but the deliverable is the written explanation |
| 'The tool never pulls our ticket data in' | A working integration (family 1) | Data must flow between systems; this is wiring work, and it must end running in their environment, tested on their records |
| 'Our analysts won't touch it — they say it's not for them' | Enablement material and a training session (family 5) | The gap is skill and confidence, not software; docs plus a live walkthrough with their own material closes it |

One boundary rule completes the taxonomy, and it is the one the rest of this chapter keeps returning to: scope. Scope is the agreed boundary of what the FDE will and will not build on an engagement. The five families are all inside that boundary; the next lesson is about what happens when a request points outside it (toward the product team), and the lesson after that about setting the boundary out loud with the customer. For now, hold the working rule: an FDE builds artefacts in these five families, names their consumers, and hands them over — the FDE is not a general-purpose software shop, and an engagement that drifts into 'build us whatever we ask' has lost its scope and, soon after, its FDE.

> **⚠ Common mistakes with deliverables** — Common mistakes with deliverables — each one is visible on real engagements. (1) The artefact that only works with the FDE present: a 'fix' that runs on your laptop, a 'runbook' only you can execute, a 'configuration' only you understand. Test: does it work the week after you leave? (2) No named consumer: the findings deck written for 'the business' — a reader who does not exist — instead of the steering group that meets Thursday. (3) The runbook nobody maintains: unowned documents decay; if the maintenance owner is not written into the artefact, it is already dead. (4) Enablement as one giant session: training compressed into a single two-hour marathon is forgotten by Friday; short sessions, real material, a quick-reference artefact that survives. (5) Choosing the artefact by habit — every request answered with code, or every request answered with a deck; the family follows the request, not the FDE's comfort. (6) Treating the demo as the deliverable: the demo is evidence; the deliverable is the thing that keeps working after the applause.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: sort fifteen anonymised artefacts into the five deliverable families and justify three choices aloud. Here are the fifteen, anonymised exactly as you would meet them in an engagement folder; sort each into one family, then pick the three you found hardest and say your reasoning out loud — the justification is the learning:

*Fifteen anonymised artefacts for sorting (the hands-on set)*

| # | Artefact as it appears in the folder |
| --- | --- |
| 1 | Nightly-reconciliation restart procedure, v3, owner line filled in |
| 2 | Salesforce connector that files closed tickets into the archive — running in production since Tuesday |
| 3 | Promotion-approval thresholds worksheet, exported from the admin console with a change log |
| 4 | Board deck: 'What happened to March's numbers' — eleven slides, ends with a recommendation |
| 5 | Half-day walkthrough for the retail analytics team, plus the pinned quick-reference card |
| 6 | Field-mapping patch staged in the test environment, awaiting the customer's change review |
| 7 | Exception-report query pack the ops team runs every Monday, with expected row counts per query |
| 8 | Onboarding guide for new analysts: accounts, queues, and the three reports they own in week one |
| 9 | Escalation tree poster for the night shift: who pages whom, in what order |
| 10 | Store-category settings export matched to the retailer's own taxonomy of departments |
| 11 | Root-cause note: 'the template header rename and the two fields that silently mislabelled' |
| 12 | Weekly data-quality digest template the customer's analyst fills and sends to the steering group |
| 13 | Two-minute screencast: how to re-run the import for a single missing day |
| 14 | Vendor-neutral comparison of the customer's two ticketing systems, commissioned by their CIO |
| 15 | Configuration-as-code file defining the approval chain for promotions above 40% discount |

---

### Exercise

Sort the fifteen anonymised artefacts into the five deliverable families (working integration, configuration, analysis and findings document, runbook, enablement material and training). Then justify your three hardest choices aloud, in one sentence each, naming the consumer and the moment of use that decided the family.

> **Hint** — Sort by the consumer and the moment of use, not by the file format: a deck can be a findings document (4) or enablement (5) — ask who reads it and when. Watch the boundary cases: 7 and 12 are written artefacts the customer operates, which makes them runbook-family (operational documents), not analyses; 9 is a poster but its job is operational safety at 02:00, so runbook family; 13 teaches a skill, so enablement even though it is technical; 14 is a written analysis even though it compares tools; 6 is a working integration even though it is 'only' a patch.

> **Worked solution** — A model sort. Working integrations: 2 (Salesforce connector, running), 6 (field-mapping patch, staged in test). Configurations: 3 (promotion thresholds worksheet with change log), 10 (store-category settings matched to the retailer's taxonomy), 15 (configuration-as-code defining the approval chain). Analyses and findings documents: 4 (board deck with a recommendation), 11 (root-cause note on the template rename), 14 (the CIO-commissioned comparison — an investigation deliverable). Runbooks: 1 (restart procedure v3, owned), 7 (Monday exception-report pack with expected counts — an operational document the ops team runs), 9 (escalation tree poster — operational safety at the moment of failure), 12 (weekly digest template the customer's analyst operates). Enablement: 5 (half-day walkthrough plus quick-reference card), 8 (onboarding guide for new analysts), 13 (screencast teaching the re-run skill). The three hardest, justified aloud: (a) 7 looks like an analysis because it contains queries, but its consumer is the ops team every Monday at a fixed operational moment — it is a runbook-family operational document; (b) 9 looks like enablement because it is a poster, but its moment of use is a live incident at night — it exists to make an operational step safe, so runbook family; (c) 14 looks like consulting filler, but it was commissioned to answer a question with evidence and ends in a decision — that is the findings-document family. If your justification names the consumer and the moment of use, it is right even where another sorter drew the line one item away; families overlap at the edges, and saying so is part of the answer.

The chapter's assessment version of this exercise scales the same skill to twenty items: sort twenty engagement artefacts into deliverable categories. The five additional items are the ones that trip experienced sorters, so name them now and place them: (16) a 'live dashboard' that is actually a saved filter arrangement shared with three analysts — enablement, because what transfers is the skill of building such views; (17) a migration script run once at go-live and never again — a working integration whose consumer is history, which is exactly why it must be archived with the engagement record; (18) the meeting notes in which the customer agreed to change the template — none of the five families: it is a decision record, evidence for scope conversations, not an operational artefact; (19) a quarterly 'system health check' checklist the FDE left for the ops team — runbook family, an operational document on a calendar cadence; (20) the engagement's closing demo recording — not a deliverable at all, for the same reason the live demo was not: it documents evidence, and its consumer is the engagement record, not the daily operation.

Revision — the six points to keep. First: a deliverable is an artefact the customer can use without the FDE present — the demo is evidence, the deliverable is what keeps working. Second: the five families — working integrations, configurations, analyses and findings documents, runbooks, enablement material and training sessions — and the artefact consumers each is built for. Third: name the consumer and the moment of use before building; the maintenance owner goes in the artefact itself. Fourth: runbooks are written for 02:00, not for the design review — smallest document that fully serves the situation. Fifth: the family follows the request (the table of customer sentences), not the FDE's habits. Sixth: scope is the boundary around the five families; losing it turns an FDE into an unscoped software shop.

The FDE connection — where the deliverable families are used after this lesson. Basic applications, already within reach: keep the reference sheet from this lesson's outcome beside every project course that follows, and file each artefact you produce there under its family; when a programme exercise asks for documentation, ask which family it is before writing. Advanced applications, for later in the programme and the job: the integration courses (Schools C and G) teach the wiring behind family 1, the SQL and data courses behind family 3, and Course A2's documentation lessons formalise the runbook and README forms of family 4; on real engagements the deliverable list is agreed at kickoff inside the scope, reviewed at the weekly checkpoint, and closed at handover — the artefact inventory is, in the end, what the customer pays for and what your portfolio proves.

---

## Knowledge check

**Q1. What makes an artefact a deliverable rather than a demonstration?**

   A. It was shown to the customer in a live session
✓ B. The customer can use, operate or read it without the FDE present, and a named consumer owns it after handover
   C. It was written by the FDE rather than the product team
   D. It is stored in the customer's shared drive

*Answer: B. A deliverable is an artefact the customer can use without the FDE present. If it only works while you are in the room, it is a demonstration; the deliverable is what keeps working after you leave.*

**Q2. In the redacted runbook from the logistics deployment, who is the audience and who is the maintenance owner?**

   A. The FDE's pod and the FDE lead
✓ B. The night-shift operations team is the audience; the customer's operations lead is the maintenance owner, with a review cadence written into the runbook
   C. The board and the steering group
   D. The product team and the sales team

*Answer: B. The runbook is written for the operators awake at 01:30 when the job fails; its owner line names the ops lead who reviews it with the FDE monthly until handover. Consumer and moment of use come first.*

**Q3. A customer says: 'The nightly job failed twice this week and we panic each time.' Which artefact family answers the request?**

   A. A working integration, because something broke in the pipeline
   B. A findings document, because they need to understand the failures
✓ C. A runbook — the request describes an operational moment without you, so the deliverable is a restart procedure with verification steps and escalation rules
   D. Enablement material, because panic is a training problem

*Answer: C. The sentence describes a recurring operational moment the team faces alone. The runbook family exists exactly for that: checks before, exact steps, what to verify after, and when to escalate instead of retrying.*
