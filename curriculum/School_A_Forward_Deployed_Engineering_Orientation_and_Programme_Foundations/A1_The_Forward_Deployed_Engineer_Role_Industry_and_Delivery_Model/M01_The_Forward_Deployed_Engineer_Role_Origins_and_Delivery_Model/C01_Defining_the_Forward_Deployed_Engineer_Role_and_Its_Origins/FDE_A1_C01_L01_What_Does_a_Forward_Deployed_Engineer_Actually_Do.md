# What Does a Forward Deployed Engineer Actually Do?

> **A1-C01-L01 · A1 — Chapter: Defining the Forward Deployed Engineer Role and Its Origins**
> **Guided time: 90 minutes**
> **Module: The Forward Deployed Engineer: Role, Origins and Delivery Model**

## Learning objectives

- Define the forward deployed engineer role in your own plain words
- List the core responsibilities and sort them into building, integrating and advising
- Say where FDEs sit between the product company and the customer, and why that position exists

This is the first lesson of the whole programme, and it has a single job: before you touch any tool, terminal or line of code, you must know what job you are training for. Every later course is calibrated against the role definition you build here. By the end of this lesson you will write your own three-sentence definition of the forward deployed engineer role and a ten-item list of its responsibilities. That definition and that list are the lesson's outcome — keep them; the rest of the programme will keep referring back to them.

> **ℹ Note** — The one sentence to carry with you: a forward deployed engineer is an engineer whom a technology company sends to the customer's own environment to make the product succeed there — building, integrating and advising on site until the solution demonstrably works in the customer's real world. The rest of this lesson unpacks every word of that sentence, one idea at a time.

Start with the two words in the name. "Deployed" means sent somewhere to work. "Forward" means at the front — the place closest to the action. Put together, "forward deployed" describes an engineer who works at the front line: the customer's own office, factory or hospital, not the technology company's headquarters. The words come from a long field-engineering tradition. When expensive machines were built in factories — lifts, medical scanners, power turbines — someone always had to travel to the site, install the machine, connect it to that building's own systems, train the people there, and stay until it worked in that building. The machine maker could not finish the job from the factory. Software is the same: a product built at the company is only half a solution until it succeeds inside one specific customer's environment.

*Where the work happens — two engineering positions*

|  | Product engineer (at the factory) | Forward deployed engineer (at the front) |
| --- | --- | --- |
| Where they sit | The product company's office, away from customers | The customer's site, inside their real environment |
| What they build | One product, improved for thousands of customers at once | The product, fitted to one customer: configurations, integrations, small site-specific code |
| Who they talk to daily | Other engineers, a product manager, a designer | The customer's operators, analysts and managers — every working day |
| What success means | The product works for the whole market | This customer's problem is demonstrably solved in production |

A customer engagement is the paid project that creates this position: the technology company places its engineer with a customer for weeks or months, with a goal both sides signed. The customer's own environment — their data, their older systems, their people and their rules — is called, simply, the customer site. These two terms appear in almost every FDE job posting you will ever read, so fix them now: customer engagement (the project) and customer site (the place and its systems).

Why do AI companies build whole teams around this? Because powerful software only succeeds inside a specific customer environment. A model that answers brilliantly in the lab meets a customer's messy half-paper half-digital processes, twenty-year-old databases and sceptical staff — and stalls. When that started happening at scale, companies chose to staff those deals with engineers instead of support agents. That choice is the forward deployed engineer role, and it is why the role grew fast in modern AI companies. That is the honest history; the next lesson traces it in detail.

Now the middle of the lesson's promise: the responsibility spectrum. Read any FDE job posting and its duties fall into three families. Build: write code and configurations at the customer site — turning the product's settings, and sometimes a small script, into something that answers this customer's need. Integrate: connect the product to the customer's existing systems so data flows both ways — the platform reads their data, and their people see the results in tools they already use. Advise: guide the customer's people honestly — what the product can do here, what it cannot, and what has to change on their side for the value to appear. Every real responsibility is one of these three, or a mix. That is why this lesson sorts everything into exactly these categories.

*The responsibility spectrum, with one real engagement per family*

| Family | Plain meaning | What it looks like on a real engagement |
| --- | --- | --- |
| Build | Write code and configuration at the site | Forward-deployed engineers at an analytics company configure their platform for a government analyst team, so it answers that office's own questions |
| Integrate | Connect the product to the customer's existing systems | A startup FDE wires a manufacturing dashboard into the factory's own machine-data systems, on site |
| Advise | Guide the customer's people, honestly | An enterprise AI team helps a bank pilot a document assistant on real loan files, saying plainly what it can and cannot do |

An integration, by definition, is the connecting work: making two systems that were built separately exchange data and work as one. When people say "integration" in a meeting, they mean exactly this — no more, no less. And a use case is the unit that FDEs count work in: one concrete way the customer uses the product to get value — "triage incoming loan documents" is a use case; "make the bank happy" is not. You will write use cases by name in every week of this programme.

Worked example, step by step — the bank pilot. An enterprise AI team helps a bank pilot a document assistant on real loan files. Step 1 (advise): the FDE sits with the loan officers for two days, watching how a file actually travels: which screens they type into, where paper enters, what they check by eye. Step 2 (build): back at the desk, the FDE configures the assistant on a sample of the bank's real files — anonymised first, always — until it reads them the way the officers do. Step 3 (integrate): the assistant is connected to the bank's document store and its review queue, so a result lands inside the tool the officers already use; nothing new to learn, no extra window. Step 4 (advise, again): the FDE writes the one-page note on what the assistant reliably does, what it refuses to do, and what the bank must check by hand — and stays until the pilot's own numbers say it works. Build, integrate, advise: the same three families, in the same order, on almost every engagement you will ever see.

First-person accounts — the syllabus asks for them directly, because role definitions stay abstract until you hear the work described in the first person. The demonstration for this lesson is a recorded interview with an FDE describing a hospital deployment; the transcript below is a composite written for this lesson from published FDE role interviews (it is a teaching text, not a quote from one real person):

*Composite interview — an FDE describes a hospital deployment (teaching text)*

| Speaker | Transcript |
| --- | --- |
| Interviewer | What did you actually do at the hospital? |
| FDE | I spent the first week shadowing the ward clerks — watching how a discharge summary actually gets written, at 2 a.m., by tired people. Then I configured our platform so it drafts those summaries in the hospital's own format. I connected it to their records system through the interface their IT team already trusted — that took the longest, and we tested it on copies, never live files, until both sides signed it off. Then I sat with the nurses and showed them, in their words, what it gets right and what they must check by hand. I was there for eleven weeks. When I left, the ward was using it every day, and the hospital's own audit said the drafts needed 40% less correction. |
| Interviewer | What did you not do? |
| FDE | I did not sell anything, and I did not man a support line. I also did not rebuild our product for the hospital — the product is one codebase; I fitted it, I didn't fork it. |

---

### Exercise

Read the composite interview above once more. List every responsibility the FDE mentions, then sort your list into building, integrating and advising. Aim for at least eight items before you open the hint.

> **Hint** — Watch for the verbs: shadowing and showing are advising; configuring is building; connecting through the trusted interface is integrating. Testing on copies belongs to integrating (safety), but say which family each item serves.

> **Worked solution** — A faithful ten-item sort — shadow the ward clerks and watch the real process (advise); configure the platform to draft summaries in the hospital's format (build); connect it to the records system through the interface the IT team trusts (integrate); test on copies, never live files, until both sides sign off (integrate, done safely); sit with the nurses and show them in their words what it does (advise); state plainly what they must check by hand (advise); stay eleven weeks until daily use (all three); leave behind an audited result — drafts needing 40% less correction (the outcome that proves the work); not selling, not supporting (role boundaries); fitting, not forking, the product (build, at one customer).

Where FDEs sit — the last topic, and the one that decides whether a company staffs a deal with an FDE at all. Product engineering builds one codebase for many customers, at the company. Professional services — consultants — serve one customer at a time, on site. The FDE position is deliberately between them: one foot in the product (its capabilities, its roadmap, its limits) and one foot at the customer (their data, their systems, their deadlines). The position earns its keep by translating in both directions. Inward: the FDE carries the customer's reality back to the product team — "here is what the product must learn to do". Outward: the FDE carries the product's real capabilities to the customer — "here is what it can honestly do for you, this quarter". Engineers who translate in only one direction drift: they become either a travelling support desk or a salesperson with a compiler.

*The three positions on the map*

| Position | Serves | Typical deliverable | Success test |
| --- | --- | --- | --- |
| Product engineering | Many customers through one product | The product release | The product works for the market |
| The FDE (this role) | One customer at a time, on the product's behalf | Working integrations, configurations, runbooks, enablement | The customer's problem is solved in production, and the product learned something |
| Professional services / consulting | One customer at a time, product-agnostic | Advice, studies, bespoke projects | The customer is satisfied with the engagement |

> **⚠ Common mistakes about this role** — Common mistakes about this role — learn them now, because they cost real engagements later. (1) An FDE is not tech support: support answers tickets about the product; an FDE changes systems and builds at the customer. (2) An FDE is not a sales engineer: sales engineers demonstrate; FDEs deliver working software and stay accountable for it. (3) An FDE is not a coder who happens to travel: the advising half is engineering work, and on many days it is the harder half. (4) 'Forward deployed' is not military jargon — it comes from the field-engineering tradition you met at the top of this lesson. Each confusion is understandable — the role is new enough that most people have never met one.

Practical activity — the hands-on work for this lesson, exactly as the syllabus specifies it: highlight responsibilities in two job postings and sort them into building, integrating and advising. Below are two composite postings, written for this lesson from published FDE role advertisements (teaching texts, not real companies' words):

*Two composite FDE job postings (teaching texts)*

| Posting A — analytics platform company | Posting B — document AI company |
| --- | --- |
| Work directly with customer teams to configure our platform for their analysis workflows | Embed with customer operations teams to understand how their documents flow today |
| Integrate the platform with the customer's existing data sources and reporting tools | Build and connect pipelines between our assistant and the customer's document systems |
| Advise customers on honest limits: what the product can and cannot do in their environment | Advise customers on rollout: what to check by hand and what to automate first |
| Stay on site through go-live and handover, leaving runbooks the customer's team can run | Write the runbook and train the customer's own staff before you leave |

---

### Exercise

Using the two postings above: (a) highlight every responsibility phrase, (b) sort them into building, integrating and advising, and (c) write your own three-sentence definition of the FDE role plus a ten-item responsibility list. This is the lesson's outcome — take it seriously; it is your first portfolio artefact.

> **Hint** — For the definition, use the shape: one sentence on where the FDE works, one on the three responsibilities, one on what success means. For the list, aim for a mix across all three families — at least three items each.

> **Worked solution** — Model definition (yours may differ in wording — that is fine): A forward deployed engineer is an engineer whom a technology company sends to work inside a customer's own environment. They build configurations and code at the site, integrate the product with the customer's existing systems, and advise the customer's people honestly about what the product can and cannot do. Success is reached only when the solution demonstrably works in the customer's production environment — and the product team has learned from it. Model ten-item list: configure the platform for the customer's workflows (build); write small site-specific code where the product needs it (build); connect the product to the customer's data sources (integrate); wire results into tools the customer already uses (integrate); test integrations on copies before live data (integrate, safely); embed with the customer's team to learn the real process (advise); state the product's honest limits in writing (advise); train the customer's staff and leave a runbook (advise); stay through go-live and handover (all three); carry the customer's reality back to the product team (the between-both-worlds responsibility).

Revision — the five points to keep. First: "forward deployed" means working at the customer's front line, from the field-engineering tradition. Second: the work is three families — build, integrate, advise — and every responsibility sorts into them. Third: an integration connects separately built systems; a use case is one concrete way a customer gets value; a customer engagement is the project; the customer site is the place and its systems. Fourth: FDEs sit between product engineering and professional services, translating in both directions. Fifth: the role exists because powerful software only succeeds inside specific customer environments — someone has to make it succeed there.

The FDE connection — where this knowledge is used after this lesson. Basic applications, already within reach: explaining the role accurately to a non-technical listener (the composite interview is your template); reading a job posting and knowing within a minute which family each duty belongs to; naming the deliverables of an engagement. Advanced applications, for later in the programme and in the job: deciding when a company staffs a deal with FDEs instead of support staff; explaining the role to a customer's project manager on a first call; choosing between an FDE and a solutions architect when scoping a deal. The boundary between basic and advanced is exactly the boundary between defining the role — today — and running engagements on it, which the rest of the programme builds toward, one course at a time.

---

## Knowledge check

**Q1. In your own words: what does "forward deployed" mean?**

   A. Working at the company's headquarters, building one product for everyone
✓ B. Sent to the customer's own environment to make the product succeed there
   C. Answering support tickets from home
   D. Selling software over the phone

*Answer: B. Forward = at the front, closest to the customer; deployed = sent there to work. The field-engineering tradition, applied to software.*

**Q2. Which of these is an integration responsibility?**

   A. Writing a weekly status report
✓ B. Connecting the product to the customer's document store so data flows both ways
   C. Choosing the office wallpaper
   D. Approving the invoice

*Answer: B. Integration = connecting separately built systems so they exchange data and work as one. Reports and invoices are not system connections.*

**Q3. Where do FDEs sit, and why does the position exist?**

   A. Inside the product team only — they are product engineers who travel
   B. Inside the customer's team only — they are consultants
✓ C. Between the product company and the customer, translating in both directions
   D. Nowhere in particular — the title is decorative

*Answer: C. One foot in the product, one at the customer: carrying the customer's reality inward and the product's honest capabilities outward.*
