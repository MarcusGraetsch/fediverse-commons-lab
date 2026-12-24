# Vollständiger Konsistenz- und Sprachreview

**Datum:** 24.12.2026  
**Umfang:** Forschungsrepo, Website-Quellen, Foliendrehbuch, PPTX-Generator, Congress-Texte, Roadmap und aktive Betriebsanleitungen.

## Ergebnis

Die öffentlichen Kernaussagen wurden auf einen gemeinsamen Stand gebracht. Das Projekt spricht jetzt stärker über organisierte Zusammenarbeit, Governance, gemeinsame Arbeit, Reichweite, Skalierung, EU-Digitalrecht und den Druck großer Plattformunternehmen. Die Sprache vermeidet dabei eine fertige Organisationsentscheidung.

## Bereinigte aktive Texte

- README und Codex-Startanweisung sagen jetzt, dass die Website veröffentlicht und in Working Notes integriert ist.
- Die Website-Starttexte in Deutsch und Englisch sprechen nicht mehr von einer möglichen Organisation als Hauptfrage, sondern von Arbeit, Regeln, Governance und tragfähigen Strukturen.
- Der Hashtag steht im Quelltext einheitlich als `#fediverse #40c3`; die nachträgliche JavaScript-Ersetzung wurde entfernt.
- Workshopseite und Kurzbrief nennen gemeinsame nächste Schritte statt eines angeblichen Gründungsbeschlusses.
- Foliendrehbuch und PPTX-Generator verwenden menschlichere Formulierungen: verschiedene Probleme brauchen verschiedene Formen von Arbeit.
- Die Roadmap bezeichnet die Website als integriert und live. Der ZIP-Transfer bleibt bewusst aus dem öffentlichen Ablauf heraus.
- Das englische und deutsche Forschungsdossier wurden auf dieselbe inhaltliche Richtung gebracht.

## Bewusst nicht umgeschriebene Dateien

Die Dateien unter `congress/40c3/originals/` sind ein unveränderter historischer Quellensnapshot. Auch datierte Reports dokumentieren, was zu ihrem Erstellungszeitpunkt geprüft oder noch offen war. Diese Stellen sind keine aktuellen Projektanweisungen; sie sollten bei späteren Änderungen nicht als Gegenwartsbeschreibung gelesen werden.

Die Claim-Ledger-Zeile zur möglichen Genossenschaft bleibt als offene, nicht belegte Hypothese erhalten. Sie darf nicht als Projektentscheidung oder öffentliche Tatsachenbehauptung gelesen werden.

## Statistiken und mögliche Grafiken

### Priorität 1: Moderationsabdeckung

Die IFTAS-Needs-Assessment-Auswertung 2026 zeigt eine Verschiebung der täglichen Abdeckung: Der Anteil der Dienste mit höchstens acht Stunden Moderationsabdeckung steigt in der Stichprobe von 31,0 Prozent im Jahr 2023 auf 49,2 Prozent im Jahr 2026. Rund-um-die-Uhr-Abdeckung sinkt von 17,1 auf 6,8 Prozent.

Das passt direkt zur Aussage, dass Moderation und Bereitschaft organisierte, bezahlte und nachhaltige Arbeit brauchen. Die Grafik sollte als gestapelte Zeitreihe erscheinen und deutlich sagen: **IFTAS-Stichprobe, kein Zensus des Fediverse.**

Quelle: https://about.iftas.org/wp-content/uploads/2026/10/2026-IFTAS-Social-Web-Operations-and-Needs-Assessment-Report.pdf

### Priorität 2: Mehrere Rollen auf wenigen Schultern

Die IFTAS-Auswertung zeigt außerdem, dass viele Befragte mehrere Aufgaben verbinden: Systembetrieb, Moderation, Community-Arbeit und Recht/Compliance. Für 2026 nennt der Bericht 32,4 Prozent mit allen vier Rollen und 13,5 Prozent mit drei Rollen.

Das passt zur Workshopfrage, welche gemeinsame Arbeit und welche Governance-Strukturen nötig sind. Die Grafik sollte nicht „Überlastung des ganzen Fediverse“ behaupten, sondern „Rollenverteilung in der IFTAS-Stichprobe“ heißen.

Quelle: https://about.iftas.org/2026/10/15/2026-social-web-operations-report/

### Kontext, vorerst nicht einbauen: Mastodon-Zahlen

Der Mastodon-Jahresbericht 2024 nennt 9,10 Millionen registrierte Konten und 938.000 monatlich aktive Nutzer:innen auf dem Mastodon-Netzwerk zum Jahresende. Das ist keine Zahl für das gesamte Fediverse. Außerdem sind registrierte Konten und aktive Menschen nicht dasselbe.

Diese Zahlen könnten später eine kleine Kontextgrafik zur Reichweite liefern. Für die aktuelle Workshoppräsentation wären sie aber leicht missverständlich und deshalb noch nicht passend.

Quelle: https://joinmastodon.org/reports/Mastodon%20Annual%20Report%202024.pdf

### Kontext, nicht als Fediverse-Beleg: EU-Digitalrecht

Der Digital Services Act arbeitet für bestimmte sehr große Online-Plattformen mit einer Schwelle von 45 Millionen durchschnittlich monatlich aktiven Empfänger:innen in der EU. Diese Schwelle sagt nichts darüber, welche Pflichten für eine konkrete Fediverse-Instanz gelten. Sie kann aber in einer späteren Rechtsgrafik erklären, warum Reichweite, Rolle und rechtliche Verantwortung zusammen betrachtet werden müssen.

Quelle: https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng/pdf

## Gestaltungsempfehlung

Keine KI-generierten Fediverse-Kosmosbilder einbauen. Die vorhandene geometrische Sprache ist ruhiger, verständlicher und näher an der Forschungsfrage. Sinnvoll wären zwei eigene, quellennahe Diagramme:

- IFTAS-Zeitreihe zur Moderationsabdeckung.
- IFTAS-Rollenverteilung mit einem sichtbaren Hinweis auf die Stichprobe.

Die beiden Diagramme wurden aus den berichteten Tabellenwerten neu gezeichnet. Sie liegen als eigene SVG-Dateien unter `web/src/img/fediverse/`, enthalten Quelle und Stichprobenhinweis und werden auf der Website sowie in den vier aktuellen PPTX-Dateien verwendet.

## Validierung

- Aktive Texte und Quellen auf widersprüchliche Veröffentlichungs- oder Statusangaben durchsucht.
- Working-Notes-Integration und Live-Website-Status gegen die aktuelle Projektlage abgeglichen.
- IFTAS-, Mastodon- und EUR-Lex-Quellen für mögliche Zahlen und Grenzen geprüft.
- SVGs visuell geprüft; Website- und PPTX-Build erfolgreich.

## Nächster sinnvoller Schritt

Offen bleibt nur die inhaltliche Rückmeldung aus dem Workshop: Sind diese beiden Diagramme verständlich und hilfreich, oder lenken sie vom Gespräch ab?
