# Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving

> **A1-C02-L02 · A1 — Chapter: A Day in the Life of a Forward Deployed Engineer**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Describe the technical activities that fill an FDE's working midday
- Investigate a data quality complaint with a reproducible method and isolate the root cause
- Deliver a short written root-cause explanation of the practice data issue

The morning lesson built the scaffolding: stand-up, check-in, the three-line plan. This lesson owns the block the plan reserved — the middle of the day, where the FDE does the work the job title actually promises. The syllabus's objective is stated plainly: learners will be able to describe the technical activities that fill an FDE's working midday. Those activities are three: wiring systems together (an integration task), interrogating data (data investigation), and solving customer-specific problems in public (debugging with customer stakeholders watching) — usually side by side with a customer engineer (pairing). The lesson ends with the syllabus's outcome: learners deliver a short written root-cause explanation of the practice data issue, and yours is the paragraph you write in the exercise below.

> **ℹ Note** — The one sentence to carry with you: midday is protected working time — a working session on the calendar, defended like a customer meeting, in which the FDE makes one system talk to another (integration), follows evidence instead of guesses (data investigation), and narrates the method out loud when the customer is watching (debugging in public) — usually with a customer engineer at the same keyboard (pairing). The skill that holds all four together is saying what you are doing and why, while you do it.

First concept: deep work — the protected, uninterrupted block in which concentration-heavy technical work actually happens. The name is modern; the practice is as old as engineering. On an FDE's calendar it appears as a working session: a named block ('09:30–12:30 — working session: integration + investigation') defended exactly as firmly as a customer meeting, because the midday is the only part of the day the FDE fully controls. Mornings have stand-ups and check-ins; afternoons have demos and reports; the working session is the day's engine, and it dies by a thousand small interruptions if it is not visibly defended: calendar block, notifications off, a note on the desk, a do-not-disturb status in the pod channel with the session's purpose in it. The case day's plan reserved 09:30–12:30, and this lesson lives inside that block.

First activity: what an integration task actually looks like at a customer site. Integration means making two systems work together; at a customer site it is concrete, unglamorous, and the single most common FDE technical activity. At Meridian, the integration task of the day is the last mile of the pipeline you met in Lesson 1's morning: the platform reads the bank's loan files and extracts the key fields (borrower, amount, dates); the integration is everything between the extraction output and the loan-origination system accepting it. An integration task at a site is not one big problem — it is a checklist of small, verifiable connections, each of which can be tested independently. Here is the day's task, dissected:

*Anatomy of the day's integration task — extraction output to the loan-origination import queue*

| Element | What it is at Meridian | How it is verified |
| --- | --- | --- |
| Interface | A file drop: the platform writes a nightly file the loan-origination system's import queue picks up — the format, delimiter and encoding both sides agreed | One file in, one clean import log entry out |
| Field mapping | Each extracted field lands in the right column of the import format: borrower, amount, dates — amounts formatted with two decimals, dates in the bank's convention | A test file with known values imported and compared field by field |
| Validation rules | The queue's own checks: amount numeric and positive, dates ordered, borrower name present | Deliberately broken test files must be rejected with the right error |
| Access and environments | Write access to the drop folder in the bank's test environment — the production drop needs the change-control process | A dry run in test, then the change request for production |
| Test and cutover | Re-run a real day's files end to end, then agree the night the mapping goes live | The re-run is compared against the old path's results before anyone signs |

Second activity: investigating data quality complaints — the second concept, data investigation. Data quality is the fitness of data for its purpose: right values, right labels, right shape. The complaint never arrives in technical form. This morning it arrived as a message from the bank's operations lead: 'the extraction amounts look wrong since last week' — vague, plural, and slightly annoyed, which is normal: the customer reports the symptom they see, not the cause. The method that follows is deliberately boring, because boring is reproducible: reproduce, scope, compare, trace, isolate. Reproduce: make the wrongness happen on your own screen. Scope: find exactly which rows, files or days are wrong — the boundary of the failure is the biggest clue you get. Compare: put a good example next to a bad one and read the differences. Trace: follow one failing row backwards through the pipeline, stage by stage. Isolate: state the smallest change that turns a good row into a bad one — that is your root cause, and everything before it was hypothesis.

The demonstration for this lesson is the syllabus's own example: walk through a ticket in which an FDE traces a failing nightly import to a mislabelled column. This is the same complaint from the case day — the ops team's 'amounts look wrong' message, opened as a ticket and worked to the root cause inside the morning's working session. The ticket, annotated at every step of the method:

*The ticket, annotated — 'nightly import fails on the operations team's files' (teaching case)*

| Step | What the FDE did | What it established |
| --- | --- | --- |
| Reproduce | Re-ran last night's import on a copy: the ops team's files came back with the amount column empty and the rows skipped by validation | The failure is real and repeatable — not a one-off glitch |
| Scope | Checked the boundary: only files from the operations team's shared template fail; files from the branches' own template (a different spreadsheet) import cleanly, and everything before last Tuesday is fine | The failure is tied to one source and one date — the template changed around last Tuesday |
| Compare | Opened last Monday's good file and last Wednesday's bad file side by side: same sheet, same rows — but the header row differs | The change lives in the header, not the data |
| Trace | Read the import log on a failing file: 'column Amount not found — falling back to position 7'. The mapping looks columns up by header name, and falls back to the old column position when a name doesn't match | The mechanism: a name-based mapping with a position-based fallback |
| Isolate | Diffed the template's versions: last Tuesday's update renamed 'Amount' to 'Amount (GBP)' and inserted a new 'Channel' column at position 6. The name lookup now fails, the position fallback lands on 'Channel' — whose values ('branch', 'broker') are not numbers, so validation rejects the rows | Root cause: a mislabelled column. The template's rename broke the name mapping, and the fallback silently read the wrong column |

Read that last row twice, because it is the shape of most real data problems: two innocent changes (a rename, an inserted column) combined with an old fallback rule nobody remembered. No single change looks like a bug; the combination is. That is why the method isolates before it fixes — the tempting shortcut is to see 'amounts missing', type a rule that fills amounts from somewhere, and leave the real cause in place to bite the next file. The honest fix here is small and boring: accept 'Amount (GBP)' as an alias in the mapping, and add a warning whenever a file's headers differ from the expected set — so the next template change announces itself instead of failing silently.

Third activity: debugging with customer stakeholders watching. At a customer site you rarely debug alone behind a closed door — the bank's engineers sit within earshot, and on this case day the operations lead pulled a chair over at 11:00 to watch the investigation. Debugging in public changes the mechanics: silence reads as being lost, typing reads as progress only if you say what the typing is for. The practices that work: narrate your hypotheses out loud ('I suspect the mapping, so I am reading the import log next'); say what you are ruling out and why, because a ruled-out path is visible progress; timebox each hypothesis ('fifteen minutes on this, then I widen the scope'); and never bluff — 'I don't know yet; here is how I'll find out' is a sentence customers trust, and a wrong confident guess is one they never forget. The visible notebook habit carries this: keep the investigation log open on screen, so anyone watching can read the method, not just your back.

Fourth activity: pairing with customer engineers. Pairing is two people, one screen, alternating between driver (typing) and navigator (watching and steering) — and for an FDE it is not a courtesy, it is the mechanism. You pair because the customer's engineer has access you lack, knows where the bodies are buried in their systems, and because every hour paired is an hour of knowledge transfer: at the end of the engagement the bank must be able to operate what you built — that is the whole point of the last-mile model from Lesson 2 of Chapter 1. The etiquette is simple: share the screen, think aloud, teach as you go, and hand over the keyboard when the work crosses onto their side of the fence (their template, their change process). On the case day, the pairing session with Priya, the bank's data engineer, is booked for 15:00: she co-owns the template fix — it is her spreadsheet to change through the bank's process, not yours to patch on the sly — and she adds the header-warning check to the import job while you watch, so the check belongs to the bank after you leave.

> **⚠ Common mistakes in the working session** — Common mistakes in the working session — each one is common enough to have a scar. (1) Chasing the first plausible cause: 'amounts missing' tempts you to write a fix before isolating; the fix then hides the real cause and the next file fails differently. (2) Debugging in silence: the stakeholder watching sees typing, not method, and quietly concludes you are lost — narrate or lose the room. (3) Fixing the customer's data or template unilaterally: it is their system; the change goes through their process, ideally with their engineer driving — that is why the fix is paired. (4) Treating pairing as surveillance or as a chore: it is knowledge transfer, and it is how the site keeps working after you fly home. (5) Letting the working session be cannibalized: a calendar block that yields to every meeting request is not a block; defend it like a customer meeting.

Before the practical activity, the preview this lesson owes you, because the syllabus says it explicitly: the lesson previews which later programme courses teach these skills in depth. Nothing in this lesson requires you to write SQL or code — the skills shown are judgment and method — but each of the four activities has a whole course waiting for it later in the programme:

*Today's skill — the later course that teaches it in depth*

| Midday skill (today) | Later in the programme |
| --- | --- |
| Integration tasks: interfaces, mappings, validation, cutover | The databases and SQL course, then the data engineering and ETL course, and the APIs, HTTP and integrations course — query skills, pipeline patterns and interface design, each with labs |
| Data investigation: reproduce, scope, compare, trace, isolate | The data warehousing, data quality and governance course, and the data analysis course — profiling, quality rules and evidence-based analysis on real datasets |
| Debugging in public: hypotheses, timeboxes, visible method | The software engineering, testing and debugging course — systematic fault localization, test design and the debugging discipline, in code |
| Pairing with customer engineers | Every build course runs pair exercises; the professional practice school makes knowledge transfer and enablement a scored deliverable |

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: trace a simplified data problem across three clues and write a one-paragraph explanation for the customer. A second, smaller issue surfaced on the case day, and it is your practice material. The symptom, reported by the operations team late in the morning: 'the nightly totals reconcile every day except Fridays, when the total is too high.' Your investigation has already gathered the three clues; your job is to connect them into a cause, then write the paragraph a customer could read without you in the room. The clues:

*The three clues of the practice data issue*

| Clue | What it says |
| --- | --- |
| Clue 1 — the boundary | Only Friday files over-count. Every other day the nightly total matches the operations team's own tally exactly |
| Clue 2 — the file shape | Friday's file carries two sections: the day's transactions, then a 'weekly pending queue' appended after them — same column layout, an extra section that exists only on Fridays |
| Clue 3 — the rule | The import job sums the amount column over the whole file. The pending rows were already counted on the days they actually happened |

---

### Exercise

Trace the simplified data problem across the three clues and write a one-paragraph explanation for the customer. The paragraph must state the root cause, the mechanism (why Fridays only), and the fix you propose — in plain language the operations lead could forward to a colleague without translation.

> **Hint** — Put the three clues in causal order: the extra section exists only on Fridays (clue 2), the summing rule does not know about sections (clue 3), so the pending rows get counted a second time (clue 1 is the visible symptom). Then say the fix: sum per section, or stop at the section boundary marker.

> **Worked solution** — A model paragraph: 'Since the weekly pending queue was added to Friday files, the nightly total has double-counted those rows. The Friday file now contains two sections — the day's transactions and the weekly pending queue — but the import job sums the amount column across the whole file. The pending rows were already included in the totals on the days they actually happened, so Friday's total counts them a second time; that is why every other day reconciles and only Fridays over-count. The fix is to sum each section separately — or stop summing at the pending-queue boundary marker — and we will add a check that warns whenever a file contains more than one section.' If your paragraph names the cause, the Friday-only mechanism and the fix, it passes; if it only says 'Fridays are wrong', it does not — that is the customer's version, not the engineer's.

Revision — the five points to keep. First: the midday is a defended working session; an undefended block is not deep work, it is a gap between interruptions. Second: an integration task at a site is a checklist of small verified connections — interface, mapping, validation, access, cutover — not one heroic problem. Third: data investigation follows the boring method — reproduce, scope, compare, trace, isolate — and the boundary of the failure is the biggest clue you get. Fourth: debugging with stakeholders watching is narration: hypotheses out loud, ruled-out paths named, timeboxes stated, no bluffing. Fifth: pairing is the mechanism for access, fixes on the customer's side of the fence, and knowledge transfer — the engagement ends with the site still working.

The FDE connection — where these skills are used after this lesson. Basic applications, already within reach: applying reproduce-scope-compare-trace-isolate to any school exercise whose output looks wrong; narrating your method in study groups instead of typing silently; writing cause-and-fix paragraphs in plain language for project write-ups — this lesson's paragraph shape is the one project reviewers read. Advanced applications, for later in the programme and the job: the databases, data-quality and debugging courses turn today's judgment into tooling — SQL to scope, tests to isolate, pipelines that warn instead of failing silently; and on real engagements the written root-cause paragraph is the artefact that turns a grumpy ticket into a impressed customer, because it is the moment they learn why the thing broke, in their language, from an engineer who then fixed it with their own engineer at the keyboard.

---

## Knowledge check

**Q1. What is a working session, in this lesson's sense?**

   A. Any afternoon the FDE is not travelling
✓ B. A named, defended calendar block for concentration-heavy technical work — defended as firmly as a customer meeting
   C. A meeting with the customer about work
   D. The time between stand-up and lunch, whatever happens

*Answer: B. Deep work needs an uninterrupted block; on an FDE's calendar that block is the working session. If it yields to every request, the day loses its engine.*

**Q2. In the ticket walkthrough, what was the root cause of the failing nightly import?**

   A. The bank's spreadsheet was corrupted
✓ B. A mislabelled column: the template renamed 'Amount' to 'Amount (GBP)', the name mapping failed, and the position fallback landed on the new 'Channel' column
   C. The import queue ran out of memory at night
   D. The operations team typed the amounts incorrectly

*Answer: B. Two innocent template changes combined with an old fallback rule: the rename broke the name lookup, and the position-based fallback silently read the wrong column — which is why validation rejected the rows.*

**Q3. What changes when you debug with customer stakeholders watching?**

   A. Nothing — debugging is debugging
✓ B. You narrate hypotheses, ruled-out paths and timeboxes out loud, and never bluff — visible method beats silent typing
   C. You stop debugging and schedule a meeting instead
   D. You debug twice as fast to impress them

*Answer: B. Silence reads as being lost. Narration turns typing into visible progress, and 'I don't know yet; here is how I'll find out' earns trust that a wrong confident guess never wins back.*
