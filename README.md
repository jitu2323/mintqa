# MintQA

**Test smarter. Ship better.** MintQA is an AI-powered website testing and quality assurance product by **TaskMint Lab JB**.

## Current project status

MintQA is in active development. The Phase 2 implementation is prepared on the `phase-2-auth-projects` branch; it is **not production-ready until a dedicated Supabase project is configured, the migration is applied, CI passes, and the deployed auth flow is tested**.

Phase 2 adds:
- Supabase Auth using cookie-based SSR sessions and email/password sign-in
- A user-owned projects table with Row Level Security
- Create, rename, update website URL, and delete project flows
- Server-side user verification and ownership-scoped database operations

Website scanning, test execution, AI analysis, billing, and background workers are **not implemented**. The dashboard does not claim to have run tests or generated scan results.

## Requirements

- Node.js 22 or later
- npm 10 or later
- A dedicated Supabase project for MintQA

## Install and run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase setup

1. Create a **separate Supabase project for MintQA**. Do not reuse the JITU-AI project.
2. Copy the project URL and publishable key into `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Apply the SQL migration in `supabase/migrations/` to the MintQA database.
4. In Supabase Auth settings, set the Site URL to your local or deployed MintQA origin and add the matching redirect URL ending in `/auth/callback`.
5. For production email delivery, configure an SMTP provider and test confirmation emails. The default email service may have restrictive sending limits.
6. Add the same two public values to the hosting provider's environment variables, then redeploy.

The migration explicitly grants the authenticated role access to the projects table and enables owner-scoped RLS policies. New Supabase projects do not automatically expose newly created public tables through the Data API; do not remove the explicit grants or RLS policies.

**Never add a service-role key or secret API key to a `NEXT_PUBLIC_*` variable or commit it to Git.** The application uses only the publishable key in its browser/server SSR clients.

## Routes

- `/` — public landing page
- `/login` — email/password sign-in
- `/signup` — account creation with email confirmation
- `/auth/callback` — exchanges the email confirmation code for a session
- `/dashboard` — authenticated project workspace
- `/pricing` — pricing preview; no billing
- `/docs` — product and implementation notes
- `/api/health` — application configuration health check

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

## Security boundaries

- Supabase sessions use secure server-managed cookies through `@supabase/ssr`.
- Protected dashboard data is loaded on the server after verifying the user.
- Every project query is constrained by the authenticated user; RLS independently enforces ownership.
- User-editable metadata is not used for authorization.
- The website URL is stored only. **MintQA does not fetch or scan it in Phase 2.** SSRF protections and isolated scan workers are required before any scan feature is added.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for the phase-by-phase product plan.

## Contributing and security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Read [SECURITY.md](SECURITY.md) to report a vulnerability privately.
- This project is licensed under the [MIT License](LICENSE).
