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

# ---- Chapter A2-C04 (Consulting Mindset) — added Round 82, week 10 of the pilot ----
A2C04 = {
    "time": "week 10 of the pilot — the second user-acceptance week and the run-up to the readout preview; 11 of the 30 machine-routed UAT packs completed during week 9 (the dry run's 2 plus 9 in live review), 19 remain; the 10 older-appraisal packs run manual-first per DR-02",
    "preview": "the readout-preview call with the CFO's office — Thursday 15:00 of week 10, requested by Diane Kessler's office (Meridian's CFO, first named in chapter A2-C02); bank policy records all executive calls, so the preview becomes the chapter's analysable 'recorded customer call'",
    "competitive": "the unrequested competitive analysis: the bank's vendor-selection scorecard is 18 months stale, so Imani refreshes it unprompted — the two losing vendors' current published pricing against the incumbent platform at Meridian's real volumes, plus the incumbent manual process — and takes it to the preview; the candour line: below about 9,000 packs a month the manual process is cheaper than any of the three platforms, and the readout will say so",
    "retention": "the hidden dependency — the platform's decision log retains only 30 days; the week-9 UAT decision records age out mid-week-11, before the findings freeze (Monday of week 11), and the readout's traceability appendix needs the full trail; discovered Monday of week 10 at 09:15 while pulling preview evidence",
    "cr123": "CR-123 (the vendor change request: extend decision-log retention to 90 days — needs the vendor's security review, quoted at 10 working days, i.e. a two-week slip if nothing else is done)",
    "export_job": "the nightly export (recovery option a): a 20-minute scripted job, run by Marco's team from a page built to the chapter A2-C03 runbook structure, copying each day's decision log to the bank's own storage — the audit trail survives regardless of the vendor's queue",
    "monday_call": "the Monday 11:00 call (convened the same day, 26 hours ahead of the standing Friday slot): bad news early — the slip revealed on day one with two recovery options; option (a) file CR-123 today AND run the nightly export (recommendation); option (b) rely on the vendor queue alone with zero margin; the reset lands and is confirmed in writing within the hour",
    "access_request": "the stalled data-access request: the export job needs the platform's admin-export API scope on the bank's own UAT service account, and the vendor's portal routes that approval to Meridian's security team; Sofia files it Monday 14:00 and it sits 44 hours misrouted (the security team assumed the vendor owned it, the vendor assumed the bank) — until the blameless escalation",
    "escalation": "the escalation that worked: Wednesday 10:30 of week 10, four parts (situation, consequence, what was tried, options with recommendation), owner pre-briefed (Marco and Sofia saw it first), riding to Priya as the sponsor; the security team's duty manager grants a two-week scoped approval Thursday 09:40 — within 48 hours — and the security team thanks Imani for the 'what we tried' section; relations intact",
    "scope_creep": "the coffee-machine request: Rafael Ortiz, a relationship manager from the small-business lending desk (a colleague of Nadia's), asks Imani on Wednesday of week 10 whether the platform can 'just take' the desk's small-business renewal packs — 'a quick favour before the readout, then you'd have two desks in the story'",
    "why_no": "why the answer is no: the pilot's charter is commercial lending; renewal packs differ in shape (S-corp returns, personal guarantees — different field mappings, nothing trained); a quick favour would run unvalidated on live customers",
    "no_reply": "the no-with-alternatives reply (written Thursday morning): three alternatives — a 30-minute findings walkthrough for the desk after week 12, a one-page 'what a small-business extension would take' outline in the readout appendix, and the change-control route (CR-124, a scoped vendor feasibility quote, priced like CR-122's $4,800 preprocessing quote); Rafael's desk head takes the CR-124 route — the free favour becomes a paid change order",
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
