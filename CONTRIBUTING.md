# Contributing to MintQA

Thanks for considering a contribution. MintQA is an AI-powered website testing and quality-assurance product by TaskMint Lab JB.

## Project scope

The current repository contains the Phase 1 foundation: a responsive public site, design system, navigation shells, configuration validation, and a health endpoint.

Authentication, database persistence, website scans, Playwright/Lighthouse/axe-core execution, AI analysis, billing, and background workers are not implemented in Phase 1. Please do not submit documentation or UI changes that imply these features already work.

## Before you start

1. Check existing issues and pull requests for related work.
2. Open an issue before a large feature or architectural change.
3. Keep pull requests focused and explain the problem, solution, and user-visible impact.
4. Never commit credentials, private keys, personal data, or production configuration.

## Local development

Requirements: Node.js 20.9 or later and npm 10 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Phase 1 requires no credentials or external services. The Supabase variables in `.env.example` are optional placeholders for future work; the current app does not connect to Supabase.

## Checks

Run:

```bash
npm run lint
npm run typecheck
npm run build
```

There is no dedicated automated test script in the current Phase 1 package. Include clear manual verification steps in your pull request and add tests when introducing behavior that can be tested.

## Pull request expectations

- Link the issue or describe the problem being addressed.
- Include steps to reproduce and verify a fix.
- Include screenshots for meaningful UI changes, without private data.
- Update documentation when behavior or setup changes.
- Keep the health endpoint free of secrets and environment-value output.
- Keep future privileged credentials server-side; never expose them through `NEXT_PUBLIC_*`.

## Code of collaboration

Be respectful and constructive in issues and reviews. Focus feedback on the code and its behavior.
