# Codex handoff — Fedora/Ubuntu VM / 40C3

**Repository:** https://github.com/MarcusGraetsch/fediverse-commons-lab

**Publication target:** https://github.com/MarcusGraetsch/working-notes (existing Eleventy/11ty, deployed separately to IONOS). Do not alter unrelated site or deployment timers.

## First read

- `README.md`
- `docs/research/CONTEXT.md`
- `docs/research/PUBLICATION_AND_PRIVACY.md`
- `congress/40c3/SESSION.md`
- `web/src/fediverse/` and `web/src/css/fediverse-commons.css`

This repository started from a reviewed text-only draft. A larger offline **40C3 Congress Kit ZIP** with PPTX/PDF/DOCX, UI prototypes, original research atlas and build scripts was generated separately on 2026-12-23. **It is not automatically on the VM.** Transfer the ZIP through a user-controlled secure channel if it is needed; do not pretend to have it. Run `ops/import_40c3_kit.sh /path/to/fediverse_congress_40c3_2026-12-23.zip` locally and inspect the resulting diff before staging. The importer intentionally excludes the research workbook, any raw responses, contact data and auto-deployment.

## Main tasks (in order)

1. `git clone https://github.com/MarcusGraetsch/fediverse-commons-lab.git`, inspect the pending research-kit PR and work on **feature branches**, not `main`.
2. Run Markdown/URL/HTML/CSS checks, review legal and sourcing claims, build a source-claim ledger with dates and evidence classes.
3. When ZIP is transferred, import selected public Congress assets under `congress/40c3/kit/` and review binary provenance/licenses; do **not** automatically add the operator atlas.
4. In `working-notes`, create a separate branch `feat/fediverse-commons`. Copy the pages from `web/src/fediverse/` into `src/fediverse/` and the stylesheet into `src/css/fediverse-commons.css`. Check the actual Eleventy configuration and the final routes; `npm install && npm run build`.
5. Add accessible local-only interview tool as a **separate, reviewed** page if appropriate. It must export a file on the user's own machine; no network submission by default. Explicit warning that notes may contain personal data, and no raw data in Git.
6. Treat survey as **questionnaire/schema only** until controller, privacy notice, retention, EU-hosting/processing roles, rate limiting, backup and security review are complete. Compare Nextcloud Forms and LimeSurvey before any custom backend.
7. Test responsive layout, color contrast, keyboard use, CSP/no third-party calls, link health, localization and empty-state behavior. Publish screenshots in PR, not sensitive logs.
8. Build reusable ingestion pipeline for research: `organizations`, `instances`, `relationships`, `sources`, `claims`, `findings`. Keep source timestamps, evidence levels A/B/C/D and review status. **No publication of private addresses or raw interviews.**
9. Make a separate pull request to `working-notes` for website changes. **No production deployment without explicit review.**
10. Document operating cost, rollback, migration from the ZIP and open blockers.

## Quality gates

- `npm run build` succeeds in existing working-notes without affecting unrelated sections.
- Language versions render correctly with semantic headings and mobile layout.
- Every public factual claim has a traceable source; hypothetical figures are labeled.
- No tracking scripts, external fonts or third-party CAPTCHA.
- No keys, private messages, user handles or raw interview notes in Git.
- No claim the Congress event has been registered until the Hub shows a verified session.
- Any proposed legal characterization is flagged for qualified review.
- Changes are supplied via PR, with a checklist and documented rollback.

## Good first deliverable

One reviewed PR in this repo containing the public Congress artifacts and source register, and one **separate** draft PR in working-notes showing DE/EN pages on staging. Invite operators and moderators to challenge the framing. Do not write a cooperative charter or business case as a settled conclusion.
