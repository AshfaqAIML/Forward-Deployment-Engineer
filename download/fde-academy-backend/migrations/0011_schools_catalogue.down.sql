-- 0011_schools_catalogue.down.sql — revert the schools/catalogue migration
DROP TRIGGER IF EXISTS trg_courses_school_matches_stage ON courses;
DROP FUNCTION IF EXISTS courses_school_matches_stage();
DROP INDEX IF EXISTS idx_courses_availability;
DROP INDEX IF EXISTS idx_courses_school;
DROP INDEX IF EXISTS idx_courses_catalogue_code;
ALTER TABLE courses DROP COLUMN IF EXISTS school_key;
ALTER TABLE courses DROP COLUMN IF EXISTS optional;
ALTER TABLE courses DROP COLUMN IF EXISTS availability;
ALTER TABLE courses DROP COLUMN IF EXISTS catalogue_code;
DROP TABLE IF EXISTS schools;
