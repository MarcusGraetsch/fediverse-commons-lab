# Website-to-Claim-Ledger Audit

Date: 2026-12-23

## Scope

Compared the public DE/EN website templates in `web/src/fediverse/` with `docs/research/data/claim_ledger.csv`, then rechecked the linked primary sources for the visible organizational examples.

## Findings

- The site presents ten organizations with `A / SOURCE` and `C / TRANSFER` labels.
- The ledger initially covered only two of those organizations; eight source-description rows were missing.
- The missing organizations are now represented as source-level claims, with transfer, effectiveness and partnership explicitly excluded from the A-level scope.
- May First's linked page returned a browser-block response during recheck and is marked `source_unreachable_2026-12-23`.
- The ledger now contains 19 claims: 13 source-rechecked, 2 repository rules, 1 open hypothesis, 1 unresolved claim, 1 internal-only claim and 1 unreachable-source claim.

## Actions taken

- Added ledger entries for MONDRAGON, Social.coop, CoSocial, May First, Save Social, European.Social, FediHosting Foundation and Newsmast.
- Documented the `source_unreachable_*` status convention in `docs/research/data/README.md`.
- Preserved the site's distinction between source existence (`A`) and transfer interpretation (`C`).

## Validation

- CSV line count and status distribution checked.
- `git diff --check` passed.
- `npm run check` passed.
- `npm run build` passed and regenerated all three web routes.

## Open risks

- Several visible organizational descriptions remain based on self-description and are not independent effectiveness audits.
- May First requires a second source check from an accessible primary page.
- The ActivityPub source is verified as a W3C Recommendation covering client/server and server/server protocols. The official EUR-Lex publication record/PDF confirms Regulation (EU) 2022/2065, its 19 October 2022 date and title; no case-specific legal interpretation was made.

## Next steps

1. Recheck remaining source pages and document date/access status.
2. Keep legal wording qualified and avoid applying the DSA to a specific operator without a separate legal review.
3. Use the ledger as a release gate before any `working-notes` integration PR.
