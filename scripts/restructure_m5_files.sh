#!/bin/bash
# Round 45 — restructure Module 5 to the client's actual 8-chapter list
# ("Understanding the Internet"). File operations only; text edits are
# in restructure_m5_text.py.
# Mapping: old ch1 stays 1; old ch2 RETIRED (fresh Ch3 written);
# old ch3 -> Ch4 (URLs); old ch4 -> Ch7 (Email); old ch5 -> Ch8 (Cloud).
# New fresh chapters: Ch2 (WWW), Ch3 (Websites and Web Browsers),
# Ch5 (Searching), Ch6 (Uploading and Downloading).
set -euo pipefail
cd /home/z/my-project

CD=scripts/curriculum_data
AS=scripts/assets

# --- renames, reverse order to avoid collisions ---
for part in a b c d e; do
  git mv "$CD/lit1_m5_ch5_content_${part}.js" "$CD/lit1_m5_ch8_content_${part}.js"
done
for part in a b c d e; do
  git mv "$CD/lit1_m5_ch4_content_${part}.js" "$CD/lit1_m5_ch7_content_${part}.js"
done
for part in a b c d e; do
  git mv "$CD/lit1_m5_ch3_content_${part}.js" "$CD/lit1_m5_ch4_content_${part}.js"
done

git mv scripts/lit1_m5_ch5_figures.py scripts/lit1_m5_ch8_figures.py
git mv scripts/lit1_m5_ch4_figures.py scripts/lit1_m5_ch7_figures.py
git mv scripts/lit1_m5_ch3_figures.py scripts/lit1_m5_ch4_figures.py

for f in "$AS"/lit1_m5_ch5_*; do git mv "$f" "${f/lit1_m5_ch5_/lit1_m5_ch8_}"; done
for f in "$AS"/lit1_m5_ch4_*; do git mv "$f" "${f/lit1_m5_ch4_/lit1_m5_ch7_}"; done
for f in "$AS"/lit1_m5_ch3_*; do git mv "$f" "${f/lit1_m5_ch3_/lit1_m5_ch4_}"; done

# --- retire old ch2 (browser/search chapter; fresh Ch2+Ch3 replace it) ---
git rm -q "$CD"/lit1_m5_ch2_content_*.js scripts/lit1_m5_ch2_figures.py "$AS"/lit1_m5_ch2_*

# --- deliverables ---
cd download
[ -e FDE_Academy_C1_M5_Ch5_Cloud_Storage_and_Working_Together_Online.docx ] && git mv FDE_Academy_C1_M5_Ch5_Cloud_Storage_and_Working_Together_Online.docx FDE_Academy_C1_M5_Ch8_Cloud_Storage_and_Online_Collaboration.docx
[ -e FDE_Academy_C1_M5_Ch5_Cloud_Storage_and_Working_Together_Online.pdf ] && git mv FDE_Academy_C1_M5_Ch5_Cloud_Storage_and_Working_Together_Online.pdf FDE_Academy_C1_M5_Ch8_Cloud_Storage_and_Online_Collaboration.pdf
[ -e FDE_Academy_C1_M5_Ch4_Email_That_Gets_Read.docx ] && git mv FDE_Academy_C1_M5_Ch4_Email_That_Gets_Read.docx FDE_Academy_C1_M5_Ch7_Email_and_Online_Communication.docx
[ -e FDE_Academy_C1_M5_Ch4_Email_That_Gets_Read.pdf ] && git mv FDE_Academy_C1_M5_Ch4_Email_That_Gets_Read.pdf FDE_Academy_C1_M5_Ch7_Email_and_Online_Communication.pdf
[ -e FDE_Academy_C1_M5_Ch3_Reading_Web_Addresses_and_Judging_Trust.docx ] && git mv FDE_Academy_C1_M5_Ch3_Reading_Web_Addresses_and_Judging_Trust.docx FDE_Academy_C1_M5_Ch4_Understanding_Web_Addresses_URLs.docx
[ -e FDE_Academy_C1_M5_Ch3_Reading_Web_Addresses_and_Judging_Trust.pdf ] && git mv FDE_Academy_C1_M5_Ch3_Reading_Web_Addresses_and_Judging_Trust.pdf FDE_Academy_C1_M5_Ch4_Understanding_Web_Addresses_URLs.pdf
git rm -q FDE_Academy_C1_M5_Ch2_Browsers_Websites_and_Search_Engines.docx FDE_Academy_C1_M5_Ch2_Browsers_Websites_and_Search_Engines.pdf 2>/dev/null || true

echo "=== file operations done ==="
ls /home/z/my-project/scripts/curriculum_data/ | grep lit1_m5 | sort
