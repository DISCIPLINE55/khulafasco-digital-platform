
-- ==========================================
-- 007: Views & Reporting Functions
-- ==========================================

-- ---- active_students ----
CREATE OR REPLACE VIEW active_students AS
SELECT
  s.id, s.student_number, s.admission_number,
  s.first_name, s.last_name, s.other_names,
  s.gender, s.date_of_birth, s.photo_url,
  s.email, s.phone, s.is_boarder,
  p.name  AS programme,
  c.name  AS class,
  c.form_level
FROM students s
LEFT JOIN programmes p ON p.id = s.programme_id
LEFT JOIN classes    c ON c.id = s.current_class_id
WHERE s.is_active = true AND s.deleted_at IS NULL;

-- ---- fee_balances ----
CREATE OR REPLACE VIEW fee_balances AS
SELECT
  i.id            AS invoice_id,
  i.invoice_number,
  s.student_number,
  s.first_name || ' ' || s.last_name AS student_name,
  ay.name         AS academic_year,
  i.term,
  i.total_amount,
  i.paid_amount,
  i.balance,
  i.status,
  i.due_date
FROM invoices i
JOIN students      s  ON s.id  = i.student_id
JOIN academic_years ay ON ay.id = i.academic_year_id
WHERE i.is_active = true AND i.deleted_at IS NULL;

-- ---- student_results ----
CREATE OR REPLACE VIEW student_results AS
SELECT
  m.id, m.score, m.grade,
  s.student_number,
  s.first_name || ' ' || s.last_name AS student_name,
  sub.name   AS subject,
  sub.code   AS subject_code,
  e.name     AS examination,
  ay.name    AS academic_year,
  m.created_at
FROM marks m
JOIN students      s   ON s.id   = m.student_id
JOIN assessments   a   ON a.id   = m.assessment_id
JOIN subjects      sub ON sub.id = a.subject_id
JOIN examinations  e   ON e.id   = a.examination_id
JOIN academic_years ay ON ay.id  = e.academic_year_id;

-- ---- attendance_summary ----
CREATE OR REPLACE VIEW attendance_summary AS
SELECT
  s.student_number,
  s.first_name || ' ' || s.last_name AS student_name,
  c.name  AS class,
  ay.name AS academic_year,
  att.term::text,
  COUNT(*)                                         AS total_sessions,
  COUNT(*) FILTER (WHERE a.status = 'present')    AS present,
  COUNT(*) FILTER (WHERE a.status = 'absent')     AS absent,
  COUNT(*) FILTER (WHERE a.status = 'late')       AS late,
  ROUND(
    100.0 * COUNT(*) FILTER (WHERE a.status = 'present')
    / NULLIF(COUNT(*), 0), 2
  ) AS attendance_pct
FROM attendance a
JOIN students            s   ON s.id   = a.student_id
JOIN attendance_sessions att ON att.id = a.session_id
JOIN classes             c   ON c.id   = att.class_id
JOIN academic_years      ay  ON ay.id  = att.academic_year_id
GROUP BY s.student_number, s.first_name, s.last_name, c.name, ay.name, att.term;

-- ---- dashboard_statistics (secure function) ----
CREATE OR REPLACE FUNCTION get_dashboard_statistics()
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER STABLE AS $$
DECLARE
  result jsonb;
BEGIN
  SELECT jsonb_build_object(
    'total_students',      (SELECT COUNT(*) FROM students WHERE is_active = true AND deleted_at IS NULL),
    'total_staff',         (SELECT COUNT(*) FROM staff    WHERE is_active = true AND deleted_at IS NULL),
    'published_news',      (SELECT COUNT(*) FROM news     WHERE status = 'published' AND is_active = true),
    'upcoming_events',     (SELECT COUNT(*) FROM events   WHERE event_date >= CURRENT_DATE AND status = 'published'),
    'gallery_albums',      (SELECT COUNT(*) FROM gallery_albums WHERE is_active = true),
    'contact_messages',    (SELECT COUNT(*) FROM contact_messages WHERE status = 'new'),
    'newsletter_subs',     (SELECT COUNT(*) FROM newsletter_subscriptions WHERE is_active = true),
    'pending_applications',(SELECT COUNT(*) FROM applications WHERE status = 'pending' AND is_active = true)
  ) INTO result;
  RETURN result;
END;
$$;
