#!/usr/bin/env bash
# Stage the A1-C08 round's content + platform files into the fresh clone
# (/tmp/fde_repo_check), ready for the round's content commit (records land in
# the second commit). Follows stage_round76_commit_a.sh.
set -e
W=/home/z/my-project
R=/tmp/fde_repo_check

# 1. lesson texts (the repo's own source of record for the deployment)
for f in fda23_lesson.js fda24_lesson.js fda25_lesson.js; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 2. round tooling (the repo carries every round's generation/verification scripts)
for f in integrate_c08.py coverage_check_c08.py update_seed_lessons_c08.mjs \
         patch_backend_tests_c08.py lesson_render_check_c08.py \
         prompt4_unit_a1c08.py verify_c08_pdfs.sh; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 3. build system: 25 lessons, 30 chunks
cp "$W/scripts/spa/manifest.json" "$R/scripts/spa/manifest.json"
cp "$W/scripts/spa/build.mjs" "$R/scripts/spa/build.mjs"

# 4. web sources: data1.js carries fda-1…25; build.py's chunk map renumbered
cp "$W/scripts/web/data1.js" "$R/scripts/web/data1.js"
cp "$W/scripts/web/build.py" "$R/scripts/web/build.py"

# 5. the rebuilt deployment (shell + 30 chunks; replaces the 28-chunk tree)
rm -rf "$R/download/fde-academy-backend/public/app"
mkdir -p "$R/download/fde-academy-backend/public/app"
cp "$W/download/fde-academy-backend/public/app/"*.js "$R/download/fde-academy-backend/public/app/"
cp "$W/download/fde-academy-backend/public/index.html" "$R/download/fde-academy-backend/public/index.html"

# 6. the single-file edition (rebuilt with all 25 lessons)
cp "$W/download/FDE_Academy_Frontend.html" "$R/download/FDE_Academy_Frontend.html"

# 7. backend: seed at 59 lessons + the patched test files
cp "$W/download/fde-academy-backend/seed/content.json" "$R/download/fde-academy-backend/seed/content.json"
for t in adaptive curriculum progress static; do
  cp "$W/download/fde-academy-backend/test/$t.test.js" "$R/download/fde-academy-backend/test/$t.test.js"
done

# 8. document editions (C08: three docx + three pdf)
for f in "$W"/download/FDE_Programme_A1_C08_L0*.docx "$W"/download/FDE_Programme_A1_C08_L0*.pdf; do
  cp "$f" "$R/download/"
done

cd "$R"
git add -A
echo "--- staged:"
git status --short | head -70
