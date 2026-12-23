# Feature review: perspective sharing

Date: 2026-12-23

## Lagebild

Der bisherige Bereich „YOUR PATH · WIP“ beschrieb eine Rolle, bot aber keinen guten Weg, diese Perspektive öffentlich einzubringen.

## Befunde

- Die Kampagne braucht einen gemeinsamen Hashtag: `#Fediverse40C3`.
- Die vier Perspektiven brauchen eigene, leicht merkbare Ergänzungen: `#FediverseOps`, `#FediverseModeration`, `#FediverseTools` und `#FediverseUsers`.
- Mastodon-Posts müssen vor dem Absenden editierbar bleiben; die Website postet nichts automatisch.
- Für Menschen ohne Mastodon-Zugang bleibt GitHub als alternative, vorausgefüllte Eingabemöglichkeit wichtig.

## Umgesetzte Änderungen

- „YOUR PATH · WIP“ in Deutsch und Englisch durch „DEINE PERSPEKTIVE“ beziehungsweise „YOUR PERSPECTIVE“ ersetzt.
- Pro Rolle einen kopierbaren, editierbaren Text ergänzt.
- Einen Mastodon-Share-Link zu `mastodon.social/share?text=...` ergänzt.
- Einen vorausgefüllten GitHub-Issue-Link ergänzt.
- Copy-to-clipboard mit Fallback für ältere Browser ergänzt.
- Die Hinweise erklären ausdrücklich, dass Nutzer:innen selbst entscheiden und den Text vor dem Posten ändern können.

## Validierung

- `npm run check` im Fediverse-Webprojekt: erfolgreich.
- `npm run build` im Fediverse-Webprojekt: erfolgreich.
- Vollständiger Eleventy-Build im Working-Notes-Clone: erfolgreich.
- Commit `44b0a6f` in `working-notes`, Branch `feat/fediverse-commons`, zum bestehenden Draft-PR gepusht.

## Offene Risiken

- Der Mastodon-Link öffnet zunächst `mastodon.social`; Nutzer:innen mit einer anderen Instanz können den kopierten Text verwenden.
- Die Browser-/Screenreader-Prüfung bleibt als manuelle Prüfung offen.

## Nächste Schritte

- Die Links und Textvorschläge in einem regulären Browser anklicken.
- Prüfen, ob die vorgeschlagenen Hashtags in der Community verständlich und frei genug sind.
- Nach Zustimmung den Draft-PR reviewen und separat mergen.
