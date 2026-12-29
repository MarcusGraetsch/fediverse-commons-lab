# Fediverse Commons Lab

**Ein Fediverse für Millionen. Ohne neue Zentralisierung von Macht.**

*An open Fediverse for millions, without inventing another central gatekeeper.*

Wir erforschen gemeinsam, was unabhängige Fediverse-Instanzen brauchen, um langfristig gut zu funktionieren: Moderation, sicheren Betrieb, offene Tools, Finanzierung, rechtliche Unterstützung und echte demokratische Mitsprache.

Wir wollen genauer verstehen, was in Governance, gemeinsamer Arbeit und Infrastruktur aktiv organisiert werden muss, damit das Fediverse mehr Menschen erreicht, wachsen kann und trotzdem dezentral bleibt. Dazu gehören auch die schwierigen gesetzlichen Anforderungen in Europa und die Frage, wie wir mit dem Druck großer Plattformunternehmen umgehen.

We explore how independent Fediverse services can reach more people, scale their work and meet legal and organizational demands **without** giving up local autonomy. The goal is to understand what we should organize together, where existing projects already help and where new structures may be useful.

> **Work in progress · 24 December 2026.** This is an independent research and discussion project, not an official CCC/40C3, Fediverse Assembly, Save Social or European.Social activity. The related 40C3 event has a public Hub page and an announced time; this project does not speak for the Assembly or the wider Fediverse.


**Workshop 40C3 / workshop material:** [aktuelle Folien (PDF, PPTX)](congress/40c3/slides/) · [Website](https://www.working-notes.org/fediverse/) · [Ablaufzettel](congress/40c3/LIVE_RUN_SHEET.md)

## Find your way in / Finde deinen Einstieg

| | Deutsch | English |
|---|---|---|
| Überblick / Research overview | [Was wir bereits herausgefunden haben](docs/research/OVERVIEW_DE.md) | [What we have learned](docs/research/OVERVIEW_EN.md) |
| 40C3-Kurzbrief / Quick briefing | [Kurzbrief DE](congress/40c3/FRIEND_BRIEF_DE_EN.md#deutsch--was-ich-gern-mit-euch-diskutieren-würde) | [Quick brief EN](congress/40c3/FRIEND_BRIEF_DE_EN.md#english--what-wed-like-to-discuss) |
| Session-Skizze / Session proposal | [DE/EN Ablauf](congress/40c3/SESSION.md) | [DE/EN format](congress/40c3/SESSION.md) |
| Präsentation / Slides | [Folien-Drehbuch DE/EN](congress/40c3/SLIDES_SCRIPT_DE_EN.md) | [Slide script](congress/40c3/SLIDES_SCRIPT_DE_EN.md) |
| Gespräch / Interview | [Interviewleitfaden](congress/40c3/INTERVIEWS.md) | [Interview guide](congress/40c3/INTERVIEWS.md) |
| Website | [Zweisprachiger Prototyp](web/README.md) | [Bilingual prototype](web/README.md) |
| Mastodon-Kampagne / Campaign messages | [Vorgefertigte Nachrichten](docs/MASTODON_MESSAGES.md) | [Copy-ready messages](docs/MASTODON_MESSAGES.md) |
| Tools und Betreiber / Research data | [Öffentliche, kuratierte Datensätze](docs/research/data/README.md) | [Curated public datasets](docs/research/data/README.md) |

## Vier Wege durch die Website / Four ways to explore

The website prototype is designed for different visitors: **instance operators, moderators, tool developers and Fediverse users**. Their guided paths offer different questions and lead into shared evidence and open discussions. No tracking, cookies, registration or survey server is involved.

Website source: `web/src/fediverse/` and `web/src/vendor/fediverse/`. For a standalone preview:

```bash
cd web
npm install
npm run check
npm run build
npx @11ty/eleventy --serve
```

Open `http://localhost:8080/fediverse/` or `/fediverse/en/`. The locally exporting interview notepad is at `/fediverse/interview/`.

The reviewed public site is live at [working-notes.org/fediverse](https://www.working-notes.org/fediverse/). Its source was integrated into [MarcusGraetsch/working-notes](https://github.com/MarcusGraetsch/working-notes) and deployed separately. The public questionnaire is still not a data-collecting service.

## What is actually in this repository?

- [Research questions, cases and evidence limits](docs/research/CONTEXT.md)
- [Data-protection and publishing rules](docs/research/PUBLICATION_AND_PRIVACY.md)
- [17 selected service/project leads](docs/research/data/service_catalog_v6_review.csv), with source links and unresolved questions
- [Selected organizational operator examples](docs/research/data/organizational_operator_examples.csv) — deliberately no private addresses
- [Congress posts, interviews, possible session](congress/40c3/)
- [Congress-ready checklist](congress/40c3/ON_SITE_CHECKLIST.md)
- [After-session contact card](congress/40c3/AFTER_SESSION_CARD.md)
- [Codex handoff](ops/CODEX_HANDOFF.md), [roadmap](docs/ROADMAP.md), [asset import plan](congress/40c3/ASSET_IMPORT.md)

**Original 40C3 files now in GitHub:** All 30 privacy-reviewed originals (including actual PPTX, PDFs, DOCX and the older source files) are under [`congress/40c3/originals/`](congress/40c3/originals/). [SHA-256 manifest](congress/40c3/ORIGINAL_ASSETS.md) confirms exact bytes. Only the unreviewed `research_atlas_v6_snapshot.xlsx` is held back because the public repo must not publish private operator / Impressum data without review. The previous ZIP and `ops/import_40c3_kit.sh` remain available for disaster recovery, but **do not re-import duplicates**.

## Research discipline / Wie wir arbeiten

**A** directly checked primary-source statement; **B** supported secondary evidence; **C** hypothesis; **D** unresolved. We distinguish what a source **says** from what is **actually proven to work**. A voluntary Congress discussion is not a representative survey. No legal conclusions are final without the concrete operational model. No raw interviews, identifying incident reports or credentials belong in this public repository.

## Want to challenge us? / Lust auf Widerspruch?

[Open issues](https://github.com/MarcusGraetsch/fediverse-commons-lab/issues) are for actual problems, existing solutions, source corrections and counterarguments. Feel free to say that an idea is unnecessary or technically flawed — that is useful research. Please do not put private personal data or confidential moderation incidents in public issues.

**Our recurring question / Unsere wiederkehrende Frage:**

*What should we build together — and what must remain decentralized?*

*Was sollten wir gemeinsam lösen – und was muss unbedingt dezentral bleiben?*

## License and design

Research writing: **proposed** CC BY-SA 4.0, code: **proposed** MIT, pending review and explicit license files. The website uses the [40C3 Model Citizens CC0 styleguide's](https://events.ccc.de/congress/2026/infos/styleguide/) color palette as an inspiration. No CCC logos or font files are copied. The project is not affiliated with the CCC.
