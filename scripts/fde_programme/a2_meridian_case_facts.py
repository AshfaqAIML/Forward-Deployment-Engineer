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
