/* Lumo — curriculum, decks, grammar library */
window.LUMO_DATA = {
  levels: [
    { id: "A1", name: "Fundament", blurb: "Ankommen. Die ersten Sätze, die wirklich sitzen." },
    { id: "A2", name: "Alltag", blurb: "Geschichten erzählen, Wege finden, Dinge vergleichen." },
    { id: "B1", name: "Sicherheit", blurb: "Meinungen, Pläne, Ursachen — flüssig und klar." },
    { id: "B2", name: "Feinschliff", blurb: "Nuancen, Phrasen, die Sprache hinter der Regel." }
  ],

  lessons: [
    {
      id: "a1-hello",
      level: "A1",
      title: "Hallo sagen",
      kicker: "Erste Schritte",
      minutes: 6,
      xp: 18,
      emoji: "👋",
      theory: {
        title: "Begrüßung ist ein Ritual — nicht eine Liste.",
        lead: "Im Englischen entscheidet die Tageszeit und die Nähe zur Person. Höflichkeit sitzt oft im Ton, nicht im Wort.",
        points: [
          { h: "Hello / Hi", p: "Immer richtig. Hi ist locker, Hello neutral." },
          { h: "Good morning / afternoon / evening", p: "Etwas förmlicher. Evening gilt ab Einbruch der Dunkelheit — nicht nach 18 Uhr fest." },
          { h: "How are you?", p: "Oft nur Ritual. Die erwartete Antwort: Fine, thanks. And you?" },
          { h: "Nice to meet you", p: "Nur beim ersten Kennenlernen. Danach: Nice to see you." }
        ],
        examples: [
          { en: "Good morning, Mrs Clark. How are you?", de: "Guten Morgen, Frau Clark. Wie geht es Ihnen?" },
          { en: "Hi Tom! Nice to see you.", de: "Hi Tom! Schön, dich zu sehen." },
          { en: "See you tomorrow.", de: "Bis morgen." }
        ]
      },
      questions: [
        { type: "mc", prompt: "Was sagst du einer Lehrerin um 9 Uhr?", options: ["Hey dude", "Good morning", "Good night", "See you yesterday"], answer: 1, tip: "Good morning ist höflich und passt zum Vormittag." },
        { type: "mc", prompt: "Du triffst jemanden zum ersten Mal. Was passt?", options: ["Nice to see you", "What's up bro", "Nice to meet you", "Good night"], answer: 2, tip: "meet = kennenlernen, see = wiedersehen." },
        { type: "fill", prompt: "How ___ you?", accept: ["are"], hint: "Das Standard-Ritual." },
        { type: "order", prompt: "Baue den Satz.", words: ["Nice", "to", "meet", "you"], answer: "Nice to meet you" },
        { type: "translate", prompt: "Übersetze: Bis später.", accept: ["see you later", "see you later!", "see you"], tip: "See you later ist die natürliche Variante." },
        { type: "listen", prompt: "Was hörst du?", speak: "How are you today?", options: ["Who are you today?", "How are you today?", "How old are you today?"], answer: 1 },
        { type: "mc", prompt: "Jemand sagt: How are you? Die natürlichste kurze Antwort:", options: ["I am a student.", "Fine, thanks. And you?", "Yes.", "I live in Berlin."], answer: 1 }
      ]
    },
    {
      id: "a1-be",
      level: "A1",
      title: "I am, you are",
      kicker: "Das Verb to be",
      minutes: 7,
      xp: 20,
      emoji: "🪞",
      theory: {
        title: "To be ist das Gerüst jedes ersten Satzes.",
        lead: "Name, Herkunft, Gefühl, Beruf — fast alles am Anfang läuft über am / is / are.",
        points: [
          { h: "Formen", p: "I am · you are · he/she/it is · we/you/they are. Kurz: I'm, you're, he's, she's, it's, we're, they're." },
          { h: "Verneinung", p: "I'm not · isn't · aren't. Im gesprochenen Englisch fast immer kurz." },
          { h: "Fragen", p: "Verb nach vorne: Are you tired? Is she from Spain?" },
          { h: "Kein do", p: "Bei to be niemals Do you are… — das ist ein Klassikerfehler." }
        ],
        examples: [
          { en: "I'm from Marburg. She's a doctor.", de: "Ich komme aus Marburg. Sie ist Ärztin." },
          { en: "They aren't at home.", de: "Sie sind nicht zu Hause." },
          { en: "Are you ready?", de: "Bist du bereit?" }
        ]
      },
      questions: [
        { type: "fill", prompt: "She ___ my sister.", accept: ["is"], hint: "3. Person Singular." },
        { type: "fill", prompt: "I ___ not hungry.", accept: ["am", "am"], hint: "I braucht am." },
        { type: "mc", prompt: "Welche Frage ist richtig?", options: ["Do you are tired?", "Are you tired?", "You are tired?", "Is you tired?"], answer: 1, tip: "to be bildet die Frage allein — ohne do." },
        { type: "order", prompt: "Baue die Verneinung.", words: ["They", "aren't", "from", "London"], answer: "They aren't from London" },
        { type: "translate", prompt: "Übersetze: Wir sind bereit.", accept: ["we are ready", "we're ready"] },
        { type: "listen", prompt: "Was hörst du?", speak: "She's a teacher from Ireland.", options: ["She's a teacher from Ireland.", "She's a preacher from Iceland.", "He's a teacher from Ireland."], answer: 0 },
        { type: "mc", prompt: "Kurzform von they are:", options: ["they's", "they're", "there", "their"], answer: 1, tip: "they're = they are. their = ihr. there = dort." }
      ]
    },
    {
      id: "a1-present",
      level: "A1",
      title: "Simple Present",
      kicker: "Was immer gilt",
      minutes: 8,
      xp: 22,
      emoji: "☀️",
      theory: {
        title: "Das Simple Present ist kein ‚jetzt‘ — es ist ein Muster.",
        lead: "Gewohnheiten, Fakten, Fahrpläne. Nicht der Moment, in dem du gerade den Kaffee hältst.",
        points: [
          { h: "He/She/It + s", p: "She work<b>s</b>. Nach s, sh, ch, x, o: +es (watches, goes). y nach Konsonant wird ies (studies)." },
          { h: "Verneinung & Frage", p: "do / does + Infinitiv. He doesn't like tea. Does she live here?" },
          { h: "Signalwörter", p: "always, often, usually, sometimes, never, every day, on Mondays." },
          { h: "Stative verbs", p: "know, like, love, understand, want — meist ohne -ing." }
        ],
        examples: [
          { en: "The sun rises in the east.", de: "Die Sonne geht im Osten auf." },
          { en: "He doesn't drink coffee.", de: "Er trinkt keinen Kaffee." },
          { en: "The train leaves at 7.40.", de: "Der Zug fährt um 7.40." }
        ]
      },
      questions: [
        { type: "fill", prompt: "She ___ to work by bike. (go)", accept: ["goes"], hint: "he/she/it + es bei go." },
        { type: "fill", prompt: "They ___ like spicy food. (do not)", accept: ["don't", "do not"] },
        { type: "mc", prompt: "Welche Form ist richtig?", options: ["He watchs TV.", "He watches TV.", "He watch TV.", "He watching TV."], answer: 1 },
        { type: "order", prompt: "Frage im Simple Present", words: ["Does", "she", "speak", "French"], answer: "Does she speak French" },
        { type: "mc", prompt: "Wann nimmst du Simple Present?", options: ["Etwas passiert gerade jetzt sichtbar", "Eine Gewohnheit oder ein Fakt", "Eine abgeschlossene Handlung gestern", "Ein Plan ohne Beleg"], answer: 1, tip: "Gerade jetzt → Present Progressive." },
        { type: "translate", prompt: "Er arbeitet jeden Montag.", accept: ["he works every monday", "he works every monday."] },
        { type: "listen", prompt: "Was hörst du?", speak: "She always drinks tea in the morning.", options: ["She always drinks tea in the morning.", "She always drank tea in the morning.", "She's always drinking tea in the morning."], answer: 0 }
      ]
    },
    {
      id: "a1-articles",
      level: "A1",
      title: "a, an, the",
      kicker: "Artikel",
      minutes: 7,
      xp: 20,
      emoji: "🔤",
      theory: {
        title: "Artikel sind Verkehrsregeln für Substantive.",
        lead: "a/an = eines von vielen, zum ersten Mal. the = genau dieses, schon bekannt oder einzigartig.",
        points: [
          { h: "a / an", p: "an vor Vokalklang: an apple, an hour (h stumm). a university (juː- klingt wie Konsonant)." },
          { h: "the", p: "the sun, the river next to my house, the book we talked about." },
          { h: "Kein Artikel", p: "Bei allgemeinen Pluralen und Unzählbaren: Dogs are loyal. I like music." },
          { h: "Typischer Fehler", p: "I go to school (Institution) vs I go to the school (das Gebäude)." }
        ],
        examples: [
          { en: "I saw a dog. The dog was tiny.", de: "Ich sah einen Hund. Der Hund war winzig." },
          { en: "She's an engineer.", de: "Sie ist Ingenieurin." },
          { en: "Life is short.", de: "Das Leben ist kurz. (allgemein, ohne the)" }
        ]
      },
      questions: [
        { type: "mc", prompt: "___ hour later we left.", options: ["a", "an", "the", "—"], answer: 1, tip: "hour beginnt mit Vokalklang." },
        { type: "mc", prompt: "___ university in Heidelberg is old. (eine bestimmte)", options: ["A", "An", "The", "—"], answer: 2 },
        { type: "fill", prompt: "I need ___ umbrella.", accept: ["an"] },
        { type: "mc", prompt: "I like ___ coffee. (allgemein)", options: ["a", "an", "the", "kein Artikel"], answer: 3, tip: "Unzählbar + allgemein = kein Artikel." },
        { type: "translate", prompt: "Die Sonne ist hell.", accept: ["the sun is bright", "the sun is bright."] },
        { type: "listen", prompt: "Was hörst du?", speak: "She's an honest person.", options: ["She's a honest person.", "She's an honest person.", "She's the honest person."], answer: 1 },
        { type: "mc", prompt: "Richtig:", options: ["I play the football.", "I play football.", "I play a football."], answer: 1, tip: "Sportarten ohne Artikel." }
      ]
    },
    {
      id: "a1-family",
      level: "A1",
      title: "Familie & Leute",
      kicker: "Wortschatz",
      minutes: 6,
      xp: 18,
      emoji: "👪",
      theory: {
        title: "Verwandtschaft ist ein kleines System.",
        lead: "Englisch trennt oft klarer als Deutsch: parents, siblings, in-laws. Possessiv steht vor dem Wort: my older brother.",
        points: [
          { h: "Kern", p: "mother/mum · father/dad · parents · sister · brother · child/children · daughter · son" },
          { h: "Erweitert", p: "aunt, uncle, cousin (m/w gleich), grandparents, niece, nephew" },
          { h: "Possessiv", p: "my, your, his, her, our, their — immer vor dem Nomen." },
          { h: "have / has", p: "I have two sisters. She has a son." }
        ],
        examples: [
          { en: "This is my younger sister, Lena.", de: "Das ist meine jüngere Schwester Lena." },
          { en: "Their children live in Canada.", de: "Ihre Kinder leben in Kanada." },
          { en: "I don't have any cousins.", de: "Ich habe keine Cousins/Cousinen." }
        ]
      },
      questions: [
        { type: "mc", prompt: "Die Schwester deiner Mutter ist deine …", options: ["niece", "aunt", "cousin", "uncle"], answer: 1 },
        { type: "fill", prompt: "She ___ two brothers. (have)", accept: ["has"] },
        { type: "translate", prompt: "Das sind unsere Eltern.", accept: ["these are our parents", "those are our parents"] },
        { type: "mc", prompt: "cousin bedeutet:", options: ["nur männlich", "nur weiblich", "Cousin und Cousine", "Neffe"], answer: 2 },
        { type: "order", prompt: "Satz bauen", words: ["My", "grandparents", "live", "nearby"], answer: "My grandparents live nearby" },
        { type: "listen", prompt: "Was hörst du?", speak: "His daughter is a musician.", options: ["His daughter is a musician.", "His doctor is a musician.", "This daughter is a magician."], answer: 0 },
        { type: "fill", prompt: "I live with ___ parents.", accept: ["my"] }
      ]
    },
    {
      id: "a2-past",
      level: "A2",
      title: "Simple Past",
      kicker: "Was vorbei ist",
      minutes: 8,
      xp: 24,
      emoji: "⏪",
      theory: {
        title: "Simple Past ist eine geschlossene Tür.",
        lead: "Die Handlung ist fertig, der Zeitpunkt oft genannt: yesterday, last week, in 2019.",
        points: [
          { h: "Regelmäßig", p: "Verb + ed. liked, worked. Bei e nur +d. y → ied (studied)." },
          { h: "Unregelmäßig", p: "go → went, see → saw, have → had, be → was/were. Auswendiglernen, nicht ableiten." },
          { h: "Frage & Negation", p: "did + Infinitiv. Did you go? I didn't see her. Das Vollverb bleibt Grundform." },
          { h: "was / were", p: "I/he/she/it was · you/we/they were. Ohne did." }
        ],
        examples: [
          { en: "We visited Lisbon last May.", de: "Wir haben Lissabon letzten Mai besucht." },
          { en: "She didn't call me.", de: "Sie hat mich nicht angerufen." },
          { en: "Did they win?", de: "Haben sie gewonnen?" }
        ]
      },
      questions: [
        { type: "fill", prompt: "Yesterday I ___ a great film. (see)", accept: ["saw"] },
        { type: "fill", prompt: "He ___ not come to the party. (do)", accept: ["did"] },
        { type: "mc", prompt: "Richtige Frage:", options: ["Did she went home?", "Did she go home?", "Does she went home?", "Went she home?"], answer: 1, tip: "Nach did steht immer der Infinitiv." },
        { type: "order", prompt: "Verneinter Satz", words: ["They", "didn't", "finish", "the", "work"], answer: "They didn't finish the work" },
        { type: "mc", prompt: "We ___ in Rome in 2022.", options: ["was", "were", "are", "been"], answer: 1 },
        { type: "translate", prompt: "Ich kaufte ein Ticket.", accept: ["i bought a ticket", "i bought a ticket."] },
        { type: "listen", prompt: "Was hörst du?", speak: "We left the station at midnight.", options: ["We left the station at midnight.", "We leave the station at midnight.", "We lived at the station at midnight."], answer: 0 }
      ]
    },
    {
      id: "a2-progressive",
      level: "A2",
      title: "Present Progressive",
      kicker: "Gerade jetzt",
      minutes: 7,
      xp: 22,
      emoji: "🎬",
      theory: {
        title: "Wenn etwas im Film gerade läuft.",
        lead: "be + Verb-ing. Jetzt, um jetzt herum, oder ein temporärer Zustand. Nicht für Fakten.",
        points: [
          { h: "Form", p: "I am reading · she is cooking · they are waiting." },
          { h: "Signalwörter", p: "now, right now, at the moment, currently, Look!" },
          { h: "Nicht mit statives", p: "I know, I like, I want — nicht I'm knowing." },
          { h: "Gegen Simple Present", p: "I live in Berlin (Wohnsitz) vs I'm living with a friend this month (vorübergehend)." }
        ],
        examples: [
          { en: "Quiet — the baby is sleeping.", de: "Leise — das Baby schläft gerade." },
          { en: "I'm reading a good book these days.", de: "Ich lese zurzeit ein gutes Buch." },
          { en: "Are you working tomorrow?", de: "Arbeitest du morgen? (fester Plan/Arrangement)" }
        ]
      },
      questions: [
        { type: "fill", prompt: "Look! It ___ raining. (be)", accept: ["is"] },
        { type: "mc", prompt: "Richtig:", options: ["She is cook dinner.", "She cooking dinner.", "She is cooking dinner.", "She cooks dinner now always."], answer: 2 },
        { type: "mc", prompt: "Welcher Satz braucht Progressive?", options: ["Water boils at 100°C.", "I understand the problem.", "They are waiting outside right now.", "He likes jazz."], answer: 2 },
        { type: "order", prompt: "Frage", words: ["Are", "you", "listening", "to", "me"], answer: "Are you listening to me" },
        { type: "translate", prompt: "Ich lerne gerade Englisch.", accept: ["i am learning english", "i'm learning english", "i am learning english right now", "i'm learning english right now"] },
        { type: "listen", prompt: "Was hörst du?", speak: "They're having lunch at the moment.", options: ["They have lunch every moment.", "They're having lunch at the moment.", "They had lunch at the moment."], answer: 1 },
        { type: "fill", prompt: "He ___ not working today. (be)", accept: ["is"] }
      ]
    },
    {
      id: "a2-prepositions",
      level: "A2",
      title: "at, in, on",
      kicker: "Präpositionen",
      minutes: 7,
      xp: 22,
      emoji: "📍",
      theory: {
        title: "Drei kleine Wörter, die Deutschsprachige hassen.",
        lead: "Denk in Bildern: in = innen / Zeitraum. on = Oberfläche / Tag. at = Punkt.",
        points: [
          { h: "Zeit", p: "in July / in the morning / in 2020 · on Monday / on 12 May · at 7 pm / at night / at the weekend (BE)" },
          { h: "Ort", p: "in Germany / in a room · on the table / on a bus (BE) · at the station / at home / at work" },
          { h: "Feste Brocken", p: "at night, in the end, at the end of the street, on the phone, at the moment." },
          { h: "Kein Deutsch-Kalkül", p: "im Auto oft in the car. am Wochenende: at the weekend (BE) / on the weekend (AE)." }
        ],
        examples: [
          { en: "I'll meet you at the café at six.", de: "Ich treffe dich um sechs im Café." },
          { en: "The keys are on the kitchen table.", de: "Die Schlüssel liegen auf dem Küchentisch." },
          { en: "She was born in March.", de: "Sie wurde im März geboren." }
        ]
      },
      questions: [
        { type: "mc", prompt: "See you ___ Friday.", options: ["in", "on", "at", "to"], answer: 1 },
        { type: "mc", prompt: "The train arrives ___ 18.10.", options: ["in", "on", "at", "by the"], answer: 2 },
        { type: "fill", prompt: "We live ___ Germany.", accept: ["in"] },
        { type: "mc", prompt: "She's ___ home today.", options: ["in", "on", "at", "to"], answer: 2, tip: "at home — fest." },
        { type: "translate", prompt: "Das Buch liegt auf dem Tisch.", accept: ["the book is on the table", "the book is on the table."] },
        { type: "listen", prompt: "Was hörst du?", speak: "Let's meet at the station in the morning.", options: ["Let's meet on the station on the morning.", "Let's meet at the station in the morning.", "Let's meet in the station at the morning."], answer: 1 },
        { type: "mc", prompt: "___ the end, they agreed.", options: ["In", "On", "At", "By"], answer: 0, tip: "in the end = schließlich. at the end = am Ende (von etwas)." }
      ]
    },
    {
      id: "a2-compare",
      level: "A2",
      title: "Vergleiche",
      kicker: "bigger, more, the most",
      minutes: 7,
      xp: 22,
      emoji: "⚖️",
      theory: {
        title: "Vergleichen ist Handwerk, kein Gefühl.",
        lead: "Kurz: +er / the +est. Lang: more / the most. Unregelmäßig: good → better → best.",
        points: [
          { h: "Einsilbig", p: "old → older → the oldest. big → bigger (Konsonant verdoppelt)." },
          { h: "Zweisilbig auf y", p: "happy → happier → the happiest." },
          { h: "Länger", p: "more interesting · the most expensive. Nicht interestinger." },
          { h: "as … as", p: "as tall as, not as cheap as. Gleichheit, kein Komparativ." }
        ],
        examples: [
          { en: "This café is quieter than the other one.", de: "Dieses Café ist ruhiger als das andere." },
          { en: "It's the most beautiful street in town.", de: "Es ist die schönste Straße der Stadt." },
          { en: "Your tea isn't as strong as mine.", de: "Dein Tee ist nicht so stark wie meiner." }
        ]
      },
      questions: [
        { type: "fill", prompt: "My bag is ___ than yours. (heavy)", accept: ["heavier"] },
        { type: "mc", prompt: "This film is ___ than the book.", options: ["more better", "better", "more good", "best"], answer: 1 },
        { type: "fill", prompt: "It's the ___ city I've seen. (large)", accept: ["largest"] },
        { type: "mc", prompt: "Richtig:", options: ["more easy", "easier", "easyer", "most easy (Vergleich zweier)"], answer: 1 },
        { type: "order", prompt: "Gleichheit", words: ["She", "is", "as", "fast", "as", "him"], answer: "She is as fast as him" },
        { type: "translate", prompt: "Das ist das teuerste Hotel.", accept: ["this is the most expensive hotel", "that's the most expensive hotel", "that is the most expensive hotel"] },
        { type: "listen", prompt: "Was hörst du?", speak: "Today is colder than yesterday.", options: ["Today is colder than yesterday.", "Today is more cold than yesterday.", "Today is the colder than yesterday."], answer: 0 }
      ]
    },
    {
      id: "b1-perfect",
      level: "B1",
      title: "Present Perfect",
      kicker: "Die Brücke zur Gegenwart",
      minutes: 9,
      xp: 26,
      emoji: "🌉",
      theory: {
        title: "Nicht ‚Perfekt‘ — sondern: es wirkt noch.",
        lead: "have/has + Past Participle. Ergebnis jetzt, Erfahrung im Leben, oder seit wann (for/since).",
        points: [
          { h: "Ergebnis", p: "I've lost my keys. (Ich habe sie jetzt nicht.)" },
          { h: "Erfahrung", p: "Have you ever been to Japan? never / ever / already / yet / just." },
          { h: "for / since", p: "for two years (Dauer) · since 2022 (Startpunkt). I've lived here since May." },
          { h: "Nicht mit fertigem Zeitpunkt", p: "I saw her yesterday — Simple Past. I've seen her this week — der Zeitraum lebt noch." }
        ],
        examples: [
          { en: "She has just left.", de: "Sie ist gerade gegangen." },
          { en: "Have you finished yet?", de: "Bist du schon fertig?" },
          { en: "We've known each other for a decade.", de: "Wir kennen uns seit zehn Jahren." }
        ]
      },
      questions: [
        { type: "fill", prompt: "I ___ never eaten sushi. (have)", accept: ["have"] },
        { type: "mc", prompt: "Welcher Satz ist richtig?", options: ["I have seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday."], answer: 1, tip: "yesterday schließt Simple Past ein." },
        { type: "mc", prompt: "We've lived here ___ 2019.", options: ["for", "since", "from", "at"], answer: 1 },
        { type: "order", prompt: "Frage", words: ["Have", "you", "ever", "been", "to", "Lisbon"], answer: "Have you ever been to Lisbon" },
        { type: "fill", prompt: "She has ___ left. (gerade)", accept: ["just"] },
        { type: "translate", prompt: "Ich habe meine Schlüssel verloren. (und sie sind weg)", accept: ["i have lost my keys", "i've lost my keys"] },
        { type: "listen", prompt: "Was hörst du?", speak: "They haven't finished yet.", options: ["They didn't finished yet.", "They haven't finished yet.", "They hasn't finished yet."], answer: 1 }
      ]
    },
    {
      id: "b1-conditionals",
      level: "B1",
      title: "If-Sätze I & II",
      kicker: "Bedingungen",
      minutes: 9,
      xp: 26,
      emoji: "🔀",
      theory: {
        title: "Zwei Welten: realistisch und gedacht.",
        lead: "Typ 1: möglich in der Zukunft. Typ 2: unwahrscheinlich oder hypothetisch jetzt.",
        points: [
          { h: "Typ 1", p: "If + Present, will + Infinitiv. If it rains, we'll stay in." },
          { h: "Typ 2", p: "If + Past, would + Infinitiv. If I had time, I would cook. (Ich habe keine Zeit.)" },
          { h: "were", p: "If I were you… — fest, auch bei I/he/she." },
          { h: "Komma", p: "Komma, wenn if vorne steht. Kein Komma, wenn der Hauptsatz vorne steht." }
        ],
        examples: [
          { en: "If you study, you'll pass.", de: "Wenn du lernst, wirst du bestehen." },
          { en: "If I won the lottery, I'd travel.", de: "Wenn ich im Lotto gewinnen würde, würde ich reisen." },
          { en: "If I were you, I'd call her.", de: "An deiner Stelle würde ich sie anrufen." }
        ]
      },
      questions: [
        { type: "mc", prompt: "If it ___ tomorrow, we'll cancel. (rain)", options: ["will rain", "rains", "rained", "would rain"], answer: 1 },
        { type: "mc", prompt: "If I ___ rich, I'd buy a cabin.", options: ["am", "will be", "were", "would be"], answer: 2 },
        { type: "fill", prompt: "If she calls, I ___ answer. (will)", accept: ["will"] },
        { type: "order", prompt: "Typ 2", words: ["If", "I", "knew", "I", "would", "tell", "you"], answer: "If I knew I would tell you" },
        { type: "translate", prompt: "Wenn ich du wäre, würde ich bleiben.", accept: ["if i were you i would stay", "if i were you, i would stay", "if i were you i'd stay", "if i were you, i'd stay"] },
        { type: "listen", prompt: "Was hörst du?", speak: "If we leave now, we'll catch the train.", options: ["If we left now, we'd catch the train.", "If we leave now, we'll catch the train.", "If we will leave now, we catch the train."], answer: 1 },
        { type: "mc", prompt: "Typ 2 beschreibt vor allem:", options: ["eine sichere Zukunft", "eine Hypothese / Irrealis", "eine abgeschlossene Vergangenheit", "einen Befehl"], answer: 1 }
      ]
    },
    {
      id: "b1-modals",
      level: "B1",
      title: "Modalverben",
      kicker: "können, müssen, dürfen",
      minutes: 8,
      xp: 24,
      emoji: "🎛️",
      theory: {
        title: "Modals färben den Satz — sie beugen sich nicht.",
        lead: "can, could, may, might, must, should, will, would + Infinitiv ohne to. Kein -s, kein did.",
        points: [
          { h: "can / could", p: "Fähigkeit und informelle Erlaubnis. could auch höflicher und hypothetisch." },
          { h: "must / have to", p: "must = Sprecher sieht Notwendigkeit. have to = äußere Regel. mustn't = Verbot. don't have to = nicht nötig." },
          { h: "should", p: "Rat. You should sleep more." },
          { h: "may / might", p: "Erlaubnis (may) und Wahrscheinlichkeit (beide). It might rain." }
        ],
        examples: [
          { en: "You mustn't park here.", de: "Du darfst hier nicht parken." },
          { en: "You don't have to come.", de: "Du musst nicht kommen. (kein Zwang)" },
          { en: "She might be at work.", de: "Sie könnte bei der Arbeit sein." }
        ]
      },
      questions: [
        { type: "mc", prompt: "Kein Zwang: You ___ pay today.", options: ["mustn't", "don't have to", "must", "can't"], answer: 1, tip: "don't have to ≠ mustn't." },
        { type: "mc", prompt: "Verbot:", options: ["You don't have to smoke here.", "You mustn't smoke here.", "You must to smoke here."], answer: 1 },
        { type: "fill", prompt: "You ___ see a doctor. (Rat, should)", accept: ["should"] },
        { type: "mc", prompt: "Richtig:", options: ["She cans swim.", "She can swims.", "She can swim.", "She can to swim."], answer: 2 },
        { type: "translate", prompt: "Es könnte regnen.", accept: ["it might rain", "it may rain", "it could rain"] },
        { type: "listen", prompt: "Was hörst du?", speak: "You don't have to wait.", options: ["You mustn't wait.", "You don't have to wait.", "You must to wait."], answer: 1 },
        { type: "order", prompt: "Satz", words: ["He", "might", "be", "late"], answer: "He might be late" }
      ]
    },
    {
      id: "b1-passive",
      level: "B1",
      title: "Passiv",
      kicker: "Wenn die Handlung zählt",
      minutes: 8,
      xp: 24,
      emoji: "🏗️",
      theory: {
        title: "Das Objekt wird zum Star.",
        lead: "be + Past Participle. Wir nutzen es, wenn der Handelnde unwichtig, unbekannt oder offensichtlich ist.",
        points: [
          { h: "Present", p: "English is spoken here." },
          { h: "Past", p: "The window was broken last night." },
          { h: "by", p: "Nur wenn der Handelnde relevant ist: The novel was written by Woolf." },
          { h: "Wechsel", p: "They make cars in Japan. → Cars are made in Japan." }
        ],
        examples: [
          { en: "My bike was stolen.", de: "Mein Rad wurde gestohlen." },
          { en: "The results will be published tomorrow.", de: "Die Ergebnisse werden morgen veröffentlicht." },
          { en: "These chairs are made of oak.", de: "Diese Stühle sind aus Eiche." }
        ]
      },
      questions: [
        { type: "mc", prompt: "This room ___ every day.", options: ["cleans", "is cleaned", "is cleaning", "cleaned"], answer: 1 },
        { type: "fill", prompt: "The letters ___ sent yesterday. (be)", accept: ["were"] },
        { type: "mc", prompt: "Aktiv → Passiv: Someone stole my bag.", options: ["My bag stole.", "My bag was stolen.", "My bag is stole.", "My bag has steal."], answer: 1 },
        { type: "order", prompt: "Passiv", words: ["The", "film", "was", "directed", "by", "Nolan"], answer: "The film was directed by Nolan" },
        { type: "translate", prompt: "Englisch wird hier gesprochen.", accept: ["english is spoken here", "english is spoken here."] },
        { type: "listen", prompt: "Was hörst du?", speak: "The museum was closed in 2020.", options: ["The museum was closed in 2020.", "The museum closed was in 2020.", "The museum is close in 2020."], answer: 0 },
        { type: "mc", prompt: "Wann Passiv?", options: ["Wenn du den Täter betonen willst", "Wenn die Handlung/das Ergebnis im Fokus steht", "Nur in der Vergangenheit"], answer: 1 }
      ]
    },
    {
      id: "b2-reported",
      level: "B2",
      title: "Indirekte Rede",
      kicker: "Was jemand sagte",
      minutes: 9,
      xp: 28,
      emoji: "💬",
      theory: {
        title: "Die Zeit rückt einen Schritt zurück.",
        lead: "Wenn das Einleitungverb in der Vergangenheit steht (said, told), wandern die Zeiten: Present → Past, will → would, Past → Past Perfect.",
        points: [
          { h: "said vs told", p: "told braucht ein Objekt: she told me. said nicht: she said (that)…" },
          { h: "Backshift", p: "I'm tired → She said she was tired. I'll help → He said he would help." },
          { h: "Fragen", p: "if/whether bei Ja/Nein. Wortstellung wie Aussage: He asked where I lived." },
          { h: "Kein Shift", p: "Wenn etwas immer noch wahr ist, oft ohne: She said the earth is round." }
        ],
        examples: [
          { en: "“I work here.” → She said she worked there.", de: "Ortswechsel: here → there." },
          { en: "“Did you call?” → He asked if I had called.", de: "Frage + Backshift." },
          { en: "She told me to wait.", de: "Befehl: told + Objekt + to-Infinitiv." }
        ]
      },
      questions: [
        { type: "mc", prompt: "“I am busy.” → She said she ___ busy.", options: ["is", "was", "were", "had been"], answer: 1 },
        { type: "mc", prompt: "Richtig:", options: ["She said me the truth.", "She told me the truth.", "She told the truth me."], answer: 1 },
        { type: "fill", prompt: "“I'll come.” → He said he ___ come.", accept: ["would"] },
        { type: "mc", prompt: "“Where do you live?” → She asked …", options: ["where do I live", "where I lived", "where did I live", "where I live?"], answer: 1 },
        { type: "order", prompt: "Indirekte Frage", words: ["He", "asked", "if", "I", "was", "ready"], answer: "He asked if I was ready" },
        { type: "translate", prompt: "Sie sagte, dass sie müde war.", accept: ["she said that she was tired", "she said she was tired"] },
        { type: "listen", prompt: "Was hörst du?", speak: "They told us to stay outside.", options: ["They said us to stay outside.", "They told us to stay outside.", "They told to us stay outside."], answer: 1 }
      ]
    },
    {
      id: "b2-phrasal",
      level: "B2",
      title: "Phrasal Verbs",
      kicker: "give up, look after, turn down",
      minutes: 8,
      xp: 26,
      emoji: "🧩",
      theory: {
        title: "Die Bedeutung sitzt nicht im Verb allein.",
        lead: "Verb + Partikel. Manche trennbar (turn the radio down), manche nicht (look after the kids — nicht look the kids after).",
        points: [
          { h: "Trennbare", p: "Objekt dazwischen möglich: turn it off. Pronomen muss in die Mitte: turn it off, nicht turn off it." },
          { h: "Untrennbare", p: "look after, get over, run into — Partikel bleibt am Verb." },
          { h: "Drei Wörter", p: "look forward to, put up with, get on with — to/with gehören dazu." },
          { h: "Lernen im Satz", p: "Nicht als Liste. Immer mit Objekt und Mini-Szene." }
        ],
        examples: [
          { en: "She gave up sugar in March.", de: "Sie hat im März Zucker aufgegeben." },
          { en: "Can you look after the plants?", de: "Kannst du auf die Pflanzen aufpassen?" },
          { en: "They called the meeting off.", de: "Sie haben das Meeting abgesagt." }
        ]
      },
      questions: [
        { type: "mc", prompt: "aufgeben (Hobby):", options: ["give in", "give up", "give out", "give over"], answer: 1 },
        { type: "mc", prompt: "Richtig mit Pronomen:", options: ["Turn off it.", "Turn it off.", "Off turn it."], answer: 1 },
        { type: "fill", prompt: "Who will look ___ the dog?", accept: ["after"] },
        { type: "mc", prompt: "I'm looking forward ___ the trip.", options: ["to", "for", "at", "on"], answer: 0 },
        { type: "translate", prompt: "Er hat das Angebot abgelehnt. (turn down)", accept: ["he turned down the offer", "he turned the offer down"] },
        { type: "listen", prompt: "Was hörst du?", speak: "We ran into Maya at the market.", options: ["We ran into Maya at the market.", "We ran Maya into at the market.", "We run to Maya at the market."], answer: 0 },
        { type: "mc", prompt: "put up with bedeutet:", options: ["einpacken", "ertragen / hinnehmen", "hochheben", "anrufen"], answer: 1 }
      ]
    },
    {
      id: "b2-if3",
      level: "B2",
      title: "If-Satz Typ 3",
      kicker: "Was nicht mehr zu ändern ist",
      minutes: 8,
      xp: 26,
      emoji: "🕰️",
      theory: {
        title: "Reue, Kritik, alternative Vergangenheit.",
        lead: "If + Past Perfect, would have + Past Participle. Die Bedingung ist vorbei. Die Folge auch.",
        points: [
          { h: "Form", p: "If I had left earlier, I would have caught the train." },
          { h: "Kurz", p: "If I'd known, I would've called. In der Sprache fast immer kontrahiert." },
          { h: "Gemischt", p: "If I had studied medicine, I would be a doctor now. (Vergangenheit → Gegenwart)" },
          { h: "Nicht will have", p: "Kein will in der if-Klausel." }
        ],
        examples: [
          { en: "If you had told me, I would have helped.", de: "Wenn du es mir gesagt hättest, hätte ich geholfen." },
          { en: "She wouldn't have been late if the bus had come.", de: "Sie wäre nicht zu spät gekommen, wenn der Bus gekommen wäre." },
          { en: "If I'd seen the sign, I'd be at home now.", de: "Gemischt: dann wäre ich jetzt zu Hause." }
        ]
      },
      questions: [
        { type: "mc", prompt: "If I ___ you, I would have stayed. (see)", options: ["saw", "had seen", "would see", "have seen"], answer: 1 },
        { type: "fill", prompt: "We would ___ won if he had played. (have)", accept: ["have"] },
        { type: "mc", prompt: "Richtig:", options: ["If I would have known…", "If I had known…", "If I have known…"], answer: 1 },
        { type: "order", prompt: "Typ 3", words: ["If", "she", "had", "asked", "I", "would", "have", "said", "yes"], answer: "If she had asked I would have said yes" },
        { type: "translate", prompt: "Wenn wir früher gegangen wären, hätten wir den Zug bekommen.", accept: ["if we had left earlier we would have caught the train", "if we had left earlier, we would have caught the train", "if we'd left earlier we would have caught the train", "if we'd left earlier, we would've caught the train"] },
        { type: "listen", prompt: "Was hörst du?", speak: "If they had called, I would have come.", options: ["If they called, I would come.", "If they had called, I would have come.", "If they would have called, I had come."], answer: 1 },
        { type: "mc", prompt: "Typ 3 spricht über:", options: ["eine mögliche Zukunft", "eine alternative Vergangenheit", "eine Gewohnheit"], answer: 1 }
      ]
    }
  ],

  decks: [
    {
      id: "alltag",
      title: "Alltag",
      blurb: "Küche, Tür, Termin — Wörter, die du jeden Tag brauchst.",
      color: "#E8B84A",
      cards: [
        { en: "appointment", de: "Termin", ex: "I have an appointment at three.", ipa: "/əˈpɔɪntmənt/" },
        { en: "enough", de: "genug", ex: "That's enough sugar.", ipa: "/ɪˈnʌf/" },
        { en: "already", de: "schon / bereits", ex: "I've already eaten.", ipa: "/ɔːlˈredi/" },
        { en: "still", de: "immer noch", ex: "She's still at work.", ipa: "/stɪl/" },
        { en: "yet", de: "schon / noch (Fragen, Negation)", ex: "Have you finished yet?", ipa: "/jet/" },
        { en: "borrow", de: "sich etwas leihen", ex: "Can I borrow your charger?", ipa: "/ˈbɒrəʊ/" },
        { en: "lend", de: "jemandem etwas leihen", ex: "I'll lend you my keys.", ipa: "/lend/" },
        { en: "remind", de: "jemanden erinnern", ex: "Remind me to call her.", ipa: "/rɪˈmaɪnd/" },
        { en: "remember", de: "sich erinnern", ex: "I can't remember his name.", ipa: "/rɪˈmembə/" },
        { en: "leave", de: "gehen / lassen", ex: "We leave at eight.", ipa: "/liːv/" },
        { en: "forget", de: "vergessen", ex: "Don't forget your passport.", ipa: "/fəˈɡet/" },
        { en: "hurry", de: "sich beeilen", ex: "Hurry up — the bus is here.", ipa: "/ˈhʌri/" }
      ]
    },
    {
      id: "reisen",
      title: "Reisen",
      blurb: "Bahnsteig, Gate, Umsteigen — ohne Panik am Schalter.",
      color: "#2F6B5A",
      cards: [
        { en: "platform", de: "Bahnsteig", ex: "The train leaves from platform 4.", ipa: "/ˈplætfɔːm/" },
        { en: "delay", de: "Verspätung", ex: "There's a short delay.", ipa: "/dɪˈleɪ/" },
        { en: "luggage", de: "Gepäck (uncountable)", ex: "How much luggage do you have?", ipa: "/ˈlʌɡɪdʒ/" },
        { en: "return ticket", de: "Rückfahrkarte", ex: "A return to Manchester, please.", ipa: "" },
        { en: "change", de: "umsteigen / Wechselgeld", ex: "You have to change in Cologne.", ipa: "/tʃeɪndʒ/" },
        { en: "gate", de: "Flugsteig", ex: "Please proceed to gate B12.", ipa: "/ɡeɪt/" },
        { en: "boarding pass", de: "Bordkarte", ex: "Keep your boarding pass handy.", ipa: "" },
        { en: "book", de: "buchen", ex: "I booked a small hotel.", ipa: "/bʊk/" },
        { en: "cancel", de: "stornieren / absagen", ex: "They cancelled the flight.", ipa: "/ˈkænsəl/" },
        { en: "arrival", de: "Ankunft", ex: "Arrival is at 16.20.", ipa: "/əˈraɪvəl/" },
        { en: "departure", de: "Abfahrt / Abflug", ex: "Departure hall is upstairs.", ipa: "/dɪˈpɑːtʃə/" },
        { en: "lost property", de: "Fundbüro", ex: "Try lost property.", ipa: "" }
      ]
    },
    {
      id: "essen",
      title: "Essen",
      blurb: "Bestellen, ablehnen, nachwürzen — am Tisch souverän.",
      color: "#E85D4C",
      cards: [
        { en: "starter", de: "Vorspeise", ex: "I'll have the soup as a starter.", ipa: "/ˈstɑːtə/" },
        { en: "main course", de: "Hauptgericht", ex: "What's your main course?", ipa: "" },
        { en: "bill", de: "Rechnung (BE)", ex: "Could we have the bill, please?", ipa: "/bɪl/" },
        { en: "tip", de: "Trinkgeld", ex: "Shall we leave a tip?", ipa: "/tɪp/" },
        { en: "spicy", de: "scharf gewürzt", ex: "Is this dish very spicy?", ipa: "/ˈspaɪsi/" },
        { en: "allergic", de: "allergisch", ex: "I'm allergic to nuts.", ipa: "/əˈlɜːdʒɪk/" },
        { en: "delicious", de: "köstlich", ex: "This is delicious.", ipa: "/dɪˈlɪʃəs/" },
        { en: "raw", de: "roh", ex: "I prefer raw vegetables.", ipa: "/rɔː/" },
        { en: "boil", de: "kochen (in Wasser)", ex: "Boil the potatoes for ten minutes.", ipa: "/bɔɪl/" },
        { en: "bake", de: "backen", ex: "She baked a loaf this morning.", ipa: "/beɪk/" },
        { en: "taste", de: "schmecken / kosten", ex: "Taste this — it's perfect.", ipa: "/teɪst/" },
        { en: "still water", de: "stilles Wasser", ex: "Still water, please.", ipa: "" }
      ]
    },
    {
      id: "arbeit",
      title: "Arbeit",
      blurb: "Mails, Deadlines, höfliche Absagen.",
      color: "#3D4F7C",
      cards: [
        { en: "deadline", de: "Frist", ex: "The deadline is Friday.", ipa: "/ˈdedlaɪn/" },
        { en: "shift", de: "Schicht", ex: "I'm on the early shift.", ipa: "/ʃɪft/" },
        { en: "colleague", de: "Kollege/in", ex: "A colleague will join us.", ipa: "/ˈkɒliːɡ/" },
        { en: "meeting", de: "Besprechung", ex: "The meeting starts at ten.", ipa: "/ˈmiːtɪŋ/" },
        { en: "salary", de: "Gehalt", ex: "We discussed the salary.", ipa: "/ˈsæləri/" },
        { en: "apply", de: "sich bewerben", ex: "I applied for the role.", ipa: "/əˈplaɪ/" },
        { en: "resign", de: "kündigen", ex: "She resigned in June.", ipa: "/rɪˈzaɪn/" },
        { en: "overtime", de: "Überstunden", ex: "I did two hours of overtime.", ipa: "/ˈəʊvətaɪm/" },
        { en: "feedback", de: "Rückmeldung", ex: "Thanks for the feedback.", ipa: "/ˈfiːdbæk/" },
        { en: "remote", de: "remote / von zu Hause", ex: "I work remote on Fridays.", ipa: "/rɪˈməʊt/" },
        { en: "responsible", de: "verantwortlich", ex: "I'm responsible for the budget.", ipa: "/rɪˈspɒnsəbəl/" },
        { en: "postpone", de: "verschieben", ex: "Let's postpone the call.", ipa: "/pəˈspəʊn/" }
      ]
    },
    {
      id: "gefuehle",
      title: "Gefühle",
      blurb: "Nicht nur happy und sad — die Zwischentöne.",
      color: "#8B4D6B",
      cards: [
        { en: "anxious", de: "ängstlich / besorgt", ex: "I feel anxious before flights.", ipa: "/ˈæŋkʃəs/" },
        { en: "proud", de: "stolz", ex: "I'm proud of you.", ipa: "/praʊd/" },
        { en: "embarrassed", de: "verlegen / peinlich berührt", ex: "I was embarrassed by the silence.", ipa: "/ɪmˈbærəst/" },
        { en: "relieved", de: "erleichtert", ex: "I'm so relieved it's over.", ipa: "/rɪˈliːvd/" },
        { en: "jealous", de: "eifersüchtig", ex: "Don't be jealous.", ipa: "/ˈdʒeləs/" },
        { en: "lonely", de: "einsam", ex: "The first week felt lonely.", ipa: "/ˈləʊnli/" },
        { en: "grateful", de: "dankbar", ex: "I'm grateful for your help.", ipa: "/ˈɡreɪtfəl/" },
        { en: "overwhelmed", de: "überwältigt", ex: "She felt overwhelmed by the news.", ipa: "/ˌəʊvəˈwelmd/" },
        { en: "curious", de: "neugierig", ex: "I'm curious about the ending.", ipa: "/ˈkjʊəriəs/" },
        { en: "disappointed", de: "enttäuscht", ex: "We were disappointed with the meal.", ipa: "/ˌdɪsəˈpɔɪntɪd/" },
        { en: "calm", de: "ruhig", ex: "Try to stay calm.", ipa: "/kɑːm/" },
        { en: "confident", de: "selbstsicher", ex: "He sounded confident.", ipa: "/ˈkɒnfɪdənt/" }
      ]
    },
    {
      id: "falsche-freunde",
      title: "Falsche Freunde",
      blurb: "Wörter, die Deutschsprachige fast immer falsch nehmen.",
      color: "#C45C26",
      cards: [
        { en: "actually", de: "eigentlich / in Wirklichkeit (nicht ‚aktuell‘)", ex: "Actually, I disagree.", ipa: "/ˈæktʃuəli/" },
        { en: "currently", de: "derzeit / aktuell", ex: "She's currently in Lisbon.", ipa: "/ˈkʌrəntli/" },
        { en: "become", de: "werden (nicht ‚bekommen‘)", ex: "He became a teacher.", ipa: "/bɪˈkʌm/" },
        { en: "get", de: "bekommen / holen / werden", ex: "Did you get my email?", ipa: "/ɡet/" },
        { en: "gift", de: "Geschenk (nicht Gift)", ex: "What a thoughtful gift.", ipa: "/ɡɪft/" },
        { en: "poison", de: "Gift", ex: "Keep that away — it's poison.", ipa: "/ˈpɔɪzən/" },
        { en: "sensible", de: "vernünftig (nicht sensitiv)", ex: "That's a sensible plan.", ipa: "/ˈsensəbəl/" },
        { en: "sensitive", de: "empfindsam / empfindlich", ex: "It's a sensitive topic.", ipa: "/ˈsensətɪv/" },
        { en: "eventually", de: "schließlich (nicht eventuell)", ex: "We eventually found a taxi.", ipa: "/ɪˈventʃuəli/" },
        { en: "possibly", de: "möglicherweise / eventuell", ex: "I might possibly be late.", ipa: "/ˈpɒsəbli/" },
        { en: "fabric", de: "Stoff / Gewebe (nicht Fabrik)", ex: "I love this fabric.", ipa: "/ˈfæbrɪk/" },
        { en: "factory", de: "Fabrik", ex: "She works in a factory.", ipa: "/ˈfæktəri/" }
      ]
    }
  ],

  grammar: [
    {
      id: "zeiten",
      title: "Zeiten auf einen Blick",
      teaser: "Wann welche Zeit — ohne die 14-Namen-Panik.",
      body: [
        { h: "Simple Present", p: "Muster und Fakten. She works here. The shop opens at nine." },
        { h: "Present Progressive", p: "Szene jetzt oder vorübergehend. She's working late this week." },
        { h: "Simple Past", p: "Abgeschlossen, oft mit Zeitpunkt. We met in 2019." },
        { h: "Present Perfect", p: "Verbindung zur Jetztzeit. I've lost my keys. Have you ever…?" },
        { h: "Past Perfect", p: "Noch früher als eine andere Vergangenheit. She had left when I arrived." },
        { h: "will / going to", p: "will: spontan, Prognose. going to: Absicht, sichtbares Indiz." }
      ]
    },
    {
      id: "artikel",
      title: "Artikel ohne Ratespiel",
      teaser: "a, an, the, oder nichts.",
      body: [
        { h: "Neu vs. bekannt", p: "I bought a lamp. The lamp is too big." },
        { h: "Klang, nicht Buchstabe", p: "an hour, a university, an MBA." },
        { h: "Unzählbar allgemein", p: "Information, advice, furniture, luggage — kein a, oft kein Plural." },
        { h: "Institution", p: "at school / in hospital (BE, als Rolle). the school = das Gebäude." }
      ]
    },
    {
      id: "satzbau",
      title: "Satzbau",
      teaser: "Englisch steht nicht so frei wie Deutsch.",
      body: [
        { h: "SVO", p: "I like this song. Nicht: I this song like." },
        { h: "Ort vor Zeit? Zeit oft am Ende", p: "I met her in Berlin in 2021. Adverbien der Häufigkeit vor dem Vollverb: She often runs." },
        { h: "Fragen", p: "Hilfsverb vor das Subjekt. Do you know…? Where does she live?" },
        { h: "Negation", p: "am/is/are/was/were/modals selbst. Sonst do/does/did + not + Infinitiv." }
      ]
    },
    {
      id: "praepositionen",
      title: "Präpositionen",
      teaser: "Bilder statt Übersetzen.",
      body: [
        { h: "in / on / at", p: "in = Raum oder langer Zeitraum. on = Fläche oder Tag. at = Punkt." },
        { h: "since / for", p: "since 2019 · for six years. Present Perfect als Partner." },
        { h: "to / at", p: "go to the station. arrive at the station. arrive in a city." },
        { h: "Abhängig vom Verb", p: "depend on, listen to, wait for, look at, good at." }
      ]
    },
    {
      id: "if",
      title: "If-Sätze",
      teaser: "Drei Zeiten, drei Welten.",
      body: [
        { h: "Typ 0", p: "If you heat ice, it melts. Immer wahr." },
        { h: "Typ 1", p: "If it rains, we'll stay. Mögliche Zukunft." },
        { h: "Typ 2", p: "If I had time, I'd cook. Irreal jetzt." },
        { h: "Typ 3", p: "If I had left, I would have caught it. Irreal vergangen." }
      ]
    },
    {
      id: "modals",
      title: "Modalverben",
      teaser: "Die feinen Unterschiede, die Tests lieben.",
      body: [
        { h: "must vs have to", p: "must oft innere Notwendigkeit. have to oft Regel von außen." },
        { h: "mustn't vs don't have to", p: "Verbot gegen fehlenden Zwang." },
        { h: "should", p: "Rat, nicht Befehl." },
        { h: "can / could / be able to", p: "can jetzt. could Vergangenheit oder höflich. be able to für andere Zeiten." }
      ]
    }
  ],

  placement: [
    { q: "She ___ from Portugal.", options: ["am", "is", "are", "be"], answer: 1, level: "A1" },
    { q: "I ___ coffee every morning.", options: ["drinks", "drink", "drinking", "am drink"], answer: 1, level: "A1" },
    { q: "We ___ to Rome last year.", options: ["go", "gone", "went", "have go"], answer: 2, level: "A2" },
    { q: "Look! The kids ___ in the garden.", options: ["play", "plays", "are playing", "played"], answer: 2, level: "A2" },
    { q: "I have lived here ___ 2018.", options: ["for", "since", "from", "at"], answer: 1, level: "B1" },
    { q: "If I ___ you, I'd take the job.", options: ["am", "was being", "were", "will be"], answer: 2, level: "B1" },
    { q: "The window ___ last night.", options: ["broke", "was broken", "is broke", "has break"], answer: 1, level: "B1" },
    { q: "She asked me where I ___.", options: ["do live", "lived", "am living yesterday", "live did"], answer: 1, level: "B2" },
    { q: "If they had called, we ___ come.", options: ["will", "would", "would have", "had"], answer: 2, level: "B2" },
    { q: "I'm looking forward ___ the weekend.", options: ["to", "for", "at", "on"], answer: 0, level: "B2" }
  ],

  tips: [
    "Zehn echte Minuten schlagen eine Stunde ‚ich sollte‘.",
    "Sprich die Antwort leise mit. Der Mund muss die Form kennen.",
    "Ein Satz mit neuem Wort ist mehr wert als eine Liste von zwölf.",
    "Fehler sind Daten. Lies die Erklärung, nicht nur das Grün."
  ]
};
