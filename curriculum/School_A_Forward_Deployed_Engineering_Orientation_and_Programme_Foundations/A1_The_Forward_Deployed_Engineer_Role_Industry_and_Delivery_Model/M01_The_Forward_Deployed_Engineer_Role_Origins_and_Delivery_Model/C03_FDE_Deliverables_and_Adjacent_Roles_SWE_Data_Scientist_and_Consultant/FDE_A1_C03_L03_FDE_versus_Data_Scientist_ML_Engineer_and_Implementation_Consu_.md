# FDE versus Data Scientist, ML Engineer and Implementation Consultant

> **A1-C03-L03 · A1 — Chapter: FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant**
> **Guided time: 60 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Place the FDE against data science, ML engineering and implementation consulting
- Set expectations with a customer about what FDEs will and will not build
- Map the programme's outcomes to real FDE job requirements and self-assess honestly

The last lesson filled two columns of the role comparison matrix — FDE and SWE. This one completes it: the data scientist, the ML engineer and the implementation consultant, and with them the chapter's closing move, promised in its first line: mapping programme outcomes to real role requirements. The method stays the same as chapter one's responsibility spectrum — build, integrate, advise — because this lesson's concepts are role boundaries, the hybrid profile and the consulting dimension: where one profession's work stops and the next profession's work starts, what the FDE blends across those lines, and which part of the blend belongs to the advisor. The understanding this chapter builds is that the FDE blends the neighbouring skills of builder, analyst and advisor, and the honest name for that is a hybrid role. The objective, as the syllabus states it: learners will be able to position the FDE against data science, ML engineering and consulting roles. The outcome is a submission: a completed four-role matrix with a written self-assessment paragraph.

> **ℹ Note** — The one sentence to carry with you: the FDE is the hybrid — the data scientist's analytical depth, the ML engineer's production instincts and the implementation consultant's customer presence, all in one person at one site — and the price of the hybrid is that no single column of the matrix is yours alone; your differentiator is that you are the one who can be left alone with the customer, the data and the keyboard at the same time.

First topic: the data scientist and ML engineer focus areas — the analyst neighbours. A data scientist is the professional who turns data into insight and models: they frame questions statistically, run experiments, assess data quality, build and evaluate models, and communicate what the evidence supports. Their focus areas are analysis and experimentation — the midday investigation from the case day, done as a whole job: hypotheses, evidence, quantified findings. An ML engineer is the professional who puts models into production and keeps them healthy: training pipelines, deployment, monitoring for drift, retraining loops — the model's life inside the systems. Where the FDE differs from both: the data scientist hands findings to someone else to act on; the ML engineer's customer is the product's pipeline; the FDE acts on the findings personally, in the customer's environment, with the customer watching — the case day's root-cause note became a staged fix, a demo and a runbook in forty-eight hours, which is the analyst-to-artefact distance this programme trains.

Second topic: the implementation consultant's strengths and limits — the advisory neighbour. An implementation consultant is the professional who installs and configures an enterprise product into a customer's organisation: requirements workshops, process redesign, configuration of the package, training plans, stakeholder alignment, go-live coordination. Their strengths are real and the FDE borrows them constantly: the consulting dimension of this role is expectation management, structured communication, and reading a room — the behaviours Course A2 teaches in full. Their limits appear exactly where the case day spent its midday: when the answer requires building code, digging through data at the keyboard, or debugging a live pipeline with stakeholders watching, the consultant coordinates and escalates; the FDE executes. The boundary is not status — a great consultant is worth their weight in trust — it is capability at the moment of need: the consultant turns organisational agreement into a plan; the FDE turns it into working software the customer can operate.

Now the syllabus's own demonstration, traced in full: one customer request — 'make the model work on our data' — through how a data scientist, a consultant and an FDE would each respond. This sentence arrives at every deployment in some form, and the three professions hear three different jobs in it:

*'Make the model work on our data' — three professions, three responses*

|  | Data scientist | Implementation consultant | FDE |
| --- | --- | --- | --- |
| What they hear | A data-quality and evaluation question: is the model's failure a data problem, a distribution shift, or a measurement problem? | An enablement and process question: are the users ready, the workflow mapped, the governance agreed? | A site problem: something between the data and the model is broken in this environment, and Thursday exists |
| First move | Pull the data: profile it, measure it against the training distribution, design an evaluation the customer accepts | Convene: workshop the workflow, map owners, sequence the rollout and the training calendar | Reproduce: run the failure on the customer's own records in their environment, today, in front of them |
| Typical output | Findings with quantified evidence and a recommended experiment plan | A phased adoption plan, RACI chart and training schedule | A working fix or integration on real data, a findings document, a runbook — the five families from lesson one |
| Where it stops | At the recommendation: someone else must implement | At the plan: someone else must build | At handover: the artefact runs without you, and the general need is written up for product |
| Blind spot | Can ship insight that never becomes software | Can ship a plan the technology cannot honour | Can over-build locally what product should own — the lesson-two boundary |

Third topic: the FDE hybrid itself — technical depth plus customer presence. The hybrid profile, in the chapter's phrase, blends the neighbouring skills of builder, analyst and advisor: the builder's working integration, the analyst's findings document, the advisor's expectation-setting — one person, one site, one Thursday. The honest version of that sentence is that the FDE is not the best builder in the building (the product SWE is), nor the best analyst (the data scientist is), nor the best advisor (the consultant is); the FDE is the only one of the four who is competent at all three simultaneously and personally present where they meet. That is the value and the trade: hybrid roles pay in breadth what they cap in depth, which is why the role exists at the frontier between a product and its customers, and why this programme is deliberately a mile wide before it is a mile deep.

That hybrid is also the frame for the chapter's third application: setting expectations with a customer about what FDEs will and will not build. The scope conversation happens at kickoff, in writing, and repeats at every change request. Its content is fixed — a short table you can say from memory:

*Setting expectations: what FDEs will and will not build*

| FDEs will build | FDEs will not build |
| --- | --- |
| Working integrations between the product and your systems, on your data | Changes to the product's core code — those go to the product team as write-ups, on the roadmap |
| Configurations that adapt the product to your workflow | New standalone products or internal tools outside the agreed scope |
| Analyses and findings documents your executives can act on | Unscoped 'quick favours' that quietly become unmaintained systems |
| Runbooks your operations team owns and operates | Permanent on-call cover for your own processes — the runbook exists so you do not need us at 02:00 |
| Enablement that transfers the skill to your team | Replacement for your engineers: we build with your team, not instead of it |

Then the chapter closes as its description promises: by mapping programme outcomes to real role requirements. The programme defines eleven learning outcomes in its architecture (Part I, 'Programme Learning Outcomes'). The chapter's exercise asks for eight of them in a table; the honest way to choose is to take the eight that entry-level FDE job requirements most directly demand, and to name the other three and where they belong. Here is the mapping — read the middle column as 'the chapter or case study already showed this', because it did:

*Eight programme outcomes mapped to FDE job requirements*

| Programme outcome (Part I, verbatim) | Where the case study showed it | The job requirement it becomes |
| --- | --- | --- |
| Translate a customer's business problem into precise technical requirements and a scoped solution | The kickoff scope table and every change request since | Own engagement scoping: requirements written, agreed and defended in writing |
| Build, test and maintain software applications end to end in Python and JavaScript/TypeScript | The site fix built, tested on real records, maintained through handover | Ship working site code — small, tested, documented — in the customer's environment |
| Design relational databases, write production SQL, and process and integrate data at scale | The nightly import: the field mapping, the re-run validation, the data investigation | Debug data pipelines on the customer's records and make the numbers trustworthy |
| Build and consume REST APIs and integrate enterprise systems such as CRM, ERP and ticketing platforms | The integration family: connectors, queues, the archive snapshot | Wire the product into the customer's systems — and know when to pull in product instead |
| Apply classical machine learning, deep learning and generative AI to real business workflows | The applied-AI product the whole pilot runs on; the findings that made the numbers defensible | Evaluate model behaviour on real data and explain it to non-technical decision-makers |
| Test, evaluate and secure applications, including AI-specific evaluation and responsible-AI practice | The demo rule — rehearsed, real versus mock stated aloud; the re-run as an evaluation set | Verify before the customer sees it: tested paths, honest demos, evidence over assurance |
| Monitor, debug and operate deployed systems with professional observability and incident habits | The runbook family, the restart procedure, the escalation tree, the 02:00 moment | Hand over operable systems: runbooks, owners, escalation rules — leave it working without you |
| Communicate decisions to technical and non-technical audiences, and deliver a complete customer solution as a capstone | The findings deck for executives; the demo; the status report; this whole chapter's matrix | Be trusted in the room: explain decisions to boards and engineers in the same week |

The three outcomes not in the table, named honestly: engineering LLM applications (prompt design, structured outputs, RAG), building agentic workflows (tool use, orchestration, human-in-the-loop), and cloud deployment with Docker, CI/CD and TLS. They are the programme's specialist-platform outcomes — they appear in FDE job requirements at senior level and in platform-heavy deployments, where the entry-level expectation is to configure and integrate around them rather than build them; the programme teaches all three in depth in Schools F and D, and an FDE who later needs them will have the foundations. Every row of the table, on the other hand, is asked for in virtually every published FDE job description: scoping, site code, data trustworthiness, integrations, evaluation on real data, handover, and communication — which is why these eight are the ones worth checking yourself against today.

> **⚠ Common mistakes at the remaining boundaries** — Common mistakes at the remaining boundaries — each one misdirects a career or an engagement. (1) Reading the FDE as a junior data scientist: applying with a notebook portfolio and no working software — the JD asks for the artefacts, the integration and the handover. (2) Reading the FDE as a consultant who codes: expecting to advise from slides — when the moment of need comes, the room turns to whoever's hands are on the keyboard. (3) The 'everything' trap in interviews and engagements: claiming all four columns at expert depth; the credible answer names the hybrid and its trade — breadth at the frontier, depth through the programme. (4) Skipping the expectations table: agreeing verbally to 'whatever it takes' at kickoff and discovering at week six that the engagement has no scope — the will/will-not table is said out loud, in writing, once. (5) Self-assessment flattery: marking strengths you admire rather than have; the next exercise asks for two cells, and the honest two are worth more than the impressive two. (6) Mapping outcomes to wishes: putting all eleven rows in the table because it feels thorough — the exercise is eight, chosen and defended.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: complete the full role matrix and mark which two cells best match your current strengths. You already have the FDE and SWE columns from the last lesson; add the data scientist and implementation consultant columns using the same five rows — goal, cadence, quality bar, ownership, path in — then mark two cells anywhere in the matrix (the two that are most true of you today, not the two you want to be true), and write the self-assessment paragraph the outcome requires: what the two cells say about you against the FDE hybrid, and which programme schools close the gap.

---

### Exercise

Complete the four-role matrix (FDE, SWE, data scientist, implementation consultant × goal, cadence, quality bar, ownership, path in) in your own words. Mark the two cells that best match your current strengths. Then write one paragraph of self-assessment: name your two cells, say what they mean against the FDE hybrid profile (builder, analyst, advisor), and name the programme schools that will close your gaps.

> **Hint** — For the new columns, anchor on artefacts and moments: the data scientist's deliverable is the finding and the evaluation; the consultant's is the plan and the adoption. Cadence in each column follows the deliverable (experiment cycles; rollout phases). Quality bar: statistical rigour and reproducibility for the DS; organisational fit and governance for the consultant. For the paragraph, use the mapping table: your two cells should let you say which of the eight job requirements you can already evidence, and Schools C, E, F and A2 are the usual gap-closers.

> **Worked solution** — A model completion. Data scientist — goal: turn data into defensible insight and models; the finding is the product. Cadence: experiment cycles in weeks; the notebook is the workbench and the findings document is the artefact. Quality bar: statistical rigour, reproducible analysis, evidence quantified — the midday investigation done as a whole job. Ownership: the analytics team; findings hand to someone else to implement. Path in: from FDE — bring site instinct; learn the experimental discipline and the statistics. Implementation consultant — goal: install the product into the organisation; adoption is the product. Cadence: phased rollouts over months; the workshop is the workbench and the plan is the artefact. Quality bar: organisational fit, governance agreed, stakeholders aligned — trust built before go-live. Ownership: the programme office with the customer's process owner. Path in: from FDE — bring technical honesty; learn the process discipline and the expectation management. A model self-assessment paragraph: 'My two cells are the analyst's findings work and the advisor's written communication — I can investigate and I can explain, which evidences the analysis and communication rows of the outcomes table, but the builder and operator rows are gaps: I have not yet shipped working software a customer operates without me. Against the hybrid profile, I am two-thirds advisor-analyst; the programme closes this in Schools C and G, where I will ship integrations and hand them over with runbooks, and Course A2 will professionalise the consulting third.' Your paragraph is right if a stranger could tell, from it alone, which two cells you marked and what you intend to do about the rest.

Revision — the six points to keep. First: the data scientist owns analysis and experiments; the ML engineer owns models in production; the consultant owns adoption and process; the FDE owns the moment where all three meet — personally, at the site. Second: 'make the model work on our data' is three different requests, and hearing which one was made is the diagnostic skill. Third: the hybrid is breadth at the frontier, traded honestly against depth — say it that way in interviews and self-assessments. Fourth: the expectations table (will build / will not build) is stated at kickoff, in writing, and re-stated at every change request. Fifth: the eight-outcome mapping is the bridge from this chapter to your CV — every row is a real job requirement, and the case study evidenced each one. Sixth: the self-assessment marks what is true today; the programme is the plan for the rest.

The FDE connection — where this chapter's close is used after this lesson. Basic applications, already within reach: keep the four-role matrix and the eight-outcome table in your portfolio; re-score both after every school you complete, and let the two marked cells migrate as your evidence grows. Advanced applications, for later in the programme and the job: Course A2 formalises the consulting third (expectation management, tone, escalation); Schools E and F build the analyst and AI depth; School G's capstone asks you to be all four roles in one engagement, and its rubric grades the handover as heavily as the code. The next chapter opens the industry you are heading into: the foundation layer of model providers and GPU infrastructure — where the product side of everything you will configure actually comes from.

---

## Knowledge check

**Q1. What separates the FDE from the data scientist on the same investigation?**

   A. The FDE uses better statistical methods
✓ B. The data scientist's deliverable is the finding; the FDE acts on the finding personally — the fix, the integration, the runbook — in the customer's environment, with the customer watching
   C. The data scientist works alone; the FDE works in teams
   D. Nothing — they are the same job at different salaries

*Answer: B. 'Make the model work on our data' is a data-quality question to a data scientist and a site problem to an FDE: the analyst hands findings to someone else to act on; the FDE turns the finding into working software the customer operates.*

**Q2. Which statement correctly frames the FDE hybrid profile?**

   A. The FDE is expert-depth in all four neighbouring roles at once
   B. The FDE is a consultant who learned to code
✓ C. The FDE blends builder, analyst and advisor — competent at all three, present where they meet — trading depth for breadth honestly, not claiming to out-build the SWE or out-advise the consultant
   D. The FDE is a junior role on the way to becoming a product manager

*Answer: C. The hybrid is the value and the trade: not the best builder, analyst or advisor in the building, but the only one competent at all three simultaneously and personally at the site where they meet.*

**Q3. Why are three of the programme's eleven outcomes left out of the eight-row job-requirement mapping?**

   A. They are obsolete and will be removed from the curriculum
✓ B. They are the specialist-platform outcomes — LLM application engineering, agentic workflows, and cloud deployment with Docker and CI/CD — which appear in FDE job requirements at senior level or platform-heavy deployments; entry level expects configuring and integrating around them, and Schools F and D teach them in depth later
   C. They belong to a different profession entirely
   D. The table ran out of rows

*Answer: B. The exercise asks for eight, chosen and defended: the eight that virtually every entry-level FDE job description asks for. The remaining three are named honestly, with their place in the programme and the career stated.*
