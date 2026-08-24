/* Lumo — eigene Lernpfade für Mathe und Deutsch */
(() => {
  const makeLesson = (id, level, title, kicker, emoji, minutes, xp, theory, questions) => ({
    id, level, title, kicker, emoji, minutes, xp, theory, questions
  });
  const mc = (prompt, options, answer, tip = "") => ({ type: "mc", prompt, options, answer, tip });
  const fill = (prompt, accept, hint = "", tip = "") => ({ type: "fill", prompt, accept, hint, tip });

  const mathe = {
    id: "mathe",
    name: "Lumo Mathe",
    short: "Mathe",
    icon: "∑",
    tone: "violet",
    tagline: "Rechnen, verstehen, sicher werden.",
    description: "Ein ruhiger Lernpfad für Kopfrechnen, Prozent, Algebra und Daten — mit kleinen Schritten statt Zahlenchaos.",
    levels: [
      { id: "Basis", blurb: "Zahlen, Rechenregeln und Größen." },
      { id: "Aufbau", blurb: "Brüche, Prozent und Terme." },
      { id: "Sicher", blurb: "Gleichungen, Geometrie und Daten." }
    ],
    lessons: [
      makeLesson("m-zahlen", "Basis", "Zahlen & Rechnen", "Grundlagen", "＋", 7, 20,
        { title: "Rechnen wird leichter, wenn jede Zahl ihren Platz hat.", lead: "Klammern zuerst, dann Punkt vor Strich, dann von links nach rechts. Das ist kein Trick, sondern eine feste Reihenfolge.", points: [
          { h: "Punkt vor Strich", p: "Multiplikation und Division kommen vor Addition und Subtraktion." },
          { h: "Klammern zuerst", p: "Alles in Klammern wird als eigener kleiner Rechenweg behandelt." },
          { h: "Überschlagen", p: "Runde kurz, bevor du rechnest. So merkst du, ob das Ergebnis ungefähr passt." }
        ], examples: ["7 + 3 · 4 = 19", "(7 + 3) · 4 = 40", "198 + 301 ist ungefähr 500"] }, [
          mc("Wie viel ist 7 + 3 · 4?", ["40", "19", "28", "31"], 1, "Punkt vor Strich: erst 3 · 4."),
          fill("27 + 35 = ?", ["62"]),
          mc("Welche Zahl ist am größten?", ["0,7", "0,07", "0,77", "0,17"], 2),
          fill("(12 − 4) · 3 = ?", ["24"])
        ]),
      makeLesson("m-brueche", "Basis", "Brüche verstehen", "Anteile", "½", 8, 22,
        { title: "Ein Bruch sagt: Wie viele Teile von wie vielen?", lead: "Der Nenner teilt das Ganze. Der Zähler sagt, wie viele dieser Teile du nimmst.", points: [
          { h: "Nenner unten", p: "Bei 3/4 ist das Ganze in vier gleich große Teile geteilt." },
          { h: "Gleicher Nenner", p: "Dann werden die Zähler addiert: 2/7 + 3/7 = 5/7." },
          { h: "Kürzen", p: "Zähler und Nenner durch dieselbe Zahl teilen: 6/8 = 3/4." }
        ], examples: ["1/2 = 2/4", "2/5 + 1/5 = 3/5", "6/8 gekürzt = 3/4"] }, [
          mc("Welcher Bruch ist gleich groß wie 1/2?", ["1/3", "2/4", "3/4", "2/3"], 1),
          fill("2/7 + 3/7 = ?", ["5/7", "5 / 7"]),
          mc("Was ist der Nenner bei 5/9?", ["5", "9", "14", "45"], 1, "Der Nenner steht unten."),
          fill("Kürze 6/8 so weit wie möglich.", ["3/4", "3 / 4"])
        ]),
      makeLesson("m-prozent", "Aufbau", "Prozent im Alltag", "Anteile", "%", 8, 24,
        { title: "Prozent ist eine Sprache für Anteile von hundert.", lead: "10 % bedeutet 10 von 100. Für Kopfrechnen helfen 50 %, 25 % und 10 % als Anker.", points: [
          { h: "Grundwert", p: "Der Grundwert ist das Ganze. 20 % von 80 fragt nach einem Teil dieses Ganzen." },
          { h: "Prozentwert", p: "Prozentwert = Grundwert · Prozentsatz. 80 · 0,20 = 16." },
          { h: "Rabatt", p: "Bei 20 % Rabatt zahlst du 80 % des ursprünglichen Preises." }
        ], examples: ["10 % von 90 = 9", "25 % von 200 = 50", "80 € minus 15 % = 68 €"] }, [
          fill("10 % von 250 = ?", ["25"]),
          mc("Ein Pullover kostet 80 €. 25 % Rabatt sind …", ["10 €", "15 €", "20 €", "25 €"], 2),
          fill("15 % als Dezimalzahl = ?", ["0,15", "0.15"]),
          mc("Nach 20 % Rabatt bleiben von 100 % …", ["20 %", "50 %", "80 %", "120 %"], 2)
        ]),
      makeLesson("m-terme", "Aufbau", "Terme & Klammern", "Algebra", "x", 9, 26,
        { title: "Ein Term ist eine Rechenanweisung mit Platzhaltern.", lead: "Buchstaben stehen für Zahlen. Gleiche Teile darfst du zusammenfassen, aber nur gleiche Teile.", points: [
          { h: "Zusammenfassen", p: "3x + 2x = 5x. x und x² sind nicht gleich." },
          { h: "Ausmultiplizieren", p: "2(x + 3) = 2x + 6. Die 2 wird mit jedem Teil der Klammer multipliziert." },
          { h: "Einsetzen", p: "Für x = 4 wird aus 3x + 2: 3 · 4 + 2 = 14." }
        ], examples: ["3x + 2x = 5x", "2(a + 4) = 2a + 8", "x = 4 → 3x + 2 = 14"] }, [
          fill("Vereinfache: 4x + 3x = ?", ["7x", "7 x"]),
          mc("Was ist 2(a + 3)?", ["2a + 3", "2a + 6", "a + 6", "2a + 3a"], 1),
          fill("Setze x = 5 ein: 2x + 1 = ?", ["11"]),
          mc("Welche Teile sind gleichartig?", ["3x und 4x", "x und x²", "2a und 2b", "5 und 5x"], 0)
        ]),
      makeLesson("m-gleichungen", "Sicher", "x finden", "Gleichungen", "=", 9, 28,
        { title: "Eine Gleichung ist eine Waage.", lead: "Was du auf einer Seite machst, musst du auch auf der anderen Seite machen. Ziel ist: x allein.", points: [
          { h: "Umkehren", p: "Bei x + 5 = 12 ziehst du auf beiden Seiten 5 ab." },
          { h: "Teilen", p: "Bei 3x = 18 teilst du beide Seiten durch 3." },
          { h: "Probe", p: "Setze dein Ergebnis zurück ein. Stimmen beide Seiten überein?" }
        ], examples: ["x + 5 = 12 → x = 7", "3x = 18 → x = 6", "2x − 4 = 10 → x = 7"] }, [
          fill("x + 8 = 15. x = ?", ["7"]),
          fill("3x = 21. x = ?", ["7"]),
          mc("Welche Zahl löst 2x − 4 = 10?", ["5", "6", "7", "8"], 2),
          fill("x/5 = 4. x = ?", ["20"])
        ]),
      makeLesson("m-flaeche", "Sicher", "Fläche & Umfang", "Geometrie", "▱", 8, 26,
        { title: "Geometrie wird übersichtlich, wenn du die richtige Formel wählst.", lead: "Der Umfang läuft außen herum. Die Fläche beschreibt, wie viel Platz innen liegt.", points: [
          { h: "Rechteck", p: "Fläche = Länge · Breite. Umfang = 2 · (Länge + Breite)." },
          { h: "Einheiten", p: "Längen in cm, Flächen in cm². Die kleine 2 gehört zur Fläche." },
          { h: "Skizze", p: "Markiere zuerst die bekannten Seiten. Eine kleine Zeichnung verhindert viele Lesefehler." }
        ], examples: ["Rechteck 5 cm · 3 cm → 15 cm²", "Umfang bei 5 und 3 → 16 cm", "Quadratseite 4 cm → 16 cm²"] }, [
          fill("Rechteck: 8 cm · 3 cm. Fläche = ? cm²", ["24"]),
          fill("Rechteck mit Seiten 5 cm und 2 cm. Umfang = ? cm", ["14"]),
          mc("Welche Einheit passt zu einer Fläche?", ["cm", "cm²", "kg", "Liter"], 1),
          fill("Quadrat mit Seite 6 cm. Fläche = ? cm²", ["36"])
        ]),
      makeLesson("m-daten", "Sicher", "Daten lesen", "Diagramme", "▥", 7, 22,
        { title: "Daten erzählen eine Geschichte — wenn du sauber vergleichst.", lead: "Lies Titel, Achsen und Einheit, bevor du eine Zahl abliest.", points: [
          { h: "Mittelwert", p: "Alle Werte addieren und durch ihre Anzahl teilen." },
          { h: "Spannweite", p: "Größter Wert minus kleinster Wert." },
          { h: "Diagramm", p: "Balken vergleichen heißt Höhen vergleichen — nicht nur Farben." }
        ], examples: ["4, 6, 8 → Mittelwert 6", "2, 5, 9 → Spannweite 7", "12 ist doppelt so viel wie 6"] }, [
          fill("Mittelwert von 4, 6 und 8 = ?", ["6"]),
          fill("Spannweite von 3, 7, 10 = ?", ["7"]),
          mc("Welche Zahl ist der Median von 2, 4, 9?", ["2", "4", "5", "9"], 1),
          mc("Ein Wert steigt von 20 auf 30. Das sind …", ["5 mehr", "10 mehr", "50 % mehr", "beides: 10 mehr und 50 % mehr"], 3)
        ])
    ],
    tips: ["Schreibe einen Rechenschritt hin. Dein späteres Ich kann ihn prüfen.", "Überschlagen ist kein Schummeln, sondern eine Plausibilitätskontrolle.", "Wenn du festhängst: Markiere, was du weißt, und zeichne die Aufgabe."]
  };

  const deutsch = {
    id: "deutsch",
    name: "Lumo Deutsch",
    short: "Deutsch",
    icon: "Aa",
    tone: "teal",
    tagline: "Klar schreiben. Sicher sprechen.",
    description: "Ein Lernpfad für Satzbau, Rechtschreibung, Grammatik und gute Texte — verständlich erklärt und direkt angewendet.",
    levels: [
      { id: "Basis", blurb: "Sätze bauen und sicher schreiben." },
      { id: "Aufbau", blurb: "Grammatik, Kommas und Wortarten." },
      { id: "Sicher", blurb: "Texte planen, begründen und überarbeiten." }
    ],
    lessons: [
      makeLesson("d-satzbau", "Basis", "Sätze mit Plan", "Satzbau", "↔", 7, 20,
        { title: "Ein klarer Satz führt seine Leserinnen und Leser.", lead: "Im Aussagesatz steht das gebeugte Verb meistens an zweiter Stelle. Andere Satzteile können davor stehen — das Verb bleibt aufmerksam.", points: [
          { h: "Verb an Position 2", p: "Morgen fahre ich mit dem Bus. Das Verb fahre steht an zweiter Stelle." },
          { h: "Frage", p: "Bei Entscheidungsfragen steht das Verb vorn: Kommst du morgen?" },
          { h: "Hauptsatz + Nebensatz", p: "Im Nebensatz steht das gebeugte Verb am Ende: ..., weil ich müde bin." }
        ], examples: ["Heute lerne ich Deutsch.", "Lernst du heute Deutsch?", "Ich bleibe zu Hause, weil es regnet."] }, [
          mc("Wo steht das Verb? „Morgen ___ ich früh auf.“", ["stehe", "ich", "früh", "auf"], 0),
          fill("Er bleibt zu Hause, weil er krank ___.", ["ist"]),
          mc("Welche Frage ist richtig?", ["Du kommst morgen?", "Kommst du morgen?", "Morgen du kommst?"], 1),
          fill("Heute ___ ich für die Prüfung. (lernen)", ["lerne"])
        ]),
      makeLesson("d-das-dass", "Basis", "das oder dass?", "Rechtschreibung", "?", 8, 22,
        { title: "Ein kleiner Test trennt das von dass.", lead: "das kann Artikel oder Pronomen sein. dass leitet einen Nebensatz ein und lässt sich nicht durch dieses ersetzen.", points: [
          { h: "das", p: "Probe: dieses, jenes oder welches. Das Buch → dieses Buch." },
          { h: "dass", p: "Leitet einen Nebensatz ein: Ich weiß, dass du kommst." },
          { h: "Komma", p: "Nebensätze mit dass werden durch ein Komma abgetrennt." }
        ], examples: ["Das Haus ist alt.", "Ich hoffe, dass es bleibt.", "Das, was du sagst, stimmt."] }, [
          mc("Richtig: Ich weiß, ___ du kommst.", ["das", "dass"], 1),
          mc("Richtig: ___ Buch liegt auf dem Tisch.", ["Das", "Dass"], 0),
          fill("Das ist das Buch, ___ ich meinte.", ["das"]),
          mc("Welche Probe passt bei „das“?", ["weil", "dieses", "obwohl", "damit"], 1)
        ]),
      makeLesson("d-seit-seid", "Basis", "seit oder seid?", "Rechtschreibung", "s", 6, 18,
        { title: "Zeit oder Verb? Dieser Klang braucht zwei Schreibweisen.", lead: "seit beschreibt einen Zeitpunkt oder Zeitraum. seid ist eine Form von sein: ihr seid.", points: [
          { h: "seit = Zeit", p: "Seit Montag, seit zwei Jahren, seit gestern." },
          { h: "seid = sein", p: "Ihr seid freundlich. Tausche seid testweise gegen wart." },
          { h: "Merksatz", p: "Seid ihr seit gestern hier? In einem Satz können beide vorkommen." }
        ], examples: ["Ich wohne seit 2020 hier.", "Ihr seid sehr pünktlich.", "Seit wann seid ihr da?"] }, [
          mc("___ wann lernst du Deutsch?", ["Seid", "Seit"], 1),
          fill("Ihr ___ heute sehr leise.", ["seid"]),
          fill("Ich kenne sie ___ der Schule.", ["seit"]),
          mc("Welche Form ist ein Verb?", ["seit", "seid"], 1)
        ]),
      makeLesson("d-wortarten", "Aufbau", "Wörter in Rollen", "Wortarten", "Aa", 8, 22,
        { title: "Wortarten zeigen, welche Aufgabe ein Wort übernimmt.", lead: "Nomen benennen, Verben tun etwas, Adjektive beschreiben. Wer die Rollen erkennt, kann Sätze besser verändern.", points: [
          { h: "Nomen", p: "Dinge, Personen und Ideen. Im Deutschen schreibt man sie groß." },
          { h: "Verben", p: "Handlungen oder Zustände: laufen, denken, sein." },
          { h: "Adjektive", p: "Beschreiben genauer: ein ruhiger, heller Raum." }
        ], examples: ["Der Hund (Nomen) läuft (Verb) schnell (Adjektiv/Adverb).", "Mut ist ein Nomen.", "Sie denkt ruhig nach."] }, [
          mc("Was ist „Hoffnung“?", ["Verb", "Nomen", "Adjektiv"], 1),
          mc("Was ist „springen“?", ["Nomen", "Verb", "Artikel"], 1),
          fill("Setze groß: Wir besuchen das ___ (museum).", ["Museum"]),
          mc("Welches Wort ist ein Adjektiv?", ["leuchten", "die", "hell", "Tisch"], 2)
        ]),
      makeLesson("d-kommas", "Aufbau", "Kommas, die helfen", "Zeichensetzung", ",", 9, 25,
        { title: "Ein Komma macht Satzstruktur sichtbar.", lead: "Nebensätze und Aufzählungen sind die wichtigsten Startpunkte. Lies nicht nur nach Gefühl — suche die Struktur.", points: [
          { h: "Nebensatz", p: "Vor weil, dass, obwohl und wenn steht meist ein Komma." },
          { h: "Aufzählung", p: "Einzelne gleichartige Teile werden getrennt: Brot, Milch und Käse." },
          { h: "Infinitivgruppe", p: "Um Missverständnisse zu vermeiden, hilft oft ein Komma vor zu + Verb." }
        ], examples: ["Ich bleibe, weil es regnet.", "Sie kauft Äpfel, Birnen und Brot.", "Er lernt, um die Prüfung zu bestehen."] }, [
          mc("Wo fehlt ein Komma?", ["Ich bleibe weil es regnet.", "Ich bleibe, weil es regnet.", "Ich, bleibe weil es regnet."], 1),
          fill("Setze das Komma: Ich weiß ___ dass du kommst.", [",", " ,"]),
          mc("Was ist eine Aufzählung?", ["rot, blau und grün", "weil es regnet", "wenn du willst"], 0),
          mc("Welche Schreibweise ist richtig?", ["Sie lernt um die Prüfung zu bestehen.", "Sie lernt, um die Prüfung zu bestehen."], 1)
        ]),
      makeLesson("d-faelle", "Aufbau", "Die vier Fälle", "Grammatik", "▣", 9, 26,
        { title: "Fälle zeigen, wer im Satz welche Rolle spielt.", lead: "Wer handelt? Wen betrifft es? Wem gehört etwas? Mit diesen Fragen findest du die Fälle.", points: [
          { h: "Nominativ", p: "Wer oder was handelt? Der Hund bellt." },
          { h: "Akkusativ", p: "Wen oder was sehe ich? Ich sehe den Hund." },
          { h: "Dativ", p: "Wem helfe ich? Ich helfe dem Hund." }
        ], examples: ["Der Mann sieht den Hund.", "Die Frau gibt dem Kind ein Buch.", "Das ist das Fahrrad meines Bruders."] }, [
          mc("___ Hund bellt. (Wer?)", ["Der", "Den", "Dem"], 0),
          mc("Ich sehe ___ Hund. (Wen?)", ["der", "den", "dem"], 1),
          mc("Ich helfe ___ Kind. (Wem?)", ["das", "den", "dem"], 2),
          fill("Das Buch ___ Frau. (Genitiv)", ["der"])
        ]),
      makeLesson("d-argumentieren", "Sicher", "Eine Meinung begründen", "Schreiben", "✎", 10, 28,
        { title: "Gute Argumente sind kleine Brücken.", lead: "Eine klare Meinung wird stärker, wenn du Behauptung, Begründung und Beispiel verbindest.", points: [
          { h: "Behauptung", p: "Was denkst du? Formuliere deine Position in einem klaren Satz." },
          { h: "Begründung", p: "Warum denkst du das? Nutze weil, denn oder deshalb." },
          { h: "Beispiel", p: "Woran kann man es sehen? Ein konkretes Beispiel macht es prüfbar." }
        ], examples: ["Ich bin für Schulwege zu Fuß, weil Bewegung gesund ist.", "Zum Beispiel könnten Klassen gemeinsam gehen.", "Deshalb finde ich die Idee sinnvoll."] }, [
          mc("Was gehört zu einem vollständigen Argument?", ["Behauptung, Begründung, Beispiel", "Nur ein Adjektiv", "Titel und Datum"], 0),
          fill("Ich bin dafür, ___ Bewegung gesund ist.", ["weil"]),
          mc("Welches Wort führt oft ein Beispiel ein?", ["zum Beispiel", "trotzdem", "obwohl"], 0),
          mc("Welche Reihenfolge ist klar?", ["Beispiel → Meinung → Begründung", "Meinung → Begründung → Beispiel"], 1)
        ])
    ],
    tips: ["Lies deinen Satz einmal laut. Stolpern ist ein Hinweis, nicht peinlich.", "Markiere erst die Struktur, dann die Endung.", "Ein gutes Beispiel ist oft stärker als drei leere Behauptungen."]
  };

  window.LUMO_SUBJECTS = { mathe, deutsch };
})();
