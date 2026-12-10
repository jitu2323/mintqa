# MintQA roadmap

MintQA is **not ready for production use**. The current public repository is a Phase 1 foundation only. The roadmap below is directional; an item is complete only after implementation, tests, and documentation are merged.

## Current state — Phase 1 foundation
- Responsive public site and shared UI components
- Login and signup presentation shells (not functional authentication)
- Pricing preview (no billing)
- Environment configuration validation
- Basic health endpoint
- CI checks for lint, TypeScript, and production build

There is currently no website scan execution, persisted project history, real test report, authentication, billing, or background worker. Illustrative dashboard UI must not be treated as scan output.

## Planned phases

### Phase 2 — Accounts and project persistence
- Implement authentication and secure session handling
- Add database schema, access policies, and migrations
- Create and manage user-owned projects
- Add automated tests for authorization and data isolation

### Phase 3 — Safe scan orchestration
- Define supported scan targets and explicit user authorization
- Build isolated scan workers and job lifecycle management
- Add SSRF protections, DNS/IP revalidation, redirect controls, timeouts, and resource limits
- Add queueing, cancellation, retry, and audit events
- Test against private, loopback, link-local, and rebinding targets

### Phase 4 — Real test execution and reports
- Integrate selected engines such as Playwright, Lighthouse, and axe-core
- Normalize findings with severity, evidence, and reproducible context
- Persist scan history and generate downloadable reports
- Clearly distinguish failed scans from clean scans

### Phase 5 — AI-assisted analysis
- Add optional AI summaries and prioritized remediation guidance
- Keep raw test evidence separate from model-generated suggestions
- Add provider controls, usage limits, and privacy disclosures

### Phase 6 — Billing and production operations
- Add subscription and payment flows only after usage metering is reliable
- Add monitoring, backups, incident response, retention controls, and operational runbooks
- Complete security review and production-readiness testing

## Contribution guidance
Please open an issue before large architectural changes. Security reports must follow [SECURITY.md](SECURITY.md). Do not submit credentials, real customer URLs without permission, or private scan data.
