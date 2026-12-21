# Afternoon Demos, Handovers and the End-of-Day Status Report

> **A1-C02-L03 · A1 — Chapter: A Day in the Life of a Forward Deployed Engineer**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Run a 15-minute customer demo that shows one real thing on the customer's own data
- Write a handover note a teammate in another time zone can continue from
- Write a structured end-of-day status report with progress, plan, risks and asks

The morning set the day's direction; the midday did the technical work; the afternoon closes the loop. This lesson owns the last stretch of the case day: the demo at 16:00, the handover handover note for the podmate whose day starts when yours ends, and the written status report that is the day's final artefact. The syllabus's objective is stated plainly: learners will be able to run a short demo and write a structured end-of-day status report. The outcome is a submission: learners submit a status report that a facilitator reviews against a four-part rubric — the rubric below is exactly that rubric, and this chapter's refrain, worth saying now, is that every working day ends in writing, on site or remote, bank floor or hotel room: written closure of every working day.

> **ℹ Note** — The one sentence to carry with you: the afternoon turns the day's work into artefacts that outlive the day — a demo that shows one real thing on the customer's own data, a handover note that lets a teammate continue while you sleep, and a status report whose four sections (progress, plan, risks, asks) mean that nobody who reads it is surprised tomorrow. Surprises are the enemy; the report is how you beat them.

First concept: the demonstration — a demo, short for demonstration, is a short structured session in which you show the customer real progress on their own material. The demo is not a show and it is not a lecture; it is evidence, presented in the customer's frame: their goal, their files, their words. The 15-minute structure that works on a deployment day is almost fixed, and on the case day it looks like this — the audience is the operations team plus Dana, and the one real thing is the import fix from this morning's ticket, re-run on real files:

*The 15-minute customer demo script (case day, 16:00)*

| Minutes | Beat | What happens |
| --- | --- | --- |
| 0–2 | Recap the goal | 'Thursday's pilot review needs the pipeline trusted. Today: the import fix, on your real files.' One sentence ties this demo to a date the customer already cares about |
| 2–12 | The one real thing | Re-run last night's failing import live, on three real files from the operations team's own archive folder: before (rows skipped, amounts missing) and after (every field lands, the log is clean). Narrate what is real and what is mocked — here everything is real, and you say so |
| 12–14 | Next steps, with dates | 'Tomorrow: Priya reviews the template change through the bank's process and the fix goes to the queue. Friday: the weekly re-run covers every file since last Tuesday.' Two commitments, both dated |
| 14–15 | The close | 'Questions now, or in the channel — and if anything looks wrong in tomorrow's files, that is exactly what I want to hear.' The demo ends by inviting the report you trained them to give you |

The three demo rules behind that script. First, never demo an untested path: the fifteen minutes show exactly what you rehearsed at 15:30, on the files you will actually use — a live demo of an unrehearsed path is a coin flip with the customer's confidence as the stake. Second, say what is real and what is mocked, out loud, every time: one sentence ('everything you see runs on your files; the dashboard behind it is a mock until Friday') keeps the demo honest, and honesty demonstrated once is remembered for the whole engagement. Third, end on next steps with dates, not on applause: a demo that ends without a dated next step has to be re-run as a meeting later, which is the waste this whole structure exists to avoid.

Second concept: the handover note. A handover is the written transfer of working state from one engineer to another; the handover note is its artefact. On the case day the reason is time zones: your senior podmate works from Singapore, and her day starts at the exact moment yours ends — whatever is not written by 17:00 does not exist for her until tomorrow. The note is short by design and carries five things, always the same five, so she can find any of them in three seconds:

*The handover note for the case day (to the Singapore podmate)*

| Section | Today's content |
| --- | --- |
| State — what is done | Import root cause isolated and fix agreed; demo delivered to ops and Dana at 16:00; the snapshot connector session with Marcus is booked for tomorrow 15:00 |
| Changes — what changed, where | Mapping fix staged in the test environment only (alias for 'Amount (GBP)'); the header-warning check is Priya's to add through the bank's process; nothing touched production |
| Next steps — in order | 1. Priya's template change review (bank process, needs her sign-off). 2. Re-run Friday covers all files since last Tuesday. 3. Snapshot connector work with Marcus if the archive access is still stuck |
| Open questions | Is the archive access request moving? If it lands tomorrow, the snapshot workaround becomes a nice-to-have instead of the plan |
| How to test | Drop any pre-last-Tuesday ops file into the test queue: it must import clean. Any file with the new template headers: must import clean after the fix, warn before it |

Third concept: status reporting — the end-of-day status report. The status report is a short, structured, written account of the day, sent every working day to the people who need to steer by it: your FDE lead, the pod, and (in the customer-appropriate version) Dana. Its structure is the four sections this lesson keeps naming — progress, plan, risks, asks — and the discipline is that it is written every day, including the quiet days; on a quiet day, five sentences are enough, which is exactly the format of this lesson's hands-on work. The demonstration for this lesson is the syllabus's own example: study a real end-of-day status email and mark its progress, plan, risks and asks sections. Here is a representative end-of-day status email (a teaching reconstruction from practice), with every section marked:

*A representative end-of-day status email, annotated (teaching reconstruction)*

| The email | The section it carries |
| --- | --- |
| Subject: Meridian — Tuesday EOD: import fix demoed; archive access still pending | Subject line = the day in one line; a reader who opens nothing else still learned the day's shape |
| 'Hi all — quick end-of-day note from the bank floor.' | Greeting; 'quick' is honest — the whole email is under 150 words |
| 'Progress: root cause of the nightly import failure isolated (a template header rename broke the field mapping; the fix is staged in test and demoed to ops at 16:00 on their real files — clean import, log green.' | Progress — specific, dated, checkable. 'Import fix demoed' can be verified by asking anyone who was in the room |
| 'Plan: Priya reviews the template change through the bank's process tomorrow; Friday's weekly re-run then covers every file since last Tuesday.' | Plan — concrete next steps with owners and dates, not 'continuing to make progress' |
| Risks: 'If the archive read access is not granted by Wednesday close of business, then Thursday's pilot review slips a week — the review needs last year's files. The snapshot workaround covers review material either way.' | Risk — an if/then with a consequence and a date, plus the mitigation already in hand |
| Asks: 'Dana — could you chase IT security from your side tomorrow morning? That single chase is the difference between Thursday happening and not.' | Ask — addressed to a named person, one action, with the reason attached |
| 'Thanks — Anon, FDE, Meridian pod' | Sign-off; the email is from a person, not from 'the team' |

Fourth concept: flagging risks before they become surprises — the risk flag. A risk flag is a written, early, specific statement of something that could go wrong: early means while it can still be cheap to fix, specific means an if/then with a consequence, a date and a mitigation. The formula is worth memorising: if X is not true by DATE, then CONSEQUENCE — and here is the mitigation, and here is the ask. Flagging risks early is the single behaviour that most distinguishes trusted FDEs from nervous ones: the customer would far rather hear 'this might slip, and here is the plan' on Tuesday than discover the slip at the review. The case day's risk flags, phrased properly:

*The case day's risk flags, phrased properly*

| Risk flag | If / then | Mitigation and ask |
| --- | --- | --- |
| Archive access (the day's big one) | If read access to the loan archive is not granted by Wednesday close of business, then Thursday's pilot review slips a week — the review needs last year's files | The snapshot workaround with Marcus covers the review material either way; the ask is Dana's chase to IT security tomorrow morning |
| Template change review | If Priya's review of the template change slips past Wednesday, then Friday's weekly re-run goes out with the old mapping and the numbers are wrong a second week | The fix is staged in test and takes her an hour; the ask is her first slot tomorrow |
| Weekly report dependency | If Friday's re-run has not happened by Thursday evening, then the weekly update email to the steering group carries known-wrong numbers | The re-run is scheduled as soon as the template change lands; the ask is nothing new — it just has to be visible in today's report |

With the day closed, one more skill the chapter promises: estimating how the hours actually split. The syllabus's outcome for the chapter is that learners can estimate how FDEs split time between customers, code and coordination — so count the case day honestly, because the numbers surprise most newcomers: writing is a real category, and it is planned, not squeezed into the evening. The case day's split:

*Where the case day's hours went (a representative on-site deployment day)*

| Category | Hours | What is in it |
| --- | --- | --- |
| Customer-facing | ≈2.5 h | The check-in, the pairing session with Priya, the 16:00 demo |
| Technical deep work | ≈3.5 h | The working session: integration task, the data investigation, the fix |
| Internal coordination | ≈1.0 h | The stand-up, the pod channel, the session with Marcus |
| Writing | ≈1.5 h | The daily plan, the handover note, this status report — written before 17:30, not in the hotel at 22:00 |

Hold those proportions loosely: a remote day shifts the balance toward calls (the chapter's second example day is three customer calls, an integration fix and a weekly update email), and a travel day at a manufacturing plant ends with the report written from the hotel in the evening — the chapter's third example day. What does not change is the rule the proportions teach: coordination and writing are real work with real hours, and an FDE who plans only 'customer time and coding' is planning to fail the day's last hour. And one distinction this chapter's applications ask for explicitly: what belongs in the daily status note versus the weekly report. The daily note carries what changed today — decisions made, risks newly flagged, asks with deadlines. The weekly report carries the trends: cumulative progress, the shape of the week, budget and scope themes, and the bigger asks that need a slower readership. Same four sections; different altitude.

> **⚠ Common mistakes in the afternoon** — Common mistakes in the afternoon — each one has ended engagements. (1) Demo theatre: presenting mocked results as if they were real. Say what is mocked, every time; the one demo where you are caught bluffing is the one the customer remembers. (2) Demoing an untested path live: the fifteen minutes show exactly what was rehearsed — a live improvisation is a coin flip with the customer's confidence as the stake. (3) The handover note that says 'see chat history': your teammate in another time zone cannot ask you anything until tomorrow; the note carries the state, the changes, the next steps, the open questions and how to test. (4) The status report that says only 'all fine': no progress, no plan, no risks, no asks — the reader learns nothing and stops reading. (5) Risks buried in chat instead of the report: chat is where risks go to be forgotten; the report is the record. (6) The surprise at the review that was known on Tuesday — the cardinal sin; it is what risk flags exist to prevent.

Before the practical activity, the rubric this lesson's outcome is measured against. The syllabus is explicit: learners submit a status report that a facilitator reviews against a four-part rubric. Whether the facilitator is your programme reviewer today or your FDE lead on a real engagement, the rubric is the same four rows:

*The four-part rubric your status report is reviewed against*

| Section | What 'good' looks like |
| --- | --- |
| Progress | Specific and dated — 'import fix demoed on real files at 16:00', never 'continued working on the import' |
| Plan | Concrete next steps with owners and dates — someone reading it could pick up the work tomorrow |
| Risks | Each risk an if/then with a consequence, a date and a mitigation — early, not at the review |
| Asks | Explicit and addressed to a named person, one action each, with the reason attached |

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: write a five-sentence status report for the case study day covering progress, next steps and one risk. Five sentences, no more: the format is deliberately tight, because a five-sentence report that follows the four-part structure beats a five-paragraph report nobody reads. The skeleton: two sentences of progress (one for the import fix, one for the demo), two sentences of next steps (Priya's review; Friday's re-run), one sentence of risk — the archive access, phrased with the if/then shape and the ask.

---

### Exercise

Write the five-sentence status report for the case study day. Cover progress (two sentences), next steps (two sentences) and one risk (one sentence, if/then shape, with the ask attached). Write it so your FDE lead could steer the engagement from this one paragraph without asking you anything.

> **Hint** — Follow the annotated email's shape but compress to five sentences. Progress sentences must be checkable ('demoed at 16:00 on real files'). Next-step sentences need owners and dates. The risk sentence must read 'if the archive access is not granted by Wednesday close of business, then Thursday's pilot review slips a week' — and end with the ask (Dana's chase).

> **Worked solution** — A model report: (1) 'Progress: the nightly import failure is root-caused — a template header rename broke the field mapping — and the fix is staged in test.' (2) 'The fix was demoed to the operations team at 16:00 on their real files: clean import, log green.' (3) 'Next: Priya reviews the template change through the bank's process tomorrow; the fix then goes to the queue.' (4) 'Friday's weekly re-run covers every file since last Tuesday, in time for the pilot review's numbers.' (5) 'Risk: if the archive read access is not granted by Wednesday close of business, Thursday's pilot review slips a week — Dana, could you chase IT security from your side tomorrow morning?' Check your five sentences against the rubric: progress specific and dated, plan owned and dated, the risk an if/then with the ask attached. If any sentence could appear in anyone's report about any project, rewrite it — it is not about this day.

Revision — the five points to keep. First: the demo is evidence, not theatre — one real thing on the customer's own data, rehearsed, with real versus mock stated out loud, ending on dated next steps. Second: the handover note carries state, changes, next steps, open questions and how to test — written before the day ends, because the time-zone teammate cannot ask you anything until tomorrow. Third: the status report has four sections — progress, plan, risks, asks — written every working day; five sentences is enough on a quiet day. Fourth: a risk flag is early, specific and written: if/then, consequence, date, mitigation, ask — early beats accurate-but-late every time. Fifth: writing is a real hour category of the FDE day, planned like any other; the daily note carries what changed today, the weekly report carries the trends.

The FDE connection — where the afternoon routine is used after this lesson. Basic applications, already within reach: closing every study day with the same four sections in your learning journal — progress, plan, risks and asks against your own study plan; writing handover-style notes for project teammates before you log off; running your end-of-module demos in the programme's project courses exactly as this lesson's script runs. Advanced applications, for later in the programme and the job: Course A2's communication lessons formalise the weekly status update (this lesson's daily note is its smaller sibling) and the expectation-management lesson makes early risk flags a consulting behaviour rather than a habit; the runbook lessons teach the documentation form of the handover note; and on real engagements the end-of-day report is what your lead, your pod and your customer all steer by — which is why this chapter ends where the role begins: the FDE's day is finished when it is written down, not when the work stops.

---

## Knowledge check

**Q1. What are the four sections of an end-of-day status report?**

   A. Introduction, body, conclusion, signature
✓ B. Progress, plan, risks, asks
   C. Morning, midday, afternoon, evening
   D. Goals, blockers, apologies, thanks

*Answer: B. Progress (specific and dated), plan (owned and dated), risks (if/then with mitigation) and asks (named person, one action) — the same four sections at daily and weekly altitude.*

**Q2. In the 15-minute demo, what is 'the one real thing'?**

   A. A tour of every feature the platform has
✓ B. One real improvement shown on the customer's own data, with what is real and what is mocked stated out loud
   C. A slide deck about the roadmap
   D. A pre-recorded video, in case the live system fails

*Answer: B. The demo is evidence, not theatre: rehearsed beforehand, run on the customer's files, with real versus mock named — and it ends on next steps with dates.*

**Q3. What makes a risk flag useful rather than alarming?**

   A. Softening the wording so it does not worry anyone
✓ B. Stating it early, as an if/then with a consequence, a date, a mitigation and a named ask — so it can still be acted on cheaply
   C. Saving it for the review, where everyone important is in the room
   D. Reporting it only if it definitely happens

*Answer: B. The customer would far rather hear 'this might slip, and here is the plan' on Tuesday than discover the slip at the review. Early, specific and written is the whole point of the flag.*
