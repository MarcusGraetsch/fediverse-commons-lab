# Website testen

Im Terminal auf der VM:

```bash
cd /root/projects/working-notes-fediverse
npm install
npm run serve -- --port=8081
```

Im Browser öffnen:

- http://localhost:8081/fediverse/
- http://localhost:8081/fediverse/en/
- http://localhost:8081/fediverse/interview/

Prüfen:

- vier Besucherpfade
- Deutsch/English-Umschaltung
- Interviewformular und JSON-Export
- Tab-Navigation und mobile Ansicht
- Browser-Konsole auf Fehler
- DevTools → Network: keine Uploads

Beenden mit `Ctrl+C`.
