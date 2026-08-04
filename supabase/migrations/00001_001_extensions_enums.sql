
-- ==========================================
-- 001: Extensions & ENUM Types
-- ==========================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "citext";

-- Gender
CREATE TYPE gender_type AS ENUM ('male', 'female');

-- User role names
CREATE TYPE role_name AS ENUM (
  'super_admin', 'headmaster', 'assistant_headmaster',
  'teacher', 'accountant', 'admissions_officer',
  'librarian', 'house_master', 'parent', 'student', 'alumni',
  'content_admin'
);

-- Content status
CREATE TYPE content_status AS ENUM ('draft', 'published', 'scheduled', 'archived');

-- Application status
CREATE TYPE application_status AS ENUM ('pending', 'under_review', 'accepted', 'rejected', 'deferred', 'withdrawn');

-- Attendance status
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'late', 'excused');

-- Payment status
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'partial', 'overdue', 'cancelled', 'refunded');

-- Leave request status
CREATE TYPE leave_status AS ENUM ('pending', 'approved', 'rejected', 'cancelled');

-- Asset condition
CREATE TYPE asset_condition AS ENUM ('excellent', 'good', 'fair', 'poor', 'condemned');

-- Placement status
CREATE TYPE placement_status AS ENUM ('placed', 'not_placed', 'self_placed');

-- Reporting status
CREATE TYPE reporting_status AS ENUM ('reported', 'not_reported', 'transferred', 'withdrawn');

-- Term
CREATE TYPE term_type AS ENUM ('term_1', 'term_2', 'term_3');

-- Notification type
CREATE TYPE notification_type AS ENUM ('info', 'warning', 'success', 'error', 'announcement');

-- Borrow status
CREATE TYPE borrow_status AS ENUM ('borrowed', 'returned', 'overdue', 'lost');
