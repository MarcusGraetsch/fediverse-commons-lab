# Öffentliche Umfrage: bestehende Systeme statt Eigenbau

**Status 23.12.2026:** Die mitgelieferten `umfrage`-Seiten sind lokale Prototypen. Kein Ergebnis landet im Internet. Für echte öffentliche Sammlung zunächst ein erprobtes OSS-Formularsystem deployen.

| Kriterium | Nextcloud Forms | LimeSurvey Community Edition |
|---|---|---|
| Einbindung | Ideal wenn Nextcloud bereits betrieben und gepflegt wird; öffentliche Links | Eigenständige Umfrageplattform mit öffentlichen Links |
| Datenkontrolle | Antworten bleiben auf eigener Nextcloud-Instanz; CSV-Export | Eigener Webserver, anonyme Antwortoptionen, Exportmöglichkeiten |
| Auswertungslogik | Einfache Umfragen, Übersichten | Stärkere Fragegruppen, Bedingungslogik und Umfragemethodik |
| Betrieb | Mit bestehendem Nextcloud-Patch- und Backup-Prozess | Zusätzlicher eigener Anwendungsstack und Datenbankpflege |
| Empfehlung zur Prüfung | Erste Wahl, wenn VM/Community bereits Nextcloud nutzt | Andernfalls für systematischere Forschungsbefragung prüfen |

**Primärquellen**: https://nextcloud.com/de/blog/nextcloud-forms-to-keep-your-surveys-private/ ; https://github.com/nextcloud/forms ; https://www.limesurvey.org/manual/LimeSurvey_Cloud_vs_LimeSurvey_CE/en ; https://www.limesurvey.org/manual/Access_mode%3A_choose_who_can_take_your_survey ; https://help.limesurvey.org/portal/en/kb/articles/set-up-an-anonymous-survey

## Sicherheits- und Datenschutzgate
Vor öffentlichem Start: (1) Rechtsträger/Verantwortlicher und Kontaktweg, (2) Hinweis zu Zweck, Speicherdauer, Zugriff und Löschrechten, (3) keine IPs, Referrer, Tokens oder Zeitstempel speichern, sofern nicht zwingend nötig, (4) keine offenen Freitextfelder, die ungewollt identifizierende Daten erfragen; vorhandenes Freitextfeld mit Hinweis versehen, (5) TLS, Updates, Zugriffsschutz, verschlüsselte Backups, Antispam, (6) Stichprobenbias dokumentieren, (7) Resultate nur aggregiert veröffentlichen, (8) Preflight mit Dummy-Antworten, Auskunft und Löschtest.

Bitte keine Drittanbieter-Analytics oder unklaren Embeds. Umfrage kann von `working-notes` aus verlinkt werden; Forschungsseite zeigt transparent Methoden und Ergebnisse.
