// ============================================================
// KHULAFASCO — Supabase Database Types
// Project: cinesznlwkzdlxfwudph
// Generated: 2026-08-03
// ============================================================

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

// ---- ENUM Types ----
export type GenderType = 'male' | 'female';
export type RoleName =
  | 'super_admin' | 'headmaster' | 'assistant_headmaster' | 'teacher'
  | 'accountant' | 'admissions_officer' | 'librarian' | 'house_master'
  | 'parent' | 'student' | 'alumni' | 'content_admin';
export type ContentStatus = 'draft' | 'published' | 'scheduled' | 'archived';
export type ApplicationStatus = 'pending' | 'under_review' | 'accepted' | 'rejected' | 'deferred' | 'withdrawn';
export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';
export type PaymentStatus = 'pending' | 'paid' | 'partial' | 'overdue' | 'cancelled' | 'refunded';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';
export type AssetCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'condemned';
export type PlacementStatus = 'placed' | 'not_placed' | 'self_placed';
export type ReportingStatus = 'reported' | 'not_reported' | 'transferred' | 'withdrawn';
export type TermType = 'term_1' | 'term_2' | 'term_3';
export type NotificationType = 'info' | 'warning' | 'success' | 'error' | 'announcement';
export type BorrowStatus = 'borrowed' | 'returned' | 'overdue' | 'lost';

// ---- Row Types ----

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: RoleName;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Role {
  id: string;
  name: RoleName;
  display_name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Permission {
  id: string;
  name: string;
  description: string | null;
  module: string;
  created_at: string;
  updated_at: string;
}

export interface RolePermission {
  id: string;
  role_id: string;
  permission_id: string;
  created_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role_id: string;
  granted_by: string | null;
  created_at: string;
}

// ---- CMS ----

export interface SiteSetting {
  id: string;
  key: string;
  value: string | null;
  description: string | null;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface News {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featured_image: string | null;
  category_id: string | null;
  status: ContentStatus;
  published_at: string | null;
  scheduled_at: string | null;
  author_id: string | null;
  is_featured: boolean;
  view_count: number;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  content: string | null;
  featured_image: string | null;
  event_date: string;
  event_time: string | null;
  end_date: string | null;
  location: string | null;
  category: string | null;
  status: ContentStatus;
  is_featured: boolean;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  cover_image: string | null;
  category: string | null;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface GalleryItem {
  id: string;
  album_id: string;
  title: string | null;
  caption: string | null;
  url: string;
  media_type: 'image' | 'video';
  sort_order: number;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Media {
  id: string;
  name: string;
  file_path: string;
  public_url: string;
  mime_type: string;
  size_bytes: number | null;
  width: number | null;
  height: number | null;
  alt_text: string | null;
  folder: string | null;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string | null;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  content: Json | null;
  meta_title: string | null;
  meta_desc: string | null;
  status: ContentStatus;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface PageSection {
  id: string;
  page_id: string;
  key: string;
  title: string | null;
  content: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  target_role: RoleName | null;
  is_pinned: boolean;
  expires_at: string | null;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  replied_at: string | null;
  replied_by: string | null;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  is_confirmed: boolean;
  is_active: boolean;
  deleted_at: string | null;
  subscribed_at: string;
  unsubscribed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface NavigationMenuItem {
  id: string;
  label: string;
  url: string | null;
  parent_id: string | null;
  sort_order: number;
  target: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Download {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
  category: string | null;
  sort_order: number;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string | null;
  content: string;
  avatar_url: string | null;
  rating: number | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

// ---- Academics ----

export interface AcademicYear {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Term {
  id: string;
  academic_year_id: string;
  term: TermType;
  start_date: string;
  end_date: string;
  is_current: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Programme {
  id: string;
  name: string;
  code: string;
  description: string | null;
  duration_years: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  head_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Class {
  id: string;
  name: string;
  programme_id: string;
  academic_year_id: string;
  form_level: number;
  class_teacher_id: string | null;
  capacity: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Student {
  id: string;
  student_number: string;
  user_id: string | null;
  first_name: string;
  last_name: string;
  other_names: string | null;
  gender: GenderType;
  date_of_birth: string | null;
  place_of_birth: string | null;
  nationality: string | null;
  religion: string | null;
  photo_url: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  admission_number: string | null;
  admission_date: string | null;
  programme_id: string | null;
  current_class_id: string | null;
  is_boarder: boolean;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Guardian {
  id: string;
  user_id: string | null;
  first_name: string;
  last_name: string;
  relationship: string;
  phone: string;
  email: string | null;
  address: string | null;
  occupation: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Application {
  id: string;
  application_number: string;
  first_name: string;
  last_name: string;
  other_names: string | null;
  gender: GenderType;
  date_of_birth: string | null;
  nationality: string | null;
  religion: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  previous_school: string | null;
  index_number: string | null;
  aggregate: number | null;
  programme_id: string | null;
  status: ApplicationStatus;
  reviewer_id: string | null;
  review_notes: string | null;
  applied_at: string;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface GesPostedStudent {
  id: string;
  index_number: string;
  full_name: string;
  gender: GenderType;
  programme_id: string | null;
  region: string | null;
  district: string | null;
  previous_school: string | null;
  placement_status: PlacementStatus;
  reporting_status: ReportingStatus;
  reported_at: string | null;
  student_id: string | null;
  academic_year_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

// ---- Finance ----

export interface FeeCategory {
  id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  student_id: string;
  academic_year_id: string;
  term: TermType;
  total_amount: number;
  paid_amount: number;
  balance: number; // generated column
  due_date: string | null;
  status: PaymentStatus;
  is_active: boolean;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
}

export interface Payment {
  id: string;
  invoice_id: string;
  student_id: string;
  amount: number;
  payment_method_id: string | null;
  reference: string | null;
  paid_at: string;
  recorded_by: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---- Views ----

export interface ActiveStudentView {
  id: string;
  student_number: string;
  admission_number: string | null;
  first_name: string;
  last_name: string;
  other_names: string | null;
  gender: GenderType;
  date_of_birth: string | null;
  photo_url: string | null;
  email: string | null;
  phone: string | null;
  is_boarder: boolean;
  programme: string | null;
  class: string | null;
  form_level: number | null;
}

export interface FeeBalanceView {
  invoice_id: string;
  invoice_number: string;
  student_number: string;
  student_name: string;
  academic_year: string;
  term: TermType;
  total_amount: number;
  paid_amount: number;
  balance: number;
  status: PaymentStatus;
  due_date: string | null;
}

export interface StudentResultView {
  id: string;
  score: number | null;
  grade: string | null;
  student_number: string;
  student_name: string;
  subject: string;
  subject_code: string;
  examination: string;
  academic_year: string;
  created_at: string;
}

export interface AttendanceSummaryView {
  student_number: string;
  student_name: string;
  class: string;
  academic_year: string;
  term: string;
  total_sessions: number;
  present: number;
  absent: number;
  late: number;
  attendance_pct: number | null;
}

// ---- RPC Return Types ----

export interface DashboardStatistics {
  total_students: number;
  total_staff: number;
  published_news: number;
  upcoming_events: number;
  gallery_albums: number;
  contact_messages: number;
  newsletter_subs: number;
  pending_applications: number;
}

// ---- Insert / Update helpers ----

export type NewsInsert = Omit<News, 'id' | 'created_at' | 'updated_at' | 'view_count'>;
export type NewsUpdate = Partial<NewsInsert>;
export type EventInsert = Omit<Event, 'id' | 'created_at' | 'updated_at'>;
export type EventUpdate = Partial<EventInsert>;
export type GalleryAlbumInsert = Omit<GalleryAlbum, 'id' | 'created_at' | 'updated_at'>;
export type GalleryAlbumUpdate = Partial<GalleryAlbumInsert>;
export type ContactMessageInsert = Omit<ContactMessage, 'id' | 'created_at' | 'updated_at' | 'replied_at' | 'replied_by'>;
export type ApplicationInsert = Omit<Application, 'id' | 'application_number' | 'created_at' | 'updated_at' | 'applied_at'>;
export type StudentInsert = Omit<Student, 'id' | 'student_number' | 'created_at' | 'updated_at'>;
