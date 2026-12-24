# START HERE — Codex on the VM

**Original 40C3 material is now on `main`** at [`congress/40c3/originals/`](congress/40c3/originals/): 30 byte-verified files, including real **PPTX, PDFs, DOCX, Markdown, HTML, generators and survey drafts**. [SHA-256 manifest](congress/40c3/ORIGINAL_ASSETS.md) is available.

The original `data/research_atlas_v6_snapshot.xlsx` is **intentionally not committed** to this public repository; it may contain private-person / Impressum details. The curated public research is in the feature branch.

## First commands on the VM

```bash
git clone https://github.com/MarcusGraetsch/fediverse-commons-lab.git
cd fediverse-commons-lab

# Inspect original assets available on main:
ls congress/40c3/originals/{slides,docs,ops}

# Work on the improved research, bilingual site, interview form and Congress kit:
git switch main
cat ops/CODEX_HANDOFF.md
```

The research/site work is merged into `main`. The public website is live at [`working-notes.org/fediverse`](https://www.working-notes.org/fediverse/). The questionnaire is still not a data-collecting service. Review texts in both German and English, especially the evidence classes and privacy rules.

## Your next tasks

1. Verify all 30 originals against `congress/40c3/ORIGINAL_ASSETS.md`; inspect slides/documents for clipping, broken fonts, unreviewed claims, hidden metadata and any individual attribution.
2. Keep the originals in `originals/` as an untouched source snapshot. Work on editable copies or generators elsewhere on the feature branch.
3. Build and test the DE/EN 11ty site under `web/`, including four role-based visitor flows, accessibility and offline-only interview notes. Production changes belong in a reviewed Working-Notes change.
4. Integrate the public-facing site through a **separate pull request** to [`working-notes`](https://github.com/MarcusGraetsch/working-notes). Preserve unrelated site sections and VM sync jobs.
5. The public survey is **not live**: operator, privacy, security, retention, EU-hosting and permissions must be approved before collecting responses.
6. Coordinate with the public Fediverse Assembly event page; keep the event time and venue synchronized with the CCC Hub.
7. Keep this research explicitly work-in-progress, discussion-led and not committed to a new legal organization. Publicly refer to **Save Social** as an organization, not individual founders.

## Public-repository safety

No secrets, production credentials, interview raw data, private moderation incidents, personal postal addresses or unreviewed full operator workbook in Git. Publish aggregate, source-reviewed results and include critical counterarguments.

## Context

The public site concept follows the 40C3 *Model Citizens* CC0 design language while remaining independent of the CCC. We aim for a Fediverse usable by millions, with shared tools, safer operations and democratic power — not a new central authority.
