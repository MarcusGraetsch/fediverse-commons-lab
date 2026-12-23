# Deck QR code: perspective and feedback

Date: 2026-12-23

## Änderung

The final German and English slides now include a locally generated QR code pointing to:

`https://working-notes.org/fediverse/#paths`

This takes participants directly to the perspective selector and feedback/share area rather than only to the project homepage.

## Implementation

- Added the local `qrcode` build dependency to `congress/40c3/deck`.
- Added QR generation to the reproducible PPTX generator.
- Marked the final contact slide as the QR slide.
- Kept the destination URL in one named generator constant.

## Validation

- `npm run check` successful.
- `npm run build` successful.
- Four editable PPTX variants regenerated.

## Release status

Working-Notes PR #5 was merged and deployed to `www.working-notes.org`. The QR target,
`/fediverse/` and `/fediverse/interview/` were checked successfully with HTTP 200.
The remaining check is operational: scan the code from the actual presentation laptop
and keep an offline fallback available.
