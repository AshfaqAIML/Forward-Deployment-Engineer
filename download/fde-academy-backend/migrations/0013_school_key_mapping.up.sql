-- 0013 — school keys are distinct from the shared 2026 track phase.
-- The original A–G catalogue keeps its one-school-per-phase relationship.
-- In the 2026 programme, phase S identifies the track/stage family; a stage
-- may contain several separately keyed schools (S, T, U, …, Y; H–R retain
-- their letters). courses.school_key remains the exact school membership.

ALTER TABLE schools DROP CONSTRAINT schools_key_check;
ALTER TABLE schools ADD CONSTRAINT schools_key_check
  CHECK (key ~ '^[A-Z]$');

CREATE OR REPLACE FUNCTION courses_school_matches_stage() RETURNS trigger AS $$
DECLARE
  stage_phase text;
BEGIN
  IF NEW.school_key IS NOT NULL THEN
    SELECT phase INTO stage_phase
      FROM learning_stages
      WHERE id = NEW.stage_id;

    IF stage_phase IS NULL THEN
      RAISE EXCEPTION 'course % references a missing stage %', NEW.code, NEW.stage_id;
    END IF;

    -- Legacy foundation phases A–G still correspond one-to-one with schools.
    -- Phase S is the 2026 track marker; the school FK checks membership.
    IF stage_phase <> 'S' AND NEW.school_key <> stage_phase THEN
      RAISE EXCEPTION 'course % school_key % does not match its stage phase %',
        NEW.code, NEW.school_key, stage_phase;
    END IF;
  END IF;
  RETURN NEW;
END; $$ LANGUAGE plpgsql;
