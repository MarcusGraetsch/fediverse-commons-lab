# Static research preview (DE / EN)

This is the **public, non-collecting** frontend for working-notes.org. It runs without a backend, cookies, analytics or remote fonts. The reviewed pages are published at `https://working-notes.org/fediverse/`.

## Run locally

```bash
cd web
npm install
npm run check
npm run build
npx @11ty/eleventy --serve
```

Open `http://localhost:8080/fediverse/` and `http://localhost:8080/fediverse/en/`. The standalone **interview notepad** lives at `/fediverse/interview/` and exports a file on the user's own device. It is not a survey; no answers are transmitted.

## Integration into working-notes

The existing working-notes repo already uses 11ty and copies `src/css` and `src/vendor` through to the output. For a new change, use a **separate working-notes feature branch** and copy:

- `web/src/fediverse/*` → `working-notes/src/fediverse/*`
- `web/src/css/commons-*.css` → `working-notes/src/css/`
- `web/src/img/fediverse/pixel/*` → `working-notes/src/img/fediverse/pixel/`
- `web/src/vendor/fediverse/*` → `working-notes/src/vendor/fediverse/`

Do not copy the temporary `web/.eleventy.js` or `web/package.json` over the real project's configuration. Verify routes and `npm run build` in the actual working-notes repo.

The published pages passed content, accessibility, data-protection and responsible-site review. The role explorer is client-side and stateless; the interview tool uses only in-memory fields and explicitly triggered local JSON export. Do not turn it into a survey backend without a separate privacy and security review.
