# MintQA

**Test smarter. Ship better.** MintQA is an AI-powered website testing and quality assurance product by **TaskMint Lab JB**.

## Current project status

This repository currently contains the **Phase 1 foundation**: a responsive public site, design system, navigation shells, configuration validation, and a health endpoint.

> Authentication, database access, website scans, AI analysis, billing, and background workers are not implemented in Phase 1. The dashboard preview artwork is illustrative—not test output. No scan is run and no test data is generated.

MintQA's public code and project documentation describe the current foundation, not a promise that future product capabilities are already available.

## Parent company

**TaskMint Lab JB** builds AI-powered products, SaaS platforms, intelligent automation and digital solutions. MintQA remains a separate product name under the TaskMint Lab JB portfolio.

## Requirements

- Node.js 20.9 or later
- npm 10 or later (or a compatible npm release)

## Install and run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Public routes included:

- `/` — landing page
- `/login` — login shell (disabled until authentication is implemented)
- `/signup` — signup shell (disabled until authentication is implemented)
- `/pricing` — pricing preview (no billing)
- `/docs` — product and implementation notes
- `/api/health` — application configuration health check

## Configuration

Phase 1 requires no credentials or external services. Copy `.env.example` to `.env.local` for local development; optional Supabase URL and anon-key placeholders are included for future work. Configure both values together or leave both blank. The health endpoint validates their pairing and URL format, but does not connect to Supabase or validate that the key is active.

Do not put service-role keys, AI provider keys, database passwords, or other server secrets in `NEXT_PUBLIC_*` variables. Those integrations are outside Phase 1.

## Scripts

```bash
npm run dev       # local development server
npm run lint      # ESLint
npm run typecheck # TypeScript checks
npm run build     # production build
npm start         # serve the production build
```

There is no dedicated automated test script in the Phase 1 package.

## Design and code organization

- `src/app/` — App Router routes, shared root layout, and API route
- `src/components/` — reusable brand, layout, and UI components
- `src/lib/` — server-side configuration validation
- `src/app/globals.css` — Tailwind CSS v4 import and MintQA design tokens

The interface uses a restrained mint-and-neutral palette, system font fallbacks, semantic landmarks, focus-visible styling, responsive navigation, and reusable button, section-heading, container, and logo components.

## Health endpoint

`GET /api/health` returns a minimal status document with HTTP `200` when optional environment configuration is valid, or `503` when it is incomplete/invalid. It never returns environment values. This endpoint is a basic process/configuration check, not a dependency readiness check.

## Not yet included

- Authentication or account creation
- Dashboard and persisted projects/test history
- Playwright/Lighthouse/axe-core execution
- SSRF-protected testing workers
- AI analysis
- Supabase schema or policies
- Subscription management and payment processing

These require additional phases and, for integrations, service credentials and worker infrastructure. No deployment has been configured.

## Contributing and security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Read [SECURITY.md](SECURITY.md) to report a vulnerability privately.
- This project is licensed under the [MIT License](LICENSE).
