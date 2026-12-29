# Bilingual editable slides (archive)

> **Superseded.** The deck used at 40C3 is in [`../slides/`](../slides/). The files here are the earlier version.

The 8-slide discussion deck and shorter lightning version can be regenerated in **German and English** from this source:

```bash
cd congress/40c3/deck
npm install
npm run check
npm run build
# PPTX files appear in dist/
```

The current QR-enabled German and English PPTX files are also committed under
`dist/` for direct download: the two `fediverse_model_commons_de_*.pptx` and
two `fediverse_model_commons_en_*.pptx` files.

Optionally export PDFs with LibreOffice, using a distinct scratch user profile. The four current generated PPTX files are tracked in `dist/` and include the QR links to the public Fediverse page. The older rendered files remain historical reference material and are not the source of truth for the current decks.

Visual tone: 40C3 Model Citizens' CC0 palette, original geometric elements, system fonts (not redistributed CCC fonts). No CCC logo or implied event affiliation.

Each slide is a **discussion prompt**, not a claim that a cooperative is already planned. Work in progress, criticism welcome. Source statements must be checked before public use.

The final contact slide includes a QR code to `https://working-notes.org/fediverse/#paths`.
Check it once on the presentation laptop and once on a phone before the session; keep the
offline deck and the printed links as fallback.

If generating on a VM, verify all slides at projector scale; no overlap, clipping, invisible color contrast, or misleading speaker attribution.
