# Feature review: interview handoff and campaign wording

Date: 2026-12-23

## Lagebild

Die Beteiligungskampagne nutzt jetzt die allgemeineren Hashtags `#fediverse #40c3`. Der lokale Interview-Notizblock war auf der Hauptseite bisher nur als kleiner Textlink sichtbar und erklärte nicht ausreichend, was nach dem JSON-Export passiert.

## Umgesetzte Änderungen

- Die erzeugten Mastodon-Texte verwenden nun `#fediverse #40c3` plus den jeweiligen Bereichs-Hashtag.
- Auf der deutschen und englischen Hauptseite gibt es einen deutlich sichtbaren Interview-Einstieg als hervorgehobene Box.
- Die Interviewseite erklärt den nächsten Schritt nach dem Export: JSON aus dem Download-Ordner per E-Mail an Marcus schicken, wenn die Notiz in die Forschung einfließen soll.
- Die beiden genannten E-Mail-Adressen und der Mastodon-Kontakt sind sichtbar verlinkt.
- Jede exportierte JSON-Datei enthält zusätzlich Projektname und Empfänger-Kontakt; die befragte Person bleibt weiterhin aus dem Datenmodell ausgeschlossen.

## Datenschutzentscheidung

Die Kontaktinformation bezeichnet den Forschungsempfänger, nicht die interviewte Person. Namen, Handles, E-Mail-Adressen und identifizierbare Fälle der befragten Person bleiben ausdrücklich verboten. Die JSON-Datei wird weiterhin nur lokal erzeugt und niemals automatisch übertragen.

## Validierung

- `npm run check` im Fediverse-Webprojekt: erfolgreich.
- `npm run build` im Fediverse-Webprojekt: erfolgreich.
- Vollständiger Eleventy-Build im Working-Notes-Clone: erfolgreich.
- Commit `8639aa3` in `working-notes`, Branch `feat/fediverse-commons`, zum Draft-PR gepusht.

## Offene Punkte

- Die About-Seite von working-notes.org war während dieser Prüfung nicht erreichbar; die Kontaktdaten stammen daher ausschließlich aus der direkten Angabe im Arbeitsauftrag.
- Browser- und Screenreader-Prüfung der neuen Box und des JSON-Ablaufs steht noch aus.
