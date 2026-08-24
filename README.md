# Lumo

Lernen ohne Katalog. Ein klarer Weg statt 600 Aufgabennummern.

## Fächer

- **Lumo Englisch:** Lektionen von A1 bis B2, YouTube-Videos mit Quiz, Vokabeln mit Wiederholung, Geschichten, Dialoge, Schreiben, Spiele und Suche.
- **Lumo Mathe:** vollständiger Stoffplan mit 100 Themen von Klasse 1 bis 13, 30 interaktive Lernmodule und 120 Aufgaben — von Zahlenraum und Einmaleins bis Analysis, Vektoren und Stochastik. Die Reihenfolge kann je nach Bundesland und Schulform abweichen.
- **Lumo Deutsch:** vollständiger Stoffplan mit 97 Themen von Klasse 1 bis 13, 33 interaktive Lernmodule und 132 Aufgaben — von Buchstaben, Lesen und Satzzeichen bis Textanalyse, Rhetorik, Literatur, Quellenarbeit und Abiturvorbereitung. Die Reihenfolge kann je nach Bundesland und Schulform abweichen.

Mathe und Deutsch haben jeweils eigene Fortschritte, XP, Serien, Lektionen und einen gemischten 10-Fragen-Trainer. Alles funktioniert lokal im Browser — ohne Konto und ohne Backend.

## Lokal

```bash
node server.js
```

Öffne [http://localhost:8080](http://localhost:8080). Healthcheck: `/health`.

Railway setzt `PORT` automatisch. Pushes auf `main` lösen das Deploy aus (GitHub Action → Railway Service `lumo`).

## Stack

Statische App (HTML/CSS/JS) plus kleiner Node-Server. Fortschritt bleibt im Browser (`localStorage`).
