-- 0011_schools_catalogue.up.sql — first-class schools for the approved
-- seven-school catalogue (A–G). A school was already implicit in
-- learning_stages.phase; this makes it explicit and queryable, and adds the
-- catalogue fields the frontend registry carries:
--   catalogue_code — the approved identifier shown to learners (A1 … G8)
--   availability   — honest content status: published | in_progress | planned
--   optional       — the Optional flag (e.g. A9 Calculus)
--   school_key     — denormalised school membership (must equal the stage phase)

CREATE TABLE schools (
  key      char(1) PRIMARY KEY CHECK (key IN ('A','B','C','D','E','F','G')),
  name     text NOT NULL,
  purpose  text NOT NULL,
  position integer NOT NULL
);

ALTER TABLE courses ADD COLUMN catalogue_code text;
ALTER TABLE courses ADD COLUMN availability text NOT NULL DEFAULT 'planned'
  CHECK (availability IN ('published','in_progress','planned'));
ALTER TABLE courses ADD COLUMN optional boolean NOT NULL DEFAULT false;
ALTER TABLE courses ADD COLUMN school_key char(1) REFERENCES schools (key);

CREATE UNIQUE INDEX idx_courses_catalogue_code ON courses (catalogue_code) WHERE catalogue_code IS NOT NULL;
CREATE INDEX idx_courses_school ON courses (school_key);
CREATE INDEX idx_courses_availability ON courses (availability);

-- Consistency guard: a course's school must equal its stage's phase.
-- (Enforced by the seeder and the SPA's load-time validation; this keeps the
-- denormalised column honest if it is ever written directly.)
CREATE FUNCTION courses_school_matches_stage() RETURNS trigger AS $$
BEGIN
  IF NEW.school_key IS NOT NULL THEN
    IF NEW.school_key <> (SELECT phase FROM learning_stages WHERE id = NEW.stage_id) THEN
      RAISE EXCEPTION 'course % school_key % does not match its stage phase', NEW.code, NEW.school_key;
    END IF;
  END IF;
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_courses_school_matches_stage
  BEFORE INSERT OR UPDATE OF school_key, stage_id ON courses
  FOR EACH ROW EXECUTE FUNCTION courses_school_matches_stage();
