# Original 40C3 Congress Kit — byte-verified import

**Imported:** 2026-12-23. **Source:** earlier conversation archive `fediverse_congress_40c3_2026-12-23.zip`.

**All 30 public-safe originals below are in this repository at the exact original bytes.** We compared Git's blob SHA-1 against the expected SHA-1 of each source file before committing. The additional SHA-256 values below make independent checking easy.

**Deliberate privacy exception:** `data/research_atlas_v6_snapshot.xlsx` is **not publicly committed**. It contains an unreviewed operator inventory that may include private-person data / full Impressum fields. Curated source-linked public summaries live under `docs/research/data/` in the feature branch.

These are the **historical drafts**, not the newest version of the website or outreach copy. In particular, do not deploy the original `web/src/fediverse/` pages or the original survey prototype as production: use `web/src/fediverse/` at the repo root (feature branch), which has improved DE/EN copy, role-based flows and a safer local-only interview tool.

## Manifest (SHA-256)

```text
ffe70e3a5c569d7eaa64b77fe07ece917fd575d904a3f1382e421016224c8850  congress/40c3/originals/fediverse_interview_lokal.html
755a517518239cd86c33d964c7e6de16b39715b1f233a678636edfcb4ff323f6  congress/40c3/originals/README.md
749cf6485fb109740374134fde4521f58163f6c392ae9913b5d65e65d8109d3c  congress/40c3/originals/fediverse_website_preview_de.html
9cfe199346b3af99e9a3de5c2cf9fbf46bc7d1be0b6a78b5d6e2baa00fc9ce25  congress/40c3/originals/fediverse_umfrage_prototyp.html
fa1a38192043d74a793016b2409760c53e51910c2e1835eefb2370470f5e432d  congress/40c3/originals/fediverse_website_preview_en.html
a3182bac10b1365487ebac511f3edfdddec4ac092478eb26b20e53483af5b009  congress/40c3/originals/docs/fediverse_briefing_freund.pdf
fa28b02f3bd33447c05383f684f6afd69ecd557dfbffc0c93b8782ece1ab675c  congress/40c3/originals/docs/zeitplan_40c3.md
d75f0e66a13083650c8ec145fadfbffd856e8d91cf79b1627450dd80295c1253  congress/40c3/originals/docs/forschung_ethik_und_evidenz.md
d268779a0d47d7d80ae9db27cf6f1addf0caafa346cd49feff95250939f1bc1f  congress/40c3/originals/docs/briefing_freund.md
94e614c9da2e9003c593ec18b6fd1cfd3943f436668cebb412cfdc37b3bd4458  congress/40c3/originals/docs/fediverse_briefing_freund.docx
564bf9eb5d029fb720f978d05bf881066a371baaf6e273a4ed02c6cbdcd53f89  congress/40c3/originals/docs/40c3_session_de_en.md
10ea4af89530a6d67aea7365708aadf5c2c594f93ad7b42a1f1d4dd34461ba4e  congress/40c3/originals/content/mastodon_posts_de_en.md
63bfa4c200c3ad2a53642be5db16d15d25dc3525f63cc688b8be20653db6a543  congress/40c3/originals/content/interviewleitfaden.md
eff5c0bfc9acf09da86ee104bfcc3294ada65fd6cd66264a15a7b4268eec7fc9  congress/40c3/originals/content/survey_questions_de_en.json
ff6fec1493ec2a2c894991c3de7733398f986f566a4d886fe27a41994050cdbd  congress/40c3/originals/content/matrix_einladungen_de_en.md
fbd9f682ccd42269ef2f066aa01e37995e2238da0a77108309d81b30b0b862e5  congress/40c3/originals/ops/architecture_and_codex_prompt.md
256acc89fb25d13eb78fe77ba0da8a8f9d51969e2360fc03327ed20041bead2f  congress/40c3/originals/ops/create_deck.js
591e7768182d51d533408bec38fb9d56aa02aa73e75ca38dbafb0b726549eeda  congress/40c3/originals/ops/build_web.py
265c3d279cff76d8865891915c94ffa4bc452dd8b5841a0f8e0835d193001041  congress/40c3/originals/ops/create_lightning.js
66b90737a9cd62892f6bf49a7d6e5576dd76647ad0f152bc6ef78478adc8daa7  congress/40c3/originals/ops/umfrage_plattform_entscheidung.md
799537c588ec3b809ad61f14b4b6f899d54adca4e0d79c58fa2298755161f59d  congress/40c3/originals/ops/create_briefing_doc.py
d5752ffcafb85540b7a1ec78349c0dbf080cdd628110e0eaa88deb2b53a7b7ec  congress/40c3/originals/slides/fediverse_40c3_kurzpraesentation.pptx
2164b93d36bcec93a6c908627e8a6ee0f141282c417187125634aa934f5acdc8  congress/40c3/originals/slides/fediverse_40c3_blitzpitch_3min.pptx
d2b86bdbe2c8bec408652da1ffe1bd52d5d75fc36b1a1f6ca7ee73f9ea92ba1b  congress/40c3/originals/slides/fediverse_40c3_blitzpitch_3min.pdf
e88833286f7c8c76b5b8b8729c53e622443c2dfe9d165e1b3ef87ef6fdeb7e2b  congress/40c3/originals/slides/fediverse_40c3_kurzpraesentation.pdf
62ee3b4fb2a8829d2e3ff57bdfe0da5444b18f1938c0b777582f60b65616ae79  congress/40c3/originals/data/claims_40c3.csv
fd92bde110f0f9af63545f9777ed2a0717b3fa22958142e5971cb7e13fcdccbe  congress/40c3/originals/web/src/fediverse/index.njk
558cd41e17ebd79dda283cc1a38e558d2c16d889712d7f15cc0c4a4a910af6ab  congress/40c3/originals/web/src/fediverse/umfrage/index.njk
93ab58d8bdf5b51977ce9d01e503acd2b9a01495bd54cffecf5a1a384e750b0c  congress/40c3/originals/web/src/fediverse/en/index.njk
18f66778d796f2024b5dff2e6402839ab978070896f4db348e4549a04ef55fac  congress/40c3/originals/web/src/fediverse/interview/index.njk
```

## Codex

To start with the reviewed research direction, switch to `feat/40c3-research-kit` and read `ops/CODEX_HANDOFF.md`. The branch also contains an independent 11ty site preview and source-controlled PPTX generator. Keep privacy and launch gates in mind; do not treat an unregistered assembly session or prototype survey as live.
