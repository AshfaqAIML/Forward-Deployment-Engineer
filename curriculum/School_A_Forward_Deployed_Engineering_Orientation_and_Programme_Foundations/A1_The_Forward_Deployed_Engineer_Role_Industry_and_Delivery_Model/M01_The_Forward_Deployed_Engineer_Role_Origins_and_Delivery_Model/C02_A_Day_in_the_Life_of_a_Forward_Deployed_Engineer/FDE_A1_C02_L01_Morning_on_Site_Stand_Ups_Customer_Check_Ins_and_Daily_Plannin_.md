# Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning

> **A1-C02-L01 · A1 — Chapter: A Day in the Life of a Forward Deployed Engineer**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Structure an FDE morning with an internal stand-up, a customer check-in and a written three-line daily plan
- Report a blocker in ninety seconds and negotiate the help you need inside the stand-up
- Produce the daily plan template you will reuse throughout the programme

Chapter 1 defined the role, traced its history and placed it on the org chart. This chapter makes it concrete: it walks hour by hour through a realistic working day, and this lesson owns the first hour of it. The promise of the syllabus entry is exact: learners will be able to structure an FDE morning with a stand-up, a customer check-in and a written plan — and the outcome is a daily plan template they will reuse throughout the programme. Keep that template; every later course assumes the habit behind it, and the study system you build at the end of Course A1 reuses the same three lines.

> **ℹ Note** — The one sentence to carry with you: the first hour directs the whole day — a ninety-second stand-up aligns your pod, a short customer check-in keeps the customer with you, and a written three-line plan turns intentions into a commitment you can be held to. Skip any one of the three and the day becomes reactive: you find out what you are doing at eleven o'clock, from someone else's request.

The case for this chapter is a deployment day at a regional bank — the first of the chapter's three example days. Northbridge AI, the document-AI company you met in Lesson 3 (a teaching case, not a real firm), has a pod deployed at Meridian Bank, a regional bank (also a teaching case): two FDEs, a product manager part-time, working on a pilot that reads the bank's loan files, extracts the key fields and feeds them into the bank's loan-origination system. The pod works from the bank's operations floor. Thursday brings a pilot review with the bank's steering group, and today — a Tuesday — the day has three fixed points: a stand-up at 08:45, a check-in with the bank's delivery manager right after, and a fifteen-minute demo at 16:00. The rest of the day has to be planned around them, which is exactly what this lesson teaches.

*The three example days of this chapter (all teaching cases) — the same skeleton, different settings*

| Day | Where it happens | What fills it |
| --- | --- | --- |
| A deployment day at a regional bank (this lesson's case) | On the customer's operations floor | Pilot review preparation, a data investigation and a demo prep block |
| A remote FDE day | From home, three time zones apart from the customer | Three customer calls, an integration fix and a weekly update email |
| A travel day at a manufacturing plant | On site after an early train, hotel in the evening | On-site workshops ending with evening report writing |

First concept: the stand-up meeting — usually just called a stand-up. A stand-up is a short, timed, internal team meeting held at the same time every working day: the pod's chance to align in minutes instead of scheduling an hour of updates. The name comes from the practice of literally standing up, to keep it short. What makes it different from a status meeting is direction: a status meeting reports to a manager; a stand-up coordinates between peers, so every sentence must be usable by the person hearing it. The discipline that makes it work is the ninety-second formula.

*The 90-second stand-up formula — three sentences, one job each*

| Sentence | What it says | What it does for the listener |
| --- | --- | --- |
| 1. Yesterday's outcome | One sentence on what changed yesterday — an outcome, not an activity ('the import connector passes the bank's test file', not 'I worked on the connector') | Tells the pod where the work actually stands, in words they can plan around |
| 2. Today's intent | One sentence on what you will make true today, in priority order | Lets the pod catch collisions — two people planning the same system, or a demo nobody is prepping |
| 3. Blockers, with the ask | One sentence per blocker: what is stopping you, and the specific help you are asking for | Turns a blocker into an assignment the pod can act on before the meeting ends |

The demonstration for this lesson is the syllabus's own example: watch a recorded stand-up in which an FDE reports a data-access blocker and negotiates help from a product engineer. The pod's blocker this morning is real: the pilot review on Thursday needs last year's loan files, which live in the bank's loan archive, and the pod's request for read access has been sitting with the bank's IT security for six days. Here is the transcript, annotated — the stand-up itself took four minutes for three people; the FDE's part is the ninety seconds shown:

*The recorded stand-up (teaching reconstruction), annotated*

| What the FDE says | What it achieves |
| --- | --- |
| 'Yesterday: the extraction output now passes the loan-origination import queue's validation on every test file.' | Outcome sentence first — the pod and the PM instantly know the integration's state |
| 'Today: I want the archive files flowing into the same pipeline, because the pilot review on Thursday needs them.' | Intent sentence tied to a date the whole pod already knows |
| 'Blocker: we still have no read access to the loan archive — the request has been with IT security for six days.' | The blocker, stated as a fact with a number, not a complaint |
| 'Without it, Thursday's review slips. Marcus, you built the archive connector for the bank deployment last year — could you pair with me for an hour this afternoon on adapting it to the exported snapshots, as a fallback while the access request grinds on?' | The ask, attached to the blocker: a named person, a bounded amount of time, and a concrete alternative — this is the negotiation, and it happened inside the stand-up |
| 'So: I will chase IT security through Dana at the check-in, and run the snapshot workaround with Marcus either way. That's my day.' | The close: the pod hears the plan, the risk is named, and the meeting ends |

Notice what made the blocker report work, because a blocker reported badly is worse than no report. A blocker is anything that stops your committed work: missing access, a failing dependency, a decision nobody will make. The rule this lesson teaches: a blocker without an ask is a complaint, and a complaint wastes the pod's time. The ask should always name the person, bound the help (an hour, not 'sometime this week'), and propose the fallback — that last part is the negotiation. When the help you need is outside the pod entirely, the same sentence becomes an internal escalation: raising a blocker to your FDE lead or the product team, with a deadline attached, so that someone with more leverage than you can push. Escalation is not failure; sitting on a blocker for a day is.

*Handling early blockers and escalations — the escalation ladder, in order*

| Rung | Who | What it sounds like | Time limit |
| --- | --- | --- | --- |
| 1. Yourself | You | 'Let me check the obvious causes before I call it a blocker' — the failed login, the wrong environment, the typo in the request | 30 minutes, then move up |
| 2. The pod | Stand-up or pod channel | 'I am blocked on X; Marcus, can you give me an hour this afternoon?' — named person, bounded help, fallback proposed | Raised the moment you know — never saved for later |
| 3. Internal escalation | FDE lead / product team | 'The archive access request is six days old and Thursday's review depends on it — we need it chased from your side today' | As soon as the blocker is outside the pod's reach |
| 4. The customer check-in | Your customer counterpart | 'The access request is with your IT security — can you chase it from your side? It is now the long pole in Thursday's review' | Same morning, at the check-in — customer-side blockers go through the customer |

Second concept: the customer morning check-in. A check-in is a short, standing conversation with your customer counterpart at the start of the day — at Meridian, Dana Osei, the bank's delivery manager. The check-in exists because the customer's day changes too: their priorities move overnight, and yours must move with them. The etiquette is short enough to list. Timebox it to ten minutes. Ask before telling: open with their day ('what does today look like from your side?') before you describe yours. Surface anything that affects them today, especially blockers on their side of the fence. Confirm the day's priorities out loud, so both of you leave with the same list. And never let the check-in be the place they first hear a risk — a risk they could have heard on Tuesday should not surface at Thursday's review.

*Customer morning check-in etiquette — the short list*

| Do | Don't |
| --- | --- |
| Open with their day, then place your plan inside it | Open with a five-minute monologue about your work |
| Say the day's priorities back and get a nod | Leave with two different versions of 'today' |
| Name anything that changed overnight that touches them | Save bad news for a meeting you had to schedule |
| Ask for the one chase you need ('IT security, from your side') | Ask them to project-manage your task list |
| Keep it to ten minutes, every day, same time | Skip it because 'nothing changed' — nothing changing is also information |

Third concept: daily planning — writing the three-line daily plan. The stand-up aligned the pod, the check-in aligned the customer; the plan aligns you with yourself, and the rule is blunt: a plan in your head is not a plan. The three-line format exists because it fits the day you actually have: line one is customer-facing work (calls, the demo, pairing, the check-in itself); line two is technical work (the integration task, the investigation); line three is coordination and reporting (the stand-up, the handover note, the status report you will write in Lesson 3 of this chapter). Three lines, one page, written after the check-in and revisited at the end of the day — where, as you will see in this chapter's last lesson, it becomes the backbone of the end-of-day status report.

*The three-line daily plan for the case study day (Tuesday, Meridian Bank)*

| Line | Category | Today's entry |
| --- | --- | --- |
| 1 | Customer-facing | 16:00 demo to ops and Dana — one real thing: the fixed import re-run on real files; chase IT security via Dana for the archive access |
| 2 | Technical | Integration task: finish the field mapping into the loan-origination import queue; investigate the 'extraction amounts look wrong' complaint from the ops team |
| 3 | Coordination and reporting | Stand-up done 08:55; pair with Marcus 15:00 on the snapshot connector; handover note for the Singapore podmate before 17:00; status report by 17:15 |

Read the case day as one timeline and the chapter's promise becomes visible: every activity is either customer time, technical work, coordination, or writing — and every one of them feeds a deliverable someone will read (the review deck, the fix, the handover, the report). This is the reconstruction skill the chapter exercises: given a day's case materials, label every activity and name the deliverable it feeds. The full timeline, which the next two lessons will fill in hour by hour from their own sides of the day:

*The case day so far — morning block (the next lessons own midday and afternoon)*

| Time | Activity | Category | What it feeds |
| --- | --- | --- | --- |
| 08:45–08:55 | Internal stand-up (pod + PM): outcome, intent, the archive-access blocker, the ask to Marcus | Coordination | The pod's shared picture of Tuesday; the escalation to chase IT security |
| 09:00–09:10 | Customer check-in with Dana: their day, our priorities, the IT-security chase | Customer time | The confirmed priority order; the customer-side push on the blocker |
| 09:10–09:15 | Writing the three-line daily plan | Writing | The plan the whole day is executed against |
| 09:30–12:30 | Protected working session: integration task and the data investigation | Technical work | The mapping fix and the root-cause finding — Lessons 2's material |
| 15:00–16:00 | Pairing, demo prep, the 16:00 demo | Customer + technical | The demo evidence and the handover — Lesson 3's material |
| 16:20–17:15 | Handover note, end-of-day status report, risk flag | Writing | The artefacts that close the day — Lesson 3's material |

> **⚠ Common mistakes with FDE mornings** — Common mistakes with FDE mornings — each one costs the day. (1) Status-dumping in the stand-up: telling the story of yesterday instead of one outcome sentence; the pod cannot plan around stories. (2) The blocker with no ask: naming the problem and stopping, which turns the pod's coordination meeting into a group therapy session. (3) Skipping the check-in because 'nothing changed' — the customer's Tuesday silence is exactly when you should show up, briefly. (4) Keeping the plan in your head: an unwritten plan silently renegotiates itself all day, and by evening nobody can say what the plan was. (5) Sitting on a blocker past the thirty-minute timebox to 'not bother anyone' — the bother compounds daily.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: write a three-line stand-up update and a three-line daily plan for the case study day. That means two artefacts, each exactly three lines. The stand-up update is what you would say in your ninety seconds (outcome, intent, blocker-with-ask, in that order). The daily plan is the three-line plan from the table above, but in your words — because the point of this activity is that the template becomes yours: the outcome of this lesson, as the syllabus states it, is that learners produce a daily plan template they will reuse throughout the programme, and a template you copied without rewriting is a template you will abandon by week three.

---

### Exercise

Write the three-line stand-up update and the three-line daily plan for the case study day (Tuesday at Meridian Bank). Stand-up update: one line for yesterday's outcome, one for today's intent, one for the blocker with the ask attached. Daily plan: one line each for customer-facing work, technical work, and coordination and reporting.

> **Hint** — Use the case facts: the import connector passed validation on test files yesterday; today's intent is the archive files flowing into the pipeline for Thursday's pilot review; the blocker is the six-day-old archive access request, and the ask is Marcus for one hour on the snapshot fallback plus the IT-security chase through Dana. For the plan, steal the structure of the three-line table but write every entry in your own words.

> **Worked solution** — A model stand-up update: (1) 'Yesterday: the extraction output passes the loan-origination import queue's validation on every test file.' (2) 'Today: get last year's archive files flowing into the same pipeline, because Thursday's pilot review depends on them.' (3) 'Blocker: read access to the loan archive has been with IT security for six days — Marcus, can you pair for an hour this afternoon on the snapshot connector as a fallback, and I will ask Dana to chase security from the bank side.' A model daily plan: line one (customer-facing): '16:00 demo — the fixed import re-run on real files; ask Dana to chase IT security.' Line two (technical): 'Finish the field mapping; investigate the ops team's extraction complaint.' Line three (coordination and reporting): 'Pair with Marcus 15:00; handover note to the Singapore podmate; status report by 17:15.' Your wording will differ; check that each line carries one commitment someone could hold you to.

Revision — the five points to keep. First: the stand-up is a ninety-second coordination tool with a fixed formula — outcome, intent, blocker-with-ask. Second: a blocker without an ask is a complaint; attach a named person, bounded help and a fallback, and escalate internally the moment the blocker is outside the pod. Third: the customer check-in is ten minutes, every day: their day first, priorities confirmed out loud, no risk saved for later. Fourth: the daily plan is three written lines — customer-facing, technical, coordination and reporting — written after the check-in and revisited at day's end. Fifth: the first hour directs the day; the three example days of this chapter all share the same skeleton, whether the FDE is on a bank floor, remote, or on a train to a plant.

The FDE connection — where the morning routine is used after this lesson. Basic applications, already within reach: running the stand-up formula in study-group check-ins; opening a customer conversation with their day, not yours; writing your own three-line plan for study days, which is precisely how the personal study system at the end of this course plans a week. Advanced applications, for later in the programme and the job: Course A2's communication lessons turn the ninety seconds into written craft (the same three-sentence shape reappears in email and weekly updates); the time-management lesson in A2 schedules focus blocks around customer time zones; and on real engagements the three-line plan is what your lead reads at 17:30 to know where every pod is — which is why the plan is written, not remembered.

---

## Knowledge check

**Q1. What are the three sentences of a 90-second stand-up?**

   A. Yesterday's activities, today's meetings, tomorrow's hopes
✓ B. Yesterday's outcome, today's intent, and blockers with the specific ask attached
   C. An introduction, a status list, and an apology for the blocker
   D. Team news, personal news, and a question for the manager

*Answer: B. Outcome, intent, blocker-with-ask: one sentence each, all usable by the listener. Activities and stories are not plan-around-able; outcomes and asks are.*

**Q2. In the recorded stand-up, why did the data-access blocker report work?**

   A. Because the FDE explained the whole history of the access request
✓ B. Because it paired the blocker with a named ask — Marcus for one bounded hour — and a fallback plan
   C. Because the FDE promised to work harder
   D. Because the product manager took over the problem

*Answer: B. A blocker without an ask is a complaint. The named person, the bounded help and the snapshot fallback turned it into an assignment the pod acted on before the meeting ended.*

**Q3. Why is the daily plan written down rather than kept in mind?**

   A. Because managers demand paperwork
✓ B. Because a written three-line plan can be checked at midday, adjusted honestly, and becomes the backbone of the end-of-day status report
   C. Because memory fails only on busy days
   D. Because the customer reads it hourly

*Answer: B. An unwritten plan silently renegotiates itself all day. The written three lines are a commitment someone can hold you to — and at 17:15 they are the raw material for the status report this chapter's last lesson teaches.*
