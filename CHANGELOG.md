# Changelog

All notable changes to the KHULAFASCO Digital Platform are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] — 2026-08-03 · Phase 1 Release

### Added
- Full public website: Home, About, Academics, Admissions, Student Life, Islamic Life, Gallery, News, Events, Contact (11 pages)
- Admin CMS: Dashboard, News CRUD, Events CRUD, Gallery CRUD, Pages, Media Library, Users, Settings (10 admin pages)
- Real Supabase Auth (email/password) replacing mock credentials
- CMSContext fully wired to Supabase (news, events, gallery, contact, newsletter)
- Repository pattern: `src/repositories/` (Auth, News, Events, Gallery, Settings, Application, Media)
- Service layer: `src/services/` (AuthService, NewsService, GalleryService, MediaService, NotificationService, ApplicationService)
- Error boundaries with friendly fallback UI
- Loading skeleton components for all async data sections
- Empty-state components for news, gallery, events
- SEO: PageMeta with Open Graph + Twitter Card on all 11 public pages
- `sitemap.xml` and `robots.txt` at public root
- `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `.env.example`
- Git Flow branches: `main`, `develop`; tag `v1.0.0-phase1`
- Supabase backend: 70 tables, 4 views, 8 custom functions, 8 storage buckets, RLS on all tables
- Sample seed data: 6 news articles + 6 events seeded in Supabase

### Changed
- Default branch renamed `master` → `main`
- `AuthContext.tsx` error messages translated to English
- `database.types.ts` moved to `src/types/database.ts` (single canonical source)
- All `console.error` / `console.log` statements removed from production code

### Removed
- `SamplePage.tsx` (dead scaffold)
- `AuthContext.tsx` removed (superseded by CMSContext Supabase Auth)
- Mock localStorage-backed auth

---

## [0.9.0] — 2026-08-02 · Backend Migration

### Added
- Migrated to KHULAFASCO Supabase project `cinesznlwkzdlxfwudph`
- All 8 database migrations applied (extensions, roles, CMS, academics, finance/staff, storage, views/functions, seed)
- TypeScript database types generated at `src/types/database.types.ts`

---

## [0.1.0] — 2026-07-31 · Phase 1 Initial Build

### Added
- Project scaffolded with React + TypeScript + Vite + Tailwind CSS + shadcn/ui
- Design system: school green (#0E683C) + maroon (#800020) + Montserrat font
- All 11 public pages and 10 admin pages built
- CMSContext with localStorage-backed mock data
- Supabase client configured
