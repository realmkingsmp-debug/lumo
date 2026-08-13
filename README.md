# Lumo

Englisch lernen ohne Katalog. Ein Pfad statt 600 Aufgabennummern.

Kurze Lektionen (A1–B2), YouTube-Videos mit Quiz, Vokabeln mit Wiederholung, Geschichten, Dialoge, Schreiben, Suche.

## Lokal

```bash
node server.js
```

Öffne [http://localhost:8080](http://localhost:8080). Healthcheck: `/health`.

Railway setzt `PORT` automatisch. Pushes auf `main` lösen das Deploy aus (GitHub Action → Railway Service `lumo`).

## Stack

Statische App (HTML/CSS/JS) plus kleiner Node-Server. Fortschritt bleibt im Browser (`localStorage`).
