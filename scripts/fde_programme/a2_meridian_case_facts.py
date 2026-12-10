# a2_meridian_case_facts.py — the single source of truth for the Meridian Bank
# running case study used by every Course A2 lesson (chapter A2-C01 onward).
# Kept as a checked-in note so later chapters reuse EXACTLY these facts.

CAST = {
    "fde": "Imani Osei (the learner's model FDE, carried over from Course A1 as the model learner)",
    "pm": "Wei Chen (your delivery team's project manager)",
    "sponsor": "Priya Raman (Meridian VP of Commercial Lending Operations — the executive sponsor / buyer)",
    "it": "Marco Delgado (Meridian's IT integration lead — the busy customer engineer)",
    "user": "Nadia Haddad (senior loan operations analyst — the frontline user persona)",
}

# ---- Chapter A2-C03 (Engineer Documentation) — added Round 80, week 9 of the pilot ----
A2C03 = {
    "time": "week 9 of the pilot — the user-acceptance weeks; the UAT kickoff ran Monday 10:00 (the agenda drafted in chapter A2-C02)",
    "sponsor_ask": "Priya's kickoff line: 'what I want in week twelve is a recommendation we can act on without you in the room' — the sentence that opens the documentation chapter (handover is the FDE's exit test)",
    "night_operator": "Peter Novak (Meridian's night-shift IT operator — watches the batch jobs overnight)",
    "new_engineer": "Sofia Reyes (Marco's new engineer — joins the UAT rotation Thursday of week 9)",
    "stall1": "the first unattended overnight UAT batch stalled at 02:14 on the night of Tuesday of week 9: the platform's session token expires after four hours, the validation runs had re-authenticated at shift changes, and the first run nobody watched crossed the boundary — the extraction queue halted mid-batch",
    "wall_of_text": "the existing restart procedure was a 612-word email Marco wrote years ago for a different system, pasted into the wiki under the title 'night batch stuff' — Peter could not find the restart step under pressure; Marco talked him through by phone; the batch recovered at 02:58",
    "vendor_ticket": "PLAT-2407 (the token-expiry stall — the vendor patch lands Thursday of week 9, verified by the quiet run)",
    "stall2": "the same stall recurred Wednesday 02:20 — Peter walked the new one-page runbook alone and the batch recovered by 02:41",
    "runbook_title": "batch-restart — nightly extraction queue (the one-page runbook: on the Meridian engineering wiki, one laminated copy at the night desk)",
    "readme": "the uat-rig README (orientation and quick start — Sofia Reyes ran the day's pipeline on her first day from it)",
    "dr1": "DR-01 (the R-08 decision record, written Monday of week 8, the day of the checkpoint — two paragraphs: the decision, hold twelve weeks with the appraisal-field target at 88 percent, and the reason, the readout date moves for no accuracy gain this quarter)",
    "dr2": "DR-02 (the manual-first review path for the ten older-appraisal packs — the second checkpoint decision, recorded the same hour)",
    "wiki": "Meridian's engineering wiki is five years old, four thousand pages, most of them stale",
    "naming": "the naming discipline: an engineer who left Meridian two years ago titled every page by system and verb ('batch-restart', 'batch-pause', 'batch-resume') — his pages still surface first in wiki search five years on",
    "weekly_slot": "the Friday 16:30 documentation slot (thirty minutes, recurring — cue, routine, reward)",
}

ENGAGEMENT = {
    "customer": "Meridian Bank, a mid-sized regional bank",
    "work": "commercial lending document automation pilot: an applied-AI document processing platform (the platforms layer of the industry map from A1-C04) reading commercial loan document packs — KYC forms, financial statements, collateral appraisals",
    "length": "a 12-week pilot",
    "phases": "integration build weeks 1-4, validation on real packs weeks 5-8, user acceptance with loan ops weeks 9-10, findings consolidation week 11, steering-group readout week 12",
    "metric_before": "about 45 minutes of manual handling per loan pack today",
    "metric_target": "under 10 minutes per pack end to end at readout",
    "accuracy_target": "92 percent field accuracy",
    "validation_corpus": "500 real historical loan packs, prepared by Nadia's team",
    "cadence": "a standing 15-minute status call every Friday at 10:00 (Priya, Marco, the FDE) with a written weekly update sent the Thursday before",
    "rate_limit": "the platform's sandbox API caps at 300 documents per hour; full-speed validation needs about four times that; raising the cap is a vendor change request that takes three working days",
}
