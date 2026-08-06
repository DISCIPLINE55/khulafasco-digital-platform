# KHULAFASCO Digital Platform
## Al-Khulafau Arashiduun Islamic Senior High School

![AKAIS](https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260804/school-crest.png_1785824174114.png)

A production-ready school website, CMS, and management platform for **AKAIS** (Al-Khulafau Arashiduun Islamic Senior High School), Ekumfi Twa, Central Region, Ghana.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS + shadcn/ui |
| Backend | Supabase (PostgreSQL + Auth + Storage + RLS) |
| Routing | React Router v6 |
| State | React Context + Hooks |
| Icons | Lucide React |
| Notifications | Sonner |

---

## Features

### Public Website
- **Home** — Hero carousel, stats, news/events, quick access, newsletter
- **About** — School history, mission/vision, leadership
- **Academics** — Programmes, subjects, departments
- **Admissions** — Requirements, process, online application form
- **Student Life** — Activities, clubs, sports
- **Islamic Life** — Islamic programmes, prayer schedule
- **Gallery** — Photo albums with categories
- **News & Events** — Articles, events calendar
- **Contact** — Contact form, map, school info

### Admin CMS
- **Dashboard** — Live statistics (students, staff, news, events, applications)
- **News Manager** — Full CRUD with rich editor, status (draft/published)
- **Events Manager** — Full CRUD with date/time/location
- **Gallery Manager** — Album management with cover images
- **Pages Editor** — Static page content management
- **Media Library** — File uploads via Supabase Storage
- **Contact Messages** — View and manage contact form submissions
- **Settings** — Site-wide configuration

### Database (Supabase)
- **70+ tables** across CMS, Academics, Finance, Library, Hostel, Staff, Inventory
- **Row Level Security** on every table
- **8 storage buckets** (student-photos, staff-photos, gallery, media, documents, downloads, report-cards, certificates)
- **Reporting views**: active_students, fee_balances, student_results, attendance_summary, dashboard_statistics
- **Auto-generated IDs**: student numbers (AKAIS/YYYY/NNNN), application numbers (APP/YYYY/NNNNN), invoice numbers (INV/YYYY/NNNNNN)

---

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Installation

```bash
git clone https://github.com/DISCIPLINE55/khulafasco-digital-platform.git
cd khulafasco-digital-platform
pnpm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_APP_ID=app-dgk5cynstji9
VITE_SUPABASE_URL=https://cinesznlwkzdlxfwudph.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

---

## Admin Access

Navigate to `/admin/login` to access the CMS.

Create a super admin user in Supabase Auth with email/password, then update their profile `role` to `super_admin` in the `profiles` table.

---

## Database Schema

The full schema is in `supabase/migrations/`. Apply in order:

| File | Contents |
|------|----------|
| `001_extensions_enums.sql` | pgcrypto, citext, 13 ENUM types |
| `002_roles_auth_profiles.sql` | Roles, permissions, profiles, user_roles, RLS |
| `003_cms_tables.sql` | All 16 CMS tables with RLS |
| `004_admissions_students_academics.sql` | Students, classes, marks, attendance, applications |
| `005_staff_finance_library_hostel.sql` | Staff, finance, library, hostel, assets, comms |
| `006_storage_buckets.sql` | 8 storage buckets + storage policies |
| `007_views_functions.sql` | Reporting views + dashboard RPC function |
| `008_seed_data.sql` | Seed: roles, programmes, departments, categories, FAQs |

---

## School Information

- **Full Name**: Al-Khulafau Arashiduun Islamic Senior High School
- **Short Name**: AKAIS / KHULAFASCO
- **GES Code**: 0030311
- **Category**: F
- **Location**: Ekumfi Twa, Ekumfi District, Central Region, Ghana
- **Motto**: *Rabbi Zidni Ilman* — "O Lord, increase me in knowledge" (Quran 20:114)

---

## License

© 2026 Al-Khulafau Arashiduun Islamic Senior High School. All rights reserved.
