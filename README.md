# Lumo

Lernen ohne Katalog. Ein klarer Weg statt 600 Aufgabennummern.

## Fächer

- **Lumo Englisch:** Lektionen von A1 bis B2, YouTube-Videos mit Quiz, Vokabeln mit Wiederholung, Geschichten, Dialoge, Schreiben, Spiele und Suche.
- **Lumo Mathe:** Rechnen, Brüche, Prozent, Terme, Gleichungen, Geometrie und Daten.
- **Lumo Deutsch:** Satzbau, das/dass, seit/seid, Wortarten, Kommas, Fälle und Argumentieren.

Mathe und Deutsch haben jeweils eigene Fortschritte, XP, Serien, Lektionen und einen gemischten 10-Fragen-Trainer. Alles funktioniert lokal im Browser — ohne Konto und ohne Backend.

## Lokal

```bash
node server.js
```

Öffne [http://localhost:8080](http://localhost:8080). Healthcheck: `/health`.

Railway setzt `PORT` automatisch. Pushes auf `main` lösen das Deploy aus (GitHub Action → Railway Service `lumo`).

## Stack

Statische App (HTML/CSS/JS) plus kleiner Node-Server. Fortschritt bleibt im Browser (`localStorage`).
