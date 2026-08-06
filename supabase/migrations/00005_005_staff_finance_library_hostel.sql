
-- ==========================================
-- 005: Staff, Finance, Library, Hostel, Inventory, Communication, System
-- ==========================================

-- ---- staff ----
CREATE TABLE staff (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES profiles(id) ON DELETE SET NULL,
  staff_number    text UNIQUE NOT NULL,
  first_name      text NOT NULL,
  last_name       text NOT NULL,
  other_names     text,
  gender          gender_type NOT NULL,
  date_of_birth   date,
  nationality     text DEFAULT 'Ghanaian',
  photo_url       text,
  email           citext,
  phone           text,
  address         text,
  designation     text,
  department_id   uuid REFERENCES departments(id) ON DELETE SET NULL,
  employment_date date,
  employment_type text DEFAULT 'permanent',
  qualification   text,
  is_active       boolean NOT NULL DEFAULT true,
  deleted_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by      uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_staff_upd BEFORE UPDATE ON staff
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_staff_number ON staff(staff_number);
CREATE INDEX idx_staff_dept   ON staff(department_id);

-- ---- staff_departments ----
CREATE TABLE staff_departments (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id    uuid NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
  dept_id     uuid NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  is_primary  boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(staff_id, dept_id)
);

-- ---- staff_attendance ----
CREATE TABLE staff_attendance (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id   uuid NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
  date       date NOT NULL DEFAULT CURRENT_DATE,
  status     attendance_status NOT NULL DEFAULT 'present',
  remark     text,
  taken_by   uuid REFERENCES profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(staff_id, date)
);
CREATE TRIGGER trg_staff_att_upd BEFORE UPDATE ON staff_attendance
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- leave_requests ----
CREATE TABLE leave_requests (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id      uuid NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
  leave_type    text NOT NULL,
  start_date    date NOT NULL,
  end_date      date NOT NULL,
  reason        text,
  status        leave_status NOT NULL DEFAULT 'pending',
  reviewed_by   uuid REFERENCES profiles(id) ON DELETE SET NULL,
  review_note   text,
  reviewed_at   timestamptz,
  is_active     boolean NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_leave_upd BEFORE UPDATE ON leave_requests
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- fee_categories ----
CREATE TABLE fee_categories (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text UNIQUE NOT NULL,
  description text,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_feecat_upd BEFORE UPDATE ON fee_categories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- fee_structures ----
CREATE TABLE fee_structures (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id      uuid NOT NULL REFERENCES fee_categories(id) ON DELETE RESTRICT,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  programme_id     uuid REFERENCES programmes(id) ON DELETE SET NULL,
  amount           numeric(12,2) NOT NULL CHECK (amount >= 0),
  description      text,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(category_id, academic_year_id, term, programme_id)
);
CREATE TRIGGER trg_feestruct_upd BEFORE UPDATE ON fee_structures
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- invoices ----
CREATE TABLE invoices (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number   text UNIQUE NOT NULL,
  student_id       uuid NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  total_amount     numeric(12,2) NOT NULL CHECK (total_amount >= 0),
  paid_amount      numeric(12,2) NOT NULL DEFAULT 0 CHECK (paid_amount >= 0),
  balance          numeric(12,2) GENERATED ALWAYS AS (total_amount - paid_amount) STORED,
  due_date         date,
  status           payment_status NOT NULL DEFAULT 'pending',
  is_active        boolean NOT NULL DEFAULT true,
  deleted_at       timestamptz,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  created_by       uuid REFERENCES profiles(id) ON DELETE SET NULL,
  updated_by       uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_invoice_upd BEFORE UPDATE ON invoices
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_invoice_student ON invoices(student_id);
CREATE INDEX idx_invoice_status  ON invoices(status);

-- Auto-generate invoice number
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
  yr  text := to_char(now(), 'YYYY');
  seq bigint;
BEGIN
  SELECT COUNT(*) + 1 INTO seq FROM invoices WHERE created_at >= date_trunc('year', now());
  NEW.invoice_number := 'INV/' || yr || '/' || LPAD(seq::text, 6, '0');
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_invoice_number BEFORE INSERT ON invoices
  FOR EACH ROW WHEN (NEW.invoice_number IS NULL OR NEW.invoice_number = '')
  EXECUTE FUNCTION generate_invoice_number();

-- ---- payment_methods ----
CREATE TABLE payment_methods (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text UNIQUE NOT NULL,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---- payments ----
CREATE TABLE payments (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id       uuid NOT NULL REFERENCES invoices(id) ON DELETE RESTRICT,
  student_id       uuid NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  amount           numeric(12,2) NOT NULL CHECK (amount > 0),
  payment_method_id uuid REFERENCES payment_methods(id) ON DELETE SET NULL,
  reference        text,
  paid_at          timestamptz NOT NULL DEFAULT now(),
  recorded_by      uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_payment_upd BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_payment_invoice ON payments(invoice_id);
CREATE INDEX idx_payment_student ON payments(student_id);

-- ---- scholarships ----
CREATE TABLE scholarships (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  description text,
  amount      numeric(12,2),
  percentage  numeric(5,2) CHECK (percentage BETWEEN 0 AND 100),
  student_id  uuid REFERENCES students(id) ON DELETE CASCADE,
  academic_year_id uuid REFERENCES academic_years(id) ON DELETE SET NULL,
  term        term_type,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_scholar_upd BEFORE UPDATE ON scholarships
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- book_categories ----
CREATE TABLE book_categories (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text UNIQUE NOT NULL,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---- books ----
CREATE TABLE books (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title        text NOT NULL,
  author       text,
  isbn         text,
  category_id  uuid REFERENCES book_categories(id) ON DELETE SET NULL,
  publisher    text,
  year         smallint,
  total_copies smallint NOT NULL DEFAULT 1 CHECK (total_copies >= 0),
  available    smallint NOT NULL DEFAULT 1 CHECK (available >= 0),
  location     text,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_books_upd BEFORE UPDATE ON books
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_books_title ON books(title);

-- ---- borrowing_records ----
CREATE TABLE borrowing_records (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id      uuid NOT NULL REFERENCES books(id) ON DELETE RESTRICT,
  borrower_id  uuid NOT NULL REFERENCES profiles(id) ON DELETE RESTRICT,
  borrowed_at  timestamptz NOT NULL DEFAULT now(),
  due_date     date NOT NULL,
  returned_at  timestamptz,
  status       borrow_status NOT NULL DEFAULT 'borrowed',
  fine_amount  numeric(8,2) DEFAULT 0,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_borrow_upd BEFORE UPDATE ON borrowing_records
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_borrow_book     ON borrowing_records(book_id);
CREATE INDEX idx_borrow_borrower ON borrowing_records(borrower_id);

-- ---- hostels ----
CREATE TABLE hostels (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text UNIQUE NOT NULL,
  gender      gender_type NOT NULL,
  capacity    smallint NOT NULL DEFAULT 0,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_hostel_upd BEFORE UPDATE ON hostels
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- rooms ----
CREATE TABLE rooms (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hostel_id   uuid NOT NULL REFERENCES hostels(id) ON DELETE CASCADE,
  room_number text NOT NULL,
  capacity    smallint NOT NULL DEFAULT 4,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE(hostel_id, room_number)
);

-- ---- beds ----
CREATE TABLE beds (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id    uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  bed_number text NOT NULL,
  is_occupied boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(room_id, bed_number)
);

-- ---- room_allocations ----
CREATE TABLE room_allocations (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id       uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  bed_id           uuid NOT NULL REFERENCES beds(id) ON DELETE RESTRICT,
  academic_year_id uuid NOT NULL REFERENCES academic_years(id) ON DELETE RESTRICT,
  term             term_type NOT NULL,
  check_in_date    date,
  check_out_date   date,
  is_active        boolean NOT NULL DEFAULT true,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now(),
  UNIQUE(student_id, academic_year_id, term)
);
CREATE TRIGGER trg_room_alloc_upd BEFORE UPDATE ON room_allocations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- asset_categories ----
CREATE TABLE asset_categories (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text UNIQUE NOT NULL,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---- assets ----
CREATE TABLE assets (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name            text NOT NULL,
  asset_code      text UNIQUE,
  category_id     uuid REFERENCES asset_categories(id) ON DELETE SET NULL,
  condition       asset_condition NOT NULL DEFAULT 'good',
  purchase_date   date,
  purchase_price  numeric(12,2),
  location        text,
  is_active       boolean NOT NULL DEFAULT true,
  deleted_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_assets_upd BEFORE UPDATE ON assets
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- maintenance_records ----
CREATE TABLE maintenance_records (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  asset_id     uuid NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  description  text NOT NULL,
  cost         numeric(12,2),
  carried_out_by text,
  maintenance_date date NOT NULL,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  created_by   uuid REFERENCES profiles(id) ON DELETE SET NULL
);
CREATE TRIGGER trg_maint_upd BEFORE UPDATE ON maintenance_records
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- notifications ----
CREATE TABLE notifications (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title      text NOT NULL,
  body       text NOT NULL,
  type       notification_type NOT NULL DEFAULT 'info',
  sender_id  uuid REFERENCES profiles(id) ON DELETE SET NULL,
  is_active  boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER trg_notif_upd BEFORE UPDATE ON notifications
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ---- notification_recipients ----
CREATE TABLE notification_recipients (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  notification_id uuid NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
  recipient_id    uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  is_read         boolean NOT NULL DEFAULT false,
  read_at         timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE(notification_id, recipient_id)
);
CREATE INDEX idx_notif_recip ON notification_recipients(recipient_id);

-- ---- sms_logs ----
CREATE TABLE sms_logs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient   text NOT NULL,
  message     text NOT NULL,
  status      text NOT NULL DEFAULT 'pending',
  sent_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);

-- ---- email_logs ----
CREATE TABLE email_logs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient   citext NOT NULL,
  subject     text NOT NULL,
  body        text,
  status      text NOT NULL DEFAULT 'pending',
  sent_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);

-- ---- audit_logs ----
CREATE TABLE audit_logs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES profiles(id) ON DELETE SET NULL,
  action      text NOT NULL,
  table_name  text,
  record_id   uuid,
  old_values  jsonb,
  new_values  jsonb,
  ip_address  inet,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_audit_user  ON audit_logs(user_id);
CREATE INDEX idx_audit_table ON audit_logs(table_name, record_id);

-- ---- activity_logs ----
CREATE TABLE activity_logs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     uuid REFERENCES profiles(id) ON DELETE SET NULL,
  action      text NOT NULL,
  description text,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_activity_user ON activity_logs(user_id);

-- ---- api_keys ----
CREATE TABLE api_keys (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  key_hash    text UNIQUE NOT NULL,
  is_active   boolean NOT NULL DEFAULT true,
  expires_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  created_by  uuid REFERENCES profiles(id) ON DELETE SET NULL
);

-- ---- RLS for 005 ----
ALTER TABLE staff               ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_departments   ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_attendance    ENABLE ROW LEVEL SECURITY;
ALTER TABLE leave_requests      ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_categories      ENABLE ROW LEVEL SECURITY;
ALTER TABLE fee_structures      ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices            ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_methods     ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments            ENABLE ROW LEVEL SECURITY;
ALTER TABLE scholarships        ENABLE ROW LEVEL SECURITY;
ALTER TABLE book_categories     ENABLE ROW LEVEL SECURITY;
ALTER TABLE books               ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrowing_records   ENABLE ROW LEVEL SECURITY;
ALTER TABLE hostels             ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms               ENABLE ROW LEVEL SECURITY;
ALTER TABLE beds                ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_allocations    ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_categories    ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets              ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications       ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_recipients ENABLE ROW LEVEL SECURITY;
ALTER TABLE sms_logs            ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_logs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs       ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_keys            ENABLE ROW LEVEL SECURITY;

CREATE POLICY "staff_staff_all"    ON staff FOR ALL    USING (is_staff());
CREATE POLICY "staff_own"          ON staff FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "sd_staff"           ON staff_departments FOR ALL USING (is_staff());
CREATE POLICY "sa_staff"           ON staff_attendance  FOR ALL USING (is_staff());
CREATE POLICY "sa_own"             ON staff_attendance  FOR SELECT USING (
  staff_id IN (SELECT id FROM staff WHERE user_id = auth.uid()));
CREATE POLICY "leave_staff"        ON leave_requests    FOR ALL USING (is_staff());
CREATE POLICY "leave_own"          ON leave_requests    FOR SELECT USING (
  staff_id IN (SELECT id FROM staff WHERE user_id = auth.uid()));
CREATE POLICY "feecat_public"      ON fee_categories    FOR SELECT USING (is_active = true);
CREATE POLICY "feecat_staff"       ON fee_categories    FOR ALL    USING (is_staff());
CREATE POLICY "feestruct_public"   ON fee_structures    FOR SELECT USING (is_active = true);
CREATE POLICY "feestruct_staff"    ON fee_structures    FOR ALL    USING (is_staff());
CREATE POLICY "invoice_staff"      ON invoices          FOR ALL    USING (is_staff());
CREATE POLICY "invoice_own"        ON invoices FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));
CREATE POLICY "pm_public"          ON payment_methods   FOR SELECT USING (is_active = true);
CREATE POLICY "pm_staff"           ON payment_methods   FOR ALL    USING (is_staff());
CREATE POLICY "payments_staff"     ON payments          FOR ALL    USING (is_staff());
CREATE POLICY "payments_own"       ON payments FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));
CREATE POLICY "scholar_staff"      ON scholarships      FOR ALL    USING (is_staff());
CREATE POLICY "scholar_own"        ON scholarships FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));
CREATE POLICY "bookcat_public"     ON book_categories   FOR SELECT USING (is_active = true);
CREATE POLICY "bookcat_staff"      ON book_categories   FOR ALL    USING (is_staff());
CREATE POLICY "books_auth"         ON books             FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "books_staff"        ON books             FOR ALL    USING (is_staff());
CREATE POLICY "borrow_staff"       ON borrowing_records FOR ALL    USING (is_staff());
CREATE POLICY "borrow_own"         ON borrowing_records FOR SELECT USING (borrower_id = auth.uid());
CREATE POLICY "hostels_public"     ON hostels           FOR SELECT USING (is_active = true);
CREATE POLICY "hostels_staff"      ON hostels           FOR ALL    USING (is_staff());
CREATE POLICY "rooms_staff"        ON rooms             FOR ALL    USING (is_staff());
CREATE POLICY "beds_staff"         ON beds              FOR ALL    USING (is_staff());
CREATE POLICY "ralloc_staff"       ON room_allocations  FOR ALL    USING (is_staff());
CREATE POLICY "ralloc_own"         ON room_allocations  FOR SELECT USING (
  student_id IN (SELECT id FROM students WHERE user_id = auth.uid()));
CREATE POLICY "assetcat_staff"     ON asset_categories  FOR ALL    USING (is_staff());
CREATE POLICY "assets_staff"       ON assets            FOR ALL    USING (is_staff());
CREATE POLICY "maint_staff"        ON maintenance_records FOR ALL  USING (is_staff());
CREATE POLICY "notif_staff"        ON notifications     FOR ALL    USING (is_staff());
CREATE POLICY "notif_recip_own"    ON notification_recipients FOR SELECT USING (recipient_id = auth.uid());
CREATE POLICY "notif_recip_staff"  ON notification_recipients FOR ALL USING (is_staff());
CREATE POLICY "sms_staff"          ON sms_logs          FOR ALL    USING (is_staff());
CREATE POLICY "email_staff"        ON email_logs        FOR ALL    USING (is_staff());
CREATE POLICY "audit_admin"        ON audit_logs        FOR ALL    USING (is_super_admin());
CREATE POLICY "activity_own"       ON activity_logs     FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "activity_staff"     ON activity_logs     FOR ALL    USING (is_staff());
CREATE POLICY "api_keys_admin"     ON api_keys          FOR ALL    USING (is_super_admin());
