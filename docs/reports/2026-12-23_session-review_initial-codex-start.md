# Initial Codex Start Review — Fediverse Commons Lab

Date: 2026-12-23

## Scope

Initial reading of `CODEX_START_HERE.md`, the feature-branch handoff, repository README, research context, publication/privacy rules, session proposal, web structure and original-assets manifest.

## Findings

- Work belongs on `feat/40c3-research-kit`; `main` remains untouched.
- The repository combines reviewed public research, 40C3 reference artifacts and a standalone bilingual Eleventy prototype.
- `working-notes` is a separate publication target and must receive a separate reviewed pull request.
- The research is explicitly work in progress. Evidence classes A/B/C/D and source timestamps are required for substantial claims.
- Raw interviews, private data, credentials, unreviewed operator inventories and raw survey responses must not enter Git.
- The survey remains a questionnaire/schema prototype until legal, privacy, security, hosting and operational gates are approved.
- The proposed 40C3 session is not booked and must not be described as confirmed.

## Actions taken

- Created and checked out local branch `feat/40c3-research-kit`, tracking `origin/feat/40c3-research-kit`.
- No project source files or original reference assets were modified.

## Validation

- Repository status was clean before the branch switch.
- Read the required handoff and context documents.
- Confirmed the web package uses Eleventy 2.0.1 and exposes `npm run check` and `npm run build`.
- Verified all 30 files listed in `ORIGINAL_ASSETS.md`; every SHA-256 checksum returned `OK`.
- `npm run check` passed.
- `npm run build` passed and generated the DE, EN and local interview routes.
- `npm audit --omit=dev` reported no production vulnerabilities.
- Full `npm audit` reported seven high-severity vulnerabilities in build-time Eleventy dependencies (`domutils`/`htmlparser2` and `linkify-it`/`markdown-it`). Automatic remediation would upgrade Eleventy to 3.2.0 with a breaking-change warning, so no automatic fix was applied.
- Static route assertions confirmed all three built routes and four role buttons in both language versions.
- Confirmed reduced-motion CSS and absence of client-side network, cookie or browser-storage APIs.
- Chromium headless execution was unavailable because the VM's Snap wrapper refuses root execution; browser-level interaction remains unverified.
- Added `docs/research/data/claim_ledger.csv` with 11 claims and explicit provenance, counterarguments, verification scope and review status.
- Rechecked six external source URLs: CCC event date, Fediverse Assembly, Self-organized Sessions, 40C3 Styleguide, IFTAS and CHATONS. The May First page returned a browser-block response and was not treated as verified.

## Open risks

- The seven high-severity build-time dependency findings require a deliberate Eleventy upgrade decision and regression test.
- The working-notes integration has not been inspected or changed.
- Browser-level accessibility, localization and offline-only interview export behavior still need manual verification.

## Next steps

1. Qualitatively review all 30 original assets for clipping, fonts, metadata, claims and individual attribution.
2. Inspect the built routes and manually test the four visitor flows, accessibility and offline-only interview export.
3. Recheck the source URLs in `docs/research/data/claim_ledger.csv` and expand the ledger only with reviewed claims.
4. Decide separately whether and how to upgrade the vulnerable build-time dependencies.
5. Only after review, prepare any separate `working-notes` branch/PR without deploying.
