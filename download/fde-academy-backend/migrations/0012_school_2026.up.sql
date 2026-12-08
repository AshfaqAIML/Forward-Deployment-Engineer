-- 0012 — the 2026 FDE programme track: allow the new-curriculum School A on
-- the platform. School key 'S' (new-curriculum School A — FDE Orientation and
-- Programme Foundations), stage 19 (the 2026 programme's Stage S1), phase 'S'.
-- A-G remain the 2025-26 foundation schools. New-curriculum schools H-R will
-- use their real letters (free); new schools B-G map to T,Y,U,V,W,X,Y-Z as
-- documented in scripts/web/data1.js. Additive only: no existing row changes.
ALTER TABLE learning_stages DROP CONSTRAINT learning_stages_phase_check;
ALTER TABLE learning_stages ADD CONSTRAINT learning_stages_phase_check
  CHECK (phase IN ('A','B','C','D','E','F','G','S'));
ALTER TABLE learning_stages DROP CONSTRAINT learning_stages_stage_number_check;
ALTER TABLE learning_stages ADD CONSTRAINT learning_stages_stage_number_check
  CHECK (stage_number BETWEEN 1 AND 19);
ALTER TABLE schools DROP CONSTRAINT schools_key_check;
ALTER TABLE schools ADD CONSTRAINT schools_key_check
  CHECK (key IN ('A','B','C','D','E','F','G','S'));
