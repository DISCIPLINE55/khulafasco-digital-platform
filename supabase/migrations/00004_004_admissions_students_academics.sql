
-- ==========================================
-- 004: Admissions, Students, Academics
-- ==========================================

-- ---- academic_years ----
CREATE TABLE academic_years (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text UNIQUE NOT NULL,
  start_date date NOT NULL,
  end_date   date NOT NULL,
  is_current boolean NOT NULL DEFAULT false,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_acyr_upd BEFORE UPDATE ON academic_years
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- terms ----
CREATE TABLE terms (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  start_date       date NOT NULL,
  end_date         date NOT NULL,
  is_current       boolean NOT NULL DEFAULT false,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academic_year_id, term)
);
CREATE TRIGGER trg_terms_upd BEFORE UPDATE ON terms
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- programmes ----
CREATE TABLE programmes (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text UNIQUE NOT NULL,
  code        text UNIQUE NOT NULL,
  description text,
  duration_years smallint NOT NULL DEFAULT 3,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_prog_upd BEFORE UPDATE ON programmes
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- departments ----
CREATE TABLE departments (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text UNIQUE NOT NULL,
  code       text UNIQUE NOT NULL,
  head_id    uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_dept_upd BEFORE UPDATE ON departments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- classes ----
CREATE TABLE classes (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name             text NOT NULL,
  programme_id     uuid NOT NULL REFERENCES programmes(id) ON DELETE RESTRICT,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  form_level       smallint NOT NULL CHECK (form_level BETWEEN 1 AND 3),
  class_teacher_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  capacity         smallint NOT NULL DEFAULT 40,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(name, academic_year_id)
);
CREATE TRIGGER trg_classes_upd BEFORE UPDATE ON classes
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_classes_year ON classes(academic_year_id);

-- ---- students ----
CREATE TABLE students (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_number  text UNIQUE NOT NULL,
  user_id         uuid REFERENCES profiles(id) ON DELETE SET NULL,
  first_name      text NOT NULL,
  last_name       text NOT NULL,
  other_names     text,
  gender          gender_type NOT NULL,
  date_of_birth   date,
  place_of_birth  text,
  nationality     text DEFAULT 'Ghanaian',
  religion        text DEFAULT 'Islam',
  photo_url       text,
  email           citext,
  phone           text,
  address         text,
  admission_number text UNIQUE,
  admission_date  date,
  programme_id    uuid REFERENCES programmes(id) ON DELETE RESTRICT,
  current_class_id uuid REFERENCES classes(id) ON DELETE SET NULL,
  is_boarder      boolean NOT NULL DEFAULT false,
  is_active       boolean NOT NULL DEFAULT true,
  deleted_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by      uuid REFERENCES profiles(id) ON DELETE SET NULL
);
COMMENT ON TABLE students IS 'Student master record';
CREATE TRIGGER trg_students_upd BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_students_number     ON students(student_number);
CREATE INDEX idx_students_admission  ON students(admission_number);
CREATE INDEX idx_students_programme  ON students(programme_id);
CREATE INDEX idx_students_class      ON students(current_class_id);

-- Auto-generate student number
CREATE OR REPLACE FUNCTION generate_student_number()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  yr  text := to_char(now(), 'YYYY');
  seq bigint;
BEGIN
  SELECT COUNT(*) + 1 INTO seq FROM students WHERE created_at >= date_trunc('year', now());
  NEW.student_number := 'AKAIS/' || yr || '/' || LPAD(seq::text, 4, '0');
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_student_number BEFORE INSERT ON students
  FOR EACH ROW WHEN (NEW.student_number IS NULL OR NEW.student_number = '')
  EXECUTE FUNCTION generate_student_number();

-- ---- guardians ----
CREATE TABLE guardians (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES profiles(id) ON DELETE SET NULL,
  first_name  text NOT NULL,
  last_name   text NOT NULL,
  relationship text NOT NULL,
  phone       text NOT NULL,
  email       citext,
  address     text,
  occupation  text,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_guardians_upd BEFORE UPDATE ON guardians
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- student_guardians ----
CREATE TABLE student_guardians (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id  uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  guardian_id uuid NOT NULL REFERENCES guardians(id) ON DELETE CASCADE,
  is_primary  boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, guardian_id)
);
CREATE INDEX idx_sg_student  ON student_guardians(student_id);
CREATE INDEX idx_sg_guardian ON student_guardians(guardian_id);

-- ---- enrollments ----
CREATE TABLE enrollments (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id       uuid NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  class_id         uuid NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  enrolled_at      date NOT NULL DEFAULT CURRENT_DATE,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, class_id, academic_year_id, term)
);
CREATE TRIGGER trg_enroll_upd BEFORE UPDATE ON enrollments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_enroll_student ON enrollments(student_id);
CREATE INDEX idx_enroll_class   ON enrollments(class_id);

-- ---- subjects ----
CREATE TABLE subjects (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  code          text UNIQUE NOT NULL,
  department_id uuid REFERENCES departments(id) ON DELETE SET NULL,
  is_core       boolean NOT NULL DEFAULT true,
  is_active     boolean NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_subj_upd BEFORE UPDATE ON subjects
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- class_subjects ----
CREATE TABLE class_subjects (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id    uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id  uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(class_id, subject_id)
);

-- ---- teacher_subjects ----
CREATE TABLE teacher_subjects (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id  uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id  uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  class_id    uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(teacher_id, subject_id, class_id)
);
CREATE INDEX idx_ts_teacher ON teacher_subjects(teacher_id);

-- ---- attendance_sessions ----
CREATE TABLE attendance_sessions (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id         uuid NOT NULL REFERENCES classes(id) ON DELETE RESTRICT,
  subject_id       uuid REFERENCES subjects(id) ON DELETE SET NULL,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  session_date     date NOT NULL DEFAULT CURRENT_DATE,
  taken_by         uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_att_sess_upd BEFORE UPDATE ON attendance_sessions
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_att_sess_class ON attendance_sessions(class_id, session_date);

-- ---- attendance ----
CREATE TABLE attendance (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id  uuid NOT NULL REFERENCES attendance_sessions(id) ON DELETE CASCADE,
  student_id  uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  status      attendance_status NOT NULL DEFAULT 'present',
  remark      text,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(session_id, student_id)
);
CREATE TRIGGER trg_att_upd BEFORE UPDATE ON attendance
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_att_student  ON attendance(student_id);
CREATE INDEX idx_att_session  ON attendance(session_id);

-- ---- examinations ----
CREATE TABLE examinations (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name             text NOT NULL,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  start_date       date,
  end_date         date,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_exam_upd BEFORE UPDATE ON examinations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- assessments ----
CREATE TABLE assessments (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  examination_id uuid NOT NULL REFERENCES examinations(id) ON DELETE CASCADE,
  class_id       uuid NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  subject_id     uuid NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  max_score      numeric(5,2) NOT NULL DEFAULT 100 CHECK (max_score > 0),
  is_active      boolean NOT NULL DEFAULT true,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  UNIQUE(examination_id, class_id, subject_id)
);
CREATE TRIGGER trg_assess_upd BEFORE UPDATE ON assessments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- marks ----
CREATE TABLE marks (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id uuid NOT NULL REFERENCES assessments(id) ON DELETE CASCADE,
  student_id    uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  score         numeric(5,2) CHECK (score >= 0),
  grade         text,
  remarks       text,
  recorded_by   uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE(assessment_id, student_id)
);
CREATE TRIGGER trg_marks_upd BEFORE UPDATE ON marks
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_marks_student ON marks(student_id);

-- ---- report_cards ----
CREATE TABLE report_cards (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id       uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  total_score      numeric(6,2),
  average_score    numeric(5,2),
  position         smallint,
  class_size       smallint,
  remarks          text,
  head_remarks     text,
  teacher_remarks  text,
  promoted         boolean,
  file_url         text,
  is_published     boolean NOT NULL DEFAULT false,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, academic_year_id, term)
);
CREATE TRIGGER trg_rc_upd BEFORE UPDATE ON report_cards
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- admissions / applications ----
CREATE TABLE admission_statuses (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        application_status UNIQUE NOT NULL,
  description text,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE applications (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_number text UNIQUE NOT NULL,
  first_name        text NOT NULL,
  last_name         text NOT NULL,
  other_names       text,
  gender            gender_type NOT NULL,
  date_of_birth     date,
  nationality       text DEFAULT 'Ghanaian',
  religion          text,
  phone             text,
  email             citext,
  address           text,
  previous_school   text,
  index_number      text,
  aggregate         smallint,
  programme_id      uuid REFERENCES programmes(id) ON DELETE SET NULL,
  status            application_status NOT NULL DEFAULT 'pending',
  reviewer_id       uuid REFERENCES profiles(id) ON DELETE SET NULL,
  review_notes      text,
  applied_at        timestamptz NOT NULL DEFAULT now(),
  is_active         boolean NOT NULL DEFAULT true,
  deleted_at        timestamptz,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_app_upd BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_app_status ON applications(status);
CREATE INDEX idx_app_number ON applications(application_number);

-- Auto-generate application number
CREATE OR REPLACE FUNCTION generate_application_number()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  yr  text := to_char(now(), 'YYYY');
  seq bigint;
BEGIN
  SELECT COUNT(*) + 1 INTO seq FROM applications WHERE created_at >= date_trunc('year', now());
  NEW.application_number := 'APP/' || yr || '/' || LPAD(seq::text, 5, '0');
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_app_number BEFORE INSERT ON applications
  FOR EACH ROW WHEN (NEW.application_number IS NULL OR NEW.application_number = '')
  EXECUTE FUNCTION generate_application_number();

CREATE TABLE application_documents (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  doc_type       text NOT NULL,
  file_url       text NOT NULL,
  is_verified    boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_app_doc_upd BEFORE UPDATE ON application_documents
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- GES posted students ----
CREATE TABLE ges_posted_students (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  index_number     text UNIQUE NOT NULL,
  full_name        text NOT NULL,
  gender           gender_type NOT NULL,
  programme_id     uuid REFERENCES programmes(id) ON DELETE SET NULL,
  region           text,
  district         text,
  previous_school  text,
  placement_status placement_status NOT NULL DEFAULT 'placed',
  reporting_status reporting_status NOT NULL DEFAULT 'not_reported',
  reported_at      timestamptz,
  student_id       uuid REFERENCES students(id) ON DELETE SET NULL,
  academic_year_id uuid REFERENCES academic_years(id) ON DELETE SET NULL,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  created_by       uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by       uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_ges_upd BEFORE UPDATE ON ges_posted_students
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_ges_index  ON ges_posted_students(index_number);
CREATE INDEX idx_ges_status ON ges_posted_students(reporting_status);

-- ---- RLS for this migration ----
ALTER TABLE academic_years        ENABLE ROW LEVEL SECURITY;
ALTER TABLE terms                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE programmes            ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments           ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes               ENABLE ROW LEVEL SECURITY;
ALTER TABLE students              ENABLE ROW LEVEL SECURITY;
ALTER TABLE guardians             ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_guardians     ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments           ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects              ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_subjects        ENABLE ROW LEVEL SECURITY;
ALTER TABLE teacher_subjects      ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_sessions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance            ENABLE ROW LEVEL SECURITY;
ALTER TABLE examinations          ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments           ENABLE ROW LEVEL SECURITY;
ALTER TABLE marks                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_cards          ENABLE ROW LEVEL SECURITY;
ALTER TABLE admission_statuses    ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications          ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE ges_posted_students   ENABLE ROW LEVEL SECURITY;

-- Lookup tables: public read
CREATE POLICY "acyr_public"   ON academic_years     FOR SELECT USING (is_active = true);
CREATE POLICY "acyr_staff"    ON academic_years     FOR ALL    USING (is_staff());
CREATE POLICY "terms_public"  ON terms              FOR SELECT USING (is_active = true);
CREATE POLICY "terms_staff"   ON terms              FOR ALL    USING (is_staff());
CREATE POLICY "prog_public"   ON programmes         FOR SELECT USING (is_active = true);
CREATE POLICY "prog_staff"    ON programmes         FOR ALL    USING (is_staff());
CREATE POLICY "dept_public"   ON departments        FOR SELECT USING (is_active = true);
CREATE POLICY "dept_staff"    ON departments        FOR ALL    USING (is_staff());
CREATE POLICY "subj_staff"    ON subjects           FOR ALL    USING (is_staff());
CREATE POLICY "subj_student"  ON subjects           FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "classes_staff" ON classes            FOR ALL    USING (is_staff());
CREATE POLICY "cs_staff"      ON class_subjects     FOR ALL    USING (is_staff());
CREATE POLICY "ts_staff"      ON teacher_subjects   FOR ALL    USING (is_staff());

-- Students: own view + staff all
CREATE POLICY "students_own"  ON students FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "students_staff" ON students FOR ALL    USING (is_staff());
CREATE POLICY "guardians_own" ON guardians FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "guardians_staff" ON guardians FOR ALL   USING (is_staff());
CREATE POLICY "sg_staff"      ON student_guardians   FOR ALL    USING (is_staff());
CREATE POLICY "enroll_own"    ON enrollments FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "enroll_staff"  ON enrollments FOR ALL   USING (is_staff());
CREATE POLICY "att_staff"     ON attendance           FOR ALL    USING (is_staff());
CREATE POLICY "att_own"       ON attendance FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "att_sess_staff" ON attendance_sessions FOR ALL   USING (is_staff());
CREATE POLICY "exam_staff"    ON examinations         FOR ALL    USING (is_staff());
CREATE POLICY "assess_staff"  ON assessments          FOR ALL    USING (is_staff());
CREATE POLICY "marks_staff"   ON marks                FOR ALL    USING (is_staff());
CREATE POLICY "marks_own"     ON marks FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "rc_staff"      ON report_cards         FOR ALL    USING (is_staff());
CREATE POLICY "rc_own"        ON report_cards FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid())
);
CREATE POLICY "adm_stat_public" ON admission_statuses  FOR SELECT USING (true);
CREATE POLICY "adm_stat_staff"  ON admission_statuses  FOR ALL    USING (is_staff());
-- Applications: public insert (anyone can apply) + own read + staff all
CREATE POLICY "app_insert"    ON applications          FOR INSERT WITH CHECK (true);
CREATE POLICY "app_own"       ON applications FOR SELECT USING (email = (SELECT email FROM profiles WHERE id = auth.uid()));
CREATE POLICY "app_staff"     ON applications FOR ALL    USING (is_staff());
CREATE POLICY "app_doc_insert" ON application_documents FOR INSERT WITH CHECK (true);
CREATE POLICY "app_doc_staff"  ON application_documents FOR ALL    USING (is_staff());
CREATE POLICY "ges_public"    ON ges_posted_students FOR SELECT USING (is_active = true);
CREATE POLICY "ges_staff"     ON ges_posted_students FOR ALL    USING (is_staff());
