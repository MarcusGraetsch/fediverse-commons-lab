# Übergabe an Codex auf der VM · 40C3 Fediverse Commons Lab

## Vorbedingungen
Keine API-Keys, Adressen, personenbezogenen Rohdaten oder privaten Interviewnotizen ins öffentliche Repo. Site und Umfrage getrennt deployen. Bestehende working-notes-Site nicht ohne Staging überschreiben. Erst Code Review und Consent/Privacy Review, dann Live-Backend aktivieren.

## Repository-Entscheidung
Neues Repo `fediverse-commons-lab` wäre sinnvoll für langlebige Forschungsdaten, Manuskripte, Slides, Issue-Tracker und Survey-Code. Bestehendes `MarcusGraetsch/working-notes` ist eine 11ty/Eleventy-Site (öffentliches README und `.eleventy.js` geprüft) und kann nur die öffentliche Sicht `src/fediverse/` aufnehmen. Kein neues GitHub-Repo wurde automatisch angelegt.

## Codex-Auftrag (copy & paste)
Du arbeitest auf einer Linux-VM am Projekt `fediverse-commons-lab` für die 40C3-Fediverse-Assembly (27.–30.12.2026). Lies zuerst `README.md`, `docs/forschung_ethik_und_evidenz.md` und die Inhalte unter `web/src/fediverse/`. Verwende bestehende `working-notes`-11ty-Infrastruktur, ohne bestehende Seiten zu brechen. Ziel: einen zweisprachigen, datensparsamen Forschungs-Hub für die offene Frage „Wie wird das Fediverse für Millionen zuverlässig, demokratisch und autonom?“. Keine Vorentscheidung für eine Genossenschaft.

Arbeitsschritte:
1. Lege eine Branch `feat/fediverse-40c3-site` in working-notes an; prüfe `.eleventy.js`, Navigation, DNS, Assets und Deploymentpfad, aber deploye nicht ungefragt.
2. Integriere die drei vorbereiteten Seiten `/fediverse/`, `/fediverse/en/`, `/fediverse/umfrage/`; teste Eleventy-Build, mobile Darstellung, Tastaturnavigation, WCAG-AA-Kontraste, Linkstatus, Content-Security-Policy und keine Drittanbieter-Requests.
3. Die Interviewmaske `/fediverse/interview/` bleibt lokal und exportiert JSON; überprüfe XSS-Schutz, lokalen Speicher, Export und Löschmöglichkeit. Keine personenbezogenen Daten serverseitig.
4. Evaluiere für die öffentliche Umfrage bevorzugt ein bereits bewährtes, datenschutzfreundliches OSS-System (z. B. Nextcloud Forms oder LimeSurvey); stelle Funktionsmatrix, Hosting- und Datenflussdiagramm bereit. Kein Eigenbau-Befragungsbackend, bevor diese Abwägung dokumentiert ist.
5. Modelliere die Forschungsdaten in versionierten, getrennten `sources`, `organizations`, `instances`, `relationships`, `findings`, `claims` und `feedback_summary`, mit Quellen-URL, Standdatum, Evidenz A/B/C/D und Freigabe-Status. Keine personenbezogenen Rohantworten in Git.
6. Entwickle ein kleines, editierbares Karten-/Tabellen-UI nur für belegte öffentliche Institutionen; keine privaten Kontaktinformationen oder Betroffenenprofile.
7. Erstelle CI: Markdown-/JSON-Validierung, Linktest mit Rate-Limits, Eleventy-Build, Accessibility-Smoke-Test. Ein Deployment braucht einen manuellen Freigabeschritt.
8. Erstelle `docs/decision-log.md`, `docs/data-protection.md`, `docs/known-limitations.md` und ein Incident-Runbook; führe einen reproduzierbaren Staging-Test durch.

Lieferung: separater Pull Request mit Screenshots (Desktop/Mobil), Build-Ergebnissen, Datenschutz-/Security-Checklist, einer begründeten Auswahl für die öffentliche Umfrage und minimalem Betriebsaufwand. Stelle keine produktiven Zugänge auf Public und veröffentliche nichts ohne Zustimmung.

## Deployment-Hinweise
- `working-notes` ist 11ty; die vorbereiteten `.njk` Dateien verwenden `layout: false` und volle HTML-Dokumente.
- Für den lokalen Proof-of-Concept den Ordner `web/src/fediverse` mit `src/fediverse` synchronisieren und `npm run build` in working-notes ausführen.
- Die Umfrageseite speichert Antworten **nicht** online und ist daher ausdrücklich als Vorschau gekennzeichnet. Bei Live-Umfrage externe/selbstgehostete URL erst nach Prüfung eintragen.
- Interview-Export nur verschlüsselt übertragen; Browserdaten nach kontrolliertem Export löschen.
