# 40C3 source and binary asset import

**Original archive is now imported:** 30 byte-verified source files and office binaries are at [`congress/40c3/originals/`](originals/), with checksums in [`ORIGINAL_ASSETS.md`](ORIGINAL_ASSETS.md). The unreviewed research workbook is intentionally not public.

The original kit contains editable PowerPoints, slide PDFs, the DOCX/PDF briefing, German and English HTML drafts, a local interview tool, a non-collecting survey mockup, Markdown outreach text and generator scripts. All of these files are already in the repository under `originals/`. The unreviewed XLSX research workbook was not imported.

## Curated destination in this repo

| ZIP source | Destination | Public? |
|---|---|---|
| `slides/*.pptx`, `slides/*.pdf` | `congress/40c3/kit/slides/` | After content/metadata/license review |
| `docs/fediverse_briefing_freund.docx`, `*.pdf` | `congress/40c3/kit/docs/` | After human edit, PDF QA and review |
| `ops/create_deck.js`, `create_lightning.js`, `create_briefing_doc.py` | `congress/40c3/kit/ops/` | After dependency and licensing review |
| `content/*.md`, `content/*.json` | `congress/40c3/kit/content/` | Read for duplication and sensitivity |
| `data/claims_40c3.csv` | `docs/research/data/` | Only after claim-level QA |
| `data/research_atlas_v6_snapshot.xlsx` | **hold outside public repo** | No: unreviewed private-person records possible |
| `fediverse_interview_lokal.html` | **replaced by** `web/src/fediverse/interview` | New no-network version under review |
| `fediverse_umfrage_prototyp.html` | Research-only prototype | No public submission until GDPR and security gate |

The local importer in `ops/import_40c3_kit.sh` copies selected assets **only** after the archive has been transferred to the VM. It does not publish or push. The source ZIP need not be transferred for Codex to read the original slides and documents: they are committed in Git. Use the import script only when deliberately restoring from the archive, and avoid re-importing the raw XLSX.

## Quick transfer to the VM

1. Download the already generated ZIP from the conversation to a trusted machine.
2. Transfer it to the VM over SSH/SCP, or another user-controlled encrypted channel.
3. In a clean feature-branch checkout of this repo, run `bash ops/import_40c3_kit.sh /path/to/zip`.
4. Inspect the diff, read all public texts, check personal names / hidden document metadata, run builds and PDF/PPTX visual QA.
5. Commit through a reviewed PR. **Do not import raw interview notes, private addresses or research workbooks automatically.**

The slide storyline and short briefing now have editable **source Markdown** in this repository, so the information is not trapped in binary office documents.
