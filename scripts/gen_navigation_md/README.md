# Navigation generators

Renders the repository's reading surface: lesson `.md` files for the
`curriculum/` tree (School A / School B produced lessons) and chapter `.md`
files for the `foundation-track/` published chapters, plus the README wiring
that links school -> course -> module -> chapter -> lesson.

- `extract_spa_lessons.js` — runs the SPA lesson data parts in a sandbox and
  dumps the fda/fdb/fdc lesson payloads as JSON (the authoritative text;
  `seed/content.json` carries `[object Object]` artefacts where glossary
  template literals were inlined, so the SPA sources are used instead).
- `gen_lesson_md.py` — renders one `.md` per lesson into its chapter folder
  (`FDE_<course>_C<cc>_L<ll>_<Title>.md`, 80-char safe names).
- `gen_chapter_md.py` — merges each chapter's `curriculum_data` parts a-e and
  renders the 16-section house format to `.md` in the module folder.
- `wire_readmes.py` — links lesson rows / chapter rows to the `.md` files,
  fills platform ids, maintains the editions lists.
- `verify_navigation.py` — full-tree link/image checker; run it after any
  regeneration.

Run from a clone: adjust `CLONE` at the top of each script, then
`python3 gen_lesson_md.py && python3 gen_chapter_md.py && python3 wire_readmes.py
&& python3 verify_navigation.py`.
