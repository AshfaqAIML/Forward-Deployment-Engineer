#!/usr/bin/env bash
# Stage the A2-C01 round's content + platform files into the fresh clone
# (/home/z/my-project/repo), ready for the round's content commit (records
# land in the second commit). Follows stage_round77_commit_a.sh.
set -e
W=/home/z/my-project
R=$W/repo

# 1. lesson texts (the repo's own source of record for the deployment)
for f in fdb1_lesson.js fdb2_lesson.js fdb3_lesson.js fdb4_lesson.js; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 2. round tooling (the repo carries every round's generation/verification scripts)
for f in a2_meridian_case_facts.py integrate_a2c01.py coverage_check_a2c01.py \
         update_seed_lessons_a2c01.mjs patch_backend_tests_a2c01.py \
         lesson_render_check_a2c01.py prompt4_unit_a2c01.py \
         verify_a2c01_pdfs.sh; do
  cp "$W/scripts/fde_programme/$f" "$R/scripts/fde_programme/$f"
done

# 3. build system: 29 fd lessons (25 fda + 4 fdb), 32 chunks
cp "$W/scripts/spa/manifest.json" "$R/scripts/spa/manifest.json"
cp "$W/scripts/spa/build.mjs" "$R/scripts/spa/build.mjs"
cp "$W/scripts/spa/patches/data1-catalogue.patch" "$R/scripts/spa/patches/data1-catalogue.patch"
cp "$W/scripts/spa/patches/data6.patch" "$R/scripts/spa/patches/data6.patch"
cp "$W/scripts/spa/parts/schools-views.js" "$R/scripts/spa/parts/schools-views.js"
cp "$W/scripts/spa/tools/regen-patches.mjs" "$R/scripts/spa/tools/regen-patches.mjs"

# 4. web sources: data1.js carries fda-1…25 + fdb-1…4; data6.js the live A2 syllabus;
#    build.py's header now documents the split-output supersession
cp "$W/scripts/web/data1.js" "$R/scripts/web/data1.js"
cp "$W/scripts/web/data6.js" "$R/scripts/web/data6.js"
cp "$W/scripts/web/build.py" "$R/scripts/web/build.py"

# 5. the rebuilt deployment (shell + 32 chunks; replaces the 30-chunk tree)
rm -rf "$R/download/fde-academy-backend/public/app"
mkdir -p "$R/download/fde-academy-backend/public/app"
cp "$W/download/fde-academy-backend/public/app/"*.js "$R/download/fde-academy-backend/public/app/"
cp "$W/download/fde-academy-backend/public/index.html" "$R/download/fde-academy-backend/public/index.html"

# 6. the single-file edition (rebuilt with all 29 fd lessons)
cp "$W/download/FDE_Academy_Frontend.html" "$R/download/FDE_Academy_Frontend.html"

# 7. backend: seed at 63 lessons + the patched test files + the 2 count fixes
cp "$W/download/fde-academy-backend/seed/content.json" "$R/download/fde-academy-backend/seed/content.json"
for t in adaptive curriculum progress static rbac contentPublish; do
  cp "$W/download/fde-academy-backend/test/$t.test.js" "$R/download/fde-academy-backend/test/$t.test.js"
done

# 8. document editions (A2-C01: four docx + four pdf)
for f in "$W"/download/FDE_Programme_A2_C01_L0*.docx "$W"/download/FDE_Programme_A2_C01_L0*.pdf; do
  cp "$f" "$R/download/"
done

cd "$R"
git add -A
echo "--- staged:"
git status --short | head -80
