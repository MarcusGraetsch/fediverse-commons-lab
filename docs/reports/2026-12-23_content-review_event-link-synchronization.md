# Content review: event link synchronization

Date: 2026-12-23

## Befund

Der offizielle Veranstaltungslink war vorhanden, aber die Hauptseiten verlinkten noch auf eine andere Assembly-Veranstaltung und bezeichneten das eigene Gespräch als „OPEN PROPOSAL · NOT BOOKED“.

## Änderung

- Deutsche und englische Hauptseite verlinken jetzt direkt die Veranstaltung „Fediverse für Millionen – ohne Zentralisierung der Macht und Autoritarismus“.
- Der Status lautet jetzt `40C3 EVENT`.
- Zeit und Raum werden nicht behauptet, sondern sollen direkt im offiziellen Hub geprüft werden.
- `README.md` und `congress/40c3/SESSION.md` wurden mit dem öffentlichen Event-Status synchronisiert.

## Validierung

- `npm run check` erfolgreich.
- `npm run build` im Fediverse-Webprojekt erfolgreich.
- Vollständiger Working-Notes-Eleventy-Build erfolgreich.
- Änderungen in den Working-Notes-Draft-PR gepusht.

## Offener Punkt

Die Assembly-Verfügbarkeit und konkrete Zeit/Raum-Angaben müssen weiterhin aus dem offiziellen Hub beziehungsweise vor Ort geprüft werden.
