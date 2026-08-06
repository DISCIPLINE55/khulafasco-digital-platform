# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x (Phase 1) | ✅ Active |
| < 1.0 | ❌ Not supported |

---

## Reporting a Vulnerability

**Do NOT open a public GitHub issue for security vulnerabilities.**

Please report security issues privately:

- **Email**: info@akais.edu.gh
- **Subject**: `[SECURITY] KHULAFASCO — <brief description>`
- **Response time**: Within 48 hours

Include:
1. Description of the vulnerability
2. Steps to reproduce
3. Potential impact
4. Suggested fix (optional)

---

## Security Architecture

### Authentication
- Supabase Auth (email/password) with JWT sessions
- Sessions persisted client-side and auto-refreshed
- Admin routes protected by `AdminGuard` — unauthenticated users redirected to `/admin/login`
- Password reset handled via Supabase Auth email flow

### Database
- Row-Level Security (RLS) enabled on **all 70 tables**
- `is_super_admin()` and `is_staff()` SECURITY DEFINER helper functions prevent privilege escalation
- Read-only public access for published CMS content; write access requires authentication
- No direct client-side access to private tables (students, finance, staff)

### Storage
- `certificates`, `documents`, `report-cards` buckets: **private** (authenticated access only)
- `gallery`, `media`, `downloads`, `student-photos`, `staff-photos`: public read; authenticated write
- No unauthenticated uploads permitted on any bucket

### Environment Secrets
- All secrets stored in `.env` (never committed — listed in `.gitignore`)
- Only `VITE_SUPABASE_ANON_KEY` is client-visible (safe by design — RLS enforces access)
- Service role key is **never** exposed to the frontend

### Best Practices Applied
- No `any` TypeScript casts in database queries
- Input validated before all Supabase inserts
- Slug sanitisation before database writes
- Soft-delete (`is_active = false`, `deleted_at`) instead of hard deletes
