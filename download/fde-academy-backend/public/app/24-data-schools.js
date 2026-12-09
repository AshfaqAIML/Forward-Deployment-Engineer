/* ============ FDE Academy — data part 24: the 2026 FDE Programme master curriculum — the 18 schools ============
   SOURCE OF TRUTH: FDE_Programme_Master_Curriculum_Architecture.pdf
   (Master Curriculum Architecture & Source-of-Truth Syllabus, v1.0, issued
   04 December 2026). Every school, course, module, chapter and lesson below
   is reproduced exactly as labelled in that document: codes, titles, tags,
   stages and guided hours. Generated from the document by
   scripts/work/parse_master_curriculum.py + gen_schools_data.py — do not
   hand-edit; regenerate from the PDF instead.

   Hierarchy: Programme → School → Course → Module → Chapter → Lesson.
   Scale: 18 schools · 42 courses · 109 modules · 288 chapters · 988 lessons ·
   1,130 guided hours over 48 weeks.

   This file is the SYLLABUS architecture only (the Schools section). The
   taught lessons with interactive content live in the Courses section — the
   two structures are deliberately kept separate. */
"use strict";

/* The four programme stages (Part I, section 2 of the document). */
const MCS_STAGES = [
  {
    "code": "S1",
    "title": "Foundations of Computing and Software Engineering",
    "weeks": 12,
    "hours": 270,
    "schools": "A–D"
  },
  {
    "code": "S2",
    "title": "Core Software, Data and Web Engineering",
    "weeks": 9,
    "hours": 220,
    "schools": "E–G"
  },
  {
    "code": "S3",
    "title": "AI Application Engineering and Cloud Deployment",
    "weeks": 17,
    "hours": 405,
    "schools": "H–N"
  },
  {
    "code": "S4",
    "title": "Customer-Facing Engineering, Capstone and Career",
    "weeks": 10,
    "hours": 235,
    "schools": "O–R"
  }
];

/* The complete school → course → module → chapter → lesson hierarchy. */
const MCS = {
  meta: {
    programme: "Forward Deployed Engineer — Entry-Level to Job-Ready Programme",
    document: "Master Curriculum Architecture & Source-of-Truth Syllabus",
    version: "1.0 (approved baseline for development)",
    issued: "04 December 2026",
  },
  scale: {
  "courses": 42,
  "modules": 109,
  "chapters": 288,
  "lessons": 988,
  "schools": 18,
  "hours": 1130,
  "weeks": 48
},
  schools: [
 {
  "code": "A",
  "title": "Forward Deployed Engineering Orientation and Programme Foundations",
  "stage": "S1",
  "tag": "Core",
  "hours": 45,
  "description": "School A is the entry point of the programme and assumes no engineering experience at all. Learners meet the forward deployed engineer role, trace its origins and walk through a realistic working day at a customer site. They then map the AI solutions industry, from foundation model providers to consultancies and system integrators, and study how enterprises adopt AI in practice. The school closes by orienting learners inside the programme itself and building a personal study system designed to survive 48 weeks. Alongside this context, learners install the professional working practices — written communication, documentation habits, consulting behaviours and remote teamwork — that customer-facing engineers rely on every day.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 14,
   "lessons": 45
  },
  "courses": [
   {
    "code": "A1",
    "title": "The Forward Deployed Engineer: Role, Industry and Delivery Model",
    "tag": "core",
    "stage": "S1",
    "hours": 25,
    "description": "This course introduces the forward deployed engineer as a professional role: where it came from, what its practitioners do all day, and how they deliver value at customer sites. Learners map the AI solutions industry,",
    "counts": {
     "modules": 3,
     "chapters": 8,
     "lessons": 25
    },
    "modules": [
     {
      "code": "A1-M01",
      "title": "The Forward Deployed Engineer: Role, Origins and Delivery Model",
      "chapters": [
       {
        "code": "A1-C01",
        "title": "Defining the Forward Deployed Engineer Role and Its Origins",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C01-L01",
          "title": "What Does a Forward Deployed Engineer Actually Do?",
          "hours": 1.5
         },
         {
          "code": "A1-C01-L02",
          "title": "From Field Engineering to Forward Deployment: Origins of the Role",
          "hours": 1.0
         },
         {
          "code": "A1-C01-L03",
          "title": "Where FDEs Sit: Org Charts, Teams and Triggering Conditions",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "A1-C02",
        "title": "A Day in the Life of a Forward Deployed Engineer",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C02-L01",
          "title": "Morning on Site: Stand-Ups, Customer Check-Ins and Daily Planning",
          "hours": 1.0
         },
         {
          "code": "A1-C02-L02",
          "title": "Midday Deep Work: Integration Tasks, Data Investigation and Problem Solving",
          "hours": 1.0
         },
         {
          "code": "A1-C02-L03",
          "title": "Afternoon Demos, Handovers and the End-of-Day Status Report",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "A1-C03",
        "title": "FDE Deliverables and Adjacent Roles: SWE, Data Scientist and Consultant",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C03-L01",
          "title": "Deliverable Types: Integrations, Configurations, Analyses, Runbooks and Enablement",
          "hours": 1.0
         },
         {
          "code": "A1-C03-L02",
          "title": "FDE versus Software Engineer: Product Code versus Site Code",
          "hours": 1.0
         },
         {
          "code": "A1-C03-L03",
          "title": "FDE versus Data Scientist, ML Engineer and Implementation Consultant",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "A1-M02",
      "title": "The AI Solutions Industry and Enterprise Adoption Landscape",
      "chapters": [
       {
        "code": "A1-C04",
        "title": "Mapping the AI Solutions Industry: Providers, Platforms and Services",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C04-L01",
          "title": "The Foundation Layer: Model Providers and GPU Infrastructure",
          "hours": 1.0
         },
         {
          "code": "A1-C04-L02",
          "title": "Platforms and SaaS: Applied AI Products for Business Users",
          "hours": 1.0
         },
         {
          "code": "A1-C04-L03",
          "title": "The Services Layer: Consultancies, Integrators and Managed Services",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "A1-C05",
        "title": "How Enterprises Adopt AI: Stages, Barriers and Value",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C05-L01",
          "title": "The Adoption Curve: Awareness, Pilot, Proof and Production Scale",
          "hours": 1.5
         },
         {
          "code": "A1-C05-L02",
          "title": "Why AI Pilots Stall: Data Readiness, Trust, Skills and Compliance",
          "hours": 1.0
         },
         {
          "code": "A1-C05-L03",
          "title": "Where Value Concentrates: Use Cases That Reach Production",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "A1-C06",
        "title": "Buyers, Users and Stakeholders in Enterprise AI Purchases",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C06-L01",
          "title": "Buyer Personas: Who Signs and What They Fear",
          "hours": 1.0
         },
         {
          "code": "A1-C06-L02",
          "title": "User Personas: The People Who Actually Touch the System",
          "hours": 1.0
         },
         {
          "code": "A1-C06-L03",
          "title": "Stakeholder Mapping for a Live Engagement",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "A1-M03",
      "title": "Programme Roadmap, Portfolio-First Learning and Personal Study System",
      "chapters": [
       {
        "code": "A1-C07",
        "title": "The Programme Roadmap: Stages, Schools and Portfolio-First Learning",
        "hours": 4.0,
        "lessons": [
         {
          "code": "A1-C07-L01",
          "title": "Programme Architecture: Stages, Schools and the Hour Map",
          "hours": 1.0
         },
         {
          "code": "A1-C07-L02",
          "title": "Stage-by-Stage Tour: From Computing Foundations to Customer Delivery",
          "hours": 1.0
         },
         {
          "code": "A1-C07-L03",
          "title": "The Assessment Model: Quizzes, Assignments, Projects and Gates",
          "hours": 1.0
         },
         {
          "code": "A1-C07-L04",
          "title": "Portfolio-First Learning: Evidence over Certificates",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "A1-C08",
        "title": "Building a Personal Study System That Survives 48 Weeks",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A1-C08-L01",
          "title": "The Weekly Study Workflow: Plan, Learn, Build, Reflect, Publish",
          "hours": 1.0
         },
         {
          "code": "A1-C08-L02",
          "title": "Your Learning Environment: Notes, Tasks and Reference Tracking",
          "hours": 1.0
         },
         {
          "code": "A1-C08-L03",
          "title": "Drafting the Personal Learning Plan",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "A2",
    "title": "Professional Working Practices for Customer-Facing Engineers",
    "tag": "core",
    "stage": "S1",
    "hours": 20,
    "description": "This course installs the working practices that customer-facing engineers rely on daily: writing clear emails, status updates and meeting notes; maintaining engineer-grade documentation; and behaving like a consultant inside delivery teams. Learners practise async collaboration, time management, feedback and professional ethics. Every topic is exercised on a running case study, Meridian Bank's document automation pilot, through realistic written artefacts. What the learner will study.  Professional email structure, tone and weekly status update writing  Meeting preparation, live note-taking, minutes and action-item tracking  Async collaboration norms and remote teamwork tools  Documentation types: READMEs, runbooks and decision records  Consulting behaviours: expectation management, difficult conversations and escalation  Delivery team roles, time management, feedback and professional ethics Why this subject matters for an FDE. FDEs live in front of customers: their emails, notes and updates are often the only visible evidence of their work. Weak writing and unmanaged expectations destroy more engagements than weak code. This course builds the professional surface of the engineer from week one.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "A2-M01",
      "title": "Engineering Communication and Documentation Fundamentals",
      "chapters": [
       {
        "code": "A2-C01",
        "title": "Writing Emails and Status Updates That Customers Read",
        "hours": 4.0,
        "lessons": [
         {
          "code": "A2-C01-L01",
          "title": "Email Anatomy: Subject Lines, Opening Context and One Clear Ask",
          "hours": 1.0
         },
         {
          "code": "A2-C01-L02",
          "title": "The Weekly Status Update: Progress, Plan, Risks and Asks",
          "hours": 1.5
         },
         {
          "code": "A2-C01-L03",
          "title": "Tone, Register and Plain Language for Customer-Facing Engineers",
          "hours": 1.0
         },
         {
          "code": "A2-C01-L04",
          "title": "The Editing Pass: Cutting Words, Formatting for Skimmers, Proofreading",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "A2-C02",
        "title": "Meeting Preparation, Notes and Action-First Follow-Up",
        "hours": 4.0,
        "lessons": [
         {
          "code": "A2-C02-L01",
          "title": "Before the Meeting: Agendas, Roles and Desired Outcomes",
          "hours": 1.0
         },
         {
          "code": "A2-C02-L02",
          "title": "Live Note-Taking: Capturing Decisions, Actions and Open Questions",
          "hours": 1.0
         },
         {
          "code": "A2-C02-L03",
          "title": "Publishing Minutes and Chasing Action Items",
          "hours": 1.0
         },
         {
          "code": "A2-C02-L04",
          "title": "Async-First Collaboration: Channels, Threads and Time Zones",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "A2-C03",
        "title": "Engineer Documentation: Runbooks, READMEs and Knowledge Habits",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A2-C03-L01",
          "title": "Documentation Types: READMEs, Runbooks, Decision Records",
          "hours": 1.0
         },
         {
          "code": "A2-C03-L02",
          "title": "Writing for Rereaders: Structure, Headings and Searchability",
          "hours": 1.5
         },
         {
          "code": "A2-C03-L03",
          "title": "The Documentation Habit: Personal Knowledge Bases and Team Norms",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "A2-M02",
      "title": "Consulting Mindset, Teamwork and Remote Collaboration",
      "chapters": [
       {
        "code": "A2-C04",
        "title": "The Consulting Mindset: Expectations, Trust and Difficult Conversations",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A2-C04-L01",
          "title": "Earning Trusted-Advisor Status: Consulting Behaviours That Work",
          "hours": 1.0
         },
         {
          "code": "A2-C04-L02",
          "title": "Expectation Management: Scope, Timelines and Bad News Early",
          "hours": 1.5
         },
         {
          "code": "A2-C04-L03",
          "title": "Saying No, Offering Alternatives and Escalating Well",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "A2-C05",
        "title": "Delivery Teams, Remote Collaboration and Time Management",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A2-C05-L01",
          "title": "Roles on a Delivery Team: FDE, PM, SWE and Customer Counterparts",
          "hours": 1.0
         },
         {
          "code": "A2-C05-L02",
          "title": "Remote Collaboration Tools, Hybrid Meetings and Etiquette",
          "hours": 1.0
         },
         {
          "code": "A2-C05-L03",
          "title": "Time Management for Field Engineers: Calendars, Focus and Travel",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "A2-C06",
        "title": "Feedback, Ethics and Your First 90 Days",
        "hours": 3.0,
        "lessons": [
         {
          "code": "A2-C06-L01",
          "title": "Giving and Receiving Feedback: The SBI Model in Practice",
          "hours": 1.0
         },
         {
          "code": "A2-C06-L02",
          "title": "Professional Ethics: Data Privacy, Honesty and Scope Boundaries",
          "hours": 1.0
         },
         {
          "code": "A2-C06-L03",
          "title": "Your First 90 Days as a Junior FDE",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "B",
  "title": "Computer Systems, Networks and Computational Thinking",
  "stage": "S1",
  "tag": "Core",
  "hours": 75,
  "description": "This school takes absolute beginners from treating the computer as a magic box to holding an accurate working model of the entire machine stack. Learners study how CPUs, memory, storage, operating systems and processes behave, how data is represented in binary and hexadecimal, and how packets, IP addresses, DNS, HTTP, TLS and browsers combine to deliver the web. A parallel stream builds computational thinking: decomposition, pattern recognition, abstraction, algorithms, pseudocode, boolean logic and boundary-case discipline are learned before any programming syntax exists. The school closes with files, text encoding, the structured data formats that move the world's data (CSV, JSON, XML and YAML) and a working map of the enterprise software ecosystem from CRM and ERP to SaaS and open-source licensing. Every topic is taught from first principles with concrete demonstrations and no assumed knowledge.",
  "counts": {
   "courses": 3,
   "modules": 7,
   "chapters": 19,
   "lessons": 57
  },
  "courses": [
   {
    "code": "B1",
    "title": "How Computers, Operating Systems and the Internet Work",
    "tag": "core",
    "stage": "S1",
    "hours": 30,
    "description": "This course gives absolute beginners a complete, first-principles mental model of the machines they will work on for the rest of their careers. Learners study computer hardware (CPU, memory, storage), binary and hexadecimal data representation, and what operating systems actually do. The second third explains networks: packets, IP addresses, DNS, HTTP, browsers, TLS, latency and bandwidth, ending with where APIs live. The final third follows software from source code to running program: compilers versus interpreters, packages, dependencies, runtimes, and the SaaS, on-premise and cloud delivery models. Every concept is anchored in observable behaviour — the Task Manager, browser developer tools and hex viewers make the invisible visible. What the learner will study.  CPU instruction cycles, the memory hierarchy and storage technologies  Binary and hexadecimal number systems and how bits encode numbers, text, images and sound  Operating system responsibilities: processes, scheduling, memory management and virtualisation  Packet-based networking: IP addresses, ports, routing, DNS, HTTP request/response and TLS  Compilers, interpreters, packages, dependencies, runtimes and execution environments  Software delivery models: SaaS, on-premise deployment and cloud-hosted applications Why this subject matters for an FDE. FDEs diagnose customer issues that span hardware limits, network behaviour and software packaging, and they must reason about performance and errors without necessarily administering the systems themselves. This course supplies the hardware-to-web mental model that makes such reasoning possible, and the vocabulary to discuss it credibly with customer engineers.",
    "counts": {
     "modules": 3,
     "chapters": 8,
     "lessons": 24
    },
    "modules": [
     {
      "code": "B1-M01",
      "title": "Computer Architecture, Data Representation and Operating Systems",
      "chapters": [
       {
        "code": "B1-C01",
        "title": "The Machine Underneath: CPUs, Memory and Storage",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B1-C01-L01",
          "title": "What a Computer Actually Is: Input, Processing, Output",
          "hours": 1.5
         },
         {
          "code": "B1-C01-L02",
          "title": "Inside the CPU: The Fetch-Decode-Execute Cycle",
          "hours": 1.5
         },
         {
          "code": "B1-C01-L03",
          "title": "From Registers to Hard Drives: The Memory Hierarchy",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "B1-C02",
        "title": "Bits, Bytes and Number Systems: How Computers Represent Everything",
        "hours": 3.5,
        "lessons": [
         {
          "code": "B1-C02-L01",
          "title": "Counting in Binary: How Two Digits Represent Any Number",
          "hours": 1.0
         },
         {
          "code": "B1-C02-L02",
          "title": "Hexadecimal: The Programmer's Shorthand for Bit Patterns",
          "hours": 1.0
         },
         {
          "code": "B1-C02-L03",
          "title": "From Bits to Meaning: Encoding Numbers, Text, Images and Sound",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B1-C03",
        "title": "What an Operating System Actually Does",
        "hours": 3.5,
        "lessons": [
         {
          "code": "B1-C03-L01",
          "title": "The OS as Manager: Processes, Memory and Devices",
          "hours": 1.5
         },
         {
          "code": "B1-C03-L02",
          "title": "Programs versus Processes: How Many Apps Run at Once",
          "hours": 1.0
         },
         {
          "code": "B1-C03-L03",
          "title": "Virtual Machines and Hypervisors: Many Computers on One Host",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "B1-M02",
      "title": "Networks, the Internet and the Web Platform",
      "chapters": [
       {
        "code": "B1-C04",
        "title": "How Data Travels: Packets, Addresses and Routing",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B1-C04-L01",
          "title": "What a Network Is and Why Clients Ask Servers",
          "hours": 1.0
         },
         {
          "code": "B1-C04-L02",
          "title": "IP Addresses, Ports and the Journey of a Packet",
          "hours": 1.5
         },
         {
          "code": "B1-C04-L03",
          "title": "DNS: How Names Become Addresses",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B1-C05",
        "title": "HTTP, the Web Platform and How Browsers Work",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B1-C05-L01",
          "title": "Anatomy of an HTTP Request and Response",
          "hours": 1.5
         },
         {
          "code": "B1-C05-L02",
          "title": "Status Codes, Cookies and Staying Logged In",
          "hours": 1.0
         },
         {
          "code": "B1-C05-L03",
          "title": "Inside the Browser: Rendering, JavaScript and Where APIs Live",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B1-C06",
        "title": "TLS, Latency and the Realities of Network Performance",
        "hours": 3.0,
        "lessons": [
         {
          "code": "B1-C06-L01",
          "title": "TLS and the Padlock: What HTTPS Actually Protects",
          "hours": 1.0
         },
         {
          "code": "B1-C06-L02",
          "title": "Latency versus Bandwidth: Why Fast Connections Still Feel Slow",
          "hours": 1.0
         },
         {
          "code": "B1-C06-L03",
          "title": "Where APIs Live: Servers, Datacentres and the Cloud",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "B1-M03",
      "title": "How Software Is Built, Packaged and Run",
      "chapters": [
       {
        "code": "B1-C07",
        "title": "From Source Code to Running Program",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B1-C07-L01",
          "title": "Source Code, Machine Code and What a Compiler Does",
          "hours": 1.5
         },
         {
          "code": "B1-C07-L02",
          "title": "Interpreters and Why Python Behaves Differently from C",
          "hours": 1.5
         },
         {
          "code": "B1-C07-L03",
          "title": "Runtimes and Environments: Why the Same Program Differs Across Machines",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "B1-C08",
        "title": "Packages, Installers and the Software Delivery Models",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B1-C08-L01",
          "title": "What a Package Is: Libraries, Versions and Dependencies",
          "hours": 1.5
         },
         {
          "code": "B1-C08-L02",
          "title": "Package Managers and Installers: How Software Reaches Machines",
          "hours": 1.0
         },
         {
          "code": "B1-C08-L03",
          "title": "SaaS versus On-Premise versus Cloud: Where Enterprise Software Runs",
          "hours": 1.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "B2",
    "title": "Computational Thinking, Logic and Problem Solving",
    "tag": "core",
    "stage": "S1",
    "hours": 25,
    "description": "Before learners write a single line of code, this course teaches them to think the way programs demand. Learners practise decomposition, pattern recognition and abstraction, then express solutions as precise step-by-step algorithms using flowcharts and pseudocode. The second module adds boolean logic, truth tables and the boundary-case discipline that separates professional work from hopeful guessing. Throughout, solutions are traced and improved by hand, building the mental models that make every later programming course dramatically easier. What the learner will study.  Decomposition of large, vague problems into ordered, solvable steps  Pattern recognition and abstraction applied to everyday and business situations  Algorithms as precise recipes, expressed through flowcharts and pseudocode  Hand-tracing of state changes through trace tables  Boolean logic, truth tables and combining conditions without ambiguity  Boundary and edge-case thinking, iteration and comparing alternative solutions Why this subject matters for an FDE.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 18
    },
    "modules": [
     {
      "code": "B2-M01",
      "title": "Problem Decomposition, Algorithms and Abstraction",
      "chapters": [
       {
        "code": "B2-C01",
        "title": "Solving Big Problems by Breaking Them Apart",
        "hours": 4.5,
        "lessons": [
         {
          "code": "B2-C01-L01",
          "title": "What Computational Thinking Is and Why Engineers Use It",
          "hours": 1.5
         },
         {
          "code": "B2-C01-L02",
          "title": "Decomposition: Splitting Wicked Problems into Manageable Steps",
          "hours": 1.5
         },
         {
          "code": "B2-C01-L03",
          "title": "Pattern Recognition: Finding the Repeated Structure",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B2-C02",
        "title": "Algorithms as Recipes: Flowcharts and Pseudocode",
        "hours": 4.5,
        "lessons": [
         {
          "code": "B2-C02-L01",
          "title": "What Makes an Algorithm an Algorithm",
          "hours": 1.5
         },
         {
          "code": "B2-C02-L02",
          "title": "Drawing Logic: Flowcharts with Standard Symbols",
          "hours": 1.5
         },
         {
          "code": "B2-C02-L03",
          "title": "Writing Pseudocode: Logic Without Syntax Barriers",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B2-C03",
        "title": "Abstraction, Hand-Tracing and Modelling Real Processes",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B2-C03-L01",
          "title": "Abstraction: Hiding Detail to See the Essential Structure",
          "hours": 1.5
         },
         {
          "code": "B2-C03-L02",
          "title": "Hand-Tracing: Executing Algorithms with a Trace Table",
          "hours": 1.5
         },
         {
          "code": "B2-C03-L03",
          "title": "Modelling Everyday Problems from Start to Finish",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "B2-M02",
      "title": "Logic, Precision and Structured Solution Design",
      "chapters": [
       {
        "code": "B2-C04",
        "title": "Boolean Logic, Truth Tables and Precise Conditions",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B2-C04-L01",
          "title": "True or False: The Grammar of Conditions",
          "hours": 1.5
         },
         {
          "code": "B2-C04-L02",
          "title": "Truth Tables: Complete Maps of a Condition",
          "hours": 1.5
         },
         {
          "code": "B2-C04-L03",
          "title": "Combining Conditions Without Ambiguity",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "B2-C05",
        "title": "Edge Cases, Boundaries and the Discipline of Precision",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B2-C05-L01",
          "title": "The Peanut Butter Sandwich Lesson: Why Vague Instructions Fail",
          "hours": 1.5
         },
         {
          "code": "B2-C05-L02",
          "title": "Boundary Thinking: Zero, One, Empty and Everything Past the Limit",
          "hours": 1.5
         },
         {
          "code": "B2-C05-L03",
          "title": "Designing Test Inputs Before Designing Solutions",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "B2-C06",
        "title": "Iterating, Comparing and Choosing Between Solutions",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B2-C06-L01",
          "title": "Iteration Cycles: Improving a Solution on Purpose",
          "hours": 1.5
         },
         {
          "code": "B2-C06-L02",
          "title": "Why Some Solutions Scale Better Than Others",
          "hours": 1.5
         },
         {
          "code": "B2-C06-L03",
          "title": "Choosing Between Approaches: The Trade-off Conversation",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "B3",
    "title": "Data Formats, Files and the Enterprise Software Ecosystem",
    "tag": "core",
    "stage": "S1",
    "hours": 20,
    "description": "Every system an FDE touches exchanges data in files, and every customer runs an ecosystem of enterprise software. This course opens with how files work — filesystems, paths, text versus binary, and how UTF-8 encodes the world's writing. Learners then master the four exchange formats they will meet constantly — CSV, JSON, XML and YAML — including validation and the schema idea. The course closes with a working map of enterprise software: CRM, ERP and BI systems, the SaaS landscape, licensing models and where FDE solutions plug in. What the learner will study.  Filesystems, folders, paths and file organisation across operating systems  Text versus binary files and how hex viewers reveal the difference  Character encodings from ASCII to Unicode and UTF-8  CSV structure, quoting rules and common import failures  JSON documents, nesting and validation  XML and YAML awareness for configuration and enterprise data",
    "counts": {
     "modules": 2,
     "chapters": 5,
     "lessons": 15
    },
    "modules": [
     {
      "code": "B3-M01",
      "title": "Files, Text Encoding and Structured Data Formats",
      "chapters": [
       {
        "code": "B3-C01",
        "title": "Filesystems, Paths and the Text-versus-Binary Divide",
        "hours": 4.0,
        "lessons": [
         {
          "code": "B3-C01-L01",
          "title": "Files, Folders and Paths: How a Filesystem Organises Everything",
          "hours": 1.5
         },
         {
          "code": "B3-C01-L02",
          "title": "Text versus Binary: What a Hex Viewer Reveals",
          "hours": 1.0
         },
         {
          "code": "B3-C01-L03",
          "title": "ASCII, Unicode and UTF-8: Where Mojibake Comes From",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B3-C02",
        "title": "CSV and JSON: The Workhorse Formats of Data Exchange",
        "hours": 4.5,
        "lessons": [
         {
          "code": "B3-C02-L01",
          "title": "CSV Files: Rows, Delimiters and the Quoting Rules That Bite",
          "hours": 1.5
         },
         {
          "code": "B3-C02-L02",
          "title": "JSON Documents: Objects, Arrays and Nested Data",
          "hours": 1.5
         },
         {
          "code": "B3-C02-L03",
          "title": "Schemas: Agreements About What Valid Data Looks Like",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B3-C03",
        "title": "XML, YAML and Choosing the Right Format",
        "hours": 2.5,
        "lessons": [
         {
          "code": "B3-C03-L01",
          "title": "XML: Tags, Attributes and Where It Still Runs the Enterprise",
          "hours": 1.0
         },
         {
          "code": "B3-C03-L02",
          "title": "YAML: Configuration Files and Their Punctuation Traps",
          "hours": 1.0
         },
         {
          "code": "B3-C03-L03",
          "title": "Choosing Between CSV, JSON, XML and YAML",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "B3-M02",
      "title": "The Enterprise Software Ecosystem and Tool Landscape",
      "chapters": [
       {
        "code": "B3-C04",
        "title": "A Working Map of Enterprise Software Categories",
        "hours": 4.5,
        "lessons": [
         {
          "code": "B3-C04-L01",
          "title": "What 'Enterprise Software' Means: Systems, Buyers and Processes",
          "hours": 1.5
         },
         {
          "code": "B3-C04-L02",
          "title": "CRM, ERP and HR Systems: Where an Organisation's Data Lives",
          "hours": 1.5
         },
         {
          "code": "B3-C04-L03",
          "title": "BI Tools, Data Warehouses and the Analytics Layer",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "B3-C05",
        "title": "Licences, the SaaS Landscape and Where FDE Solutions Plug In",
        "hours": 4.5,
        "lessons": [
         {
          "code": "B3-C05-L01",
          "title": "Open Source versus Proprietary: Reading Licences Without a Lawyer",
          "hours": 1.5
         },
         {
          "code": "B3-C05-L02",
          "title": "The SaaS Landscape: Subscriptions, Multitenancy and Marketplaces",
          "hours": 1.5
         },
         {
          "code": "B3-C05-L03",
          "title": "Where FDE Solutions Plug In: Extending, Not Replacing",
          "hours": 1.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "C",
  "title": "Python Programming and Software Engineering",
  "stage": "S1",
  "tag": "Core",
  "hours": 105,
  "description": "School C turns motivated beginners into confident intermediate Python programmers with sound software engineering habits. Learners start by installing and running Python on their own machines, then progress through syntax, core data types, collections, control flow, functions, files and exceptions. The flagship course, C1, finishes with three guided mini-projects that combine standard-library modules, command-line interfaces and logging into working tools. C2 raises the engineering bar with object-oriented design, SOLID principles, refactoring, type hints and linting, so that code is readable by teammates and customers. C3 closes the school with data structures, complexity analysis and practical algorithms applied to realistic data-wrangling tasks. By the end of the school, learners write Python that other engineers are willing to review, extend and deploy.",
  "counts": {
   "courses": 3,
   "modules": 10,
   "chapters": 24,
   "lessons": 74
  },
  "courses": [
   {
    "code": "C1",
    "title": "Python Programming from Beginner to Intermediate",
    "tag": "core",
    "stage": "S1",
    "hours": 55,
    "description": "C1 is the programme's flagship language course, taking learners from a blank laptop to confident intermediate Python across five modules. It begins with environment setup, syntax and error literacy, then builds core data types, collections, control flow and functions. Files, exceptions, imports, pip and virtual environments follow, so that programs survive real data and other machines. The course closes with intermediate patterns, including comprehensions, generators, datetime, json, csv, argparse and logging, applied in three guided mini-projects. What the learner will study.  Installing Python and building a VS Code working environment  Core data types, strings and collection structures  Control flow, functions and program organisation  Files, exceptions, modules, pip and virtual environments  Intermediate patterns: comprehensions, generators and standard-library tooling  Three guided mini-projects delivered as command-line tools Why this subject matters for an FDE. Forward Deployed Engineers prototype, integrate and automate in Python on customer machines. Fluency in this course underpins every later school, from databases and data engineering to backend development and AI applications.",
    "counts": {
     "modules": 5,
     "chapters": 12,
     "lessons": 38
    },
    "modules": [
     {
      "code": "C1-M01",
      "title": "Python Environment, Syntax and First Programs",
      "chapters": [
       {
        "code": "C1-C01",
        "title": "Setting Up Python and the VS Code Workspace",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C01-L01",
          "title": "Installing Python 3 on Windows, macOS and Linux",
          "hours": 2.0
         },
         {
          "code": "C1-C01-L02",
          "title": "Configuring VS Code with the Python Extension",
          "hours": 2.0
         },
         {
          "code": "C1-C01-L03",
          "title": "Running Scripts and the REPL from the Terminal",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "C1-C02",
        "title": "Python Syntax, Statements and First Error Messages",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C02-L01",
          "title": "Indentation, Comments and the Shape of a Program",
          "hours": 2.0
         },
         {
          "code": "C1-C02-L02",
          "title": "Expressions, Statements and Step-by-Step Evaluation",
          "hours": 2.0
         },
         {
          "code": "C1-C02-L03",
          "title": "Decoding Tracebacks and Fixing First-Program Bugs",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "C1-M02",
      "title": "Core Data Types and Collection Structures",
      "chapters": [
       {
        "code": "C1-C03",
        "title": "Numbers, Strings, Booleans and None in Practice",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C03-L01",
          "title": "Integers, Floats and the Limits of Arithmetic",
          "hours": 2.0
         },
         {
          "code": "C1-C03-L02",
          "title": "String Methods, Slicing and f-String Formatting",
          "hours": 2.0
         },
         {
          "code": "C1-C03-L03",
          "title": "Booleans, None and Truthiness in Conditions",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "C1-C04",
        "title": "Lists, Tuples, Dictionaries and Sets",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C04-L01",
          "title": "Lists and Tuples: Ordered Data and Mutability",
          "hours": 2.0
         },
         {
          "code": "C1-C04-L02",
          "title": "Dictionaries as Key-Value Lookup Tables",
          "hours": 2.0
         },
         {
          "code": "C1-C04-L03",
          "title": "Sets, Nesting and Choosing the Right Collection",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "C1-M03",
      "title": "Control Flow, Functions and Program Organisation",
      "chapters": [
       {
        "code": "C1-C05",
        "title": "Branching and Looping: Controlling Program Flow",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C05-L01",
          "title": "Writing Decision Chains with if, elif and else",
          "hours": 2.0
         },
         {
          "code": "C1-C05-L02",
          "title": "Looping with for, range, break and continue",
          "hours": 2.0
         },
         {
          "code": "C1-C05-L03",
          "title": "while Loops and Designing Loop Exit Conditions",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "C1-C06",
        "title": "Functions, Scope and Readable Program Structure",
        "hours": 5.5,
        "lessons": [
         {
          "code": "C1-C06-L01",
          "title": "Defining Functions with Parameters and return",
          "hours": 2.0
         },
         {
          "code": "C1-C06-L02",
          "title": "Default, Keyword and Variable-Length Arguments",
          "hours": 2.0
         },
         {
          "code": "C1-C06-L03",
          "title": "Scope, Docstrings and Organising Code into Units",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "C1-M04",
      "title": "Files, Exceptions, Modules and the Python Ecosystem",
      "chapters": [
       {
        "code": "C1-C07",
        "title": "Reading and Writing Files with pathlib",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C1-C07-L01",
          "title": "Opening and Reading Text Files Line by Line",
          "hours": 1.5
         },
         {
          "code": "C1-C07-L02",
          "title": "Writing and Appending with Context Managers",
          "hours": 1.5
         },
         {
          "code": "C1-C07-L03",
          "title": "Locating Files with pathlib and the Working Directory",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C1-C08",
        "title": "Exceptions and Debugging with print and pdb",
        "hours": 3.5,
        "lessons": [
         {
          "code": "C1-C08-L01",
          "title": "Catching Errors with try, except and finally",
          "hours": 1.5
         },
         {
          "code": "C1-C08-L02",
          "title": "Raising Exceptions and Reading the Exception Hierarchy",
          "hours": 1.0
         },
         {
          "code": "C1-C08-L03",
          "title": "Print-Debugging and First Steps with pdb",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C1-C09",
        "title": "Imports, pip, Virtual Environments and Project Layout",
        "hours": 3.5,
        "lessons": [
         {
          "code": "C1-C09-L01",
          "title": "Importing Modules and Exploring the Standard Library",
          "hours": 1.0
         },
         {
          "code": "C1-C09-L02",
          "title": "Creating Virtual Environments and Installing with pip",
          "hours": 1.5
         },
         {
          "code": "C1-C09-L03",
          "title": "Laying Out a Small Project with requirements.txt",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "C1-M05",
      "title": "Practical Python Projects and Intermediate Patterns",
      "chapters": [
       {
        "code": "C1-C10",
        "title": "Comprehensions and Lazy Iteration with Generators",
        "hours": 3.0,
        "lessons": [
         {
          "code": "C1-C10-L01",
          "title": "Transforming Sequences with List Comprehensions",
          "hours": 1.0
         },
         {
          "code": "C1-C10-L02",
          "title": "Dict and Set Comprehensions with Conditions",
          "hours": 1.0
         },
         {
          "code": "C1-C10-L03",
          "title": "Iterators and Generator Functions with yield",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C1-C11",
        "title": "Practical Standard Library: datetime, json and csv",
        "hours": 3.0,
        "lessons": [
         {
          "code": "C1-C11-L01",
          "title": "Parsing and Formatting Timestamps with datetime",
          "hours": 1.0
         },
         {
          "code": "C1-C11-L02",
          "title": "Reading and Writing JSON with the json Module",
          "hours": 1.0
         },
         {
          "code": "C1-C11-L03",
          "title": "Processing CSV Files with the csv Module",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C1-C12",
        "title": "Guided Mini-Projects with Command-Line Interfaces",
        "hours": 5.0,
        "lessons": [
         {
          "code": "C1-C12-L01",
          "title": "Defining Command-Line Interfaces with argparse",
          "hours": 1.0
         },
         {
          "code": "C1-C12-L02",
          "title": "Replacing print Statements with the logging Module",
          "hours": 1.0
         },
         {
          "code": "C1-C12-L03",
          "title": "Mini-Project: A Word-Frequency Counter for Text Files",
          "hours": 1.0
         },
         {
          "code": "C1-C12-L04",
          "title": "Mini-Project: A CSV-to-JSON Expense Converter",
          "hours": 1.0
         },
         {
          "code": "C1-C12-L05",
          "title": "Mini-Project: A Persistent Task Tracker CLI",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "C2",
    "title": "Software Engineering with Python: OOP, Design and Code Quality",
    "tag": "core",
    "stage": "S1",
    "hours": 25,
    "description": "C2 turns working Python knowledge into engineering practice. Learners model domains with classes, dunder methods, inheritance and composition, and cut boilerplate with dataclasses. They then apply SOLID principles and everyday patterns, refactor code smells, and finish with type hints, mypy, linting and a reviewable project layout. The course output is a small application a stranger can read, check and run. What the learner will study.  Classes, instances, attributes and methods  Inheritance, composition and dataclasses  SOLID principles applied to Python code  Factory, strategy and observer-lite patterns  Refactoring code smells in realistic code  Type hints, mypy, formatting and linting  Docstrings, project layout, packaging intro and code review etiquette Why this subject matters for an FDE. Forward Deployed Engineers inherit messy customer code and must leave readable code behind. This course is the difference between a script that works once and a system a client team can maintain and extend.",
    "counts": {
     "modules": 3,
     "chapters": 6,
     "lessons": 18
    },
    "modules": [
     {
      "code": "C2-M01",
      "title": "Object-Oriented Python: Classes, Objects and Composition",
      "chapters": [
       {
        "code": "C2-C01",
        "title": "Classes, Instances, Attributes and Methods",
        "hours": 5.0,
        "lessons": [
         {
          "code": "C2-C01-L01",
          "title": "Creating Classes with Constructors and Instance Attributes",
          "hours": 2.0
         },
         {
          "code": "C2-C01-L02",
          "title": "Designing Methods, self and Instance Behaviour",
          "hours": 2.0
         },
         {
          "code": "C2-C01-L03",
          "title": "Dunder Methods for Natural Objects",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C2-C02",
        "title": "Inheritance, Composition and Dataclasses",
        "hours": 5.0,
        "lessons": [
         {
          "code": "C2-C02-L01",
          "title": "Sharing Behaviour Through Inheritance",
          "hours": 2.0
         },
         {
          "code": "C2-C02-L02",
          "title": "Building Systems with Composition Instead",
          "hours": 2.0
         },
         {
          "code": "C2-C02-L03",
          "title": "Removing Boilerplate with dataclasses",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "C2-M02",
      "title": "Design Principles, Patterns and Refactoring",
      "chapters": [
       {
        "code": "C2-C03",
        "title": "SOLID Principles in Plain Python",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C2-C03-L01",
          "title": "Single Responsibility and Open/Closed Principles",
          "hours": 1.5
         },
         {
          "code": "C2-C03-L02",
          "title": "Liskov, Segregation and Dependency Inversion",
          "hours": 1.5
         },
         {
          "code": "C2-C03-L03",
          "title": "Applying SOLID to a Script That Outgrew Itself",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C2-C04",
        "title": "Everyday Patterns and Refactoring Practice",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C2-C04-L01",
          "title": "Factory and Strategy Patterns for Changing Requirements",
          "hours": 1.5
         },
         {
          "code": "C2-C04-L02",
          "title": "Observer-Lite: Decoupling Events from Handlers",
          "hours": 1.0
         },
         {
          "code": "C2-C04-L03",
          "title": "Refactoring Real Code Smells Step by Step",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "C2-M03",
      "title": "Code Quality, Type Hints and Maintainable Projects",
      "chapters": [
       {
        "code": "C2-C05",
        "title": "Type Hints and Static Checking with mypy",
        "hours": 3.5,
        "lessons": [
         {
          "code": "C2-C05-L01",
          "title": "Annotating Functions with Type Hints",
          "hours": 1.5
         },
         {
          "code": "C2-C05-L02",
          "title": "Typing Collections, Optionals and Callables",
          "hours": 1.0
         },
         {
          "code": "C2-C05-L03",
          "title": "Running mypy on an Annotated Module",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C2-C06",
        "title": "Linting, Formatting and Reviewable Projects",
        "hours": 3.5,
        "lessons": [
         {
          "code": "C2-C06-L01",
          "title": "Formatting and Linting with Black and Ruff",
          "hours": 1.0
         },
         {
          "code": "C2-C06-L02",
          "title": "Docstrings, READMEs and a Reviewable Project Layout",
          "hours": 1.5
         },
         {
          "code": "C2-C06-L03",
          "title": "Code Review Etiquette and Packaging Intro",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "C3",
    "title": "Data Structures, Algorithms and Problem Solving in Python",
    "tag": "core",
    "stage": "S1",
    "hours": 25,
    "description": "C3 makes learners fast where it matters: choosing structures and algorithms whose costs they can defend. The course opens with complexity analysis and the core structures, lists, stacks, queues, dictionaries and sets, seen through Python's implementation lens. It then covers searching, sorting, recursion and the practical patterns, two-pointer, hash maps and simple graphs, applied to realistic data wrangling. Every technique is measured on realistic datasets, not just asserted. What the learner will study.  Big-O notation as a cost model and timing with timeit  Lists, stacks, queues, dictionaries and sets in Python  Structure trade-off analysis for FDE data tasks  Linear search, binary search and hash lookups  Sorting intuition with key functions and Timsort  Recursion and divide-and-conquer  Two-pointer, hash-map and graph patterns on realistic datasets Why this subject matters for an FDE. Forward Deployed Engineers process customer data on the spot. A script that scales from a sample file to a million-row export is the difference between a same-day answer and an overnight one.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 18
    },
    "modules": [
     {
      "code": "C3-M01",
      "title": "Core Data Structures and Complexity Analysis",
      "chapters": [
       {
        "code": "C3-C01",
        "title": "Big-O Intuition and Measuring Code Cost",
        "hours": 4.5,
        "lessons": [
         {
          "code": "C3-C01-L01",
          "title": "Reading Big-O Notation as a Cost Model",
          "hours": 1.5
         },
         {
          "code": "C3-C01-L02",
          "title": "Timing and Comparing Code with timeit",
          "hours": 2.0
         },
         {
          "code": "C3-C01-L03",
          "title": "Recognising Complexity Classes from Constant to Exponential",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C3-C02",
        "title": "Lists, Stacks and Queues in Python",
        "hours": 4.5,
        "lessons": [
         {
          "code": "C3-C02-L01",
          "title": "List Behaviour: Indexing, Appending and Cost",
          "hours": 1.5
         },
         {
          "code": "C3-C02-L02",
          "title": "Implementing Stacks with list and deque",
          "hours": 1.5
         },
         {
          "code": "C3-C02-L03",
          "title": "Implementing FIFO Queues with collections.deque",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "C3-C03",
        "title": "Dictionaries, Sets and Structure Trade-offs",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C3-C03-L01",
          "title": "How dict and set Use Hash Tables",
          "hours": 1.5
         },
         {
          "code": "C3-C03-L02",
          "title": "Set Operations for Deduplication and Membership",
          "hours": 1.5
         },
         {
          "code": "C3-C03-L03",
          "title": "Matching Structures to FDE Data Tasks",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "C3-M02",
      "title": "Search, Sort and Practical Algorithm Patterns",
      "chapters": [
       {
        "code": "C3-C04",
        "title": "Linear Search, Binary Search and Hash Lookups",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C3-C04-L01",
          "title": "Linear Search and Knowing When It Is Enough",
          "hours": 1.5
         },
         {
          "code": "C3-C04-L02",
          "title": "Binary Search on Sorted Sequences",
          "hours": 1.5
         },
         {
          "code": "C3-C04-L03",
          "title": "Hash Lookups: From Linear Scans to Constant Finds",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C3-C05",
        "title": "Sorting Intuition and Recursion",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C3-C05-L01",
          "title": "Sorting with sorted(), key Functions and Timsort",
          "hours": 1.5
         },
         {
          "code": "C3-C05-L02",
          "title": "Recursion: Base Cases and the Call Stack",
          "hours": 1.5
         },
         {
          "code": "C3-C05-L03",
          "title": "Divide and Conquer with Merge Sort",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "C3-C06",
        "title": "Two-Pointer, Hash-Map and Graph Patterns",
        "hours": 4.0,
        "lessons": [
         {
          "code": "C3-C06-L01",
          "title": "Two-Pointer Techniques for Pair Problems",
          "hours": 1.5
         },
         {
          "code": "C3-C06-L02",
          "title": "Hash-Map Patterns: Counting, Grouping and Indexing",
          "hours": 1.0
         },
         {
          "code": "C3-C06-L03",
          "title": "Graph Intuition with Adjacency Lists and BFS/DFS",
          "hours": 1.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "D",
  "title": "Linux Systems, Git and the Developer Toolchain",
  "stage": "S1",
  "tag": "Core",
  "hours": 45,
  "description": "This school takes learners from zero command-line experience to confident daily work on Linux systems and in Git-based development teams. Learners first build genuine shell fluency: navigating the filesystem, managing files, controlling permissions, monitoring processes, installing packages and connecting to remote machines. A scripting module turns that fluency into leverage through bash scripts, pipelines, grep, find and scheduled cron jobs. The second course grounds version control from first principles: repositories, commits, history, branching and remotes. Learners then practise the collaborative GitHub workflows that professional teams run on: pull requests, code review, issues, project boards and tagged releases. By the end, learners can operate comfortably inside the terminal environments where deployed software is actually built, shipped and debugged.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 15,
   "lessons": 51
  },
  "courses": [
   {
    "code": "D1",
    "title": "Linux Systems and the Command Line for Engineers",
    "tag": "core",
    "stage": "S1",
    "hours": 25,
    "description": "This course builds command-line competence on Linux from absolute zero. Learners start with why Linux dominates servers and devices, how distributions differ, and how a shell command is put together. The second module covers users, groups, permissions, processes, systemd services, the apt package manager, environment variables and SSH access. The final module converts fluency into leverage: bash scripting with variables, conditionals, loops and functions, pipelines built on grep, find and redirection, and scheduled automation with cron. What the learner will study.  The Linux ecosystem: kernel, distributions, shells and the terminal  The filesystem hierarchy, navigation, file management and manual pages  Users, groups, permissions, processes, services and SSH access  Package management with apt and persistent environment configuration  Bash scripting: variables, conditionals, loops, functions and arguments  Text-processing pipelines, grep, find and cron-scheduled automation Why this subject matters for an FDE. Forward deployed engineers spend much of their time on customer Linux servers where the terminal is the only tool available. Diagnosing a slow process, fixing permissions or installing a dependency from a shell prompt is routine on-site work, and scripted automation multiplies what one engineer can deliver.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 29
    },
    "modules": [
     {
      "code": "D1-M01",
      "title": "Linux Concepts, Shells and Essential Commands",
      "chapters": [
       {
        "code": "D1-C01",
        "title": "Why Linux Is Everywhere: Kernel, Distributions and the Shell",
        "hours": 2.5,
        "lessons": [
         {
          "code": "D1-C01-L01",
          "title": "How the Linux Kernel Became the Operating System of the Internet",
          "hours": 1.0
         },
         {
          "code": "D1-C01-L02",
          "title": "Comparing Ubuntu, Debian, Fedora and Other Major Distributions",
          "hours": 1.0
         },
         {
          "code": "D1-C01-L03",
          "title": "Working in the Terminal: Shell vs GUI and Command Anatomy",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D1-C02",
        "title": "Reading and Navigating the Linux Filesystem Hierarchy",
        "hours": 3.0,
        "lessons": [
         {
          "code": "D1-C02-L01",
          "title": "The Filesystem Hierarchy Standard: What Lives in /etc, /var and /home",
          "hours": 1.0
         },
         {
          "code": "D1-C02-L02",
          "title": "Moving Around with pwd, ls, cd and Tab Completion",
          "hours": 1.0
         },
         {
          "code": "D1-C02-L03",
          "title": "Inspecting Files with file, stat, du and tree",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "D1-C03",
        "title": "Managing Files and Finding Help from the Command Line",
        "hours": 2.5,
        "lessons": [
         {
          "code": "D1-C03-L01",
          "title": "Creating, Copying, Moving and Deleting Files and Directories",
          "hours": 1.0
         },
         {
          "code": "D1-C03-L02",
          "title": "Reading Manual Pages with man, --help and apropos",
          "hours": 1.0
         },
         {
          "code": "D1-C03-L03",
          "title": "Lab: Rebuilding a Messy Project Folder from the Terminal",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "D1-M02",
      "title": "Permissions, Processes, Packages and Environments",
      "chapters": [
       {
        "code": "D1-C04",
        "title": "Users, Groups and File Permissions",
        "hours": 3.0,
        "lessons": [
         {
          "code": "D1-C04-L01",
          "title": "Understanding Users, Groups and the Root Account",
          "hours": 1.0
         },
         {
          "code": "D1-C04-L02",
          "title": "Reading Permission Bits and Changing Them with chmod",
          "hours": 1.0
         },
         {
          "code": "D1-C04-L03",
          "title": "Changing File Ownership with chown and chgrp",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "D1-C05",
        "title": "Watching and Controlling Running Processes",
        "hours": 2.5,
        "lessons": [
         {
          "code": "D1-C05-L01",
          "title": "Listing Processes with ps: PIDs, Parents and States",
          "hours": 1.0
         },
         {
          "code": "D1-C05-L02",
          "title": "Monitoring System Load in Real Time with top and htop",
          "hours": 1.0
         },
         {
          "code": "D1-C05-L03",
          "title": "Stopping Runaway Processes: signals, kill and Exit Codes",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D1-C06",
        "title": "Installing Packages, Configuring Environments and Connecting with SSH",
        "hours": 3.5,
        "lessons": [
         {
          "code": "D1-C06-L01",
          "title": "Installing, Searching and Removing Software with apt",
          "hours": 1.0
         },
         {
          "code": "D1-C06-L02",
          "title": "Environment Variables and PATH: export, printenv and .bashrc",
          "hours": 1.0
         },
         {
          "code": "D1-C06-L03",
          "title": "A First Look at systemd Services and systemctl status",
          "hours": 0.5
         },
         {
          "code": "D1-C06-L04",
          "title": "Connecting to Remote Machines with ssh, scp and ssh-keygen",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "D1-M03",
      "title": "Shell Scripting and Environment Automation",
      "chapters": [
       {
        "code": "D1-C07",
        "title": "Pipes, Redirection and Text-Processing Power Tools",
        "hours": 2.5,
        "lessons": [
         {
          "code": "D1-C07-L01",
          "title": "Redirecting stdout and stderr to Files and Pipes",
          "hours": 1.0
         },
         {
          "code": "D1-C07-L02",
          "title": "Searching Text with grep: Patterns, Flags and Exit Codes",
          "hours": 1.0
         },
         {
          "code": "D1-C07-L03",
          "title": "Finding Files by Name, Size and Age with find",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D1-C08",
        "title": "Writing Bash Scripts: Variables, Conditionals, Loops and Functions",
        "hours": 3.5,
        "lessons": [
         {
          "code": "D1-C08-L01",
          "title": "Your First Bash Script: Shebang, Variables and Comments",
          "hours": 1.0
         },
         {
          "code": "D1-C08-L02",
          "title": "Making Decisions with if, test and case",
          "hours": 1.0
         },
         {
          "code": "D1-C08-L03",
          "title": "Repeating Work with for and while Loops",
          "hours": 1.0
         },
         {
          "code": "D1-C08-L04",
          "title": "Packaging Logic into Functions and Script Arguments",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D1-C09",
        "title": "Real Automation: Safe Backup Scripts and cron Scheduling",
        "hours": 2.0,
        "lessons": [
         {
          "code": "D1-C09-L01",
          "title": "Building a Backup Script with Timestamped tar Archives",
          "hours": 1.0
         },
         {
          "code": "D1-C09-L02",
          "title": "Script Safety: set -euo pipefail, Quoting and Dry Runs",
          "hours": 0.5
         },
         {
          "code": "D1-C09-L03",
          "title": "Scheduling Recurring Jobs with crontab",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "D2",
    "title": "Git, GitHub and Collaborative Development Workflows",
    "tag": "core",
    "stage": "S1",
    "hours": 20,
    "description": "This course takes learners from copied folders to professional version control. The first module grounds Git fundamentals: what repositories are, how commits capture snapshots, how to read history with log and diff, and how to sync with GitHub. The second module covers the collaborative layer — branching, merging, conflicts, pull requests, code review, issues, project boards, tags and recovery from mistakes. It closes with a full team simulation from task board to tagged release. What the learner will study.  Why version control exists and how Git models history  Repositories, staging, commits and reading history with log and diff  Excluding files with .gitignore and writing trustworthy commit messages  Remotes, SSH authentication and push/pull syncing with GitHub  Branching, merging and resolving conflicts line by line  Pull requests, code review, issues, project boards and release tags Why this subject matters for an FDE. Forward deployed engineers adapt shared example code to customer needs and hand their changes back through reviewed pull requests; Git literacy is how that loop works. Version control is also their safety net: every experiment is reversible and every change is explainable to a customer or teammate.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 22
    },
    "modules": [
     {
      "code": "D2-M01",
      "title": "Git Fundamentals: Repositories, Commits and History",
      "chapters": [
       {
        "code": "D2-C01",
        "title": "Why Version Control Exists and How Git Thinks",
        "hours": 2.5,
        "lessons": [
         {
          "code": "D2-C01-L01",
          "title": "Why Version Control Exists: Overwrites, Lost History and Broken Builds",
          "hours": 1.0
         },
         {
          "code": "D2-C01-L02",
          "title": "Snapshots and Hashes: How Git Stores Every Commit",
          "hours": 1.0
         },
         {
          "code": "D2-C01-L03",
          "title": "Installing Git and Setting user.name and user.email",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D2-C02",
        "title": "The Working Directory, Staging Area and Commit Cycle",
        "hours": 4.0,
        "lessons": [
         {
          "code": "D2-C02-L01",
          "title": "Two Ways to Get a Repository: git init and git clone",
          "hours": 1.0
         },
         {
          "code": "D2-C02-L02",
          "title": "Staging Changes Selectively with git add and git status",
          "hours": 1.5
         },
         {
          "code": "D2-C02-L03",
          "title": "Reading History and Changes with git log and git diff",
          "hours": 1.0
         },
         {
          "code": "D2-C02-L04",
          "title": "Writing Commit Messages Future Teammates Can Read",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D2-C03",
        "title": "Linking Up with GitHub: .gitignore, Remotes and Syncing",
        "hours": 3.5,
        "lessons": [
         {
          "code": "D2-C03-L01",
          "title": "Keeping Secrets and Junk Out with .gitignore",
          "hours": 1.0
         },
         {
          "code": "D2-C03-L02",
          "title": "Creating a GitHub Account and Authenticating over SSH",
          "hours": 1.0
         },
         {
          "code": "D2-C03-L03",
          "title": "Connecting a Local Repository with git remote add origin",
          "hours": 0.5
         },
         {
          "code": "D2-C03-L04",
          "title": "Publishing and Syncing with git push, git pull and git fetch",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "D2-M02",
      "title": "Branching, Pull Requests and Team Workflows",
      "chapters": [
       {
        "code": "D2-C04",
        "title": "Branching and Merging Without Fear",
        "hours": 3.0,
        "lessons": [
         {
          "code": "D2-C04-L01",
          "title": "Creating and Switching Branches with git branch and git switch",
          "hours": 1.0
         },
         {
          "code": "D2-C04-L02",
          "title": "Merging Branches: Fast-Forward and Three-Way Merges",
          "hours": 1.0
         },
         {
          "code": "D2-C04-L03",
          "title": "Resolving a Merge Conflict Line by Line",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "D2-C05",
        "title": "Pull Requests, Code Review and Project Tracking on GitHub",
        "hours": 4.0,
        "lessons": [
         {
          "code": "D2-C05-L01",
          "title": "The Feature Branch Workflow: From Branch to Pull Request",
          "hours": 1.0
         },
         {
          "code": "D2-C05-L02",
          "title": "Reviewing Code on GitHub: Comments, Suggestions and Approvals",
          "hours": 1.0
         },
         {
          "code": "D2-C05-L03",
          "title": "Merging Pull Requests and Cleaning Up Branches",
          "hours": 0.5
         },
         {
          "code": "D2-C05-L04",
          "title": "Tracking Work with GitHub Issues and Projects",
          "hours": 1.0
         },
         {
          "code": "D2-C05-L05",
          "title": "Marking Releases with git tag and GitHub Releases",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "D2-C06",
        "title": "Recovering from Mistakes and Shipping as a Team",
        "hours": 3.0,
        "lessons": [
         {
          "code": "D2-C06-L01",
          "title": "Undoing Work Safely: git restore, --amend and git revert",
          "hours": 1.0
         },
         {
          "code": "D2-C06-L02",
          "title": "Parking and Rescuing Work with git stash and git reflog",
          "hours": 1.0
         },
         {
          "code": "D2-C06-L03",
          "title": "Team Simulation Lab: Shipping v1.0 Through Pull Requests",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "E",
  "title": "Databases, SQL and Data Engineering",
  "stage": "S2",
  "tag": "Core",
  "hours": 80,
  "description": "This school takes learners from zero database knowledge to working data engineering practice. It begins with the relational model, SQL querying, joins, constraints, transactions and indexes, then moves into production PostgreSQL engineering: server installation and tooling, JSONB and dialect features, disciplined schema engineering, query performance and Python connectivity. The final course covers pandas for cleaning, transforming and summarising data, followed by ETL pipelines that extract from files, APIs and databases and load into PostgreSQL with validation, logging and scheduling. Throughout, learners work with realistic business datasets built around customers, orders and invoices.",
  "counts": {
   "courses": 3,
   "modules": 9,
   "chapters": 20,
   "lessons": 66
  },
  "courses": [
   {
    "code": "E1",
    "title": "Relational Databases and SQL from First Principles",
    "tag": "core",
    "stage": "S2",
    "hours": 30,
    "description": "This course builds relational database and SQL skills from absolute first principles. Learners study why databases exist, how tables, rows and keys express business facts, and how to design a first normalised schema. They then practise SELECT queries, filtering, aggregation, joins, subqueries, CTEs and window functions against realistic",
    "counts": {
     "modules": 4,
     "chapters": 8,
     "lessons": 25
    },
    "modules": [
     {
      "code": "E1-M01",
      "title": "Relational Concepts and Database Design",
      "chapters": [
       {
        "code": "E1-C01",
        "title": "Tables, Rows and Keys: How a Relational Database Stores Facts",
        "hours": 3.5,
        "lessons": [
         {
          "code": "E1-C01-L01",
          "title": "Why Spreadsheets Break Down: The Problems Databases Solve",
          "hours": 1.0
         },
         {
          "code": "E1-C01-L02",
          "title": "Tables, Rows, Columns and SQL Data Types for Order Data",
          "hours": 1.0
         },
         {
          "code": "E1-C01-L03",
          "title": "Primary and Foreign Keys: Connecting Customers to Their Orders",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "E1-C02",
        "title": "From Business Rules to ER Diagrams and Third Normal Form",
        "hours": 3.5,
        "lessons": [
         {
          "code": "E1-C02-L01",
          "title": "One-to-One, One-to-Many, Many-to-Many: Cardinality in the Order Domain",
          "hours": 1.0
         },
         {
          "code": "E1-C02-L02",
          "title": "Drawing an ER Diagram for Customers, Orders and Products",
          "hours": 1.5
         },
         {
          "code": "E1-C02-L03",
          "title": "Normalising a Messy Invoice Sheet into Third Normal Form",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "E1-M02",
      "title": "SQL Querying Fundamentals: SELECT, Filtering and Aggregation",
      "chapters": [
       {
        "code": "E1-C03",
        "title": "Writing Your First SELECT Queries Against Real Order Tables",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E1-C03-L01",
          "title": "Anatomy of SELECT: Column Lists, Aliases and FROM",
          "hours": 1.0
         },
         {
          "code": "E1-C03-L02",
          "title": "Filtering Rows with WHERE: Comparisons, AND, OR and NOT",
          "hours": 1.5
         },
         {
          "code": "E1-C03-L03",
          "title": "Sorting and Limiting: ORDER BY and Top-N Invoices",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "E1-C04",
        "title": "Aggregating Business Data with GROUP BY, HAVING and NULL Logic",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E1-C04-L01",
          "title": "Counting and Summing Revenue: COUNT, SUM, AVG, MIN and MAX",
          "hours": 1.0
         },
         {
          "code": "E1-C04-L02",
          "title": "Grouping Sales by Category: GROUP BY and HAVING Filters",
          "hours": 1.5
         },
         {
          "code": "E1-C04-L03",
          "title": "Handling NULLs in Customer Records: IS NULL, COALESCE and Three-Valued Logic",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "E1-M03",
      "title": "Joins, Subqueries, CTEs and Multi-Table Questions",
      "chapters": [
       {
        "code": "E1-C05",
        "title": "Joining Tables: Inner, Outer and Combined Result Sets",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E1-C05-L01",
          "title": "Inner Joins: Listing Orders with Customer Names",
          "hours": 1.0
         },
         {
          "code": "E1-C05-L02",
          "title": "Left Joins: Finding Customers Who Never Ordered",
          "hours": 1.0
         },
         {
          "code": "E1-C05-L03",
          "title": "Full, Right and Cross Joins: Picking the Right Join Type",
          "hours": 1.0
         },
         {
          "code": "E1-C05-L04",
          "title": "UNION, INTERSECT and EXCEPT: Combining Customer Lists",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E1-C06",
        "title": "Subqueries, CTEs and Window Functions for Business Questions",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E1-C06-L01",
          "title": "Scalar and Correlated Subqueries: Finding Orders Above Average",
          "hours": 1.0
         },
         {
          "code": "E1-C06-L02",
          "title": "Common Table Expressions: Breaking a Hard Question into Steps",
          "hours": 1.5
         },
         {
          "code": "E1-C06-L03",
          "title": "Window Function Basics: Ranking Customers by Revenue",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "E1-M04",
      "title": "Data Definition, Integrity, Transactions and Indexes",
      "chapters": [
       {
        "code": "E1-C07",
        "title": "Creating and Changing Tables: DDL, Constraints and Views",
        "hours": 3.5,
        "lessons": [
         {
          "code": "E1-C07-L01",
          "title": "CREATE, ALTER and DROP: Building the Order Tables in SQL",
          "hours": 1.0
         },
         {
          "code": "E1-C07-L02",
          "title": "Constraints That Protect Data: NOT NULL, UNIQUE, CHECK and Foreign Keys",
          "hours": 1.5
         },
         {
          "code": "E1-C07-L03",
          "title": "Views and Basic Privileges: Saving Queries and Granting Access",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E1-C08",
        "title": "Transactions, ACID and Indexes That Speed Up Queries",
        "hours": 3.5,
        "lessons": [
         {
          "code": "E1-C08-L01",
          "title": "Transactions and ACID: Posting an Invoice and Its Lines Together",
          "hours": 1.5
         },
         {
          "code": "E1-C08-L02",
          "title": "What an Index Is: B-Tree Intuition and Fast Order Lookups",
          "hours": 1.0
         },
         {
          "code": "E1-C08-L03",
          "title": "Seeding Test Data and Comparing Indexed and Unindexed Lookups",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "E2",
    "title": "PostgreSQL Engineering and Applied Data Modelling",
    "tag": "core",
    "stage": "S2",
    "hours": 25,
    "description": "This course upgrades SQL fundamentals to production PostgreSQL engineering. Learners install and operate a PostgreSQL server with psql and pgAdmin, study the rich PostgreSQL type system including JSONB and arrays, and get a first taste of full-text search. They then engineer schemas professionally, practising normalisation audits, constraint choices and migration discipline, before closing with query performance analysis and safe Python connectivity using psycopg and SQLAlchemy. What the learner will study.  PostgreSQL server installation, psql and pgAdmin workflows  Backup and restore with pg_dump and pg_restore  PostgreSQL types including JSONB, arrays and enums  Full-text search introduction  Normalisation audits and schema engineering discipline  EXPLAIN plan reading and index tuning  psycopg and SQLAlchemy access from Python  JSONB patterns for application data Why this subject matters for an FDE. PostgreSQL is the default database behind modern AI products and customer pilots alike. FDEs must install it, model on it, tune it and connect Python services to it without waiting for a database administrator.",
    "counts": {
     "modules": 3,
     "chapters": 6,
     "lessons": 19
    },
    "modules": [
     {
      "code": "E2-M01",
      "title": "PostgreSQL Setup, Tooling and SQL Dialect Features",
      "chapters": [
       {
        "code": "E2-C01",
        "title": "Installing and Operating PostgreSQL: Server, psql and pgAdmin",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E2-C01-L01",
          "title": "Installing the PostgreSQL Server and Connecting with psql",
          "hours": 1.0
         },
         {
          "code": "E2-C01-L02",
          "title": "Everyday psql Commands: Roles, Databases and Object Navigation",
          "hours": 1.0
         },
         {
          "code": "E2-C01-L03",
          "title": "pgAdmin in Practice: Browsing Schemas and Writing Queries Visually",
          "hours": 1.0
         },
         {
          "code": "E2-C01-L04",
          "title": "Backup and Restore Basics: pg_dump and pg_restore",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E2-C02",
        "title": "PostgreSQL Types and Features: JSONB, Arrays and Full-Text Search",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E2-C02-L01",
          "title": "PostgreSQL Types in Depth: Numeric, Text, Timestamp and Enum",
          "hours": 1.5
         },
         {
          "code": "E2-C02-L02",
          "title": "JSONB Columns: Storing Flexible Attributes on Orders",
          "hours": 1.5
         },
         {
          "code": "E2-C02-L03",
          "title": "Full-Text Search Introduction: Searching Product Descriptions",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "E2-M02",
      "title": "Data Modelling, Normalisation and Schema Engineering",
      "chapters": [
       {
        "code": "E2-C03",
        "title": "From ERD to Engineered Schema: Keys, Constraints and Migrations",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E2-C03-L01",
          "title": "Turning an ERD into Tables: Types, Keys and Constraint Choices",
          "hours": 1.0
         },
         {
          "code": "E2-C03-L02",
          "title": "Normalisation Practice: Auditing a Legacy Order Schema",
          "hours": 1.5
         },
         {
          "code": "E2-C03-L03",
          "title": "Schema Changes Without Downtime: ALTER and Migration Discipline",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "E2-C04",
        "title": "Modelling Messy Real-World Domains",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E2-C04-L01",
          "title": "Junction Tables and Order Lines: Many-to-Many in Practice",
          "hours": 1.5
         },
         {
          "code": "E2-C04-L02",
          "title": "Hierarchies and History: Category Trees and Audit Trails",
          "hours": 1.5
         },
         {
          "code": "E2-C04-L03",
          "title": "Denormalisation Judgements: Trading Redundancy for Query Speed",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "E2-M03",
      "title": "Performance, Python Connectivity and JSONB Patterns",
      "chapters": [
       {
        "code": "E2-C05",
        "title": "Query Performance: Reading EXPLAIN Plans and Tuning Indexes",
        "hours": 4.5,
        "lessons": [
         {
          "code": "E2-C05-L01",
          "title": "Reading an EXPLAIN Plan: Sequential Scans, Costs and Row Estimates",
          "hours": 1.5
         },
         {
          "code": "E2-C05-L02",
          "title": "Index Tuning Basics: Indexes for Filters and Join Columns",
          "hours": 1.5
         },
         {
          "code": "E2-C05-L03",
          "title": "Diagnosing a Slow Invoice Report End to End",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "E2-C06",
        "title": "Connecting Python to PostgreSQL: psycopg, SQLAlchemy and JSONB",
        "hours": 4.5,
        "lessons": [
         {
          "code": "E2-C06-L01",
          "title": "psycopg Basics: Connections, Cursors and Parameterised Queries",
          "hours": 1.5
         },
         {
          "code": "E2-C06-L02",
          "title": "SQLAlchemy Core and Sessions: Pythonic Access to Order Data",
          "hours": 1.5
         },
         {
          "code": "E2-C06-L03",
          "title": "JSONB Patterns for Application Data: Querying Flexible Event Payloads",
          "hours": 1.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "E3",
    "title": "Data Processing and Engineering with Python",
    "tag": "core",
    "stage": "S2",
    "hours": 25,
    "description": "This course moves between raw data and usable data. Learners master the pandas workflow: loading CSV, JSON and Excel exports, inspecting and filtering, cleaning missing values and duplicates, fixing types, then reshaping",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 22
    },
    "modules": [
     {
      "code": "E3-M01",
      "title": "Data Processing with pandas: Clean, Transform, Summarise",
      "chapters": [
       {
        "code": "E3-C01",
        "title": "Getting Started with pandas: Series, DataFrames and Loading Data",
        "hours": 4.5,
        "lessons": [
         {
          "code": "E3-C01-L01",
          "title": "Why pandas Exists: Series and DataFrame Objects Explained",
          "hours": 1.0
         },
         {
          "code": "E3-C01-L02",
          "title": "Loading Orders from CSV, JSON and Excel into DataFrames",
          "hours": 1.5
         },
         {
          "code": "E3-C01-L03",
          "title": "Inspecting a New Dataset: head, info, describe and dtypes",
          "hours": 1.0
         },
         {
          "code": "E3-C01-L04",
          "title": "Selecting Columns and Filtering Rows of Customer Data",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E3-C02",
        "title": "Cleaning Realistic Data: Missing Values, Duplicates and Types",
        "hours": 4.5,
        "lessons": [
         {
          "code": "E3-C02-L01",
          "title": "Finding and Fixing Missing Values in Customer Records",
          "hours": 1.5
         },
         {
          "code": "E3-C02-L02",
          "title": "Removing Duplicates and Standardising Messy Text Fields",
          "hours": 1.0
         },
         {
          "code": "E3-C02-L03",
          "title": "Fixing Data Types: Dates, Categories and Currency Strings",
          "hours": 1.0
         },
         {
          "code": "E3-C02-L04",
          "title": "Cleaning an Order Export from a Legacy System End to End",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E3-C03",
        "title": "Summarising and Combining: groupby, merge and Data Stories",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E3-C03-L01",
          "title": "GroupBy Aggregations: Revenue by Customer, Month and Category",
          "hours": 1.5
         },
         {
          "code": "E3-C03-L02",
          "title": "Merging DataFrames: Joining Orders with Customers in pandas",
          "hours": 1.5
         },
         {
          "code": "E3-C03-L03",
          "title": "Exporting Results and Telling the Story of a Dataset",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "E3-M02",
      "title": "ETL Pipelines and Data Integration Fundamentals",
      "chapters": [
       {
        "code": "E3-C04",
        "title": "ETL Concepts and Extraction: Files, APIs and Databases",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E3-C04-L01",
          "title": "What ETL Is: Pipelines, Staging Areas and Idempotency",
          "hours": 1.0
         },
         {
          "code": "E3-C04-L02",
          "title": "Extracting from Files: CSV, Excel and JSON Exports",
          "hours": 1.0
         },
         {
          "code": "E3-C04-L03",
          "title": "Extracting from REST APIs: Pagination, Keys and Retries",
          "hours": 1.0
         },
         {
          "code": "E3-C04-L04",
          "title": "Extracting from Databases with pandas read_sql",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "E3-C05",
        "title": "Validating, Transforming and Loading Data into PostgreSQL",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E3-C05-L01",
          "title": "Validating Records: Schema Checks and Rejecting Bad Rows",
          "hours": 1.5
         },
         {
          "code": "E3-C05-L02",
          "title": "Transform Step Patterns: Deriving Columns and Joining Sources",
          "hours": 1.0
         },
         {
          "code": "E3-C05-L03",
          "title": "Loading into PostgreSQL: to_sql and Batched Inserts",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "E3-C06",
        "title": "Running Pipelines Reliably: Logging, Incremental Loads and Scheduling",
        "hours": 4.0,
        "lessons": [
         {
          "code": "E3-C06-L01",
          "title": "Adding Logging and Structured Error Handling to a Pipeline",
          "hours": 1.0
         },
         {
          "code": "E3-C06-L02",
          "title": "Incremental Loads: Moving Only New Orders Each Run",
          "hours": 1.0
         },
         {
          "code": "E3-C06-L03",
          "title": "Orchestration Awareness: cron, Airflow and Pipeline Scheduling",
          "hours": 1.0
         },
         {
          "code": "E3-C06-L04",
          "title": "Capstone Pipeline: Orders to Invoices with Logging and Validation",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "F",
  "title": "Web Development: Frontend, Backend and Full-Stack Engineering",
  "stage": "S2",
  "tag": "Core",
  "hours": 95,
  "description": "School F turns learners into working web developers across the full stack of a modern application. The frontend course builds the HTML, CSS and JavaScript skills needed to create usable, responsive interfaces, then introduces React as the industry-standard way to structure interactive product UIs. The backend course moves server-side, teaching HTTP in depth and how to build, secure and operate REST APIs with Python and FastAPI backed by PostgreSQL. The final course integrates both sides in a realistic engagement: learners build a complete application to a mock client brief and hand it over with documentation and a live demo. Throughout, the emphasis stays on the working patterns an FDE meets at customer sites: internal tools, dashboards, data-entry screens and AI product interfaces served over the web.",
  "counts": {
   "courses": 3,
   "modules": 11,
   "chapters": 22,
   "lessons": 71
  },
  "courses": [
   {
    "code": "F1",
    "title": "Frontend Engineering: HTML, CSS, JavaScript and Modern Interfaces",
    "tag": "core",
    "stage": "S2",
    "hours": 35,
    "description": "This course takes learners from being able to browse the web to being able to build for it. It starts with how pages are delivered and structured, then layers on CSS styling, layout and responsive design. Learners program the browser with JavaScript, manipulate the DOM, handle events and consume real APIs with fetch. The course closes with React foundations, giving learners the component model behind modern AI product interfaces such as chat screens and dashboards. What the learner will study.  HTML document anatomy, semantic elements, forms, tables and accessibility basics  CSS selectors, the box model, typography, colour, flexbox and grid layout  Responsive design with media queries and mobile-first breakpoints  JavaScript variables, types, functions, control flow, arrays and objects  DOM selection, event handling, form validation and console debugging  Promises, async/await, fetch, JSON rendering and React components with hooks Why this subject matters for an FDE. Every AI product an FDE demonstrates lives in a browser, and first impressions are formed by interface quality. Learners who can build a clean, responsive front end can prototype and demo customer solutions without waiting for a design or frontend team.",
    "counts": {
     "modules": 5,
     "chapters": 10,
     "lessons": 30
    },
    "modules": [
     {
      "code": "F1-M01",
      "title": "HTML: Structure, Semantics and Forms",
      "chapters": [
       {
        "code": "F1-C01",
        "title": "How the Web Delivers a Page and the Anatomy of HTML",
        "hours": 3.0,
        "lessons": [
         {
          "code": "F1-C01-L01",
          "title": "What Happens When You Type a URL Into the Browser",
          "hours": 1.0
         },
         {
          "code": "F1-C01-L02",
          "title": "Tag, Element, Attribute: Reading and Writing HTML Syntax",
          "hours": 1.0
         },
         {
          "code": "F1-C01-L03",
          "title": "Structuring a Knowledge Base Article Page in HTML",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F1-C02",
        "title": "Semantic Structure, Forms, Tables and Accessibility Checks",
        "hours": 3.0,
        "lessons": [
         {
          "code": "F1-C02-L01",
          "title": "Choosing Semantic Landmarks Over a Pile of Divs",
          "hours": 1.0
         },
         {
          "code": "F1-C02-L02",
          "title": "Building a Support Ticket Form with Input Types and Validation Attributes",
          "hours": 1.0
         },
         {
          "code": "F1-C02-L03",
          "title": "Marking Up a Data Table and Checking It With DevTools",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F1-M02",
      "title": "CSS: Styling, Layout and Responsive Design",
      "chapters": [
       {
        "code": "F1-C03",
        "title": "Selectors, the Box Model, Colour and Typography",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F1-C03-L01",
          "title": "Selecting Elements by Class, Descendant and Pseudo-Class",
          "hours": 1.5
         },
         {
          "code": "F1-C03-L02",
          "title": "Padding, Border, Margin: Sizing Boxes Without Surprises",
          "hours": 1.5
         },
         {
          "code": "F1-C03-L03",
          "title": "Building a Type Scale and Colour Palette for a Dashboard",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F1-C04",
        "title": "Flexbox, Grid and Responsive Breakpoints",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F1-C04-L01",
          "title": "Laying Out a Navbar and Card Row With Flexbox",
          "hours": 1.5
         },
         {
          "code": "F1-C04-L02",
          "title": "Placing Dashboard Panels With CSS Grid",
          "hours": 1.5
         },
         {
          "code": "F1-C04-L03",
          "title": "Making the Ticket Form Usable From Phone to Desktop",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F1-M03",
      "title": "JavaScript Fundamentals in the Browser",
      "chapters": [
       {
        "code": "F1-C05",
        "title": "Variables, Types, Functions and Control Flow",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F1-C05-L01",
          "title": "Declaring Variables and Choosing Between let and const",
          "hours": 1.5
         },
         {
          "code": "F1-C05-L02",
          "title": "Writing Functions, Parameters and Return Values",
          "hours": 1.5
         },
         {
          "code": "F1-C05-L03",
          "title": "Branching With if/else and Looping With for",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F1-C06",
        "title": "Arrays, Objects and Console Debugging",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F1-C06-L01",
          "title": "Storing Ticket Data in Arrays and Using map and filter",
          "hours": 1.5
         },
         {
          "code": "F1-C06-L02",
          "title": "Modelling Records as JavaScript Objects",
          "hours": 1.5
         },
         {
          "code": "F1-C06-L03",
          "title": "Debugging JavaScript Errors in the Browser Console",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F1-M04",
      "title": "DOM, Events, Fetch and Interactive Data UIs",
      "chapters": [
       {
        "code": "F1-C07",
        "title": "DOM Selection, Event Handling and Form Validation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F1-C07-L01",
          "title": "Selecting and Changing Page Elements With querySelector",
          "hours": 1.5
         },
         {
          "code": "F1-C07-L02",
          "title": "Responding to Clicks, Input and Submit Events",
          "hours": 1.5
         },
         {
          "code": "F1-C07-L03",
          "title": "Validating the Support Ticket Form Before Submission",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F1-C08",
        "title": "Promises, Fetch and Rendering API Data",
        "hours": 3.0,
        "lessons": [
         {
          "code": "F1-C08-L01",
          "title": "From Callbacks to Promises to async/await",
          "hours": 1.0
         },
         {
          "code": "F1-C08-L02",
          "title": "Fetching JSON From a Public API and Rendering Cards",
          "hours": 1.0
         },
         {
          "code": "F1-C08-L03",
          "title": "Designing Loading, Empty and Error States for Data UIs",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F1-M05",
      "title": "React Foundations for AI Product Interfaces",
      "chapters": [
       {
        "code": "F1-C09",
        "title": "Components, Props and State in React",
        "hours": 3.0,
        "lessons": [
         {
          "code": "F1-C09-L01",
          "title": "Why Teams Use React Instead of Manual DOM Updates",
          "hours": 1.0
         },
         {
          "code": "F1-C09-L02",
          "title": "Breaking a Page Into Components and Passing Props",
          "hours": 1.0
         },
         {
          "code": "F1-C09-L03",
          "title": "Managing Interactive Data With the useState Hook",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F1-C10",
        "title": "Lists, Effects and the Chat Interface Build",
        "hours": 3.0,
        "lessons": [
         {
          "code": "F1-C10-L01",
          "title": "Rendering Lists and Conditional UI in JSX",
          "hours": 1.0
         },
         {
          "code": "F1-C10-L02",
          "title": "Loading Data Once With the useEffect Hook",
          "hours": 1.0
         },
         {
          "code": "F1-C10-L03",
          "title": "Building a Chat-Style Interface for an AI Assistant",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "F2",
    "title": "Backend Engineering with Python and FastAPI",
    "tag": "core",
    "stage": "S2",
    "hours": 30,
    "description": "This course moves behind the server to what actually happens at the other end of a fetch call. Learners study HTTP in depth, then build REST APIs in FastAPI with Pydantic validation, SQLAlchemy models and PostgreSQL persistence. Authentication with password hashing and tokens, plus configuration, CORS and logging, close the loop toward production-ready services. What the learner will study.  HTTP verbs, status codes, headers and the request lifecycle  Flask and FastAPI positioning, first routes and project layout  Pydantic request and response models with automatic validation  CRUD endpoints persisted in PostgreSQL through SQLAlchemy  Password hashing, token authentication and protected routes  CORS, environment configuration, logging and deployment preparation Why this subject matters for an FDE. FDEs routinely expose customer data and AI features as small, secure services that other teams and systems can call. Building and hardening a FastAPI backend is often the fastest credible way to deliver integration value on site.",
    "counts": {
     "modules": 3,
     "chapters": 6,
     "lessons": 21
    },
    "modules": [
     {
      "code": "F2-M01",
      "title": "HTTP, Web Servers and Python Web Frameworks",
      "chapters": [
       {
        "code": "F2-C01",
        "title": "How HTTP Conversations Work from Client to Server",
        "hours": 5.0,
        "lessons": [
         {
          "code": "F2-C01-L01",
          "title": "Clients, Servers, Ports and the Request-Response Cycle",
          "hours": 1.5
         },
         {
          "code": "F2-C01-L02",
          "title": "Reading HTTP Verbs, Status Codes and Headers",
          "hours": 1.5
         },
         {
          "code": "F2-C01-L03",
          "title": "Following a Request Through the Browser Network Tab",
          "hours": 1.0
         },
         {
          "code": "F2-C01-L04",
          "title": "Content Types, JSON Bodies and Stateless Requests",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F2-C02",
        "title": "From Flask to FastAPI: Routes and Project Layout",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F2-C02-L01",
          "title": "Serving a Route With Flask and Watching It Work",
          "hours": 1.5
         },
         {
          "code": "F2-C02-L02",
          "title": "Writing Your First FastAPI Routes and Automatic Docs",
          "hours": 1.5
         },
         {
          "code": "F2-C02-L03",
          "title": "Structuring a FastAPI Project for Growth",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F2-M02",
      "title": "Building REST APIs with FastAPI and Persistence",
      "chapters": [
       {
        "code": "F2-C03",
        "title": "Pydantic Models, Routing and Validation",
        "hours": 6.0,
        "lessons": [
         {
          "code": "F2-C03-L01",
          "title": "Declaring Request and Response Models With Pydantic",
          "hours": 1.5
         },
         {
          "code": "F2-C03-L02",
          "title": "Path Parameters, Query Parameters and Path Operations",
          "hours": 1.5
         },
         {
          "code": "F2-C03-L03",
          "title": "Returning 422 and 404: Error Handling That Clients Can Use",
          "hours": 1.5
         },
         {
          "code": "F2-C03-L04",
          "title": "Documenting Endpoints and Testing Them in Swagger UI",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "F2-C04",
        "title": "CRUD Endpoints, PostgreSQL Persistence and Relationships",
        "hours": 6.0,
        "lessons": [
         {
          "code": "F2-C04-L01",
          "title": "Mapping Tables With SQLAlchemy Models",
          "hours": 1.5
         },
         {
          "code": "F2-C04-L02",
          "title": "Writing CRUD Endpoints Over a Real Database",
          "hours": 1.5
         },
         {
          "code": "F2-C04-L03",
          "title": "Modelling Relationships Between Customers and Tickets",
          "hours": 1.5
         },
         {
          "code": "F2-C04-L04",
          "title": "Resetting, Seeding and Inspecting the Development Database",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "F2-M03",
      "title": "Authentication, Configuration and Production-Ready Services",
      "chapters": [
       {
        "code": "F2-C05",
        "title": "Password Hashing, Login Flows and Protected Routes",
        "hours": 5.0,
        "lessons": [
         {
          "code": "F2-C05-L01",
          "title": "Hashing Passwords with bcrypt Instead of Storing Plaintext",
          "hours": 2.0
         },
         {
          "code": "F2-C05-L02",
          "title": "Sessions Versus JWTs: Picking an Authentication Strategy",
          "hours": 1.5
         },
         {
          "code": "F2-C05-L03",
          "title": "Building Register, Login and Current-User Endpoints",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "F2-C06",
        "title": "CORS, Configuration, Logging and Deployment Readiness",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F2-C06-L01",
          "title": "Explaining and Configuring Cross-Origin Resource Sharing",
          "hours": 1.5
         },
         {
          "code": "F2-C06-L02",
          "title": "Managing Settings and Secrets With .env Files",
          "hours": 1.5
         },
         {
          "code": "F2-C06-L03",
          "title": "Adding Structured Logging and Preparing for Deployment",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "F3",
    "title": "Full-Stack Application Development",
    "tag": "core",
    "stage": "S2",
    "hours": 30,
    "description": "This course runs as a simulated engagement. Learners receive a mock client brief for a field-service ticketing application, make architecture decisions, design the schema and API contract, then build and integrate the product iteratively. The course ends with edge-case polish, documentation, a live client demo and a formal handover package. What the learner will study.  Interpreting a client brief into user stories and acceptance criteria  Architecture decisions, monorepo layout and data flow design  Schema design and API-contract-first development  Building CRUD screens wired to the FastAPI backend  Search, filtering, file uploads, dashboards and notifications  Edge-case hardening, runbooks, demos and handover Why this subject matters for an FDE. This course is the FDE job in miniature: take a brief, deliver working software in iterations, and hand it over credibly. The habits built here, from contracts to runbooks, are reused on every customer engagement.",
    "counts": {
     "modules": 3,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "F3-M01",
      "title": "Full-Stack Architecture and the Reference Application Brief",
      "chapters": [
       {
        "code": "F3-C01",
        "title": "The Mock Client Brief and Architecture Decisions",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F3-C01-L01",
          "title": "Reading the Client Brief: A Field-Service Ticketing Startup",
          "hours": 1.5
         },
         {
          "code": "F3-C01-L02",
          "title": "Turning Requirements Into User Stories and Acceptance Criteria",
          "hours": 1.5
         },
         {
          "code": "F3-C01-L03",
          "title": "Choosing the Architecture and Sketching the Data Flow",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "F3-C02",
        "title": "Monorepo Setup, Schema Design and the API Contract",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F3-C02-L01",
          "title": "Setting Up a Monorepo With Frontend, Backend and Shared Docs",
          "hours": 1.5
         },
         {
          "code": "F3-C02-L02",
          "title": "Designing the PostgreSQL Schema for Tickets, Customers and Agents",
          "hours": 1.5
         },
         {
          "code": "F3-C02-L03",
          "title": "Writing the OpenAPI Contract Before Any Code",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "F3-M02",
      "title": "Iterative Feature Development and API Integration",
      "chapters": [
       {
        "code": "F3-C03",
        "title": "Building the Core CRUD Screens Against the API",
        "hours": 7.0,
        "lessons": [
         {
          "code": "F3-C03-L01",
          "title": "Wiring React to FastAPI With a Typed API Client",
          "hours": 2.0
         },
         {
          "code": "F3-C03-L02",
          "title": "Building the Ticket List and Detail Screens",
          "hours": 2.0
         },
         {
          "code": "F3-C03-L03",
          "title": "Creating and Editing Tickets Through Forms and Mutations",
          "hours": 1.5
         },
         {
          "code": "F3-C03-L04",
          "title": "Handling API Errors and Optimistic Updates in the UI",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "F3-C04",
        "title": "Search, File Uploads, Dashboards and Notifications",
        "hours": 6.0,
        "lessons": [
         {
          "code": "F3-C04-L01",
          "title": "Implementing Server-Side Search and Filter Query Parameters",
          "hours": 1.5
         },
         {
          "code": "F3-C04-L02",
          "title": "Uploading Attachment Files Through a Multipart Endpoint",
          "hours": 1.5
         },
         {
          "code": "F3-C04-L03",
          "title": "Aggregating Data for the Operations Dashboard",
          "hours": 1.5
         },
         {
          "code": "F3-C04-L04",
          "title": "Adding In-App Notifications and Toast Feedback",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "F3-M03",
      "title": "Polish, Documentation and Client Handover",
      "chapters": [
       {
        "code": "F3-C05",
        "title": "Edge Cases, Empty States and Application Polish",
        "hours": 5.0,
        "lessons": [
         {
          "code": "F3-C05-L01",
          "title": "Hunting Edge Cases: Empty Data, Long Text and Time Zones",
          "hours": 2.0
         },
         {
          "code": "F3-C05-L02",
          "title": "Hardening Error and Empty States Across the App",
          "hours": 1.5
         },
         {
          "code": "F3-C05-L03",
          "title": "Auditing Performance, Accessibility and Mobile Behaviour",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "F3-C06",
        "title": "Runbooks, the Client Demo and the Handover Package",
        "hours": 4.0,
        "lessons": [
         {
          "code": "F3-C06-L01",
          "title": "Writing the README and Operator Runbook",
          "hours": 1.5
         },
         {
          "code": "F3-C06-L02",
          "title": "Rehearsing the Demo Script for the Mock Client Review",
          "hours": 1.5
         },
         {
          "code": "F3-C06-L03",
          "title": "Packaging the Handover and Running the Retrospective",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "G",
  "title": "API Engineering and Enterprise System Integration",
  "stage": "S2",
  "tag": "Core",
  "hours": 45,
  "description": "Modern software is a network of services and systems joined by interfaces. This school teaches APIs as formal contracts: designing them first with OpenAPI, documenting them, securing them and consuming them reliably from Python. It then widens to the enterprise landscape of CRM, ERP and legacy systems, their integration styles, messaging patterns and middleware. The school culminates in a working CRM-to-ERP synchronization project. Learners finish able to connect systems professionally rather than hopefully.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 13,
   "lessons": 45
  },
  "courses": [
   {
    "code": "G1",
    "title": "API Engineering: Design, Documentation and Consumption",
    "tag": "core",
    "stage": "S2",
    "hours": 25,
    "description": "This course treats APIs as formal contracts, studied from both sides of the wire. Learners design REST interfaces first with OpenAPI, document and secure them with industry tooling, and then consume third-party APIs from Python with resilience patterns. The course produces a validated specification, published documentation and a tested client library. What the learner will study.  API-as-contract thinking and REST design principles  OpenAPI authoring, pagination design and versioning strategy  Documentation generation and client SDK code generation  API keys, OAuth 2.0 grant flows and JWT validation  Rate limits, idempotency, contract testing and deprecation  Resilient Python clients with requests, httpx, retries and caching Why this subject matters for an FDE. FDE solutions almost always connect to customer and third-party systems through APIs. The ability to design, document, secure and consume those interfaces reliably is core daily work for a deployed engineer.",
    "counts": {
     "modules": 3,
     "chapters": 7,
     "lessons": 24
    },
    "modules": [
     {
      "code": "G1-M01",
      "title": "API Concepts and Design-First REST Development",
      "chapters": [
       {
        "code": "G1-C01",
        "title": "APIs as Contracts: How Systems Promise Behavior",
        "hours": 3.0,
        "lessons": [
         {
          "code": "G1-C01-L01",
          "title": "What an API Really Is: Interfaces, Contracts and Consumers",
          "hours": 1.0
         },
         {
          "code": "G1-C01-L02",
          "title": "Modeling Resources and Designing REST URIs",
          "hours": 1.0
         },
         {
          "code": "G1-C01-L03",
          "title": "HTTP Verbs, Status Codes and Error Response Design",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "G1-C02",
        "title": "Designing APIs First with the OpenAPI Specification",
        "hours": 5.0,
        "lessons": [
         {
          "code": "G1-C02-L01",
          "title": "Design-First Versus Code-First: Specifying Before Building",
          "hours": 1.5
         },
         {
          "code": "G1-C02-L02",
          "title": "Writing an OpenAPI Document in YAML",
          "hours": 1.5
         },
         {
          "code": "G1-C02-L03",
          "title": "Designing Pagination, Filtering and Sorting",
          "hours": 1.0
         },
         {
          "code": "G1-C02-L04",
          "title": "Choosing an API Versioning Strategy",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "G1-M02",
      "title": "Documenting, Securing and Versioning Production APIs",
      "chapters": [
       {
        "code": "G1-C03",
        "title": "Producing API Documentation Developers Can Trust",
        "hours": 3.0,
        "lessons": [
         {
          "code": "G1-C03-L01",
          "title": "Rendering Live Documentation from an OpenAPI Document",
          "hours": 1.0
         },
         {
          "code": "G1-C03-L02",
          "title": "Writing Endpoint References: Parameters, Schemas and Examples",
          "hours": 1.0
         },
         {
          "code": "G1-C03-L03",
          "title": "Generating Client SDKs from an OpenAPI Specification",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "G1-C04",
        "title": "API Security Essentials: Keys, OAuth 2.0 and JWT",
        "hours": 3.5,
        "lessons": [
         {
          "code": "G1-C04-L01",
          "title": "Authenticating with API Keys and Bearer Tokens",
          "hours": 1.0
         },
         {
          "code": "G1-C04-L02",
          "title": "OAuth 2.0 Grant Flows and Scopes in Plain Language",
          "hours": 1.5
         },
         {
          "code": "G1-C04-L03",
          "title": "Anatomy of a JWT: Claims, Signatures and Validation",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "G1-C05",
        "title": "Hardening APIs: Rate Limits, Idempotency and Deprecation",
        "hours": 2.5,
        "lessons": [
         {
          "code": "G1-C05-L01",
          "title": "Rate Limits, Quotas and Idempotency Keys",
          "hours": 1.0
         },
         {
          "code": "G1-C05-L02",
          "title": "Testing APIs with Mock Servers and Contract Tests",
          "hours": 1.0
         },
         {
          "code": "G1-C05-L03",
          "title": "Sunsetting Old Versions Without Breaking Clients",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "G1-M03",
      "title": "Consuming Third-Party APIs Reliably from Python",
      "chapters": [
       {
        "code": "G1-C06",
        "title": "Calling Web APIs from Python with requests and httpx",
        "hours": 3.5,
        "lessons": [
         {
          "code": "G1-C06-L01",
          "title": "Making HTTP Requests in Python: GET, POST and JSON Bodies",
          "hours": 1.0
         },
         {
          "code": "G1-C06-L02",
          "title": "Implementing Client-Side Authentication Flows",
          "hours": 1.0
         },
         {
          "code": "G1-C06-L03",
          "title": "Paginating Through Large Collections in Client Code",
          "hours": 1.0
         },
         {
          "code": "G1-C06-L04",
          "title": "Streaming and Asynchronous Calls with httpx",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "G1-C07",
        "title": "Building a Resilient API Client Wrapper",
        "hours": 4.5,
        "lessons": [
         {
          "code": "G1-C07-L01",
          "title": "Timeouts, Retries and Exponential Backoff",
          "hours": 1.5
         },
         {
          "code": "G1-C07-L02",
          "title": "Respecting Rate Limits and Handling 429 Responses",
          "hours": 1.0
         },
         {
          "code": "G1-C07-L03",
          "title": "Caching Responses and Storing Secrets Securely",
          "hours": 1.0
         },
         {
          "code": "G1-C07-L04",
          "title": "Assembling and Testing a Resilient Client Library",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "G2",
    "title": "Enterprise System Integration and Middleware Patterns",
    "tag": "core",
    "stage": "S2",
    "hours": 20,
    "description": "This course moves from single APIs to connected enterprises. Learners compare integration styles, work with queues, pub-sub and event design, and survey middleware and iPaaS platforms. They then tour CRM, ERP and legacy interfaces, build webhook and batch integrations, and finish with a complete CRM-to-ERP synchronization project. What the learner will study.  Integration styles and decision frameworks  Queues, pub-sub and event design  Middleware categories and iPaaS evaluation  CRM, ERP, HR and ITSM system landscapes  Webhooks, SOAP and SFTP interfaces  A complete CRM-to-ERP synchronization project Why this subject matters for an FDE. FDE engagements are integration engagements: the solution must read and write the customer's existing systems. This course supplies the patterns, vocabulary and project experience to do that credibly.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 21
    },
    "modules": [
     {
      "code": "G2-M01",
      "title": "Integration Styles, Messaging and Middleware Patterns",
      "chapters": [
       {
        "code": "G2-C01",
        "title": "The Four Integration Styles and When to Use Each",
        "hours": 3.5,
        "lessons": [
         {
          "code": "G2-C01-L01",
          "title": "Why Enterprise Systems Need Integration",
          "hours": 1.0
         },
         {
          "code": "G2-C01-L02",
          "title": "File Transfer and Shared Database Integration",
          "hours": 1.0
         },
         {
          "code": "G2-C01-L03",
          "title": "API Integration and Its Failure Modes",
          "hours": 1.0
         },
         {
          "code": "G2-C01-L04",
          "title": "Choosing an Integration Style with a Decision Matrix",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "G2-C02",
        "title": "Messaging Patterns: Queues, Pub-Sub and Events",
        "hours": 3.5,
        "lessons": [
         {
          "code": "G2-C02-L01",
          "title": "Point-to-Point Queues and Competing Consumers",
          "hours": 1.0
         },
         {
          "code": "G2-C02-L02",
          "title": "Publish-Subscribe, Topics and Fan-Out Delivery",
          "hours": 1.0
         },
         {
          "code": "G2-C02-L03",
          "title": "Event Design: Payloads, Schemas and Delivery Guarantees",
          "hours": 1.0
         },
         {
          "code": "G2-C02-L04",
          "title": "Comparing Batch ETL with Event Streaming",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "G2-C03",
        "title": "Middleware, Brokers and the iPaaS Category",
        "hours": 3.0,
        "lessons": [
         {
          "code": "G2-C03-L01",
          "title": "Message Brokers and Middleware Categories",
          "hours": 1.0
         },
         {
          "code": "G2-C03-L02",
          "title": "Integration Platforms as a Service: iPaaS and Connectors",
          "hours": 1.0
         },
         {
          "code": "G2-C03-L03",
          "title": "Running a Messaging Flow on a Local Broker",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "G2-M02",
      "title": "Integrating Enterprise Systems: CRM, ERP and Legacy Interfaces",
      "chapters": [
       {
        "code": "G2-C04",
        "title": "A Tour of Enterprise Systems: CRM, ERP, HR and Ticketing",
        "hours": 3.0,
        "lessons": [
         {
          "code": "G2-C04-L01",
          "title": "CRM Systems: Leads, Contacts and the Pipeline",
          "hours": 1.0
         },
         {
          "code": "G2-C04-L02",
          "title": "ERP Systems: Modules, Master Data and Pain Points",
          "hours": 1.0
         },
         {
          "code": "G2-C04-L03",
          "title": "HR Platforms, Ticketing and the Wider SaaS Landscape",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "G2-C05",
        "title": "Webhooks and Legacy Interfaces: SOAP, SFTP and CSV Batches",
        "hours": 4.0,
        "lessons": [
         {
          "code": "G2-C05-L01",
          "title": "Receiving Webhooks: Endpoints, Signatures and Verification",
          "hours": 1.5
         },
         {
          "code": "G2-C05-L02",
          "title": "Making Webhook Processing Reliable and Idempotent",
          "hours": 1.0
         },
         {
          "code": "G2-C05-L03",
          "title": "Reading SOAP Services and Legacy Protocols",
          "hours": 1.0
         },
         {
          "code": "G2-C05-L04",
          "title": "Batch Synchronization over SFTP and CSV",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "G2-C06",
        "title": "Project: Keeping a CRM and an ERP in Sync",
        "hours": 3.0,
        "lessons": [
         {
          "code": "G2-C06-L01",
          "title": "Designing the Sync: Triggers, Mappings and Failure Paths",
          "hours": 1.0
         },
         {
          "code": "G2-C06-L02",
          "title": "Building the CRM-to-ERP Synchronization Service",
          "hours": 1.0
         },
         {
          "code": "G2-C06-L03",
          "title": "Hardening the Sync: Conflicts, Retries and Reconciliation",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "H",
  "title": "Mathematics, Statistics and Machine Learning Foundations",
  "stage": "S3",
  "tag": "Core",
  "hours": 60,
  "description": "School H turns the mathematics that machine learning rests on into working intuition for engineers, then puts that intuition straight to work. The first course covers just-enough algebra, linear algebra, probability and statistics, taught intuition-first with minimal notation and a constant NumPy bridge. The second course applies the foundation to build, evaluate and tune classical machine learning models with scikit-learn. Every abstract idea is anchored in engineering framing: vectors become customer feature lists, distributions become ticket and delivery data, and metrics become dollars and error rates that customers care about.",
  "counts": {
   "courses": 2,
   "modules": 7,
   "chapters": 19,
   "lessons": 64
  },
  "courses": [
   {
    "code": "H1",
    "title": "Mathematics and Statistics for Machine Learning",
    "tag": "core",
    "stage": "S3",
    "hours": 30,
    "description": "This course delivers the just-enough mathematics that machine learning actually uses: functions and graphs, linear equations, exponentials and logarithms, vectors and matrices, probability, distributions and statistics. Every topic is taught intuition-first with minimal notation, then bridged directly into NumPy so that symbols become runnable code. Learners finish able to read the mathematics in machine learning documentation, reason about data as geometry, and summarize uncertain business data honestly. What the learner will study.  Functions, graphs, linear equations and exponential and logarithmic relationships  Vectors, dot products, matrices, distances and the geometry of high-dimensional data in NumPy  Probability, conditional reasoning, Bayes' rule, binomial and normal distributions  Descriptive statistics, correlation, hypothesis testing intuition and confidence intervals  Exploratory data analysis workflow, misleading statistics and communicating numbers Why this subject matters for an FDE. An FDE must explain model behavior, challenge shaky numbers and sanity-check demos in front of customers. This course supplies that numeracy: enough mathematics to read documentation, ask sharp questions and never be bluffed by a metric or a chart.",
    "counts": {
     "modules": 4,
     "chapters": 10,
     "lessons": 33
    },
    "modules": [
     {
      "code": "H1-M01",
      "title": "Algebra, Functions and Mathematical Thinking",
      "chapters": [
       {
        "code": "H1-C01",
        "title": "Functions, Graphs and the Numbers Behind Machine Learning",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C01-L01",
          "title": "Why Machine Learning Needs Mathematics: An Engineer's View",
          "hours": 1.0
         },
         {
          "code": "H1-C01-L02",
          "title": "How Numbers Behave: Scales, Ranges and Precision",
          "hours": 1.0
         },
         {
          "code": "H1-C01-L03",
          "title": "Functions as Input-Output Machines and Reading Their Graphs",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H1-C02",
        "title": "Linear Equations, Exponential Growth, Logarithms and Reading Notation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "H1-C02-L01",
          "title": "Solving Linear Equations with Balance-Scale Reasoning",
          "hours": 1.0
         },
         {
          "code": "H1-C02-L02",
          "title": "Exponential Growth and Decay: Doubling, Halving and e",
          "hours": 1.0
         },
         {
          "code": "H1-C02-L03",
          "title": "Logarithms as Inverse Growth and Honest Compression",
          "hours": 1.0
         },
         {
          "code": "H1-C02-L04",
          "title": "Reading Mathematical Notation Like a Programmer",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "H1-M02",
      "title": "Linear Algebra Essentials: Vectors and Matrices",
      "chapters": [
       {
        "code": "H1-C03",
        "title": "Vectors and Dot Products: Data Points in Space",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C03-L01",
          "title": "A Customer Is a Vector: From Data Rows to Points in Space",
          "hours": 1.0
         },
         {
          "code": "H1-C03-L02",
          "title": "Adding and Scaling Vectors: Movement in Feature Space",
          "hours": 1.0
         },
         {
          "code": "H1-C03-L03",
          "title": "The Dot Product: Measuring Agreement Between Two Records",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H1-C04",
        "title": "Matrices and Matrix Multiplication Without the Mystery",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C04-L01",
          "title": "Matrices as Data Tables and as Transformation Machines",
          "hours": 1.0
         },
         {
          "code": "H1-C04-L02",
          "title": "Matrix Multiplication as Repeated Dot Products",
          "hours": 1.0
         },
         {
          "code": "H1-C04-L03",
          "title": "Thinking in Dimensions: When Space Stops Being Drawable",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H1-C05",
        "title": "Norms, Distances and the NumPy Bridge to Real Data",
        "hours": 2.0,
        "lessons": [
         {
          "code": "H1-C05-L01",
          "title": "Measuring Length: Norms and the Distance Between Records",
          "hours": 0.5
         },
         {
          "code": "H1-C05-L02",
          "title": "Fair Distances: Scaling Features Before Comparing",
          "hours": 0.5
         },
         {
          "code": "H1-C05-L03",
          "title": "The NumPy Bridge: Vectorized Mathematics on Real Arrays",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "H1-M03",
      "title": "Probability, Randomness and Distributions",
      "chapters": [
       {
        "code": "H1-C06",
        "title": "Probability Intuition, Conditional Reasoning and Bayes' Rule",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C06-L01",
          "title": "Probability as Long-Run Frequency: From Coin Flips to Ticket Escalations",
          "hours": 1.0
         },
         {
          "code": "H1-C06-L02",
          "title": "Conditional Probability: Updating Beliefs When Evidence Arrives",
          "hours": 1.0
         },
         {
          "code": "H1-C06-L03",
          "title": "Bayes' Rule in Practice: Screening Tests, Spam and Base Rates",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H1-C07",
        "title": "Random Variables, Distributions and Simulation with NumPy",
        "hours": 4.0,
        "lessons": [
         {
          "code": "H1-C07-L01",
          "title": "Random Variables and Expected Value in Business Terms",
          "hours": 1.0
         },
         {
          "code": "H1-C07-L02",
          "title": "The Binomial Distribution: Counting Successes over Trials",
          "hours": 1.0
         },
         {
          "code": "H1-C07-L03",
          "title": "The Normal Distribution and the 68-95-99.7 Rule",
          "hours": 1.0
         },
         {
          "code": "H1-C07-L04",
          "title": "Sampling and Monte Carlo Simulation: Answering Questions by Experiment",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "H1-M04",
      "title": "Statistics, Sampling and Exploratory Data Analysis",
      "chapters": [
       {
        "code": "H1-C08",
        "title": "Descriptive Statistics: Centers, Spread and the Shape of Data",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C08-L01",
          "title": "Centers and Their Lies: Mean, Median and When Each Misleads",
          "hours": 1.0
         },
         {
          "code": "H1-C08-L02",
          "title": "Measuring Spread: Standard Deviation, IQR and the Range Trap",
          "hours": 1.0
         },
         {
          "code": "H1-C08-L03",
          "title": "Shapes, Box Plots and Outliers: Seeing a Distribution at a Glance",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H1-C09",
        "title": "Correlation, Causation and Testing Claims with Statistics",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H1-C09-L01",
          "title": "Scatter Plots and the Correlation Coefficient",
          "hours": 1.0
         },
         {
          "code": "H1-C09-L02",
          "title": "Correlation Is Not Causation: Confounders and Spurious Patterns",
          "hours": 0.5
         },
         {
          "code": "H1-C09-L03",
          "title": "Hypothesis Testing Intuition: How Surprising Is This Result?",
          "hours": 1.0
         },
         {
          "code": "H1-C09-L04",
          "title": "Confidence Intervals: Promising a Range, Not a Point",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "H1-C10",
        "title": "The EDA Workflow: From Raw Data to an Honest Story",
        "hours": 2.0,
        "lessons": [
         {
          "code": "H1-C10-L01",
          "title": "The Five-Step EDA Checklist on a Real Dataset",
          "hours": 1.0
         },
         {
          "code": "H1-C10-L02",
          "title": "Misleading Statistics: Truncated Axes, Cherry-Picking and Shifting Bases",
          "hours": 0.5
         },
         {
          "code": "H1-C10-L03",
          "title": "Communicating Numbers: Writing Findings for Non-Technical Readers",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "H2",
    "title": "Machine Learning Foundations with scikit-learn",
    "tag": "core",
    "stage": "S3",
    "hours": 30,
    "description": "This course turns mathematical intuition into working machine learning practice with scikit-learn. Learners build the discipline of the machine learning workflow: honest train/test splits, the fit, predict and transform API, regression and classification models, and pipelines that prevent preprocessing mistakes. Evaluation is treated as a business decision, with metrics matched to the real cost of errors, and the course closes with tuning, leakage hunting and model documentation. What the learner will study.  The machine learning workflow from raw table to honest predictions  Linear regression, logistic regression, k-nearest neighbors, decision trees and random forests  Encoding categorical features and building scikit-learn pipelines  Overfitting, underfitting, cross-validation and baseline-first thinking  Classification and regression metrics matched to business costs  Hyperparameter tuning, data leakage, k-means clustering and model cards Why this subject matters for an FDE. FDEs are usually the first to ship a working model on a customer site, long before specialists arrive. This course teaches the classical models, the evaluation discipline and the honest reporting habits that make that first model trustworthy rather than merely impressive.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 31
    },
    "modules": [
     {
      "code": "H2-M01",
      "title": "Machine Learning Concepts and the scikit-learn Workflow",
      "chapters": [
       {
        "code": "H2-C01",
        "title": "What Machine Learning Is and Is Not: Concepts and Vocabulary",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C01-L01",
          "title": "What Machine Learning Is and Is Not: Learning from Data Instead of Rules",
          "hours": 1.0
         },
         {
          "code": "H2-C01-L02",
          "title": "Supervised and Unsupervised: Labels, Clusters and Everything Between",
          "hours": 1.0
         },
         {
          "code": "H2-C01-L03",
          "title": "Features, Labels and Examples: Speaking the Language of Models",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C02",
        "title": "The scikit-learn Estimator API: fit, predict and transform",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C02-L01",
          "title": "The fit and predict Contract Every Model Shares",
          "hours": 1.0
         },
         {
          "code": "H2-C02-L02",
          "title": "Transformers: Scaling and Preparing Features with fit and transform",
          "hours": 1.0
         },
         {
          "code": "H2-C02-L03",
          "title": "One Interface, Many Models: Swapping Estimators Without Rewriting",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C03",
        "title": "First Models End-to-End: Splitting Data Honestly",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C03-L01",
          "title": "Why We Split: Training Sets, Test Sets and Data Snooping",
          "hours": 1.0
         },
         {
          "code": "H2-C03-L02",
          "title": "First Model End-to-End: From CSV to Holdout Score",
          "hours": 1.0
         },
         {
          "code": "H2-C03-L03",
          "title": "Sanity-Checking Predictions: When Output Makes No Business Sense",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "H2-M02",
      "title": "Supervised Learning: Regression and Classification",
      "chapters": [
       {
        "code": "H2-C04",
        "title": "Linear Regression: Fitting Lines and Reading Coefficients",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C04-L01",
          "title": "Fitting a Line to Points: The Least-Squares Idea",
          "hours": 1.0
         },
         {
          "code": "H2-C04-L02",
          "title": "Multiple Linear Regression: More Features, Same Discipline",
          "hours": 1.0
         },
         {
          "code": "H2-C04-L03",
          "title": "Reading R-squared and Residuals: Judging a Regression Honestly",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C05",
        "title": "Classification: Logistic Regression and k-Nearest Neighbors",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C05-L01",
          "title": "Predicting Classes: How Classification Differs from Regression",
          "hours": 1.0
         },
         {
          "code": "H2-C05-L02",
          "title": "Logistic Regression and the Sigmoid: Drawing the Boundary",
          "hours": 1.0
         },
         {
          "code": "H2-C05-L03",
          "title": "k-Nearest Neighbors: Lazy Learning and Decision Boundaries",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C06",
        "title": "Trees, Forests, Pipelines and Knowing When Classical Wins",
        "hours": 5.0,
        "lessons": [
         {
          "code": "H2-C06-L01",
          "title": "Decision Trees: Learning If-Then Rules from Data",
          "hours": 1.0
         },
         {
          "code": "H2-C06-L02",
          "title": "Random Forests: Averaging Many Trees for Stability",
          "hours": 1.0
         },
         {
          "code": "H2-C06-L03",
          "title": "Encoding Categorical Features: One-Hot and Ordinal Encoding",
          "hours": 1.0
         },
         {
          "code": "H2-C06-L04",
          "title": "Chaining Steps with scikit-learn Pipelines",
          "hours": 1.5
         },
         {
          "code": "H2-C06-L05",
          "title": "When Classical Machine Learning Beats Deep Learning",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "H2-M03",
      "title": "Model Evaluation, Tuning and Failure Modes",
      "chapters": [
       {
        "code": "H2-C07",
        "title": "Overfitting, Underfitting and the Cross-Validation Discipline",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C07-L01",
          "title": "Overfitting and Underfitting: The Two Ways Models Fail",
          "hours": 1.0
         },
         {
          "code": "H2-C07-L02",
          "title": "Cross-Validation: Rotating the Holdout Set",
          "hours": 1.0
         },
         {
          "code": "H2-C07-L03",
          "title": "Baseline-First Thinking: Beat the Dumb Model First",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C08",
        "title": "Metrics That Match the Business Problem",
        "hours": 4.0,
        "lessons": [
         {
          "code": "H2-C08-L01",
          "title": "The Accuracy Trap: Confusion Matrices and Class Imbalance",
          "hours": 1.0
         },
         {
          "code": "H2-C08-L02",
          "title": "Precision, Recall and the F1 Score",
          "hours": 1.0
         },
         {
          "code": "H2-C08-L03",
          "title": "ROC Curves, AUC and Choosing the Operating Threshold",
          "hours": 1.0
         },
         {
          "code": "H2-C08-L04",
          "title": "Regression Metrics: MAE and RMSE in Dollars",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "H2-C09",
        "title": "Tuning, Leakage, Clustering and Handover-Ready Models",
        "hours": 3.0,
        "lessons": [
         {
          "code": "H2-C09-L01",
          "title": "Tuning Hyperparameters with GridSearchCV",
          "hours": 1.0
         },
         {
          "code": "H2-C09-L02",
          "title": "Data Leakage: The Bug That Inflates Your Metrics",
          "hours": 1.0
         },
         {
          "code": "H2-C09-L03",
          "title": "Finding Segments with k-Means Clustering",
          "hours": 0.5
         },
         {
          "code": "H2-C09-L04",
          "title": "Writing a Model Card for Handover",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "I",
  "title": "Deep Learning and Computer Vision",
  "stage": "S3",
  "tag": "Core + specialisation",
  "hours": 55,
  "description": "School I takes the mathematics and classical machine learning of School H into deep learning with PyTorch, taught intuition first and free of heavy calculus. The first course builds the core mental models: neurons as functions, backpropagation as credit assignment, training loops written by hand, and the debugging discipline that failed runs demand. It finishes with architecture selection, transfer learning and serving a model behind a",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 15,
   "lessons": 58
  },
  "courses": [
   {
    "code": "I1",
    "title": "Deep Learning Foundations with PyTorch",
    "tag": "core",
    "stage": "S3",
    "hours": 30,
    "description": "This course builds deep learning competence from intuition upward: neurons as functions, backpropagation as credit assignment and gradient descent as a landscape walk, all without heavy calculus. Learners then live in the PyTorch toolchain, writing training loops, data pipelines and debugging playbooks by hand. The course closes with architecture selection, transfer learning and simple model serving, always asking when deep learning is actually worth its cost. What the learner will study.  Why deep learning exists and what it costs compared with classical ML  Neurons, layers, activations and backpropagation by intuition  Tensors, the PyTorch toolchain and a first network  Datasets, DataLoaders, transforms and leakage-free splits  Training loop anatomy: losses, optimisers, learning rates and GPUs  Debugging runs, architectures, transfer learning and simple serving Why this subject matters for an FDE. Customers ask for AI features by name, and the FDE is the engineer on site who must prototype, debug and demo them. This course supplies the PyTorch fluency and the debugging discipline that separates a credible demo from an embarrassing one.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 33
    },
    "modules": [
     {
      "code": "I1-M01",
      "title": "Neural Network Concepts and the PyTorch Toolchain",
      "chapters": [
       {
        "code": "I1-C01",
        "title": "Why Deep Learning Now: Neurons, Layers and Activations",
        "hours": 4.5,
        "lessons": [
         {
          "code": "I1-C01-L01",
          "title": "When Feature Engineering Stops Scaling: Why Deep Learning Exists",
          "hours": 1.0
         },
         {
          "code": "I1-C01-L02",
          "title": "A Neuron Is Just a Weighted Sum: Computing One by Hand",
          "hours": 1.5
         },
         {
          "code": "I1-C01-L03",
          "title": "Stacking Neurons into Layers and Reading a Network Diagram",
          "hours": 1.0
         },
         {
          "code": "I1-C01-L04",
          "title": "Activation Functions You Will Actually Meet: ReLU, Sigmoid and Softmax",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "I1-C02",
        "title": "Backpropagation Without Heavy Calculus: Learning as Credit Assignment",
        "hours": 2.5,
        "lessons": [
         {
          "code": "I1-C02-L01",
          "title": "Scoring Wrongness: What a Loss Number Actually Means",
          "hours": 1.0
         },
         {
          "code": "I1-C02-L02",
          "title": "Nudging Weights Downhill: Gradient Descent as a Picture",
          "hours": 1.0
         },
         {
          "code": "I1-C02-L03",
          "title": "Autograd and Credit Assignment: What loss.backward() Does",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I1-C03",
        "title": "Tensors, the PyTorch Toolchain and Your First Network",
        "hours": 2.0,
        "lessons": [
         {
          "code": "I1-C03-L01",
          "title": "From NumPy Arrays to Tensors: Shapes, Devices and dtypes",
          "hours": 0.5
         },
         {
          "code": "I1-C03-L02",
          "title": "Installing PyTorch and Picking Your Training Environment",
          "hours": 0.5
         },
         {
          "code": "I1-C03-L03",
          "title": "Your First Network: Writing an nn.Module and Running the Forward Pass",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "I1-M02",
      "title": "Training Loops, Data Pipelines and Debugging Runs",
      "chapters": [
       {
        "code": "I1-C04",
        "title": "Datasets, DataLoaders and Splitting Without Leaking",
        "hours": 3.5,
        "lessons": [
         {
          "code": "I1-C04-L01",
          "title": "Dataset and DataLoader: The Conveyor Belt into a Network",
          "hours": 1.0
         },
         {
          "code": "I1-C04-L02",
          "title": "Writing a Custom Dataset for Messy Customer Files",
          "hours": 1.0
         },
         {
          "code": "I1-C04-L03",
          "title": "Where Preprocessing Happens: Transforms, Scalers and Serving Parity",
          "hours": 1.0
         },
         {
          "code": "I1-C04-L04",
          "title": "Splits That Do Not Leak: Train, Validation and Test Discipline",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I1-C05",
        "title": "Anatomy of the Training Loop: Loss, Optimisers and Steps",
        "hours": 4.5,
        "lessons": [
         {
          "code": "I1-C05-L01",
          "title": "The Five Statements Every Training Loop Shares",
          "hours": 1.0
         },
         {
          "code": "I1-C05-L02",
          "title": "Choosing the Loss Function: CrossEntropy, MSE and Task Fit",
          "hours": 1.0
         },
         {
          "code": "I1-C05-L03",
          "title": "Optimisers Without the Maths: SGD, Momentum and Adam",
          "hours": 1.0
         },
         {
          "code": "I1-C05-L04",
          "title": "The Learning Rate: Tuning the One Knob That Ruins Runs",
          "hours": 1.0
         },
         {
          "code": "I1-C05-L05",
          "title": "Moving to GPU and Colab: .to(device) and Shared-Hardware Etiquette",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I1-C06",
        "title": "Debugging Runs: Overfitting, Checkpoints and the Sanity Playbook",
        "hours": 4.0,
        "lessons": [
         {
          "code": "I1-C06-L01",
          "title": "Reading Loss Curves: Healthy, Diverging, Stuck and Overfit",
          "hours": 1.0
         },
         {
          "code": "I1-C06-L02",
          "title": "The Train-Validation Gap: Diagnosing and Treating Overfitting",
          "hours": 1.0
         },
         {
          "code": "I1-C06-L03",
          "title": "Checkpoints: Saving, Resuming and Versioning Training Runs",
          "hours": 1.0
         },
         {
          "code": "I1-C06-L04",
          "title": "The Sanity Playbook: Debugging a Run That Will Not Learn",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "I1-M03",
      "title": "Architectures, Transfer Learning and Serving Models",
      "chapters": [
       {
        "code": "I1-C07",
        "title": "MLP, CNN and Transformer: Picking the Architecture Family",
        "hours": 3.0,
        "lessons": [
         {
          "code": "I1-C07-L01",
          "title": "MLPs for Tables: The Default That Is Hard to Beat",
          "hours": 1.0
         },
         {
          "code": "I1-C07-L02",
          "title": "CNNs at Survey Level: Why Vision Likes Weight Sharing",
          "hours": 1.0
         },
         {
          "code": "I1-C07-L03",
          "title": "Transformers at Survey Level: Attention as Looking Things Up",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "I1-C08",
        "title": "Transfer Learning: Standing on Pretrained Shoulders",
        "hours": 3.5,
        "lessons": [
         {
          "code": "I1-C08-L01",
          "title": "Why Pretrained Models Usually Win on Small Data",
          "hours": 1.0
         },
         {
          "code": "I1-C08-L02",
          "title": "Freezing Layers and Replacing the Classifier Head",
          "hours": 1.0
         },
         {
          "code": "I1-C08-L03",
          "title": "Fine-Tuning in Stages: Unfreezing the Last Blocks",
          "hours": 1.0
         },
         {
          "code": "I1-C08-L04",
          "title": "When Transfer Learning Fails: Domain Mismatch and Tiny Data",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I1-C09",
        "title": "Serving a Model Simply: Save, Load and Wrap in an API",
        "hours": 2.5,
        "lessons": [
         {
          "code": "I1-C09-L01",
          "title": "Saving Everything the Model Needs: Weights, Preprocessing, Labels",
          "hours": 0.5
         },
         {
          "code": "I1-C09-L02",
          "title": "Deep Learning or Classical ML? The Cost-and-Value Decision",
          "hours": 1.0
         },
         {
          "code": "I1-C09-L03",
          "title": "Serving Predictions from a Minimal FastAPI Endpoint",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "I2",
    "title": "Computer Vision and Applied Deep Learning",
    "tag": "specialisation",
    "stage": "S3",
    "hours": 25,
    "description": "This specialisation course applies deep learning to computer vision, the domain customers request most. Learners build image pipelines, construct and tour convolutional networks, and train classifiers with rigorous evaluation and error analysis. The course then widens to applied systems: pretrained detection and segmentation, OCR on real documents, and vision-language patterns such as captioning, visual question answering and text-based image search. It culminates in a capstone: a fine-tuned, privacy-reviewed vision demo served behind an API. What the learner will study.  Images as tensors: shapes, preprocessing, normalization and augmentation  Convolution intuition, feature maps and classic CNN architectures  Training, evaluating and repairing image classifiers  Detection, segmentation and OCR with pretrained tools  Vision-language patterns: captioning, VQA and CLIP-style search  Fine-tuning in depth, demo APIs, and vision ethics and privacy Why this subject matters for an FDE. Vision demos are the most persuasive artefacts an FDE can ship, and document-heavy customers buy reading systems first. This course trains learners to build them responsibly, with privacy and bias handled as design inputs rather than afterthoughts.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 25
    },
    "modules": [
     {
      "code": "I2-M01",
      "title": "Image Processing and Convolutional Networks",
      "chapters": [
       {
        "code": "I2-C01",
        "title": "Images as Tensors: Loading, Preprocessing and Augmenting",
        "hours": 4.0,
        "lessons": [
         {
          "code": "I2-C01-L01",
          "title": "Pixels, Channels and the Shape Contract of Image Tensors",
          "hours": 1.0
         },
         {
          "code": "I2-C01-L02",
          "title": "Resize, Crop and Normalize: The Preprocessing Standard",
          "hours": 1.0
         },
         {
          "code": "I2-C01-L03",
          "title": "Data Augmentation: Free Data That Fights Overfitting",
          "hours": 1.0
         },
         {
          "code": "I2-C01-L04",
          "title": "ImageFolder Pipelines: From an Untidy Directory to Batches",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "I2-C02",
        "title": "Convolutions by Hand and a Tour of Classic CNNs",
        "hours": 5.0,
        "lessons": [
         {
          "code": "I2-C02-L01",
          "title": "Sliding a Kernel: Convolutions by Hand on a Photo",
          "hours": 1.0
         },
         {
          "code": "I2-C02-L02",
          "title": "Feature Maps and Receptive Fields: What Each Layer Sees",
          "hours": 1.0
         },
         {
          "code": "I2-C02-L03",
          "title": "Pooling and Downsampling: Shrinking While Keeping Signal",
          "hours": 1.0
         },
         {
          "code": "I2-C02-L04",
          "title": "LeNet to ResNet: What Each Classic CNN Contributed",
          "hours": 1.5
         },
         {
          "code": "I2-C02-L05",
          "title": "Assembling a Small CNN in PyTorch, Layer by Layer",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I2-C03",
        "title": "Training and Diagnosing an Image Classifier",
        "hours": 4.0,
        "lessons": [
         {
          "code": "I2-C03-L01",
          "title": "Training the Classifier End to End, Two Ways",
          "hours": 1.5
         },
         {
          "code": "I2-C03-L02",
          "title": "Beyond Accuracy: Confusion Matrices and Per-Class Metrics",
          "hours": 1.0
         },
         {
          "code": "I2-C03-L03",
          "title": "Error Analysis: Facing the Worst Predictions",
          "hours": 1.0
         },
         {
          "code": "I2-C03-L04",
          "title": "Fixing a Sick Classifier: Data, Labels, Augmentation or Model?",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "I2-M02",
      "title": "Applied Vision Systems: Detection, OCR and Multimodal Patterns",
      "chapters": [
       {
        "code": "I2-C04",
        "title": "Object Detection and Segmentation: Knowing What Is Possible",
        "hours": 3.0,
        "lessons": [
         {
          "code": "I2-C04-L01",
          "title": "From Classification to Detection: Boxes, IoU and mAP",
          "hours": 1.0
         },
         {
          "code": "I2-C04-L02",
          "title": "Running YOLO-Style Detectors Without Training One",
          "hours": 1.0
         },
         {
          "code": "I2-C04-L03",
          "title": "Segmentation Awareness: Pixel Masks and What They Cost",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "I2-C05",
        "title": "OCR and Vision-Language Patterns: Images Meet Text",
        "hours": 4.5,
        "lessons": [
         {
          "code": "I2-C05-L01",
          "title": "OCR Anatomy: Detection Finds Words, Recognition Reads Them",
          "hours": 1.0
         },
         {
          "code": "I2-C05-L02",
          "title": "Running Tesseract and Pretrained OCR on Real Documents",
          "hours": 1.0
         },
         {
          "code": "I2-C05-L03",
          "title": "Image Captioning and Visual Question Answering Patterns",
          "hours": 1.0
         },
         {
          "code": "I2-C05-L04",
          "title": "CLIP-Style Embeddings: Searching Images with Text",
          "hours": 1.0
         },
         {
          "code": "I2-C05-L05",
          "title": "Chaining OCR into an LLM for Structured Extraction",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "I2-C06",
        "title": "Shipping a Vision Demo: Fine-Tuning, an API and Ethics",
        "hours": 4.5,
        "lessons": [
         {
          "code": "I2-C06-L01",
          "title": "Fine-Tuning in Depth: Staged Plans for Custom Domains",
          "hours": 1.0
         },
         {
          "code": "I2-C06-L02",
          "title": "Building the Vision Demo API: Upload, Preprocess, Predict",
          "hours": 1.5
         },
         {
          "code": "I2-C06-L03",
          "title": "Privacy, Consent and Bias in Vision Systems",
          "hours": 1.0
         },
         {
          "code": "I2-C06-L04",
          "title": "The Capstone Vision Demo: Plan, Build and Present",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "J",
  "title": "Generative AI and Large Language Model Engineering",
  "stage": "S3",
  "tag": "Core",
  "hours": 50,
  "description": "This school turns AI users into large language model application engineers. Learners build accurate mental models of how generative systems produce text, how transformer-based models attend over context, and how the modern model landscape spans frontier hosted APIs and open-weight models that run on a laptop. They then learn the operational craft of calling LLM APIs in Python: configuring requests, streaming responses, and controlling token cost and latency. The second course develops prompting discipline and the patterns behind reliable LLM features: structured outputs validated against schemas, production prompting, and guardrails that keep applications dependable. Vendor-neutral tooling is used throughout, with OpenAI-compatible APIs as the running example alongside open models served locally with Ollama.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 14,
   "lessons": 46
  },
  "courses": [
   {
    "code": "J1",
    "title": "Generative AI Foundations and the LLM Technology Stack",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course explains how generative AI systems actually work and then puts that understanding to work at the API layer. Learners study the difference between generative and discriminative models, the intuition behind tokens, embeddings and attention, and the model landscape from frontier hosted APIs to open-weight models. The second half is hands-on: calling OpenAI-compatible LLM APIs from Python, tuning request parameters, streaming responses, computing and controlling cost, and serving open models locally with Ollama. By the end, learners can read a provider's documentation critically and operate LLM APIs as an engineering platform rather than a novelty. What the learner will study.  How generative models differ from classifiers and how next-token prediction drives text generation  Tokenization, embedding intuition, self-attention and context windows  The model landscape: families, sizes, modalities, and open versus closed weights  Calling OpenAI-compatible LLM APIs: messages, roles and generation parameters  Streaming, latency measurement, token economics and caching  Provider abstraction and local models with Ollama Why this subject matters for an FDE. FDEs scope, prototype and operate LLM features on customer sites, usually under cost and privacy constraints. This course supplies the model literacy customers expect in conversations and the API operational skills that turn a promising demo into a monitored, budget-aware production feature.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "J1-M01",
      "title": "Generative AI Concepts, Transformers and the Model Landscape",
      "chapters": [
       {
        "code": "J1-C01",
        "title": "What Generative Models Do That Classifiers Cannot",
        "hours": 4.5,
        "lessons": [
         {
          "code": "J1-C01-L01",
          "title": "What Generative Models Do That Classifiers Cannot",
          "hours": 1.5
         },
         {
          "code": "J1-C01-L02",
          "title": "Next-Token Prediction: How an LLM Writes One Word at a Time",
          "hours": 1.5
         },
         {
          "code": "J1-C01-L03",
          "title": "Why the Same Prompt Gives Different Answers: Probability in Generation",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "J1-C02",
        "title": "From Text to Meaning: Tokens, Embeddings and Attention",
        "hours": 4.5,
        "lessons": [
         {
          "code": "J1-C02-L01",
          "title": "Tokenization: How Text Becomes Token IDs",
          "hours": 1.5
         },
         {
          "code": "J1-C02-L02",
          "title": "Embeddings Intuition: Meaning as Geometry in High Dimensions",
          "hours": 1.5
         },
         {
          "code": "J1-C02-L03",
          "title": "Self-Attention Intuition: How Tokens Read Each Other",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "J1-C03",
        "title": "The Model Landscape: Families, Licences and Choosing Well",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J1-C03-L01",
          "title": "Reading the Model Landscape: Families, Sizes and Naming",
          "hours": 1.0
         },
         {
          "code": "J1-C03-L02",
          "title": "Open Weights versus Hosted APIs: Cost, Privacy and Control",
          "hours": 1.0
         },
         {
          "code": "J1-C03-L03",
          "title": "Multimodal Models: Text, Images, Audio and Video Capabilities",
          "hours": 1.0
         },
         {
          "code": "J1-C03-L04",
          "title": "Choosing a Model for a Task: The Capability, Cost and Latency Checklist",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "J1-M02",
      "title": "Working with LLM APIs: Configuration, Streaming and Cost Control",
      "chapters": [
       {
        "code": "J1-C04",
        "title": "Calling the API: Messages, Roles and Request Parameters",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J1-C04-L01",
          "title": "Anatomy of an LLM API Request: Endpoint, Model, Messages and Keys",
          "hours": 1.5
         },
         {
          "code": "J1-C04-L02",
          "title": "System, User and Assistant Roles: Designing the Message Array",
          "hours": 1.0
         },
         {
          "code": "J1-C04-L03",
          "title": "Configuring Generation: Temperature, Top-p, Max Tokens and Stop Sequences",
          "hours": 1.0
         },
         {
          "code": "J1-C04-L04",
          "title": "Managing the Context Window: Counting Tokens and Trimming History",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "J1-C05",
        "title": "Streaming, Latency and the Economics of Tokens",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J1-C05-L01",
          "title": "Streaming Responses: Chunked Delivery and First-Token Latency",
          "hours": 1.5
         },
         {
          "code": "J1-C05-L02",
          "title": "The Mathematics of LLM Cost: Pricing per Million Tokens",
          "hours": 1.5
         },
         {
          "code": "J1-C05-L03",
          "title": "Caching and Prompt Reuse: Cutting Spend on Repeated Requests",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "J1-C06",
        "title": "Provider Abstraction and Local Models with Ollama",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J1-C06-L01",
          "title": "Provider Abstraction: One Client for Many OpenAI-Compatible APIs",
          "hours": 1.0
         },
         {
          "code": "J1-C06-L02",
          "title": "Running Local Models with Ollama: Install, Pull and Chat",
          "hours": 1.5
         },
         {
          "code": "J1-C06-L03",
          "title": "Local versus Hosted: Measuring Speed, Quality and Total Cost",
          "hours": 1.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "J2",
    "title": "Prompt Engineering, Structured Outputs and LLM Application Patterns",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course develops the craft that turns a model into a dependable application component. Learners practise prompt anatomy, few-shot examples and reasoning scaffolds, then iterate and version prompts like code. The reliability thread forces machine-usable JSON validated against schemas, with retries and repair when generation misbehaves. A patterns module assembles production-ready solutions for summarisation, extraction, classification, translation and multi-turn chat, closing with guardrails and evaluation practice. What the learner will study.  Prompt anatomy, few-shot examples and chain-of-thought scaffolds  System prompts, delimiters and prompt injection defence  Iterative prompt design with version control and regression checks  JSON mode, schemas and Pydantic validation for structured outputs  Retries, repair loops and constrained generation  Application patterns: summarisation, extraction, classification, translation and chat Why this subject matters for an FDE. Customers buy outcomes, and prompts are where outcomes are specified. An FDE who can iterate prompts methodically and guarantee machine-usable outputs can promise behaviour in a statement of work that a prompt-tinkerer cannot.",
    "counts": {
     "modules": 3,
     "chapters": 8,
     "lessons": 26
    },
    "modules": [
     {
      "code": "J2-M01",
      "title": "Prompt Engineering Principles and Iteration",
      "chapters": [
       {
        "code": "J2-C01",
        "title": "Prompt Anatomy, Few-Shot Examples and Reasoning Scaffolds",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J2-C01-L01",
          "title": "Anatomy of a Prompt: Instruction, Context, Input and Output Contract",
          "hours": 1.0
         },
         {
          "code": "J2-C01-L02",
          "title": "Zero-Shot versus Few-Shot Prompting: Teaching the Model by Example",
          "hours": 1.0
         },
         {
          "code": "J2-C01-L03",
          "title": "Chain-of-Thought Prompting: Reasoning Steps Before the Answer",
          "hours": 1.0
         },
         {
          "code": "J2-C01-L04",
          "title": "Writing System Prompts: Persona, Rules and Scope Boundaries",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "J2-C02",
        "title": "Iterating, Versioning and Defending Prompts",
        "hours": 4.0,
        "lessons": [
         {
          "code": "J2-C02-L01",
          "title": "Delimiters and Data Separation: Wrapping Variable Content Safely",
          "hours": 1.0
         },
         {
          "code": "J2-C02-L02",
          "title": "The Prompt Iteration Loop: Draft, Test, Diagnose, Refine",
          "hours": 1.0
         },
         {
          "code": "J2-C02-L03",
          "title": "Versioning Prompts Like Code: Change Tracking and Regression Checks",
          "hours": 1.0
         },
         {
          "code": "J2-C02-L04",
          "title": "Prompt Injection Attacks: How Untrusted Input Hijacks Instructions",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "J2-M02",
      "title": "Structured Outputs, Parsing and Response Reliability",
      "chapters": [
       {
        "code": "J2-C03",
        "title": "Structured Outputs: JSON Mode and Schema Design",
        "hours": 3.0,
        "lessons": [
         {
          "code": "J2-C03-L01",
          "title": "Why Raw Model Text Breaks Downstream Code",
          "hours": 1.0
         },
         {
          "code": "J2-C03-L02",
          "title": "JSON Mode and Schema Enforcement in OpenAI-Compatible APIs",
          "hours": 1.0
         },
         {
          "code": "J2-C03-L03",
          "title": "Designing Output Schemas for Extraction and Classification Tasks",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "J2-C04",
        "title": "Validation and Repair with Pydantic",
        "hours": 2.5,
        "lessons": [
         {
          "code": "J2-C04-L01",
          "title": "Validating LLM Responses with Pydantic Models",
          "hours": 1.0
         },
         {
          "code": "J2-C04-L02",
          "title": "Nested Schemas and Lists: Shaping Complex Extractions",
          "hours": 1.0
         },
         {
          "code": "J2-C04-L03",
          "title": "Repairing Malformed Output with Validation Feedback",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "J2-C05",
        "title": "Reliability Engineering: Retries, Constraints and the Function Calling Bridge",
        "hours": 2.5,
        "lessons": [
         {
          "code": "J2-C05-L01",
          "title": "Retry and Reprompt Strategies with Exponential Backoff",
          "hours": 1.0
         },
         {
          "code": "J2-C05-L02",
          "title": "Constrained Generation: Enum Choices and Grammar Restrictions",
          "hours": 1.0
         },
         {
          "code": "J2-C05-L03",
          "title": "From Structured Schemas to Function Calling: The Bridge to Agents",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "J2-M03",
      "title": "LLM Application Patterns and Production Prompting",
      "chapters": [
       {
        "code": "J2-C06",
        "title": "Core Text Workload Patterns: Summarise, Extract, Classify, Translate",
        "hours": 3.0,
        "lessons": [
         {
          "code": "J2-C06-L01",
          "title": "Summarisation Patterns: Length, Audience and Fidelity Controls",
          "hours": 1.0
         },
         {
          "code": "J2-C06-L02",
          "title": "Extraction and Classification Patterns: Fields, Labels and Confidence",
          "hours": 1.0
         },
         {
          "code": "J2-C06-L03",
          "title": "Translation and Rewriting Patterns: Tone, Register and Consistency",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "J2-C07",
        "title": "Conversational Patterns: History, State and Guardrails",
        "hours": 3.0,
        "lessons": [
         {
          "code": "J2-C07-L01",
          "title": "Managing Conversation History: Windows, Trimming and Session State",
          "hours": 1.0
         },
         {
          "code": "J2-C07-L02",
          "title": "Input and Output Guardrails: Validation, Refusals and Fallbacks",
          "hours": 1.0
         },
         {
          "code": "J2-C07-L03",
          "title": "Building a Multi-Turn Support Assistant Prototype",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "J2-C08",
        "title": "Production Prompting: Code Integration, Evaluation and Case Study",
        "hours": 3.0,
        "lessons": [
         {
          "code": "J2-C08-L01",
          "title": "Combining Prompts with Code: Templates, Chaining and Deterministic Steps",
          "hours": 1.0
         },
         {
          "code": "J2-C08-L02",
          "title": "Evaluating Prompt Quality: Rubrics, Spot Checks and Small Test Sets",
          "hours": 1.0
         },
         {
          "code": "J2-C08-L03",
          "title": "Case Study: Taking an LLM Feature from Demo to Production",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "K",
  "title": "Embeddings, Vector Databases and Retrieval-Augmented Generation",
  "stage": "S3",
  "tag": "Core",
  "hours": 55,
  "description": "School K turns language into geometry and geometry into grounded answers. Learners study how embedding models represent words, sentences and documents as high-dimensional vectors, how to measure similarity between them, and how to store and search those vectors at scale in pgvector, Chroma and FAISS. They build semantic search systems with metadata filtering and hybrid keyword-plus-vector ranking before assembling the full retrieval-augmented generation pipeline: ingestion, chunking, retrieval, reranking, generation and citations. The school then shifts from building to proving, with golden datasets, faithfulness and relevance metrics, and automated evaluation using RAGAS and LLM-as-judge. Finally learners harden their systems for production, covering failure modes, hallucination control, permissions, multi-tenancy and document freshness. By graduation a learner can stand up a document-grounded question-answering system that a customer can audit end to end.",
  "counts": {
   "courses": 2,
   "modules": 4,
   "chapters": 12,
   "lessons": 47
  },
  "courses": [
   {
    "code": "K1",
    "title": "Embeddings, Semantic Search and Vector Databases",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course explains how machines measure meaning. Learners generate embeddings for words, sentences and whole documents with open-source and hosted models, compute cosine similarity by hand and in NumPy, and visualise embedding space to audit what models really encode. They then build real semantic search systems: approximate nearest neighbour indexes, vector storage in pgvector, Chroma and FAISS, metadata filtering, and hybrid search that fuses BM25 keyword ranking with vector similarity. The course closes with a search service over a real corpus that measurably beats a keyword-only baseline. What the learner will study.  What embeddings are and how embedding models are trained  Word (word2vec, GloVe), sentence (Sentence Transformers) and API-based embedding models  Cosine similarity, dot product and Euclidean distance; dimensionality and normalisation  Visualising embedding space with PCA and t-SNE  Vector databases and ANN indexes: HNSW and IVF in pgvector, Chroma and FAISS  Metadata filtering and hybrid keyword-plus-semantic search with BM25 and reciprocal rank fusion Why this subject matters for an FDE. Customers rarely ask for embeddings; they ask why search cannot find their document. The Forward Deployed Engineer who can turn a pile of PDFs into working semantic search on site, and explain the recall and latency trade-offs, closes the gap between a demo and a deployed system.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 23
    },
    "modules": [
     {
      "code": "K1-M01",
      "title": "Embedding Models and the Geometry of Meaning",
      "chapters": [
       {
        "code": "K1-C01",
        "title": "What Embeddings Are and How Embedding Models Learn",
        "hours": 4.0,
        "lessons": [
         {
          "code": "K1-C01-L01",
          "title": "Representing Meaning as Points in High-Dimensional Space",
          "hours": 1.5
         },
         {
          "code": "K1-C01-L02",
          "title": "From One-Hot to Dense Vectors: Why Keyword Matching Misses Meaning",
          "hours": 1.0
         },
         {
          "code": "K1-C01-L03",
          "title": "How Embedding Models Learn Meaning from Context",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "K1-C02",
        "title": "Word, Sentence and Document Embeddings in Practice",
        "hours": 4.0,
        "lessons": [
         {
          "code": "K1-C02-L01",
          "title": "Static Word Embeddings with word2vec and GloVe",
          "hours": 1.0
         },
         {
          "code": "K1-C02-L02",
          "title": "Sentence and Document Embeddings with Sentence Transformers",
          "hours": 1.5
         },
         {
          "code": "K1-C02-L03",
          "title": "Calling Hosted Embedding APIs from Python",
          "hours": 1.0
         },
         {
          "code": "K1-C02-L04",
          "title": "Benchmarking Models on the Target Corpus",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "K1-C03",
        "title": "Similarity Metrics, Embedding Space Maps and Model Choice",
        "hours": 4.0,
        "lessons": [
         {
          "code": "K1-C03-L01",
          "title": "Computing Cosine Similarity, Dot Product and Distance in NumPy",
          "hours": 1.0
         },
         {
          "code": "K1-C03-L02",
          "title": "Visualising Embedding Space with PCA and t-SNE",
          "hours": 1.5
         },
         {
          "code": "K1-C03-L03",
          "title": "Choosing an Embedding Model for a Real Project",
          "hours": 1.0
         },
         {
          "code": "K1-C03-L04",
          "title": "Quick Quality Checks Before You Commit",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "K1-M02",
      "title": "Vector Databases and Semantic Search Systems",
      "chapters": [
       {
        "code": "K1-C04",
        "title": "Vector Database Concepts and Approximate Nearest Neighbour Indexes",
        "hours": 4.5,
        "lessons": [
         {
          "code": "K1-C04-L01",
          "title": "What a Vector Database Does That a NumPy Matrix Does Not",
          "hours": 1.0
         },
         {
          "code": "K1-C04-L02",
          "title": "Exact k-NN Search and the Scaling Wall",
          "hours": 1.0
         },
         {
          "code": "K1-C04-L03",
          "title": "How HNSW and IVF Indexes Trade Recall for Speed",
          "hours": 1.5
         },
         {
          "code": "K1-C04-L04",
          "title": "Measuring Recall and Latency Like an Engineer",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "K1-C05",
        "title": "Building the Same Search Three Ways: pgvector, Chroma and FAISS",
        "hours": 4.5,
        "lessons": [
         {
          "code": "K1-C05-L01",
          "title": "Semantic Search Inside PostgreSQL with pgvector",
          "hours": 1.5
         },
         {
          "code": "K1-C05-L02",
          "title": "Fast Local Search with FAISS Indexes",
          "hours": 1.0
         },
         {
          "code": "K1-C05-L03",
          "title": "Chroma Collections for Rapid Prototyping",
          "hours": 1.0
         },
         {
          "code": "K1-C05-L04",
          "title": "Porting One Search App Across All Three Stores",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "K1-C06",
        "title": "Metadata Filtering and Hybrid Keyword-plus-Semantic Search",
        "hours": 4.0,
        "lessons": [
         {
          "code": "K1-C06-L01",
          "title": "Designing Metadata Schemas for Filtered Vector Search",
          "hours": 1.0
         },
         {
          "code": "K1-C06-L02",
          "title": "Pre-filtering and Post-filtering Vector Queries",
          "hours": 1.0
         },
         {
          "code": "K1-C06-L03",
          "title": "Adding BM25 Keyword Ranking to Vector Search",
          "hours": 1.5
         },
         {
          "code": "K1-C06-L04",
          "title": "Fusing Rankings with Reciprocal Rank Fusion",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "K2",
    "title": "Retrieval-Augmented Generation: Building Grounded AI Systems",
    "tag": "core",
    "stage": "S3",
    "hours": 30,
    "description": "This course assembles everything School K has taught into the pattern customers actually buy: question answering grounded in their own documents. Learners build the full RAG pipeline — ingestion, chunking, embedding, indexing, retrieval, reranking, generation and citations — and then evaluate it honestly with golden datasets, faithfulness and relevance metrics, and automated runs with RAGAS and LLM-as-judge. The course closes with production hardening: failure-mode playbooks, hallucination control, permissions, multi-tenancy, freshness and awareness of advanced patterns such as parent-document retrieval, HyDE and GraphRAG. What the learner will study.  The end-to-end RAG pipeline and its architecture diagrams  Document ingestion with loaders for PDF, HTML and Markdown  Chunking strategies: fixed-size, token-based and structure-aware  Query understanding, retrieval, reranking and grounded generation with citations  RAG evaluation: faithfulness, answer relevance, context precision and recall  Production hardening: golden datasets, hallucination control, permissions, freshness and advanced patterns Why this subject matters for an FDE. RAG is the deployment pattern Forward Deployed Engineers are most often asked to build in a customer's first week on site. The engineer who can prove with a golden dataset that answers are faithful and citations are real earns a level of customer trust that no demo can.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 24
    },
    "modules": [
     {
      "code": "K2-M01",
      "title": "The RAG Pipeline: Ingestion, Chunking and Retrieval",
      "chapters": [
       {
        "code": "K2-C01",
        "title": "The RAG Architecture and Document Ingestion",
        "hours": 5.0,
        "lessons": [
         {
          "code": "K2-C01-L01",
          "title": "Why RAG: Grounding LLMs in Documents They Never Saw",
          "hours": 1.0
         },
         {
          "code": "K2-C01-L02",
          "title": "Reading and Drawing RAG Architecture Diagrams",
          "hours": 1.5
         },
         {
          "code": "K2-C01-L03",
          "title": "Ingesting PDFs, HTML and Markdown with Document Loaders",
          "hours": 1.5
         },
         {
          "code": "K2-C01-L04",
          "title": "Designing the Chunk Store Schema",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "K2-C02",
        "title": "Chunking Strategies and Query Understanding",
        "hours": 5.5,
        "lessons": [
         {
          "code": "K2-C02-L01",
          "title": "Fixed-Size and Token-Aware Chunking with Overlap",
          "hours": 1.0
         },
         {
          "code": "K2-C02-L02",
          "title": "Structure-Aware Chunking by Headings, Paragraphs and Tables",
          "hours": 1.5
         },
         {
          "code": "K2-C02-L03",
          "title": "Embedding, Indexing and Versioning the Chunk Store",
          "hours": 1.5
         },
         {
          "code": "K2-C02-L04",
          "title": "Query Understanding: Rewriting, Expansion and Routing",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "K2-C03",
        "title": "Retrieval, Reranking, Grounded Generation and Citations",
        "hours": 5.5,
        "lessons": [
         {
          "code": "K2-C03-L01",
          "title": "Retrieving Top-k Candidates with Filters and Scopes",
          "hours": 1.0
         },
         {
          "code": "K2-C03-L02",
          "title": "Reranking with Cross-Encoders and Cohere Rerank",
          "hours": 1.5
         },
         {
          "code": "K2-C03-L03",
          "title": "Generating Grounded Answers from Retrieved Context",
          "hours": 1.5
         },
         {
          "code": "K2-C03-L04",
          "title": "Citations That Map Every Claim to Its Source",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "K2-M02",
      "title": "RAG Evaluation, Failure Modes and Production Hardening",
      "chapters": [
       {
        "code": "K2-C04",
        "title": "RAG Failure Modes and Hallucination Control",
        "hours": 4.5,
        "lessons": [
         {
          "code": "K2-C04-L01",
          "title": "A Taxonomy of RAG Failure Modes",
          "hours": 1.0
         },
         {
          "code": "K2-C04-L02",
          "title": "When Retrieval Fails: Misses, Wrong Chunks and Bad Scopes",
          "hours": 1.0
         },
         {
          "code": "K2-C04-L03",
          "title": "When Generation Fails: Hallucination and Context Ignoring",
          "hours": 1.5
         },
         {
          "code": "K2-C04-L04",
          "title": "Guardrails, Refusals and Audit Trails",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "K2-C05",
        "title": "Evaluating RAG with Golden Datasets and Honest Metrics",
        "hours": 5.0,
        "lessons": [
         {
          "code": "K2-C05-L01",
          "title": "Building a Golden Dataset of Questions, Answers and Sources",
          "hours": 1.5
         },
         {
          "code": "K2-C05-L02",
          "title": "Faithfulness and Answer Relevance: Judging the Generated Answer",
          "hours": 1.5
         },
         {
          "code": "K2-C05-L03",
          "title": "Context Precision and Recall: Judging the Retrieval",
          "hours": 1.5
         },
         {
          "code": "K2-C05-L04",
          "title": "Automating Evaluation with RAGAS and LLM-as-Judge",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "K2-C06",
        "title": "Advanced Patterns and Production Hardening",
        "hours": 4.5,
        "lessons": [
         {
          "code": "K2-C06-L01",
          "title": "Iterative Improvement Driven by Evaluation",
          "hours": 1.5
         },
         {
          "code": "K2-C06-L02",
          "title": "Parent-Document Retrieval, HyDE and GraphRAG",
          "hours": 1.5
         },
         {
          "code": "K2-C06-L03",
          "title": "Permissions, Multi-Tenancy and Access Control",
          "hours": 1.0
         },
         {
          "code": "K2-C06-L04",
          "title": "Freshness, Re-Embedding and Ongoing Operations",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "L",
  "title": "AI Agents, Tool Use and Workflow Automation",
  "stage": "S3",
  "tag": "Core",
  "hours": 50,
  "description": "School L turns LLMs from text generators into systems that act. Learners build the agent loop in which a model plans, calls external tools, inspects results and iterates, and they define the typed tool schemas and function-calling contracts that make those calls reliable. The first course adds the engineering that separates a demo from a product: planning patterns, memory, guardrails, sandboxed execution, human approvals and tracing. The second course scales single agents into stateful, graph-orchestrated workflows and multi-agent teams, with checkpoints, resume and streamed progress. The school closes with enterprise automation case studies and the judgement to recommend against an agent when a workflow would serve the customer better.",
  "counts": {
   "courses": 2,
   "modules": 4,
   "chapters": 12,
   "lessons": 39
  },
  "courses": [
   {
    "code": "L1",
    "title": "AI Agents, Function Calling and Tool-Using Systems",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course builds the single agent from first principles: an LLM in a loop that decides which tools to call, executes them, reads the results and iterates until a task is done. Learners define typed tool schemas, implement function calling against OpenAI-compatible APIs, and trace every decision the agent makes. The second module adds reliability: planning patterns, memory, error recovery, sandboxed code execution, guardrails and human-in-the-loop approvals. The course ends with the judgement call every FDE must make — when not to use an agent at all. What the learner will study.  Agent anatomy: the LLM as controller, the agent loop, ReAct reasoning traces  Tool design: JSON Schema definitions, typed parameters and error contracts  Function calling with OpenAI-compatible APIs and parallel tool calls  Planning patterns, reflection and three-tier agent memory  Reliability engineering: guardrails, sandboxing, approval gates and evaluation suites  Agent tracing, cost accounting and the workflow-versus-agent decision Why this subject matters for an FDE. FDEs deliver value by connecting models to customer systems, and the agent loop is the standard shape of that connection. Customers judge a deployment by whether the agent completes real tasks without hallucinated calls or runaway loops. This course teaches learners to build agent prototypes that work on the first visit and can be hardened quickly.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "L1-M01",
      "title": "Agent Concepts, Tool Definitions and Function Calling",
      "chapters": [
       {
        "code": "L1-C01",
        "title": "What Makes Software an Agent: LLM Controllers and the Agent Loop",
        "hours": 4.5,
        "lessons": [
         {
          "code": "L1-C01-L01",
          "title": "Defining Agency: What an Agent Is and What It Is Not",
          "hours": 2.0
         },
         {
          "code": "L1-C01-L02",
          "title": "Inside the Agent Loop: Plan, Act, Observe, Iterate",
          "hours": 1.5
         },
         {
          "code": "L1-C01-L03",
          "title": "Choosing the Right Architecture: Agent, Chain or Workflow?",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L1-C02",
        "title": "Tool Design and Function Calling: Typed Contracts Between Model and World",
        "hours": 4.5,
        "lessons": [
         {
          "code": "L1-C02-L01",
          "title": "Writing Tool Schemas the Model Cannot Misuse",
          "hours": 1.0
         },
         {
          "code": "L1-C02-L02",
          "title": "The Function-Calling Round Trip: From Model Choice to Tool Result",
          "hours": 1.5
         },
         {
          "code": "L1-C02-L03",
          "title": "Returning Results and Errors the Model Can Act On",
          "hours": 1.0
         },
         {
          "code": "L1-C02-L04",
          "title": "Managing Toolkits: Tool Choice, Scale and Context Limits",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L1-C03",
        "title": "From Loop to Agent: ReAct Patterns, First Builds and MCP Awareness",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L1-C03-L01",
          "title": "The ReAct Pattern: Reasoning Before Every Action",
          "hours": 1.5
         },
         {
          "code": "L1-C03-L02",
          "title": "Debugging Agent Failure Modes from Trace Logs",
          "hours": 1.5
         },
         {
          "code": "L1-C03-L03",
          "title": "Tool Interoperability and the Model Context Protocol",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "L1-M02",
      "title": "Building Reliable Agents: Planning, Memory and Guardrails",
      "chapters": [
       {
        "code": "L1-C04",
        "title": "Planning Patterns and Memory: Agents That Remember and Decompose",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L1-C04-L01",
          "title": "Task Decomposition with Plan-and-Execute Agents",
          "hours": 1.5
         },
         {
          "code": "L1-C04-L02",
          "title": "Reflection and Self-Correction in the Agent Loop",
          "hours": 1.5
         },
         {
          "code": "L1-C04-L03",
          "title": "Memory Architectures: Scratchpads, Sessions and Long-Term Stores",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L1-C05",
        "title": "Guardrails, Approvals and Safe Execution",
        "hours": 4.5,
        "lessons": [
         {
          "code": "L1-C05-L01",
          "title": "Classifying Action Risk: What an Agent May Do Alone",
          "hours": 1.0
         },
         {
          "code": "L1-C05-L02",
          "title": "Layered Guardrails: Input, Action and Output Validation",
          "hours": 1.5
         },
         {
          "code": "L1-C05-L03",
          "title": "Human-in-the-Loop Approval Gates and Escalation",
          "hours": 1.0
         },
         {
          "code": "L1-C05-L04",
          "title": "Sandboxing Agent Code Execution and Credentials",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L1-C06",
        "title": "Observability and Judgement: Tracing, Metrics and When Not to Build an Agent",
        "hours": 3.5,
        "lessons": [
         {
          "code": "L1-C06-L01",
          "title": "Tracing Agents: Spans, Steps and Cost Per Task",
          "hours": 1.0
         },
         {
          "code": "L1-C06-L02",
          "title": "Evaluating Agent Reliability with Task Suites and Metrics",
          "hours": 1.5
         },
         {
          "code": "L1-C06-L03",
          "title": "When Not to Build an Agent: Alternatives and Honest Recommendations",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "L2",
    "title": "Agentic Workflows, Multi-Agent Orchestration and Automation",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course scales single agents into orchestrated systems. Learners model workflows as stateful graphs, implement them in a LangGraph-style framework, and add checkpoints, resume and streaming so long-running jobs survive failure and stay visible. Multi-agent patterns — router, team and hierarchical — are then composed, evaluated and monitored. The course ends with enterprise automation case studies where safety, compliance and cost decide the design. What the learner will study.  Workflow-versus-agent decisions and orchestration as state-machine design  LangGraph-style graphs: state, nodes, edges and conditional routing  Checkpointing, resume, interrupts and Server-Sent Events streaming  Multi-agent patterns: router, team and hierarchical supervisor designs  Inter-agent communication, handoffs and shared-state safety  Agent system evaluation, monitoring, cost governance and compliance Why this subject matters for an FDE. Enterprise deployments are rarely a single agent; they are orchestrated systems that span departments, data stores and approval chains. FDEs who can model a customer's process as a stateful, resumable graph deliver automations that survive real operations. This course supplies the orchestration and multi-agent skills those deployments demand.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 19
    },
    "modules": [
     {
      "code": "L2-M01",
      "title": "Workflow Orchestration and Stateful Agent Graphs",
      "chapters": [
       {
        "code": "L2-C01",
        "title": "Orchestration as Graph Engineering: State, Nodes and Routing",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L2-C01-L01",
          "title": "Workflow or Agent? Assigning Determinism Step by Step",
          "hours": 1.5
         },
         {
          "code": "L2-C01-L02",
          "title": "Designing Graph State, Nodes and Conditional Edges",
          "hours": 1.5
         },
         {
          "code": "L2-C01-L03",
          "title": "Parallel Branches, Joins and State Reducers",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L2-C02",
        "title": "Building with a Graph Framework: LangGraph-Style Implementation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L2-C02-L01",
          "title": "Compiling and Running Graphs in LangGraph",
          "hours": 1.5
         },
         {
          "code": "L2-C02-L02",
          "title": "Integrating LLM Calls and Tools as Graph Nodes",
          "hours": 1.0
         },
         {
          "code": "L2-C02-L03",
          "title": "Retries, Error Edges and Step-Mode Debugging",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "L2-C03",
        "title": "Long-Running Workflows: Checkpoints, Resume and Streaming",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L2-C03-L01",
          "title": "Checkpointing Graph State for Durable Execution",
          "hours": 1.0
         },
         {
          "code": "L2-C03-L02",
          "title": "Human Gates as Interruptible Graph Nodes",
          "hours": 1.5
         },
         {
          "code": "L2-C03-L03",
          "title": "Streaming Progress with Server-Sent Events Dashboards",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "L2-M02",
      "title": "Multi-Agent Patterns and Enterprise Automation",
      "chapters": [
       {
        "code": "L2-C04",
        "title": "Multi-Agent Patterns: Router, Team and Hierarchy",
        "hours": 4.5,
        "lessons": [
         {
          "code": "L2-C04-L01",
          "title": "The Router Pattern: Dispatching Work to Specialist Agents",
          "hours": 1.5
         },
         {
          "code": "L2-C04-L02",
          "title": "Team and Hierarchical Patterns: Shared State and Supervisors",
          "hours": 2.0
         },
         {
          "code": "L2-C04-L03",
          "title": "Designing Specialist Agents and Role Boundaries",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "L2-C05",
        "title": "Communication, Evaluation and Monitoring of Agent Systems",
        "hours": 4.5,
        "lessons": [
         {
          "code": "L2-C05-L01",
          "title": "Inter-Agent Communication: Message Schemas and Handoffs",
          "hours": 1.5
         },
         {
          "code": "L2-C05-L02",
          "title": "Evaluating Multi-Agent Systems with Task Suites and Trajectory Checks",
          "hours": 1.5
         },
         {
          "code": "L2-C05-L03",
          "title": "Monitoring, Cost and Latency Across Multiple Agents",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "L2-C06",
        "title": "Enterprise Automation: Case Studies, Safety and Compliance",
        "hours": 4.0,
        "lessons": [
         {
          "code": "L2-C06-L01",
          "title": "Case Study: Support Triage Automation with Approval Gates",
          "hours": 1.0
         },
         {
          "code": "L2-C06-L02",
          "title": "Case Study: Document Processing with Human Review Interrupts",
          "hours": 1.0
         },
         {
          "code": "L2-C06-L03",
          "title": "Safety, Compliance and Auditability in Agent Deployments",
          "hours": 1.0
         },
         {
          "code": "L2-C06-L04",
          "title": "Presenting the Automation Business Case and Rollout Plan",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "M",
  "title": "Cloud Computing, Docker and Deployment Engineering",
  "stage": "S3",
  "tag": "Core",
  "hours": 70,
  "description": "This school takes learners from cloud literacy to deployed, automated software. Course M1 builds vendor-neutral cloud fluency on Amazon Web Services as the lab platform: service models, global infrastructure, identity and access management, the core compute, storage and networking services, and the economics of running — and not overspending on — cloud workloads, including managed AI services such as Amazon Bedrock. Course M2 teaches Docker containerisation end to end, from images and Dockerfiles through Compose, registries and a public deployment behind Nginx with TLS certificates. Course M3 automates the whole path with GitHub Actions CI/CD pipelines and closes with MLOps foundations: experiment tracking, data and model versioning, model serving and drift awareness. Every course runs inside the AWS Free Tier under strict cost guardrails, and the framing stays vendor-neutral so the concepts transfer to any provider.",
  "counts": {
   "courses": 3,
   "modules": 7,
   "chapters": 19,
   "lessons": 73
  },
  "courses": [
   {
    "code": "M1",
    "title": "Cloud Computing Foundations and Architecture",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course builds cloud literacy with Amazon Web Services as the hands-on lab platform while keeping every concept vendor-neutral. Learners study cloud service models, AWS global infrastructure, IAM, and the core compute, storage and networking services, wiring a small three-tier architecture together along the way. The course closes with cloud economics — pricing maths, budgets, cost tags, right-sizing — and an architectural view of managed AI services such as Amazon Bedrock, ending with vendor lock-in and multi-cloud awareness. All laboratory work runs within the AWS Free Tier under strict cost guardrails. What the learner will study.  Cloud service models (IaaS, PaaS, SaaS) and deployment models (public, private, hybrid)  AWS global infrastructure: regions, availability zones and edge locations  IAM users, groups, roles and JSON policies under least privilege  Core services: EC2 and Lambda compute, S3 storage, VPC networking and RDS databases  Cloud pricing maths, budgets, billing alerts, cost tags and right-sizing  Managed AI services such as Amazon Bedrock, vendor lock-in and multi-cloud awareness Why this subject matters for an FDE. Forward Deployed Engineers work inside customers' cloud accounts: they must respect IAM boundaries, reason about regions and networking, and never surprise a customer with a bill. This course supplies the account fluency and cost discipline that make an FDE a safe pair of hands on customer infrastructure.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 28
    },
    "modules": [
     {
      "code": "M1-M01",
      "title": "Cloud Models, AWS Global Infrastructure and IAM Foundations",
      "chapters": [
       {
        "code": "M1-C01",
        "title": "Cloud Service Models and the Shared Responsibility Model",
        "hours": 3.0,
        "lessons": [
         {
          "code": "M1-C01-L01",
          "title": "From Company Servers to IaaS, PaaS and SaaS",
          "hours": 1.0
         },
         {
          "code": "M1-C01-L02",
          "title": "Public, Private and Hybrid Cloud Deployment Models",
          "hours": 1.0
         },
         {
          "code": "M1-C01-L03",
          "title": "The Shared Responsibility Model in Practice",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M1-C02",
        "title": "AWS Global Infrastructure, the Console and the CLI",
        "hours": 2.5,
        "lessons": [
         {
          "code": "M1-C02-L01",
          "title": "Regions, Availability Zones and Edge Locations",
          "hours": 1.0
         },
         {
          "code": "M1-C02-L02",
          "title": "Choosing a Region for Latency, Cost and Data Residency",
          "hours": 0.5
         },
         {
          "code": "M1-C02-L03",
          "title": "Touring the AWS Management Console",
          "hours": 0.5
         },
         {
          "code": "M1-C02-L04",
          "title": "Installing and Configuring the AWS CLI",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "M1-C03",
        "title": "IAM Users, Groups and Policies Under Free-Tier Discipline",
        "hours": 2.5,
        "lessons": [
         {
          "code": "M1-C03-L01",
          "title": "IAM Users, Groups and Root Account Hygiene",
          "hours": 1.0
         },
         {
          "code": "M1-C03-L02",
          "title": "Reading and Writing IAM JSON Policies",
          "hours": 1.0
         },
         {
          "code": "M1-C03-L03",
          "title": "IAM Roles, Least Privilege and Free-Tier Guardrails",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "M1-M02",
      "title": "Core Cloud Services: Compute, Storage and Networking",
      "chapters": [
       {
        "code": "M1-C04",
        "title": "Compute Choices: EC2, Containers and Lambda",
        "hours": 3.0,
        "lessons": [
         {
          "code": "M1-C04-L01",
          "title": "Launching and Connecting to an EC2 Instance",
          "hours": 1.5
         },
         {
          "code": "M1-C04-L02",
          "title": "Containers and Lambda as Managed Compute Options",
          "hours": 1.0
         },
         {
          "code": "M1-C04-L03",
          "title": "Choosing Between VMs, Containers and Serverless Functions",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "M1-C05",
        "title": "Object Storage with S3 and Managed Databases with RDS",
        "hours": 3.0,
        "lessons": [
         {
          "code": "M1-C05-L01",
          "title": "Creating Buckets and Uploading Objects in S3",
          "hours": 1.0
         },
         {
          "code": "M1-C05-L02",
          "title": "S3 Storage Classes, Lifecycle Rules and Bucket Policies",
          "hours": 1.0
         },
         {
          "code": "M1-C05-L03",
          "title": "Provisioning a Managed PostgreSQL Database with RDS",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M1-C06",
        "title": "VPC Networking, Security Groups and Wiring an Application Together",
        "hours": 3.0,
        "lessons": [
         {
          "code": "M1-C06-L01",
          "title": "Subnets, Route Tables and the Default VPC",
          "hours": 1.0
         },
         {
          "code": "M1-C06-L02",
          "title": "Security Groups and Network ACLs as Firewalls",
          "hours": 1.0
         },
         {
          "code": "M1-C06-L03",
          "title": "Wiring an App Server to S3 and RDS Securely",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "M1-M03",
      "title": "Cloud Economics, Managed AI Services and Vendor Strategy",
      "chapters": [
       {
        "code": "M1-C07",
        "title": "Cloud Pricing Maths, Budgets and Cost Tags",
        "hours": 3.0,
        "lessons": [
         {
          "code": "M1-C07-L01",
          "title": "Reading AWS Pricing Models: On-Demand, Reserved and Savings Plans",
          "hours": 1.0
         },
         {
          "code": "M1-C07-L02",
          "title": "Estimating the Monthly Bill for a Small Deployment",
          "hours": 1.0
         },
         {
          "code": "M1-C07-L03",
          "title": "Budgets, Billing Alerts and Cost Allocation Tags",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M1-C08",
        "title": "Right-Sizing, Managed AI Services and Build-Versus-Buy",
        "hours": 2.5,
        "lessons": [
         {
          "code": "M1-C08-L01",
          "title": "Right-Sizing Instances and Eliminating Idle Spend",
          "hours": 1.0
         },
         {
          "code": "M1-C08-L02",
          "title": "Calling Foundation Models Through Amazon Bedrock",
          "hours": 1.0
         },
         {
          "code": "M1-C08-L03",
          "title": "Build Versus Buy: Self-Hosting Versus Managed AI",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "M1-C09",
        "title": "Vendor Lock-In, Multi-Cloud Awareness and Architecture Cost Review",
        "hours": 2.5,
        "lessons": [
         {
          "code": "M1-C09-L01",
          "title": "Vendor Lock-In and Portability in Architecture Decisions",
          "hours": 1.0
         },
         {
          "code": "M1-C09-L02",
          "title": "Multi-Cloud, Hybrid and Exit Strategies",
          "hours": 0.5
         },
         {
          "code": "M1-C09-L03",
          "title": "Architecture Cost Review of a Sample Deployment",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "M2",
    "title": "Docker Containerisation and Cloud Deployment",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course takes learners from it-works-on-my-machine to reproducible, deployed software. Learners master images, containers, Dockerfiles, volumes and networks, then orchestrate multi-service applications with Docker Compose and manage configuration through the environment. The course ends in production territory: publishing images to Docker Hub and Amazon ECR, deploying a stack to a free-tier cloud VM behind an Nginx reverse proxy, securing it with Let's Encrypt TLS certificates and keeping it alive with health checks, logging and a repeatable troubleshooting method. What the learner will study.  Why containers, images versus containers, and containers versus virtual machines  Dockerfile anatomy, layer caching, building and tagging images",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 25
    },
    "modules": [
     {
      "code": "M2-M01",
      "title": "Docker Fundamentals: Images, Containers and Dockerfiles",
      "chapters": [
       {
        "code": "M2-C01",
        "title": "Images, Containers and Isolation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "M2-C01-L01",
          "title": "The Deployment Problem Containers Solve",
          "hours": 1.0
         },
         {
          "code": "M2-C01-L02",
          "title": "Images Versus Containers: Layers and Copy-on-Write",
          "hours": 1.0
         },
         {
          "code": "M2-C01-L03",
          "title": "Containers Versus Virtual Machines",
          "hours": 0.5
         },
         {
          "code": "M2-C01-L04",
          "title": "The Container Lifecycle: run, stop, restart and rm",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "M2-C02",
        "title": "Writing Dockerfiles: From Instructions to Tagged Images",
        "hours": 4.0,
        "lessons": [
         {
          "code": "M2-C02-L01",
          "title": "Dockerfile Anatomy: FROM, RUN, COPY and CMD",
          "hours": 1.0
         },
         {
          "code": "M2-C02-L02",
          "title": "Build Context, Layer Caching and .dockerignore",
          "hours": 1.0
         },
         {
          "code": "M2-C02-L03",
          "title": "Building, Tagging and Versioning Images",
          "hours": 1.0
         },
         {
          "code": "M2-C02-L04",
          "title": "Common Dockerfile Pitfalls and Their Fixes",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M2-C03",
        "title": "Volumes, Networks and Live Container Debugging",
        "hours": 4.0,
        "lessons": [
         {
          "code": "M2-C03-L01",
          "title": "Persisting Data with Volumes and Bind Mounts",
          "hours": 1.0
         },
         {
          "code": "M2-C03-L02",
          "title": "Container-to-Container Networking with Bridge Networks",
          "hours": 1.0
         },
         {
          "code": "M2-C03-L03",
          "title": "Debugging Live Containers with exec, logs and inspect",
          "hours": 1.0
         },
         {
          "code": "M2-C03-L04",
          "title": "Containerising a Python Web Application End to End",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "M2-M02",
      "title": "Compose, Registries and Deploying Containerised Applications",
      "chapters": [
       {
        "code": "M2-C04",
        "title": "Multi-Service Applications with Docker Compose",
        "hours": 4.5,
        "lessons": [
         {
          "code": "M2-C04-L01",
          "title": "Writing a Compose File for App and Database",
          "hours": 1.0
         },
         {
          "code": "M2-C04-L02",
          "title": "Environment Variables, .env Files and Configuration in Compose",
          "hours": 1.0
         },
         {
          "code": "M2-C04-L03",
          "title": "Service Dependencies, Volumes and Networks in Compose",
          "hours": 1.0
         },
         {
          "code": "M2-C04-L04",
          "title": "Running a Three-Service Stack Locally",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "M2-C05",
        "title": "Image Registries: Docker Hub and Amazon ECR",
        "hours": 4.0,
        "lessons": [
         {
          "code": "M2-C05-L01",
          "title": "How Registries Work: Repositories, Tags and Digests",
          "hours": 1.0
         },
         {
          "code": "M2-C05-L02",
          "title": "Pushing and Pulling Images on Docker Hub",
          "hours": 1.0
         },
         {
          "code": "M2-C05-L03",
          "title": "Authenticating and Pushing to Amazon ECR",
          "hours": 1.0
         },
         {
          "code": "M2-C05-L04",
          "title": "Tagging Strategy and Basic Image Scanning",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M2-C06",
        "title": "Deploying Containerised Applications with TLS",
        "hours": 4.5,
        "lessons": [
         {
          "code": "M2-C06-L01",
          "title": "Serverless Containers with AWS Fargate and App Runner",
          "hours": 0.5
         },
         {
          "code": "M2-C06-L02",
          "title": "Provisioning and Hardening a Cloud VM for Docker",
          "hours": 1.0
         },
         {
          "code": "M2-C06-L03",
          "title": "Running Nginx as a Reverse Proxy in Front of Containers",
          "hours": 1.0
         },
         {
          "code": "M2-C06-L04",
          "title": "Free TLS Certificates with Let's Encrypt",
          "hours": 1.0
         },
         {
          "code": "M2-C06-L05",
          "title": "Health Checks and Troubleshooting a Broken Deployment",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "M3",
    "title": "CI/CD Pipelines and MLOps Foundations",
    "tag": "core",
    "stage": "S3",
    "hours": 20,
    "description": "This course automates the path from commit to running software and extends it to machine learning. Learners build GitHub Actions pipelines with triggers, jobs, testing gates and image builds, then manage secrets, environments and protected branches to deliver automatically on merge. The second half covers MLOps foundations: how the ML lifecycle differs from software, experiment tracking and model registration with MLflow, dataset versioning with DVC, model serving with FastAPI and Docker, and drift awareness — closing with a full pipeline from commit to deployed model. What the learner will study.  CI/CD concepts: integration, delivery and deployment  GitHub Actions workflows: triggers, runners, jobs and steps  Caching, artifacts and marketplace actions  Testing gates, linting and image builds in the pipeline  GitHub environments, secrets, protected branches and deploy on merge  The ML lifecycle versus the software lifecycle  Experiment tracking, model registration and dataset versioning with MLflow and DVC",
    "counts": {
     "modules": 2,
     "chapters": 4,
     "lessons": 20
    },
    "modules": [
     {
      "code": "M3-M01",
      "title": "Continuous Integration and Delivery with GitHub Actions",
      "chapters": [
       {
        "code": "M3-C01",
        "title": "GitHub Actions Workflows: Triggers, Jobs and Steps",
        "hours": 5.0,
        "lessons": [
         {
          "code": "M3-C01-L01",
          "title": "From Manual Releases to CI/CD Pipelines",
          "hours": 1.0
         },
         {
          "code": "M3-C01-L02",
          "title": "Anatomy of a GitHub Actions Workflow File",
          "hours": 1.0
         },
         {
          "code": "M3-C01-L03",
          "title": "Triggers, Runners and Parallel Jobs",
          "hours": 1.0
         },
         {
          "code": "M3-C01-L04",
          "title": "Caching Dependencies and Passing Artifacts Between Jobs",
          "hours": 1.0
         },
         {
          "code": "M3-C01-L05",
          "title": "Composing Pipelines from Marketplace Actions",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "M3-C02",
        "title": "Testing Gates, Secrets and Deploy on Merge",
        "hours": 5.0,
        "lessons": [
         {
          "code": "M3-C02-L01",
          "title": "Running Test Suites as Pull-Request Gates",
          "hours": 1.0
         },
         {
          "code": "M3-C02-L02",
          "title": "Linting and Code-Quality Checks in the Pipeline",
          "hours": 0.5
         },
         {
          "code": "M3-C02-L03",
          "title": "Building Docker Images in the Pipeline",
          "hours": 1.0
         },
         {
          "code": "M3-C02-L04",
          "title": "GitHub Environments, Secrets and Protected Branches",
          "hours": 1.0
         },
         {
          "code": "M3-C02-L05",
          "title": "A Complete Pipeline: Deploying on Merge to Main",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "M3-M02",
      "title": "MLOps Foundations: Versioning, Tracking and Model Deployment",
      "chapters": [
       {
        "code": "M3-C03",
        "title": "Experiment Tracking and Versioning with MLflow",
        "hours": 5.0,
        "lessons": [
         {
          "code": "M3-C03-L01",
          "title": "How the ML Lifecycle Differs from Software Development",
          "hours": 1.0
         },
         {
          "code": "M3-C03-L02",
          "title": "Tracking Experiments, Parameters and Metrics with MLflow",
          "hours": 1.5
         },
         {
          "code": "M3-C03-L03",
          "title": "Versioning Datasets with DVC",
          "hours": 1.0
         },
         {
          "code": "M3-C03-L04",
          "title": "Registering and Versioning Models in MLflow",
          "hours": 1.0
         },
         {
          "code": "M3-C03-L05",
          "title": "Reproducing a Training Run from Tracked Metadata",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "M3-C04",
        "title": "Model Serving, Drift and the Full Pipeline",
        "hours": 5.0,
        "lessons": [
         {
          "code": "M3-C04-L01",
          "title": "Model Serving Patterns: Batch, API and Streaming",
          "hours": 1.0
         },
         {
          "code": "M3-C04-L02",
          "title": "Serving a Trained Model with FastAPI and Docker",
          "hours": 1.5
         },
         {
          "code": "M3-C04-L03",
          "title": "Detecting Data Drift and Concept Drift",
          "hours": 1.0
         },
         {
          "code": "M3-C04-L04",
          "title": "An End-to-End MLOps Pipeline: Commit to Deployed Model",
          "hours": 1.0
         },
         {
          "code": "M3-C04-L05",
          "title": "Handing Off to Monitoring and On-Call",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "N",
  "title": "Testing, Security and Production Operations",
  "stage": "S3",
  "tag": "Core",
  "hours": 65,
  "description": "School N turns working software into trustworthy, production-grade systems. Learners build rigorous automated test suites with pytest, extend quality practice across API, integration and end-to-end layers, and learn to evaluate non-deterministic AI systems with golden sets, LLM judges and red-teaming. The school then addresses the security, privacy and compliance duties that come with customer deployments, from OWASP risks and secrets management to PII protection and responsible AI guardrails. Finally, learners operate what they ship: structured logging, metrics, dashboards, alerting, incident response and blameless postmortems. The school runs as a continuous cycle of building, breaking, fixing and observing.",
  "counts": {
   "courses": 3,
   "modules": 7,
   "chapters": 21,
   "lessons": 67
  },
  "courses": [
   {
    "code": "N1",
    "title": "Software Testing, Quality Assurance and AI System Evaluation",
    "tag": "core",
    "stage": "S3",
    "hours": 25,
    "description": "This course builds the quality discipline that separates demos from dependable software. Learners progress from pytest fundamentals through layered API, integration and end-to-end automation, then extend testing to non-deterministic AI systems with golden sets, semantic metrics, LLM judges and red-teaming. Along the way they practise test-driven development, interpret coverage honestly and wire suites into CI as quality gates. The course closes with eval-driven development, where prompt and model changes are justified by measurable evaluation rather than intuition. What the learner will study.  Defect economics, the test pyramid and test design  pytest assertions, fixtures, parametrize, marks and coverage  API, database-integration and Playwright end-to-end test automation with CI gating  Golden sets, exact and semantic metrics, and LLM-as-judge evaluation  Red-teaming AI features and building prompt regression suites  Human review workflows and eval-driven prompt iteration Why this subject matters for an FDE. Forward Deployed Engineers hand systems directly to customers, so an untested release fails in front of the person paying for it. Structured testing and AI evaluation let the FDE promise quality with evidence rather than confidence.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 27
    },
    "modules": [
     {
      "code": "N1-M01",
      "title": "Testing Concepts and pytest Fundamentals",
      "chapters": [
       {
        "code": "N1-C01",
        "title": "Why We Test: Defect Economics and the Test Pyramid",
        "hours": 2.0,
        "lessons": [
         {
          "code": "N1-C01-L01",
          "title": "How Escaped Defects Turn Into Production Incidents",
          "hours": 1.0
         },
         {
          "code": "N1-C01-L02",
          "title": "Choosing Test Layers with the Testing Pyramid",
          "hours": 0.5
         },
         {
          "code": "N1-C01-L03",
          "title": "Structuring a Good Unit Test: Arrange, Act, Assert",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "N1-C02",
        "title": "pytest Fundamentals: Assertions, Fixtures and Parametrized Tests",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C02-L01",
          "title": "Writing Assertions and Reading pytest Failure Output",
          "hours": 1.0
         },
         {
          "code": "N1-C02-L02",
          "title": "Sharing Setup and Teardown with pytest Fixtures",
          "hours": 1.0
         },
         {
          "code": "N1-C02-L03",
          "title": "Testing Many Inputs with @pytest.mark.parametrize",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N1-C03",
        "title": "pytest in Practice: TDD, Coverage Trade-offs and Data Pipeline Tests",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C03-L01",
          "title": "Practising Red-Green-Refactor on a Pure Function",
          "hours": 1.0
         },
         {
          "code": "N1-C03-L02",
          "title": "Reading Coverage Reports Without Trusting Them Blindly",
          "hours": 1.0
         },
         {
          "code": "N1-C03-L03",
          "title": "Unit-Testing a Data Pipeline Transformation Step",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "N1-M02",
      "title": "API, Integration and End-to-End Test Automation",
      "chapters": [
       {
        "code": "N1-C04",
        "title": "Testing HTTP APIs with TestClient, requests and Contracts",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C04-L01",
          "title": "Testing FastAPI Endpoints with the Starlette TestClient",
          "hours": 1.0
         },
         {
          "code": "N1-C04-L02",
          "title": "Stubbing External HTTP Calls with requests and Responses",
          "hours": 1.0
         },
         {
          "code": "N1-C04-L03",
          "title": "Asserting API Contracts: Status Codes, Schemas and Errors",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N1-C05",
        "title": "Integration Testing Against a Real Database",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C05-L01",
          "title": "Spinning Up a Throwaway Database for Integration Tests",
          "hours": 1.0
         },
         {
          "code": "N1-C05-L02",
          "title": "Managing Test Data with Factories and Database Fixtures",
          "hours": 1.0
         },
         {
          "code": "N1-C05-L03",
          "title": "Testing Transactions, Rollbacks and Edge-Case Data",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N1-C06",
        "title": "End-to-End Smoke Testing with Playwright and CI",
        "hours": 2.0,
        "lessons": [
         {
          "code": "N1-C06-L01",
          "title": "Deciding What Deserves End-to-End Coverage",
          "hours": 0.5
         },
         {
          "code": "N1-C06-L02",
          "title": "Scripting Browser Smoke Tests with Playwright",
          "hours": 1.0
         },
         {
          "code": "N1-C06-L03",
          "title": "Running the Suite as a Quality Gate in CI",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "N1-M03",
      "title": "Evaluating AI Systems: Golden Sets, Judges and Red-Teaming",
      "chapters": [
       {
        "code": "N1-C07",
        "title": "Golden Sets and Exact Metrics for AI Outputs",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C07-L01",
          "title": "Why Non-Deterministic Systems Break Ordinary Testing",
          "hours": 1.0
         },
         {
          "code": "N1-C07-L02",
          "title": "Curating a Golden Set of Inputs and Reference Answers",
          "hours": 1.0
         },
         {
          "code": "N1-C07-L03",
          "title": "Scoring Outputs with Exact Match and Text Similarity",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N1-C08",
        "title": "Semantic Metrics, LLM-as-Judge Evaluation and RAG Recap",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C08-L01",
          "title": "Measuring Semantic Similarity with Embeddings",
          "hours": 1.0
         },
         {
          "code": "N1-C08-L02",
          "title": "Building an LLM-as-Judge Harness with a Rubric",
          "hours": 1.0
         },
         {
          "code": "N1-C08-L03",
          "title": "Revisiting RAG Metrics: Faithfulness and Context Relevance",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N1-C09",
        "title": "Red-Teaming, Regression Suites and Eval-Driven Development",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N1-C09-L01",
          "title": "Red-Teaming an AI Feature for Failure and Misuse Modes",
          "hours": 1.0
         },
         {
          "code": "N1-C09-L02",
          "title": "Turning Evals into a Prompt Regression Suite",
          "hours": 1.0
         },
         {
          "code": "N1-C09-L03",
          "title": "Running Human Review Workflows and Eval-Driven Iteration",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "N2",
    "title": "Application Security, Privacy and Responsible AI",
    "tag": "core",
    "stage": "S3",
    "hours": 20,
    "description": "This course makes security and privacy a daily engineering practice rather than a compliance afterthought. Learners adopt an attacker mindset, work through the dominant OWASP risks for applications and APIs, and defend LLM features against prompt injection. They then build privacy into pipelines: identifying and masking personal data, and applying GDPR and India DPDP awareness to engineering decisions. The course closes with responsible AI practice, from bias checking and transparency documentation to guardrails and the basics of AI incident response. What the learner will study.  Threat modelling with STRIDE and the attacker mindset  OWASP risks: injection, broken authentication, broken access control  Secrets management, dependency scanning and secure defaults  Prompt injection defence for LLM applications  PII identification, masking and data protection regulation awareness  Responsible AI: bias, fairness, transparency, guardrails and incident response Why this subject matters for an FDE. FDEs work inside customer environments with customer data, where one leaked secret or exposed record damages trust permanently. Security and privacy competence is the entry ticket to enterprise delivery.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "N2-M01",
      "title": "Application Security Fundamentals and OWASP Risks",
      "chapters": [
       {
        "code": "N2-C01",
        "title": "Thinking Like an Attacker: Threat Modelling and Secure Defaults",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N2-C01-L01",
          "title": "Adopting the Attacker Mindset: Assets, Motives and Entry Points",
          "hours": 1.0
         },
         {
          "code": "N2-C01-L02",
          "title": "Threat Modelling a Web Application with STRIDE",
          "hours": 1.0
         },
         {
          "code": "N2-C01-L03",
          "title": "Hardening Services with Secure-by-Default Configuration",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N2-C02",
        "title": "The OWASP Top Risks: Injection, Broken Auth and Access Control",
        "hours": 4.0,
        "lessons": [
         {
          "code": "N2-C02-L01",
          "title": "Exploiting and Preventing SQL Injection",
          "hours": 1.0
         },
         {
          "code": "N2-C02-L02",
          "title": "Breaking Authentication: Passwords, Tokens and Sessions",
          "hours": 1.0
         },
         {
          "code": "N2-C02-L03",
          "title": "Testing Broken Access Control with IDOR Attacks",
          "hours": 1.0
         },
         {
          "code": "N2-C02-L04",
          "title": "Auditing the Wider OWASP API Risk List",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N2-C03",
        "title": "Secrets, Dependencies and Prompt Injection Defence",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N2-C03-L01",
          "title": "Managing Secrets with Environment Variables and Vault Tools",
          "hours": 1.0
         },
         {
          "code": "N2-C03-L02",
          "title": "Scanning Dependencies for Known Vulnerabilities",
          "hours": 1.0
         },
         {
          "code": "N2-C03-L03",
          "title": "Defending LLM Features Against Prompt Injection",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "N2-M02",
      "title": "Privacy, Compliance and Responsible AI Practice",
      "chapters": [
       {
        "code": "N2-C04",
        "title": "Privacy by Design: PII Identification and Masking",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N2-C04-L01",
          "title": "Applying Core Privacy Principles to Data Collection",
          "hours": 1.0
         },
         {
          "code": "N2-C04-L02",
          "title": "Identifying and Classifying PII in Datasets",
          "hours": 1.0
         },
         {
          "code": "N2-C04-L03",
          "title": "Masking, Hashing and Pseudonymising PII in Pipelines",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N2-C05",
        "title": "GDPR, India DPDP and Data Residency Awareness",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N2-C05-L01",
          "title": "Meeting Core GDPR Obligations as an Engineer",
          "hours": 1.0
         },
         {
          "code": "N2-C05-L02",
          "title": "Understanding the India DPDP Act for Building Products",
          "hours": 1.0
         },
         {
          "code": "N2-C05-L03",
          "title": "Designing for Data Residency and Cross-Border Transfers",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N2-C06",
        "title": "Responsible AI: Bias, Transparency, Guardrails and Incident Response",
        "hours": 4.0,
        "lessons": [
         {
          "code": "N2-C06-L01",
          "title": "Detecting Bias and Checking Fairness in Outputs",
          "hours": 1.0
         },
         {
          "code": "N2-C06-L02",
          "title": "Documenting Transparency: Model Cards and System Disclosures",
          "hours": 1.0
         },
         {
          "code": "N2-C06-L03",
          "title": "Installing Guardrails for Content and Tool Use",
          "hours": 1.0
         },
         {
          "code": "N2-C06-L04",
          "title": "Preparing AI Incident Response and Escalation Basics",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "N3",
    "title": "Production Operations: Monitoring, Observability and Debugging",
    "tag": "core",
    "stage": "S3",
    "hours": 20,
    "description": "This course covers what happens after deployment, which is where customers live. Learners instrument services with structured logs and RED metrics, build dashboards and alerts that matter, and add uptime checks and status pages. They then debug production-class failures methodically, from log triage through slow endpoints to database bottlenecks, and finish with incident practice: roles, communication, blameless postmortems, SLOs and runbooks. What the learner will study.  Logs, metrics and traces as complementary signals  Structured logging, log levels and correlation identifiers  Rate, error and duration metrics with querying  Dashboards, alert design, uptime checks and status pages  Production debugging: reproduction, triage, profiling and database bottlenecks  Incident response, blameless postmortems, SLOs and runbooks Why this subject matters for an FDE. FDEs are often the closest engineer to the customer when something breaks. The ability to observe, debug and communicate calmly is what customers remember; this course converts deployment into dependable operation.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 20
    },
    "modules": [
     {
      "code": "N3-M01",
      "title": "Logging, Metrics and Observability for Deployed Systems",
      "chapters": [
       {
        "code": "N3-C01",
        "title": "The Three Pillars: Logs, Metrics and Traces",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N3-C01-L01",
          "title": "Comparing Logs, Metrics and Traces with Use Cases",
          "hours": 1.0
         },
         {
          "code": "N3-C01-L02",
          "title": "Emitting Structured Logs at the Right Level",
          "hours": 1.0
         },
         {
          "code": "N3-C01-L03",
          "title": "Following Requests with Correlation IDs and Trace Context",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N3-C02",
        "title": "Instrumenting Services with RED Metrics",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N3-C02-L01",
          "title": "Exposing Application Metrics with the Prometheus Format",
          "hours": 1.0
         },
         {
          "code": "N3-C02-L02",
          "title": "Computing Rate, Errors and Duration from Live Traffic",
          "hours": 1.0
         },
         {
          "code": "N3-C02-L03",
          "title": "Querying Metrics to Answer Operational Questions",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N3-C03",
        "title": "Dashboards, Alerts, Uptime and Cloud Monitoring",
        "hours": 4.0,
        "lessons": [
         {
          "code": "N3-C03-L01",
          "title": "Designing Golden-Signal Dashboards for a Service",
          "hours": 1.0
         },
         {
          "code": "N3-C03-L02",
          "title": "Tuning Alerts to Avoid Fatigue and Flapping",
          "hours": 1.0
         },
         {
          "code": "N3-C03-L03",
          "title": "Setting Up Synthetic Uptime Checks and a Status Page",
          "hours": 1.0
         },
         {
          "code": "N3-C03-L04",
          "title": "Monitoring Deployed Workloads with Cloud Watch Tools",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "N3-M02",
      "title": "Production Debugging, Incidents and Reliability Practice",
      "chapters": [
       {
        "code": "N3-C04",
        "title": "Debugging Production Failures: Reproduction and Log Triage",
        "hours": 4.0,
        "lessons": [
         {
          "code": "N3-C04-L01",
          "title": "Triaging Logs to Localise a Production Failure",
          "hours": 1.0
         },
         {
          "code": "N3-C04-L02",
          "title": "Reproducing a Production Bug Outside Production",
          "hours": 1.0
         },
         {
          "code": "N3-C04-L03",
          "title": "Diagnosing Memory Leaks and CPU Spikes",
          "hours": 1.0
         },
         {
          "code": "N3-C04-L04",
          "title": "Debugging Concurrency and Background Job Failures",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N3-C05",
        "title": "Chasing Performance: Slow Endpoints and Database Bottlenecks",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N3-C05-L01",
          "title": "Profiling a Slow Endpoint Step by Step",
          "hours": 1.0
         },
         {
          "code": "N3-C05-L02",
          "title": "Hunting Slow Queries and Missing Indexes",
          "hours": 1.0
         },
         {
          "code": "N3-C05-L03",
          "title": "Taming N+1 Queries and Connection Pool Exhaustion",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "N3-C06",
        "title": "Incidents, Postmortems, SLOs and Runbooks",
        "hours": 3.0,
        "lessons": [
         {
          "code": "N3-C06-L01",
          "title": "Running an Incident: Roles, Escalation and Communication",
          "hours": 1.0
         },
         {
          "code": "N3-C06-L02",
          "title": "Writing a Blameless Postmortem That Prevents Recurrence",
          "hours": 1.0
         },
         {
          "code": "N3-C06-L03",
          "title": "Defining SLOs and Authoring Service Runbooks",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "O",
  "title": "Customer Discovery and Requirements Engineering",
  "stage": "S4",
  "tag": "Core",
  "hours": 40,
  "description": "This school trains engineers to work the front end of a customer engagement, where vague problems become agreed, buildable scope. Course O1 covers structured customer discovery: setting goals, running interviews that avoid leading questions, observing work in context, and synthesising findings into insights and opportunity areas, then mapping stakeholders, facilitating workshops and managing expectations. Course O2 covers requirements engineering: elicitation techniques, user stories with testable acceptance criteria, moSCoW prioritisation, scope control and traceability in a lean SRS. It closes with feasibility assessment, prototyping, effort estimation, risk registers, KPIs and formal solution sign-off. Learners rehearse every technique on realistic enterprise scenarios drawn from logistics, healthcare, banking and manufacturing.",
  "counts": {
   "courses": 2,
   "modules": 4,
   "chapters": 8,
   "lessons": 40
  },
  "courses": [
   {
    "code": "O1",
    "title": "Customer Discovery and Stakeholder Engagement",
    "tag": "core",
    "stage": "S4",
    "hours": 20,
    "description": "This course trains engineers to run the front end of a customer engagement: framing discovery goals, conducting interviews that surface real needs rather than polite agreement, observing work in context, and synthesising findings into insights and opportunity areas. It then widens the lens to the client organisation, mapping stakeholders on power-interest grids, identifying champions and sceptics, and designing workshops that align mixed audiences. Learners practise expectation setting, difficult conversations, progress reporting and cross-cultural basics on realistic enterprise scenarios. The course is deliberately practical: every technique is rehearsed through mock interviews, live facilitation and written deliverables. What the learner will study.  Discovery goals, hypotheses and learning questions for enterprise AI engagements  Interview scripting with open questions and the leading questions that bias answers  Observation, shadowing, structured note-taking and verbatim capture  Affinity mapping, insight statements and insight-to-opportunity mapping  Stakeholder identification, power-interest grids, champions and sceptics  Workshop design and facilitation, expectation management and cross-cultural basics Why this subject matters for an FDE. Forward deployed engineers spend more hours talking to customers than almost any other engineering role, and their credibility rests on the quality of what they hear. Discovery interviews and stakeholder engagement determine whether the solution built matches the problem the customer actually has. This course turns interviewing and facilitation from soft skills into repeatable engineering practice.",
    "counts": {
     "modules": 2,
     "chapters": 4,
     "lessons": 20
    },
    "modules": [
     {
      "code": "O1-M01",
      "title": "Customer Discovery: Goals, Interviews and Insight Synthesis",
      "chapters": [
       {
        "code": "O1-C01",
        "title": "Setting Discovery Goals and Writing Interview Scripts",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O1-C01-L01",
          "title": "Defining Discovery Goals, Hypotheses and Learning Questions",
          "hours": 1.0
         },
         {
          "code": "O1-C01-L02",
          "title": "Selecting Interviewees with Screeners and Segmentation",
          "hours": 0.5
         },
         {
          "code": "O1-C01-L03",
          "title": "Writing Interview Scripts Built on Open Questions",
          "hours": 1.5
         },
         {
          "code": "O1-C01-L04",
          "title": "Spotting and Rewriting Leading Questions",
          "hours": 1.0
         },
         {
          "code": "O1-C01-L05",
          "title": "Rehearsing the Script: Mock Discovery Interviews",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "O1-C02",
        "title": "Observing Work in Context and Synthesising Insights",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O1-C02-L01",
          "title": "Observing Work in Context: Shadowing and Contextual Inquiry",
          "hours": 1.5
         },
         {
          "code": "O1-C02-L02",
          "title": "Taking Structured Notes and Capturing Verbatims",
          "hours": 1.0
         },
         {
          "code": "O1-C02-L03",
          "title": "Affinity Mapping: Clustering Notes into Themes",
          "hours": 1.0
         },
         {
          "code": "O1-C02-L04",
          "title": "Writing Insight Statements That Explain the Why",
          "hours": 1.0
         },
         {
          "code": "O1-C02-L05",
          "title": "Mapping Insights to Opportunity Areas",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "O1-M02",
      "title": "Stakeholder Mapping, Workshops and Expectation Management",
      "chapters": [
       {
        "code": "O1-C03",
        "title": "Mapping Stakeholders and Planning Engagement",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O1-C03-L01",
          "title": "Identifying Stakeholders Across the Client Organisation",
          "hours": 1.0
         },
         {
          "code": "O1-C03-L02",
          "title": "Plotting Stakeholders on a Power-Interest Grid",
          "hours": 1.0
         },
         {
          "code": "O1-C03-L03",
          "title": "Engaging Champions and Converting Sceptics",
          "hours": 1.5
         },
         {
          "code": "O1-C03-L04",
          "title": "Tailoring Messages to Each Stakeholder Persona",
          "hours": 1.0
         },
         {
          "code": "O1-C03-L05",
          "title": "Producing the Stakeholder Engagement Plan",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "O1-C04",
        "title": "Facilitating Workshops and Managing Expectations",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O1-C04-L01",
          "title": "Designing a Workshop: Objectives, Agenda and Outputs",
          "hours": 1.5
         },
         {
          "code": "O1-C04-L02",
          "title": "Facilitating Live: Group Dynamics and Keeping on Track",
          "hours": 1.0
         },
         {
          "code": "O1-C04-L03",
          "title": "Setting Expectations in the Kick-Off Conversation",
          "hours": 1.0
         },
         {
          "code": "O1-C04-L04",
          "title": "Navigating Difficult Conversations: Scope, Delays and Budget",
          "hours": 1.0
         },
         {
          "code": "O1-C04-L05",
          "title": "Communicating Progress and Working Across Cultures",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "O2",
    "title": "Requirements Engineering and Solution Scoping",
    "tag": "core",
    "stage": "S4",
    "hours": 20,
    "description": "This course turns validated customer insight into buildable, signed-off scope. Learners practise elicitation techniques for different situations, write functional and non-functional requirements, and express them as user stories with testable acceptance criteria. They prioritise with moSCoW, negotiate baselines with stakeholders, fight scope creep and maintain traceability in a lean software requirements specification. The course closes with feasibility assessment, prototyping, effort estimation, risk registers, KPI definition, solution scoping and formal sign-off. What the learner will study.  Elicitation techniques: interviews, observation, document analysis and workshops  Functional and non-functional requirements for enterprise AI systems  User stories, acceptance criteria and Given-When-Then  moSCoW prioritisation, value-effort analysis and backlog negotiation  Scope creep, change control and requirements traceability in a lean SRS  Technical, data and resource feasibility, prototyping, estimation, risk and sign-off Why this subject matters for an FDE. Forward deployed engineers stand between customers who describe problems and delivery teams who need precision; requirements engineering converts the former into the latter. Solution scoping makes commitments survivable by attaching estimates, risks and exit criteria to every promise. An FDE who can write a tight, traceable scope is the engineer whose projects land.",
    "counts": {
     "modules": 2,
     "chapters": 4,
     "lessons": 20
    },
    "modules": [
     {
      "code": "O2-M01",
      "title": "Requirements Elicitation, Documentation and Prioritisation",
      "chapters": [
       {
        "code": "O2-C01",
        "title": "Eliciting Requirements and Writing the Lean SRS",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O2-C01-L01",
          "title": "Choosing Elicitation Techniques for Each Situation",
          "hours": 1.0
         },
         {
          "code": "O2-C01-L02",
          "title": "Separating Functional from Non-Functional Requirements",
          "hours": 1.0
         },
         {
          "code": "O2-C01-L03",
          "title": "Writing User Stories That Pass the INVEST Check",
          "hours": 1.5
         },
         {
          "code": "O2-C01-L04",
          "title": "Writing Testable Acceptance Criteria with Given-When-Then",
          "hours": 1.0
         },
         {
          "code": "O2-C01-L05",
          "title": "Structuring the Lean SRS with Traceability",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "O2-C02",
        "title": "Prioritising with MoSCoW and Controlling Scope Creep",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O2-C02-L01",
          "title": "Prioritising the Backlog with MoSCoW",
          "hours": 1.0
         },
         {
          "code": "O2-C02-L02",
          "title": "Weighing Business Value Against Effort",
          "hours": 1.0
         },
         {
          "code": "O2-C02-L03",
          "title": "Negotiating Priorities in the Backlog Review",
          "hours": 1.5
         },
         {
          "code": "O2-C02-L04",
          "title": "Recognising and Stopping Scope Creep",
          "hours": 1.0
         },
         {
          "code": "O2-C02-L05",
          "title": "Tracing Requirements from Need to Test Case",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "O2-M02",
      "title": "Feasibility, Prototyping and Solution Scoping",
      "chapters": [
       {
        "code": "O2-C03",
        "title": "Assessing Feasibility and Estimating Effort",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O2-C03-L01",
          "title": "Evaluating Technical Feasibility Against Existing Systems",
          "hours": 1.0
         },
         {
          "code": "O2-C03-L02",
          "title": "Auditing Data Readiness for an AI Solution",
          "hours": 1.5
         },
         {
          "code": "O2-C03-L03",
          "title": "Checking Resource and Operational Feasibility",
          "hours": 1.0
         },
         {
          "code": "O2-C03-L04",
          "title": "Estimating Effort with Ranges and Assumptions",
          "hours": 1.0
         },
         {
          "code": "O2-C03-L05",
          "title": "Building the Risk Register with Mitigations",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "O2-C04",
        "title": "Prototyping, Scoping and Securing Sign-Off",
        "hours": 5.0,
        "lessons": [
         {
          "code": "O2-C04-L01",
          "title": "Choosing Between PoC, Pilot and Production",
          "hours": 1.0
         },
         {
          "code": "O2-C04-L02",
          "title": "Prototyping to Validate the Riskiest Requirements",
          "hours": 1.5
         },
         {
          "code": "O2-C04-L03",
          "title": "Defining Success Metrics and KPIs with the Client",
          "hours": 1.0
         },
         {
          "code": "O2-C04-L04",
          "title": "Writing the Solution Scope and Statement of Work",
          "hours": 1.0
         },
         {
          "code": "O2-C04-L05",
          "title": "Securing Sign-Off and Managing Change Requests",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "P",
  "title": "Solution Design, Architecture and Technical Communication",
  "stage": "S4",
  "tag": "Core",
  "hours": 45,
  "description": "School P turns working engineers into solution designers. Learners move from implementing individual components to shaping whole integrated systems: they study what architecture is, how quality attributes drive design, and how to reason about trade-offs instead of defaulting to familiar tools. They learn reference architectures for AI solutions that combine frontend, API, database, LLM, RAG and enterprise integrations, and they practise recording decisions in architecture decision records. The school also develops the communication half of the role: writing READMEs, runbooks and solution briefs, building C4 diagrams, and presenting to clients through demos, proposals and technical storytelling. By the end of the school, learners can take a set of requirements and produce a defensible design plus the documents and presentations that make it real for both engineers and customers.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 15,
   "lessons": 51
  },
  "courses": [
   {
    "code": "P1",
    "title": "Solution Architecture and System Design",
    "tag": "core",
    "stage": "S4",
    "hours": 25,
    "description": "This course teaches learners to design whole solutions rather than individual components. It covers what architecture is, how quality attributes and non-functional requirements drive design decisions, and how to reason about trade-offs explicitly using architecture decision records. Learners work through a reference architecture for integrated AI applications spanning frontend, API, database, LLM, RAG and enterprise integration layers, and they examine how security, cost and build-versus-buy decisions shape the design. The course closes with design documentation practice: C4 diagrams, design documents, whiteboarding and design reviews. What the learner will study.  Architecture views, data flow and the monolith-versus-services decision  Quality attributes, non-functional requirements and scenario-based specification  Architecture decision records and trade-off documentation  A layered reference architecture for AI applications: frontend, API, database, LLM, RAG and integrations  Security boundaries, cost modelling, build-versus-buy and technology selection  C4 diagrams, design documents, whiteboarding and design review practice Why this subject matters for an FDE. An FDE is judged on whether the proposed solution hangs together: the design must be defensible, costed and explainable to clients and their engineers alike. Clients buy and maintain what the FDE architects, so the architecture has to be right and the reasoning behind it has to survive the FDE leaving the building.",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 30
    },
    "modules": [
     {
      "code": "P1-M01",
      "title": "Architecture Fundamentals: Views, Attributes and Trade-Offs",
      "chapters": [
       {
        "code": "P1-C01",
        "title": "What Architecture Is: Views, Structure and Data Flow",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C01-L01",
          "title": "Defining Architecture: Decisions, Structure and Rationale",
          "hours": 1.0
         },
         {
          "code": "P1-C01-L02",
          "title": "Describing Systems Through Context, Logical and Deployment Views",
          "hours": 1.0
         },
         {
          "code": "P1-C01-L03",
          "title": "Monolith or Services: Choosing a First-Deployment Shape",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P1-C02",
        "title": "Quality Attributes and Non-Functional Requirements as Design Drivers",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C02-L01",
          "title": "The Quality Attribute Catalogue: From Vague Hopes to Testable Goals",
          "hours": 1.0
         },
         {
          "code": "P1-C02-L02",
          "title": "Writing Measurable Non-Functional Requirement Scenarios",
          "hours": 1.0
         },
         {
          "code": "P1-C02-L03",
          "title": "Resolving Conflicting Attributes with Trade-Off Analysis",
          "hours": 0.5
         },
         {
          "code": "P1-C02-L04",
          "title": "Workshop: Deriving NFRs from a Client Interview Transcript",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "P1-C03",
        "title": "Documenting Decisions with Architecture Decision Records",
        "hours": 2.0,
        "lessons": [
         {
          "code": "P1-C03-L01",
          "title": "Why Unrecorded Decisions Become Tomorrow's Bugs",
          "hours": 0.5
         },
         {
          "code": "P1-C03-L02",
          "title": "Anatomy of an ADR: Context, Options, Decision and Consequences",
          "hours": 0.5
         },
         {
          "code": "P1-C03-L03",
          "title": "ADR Clinic: Drafting, Reviewing and Merging Decision Records",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "P1-M02",
      "title": "Reference Architectures for Integrated AI Solutions",
      "chapters": [
       {
        "code": "P1-C04",
        "title": "The Core Reference Architecture: Frontend, API and Database Layers",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C04-L01",
          "title": "The Shape of an Integrated AI Application",
          "hours": 1.0
         },
         {
          "code": "P1-C04-L02",
          "title": "Designing the Frontend and API Layers for AI Workloads",
          "hours": 1.0
         },
         {
          "code": "P1-C04-L03",
          "title": "Designing the Data Layer: Operational Store, Cache and Vector Index",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P1-C05",
        "title": "Extending the Architecture with LLM Gateways, RAG Pipelines and Integrations",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C05-L01",
          "title": "Isolating Model Access Behind an LLM Gateway",
          "hours": 1.0
         },
         {
          "code": "P1-C05-L02",
          "title": "Designing the RAG Pipeline from Ingestion to Retrieval",
          "hours": 1.0
         },
         {
          "code": "P1-C05-L03",
          "title": "Connecting Enterprise Systems: Integration Patterns and Asynchronous Work",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P1-C06",
        "title": "Security, Cost and Build-versus-Buy in AI Solution Design",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C06-L01",
          "title": "Drawing Security Boundaries Around an AI Solution",
          "hours": 1.0
         },
         {
          "code": "P1-C06-L02",
          "title": "Modelling the Monthly Cost of an LLM-Backed Solution",
          "hours": 1.0
         },
         {
          "code": "P1-C06-L03",
          "title": "Deciding Build versus Buy with a Selection Scorecard",
          "hours": 0.5
         },
         {
          "code": "P1-C06-L04",
          "title": "Recording Technology Selections in the Decision Log",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "P1-M03",
      "title": "Design Documentation, C4 Diagrams and Design Reviews",
      "chapters": [
       {
        "code": "P1-C07",
        "title": "Communicating Architecture with the C4 Model",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P1-C07-L01",
          "title": "Why Most Architecture Diagrams Fail Their Readers",
          "hours": 0.5
         },
         {
          "code": "P1-C07-L02",
          "title": "System Context and Container Diagrams with Structurizr DSL",
          "hours": 1.0
         },
         {
          "code": "P1-C07-L03",
          "title": "Component and Dynamic Diagrams for Deeper Design Detail",
          "hours": 1.0
         },
         {
          "code": "P1-C07-L04",
          "title": "Diagram Hygiene, Notation and Version-Control Workflow",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "P1-C08",
        "title": "Writing the Solution Design Document",
        "hours": 2.5,
        "lessons": [
         {
          "code": "P1-C08-L01",
          "title": "The Design Document Skeleton: Context, Goals and Decisions",
          "hours": 1.0
         },
         {
          "code": "P1-C08-L02",
          "title": "Writing for Handover: The Reader Who Was Not in the Room",
          "hours": 1.0
         },
         {
          "code": "P1-C08-L03",
          "title": "Template, Review and Publication as Docs-as-Code",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "P1-C09",
        "title": "Design Reviews, Whiteboarding and Mixed Audiences",
        "hours": 2.5,
        "lessons": [
         {
          "code": "P1-C09-L01",
          "title": "The Design Review Contract: Roles, Etiquette and Findings",
          "hours": 0.5
         },
         {
          "code": "P1-C09-L02",
          "title": "Whiteboarding a Design Under Time Pressure",
          "hours": 1.0
         },
         {
          "code": "P1-C09-L03",
          "title": "Presenting Architecture to Engineers, Managers and Clients",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "P2",
    "title": "Technical Communication, Documentation and Client Presentation",
    "tag": "core",
    "stage": "S4",
    "hours": 20,
    "description": "This course develops the writing and presenting skills that make an FDE's work legible and persuasive. Learners write READMEs, runbooks, API documentation and solution briefs, and they keep documentation alive through templates, ownership and drift audits. They then turn outward to the client: they learn demo craft built on scripted narrative and hardened environments, honest presentation of numbers, and technical storytelling with plain-English translation. The course closes with proposal writing, objection handling and a rehearsed mock client presentation delivered to a role-playing panel. What the learner will study.  Documentation types and their audiences: README, runbook, API documentation, solution brief  Plain-English technical writing with structure and tested clarity  Diagrams, templates and docs-as-code maintenance workflows  Demo planning, scripting, hardening and delivery  Technical storytelling and the honest presentation of results  Proposals, objection handling and the mock client presentation Why this subject matters for an FDE.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 21
    },
    "modules": [
     {
      "code": "P2-M01",
      "title": "Engineering Documentation: READMEs, Runbooks and Solution Briefs",
      "chapters": [
       {
        "code": "P2-C01",
        "title": "The Documentation Landscape and the Craft of READMEs",
        "hours": 3.5,
        "lessons": [
         {
          "code": "P2-C01-L01",
          "title": "Four Documents, Four Audiences: Choosing the Right Artefact",
          "hours": 0.5
         },
         {
          "code": "P2-C01-L02",
          "title": "README Anatomy: From Badges to a Working Quick Start",
          "hours": 1.0
         },
         {
          "code": "P2-C01-L03",
          "title": "Testing Your Own README on a Stranger",
          "hours": 1.0
         },
         {
          "code": "P2-C01-L04",
          "title": "Workshop: Rescuing a Failing README End to End",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P2-C02",
        "title": "Runbooks and API Documentation for Operational Readiness",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P2-C02-L01",
          "title": "Runbook Anatomy: Diagnostics, Procedures and Escalation",
          "hours": 1.0
         },
         {
          "code": "P2-C02-L02",
          "title": "Documenting APIs with OpenAPI and Human Examples",
          "hours": 1.0
         },
         {
          "code": "P2-C02-L03",
          "title": "Runbook Drill: Executing a Classmate's Procedures Cold",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P2-C03",
        "title": "Solution Briefs, Embedded Diagrams and Documentation That Stays Alive",
        "hours": 3.5,
        "lessons": [
         {
          "code": "P2-C03-L01",
          "title": "Solution Brief Anatomy: Value, Approach, Cost and Risk",
          "hours": 1.0
         },
         {
          "code": "P2-C03-L02",
          "title": "Diagrams in Documentation: Mermaid for Readers Who Skim",
          "hours": 1.0
         },
         {
          "code": "P2-C03-L03",
          "title": "Templates, Ownership and Docs-as-Code Workflow",
          "hours": 0.5
         },
         {
          "code": "P2-C03-L04",
          "title": "Keeping Documentation Alive: Freshness, Audits and Retirement",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "P2-M02",
      "title": "Client Demos, Proposals and Technical Storytelling",
      "chapters": [
       {
        "code": "P2-C04",
        "title": "Technical Storytelling and the Honest Presentation of Results",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P2-C04-L01",
          "title": "Narrative Arcs for Technical Content: Situation, Struggle, Resolution",
          "hours": 1.0
         },
         {
          "code": "P2-C04-L02",
          "title": "Presenting Numbers Honestly: Baselines, Ranges and Cherry-Picking",
          "hours": 1.0
         },
         {
          "code": "P2-C04-L03",
          "title": "Plain English Under Pressure: Translating Jargon Live",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P2-C05",
        "title": "Demo Craft: Planning, Scripting and Surviving Live Demonstrations",
        "hours": 3.0,
        "lessons": [
         {
          "code": "P2-C05-L01",
          "title": "Planning the Demo Around the Audience's One Question",
          "hours": 1.0
         },
         {
          "code": "P2-C05-L02",
          "title": "Hardening the Demo: Seeded Data, Warm States and Fallbacks",
          "hours": 1.0
         },
         {
          "code": "P2-C05-L03",
          "title": "Delivery Rehearsal: Voice, Pace and Recovering from Failure",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "P2-C06",
        "title": "Proposals, Objection Handling and the Mock Client Presentation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "P2-C06-L01",
          "title": "Writing the Solution Proposal: Options, Recommendation and Ask",
          "hours": 1.0
         },
         {
          "code": "P2-C06-L02",
          "title": "Objection Handling: Cost, Security, Accuracy and In-House Builds",
          "hours": 1.0
         },
         {
          "code": "P2-C06-L03",
          "title": "Slides and Visual Aids That Support the Story",
          "hours": 1.0
         },
         {
          "code": "P2-C06-L04",
          "title": "The Mock Client Presentation: Full Run and Panel Feedback",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "Q",
  "title": "Industry-Specific Enterprise AI Applications",
  "stage": "S4",
  "tag": "Core + specialisation",
  "hours": 50,
  "description": "AI solutions inherit the shape of the industries they serve. This school surveys how enterprise AI actually lands in finance, insurance, healthcare, retail, manufacturing, logistics and the public sector, mapping each vertical's standard solution patterns, data realities and regulatory constraints. Learners study fraud analytics, KYC document AI, clinical decision support, personalisation, forecasting, predictive maintenance and citizen services, and capture each pattern in a reusable vertical playbook. The school closes with a specialisation studio in which learners choose one vertical, run a discovery and data audit, blueprint a solution, and build a working industry AI application they can showcase and publish as a portfolio piece.",
  "counts": {
   "courses": 2,
   "modules": 4,
   "chapters": 12,
   "lessons": 44
  },
  "courses": [
   {
    "code": "Q1",
    "title": "Industry AI Solution Patterns and Vertical Playbooks",
    "tag": "core",
    "stage": "S4",
    "hours": 20,
    "description": "This course surveys how enterprise AI solutions are actually shaped in the major verticals. Learners study the finance and insurance patterns of fraud analytics, KYC document AI and compliance-driven design; the healthcare constraints around clinical decision support, privacy and medical records; and the retail, manufacturing, logistics and public sector patterns of personalisation, forecasting, predictive maintenance, shipment visibility and transparent citizen services. Each vertical is analysed through its solution patterns, its data realities and its regulatory constraints, and every chapter closes by capturing what was learned in a reusable pattern library entry and finally a personal vertical playbook. What the learner will study.  Fraud analytics, risk scoring and model governance patterns in banking  KYC document AI, claims triage and compliance-driven design in insurance  Clinical decision support constraints, PHI privacy and medical records in healthcare  Personalisation, demand forecasting and retail data realities in e-commerce  Predictive maintenance, visual quality inspection and shipment visibility in manufacturing and logistics  Citizen service assistants, transparency duties and vertical playbook assembly in the public sector Why this subject matters for an FDE. FDEs are sent into specific industries, not into an abstract enterprise. Knowing the standard patterns, data realities and regulatory constraints of a vertical is what makes a first customer conversation credible and a first solution design realistic; it is the difference between a generic demo and a proposal that maps onto the sector's real workflows and systems.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 22
    },
    "modules": [
     {
      "code": "Q1-M01",
      "title": "AI Solution Patterns in Finance, Insurance and Healthcare",
      "chapters": [
       {
        "code": "Q1-C01",
        "title": "Fraud Analytics and Risk Scoring Patterns in Banking",
        "hours": 3.5,
        "lessons": [
         {
          "code": "Q1-C01-L01",
          "title": "Tracing the Fraud Analytics Value Chain in a Retail Bank",
          "hours": 1.0
         },
         {
          "code": "Q1-C01-L02",
          "title": "Prototyping a Transaction Risk Scoring Service",
          "hours": 1.0
         },
         {
          "code": "Q1-C01-L03",
          "title": "Model Governance and Explainability in Credit and Fraud Decisions",
          "hours": 1.0
         },
         {
          "code": "Q1-C01-L04",
          "title": "Writing the Banking Fraud Pattern Library Entry",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "Q1-C02",
        "title": "KYC Document AI and Compliance-Driven Design in Insurance",
        "hours": 3.0,
        "lessons": [
         {
          "code": "Q1-C02-L01",
          "title": "Tracing the KYC Onboarding Workflow in Insurance",
          "hours": 1.0
         },
         {
          "code": "Q1-C02-L02",
          "title": "Extracting Identity Fields from KYC Documents with Structured Outputs",
          "hours": 1.0
         },
         {
          "code": "Q1-C02-L03",
          "title": "Designing Review Loops, Audit Trails and Escalation Paths",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "Q1-C03",
        "title": "Clinical Decision Support, Privacy and Medical Records",
        "hours": 3.5,
        "lessons": [
         {
          "code": "Q1-C03-L01",
          "title": "Clinical Decision Support Constraints and the Clinician in the Loop",
          "hours": 1.0
         },
         {
          "code": "Q1-C03-L02",
          "title": "PHI Privacy, De-Identification and Consent-Aware Flows",
          "hours": 1.0
         },
         {
          "code": "Q1-C03-L03",
          "title": "Grounding Answers in Electronic Health Records with RAG",
          "hours": 1.0
         },
         {
          "code": "Q1-C03-L04",
          "title": "Healthcare Pattern Entry and the Regulated-Vertical Synthesis",
          "hours": 0.5
         }
        ]
       }
      ]
     },
     {
      "code": "Q1-M02",
      "title": "AI Solution Patterns in Retail, Manufacturing and Public Sector",
      "chapters": [
       {
        "code": "Q1-C04",
        "title": "Personalisation and Demand Forecasting in Retail",
        "hours": 3.0,
        "lessons": [
         {
          "code": "Q1-C04-L01",
          "title": "Building a Catalogue-Grounded Shopping Assistant",
          "hours": 1.0
         },
         {
          "code": "Q1-C04-L02",
          "title": "Forecasting Demand from Point-of-Sale Data",
          "hours": 1.0
         },
         {
          "code": "Q1-C04-L03",
          "title": "Data Realities and Systems in Retail: Batch versus Real Time",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "Q1-C05",
        "title": "Predictive Maintenance and Visual Quality in Manufacturing and Logistics",
        "hours": 3.5,
        "lessons": [
         {
          "code": "Q1-C05-L01",
          "title": "Sensor Streams and Failure Signatures in Predictive Maintenance",
          "hours": 1.0
         },
         {
          "code": "Q1-C05-L02",
          "title": "Visual Defect Inspection with Small Labelled Sets",
          "hours": 1.0
         },
         {
          "code": "Q1-C05-L03",
          "title": "Shipment Visibility and Route Intelligence in Logistics",
          "hours": 1.0
         },
         {
          "code": "Q1-C05-L04",
          "title": "Operator Trust, Feedback Loops and the Industrial Pattern Entries",
          "hours": 0.5
         }
        ]
       },
       {
        "code": "Q1-C06",
        "title": "Citizen Services, Transparency and the Vertical Playbook",
        "hours": 3.5,
        "lessons": [
         {
          "code": "Q1-C06-L01",
          "title": "Citizen Service Assistants and Case Triage in Government",
          "hours": 1.0
         },
         {
          "code": "Q1-C06-L02",
          "title": "Transparency, Procurement and Algorithmic Accountability",
          "hours": 1.0
         },
         {
          "code": "Q1-C06-L03",
          "title": "Auditing Data Realities Across the Seven Verticals",
          "hours": 1.0
         },
         {
          "code": "Q1-C06-L04",
          "title": "Assembling the Personal Vertical Playbook",
          "hours": 0.5
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "Q2",
    "title": "Specialisation Studio: Building an Industry AI Solution",
    "tag": "specialisation",
    "stage": "S4",
    "hours": 30,
    "description": "This studio course turns vertical literacy into a delivered solution. Learners choose one vertical from Q1, run a simulated discovery with mock stakeholders, audit the vertical's data and regulatory constraints, and pitch a solution blueprint at a review gate. They then execute a guided build that reuses the programme's RAG, agent and integration patterns inside their vertical's constraints, evaluate it against vertical-specific benchmarks, and present it at a demo day. The build and its documentation become the learner's specialisation portfolio piece. What the learner will study.  Vertical selection, discovery simulation and stakeholder interviews  Data audits and regulatory scans for a chosen vertical  Solution blueprints assembled from reference patterns with feasibility and risk analysis  Guided implementation reusing RAG, agent and integration patterns  Vertical-specific evaluation, benchmarking and hardening  Demo day delivery, reflection and portfolio publication Why this subject matters for an FDE. An FDE's first weeks on a customer engagement are exactly this sequence: learn the domain, audit the data, propose a credible blueprint, then build and demo it inside the customer's constraints. The studio is a full rehearsal of that motion, producing real artefacts as professional evidence.",
    "counts": {
     "modules": 2,
     "chapters": 6,
     "lessons": 22
    },
    "modules": [
     {
      "code": "Q2-M01",
      "title": "Vertical Discovery, Data Audit and Solution Blueprint",
      "chapters": [
       {
        "code": "Q2-C01",
        "title": "Choosing a Vertical and Running the Discovery Simulation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "Q2-C01-L01",
          "title": "Scoring and Committing to a Studio Vertical",
          "hours": 1.0
         },
         {
          "code": "Q2-C01-L02",
          "title": "Interviewing Mock Stakeholders in the Target Vertical",
          "hours": 1.5
         },
         {
          "code": "Q2-C01-L03",
          "title": "Turning Discovery Notes into Requirements and User Journeys",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "Q2-C02",
        "title": "Auditing the Vertical Data and Scanning Regulation",
        "hours": 4.0,
        "lessons": [
         {
          "code": "Q2-C02-L01",
          "title": "Profiling the Studio Dataset Field by Field",
          "hours": 1.5
         },
         {
          "code": "Q2-C02-L02",
          "title": "Classifying Sensitive Fields and Mapping Consent",
          "hours": 1.0
         },
         {
          "code": "Q2-C02-L03",
          "title": "Running the Regulatory Scan for the Chosen Vertical",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "Q2-C03",
        "title": "Blueprint, Feasibility and the Pitch Gate",
        "hours": 4.0,
        "lessons": [
         {
          "code": "Q2-C03-L01",
          "title": "Composing the Solution Blueprint from Reference Patterns",
          "hours": 1.5
         },
         {
          "code": "Q2-C03-L02",
          "title": "Stress-Testing Feasibility: Cost, Latency and Data",
          "hours": 1.0
         },
         {
          "code": "Q2-C03-L03",
          "title": "Pitching the Blueprint at the Review Gate",
          "hours": 1.5
         }
        ]
       }
      ]
     },
     {
      "code": "Q2-M02",
      "title": "Guided Build: Industry Solution Implementation and Showcase",
      "chapters": [
       {
        "code": "Q2-C04",
        "title": "Implementing the Vertical RAG Core and Agent Layer",
        "hours": 6.0,
        "lessons": [
         {
          "code": "Q2-C04-L01",
          "title": "Standing Up the Vertical Ingestion Pipeline",
          "hours": 1.5
         },
         {
          "code": "Q2-C04-L02",
          "title": "Building Grounded Generation with Domain Answer Behaviour",
          "hours": 2.0
         },
         {
          "code": "Q2-C04-L03",
          "title": "Wiring the Agent Layer for the Primary Vertical Workflow",
          "hours": 1.5
         },
         {
          "code": "Q2-C04-L04",
          "title": "Integrating with Mock Systems of Record",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "Q2-C05",
        "title": "Evaluating, Benchmarking and Hardening the Solution",
        "hours": 5.0,
        "lessons": [
         {
          "code": "Q2-C05-L01",
          "title": "Building a Vertical Evaluation Set from Real Questions",
          "hours": 1.5
         },
         {
          "code": "Q2-C05-L02",
          "title": "Benchmarking Against the Baseline Workflow",
          "hours": 1.5
         },
         {
          "code": "Q2-C05-L03",
          "title": "Hardening for Compliance: Redaction, Guardrails and Logging",
          "hours": 1.0
         },
         {
          "code": "Q2-C05-L04",
          "title": "Failure Drills and Demo Readiness",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "Q2-C06",
        "title": "Demo Day, Reflection and the Specialisation Portfolio",
        "hours": 7.0,
        "lessons": [
         {
          "code": "Q2-C06-L01",
          "title": "Packaging the Solution for the Customer Environment",
          "hours": 1.5
         },
         {
          "code": "Q2-C06-L02",
          "title": "Rehearsing the Demo with Vertical Stakeholders",
          "hours": 1.5
         },
         {
          "code": "Q2-C06-L03",
          "title": "Delivering on Demo Day and Handling Live Questions",
          "hours": 1.0
         },
         {
          "code": "Q2-C06-L04",
          "title": "Reflecting on the Build Against the Success Metric",
          "hours": 1.0
         },
         {
          "code": "Q2-C06-L05",
          "title": "Writing and Publishing the Specialisation Portfolio Piece",
          "hours": 2.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "code": "R",
  "title": "Capstone Projects, Portfolio and Career Preparation",
  "stage": "S4",
  "tag": "Core",
  "hours": 100,
  "description": "School R closes the programme by turning accumulated technical and customer-facing skills into two career-defining artefacts: a delivered end-to-end capstone solution for a mock client, and a hiring-ready portfolio. Learners run a realistic engagement from discovery and architecture through iterative builds, client demos, hardening, deployment and final handover. In parallel, they engineer a portfolio of project evidence, prepare job search materials and rehearse the interview rounds used to hire forward deployed engineers. The school emphasises ownership, delivery discipline and honest communication of results. Graduates leave with a demo-day presentation, a complete documentation package and a repeatable process for landing and succeeding in customer-facing AI engineering roles.",
  "counts": {
   "courses": 2,
   "modules": 5,
   "chapters": 14,
   "lessons": 50
  },
  "courses": [
   {
    "code": "R1",
    "title": "Capstone Project: End-to-End Customer Solution Delivery",
    "tag": "core",
    "stage": "S4",
    "hours": 70,
    "description": "The capstone course simulates a complete forward deployed engineering engagement. Working in teams against a mock-client brief, learners move from discovery and architecture through a go/no-go gate review, then execute three iterative build sprints covering data, API, AI features and integrations, with client demos and",
    "counts": {
     "modules": 3,
     "chapters": 9,
     "lessons": 32
    },
    "modules": [
     {
      "code": "R1-M01",
      "title": "Capstone Discovery, Scoping and Architecture",
      "chapters": [
       {
        "code": "R1-C01",
        "title": "The Mock-Client Brief and Structured Discovery Interviews",
        "hours": 6.0,
        "lessons": [
         {
          "code": "R1-C01-L01",
          "title": "Reading the Mock-Client Brief and Mapping the Stakeholders",
          "hours": 2.0
         },
         {
          "code": "R1-C01-L02",
          "title": "Running the Structured Discovery Interview with the Mock Client",
          "hours": 2.0
         },
         {
          "code": "R1-C01-L03",
          "title": "Auditing Client Data Sources, Systems and Constraints",
          "hours": 2.0
         }
        ]
       },
       {
        "code": "R1-C02",
        "title": "Requirements, Scope Boundaries and the Costed Proposal",
        "hours": 5.0,
        "lessons": [
         {
          "code": "R1-C02-L01",
          "title": "Writing Functional and Non-Functional Requirements with Acceptance Criteria",
          "hours": 2.0
         },
         {
          "code": "R1-C02-L02",
          "title": "Drawing the Line: In Scope, Out of Scope and Assumptions",
          "hours": 1.5
         },
         {
          "code": "R1-C02-L03",
          "title": "Estimating Effort and Assembling the Capstone Proposal",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "R1-C03",
        "title": "Architecture Design Document, Milestones and the Go/No-Go Gate",
        "hours": 5.0,
        "lessons": [
         {
          "code": "R1-C03-L01",
          "title": "Designing the Solution and Writing the Architecture Design Document",
          "hours": 2.0
         },
         {
          "code": "R1-C03-L02",
          "title": "Planning Milestones and Opening the Risk Register",
          "hours": 2.0
         },
         {
          "code": "R1-C03-L03",
          "title": "Pitching the Build Plan at the Go/No-Go Gate",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "R1-M02",
      "title": "Capstone Build: Application, AI Features and Integrations",
      "chapters": [
       {
        "code": "R1-C04",
        "title": "Build Sprint One: Repository, Data Layer and the Core API",
        "hours": 12.0,
        "lessons": [
         {
          "code": "R1-C04-L01",
          "title": "Setting Up the Capstone Repository, Environments and CI",
          "hours": 3.0
         },
         {
          "code": "R1-C04-L02",
          "title": "Building the Data Ingestion and Storage Layer",
          "hours": 3.0
         },
         {
          "code": "R1-C04-L03",
          "title": "Implementing the Core API Endpoints with Tests",
          "hours": 3.0
         },
         {
          "code": "R1-C04-L04",
          "title": "Sprint One Demo: Walking the Client Through the Skeleton",
          "hours": 3.0
         }
        ]
       },
       {
        "code": "R1-C05",
        "title": "Build Sprint Two: AI Features, RAG and Client Integrations",
        "hours": 14.0,
        "lessons": [
         {
          "code": "R1-C05-L01",
          "title": "Implementing the First AI Feature from Prompt to Response",
          "hours": 3.0
         },
         {
          "code": "R1-C05-L02",
          "title": "Wiring Retrieval-Augmented Generation to Client Knowledge",
          "hours": 3.0
         },
         {
          "code": "R1-C05-L03",
          "title": "Integrating External Systems with API Clients and Webhooks",
          "hours": 3.0
         },
         {
          "code": "R1-C05-L04",
          "title": "Testing Along the Way: Unit, Integration and Evaluation Suites",
          "hours": 2.5
         },
         {
          "code": "R1-C05-L05",
          "title": "Sprint Two Demo and Triaging the Client Change Requests",
          "hours": 2.5
         }
        ]
       },
       {
        "code": "R1-C06",
        "title": "Build Sprint Three: User Workflow, Guardrails and Acceptance",
        "hours": 10.0,
        "lessons": [
         {
          "code": "R1-C06-L01",
          "title": "Building the User-Facing Workflow Around the AI Features",
          "hours": 3.0
         },
         {
          "code": "R1-C06-L02",
          "title": "Adding Prompt Guardrails, Error States and Fallbacks",
          "hours": 3.0
         },
         {
          "code": "R1-C06-L03",
          "title": "Acceptance Testing the Build Against the Requirements Document",
          "hours": 2.0
         },
         {
          "code": "R1-C06-L04",
          "title": "Sprint Three Demo and Freezing Scope for Hardening",
          "hours": 2.0
         }
        ]
       }
      ]
     },
     {
      "code": "R1-M03",
      "title": "Capstone Hardening, Deployment and Client Delivery",
      "chapters": [
       {
        "code": "R1-C07",
        "title": "Hardening the Build: Coverage Gaps, Security Review and Load Sanity",
        "hours": 7.0,
        "lessons": [
         {
          "code": "R1-C07-L01",
          "title": "Closing the Test Coverage Gaps Before Delivery",
          "hours": 2.0
         },
         {
          "code": "R1-C07-L02",
          "title": "Running the Security Review and Fixing the Findings",
          "hours": 2.0
         },
         {
          "code": "R1-C07-L03",
          "title": "Executing the Load Sanity Check and Fixing Bottlenecks",
          "hours": 2.0
         },
         {
          "code": "R1-C07-L04",
          "title": "Triaging the Bug List into Must-Fix and Deferred",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "R1-C08",
        "title": "Deployment, Monitoring Setup and the Client Documentation Package",
        "hours": 6.0,
        "lessons": [
         {
          "code": "R1-C08-L01",
          "title": "Rehearsing the Deployment with Cutover and Rollback Steps",
          "hours": 2.0
         },
         {
          "code": "R1-C08-L02",
          "title": "Deploying the Solution and Activating Monitoring and Alerts",
          "hours": 2.0
         },
         {
          "code": "R1-C08-L03",
          "title": "Assembling the Runbook, API Docs and Handover Package",
          "hours": 2.0
         }
        ]
       },
       {
        "code": "R1-C09",
        "title": "Demo Day Delivery, Client Handover and Retrospective",
        "hours": 5.0,
        "lessons": [
         {
          "code": "R1-C09-L01",
          "title": "Crafting and Rehearsing the Demo Day Story",
          "hours": 2.0
         },
         {
          "code": "R1-C09-L02",
          "title": "Delivering the Live Demo and Handling the Panel Questions",
          "hours": 2.0
         },
         {
          "code": "R1-C09-L03",
          "title": "Running the Handover Meeting and the Project Retrospective",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "code": "R2",
    "title": "Portfolio, Career Preparation and FDE Interview Mastery",
    "tag": "core",
    "stage": "S4",
    "hours": 30,
    "description": "This course converts programme work into hiring outcomes. Learners engineer a portfolio with a clear narrative, project one-pagers, outcome evidence and a blog-style write-up, hosted on a cleaned-up GitHub profile and a simple personal site. They then map the FDE job landscape, tailor a resume and LinkedIn profile, run a tracked application pipeline, and rehearse the three interview rounds used to hire forward deployed engineers: technical, client case and behavioural, plus take-home strategy. The course closes with offer evaluation, negotiation practice and a continued learning roadmap. What the learner will study.  Portfolio strategy, curation and narrative for FDE roles  Project one-pagers, outcome evidence and metrics  GitHub profile engineering and repository READMEs  Blog-style technical writing and personal site basics",
    "counts": {
     "modules": 2,
     "chapters": 5,
     "lessons": 18
    },
    "modules": [
     {
      "code": "R2-M01",
      "title": "Portfolio Engineering and Project Evidence",
      "chapters": [
       {
        "code": "R2-C01",
        "title": "Portfolio Strategy, One-Pagers and Evidence of Outcomes",
        "hours": 7.0,
        "lessons": [
         {
          "code": "R2-C01-L01",
          "title": "Choosing the Portfolio Narrative for Forward Deployed Roles",
          "hours": 2.0
         },
         {
          "code": "R2-C01-L02",
          "title": "Writing the Project One-Pager: Problem, Solution and Outcome",
          "hours": 2.0
         },
         {
          "code": "R2-C01-L03",
          "title": "Collecting Evidence: Metrics, Benchmarks and Recordings",
          "hours": 2.0
         },
         {
          "code": "R2-C01-L04",
          "title": "Curating Three Signature Projects for the Portfolio",
          "hours": 1.0
         }
        ]
       },
       {
        "code": "R2-C02",
        "title": "GitHub Profile, Repository READMEs and the Personal Site",
        "hours": 7.0,
        "lessons": [
         {
          "code": "R2-C02-L01",
          "title": "Engineering the GitHub Profile: Pinned Repos and Profile README",
          "hours": 2.0
         },
         {
          "code": "R2-C02-L02",
          "title": "Writing READMEs a Reviewer Can Follow to a Running App",
          "hours": 2.0
         },
         {
          "code": "R2-C02-L03",
          "title": "Drafting the Blog-Style Capstone Write-Up",
          "hours": 2.0
         },
         {
          "code": "R2-C02-L04",
          "title": "Assembling the Personal Site Around the Case Study",
          "hours": 1.0
         }
        ]
       }
      ]
     },
     {
      "code": "R2-M02",
      "title": "Job Search, FDE Interviews and Offer Negotiation",
      "chapters": [
       {
        "code": "R2-C03",
        "title": "The FDE Job Landscape, Resume and Application Pipeline",
        "hours": 5.0,
        "lessons": [
         {
          "code": "R2-C03-L01",
          "title": "Reading FDE Job Descriptions: Titles, Levels and Team Shapes",
          "hours": 2.0
         },
         {
          "code": "R2-C03-L02",
          "title": "Tailoring the Resume and LinkedIn Profile to FDE Postings",
          "hours": 1.5
         },
         {
          "code": "R2-C03-L03",
          "title": "Running the Application Pipeline: Tracking, Tailoring and Follow-Up",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "R2-C04",
        "title": "Interview Rounds: Technical Screen, Client Case and Behavioural",
        "hours": 6.0,
        "lessons": [
         {
          "code": "R2-C04-L01",
          "title": "The FDE Technical Screen: Live Coding and System Reasoning",
          "hours": 1.5
         },
         {
          "code": "R2-C04-L02",
          "title": "The Client Case Round: Discovery and Solution Design Under Time",
          "hours": 1.5
         },
         {
          "code": "R2-C04-L03",
          "title": "The Behavioural Round: STAR Stories from Programme Projects",
          "hours": 1.5
         },
         {
          "code": "R2-C04-L04",
          "title": "The Mock Interview Circuit with Structured Feedback",
          "hours": 1.5
         }
        ]
       },
       {
        "code": "R2-C05",
        "title": "Take-Homes, Offer Negotiation and the Road Ahead",
        "hours": 5.0,
        "lessons": [
         {
          "code": "R2-C05-L01",
          "title": "Take-Home Strategy: Scoping, Building and Presenting the Exercise",
          "hours": 2.0
         },
         {
          "code": "R2-C05-L02",
          "title": "Evaluating the Offer and Negotiating the Terms",
          "hours": 2.0
         },
         {
          "code": "R2-C05-L03",
          "title": "Drafting the Continued Learning Roadmap After Graduation",
          "hours": 1.0
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 }
]
};

/* ---------------- lookup helpers ---------------- */
const MCS_school = code => MCS.schools.find(s => s.code === code) || null;
const MCS_course = code => {
  for (const s of MCS.schools) for (const c of s.courses) if (c.code === code) return c;
  return null;
};
const MCS_schoolOfCourse = code => {
  for (const s of MCS.schools) if (s.courses.some(c => c.code === code)) return s;
  return null;
};
const MCS_stage = code => MCS_STAGES.find(s => s.code === code) || null;
const MCS_chapterCount = m => m.chapters.length;
const MCS_lessonCount = m => m.chapters.reduce((n, ch) => n + ch.lessons.length, 0);
const MCS_hoursText = h => (h === Math.round(h) ? String(h) : String(h)) + " h";
/* first sentence of a description — used for card blurbs */
const MCS_firstSentence = d => { const m = String(d || "").match(/^[^.!?]*[.!?]/); return m ? m[0] : (d || ""); };
