# Contributing to KHULAFASCO Digital Platform

Thank you for your interest in contributing. Please read this guide before opening issues or pull requests.

---

## Git Workflow

We follow **Git Flow**:

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code only. Protected. |
| `develop` | Integration branch for completed features. |
| `feature/*` | New features (`feature/student-portal`) |
| `bugfix/*` | Bug fixes targeting `develop` |
| `hotfix/*` | Critical fixes targeting `main` directly |
| `release/*` | Release preparation (`release/v1.1.0`) |

### Starting a Feature
```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
# ... make changes ...
git push origin feature/your-feature-name
# Open PR → develop
```

### Hotfix
```bash
git checkout main
git pull origin main
git checkout -b hotfix/fix-description
# ... fix ...
git push origin hotfix/fix-description
# Open PR → main  (also merge back into develop)
```

---

## Commit Convention

We use **Conventional Commits** (`type(scope): description`):

| Type | When to use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `chore` | Build process, tooling, deps |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Code restructuring, no behavior change |
| `test` | Adding/updating tests |
| `perf` | Performance improvement |
| `ci` | CI/CD configuration |

Examples:
```
feat(auth): add password reset flow
fix(news): correct slug generation for Arabic titles
chore(deps): upgrade @supabase/supabase-js to 2.103.1
docs: add deployment guide to README
```

---

## Code Standards

- **TypeScript**: strict mode, no `any`, use generated `Database` types from `src/types/database.ts`
- **Lint**: `npm run lint` must pass with zero warnings before opening a PR
- **Components**: shadcn/ui first; custom components only when no equivalent exists
- **Styling**: semantic Tailwind tokens only (`bg-primary`, `text-foreground`) — no raw color classes
- **No console.log**: remove all debug statements before committing
- **Repositories**: all Supabase queries go in `src/repositories/` — never in components
- **Services**: business logic goes in `src/services/` — never in components

---

## Environment Setup

```bash
git clone https://github.com/DISCIPLINE55/khulafasco-digital-platform.git
cd khulafasco-digital-platform
pnpm install
cp .env.example .env
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run lint  # verify setup
```

---

## Questions

Open a GitHub Discussion or email the maintainer at info@akais.edu.gh.
