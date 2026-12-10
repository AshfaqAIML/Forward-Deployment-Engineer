#!/usr/bin/env bash
# Stage the A1-C06 round's content + platform files into the fresh clone
# (/tmp/fde_repo_check), ready for commit A (records land in commit B).
set -e
W=/home/z/my-project
R=/tmp/fde_repo_check

# 1. lesson texts (the repo's own source of record for the deployment)
for f in fda16_lesson.js fda17_lesson.js fda18_lesson.js; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 2. round tooling (the repo carries every round's generation/verification scripts)
for f in integrate_c06.py coverage_check_c06.py update_seed_lessons_c06.mjs \
         patch_backend_tests_c06.py verify_c06_sources.py lesson_render_check_c06.py \
         prompt4_unit_a1c05.py prompt4_unit_a1c06.py run_backend_tests.sh verify_c05_c06_pdfs.sh; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 3. build system: 18 lessons, 26 chunks
cp "$W/scripts/spa/manifest.json" "$R/scripts/spa/manifest.json"
cp "$W/scripts/spa/build.mjs" "$R/scripts/spa/build.mjs"

# 4. the rebuilt deployment (shell + 26 chunks; replaces the 25-chunk tree)
rm -rf "$R/download/fde-academy-backend/public/app"
mkdir -p "$R/download/fde-academy-backend/public/app"
cp "$W/download/fde-academy-backend/public/app/"*.js "$R/download/fde-academy-backend/public/app/"
cp "$W/download/fde-academy-backend/public/index.html" "$R/download/fde-academy-backend/public/index.html"

# 5. backend: seed at 52 lessons + the patched test files
cp "$W/download/fde-academy-backend/seed/content.json" "$R/download/fde-academy-backend/seed/content.json"
for t in adaptive curriculum progress static; do
  cp "$W/download/fde-academy-backend/test/$t.test.js" "$R/download/fde-academy-backend/test/$t.test.js"
done

# 6. document editions (C05 pending + C06 new — in-repo for the first time)
for f in "$W"/download/FDE_Programme_A1_C0[56]_L0*.docx "$W"/download/FDE_Programme_A1_C0[56]_L0*.pdf; do
  cp "$f" "$R/download/"
done

cd "$R"
git add -A
echo "--- staged:"
git status --short | head -60
