# Security Policy

TaskMint Lab JB takes security reports seriously.

## Supported versions

Security fixes are currently considered for the latest code on the `main` branch. No separate release/support matrix is published yet.

## Reporting a vulnerability

**Do not disclose an unpatched vulnerability in a public issue, discussion, pull request, or social post.**

Use GitHub's private vulnerability reporting feature for this repository (Security tab → Report a vulnerability). Include:
- A concise description of the affected component and potential impact.
- Reproduction steps or a proof of concept that does not access other people's data.
- The affected commit or version, if known.
- Any practical mitigation you have identified.

If private vulnerability reporting is unavailable, contact the repository owner privately through the GitHub profile. Do not include real user data, passwords, access tokens, or production credentials in a report.

Please allow the maintainer reasonable time to investigate and prepare a fix before public disclosure. There is no bug-bounty or guaranteed response-time programme at this time.

## Secret-handling expectations

- Never commit `.env`, `.env.local`, production credentials, private keys, or database passwords.
- Keep future server credentials on the server only.
- Never place privileged keys in a `NEXT_PUBLIC_*` variable.
- If a credential is exposed, revoke or rotate it at the provider immediately. Removing it from a later commit does not remove it from Git history.

## Current project scope

MintQA Phase 1 does not implement authentication, database access, website scans, AI analysis, billing, or background workers. Do not treat the illustrative dashboard artwork as test output or send it real credentials.
