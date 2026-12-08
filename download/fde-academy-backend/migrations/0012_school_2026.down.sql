-- 0012 down — restore the 2025-26-only constraint set. Fails (correctly) if
-- any 2026-track rows still exist: remove the track's seed data first.
ALTER TABLE learning_stages DROP CONSTRAINT learning_stages_phase_check;
ALTER TABLE learning_stages ADD CONSTRAINT learning_stages_phase_check
  CHECK (phase IN ('A','B','C','D','E','F','G'));
ALTER TABLE learning_stages DROP CONSTRAINT learning_stages_stage_number_check;
ALTER TABLE learning_stages ADD CONSTRAINT learning_stages_stage_number_check
  CHECK (stage_number BETWEEN 1 AND 18);
ALTER TABLE schools DROP CONSTRAINT schools_key_check;
ALTER TABLE schools ADD CONSTRAINT schools_key_check
  CHECK (key IN ('A','B','C','D','E','F','G'));
