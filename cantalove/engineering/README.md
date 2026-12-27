# XAMANS Engineering System — Cantalove pilot v0.1

Scope: Cantalove only; candidate branch; no deployment, external provider calls, credentials, production data, real payments or changes to XAMANS root landing. This pilot adopts the plan/test/review/verify workflow documented by ECC (https://github.com/affaan-m/ECC); no plugin, executable third-party hooks, or MCPs installed yet.

## Workflow for agents and reviewers

1. Document requirements, affected routes, threat model and rollback.
2. Write tests that reproduce failures before implementation. Use synthetic fixtures.
3. Implement minimum changes; preserve existing Next.js agent rules.
4. Run lint, typecheck, unit tests, production build, browser quality checks and dependency audit for the exact candidate.
5. Review from a separate context (human or independently scoped reviewer); record findings and corrective commits. Never self-approve.
6. Run sandbox integration tests only using dedicated authorized credentials, explicit spending ceilings and test identities. No live charges.
7. Record release evidence and obtain independent legal/owner approvals. The agent cannot claim readiness on simulated transactions.
8. Release is an explicit human decision after checks. No automatic production deployment.

## Run locally without dependencies

From Cantalove root:

```sh
node --test engineering/release-gate.test.mjs
node engineering/release-gate.mjs --validate
node engineering/release-gate.mjs --release <40-character candidate application commit SHA>
```

Validation exits 0 for a well-formed manifest even if pending. Release exits 1 for NO GO, 2 for malformed data. The candidate SHA identifies the application revision actually tested; evidence-only documentation commits may be separate and must not change app code. If app code changes, invalidate/retest evidence. Each passed gate requires a matching candidate SHA, reviewer, date, evidence reference and expected mode. Use accessible immutable filenames/URLs or commit refs; no credentials, sensitive data or simulated proof. Reviewers must independently inspect references, identity, dates and authenticity: this tool checks metadata only, not authenticity or access. CI/branch protection and deployment authorization are not configured by this tool.

The manifest deliberately starts with 14 pending gates. Historic Oct 26 evidence is a useful baseline, not verification for a new candidate. All tests in the gate test file are synthetic (including the test of the GO code path). The current real manifest must remain NO GO until independently substantiated.

## ECC intake (next step)
Review official upstream release and integrity in a disposable workspace using a minimal, read-only configuration. Select planning, TDD, review, security and E2E skills. No global configuration changes, uncontrolled hooks, external MCPs or broad GitHub App permissions. AgentShield is a supplementary agent-config audit, not an application security certification. Measure time, cost and defect yield against current workflow.

## Markets
Mexico is the intended initial market; US/EU expansion needs documented legal assessment and explicit scope. Legal reviewers must determine obligations and approve applicable terms, privacy, consumer rights and intellectual-property licensing before any market activation. A green metadata check never substitutes their review.
