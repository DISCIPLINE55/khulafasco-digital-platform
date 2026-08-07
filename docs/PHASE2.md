# KHULAFASCO Digital Platform — Phase 2 Roadmap

> **Status**: Phase 1 complete and Vercel-ready. Phase 2 modules are planned below.
> Do NOT begin implementation until Phase 1 is confirmed deployed and stable on Vercel.

---

## Architecture Boundaries

```
src/
├── pages/
│   ├── admin/              ← Phase 1 (CMS admin)
│   └── portal/             ← Phase 2 (role-specific portals — NEW)
├── modules/                ← Phase 2 domain modules (NEW)
│   ├── students/
│   ├── teachers/
│   ├── admissions/
│   ├── academics/
│   ├── finance/
│   └── communication/
├── repositories/           ← Phase 1 + Phase 2 shared
├── services/               ← Phase 1 + Phase 2 shared
└── contexts/               ← Phase 1 + Phase 2 shared
```

Each Phase 2 module follows the same layered pattern:
```
modules/<domain>/
├── components/    ← UI components for this domain
├── pages/         ← Routed page components
├── repository.ts  ← Supabase data access
└── service.ts     ← Business logic
```

---

## Phase 2A — Core Academic Management

**Scope**: Master data for people, places, and academic structure.

| Entity | Description |
|---|---|
| Students | Profiles, enrolment, class assignment, status |
| Teachers | Profiles, subject assignments, class teacher |
| Staff | Administrative and support staff |
| Departments | Academic departments (Science, Arts, etc.) |
| Programmes | SHS programmes (General Science, Business, etc.) |
| Classes / Forms | Year groups and class sections (Form 1A, etc.) |
| Subjects | Course catalogue with department links |
| Academic Years | Academic calendar years |
| Terms | Term 1 / 2 / 3 per academic year |

**Database tables already provisioned**: `students`, `staff`, `departments`, `programmes`, `classes`, `subjects`, `academic_years`, `terms` (created in Phase 1 migrations).

---

## Phase 2B — Admissions

**Scope**: End-to-end admissions workflow for new and GES-posted students.

| Entity | Description |
|---|---|
| Applications | Online admission application form + documents |
| GES Posted Students | Bulk import of CSSPS-placed students |
| Student Registration | Convert application/GES record → enrolled student |
| Admission Workflow | Status pipeline: Applied → Shortlisted → Admitted → Registered |
| Application Documents | BECE result slip, birth certificate, passport photo |
| Admission Status | Enum-driven status with history log |

**Existing**: `AdmissionsPage.tsx` submits to `contact_messages` as a temporary bridge. Phase 2B replaces this with a dedicated `applications` table flow.

---

## Phase 2C — Academic Operations

**Scope**: Day-to-day academic management.

| Entity | Description |
|---|---|
| Attendance | Daily/period attendance per student per class |
| Assessments | Class tests, mid-terms, end-of-terms |
| Examinations | Formal exam scheduling and seating |
| Marks / Scores | Grade entry per student per subject per assessment |
| Report Cards | End-of-term academic report generation |
| Results | Aggregated results per term and academic year |

---

## Phase 2D — Finance

**Scope**: School fees and financial management.

| Entity | Description |
|---|---|
| Fee Structures | Fee categories per class/programme/term |
| Invoices | Per-student billing per term |
| Payments | Payment records (cash, mobile money, bank) |
| Balances | Outstanding balance tracking |
| Scholarships | Scholarship/bursary records and adjustments |
| Financial Reports | Term collection summaries, outstanding debtors |

**Database tables already provisioned**: `fee_categories`, `payment_methods` (seeded in Phase 1).

---

## Phase 2E — Portals

**Scope**: Role-specific dashboards for each user type.

| Portal | Users | Key Features |
|---|---|---|
| Student Portal | Students | Results, timetable, attendance, fee balance |
| Parent Portal | Parents/Guardians | Child's results, attendance, fee balance, notifications |
| Teacher Portal | Teachers | Attendance entry, mark entry, class lists |
| Admin Portal | Admin Staff | All modules, reports, user management |

**Authentication**: All portals use Supabase Auth with Row Level Security. Role is stored in `profiles.role` (already provisioned).

---

## Phase 2F — Communication

**Scope**: Internal and external communication tools.

| Feature | Description |
|---|---|
| Announcements | School-wide and class-specific announcements |
| Notifications | In-app notification centre per user |
| Email | Transactional email via Supabase Edge Functions + Resend/SendGrid |
| SMS | Bulk SMS via Hubtel/Wigal API (Ghana) for parents |

---

## Implementation Order (Recommended)

```
Phase 2A  →  Phase 2B  →  Phase 2C
    ↓              ↓
Phase 2D      Phase 2E
    ↓
Phase 2F
```

Start with 2A (master data) since all other modules depend on it.
Start 2B immediately after 2A since it feeds 2A student records.

---

## Environment Variables Required for Phase 2

```env
# Email (Resend)
RESEND_API_KEY=

# SMS (Hubtel — Ghana)
HUBTEL_CLIENT_ID=
HUBTEL_CLIENT_SECRET=
HUBTEL_SENDER_ID=KHULAFASCO

# Storage (already configured in Phase 1)
# VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY carry over
```

---

## Supabase Edge Functions Required for Phase 2

| Function | Purpose |
|---|---|
| `send-email` | Transactional email via Resend |
| `send-sms` | SMS via Hubtel API |
| `generate-report-card` | PDF report card generation per student |
| `calculate-results` | Aggregate marks → grades → position |
| `admission-notification` | Notify applicants of status changes |

---

## Security Notes for Phase 2

- All Phase 2 tables must have RLS enabled before data entry begins.
- Parent/Student portals must use **anon key + JWT** — never service key on client.
- Document uploads go to the existing `documents` Supabase Storage bucket.
- Financial records require `finance_officer` role — add to `profiles.role` enum.
- SMS/Email functions run server-side only (Edge Functions) — credentials never on client.

---

*Prepared: 2026-08-03 | Version: Phase 2 Roadmap v1.0*
