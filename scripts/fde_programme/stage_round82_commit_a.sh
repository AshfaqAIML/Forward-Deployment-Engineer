#!/usr/bin/env bash
# Stage the A2-C04 round's content + platform files into the fresh clone
# (/home/z/my-project/repo), ready for the round's content commit (records
# land in the second commit). Follows stage_round80_commit_a.sh.
set -e
W=/home/z/my-project
R=$W/repo

# 1. lesson texts (the repo's own source of record for the deployment)
for f in fdb12_lesson.js fdb13_lesson.js fdb14_lesson.js; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 2. round tooling (the repo carries every round's generation/verification scripts)
for f in a2_meridian_case_facts.py integrate_a2c04.py coverage_check_a2c04.py \
         update_seed_lessons_a2c04.mjs patch_backend_tests_a2c04.py \
         lesson_render_check_a2c04.py prompt4_unit_a2c04.py \
         verify_a2c04_pdfs.sh update_ledger_a2c04.py; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 3. build system: 39 fd lessons (25 fda + 14 fdb), 37 chunks
cp "$W/scripts/spa/manifest.json" "$R/scripts/spa/manifest.json"
cp "$W/scripts/spa/build.mjs" "$R/scripts/spa/build.mjs"
cp "$W/scripts/spa/parts/schools-views.js" "$R/scripts/spa/parts/schools-views.js"

# 4. web sources: data1.js carries fda-1…25 + fdb-1…14
cp "$W/scripts/web/data1.js" "$R/scripts/web/data1.js"

# 5. the rebuilt deployment (shell + 37 chunks; replaces the 36-chunk tree)
rm -rf "$R/download/fde-academy-backend/public/app"
mkdir -p "$R/download/fde-academy-backend/public/app"
cp "$W/download/fde-academy-backend/public/app/"*.js "$R/download/fde-academy-backend/public/app/"
cp "$W/download/fde-academy-backend/public/index.html" "$R/download/fde-academy-backend/public/index.html"

# 6. the single-file edition (rebuilt with all 39 fd lessons)
cp "$W/download/FDE_Academy_Frontend.html" "$R/download/FDE_Academy_Frontend.html"

# 7. backend: seed at 73 lessons + the patched test files
cp "$W/download/fde-academy-backend/seed/content.json" "$R/download/fde-academy-backend/seed/content.json"
for t in adaptive curriculum progress static; do
  cp "$W/download/fde-academy-backend/test/$t.test.js" "$R/download/fde-academy-backend/test/$t.test.js"
done

# 8. document editions (A2-C04: three docx + three pdf)
for f in "$W"/download/FDE_Programme_A2_C04_L0*.docx "$W"/download/FDE_Programme_A2_C04_L0*.pdf; do
  cp "$f" "$R/download/"
done

cd "$R"
git add -A
echo "--- staged:"
git status --short | head -80
