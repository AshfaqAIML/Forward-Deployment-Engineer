# Source Register — B1-C01: The Machine Underneath

**Programme:** Forward Deployed Engineer — Entry-Level to Job-Ready Programme  
**Curriculum source:** scripts/curriculum/courses/B1.json (approved course syllabus)  
**Access date for web sources:** 21 December 2026

| ID | Source | Publisher / author | Edition / date | Concepts used | Limitations / notes |
|---|---|---|---|---|---|
| S1 | Introduction to Computer Science, section 5.1, “Computer Systems Organization” | OpenStax; OpenStax is the publisher | Online edition; section page accessed 21 Dec 2026 | Stored instructions, CPU, fetch/decode/execute, registers, ALU, memory and input/output relationships | Introductory overview. This chapter paraphrases concepts and adds no long direct quotations. OpenStax content is made available under CC BY-NC-SA 4.0; verify the current page's attribution and licence notice before redistributing substantial adapted text. |
| S2 | Introduction to Computer Science, section 5.5, “Memory Hierarchy” | OpenStax; OpenStax is the publisher | Online edition; section page accessed 21 Dec 2026 | Hierarchy trade-offs, cache, RAM, persistent storage, cache hits/misses, locality and storage technologies | Introductory treatment. Device performance varies; this chapter deliberately avoids universal numerical speed claims. |
| S3 | “Introduction” — Programming and Data Structures notes | Department of Computer Science and Engineering, Indian Institute of Technology Kharagpur | Online course notes; accessed 21 Dec 2026 | Stored-program model and the role of the instruction sequence/program counter | Course notes are used as a supporting academic explanation, not as a complete processor architecture reference. |
| C1 | scripts/curriculum/courses/B1.json, Course B1 / Module B1-M01 / Chapter B1-C01 | FDE Academy approved curriculum dataset | Master curriculum v1.0, issued 4 Dec 2026 (as recorded by the programme ledger) | Binding titles, durations, objectives, concepts, topics, examples, hands-on activities, applications and chapter outcomes | This is the authority for syllabus coverage and sequence, not an independent technical textbook. |

## Stable source URLs

- S1: https://openstax.org/books/introduction-computer-science/pages/5-1-computer-systems-organization
- S2: https://openstax.org/books/introduction-computer-science/pages/5-5-memory-hierarchy
- S3: https://cse.iitkgp.ac.in/pds/notes/intro.html
- C1: https://github.com/AshfaqAIML/Forward-Deployment-Engineer/blob/main/scripts/curriculum/courses/B1.json

## Source-to-content mapping

- Lesson L01 uses S1 for the system components and stored-program explanation, and C1 for the exact four-function coverage, demo and outcome.
- Lesson L02 uses S1 and S3 for the simplified instruction cycle, and C1 for CPU, register and program-counter coverage.
- Lesson L03 uses S2 for memory hierarchy, cache and persistence concepts, and C1 for the required workload examples, Task Manager activity and FDE use cases.
- C1 governs all curriculum titles, sequence, lesson durations, topics and chapter outcomes.

## Editorial method and limitations

The teaching prose is newly written for this chapter and paraphrases technical ideas rather than reproducing source passages. The SVG diagrams are original. The chapter uses a simplified conceptual model; it does not claim that every processor or computer has the same internal implementation. Performance descriptions are qualitative and must not be used as benchmark values or hardware procurement specifications. For a customer deployment, use the selected vendor's current requirements and measure the customer's representative workload.

## Licensing note

OpenStax's preface identifies the book's CC BY-NC-SA 4.0 licence and restrictions on commercial reuse and ingestion into generative-AI offerings. This chapter does not reproduce OpenStax text, artwork, figures, tables or assessments. Obtain licensing review before commercial distribution; do not feed OpenStax content into future AI generation without prior written permission.
