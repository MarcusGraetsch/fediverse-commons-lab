# Fediverse Commons Lab / 40C3 Congress Kit

**Status:** Arbeitsmaterial, 23.12.2026. **Nicht offiziell Teil des 40C3-Programms.** Noch keine Session gebucht, keine Umfrage veröffentlicht, keine Interviews geführt.

## Leitfrage
Wie wird das Fediverse für Millionen attraktiv und zuverlässig – ohne neue zentrale Kontrollinstanzen? Welche Probleme brauchen Code, gemeinsame Dienste, bessere Governance, Geld oder schlicht mehr Zusammenarbeit?

## Aufbau
- `docs/`: 2-Seiten-Briefing (DOCX, Markdown), Sessionplan DE/EN, Forschungs-/Ethiknotiz
- `slides/`: spontane Kurzpräsentation (PPTX, PDF) im 40C3-inspirierten Stil
- `content/`: Mastodon-Posts DE/EN, Interview- und Umfragefragen
- `web/src/fediverse/`: statische deutsch-englische 11ty-Publikationsseiten zum Einbau in `working-notes`
- `web/src/fediverse/interview/`: **offline** Interviewmaske (lokaler Browserentwurf + JSON-Export; kein Datenversand)
- `web/src/fediverse/umfrage/`: **Prototyp** einer öffentlichen Umfrage (ohne Backend; lokale Antworten herunterladen)
- `data/`: Forschungs-Snapshot aus V6, nicht repräsentativ
- `ops/`: Integration, Deployment-Checkliste, Codex-Prompt

## Entscheidung zur Repo-Struktur
**Vorgeschlagener Name:** `fediverse-commons-lab` (separates Repo für Quellen, Forschung, App-Code, Einwilligungen und Issues). `working-notes` ist laut öffentlichem GitHub-README eine Eleventy/11ty-Site, die auf IONOS deployt; veröffentlichte Inhalte sollten dort unter `/fediverse/` eingebunden werden. Kein Repo und kein Live-Deployment wurde in diesem Schritt erstellt/geändert.

Für die Webseite: `web/src/fediverse` nach `working-notes/src/fediverse` kopieren. Die drei `.njk` Dateien haben eigene vollständige HTML-Seiten und Eleventy-Frontmatter. `npx eleventy` baut sie als eigenständige Routen. Etwaige bestehende Layouts/Navigationskonventionen vor dem Merge prüfen.

## 40C3
27.–30. Dezember 2026, Hamburg. Offizielle Quellen:
- Assembly: https://events.ccc.de/congress/2026/hub/de/assembly/fediverse/
- Sessionregistrierung: https://events.ccc.de/congress/2026/infos/hub-events.de/
- Änderung 22.12.: https://events.ccc.de/en/2026/12/22/40c3-self-organized-sessions/
- Styleguide: https://events.ccc.de/congress/2026/infos/styleguide/

Die grafische Gestaltung verwendet die öffentlich dokumentierte Palette: dark `#031202`, neutral `#DFEED5`, primary `#75B54B`, cyan `#13AEA3`, pink `#EB5D9D`, orange `#F28931`. Keine offiziellen Logos oder Schriftdateien sind mitgeliefert. 40C3-Materialien sind CC0, Schriften gesondert lizenziert.

## Datensparsamkeit und Veröffentlichung
Interviews nur mit informierter Zustimmung; standardmäßig keine Namen oder Kontaktdaten. Antworten werden zunächst **lokal** gespeichert/exportiert, nicht an einen Server geschickt. Veröffentlicht werden nur freigegebene, aggregierte Erkenntnisse. Öffentliche Umfrage benötigt vor Live-Schaltung: Datenschutzhinweise, verantwortliche Stelle, Aufbewahrungsregeln, sichere Datenerfassung, Löschkonzept, Spam-Schutz, Zugriffsrechte, Security-Review. Erhobene Daten nicht ungeprüft im öffentlichen Git-Repo ablegen.

## Lizenzvorschlag
Texte CC BY-SA 4.0, Code MIT; CC0 nur für ggf. separat verwendete offizielle 40C3-Designassets und unter Beachtung eigener Schriften-Lizenzen. Vor Veröffentlichung in einer Community abstimmen.
