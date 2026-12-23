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

## Deployment dependency

The QR target only works publicly once the Working-Notes Draft PR is merged and deployed to `www.working-notes.org`. The deployment instructions and the dirty canonical checkout were inspected; deployment remains a separate release step.
