# FDE Academy — Mandatory Content Generation and Editorial Publishing Standard

**Adopted:** 21 December 2026  
**Applies to:** Every future chapter, lesson, revision and content-generation round in this repository.

This is the persistent repository operating standard. Use it together with the approved Master Curriculum Architecture, structured course JSON, the live programme progress ledger, platform source and existing document pipeline.

## Governing rules

1. **Read the live repository first.** Before every generation round, read \`FDE_Programme_Progress.md\`, \`scripts/curriculum/curriculum.json\`, the exact relevant \`scripts/curriculum/courses/*.json\`, current IDs and mappings, platform lesson schemas, backend seed structure and applicable build/test scripts. Do not rely on old chat summaries as the source of truth.
2. **Follow the syllabus exactly.** Generate one complete chapter per execution, including every lesson in that chapter. Do not skip, reorder, duplicate, merge or rename approved units. Preserve official titles, IDs, durations, concepts, topics, terminology, examples, activities, objectives and outcomes.
3. **One chapter, then stop.** Complete and verify the current chapter, update the ledger accurately, identify the next curriculum entry, then stop for the user's next instruction.
4. **Do not overstate completion.** A draft, generated document or successful commit alone does not make a chapter complete. Only verified work may change completion counts.
5. **Use the connected GitHub integration.** Never request, copy, expose or commit personal access tokens, passwords or secrets. Verify the remote branch and files after publication.

## Teaching and lesson quality

Write for learners who may be new to professional software development. Build from first principles to practical capability. Define unfamiliar terms at first use. Explain what a concept is, why it exists, how it works, where it is used, what can go wrong and how a learner can demonstrate understanding.

Use realistic examples, worked demonstrations, practical activities, common mistakes, troubleshooting, summaries and measurable outcomes. Technical examples must be reproducible or clearly labelled illustrative. Distinguish facts, assumptions, recommendations and uncertainty. Do not fabricate data, benchmarks, customer incidents, tool behaviour or results.

Every lesson must preserve its approved syllabus scope. Every assessment question must be answerable from the taught material. Assess understanding and applied reasoning, not recall alone.

## Required editorial package for every chapter

Create a version-controlled chapter package following repository naming and directory conventions. Required deliverables:

- **Learner manuscript — Markdown:** canonical learner-facing content for every lesson, chapter review, glossary, figures and references. Do not include instructor-only answers.
- **Learner manuscript — DOCX:** professional A4 edition with cover, consistent heading hierarchy, accessible typography, headers/footers, page numbers, readable tables/code, embedded figures and appropriate pagination.
- **Learner manuscript — PDF:** generated from the approved DOCX; render and inspect the final PDF and verify content preservation.
- **Instructor answer key — Markdown:** exercise solutions, assessment answers and reasoning, expected outputs, acceptable variants, marking rubrics and teaching notes. Keep it separate from learner access.
- **Instructor answer key — DOCX/PDF:** generate matching formatted editions when publishing the chapter in all document formats.
- **Source register — Markdown:** source title, author/issuing organisation, publisher, version/edition/date, access date, URL, concepts supported and limitations. Cite only sources that genuinely support the content. Never invent bibliographic details.
- **Chapter README — Markdown:** identifiers, sequence, durations, outcomes, file inventory, build instructions, figure inventory, verification state, limitations and next chapter.
- **Visual assets:** relevant original SVG diagrams and/or legitimately reusable images. Include captions and meaningful alternative text. Record licence/attribution for third-party assets.
- **Verification report:** files generated, coverage, document build/render checks, SVG validation, platform/build/test results, unresolved issues, commit and remote read-back.

Markdown is the canonical editorial source. DOCX, PDF and platform rendering may differ in layout, but must agree on core teaching content, identifiers, titles, sequence, durations and outcomes.

## Visual asset requirements

Create diagrams when they materially improve understanding: architecture, component relationships, processes, timelines, memory/data paths, comparisons and technical abstractions. Prefer original, self-contained SVG. Every SVG must be valid XML, include an accessible title and description, an appropriate \`viewBox\`, readable labels, sufficient contrast and no clipping or overlap. Check browser/document rendering and grayscale legibility where practical.

Do not use decoration as a substitute for instruction. Do not embed third-party imagery without a legitimate reuse basis, attribution and licence notes.

## Platform and backend integration

The interactive platform and backend are required chapter outputs, not optional add-ons. Inspect current data registries, lesson renderer schema, identifiers, course/module/chapter mappings, quiz schema, seed structure, prerequisites, progress tracking and build scripts before editing.

For every lesson:
- create a unique lesson ID under the established convention and a corresponding validated quiz ID;
- include the complete approved teaching content, exercises and knowledge checks;
- place the lesson in the correct school, course, module and chapter;
- make navigation, diagrams, assessment, progress tracking and learner rendering work;
- keep instructor-only answers out of learner-facing data;
- regenerate compiled outputs using the authoritative build path;
- update only tests and fixtures genuinely affected by the new content.

Run syntax checks, syllabus coverage checks, seed consistency checks, backend tests, SPA build/sync checks and browser/render smoke tests as applicable. Do not assume a legacy build validates the currently deployed build. Do not hand-edit generated SPA output when a source build owns it.

## Document and visual quality assurance

Reuse \`download/fde-book-pipeline/\` and its A4 design system, figures, content-block machinery and QC checks wherever appropriate. Extend the existing pipeline instead of creating a competing document system. If the book pipeline only assembles fully approved multi-chapter books, use a chapter review build or extend it in a controlled, documented way; never silently bypass its release gate.

For DOCX, render every page to PNG. Inspect layout, headings, tables, diagrams, fonts, line breaks, headers/footers and page numbers. Correct defects and render again. Render the final PDF independently and inspect its pages. Check text extraction, page count, fonts, links, figures, clipping, blank pages and content preservation.

Validate SVGs as XML and render them for visual inspection. Check all image paths and links. Keep learner and instructor materials separated by access policy.

## Evidence and release

Record actual results for:
- curriculum fidelity and lesson coverage;
- educational quality and outcome alignment;
- learner manuscript completeness;
- answer key and source register completeness;
- SVG XML, accessibility and rendering;
- DOCX open, structure and page rendering;
- PDF conversion, rendering and text preservation;
- frontend/SPA integration and browser smoke tests;
- backend seed consistency and test results;
- absence of secrets and unrelated file changes;
- GitHub commit and remote read-back.

Use statuses precisely: **Complete and verified**, **Generated but not verified**, **Partially complete**, **Blocked**, or **Pending review**. If a test cannot run, say why and leave the gate pending. Never fabricate test results, expert approval, commits, pushes or remote verification.

After verified publication, update \`FDE_Programme_Progress.md\` with exact lesson IDs, hours where relevant, outputs, test evidence, commit ID, remaining totals and next entry. Keep applicable tracking files consistent with the 2026 curriculum mappings. Do not alter completed lesson counts until all required integration and publication gates pass.

## Current continuation rule

Always re-read the live progress ledger. The previous recorded frontier was **B1-C01-L01 — What a Computer Actually Is: Input, Processing, Output**, Course B1 / Module B1-M01 / Chapter B1-C01. The previous mapping was School key \`T\`, course ID \`fde_b1\` and lesson prefix \`fdc\`; verify these values and check for collisions before use. Do not assume this remains the next entry without checking.

## Required completion report

For every chapter, report:
1. Chapter identifiers, title and duration.
2. Every lesson ID, title and duration.
3. Each editorial deliverable and its verification status.
4. Visual assets and their instructional purpose.
5. Platform integration details.
6. Tests run, results and skipped checks with reasons.
7. GitHub branch, commit and read-back results.
8. Verified programme progress and next syllabus entry.

Then stop and wait for the user's next instruction.
