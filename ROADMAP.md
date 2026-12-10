# MintQA roadmap

MintQA is **not ready for production use**. A phase is complete only after implementation, automated tests, deployment configuration, and verification are finished.

## Phase 1 — Foundation

- Responsive public site and shared UI components
- Public docs, pricing preview, and health endpoint
- CI for lint, TypeScript, and production build

## Phase 2 — Accounts and project persistence

Implementation prepared on the `phase-2-auth-projects` branch:
- Supabase email/password sign-up and sign-in with email confirmation
- Cookie-based SSR session refresh
- Server-verified access to the dashboard
- User-owned projects table with explicit grants and owner-scoped RLS
- Create, edit, and delete project actions
- Separate backend requirement documented

**Not yet verified / still required:** create a dedicated MintQA Supabase project, apply the migration, configure Auth redirect URLs and SMTP, set hosting environment variables, run CI, and test account/project isolation using two separate users. Until these are done, authentication and persistence are not live.

## Phase 3 — Safe scan orchestration

- Define supported scan targets and explicit user authorization
- Build isolated scan workers and job lifecycle management
- Add SSRF protections, DNS/IP revalidation, redirect controls, timeouts, and resource limits
- Add queueing, cancellation, retry, and audit events
- Test against private, loopback, link-local, and rebinding targets

## Phase 4 — Real test execution and reports

- Integrate selected engines such as Playwright, Lighthouse, and axe-core
- Normalize findings with severity, evidence, and reproducible context
- Persist scan history and generate downloadable reports
- Clearly distinguish failed scans from clean scans

## Phase 5 — AI-assisted analysis

- Add optional AI summaries and prioritized remediation guidance
- Keep raw test evidence separate from model-generated suggestions
- Add provider controls, usage limits, and privacy disclosures

## Phase 6 — Billing and production operations

- Add subscription and payment flows only after usage metering is reliable
- Add monitoring, backups, incident response, retention controls, and operational runbooks
- Complete independent security review and production-readiness testing

## Contribution guidance

Please open an issue before large architectural changes. Security reports must follow [SECURITY.md](SECURITY.md). Do not submit credentials, real customer URLs without permission, or private scan data.
