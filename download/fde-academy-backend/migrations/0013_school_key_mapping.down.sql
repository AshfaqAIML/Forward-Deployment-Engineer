-- Revert 0013. Refuse to remove the expanded key range while a school
-- outside the original A–G plus the 2026 School A key S still exists.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM schools
    WHERE key NOT IN ('A','B','C','D','E','F','G','S')
  ) THEN
    RAISE EXCEPTION 'cannot revert 0013 while schools outside A–G/S exist';
  END IF;
END; $$;

ALTER TABLE schools DROP CONSTRAINT schools_key_check;
ALTER TABLE schools ADD CONSTRAINT schools_key_check
  CHECK (key IN ('A','B','C','D','E','F','G','S'));

CREATE OR REPLACE FUNCTION courses_school_matches_stage() RETURNS trigger AS $$
BEGIN
  IF NEW.school_key IS NOT NULL THEN
    IF NEW.school_key <> (
      SELECT phase FROM learning_stages WHERE id = NEW.stage_id
    ) THEN
      RAISE EXCEPTION 'course % school_key % does not match its stage phase',
        NEW.code, NEW.school_key;
    END IF;
  END IF;
  RETURN NEW;
END; $$ LANGUAGE plpgsql;
