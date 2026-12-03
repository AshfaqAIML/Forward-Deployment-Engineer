#!/bin/bash
# Round 37 — rename the "Going Online" module from Module 4 to Module 5,
# per the client's actual module list (Module 4 = Working with Files and
# Folders). Renames data files, figure scripts, assets, deliverables,
# and updates every in-content reference precisely (Module 2 Chapter 4's
# 3-2-1 rule and the Module 1 memory-model refs must NOT change).
set -euo pipefail
cd /home/z/my-project

CD=scripts/curriculum_data
AS=scripts/assets

# 1) data files m4 -> m5
for ch in 1 2 3 4 5; do
  for part in a b c d e; do
    git mv "$CD/lit1_m4_ch${ch}_content_${part}.js" "$CD/lit1_m5_ch${ch}_content_${part}.js"
  done
done

# 2) figure scripts m4 -> m5 (and their internal output names)
for ch in 1 2 3 4 5; do
  git mv "scripts/lit1_m4_ch${ch}_figures.py" "scripts/lit1_m5_ch${ch}_figures.py"
  sed -i 's/lit1_m4_ch/lit1_m5_ch/g' "scripts/lit1_m5_ch${ch}_figures.py"
done

# 3) assets m4 -> m5 (identical pixels; JSON manifests re-pointed)
for ch in 1 2 3 4 5; do
  for f in "$AS"/lit1_m4_ch${ch}_*.png; do
    [ -e "$f" ] && mv "$f" "${f/lit1_m4_ch/lit1_m5_ch}"
  done
  [ -e "$AS/lit1_m4_ch${ch}_figs.json" ] && mv "$AS/lit1_m4_ch${ch}_figs.json" "$AS/lit1_m5_ch${ch}_figs.json"
  sed -i 's/lit1_m4_ch/lit1_m5_ch/g' "$AS/lit1_m5_ch${ch}_figs.json"
done

# 4) math check file
git mv scripts/lit1_m4_math_check.py scripts/lit1_m5_math_check.py
sed -i 's/Module 4 (Going Online)/Module 5 (Going Online)/' scripts/lit1_m5_math_check.py

# 5) in-content references
cd "$CD"
for f in lit1_m5_ch*_content_*.js; do
  sed -i \
    -e 's/moduleNo: 4/moduleNo: 5/' \
    -e 's/Module 4 — Going Online/Module 5 — Going Online/g' \
    -e 's/Module 4, Chapter/Module 5, Chapter/g' \
    -e 's/Figure 4\./Figure 5./g' \
    -e 's/Module 1'"'"'s files and extensions/Module 4'"'"'s files and extensions/g' \
    -e 's/Module 1'"'"'s downloads folder/Module 4'"'"'s downloads folder/g' \
    -e 's/Module 5'"'"'s formats chapter/the office-craft module'"'"'s formats chapter/g' \
    -e 's/Module 5 teaches the documents and tables/the office-craft module teaches the documents and tables/g' \
    -e 's/Module 5 teaches the full format choice/the office-craft module teaches the full format choice/g' \
    -e 's/Module 5 teaches the full wardrobe/the office-craft module teaches the full wardrobe/g' \
    -e 's/Module 5 takes the family to the office craft/the next module takes the family to the office craft/g' \
    -e 's/Module 5 (the office craft — tables that add their own numbers, formats that carry work)/the office-craft module (tables that add their own numbers, formats that carry work)/g' \
    -e 's/Module 5 and the safety module stand on it/the office-craft module and the safety module stand on it/g' \
    -e 's/Module 5 and the safety module\./the office-craft module and the safety module./g' \
    "$f"
done

# 6) Ch1 cover builds-on line now includes Module 4
sed -i 's/"Builds on: Module 2'"'"'s cables and keeper; Module 3'"'"'s households, guests, and front desk"/"Builds on: Modules 1-4 — the machine, its parts, its software, and its files"/' lit1_m5_ch1_content_a.js

# 7) deliverables m4 -> m5
cd /home/z/my-project/download
for ch in 1 2 3 4 5; do
  for f in FDE_Academy_C1_M4_Ch${ch}_*.docx FDE_Academy_C1_M4_Ch${ch}_*.pdf; do
    [ -e "$f" ] && mv "$f" "${f/C1_M4_Ch/C1_M5_Ch}"
  done
done

echo "=== leftover 'Module 4' refs in m5 content (self-refs to renumber) ==="
grep -n "Module 4" lit1_m5_ch*_content_*.js | sed 's/\(.\{140\}\).*/\1.../' || true
echo "=== leftover 'Module 5' refs (future-module refs to check) ==="
grep -n "Module 5" lit1_m5_ch*_content_*.js | sed 's/\(.\{140\}\).*/\1.../' || true
echo "=== done ==="
