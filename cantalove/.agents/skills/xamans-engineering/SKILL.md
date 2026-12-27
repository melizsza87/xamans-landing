---
name: xamans-engineering
description: Use for Cantalove features, bug fixes, code reviews, security or release readiness. Apply test-first evidence, independent review and fail-closed release gates.
---

# XAMANS Engineering

This repository-local skill is a narrow, non-executable adaptation of ECC's public MIT-licensed workflow. It does not enable upstream commands, hooks, MCPs or third-party agents. Respect nearby AGENTS.md and approved scope first.

## Work protocol
- Identify the specific acceptance criteria, affected data/routes, risks, rollback and exact candidate. Create a task branch; do not write to production.
- Read the existing package scripts; use the project's reviewed runners. Put an actual failing regression test before modifying behavior; confirm the intended failure and record the checkpoint. Apply the smallest fix, repeat the identical test and record the passing checkpoint.
- Re-run lint, typecheck, suite, build and E2E as relevant. Capture real counts and exit codes. If dependencies/environment are missing, mark the checks pending. Do not claim coverage without measured coverage or successful integration from mocks.
- Review ownership checks, auth/session lifecycle, CORS/CSRF, storage isolation, secret exposure, injection, external URL allowlists, signature verification, currency/amount, duplicate jobs and fail-closed errors. Record findings and independent review; do not print secret values.
- For E2E verify environment identity, account isolation and provider mode before mutations. Prefer loopback synthetic fixtures; real provider tests need a dedicated approved sandbox, synthetic content and spend limit, and must never use live payment.
- Use npm run test:engineering and npm run check:release -- --validate. For release, run npm run check:release -- --release <candidate SHA> and separately inspect each evidence reference. A failed release check is not permission to alter the evidence.
- Every checkpoint must record changed files, test evidence, remaining blockers, and next concrete action. No production deploy or expansion to another market without separately authorized scope.

## Provenance reviewed (27 Dec 2026)
Upstream: https://github.com/affaan-m/ECC (MIT).
- TDD: skills/tdd-workflow/SKILL.md, blob 1ae6c43cd718b57fca7827058b34ffb768238772
- E2E: skills/e2e-testing/SKILL.md, blob 66e9370d8016974c35538c2caa3758dd3519172d
- Review: agents/security-reviewer.md, blob 2270b6d9157bd7fdb84504a49f46fa6e59eb086f
Adapted protocol only; no upstream executable content copied or executed.
