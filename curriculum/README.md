# Curriculum — the 2026 Master Programme Tree

This folder is the **content home of the 2026 master curriculum** (Master
Curriculum Architecture & Source-of-Truth Syllabus, v1.0, 04 December 2026):
**18 Schools · 42 Courses · 109 Modules · 288 Chapters · 988 Lessons · 1,130
guided hours**. Structure mirrors the architecture exactly — one folder per
school, course, module and chapter, named by stable code plus verbatim title.

The structured dataset behind this tree lives in
[`scripts/curriculum/`](../scripts/curriculum/) (verified byte-for-byte against
the master PDF). The 2025–26 foundation track lives separately in
[`../foundation-track/`](../foundation-track/).

## Placement rules

| Item | Home |
|---|---|
| Lesson text sources (`.md`), document editions (`.docx` / `.pdf`), answer keys | the chapter folder of the lesson's chapter |
| Chapter-level assets (figures, manifests) | the chapter folder |
| Module-level materials | the module folder |
| Course books / compiled volumes | the course folder |
| Programme-level records | repository root (`FDE_Programme_Progress.md`, `TRACKING.md`) |

Folder codes follow the master identification scheme:
`C` school → `C1` course → `C1-M04` module → `C1-C07` chapter →
`C1-C07-L02` lesson. Chapter numbers run continuously across a course's
modules; lesson numbers run continuously within a chapter.

## The 18 schools

| School | Title | Stage | Courses | Modules | Chapters | Lessons | Hours |
|---|---|---|---|---|---|---|---|
| **A** | [Forward Deployed Engineering Orientation and Programme Foundations](School_A_Forward_Deployed_Engineering_Orientation_and_Programme_Foundations/README.md) | S1 | 2 | 5 | 14 | 45 | 45 h |
| **B** | [Computer Systems, Networks and Computational Thinking](School_B_Computer_Systems_Networks_and_Computational_Thinking/README.md) | S1 | 3 | 7 | 19 | 57 | 75 h |
| **C** | [Python Programming and Software Engineering](School_C_Python_Programming_and_Software_Engineering/README.md) | S1 | 3 | 10 | 24 | 74 | 105 h |
| **D** | [Linux Systems, Git and the Developer Toolchain](School_D_Linux_Systems_Git_and_the_Developer_Toolchain/README.md) | S1 | 2 | 5 | 15 | 51 | 45 h |
| **E** | [Databases, SQL and Data Engineering](School_E_Databases_SQL_and_Data_Engineering/README.md) | S2 | 3 | 9 | 20 | 66 | 80 h |
| **F** | [Web Development: Frontend, Backend and Full-Stack Engineering](School_F_Web_Development_Frontend_Backend_and_Full_Stack_Engineering/README.md) | S2 | 3 | 11 | 22 | 71 | 95 h |
| **G** | [API Engineering and Enterprise System Integration](School_G_API_Engineering_and_Enterprise_System_Integration/README.md) | S2 | 2 | 5 | 13 | 45 | 45 h |
| **H** | [Mathematics, Statistics and Machine Learning Foundations](School_H_Mathematics_Statistics_and_Machine_Learning_Foundations/README.md) | S3 | 2 | 7 | 19 | 64 | 60 h |
| **I** | [Deep Learning and Computer Vision](School_I_Deep_Learning_and_Computer_Vision/README.md) | S3 | 2 | 5 | 15 | 58 | 55 h |
| **J** | [Generative AI and Large Language Model Engineering](School_J_Generative_AI_and_Large_Language_Model_Engineering/README.md) | S3 | 2 | 5 | 14 | 46 | 50 h |
| **K** | [Embeddings, Vector Databases and Retrieval-Augmented Generation](School_K_Embeddings_Vector_Databases_and_Retrieval_Augmented_Generation/README.md) | S3 | 2 | 4 | 12 | 47 | 55 h |
| **L** | [AI Agents, Tool Use and Workflow Automation](School_L_AI_Agents_Tool_Use_and_Workflow_Automation/README.md) | S3 | 2 | 4 | 12 | 39 | 50 h |
| **M** | [Cloud Computing, Docker and Deployment Engineering](School_M_Cloud_Computing_Docker_and_Deployment_Engineering/README.md) | S3 | 3 | 7 | 19 | 73 | 70 h |
| **N** | [Testing, Security and Production Operations](School_N_Testing_Security_and_Production_Operations/README.md) | S3 | 3 | 7 | 21 | 67 | 65 h |
| **O** | [Customer Discovery and Requirements Engineering](School_O_Customer_Discovery_and_Requirements_Engineering/README.md) | S4 | 2 | 4 | 8 | 40 | 40 h |
| **P** | [Solution Design, Architecture and Technical Communication](School_P_Solution_Design_Architecture_and_Technical_Communication/README.md) | S4 | 2 | 5 | 15 | 51 | 45 h |
| **Q** | [Industry-Specific Enterprise AI Applications](School_Q_Industry_Specific_Enterprise_AI_Applications/README.md) | S4 | 2 | 4 | 12 | 44 | 50 h |
| **R** | [Capstone Projects, Portfolio and Career Preparation](School_R_Capstone_Projects_Portfolio_and_Career_Preparation/README.md) | S4 | 2 | 5 | 14 | 50 | 100 h |

## Status

Content is generated one chapter at a time, in master-curriculum order
(the binding workflow lives in
[`FDE_CONTENT_GENERATION_STANDARD.md`](../FDE_CONTENT_GENERATION_STANDARD.md)
and [`FDE_Programme_Progress.md`](../FDE_Programme_Progress.md)).
**School A is complete** — Courses A1 (25 lessons) and A2 (20 lessons), all
14 chapters, all five modules. Every other chapter is pending; its folder
holds the index card until the chapter is generated and its editions land.

- Complete: A1-C01 … A1-C08, A2-C01 … A2-C06 (45 of 988 lessons · 45 of 1,130 h)
- Next entry: B1-C01-L01 — What a Computer Actually Is: Input, Processing, Output
