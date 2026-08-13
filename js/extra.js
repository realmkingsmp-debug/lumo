/* Extra content — videos, lessons, stories, talks, verbs */
(() => {
  const D = window.LUMO_DATA;
  const q = (type, prompt, extra) => ({ type, prompt, ...extra });

  D.videos = [
    { id: "v-present", yt: "xFsYrTIndhI", title: "Present Simple & Continuous", ch: "BBC Learning English", mins: 6, level: "A2", topic: "Grammatik",
      blurb: "Wann do you work — und wann are you working. Sechs Minuten, dann sitzt der Unterschied.",
      lesson: "a1-present",
      quiz: [
        { q: "I ___ to work every day.", options: ["am going", "go", "going"], a: 1 },
        { q: "Look! She ___ the bus.", options: ["catches", "is catching", "catch"], a: 1 },
        { q: "Water ___ at 100°C.", options: ["is boiling", "boil", "boils"], a: 2 }
      ]},
    { id: "v-present2", yt: "X6LuWwb9whM", title: "How to use present tenses", ch: "BBC · 6 Minute Grammar", mins: 6, level: "A2", topic: "Grammatik",
      blurb: "Catherine und Finn räumen die Gegenwart auf.",
      lesson: "a2-progressive",
      quiz: [
        { q: "Right now I ___ a video.", options: ["watch", "am watching", "watched"], a: 1 },
        { q: "He usually ___ tea.", options: ["drinks", "is drinking", "drink"], a: 0 }
      ]},
    { id: "v-gameshow", yt: "OsW5sV3GMDM", title: "Grammar Gameshow: Present", ch: "BBC Learning English", mins: 7, level: "A2", topic: "Grammatik",
      blurb: "Quizshow-Format. Du darfst mitraten.",
      lesson: "a2-progressive",
      quiz: [
        { q: "Gameshows nutzen oft das Present Simple für …", options: ["einmalige gestrige Events", "Regeln und Gewohnheiten", "nur Zukunft"], a: 1 }
      ]},
    { id: "v-articles", yt: "ryRu8zFCKZE", title: "a, an, the", ch: "BBC · 6 Minute Grammar", mins: 6, level: "A1", topic: "Grammatik",
      blurb: "Der Klassiker, der Deutschsprachige nervt — hier in sechs Minuten.",
      lesson: "a1-articles",
      quiz: [
        { q: "___ hour later we left.", options: ["A", "An", "The"], a: 1 },
        { q: "I like ___ music.", options: ["a", "the", "kein Artikel (allgemein)"], a: 2 }
      ]},
    { id: "v-perfect", yt: "jwmKjgwlMk8", title: "Present Perfect vs Past Simple", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B1", topic: "Grammatik",
      blurb: "Drei Regeln, wann which tense. Das Video, das viele Prüfungen rettet.",
      lesson: "b1-perfect",
      quiz: [
        { q: "I ___ her yesterday.", options: ["have seen", "saw", "seen"], a: 1 },
        { q: "Have you ever ___ to Japan?", options: ["went", "gone", "been"], a: 2 }
      ]},
    { id: "v-if2", yt: "3OuqzHxlrHc", title: "Second conditional", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B1", topic: "Grammatik",
      blurb: "If I won the lottery… — die irreale Gegenwart.",
      lesson: "b1-conditionals",
      quiz: [
        { q: "If I ___ rich, I'd travel.", options: ["am", "were", "will be"], a: 1 },
        { q: "Typ 2 spricht über …", options: ["sichere Zukunft", "Hypothese jetzt", "abgeschlossene Vergangenheit"], a: 1 }
      ]},
    { id: "v-if3", yt: "P4_kqBsj2sE", title: "Third conditional", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B2", topic: "Grammatik",
      blurb: "Reue auf Englisch: If I had left earlier…",
      lesson: "b2-if3",
      quiz: [
        { q: "If she had called, I ___ come.", options: ["would", "would have", "will have"], a: 1 }
      ]},
    { id: "v-goingto", yt: "-8660VeIj4U", title: "Present continuous & going to", ch: "BBC · 6 Minute Grammar", mins: 6, level: "A2", topic: "Grammatik",
      blurb: "Pläne, die schon stehen — und Pläne, die du beschlossen hast.",
      lesson: "a2-will",
      quiz: [
        { q: "I've decided: I ___ start running.", options: ["will", "am going to", "going"], a: 1 }
      ]},
    { id: "v-modals", yt: "ZXN3wROCpfs", title: "may, might, could", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B1", topic: "Grammatik",
      blurb: "Wahrscheinlichkeit ohne Ratespiel.",
      lesson: "b1-modals",
      quiz: [
        { q: "It ___ rain later. (möglich)", options: ["must", "might", "mustn't"], a: 1 }
      ]},
    { id: "v-phrasal", yt: "FBmjH6nh5-k", title: "4 types of phrasal verbs", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B2", topic: "Grammatik",
      blurb: "Trennen oder nicht trennen — die vier Typen.",
      lesson: "b2-phrasal",
      quiz: [
        { q: "Turn ___ the radio. (Pronomen it)", options: ["off it", "it off", "off of it"], a: 1 }
      ]},
    { id: "v-phrasal2", yt: "Gqu-bgwML00", title: "How to use phrasals", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B2", topic: "Grammatik",
      blurb: "Noch eine Runde Partikel.",
      lesson: "b2-phrasal",
      quiz: [
        { q: "look after ist …", options: ["trennbar", "untrennbar", "kein Phrasal"], a: 1 }
      ]},
    { id: "v-usedto", yt: "V2quIYo41Ig", title: "used to & would", ch: "BBC · 6 Minute Grammar", mins: 6, level: "B1", topic: "Grammatik",
      blurb: "Frühere Gewohnheiten, die heute nicht mehr gelten.",
      lesson: "b1-usedto",
      quiz: [
        { q: "I ___ live in York. (früher, nicht mehr)", options: ["use to", "used to", "am used to"], a: 1 }
      ]},
    { id: "v-irreg", yt: "aPgtdZ_urZk", title: "Past simple irregular verbs", ch: "Learn English", mins: 8, level: "A2", topic: "Grammatik",
      blurb: "went, saw, bought — die unregelmäßigen, die jeder braucht.",
      lesson: "a2-past",
      quiz: [
        { q: "Yesterday we ___ a film. (see)", options: ["seen", "saw", "see"], a: 1 }
      ]},
    { id: "v-eiam", yt: "MqjKOZSdG90", title: "English in a Minute — Box Set", ch: "BBC Learning English", mins: 10, level: "A2", topic: "Wortschatz",
      blurb: "Viele Mini-Lektionen hintereinander. Ideal neben dem Kaffee.",
      quiz: [
        { q: "English in a Minute erklärt meist …", options: ["nur Shakespeare", "ein Wort oder eine Struktur", "Mathe"], a: 1 }
      ]},
    { id: "v-lazy", yt: "vq2x7k_nofw", title: "Exercise for the lazy", ch: "BBC · 6 Minute English", mins: 6, level: "B1", topic: "Hören",
      blurb: "Hörverstehen mit Vokabeln. Thema: Bewegung ohne Fitnessstudio.",
      quiz: [
        { q: "6 Minute English ist vor allem …", options: ["ein Hörgespräch mit Vokabeln", "ein Stummfilm", "ein Test ohne Audio"], a: 0 }
      ]},
    { id: "v-lang", yt: "fcN0BXzK8bg", title: "All about language", ch: "BBC · 6 Minute English", mins: 30, level: "B1", topic: "Hören",
      blurb: "Längeres Box-Set über Sprache selbst. Für ruhige Abende.",
      quiz: [
        { q: "Ein Box-Set hier bedeutet …", options: ["mehrere Folgen hintereinander", "nur Werbung", "ein Computerspiel"], a: 0 }
      ]},
    { id: "v-tech", yt: "GVfJi0dpwB0", title: "Technology 2", ch: "BBC · 6 Minute English", mins: 30, level: "B1", topic: "Hören",
      blurb: "Technik-Wortschatz in natürlichem Tempo.",
      quiz: [
        { q: "Gute Strategie bei 6-Minuten-Folgen:", options: ["einmal hören und schließen", "hören, Wörter notieren, nochmal hören", "nur den Titel lesen"], a: 1 }
      ]},
    { id: "v-bus", yt: "Fxi4uYmCrPo", title: "Talking about public transport", ch: "BBC · Real Easy English", mins: 8, level: "A2", topic: "Sprechen",
      blurb: "Zwei Leute, echte Sätze über Bus und Bahn.",
      quiz: [
        { q: "public transport heißt …", options: ["Privatjet", "öffentliche Verkehrsmittel", "Führerschein"], a: 1 }
      ]},
    { id: "v-street", yt: "DiivqjcWw-A", title: "Street interview conversation", ch: "Easy conversation", mins: 8, level: "A2", topic: "Sprechen",
      blurb: "Straßenumfrage — so klingt Alltag, nicht Lehrbuch.",
      quiz: [
        { q: "In Street Interviews hörst du oft …", options: ["nur Passiv", "kurze, echte Antworten", "nur Shakespeare"], a: 1 }
      ]},
    { id: "v-accent", yt: "kb5vhThC90s", title: "How to relax your accent", ch: "mmmEnglish", mins: 12, level: "B1", topic: "Aussprache",
      blurb: "Connected speech und Imitation. Mund auf, Ego aus.",
      quiz: [
        { q: "Connected speech bedeutet …", options: ["Wörter einzeln skandieren", "Laute verbinden wie Native Speaker", "nur flüstern"], a: 1 }
      ]},
    { id: "v-connect", yt: "Nbp--6rPq0Q", title: "Connected speech masterclass", ch: "Aussprache", mins: 18, level: "B2", topic: "Aussprache",
      blurb: "Linking, weak forms, der Klebstoff zwischen Wörtern.",
      quiz: [
        { q: "In natürlichem Englisch klingt 'want to' oft wie …", options: ["want two", "wanna", "one two"], a: 1 }
      ]}
  ];

  function L(o) { return o; }
  const extraLessons = [
    L({
      id: "a1-numbers", level: "A1", title: "Zahlen & Uhrzeit", kicker: "Alltag", minutes: 7, xp: 18, emoji: "🕒",
      theory: {
        title: "Zahlen sind Musik — bis 20 auswendig, danach System.",
        lead: "13–19 auf -teen, 20/30/40 auf -ty. Uhrzeit: It's half past three (BE) oder three thirty.",
        points: [
          { h: "teen vs ty", p: "thirteen ≠ thirty. Der Akzent sitzt anders: thirTEEN vs THIRty." },
          { h: "Uhr", p: "It's quarter past / half past / quarter to. Am: in the morning. Pm: in the afternoon/evening." },
          { h: "0", p: "zero, oh (Telefon), nought (BE, Zahlen)." },
          { h: "Jahre", p: "1999 = nineteen ninety-nine. 2007 = two thousand and seven / twenty oh seven." }
        ],
        examples: [
          { en: "It's quarter to eight.", de: "Es ist Viertel vor acht." },
          { en: "My number is oh seven…" , de: "Meine Nummer ist 07…" },
          { en: "The train leaves at 6.40.", de: "Der Zug fährt um 6.40." }
        ]
      },
      questions: [
        q("mc", "half past six ist:", { options: ["5.30", "6.30", "7.30", "6.15"], answer: 1 }),
        q("fill", "It's quarter ___ nine. (nach)", { accept: ["past"] }),
        q("mc", "thirty klingt anders als thirteen vor allem durch:", { options: ["die Endung und den Akzent", "Großschreibung", "Artikel"], answer: 0 }),
        q("translate", "Es ist zehn Uhr.", { accept: ["it's ten o'clock", "it is ten o'clock", "it's 10 o'clock"] }),
        q("order", "Uhrzeit", { words: ["It's", "half", "past", "two"], answer: "It's half past two" }),
        q("listen", "Was hörst du?", { speak: "The shop opens at nine thirty.", options: ["The shop opens at nine thirteen.", "The shop opens at nine thirty.", "The shop closes at nine thirty."], answer: 1 }),
        q("mc", "quarter to three =", { options: ["14.15", "2.45", "3.15"], answer: 1 })
      ]
    }),
    L({
      id: "a1-there", level: "A1", title: "there is / there are", kicker: "Existenz", minutes: 6, xp: 18, emoji: "📦",
      theory: {
        title: "Es gibt — ohne deutsches ‚es‘ zu kopieren.",
        lead: "there is + Singular / Unzählbar. there are + Plural. Frage: Is there…? Are there…?",
        points: [
          { h: "Form", p: "There's a café. There are two parks. There's milk in the fridge." },
          { h: "Negation", p: "there isn't / there aren't. There isn't any sugar." },
          { h: "some / any", p: "some in positiven Sätzen, any in Fragen und Negation (Faustregel)." },
          { h: "Nicht they are", p: "There are books ≠ They are books." }
        ],
        examples: [
          { en: "Is there a pharmacy nearby?", de: "Gibt es eine Apotheke in der Nähe?" },
          { en: "There aren't any tickets left.", de: "Es gibt keine Tickets mehr." },
          { en: "There's a problem.", de: "Es gibt ein Problem." }
        ]
      },
      questions: [
        q("fill", "There ___ a cat on the roof.", { accept: ["is"] }),
        q("fill", "There ___ three chairs.", { accept: ["are"] }),
        q("mc", "Frage:", { options: ["Is there any milk?", "Are there a milk?", "There is milk?"], answer: 0 }),
        q("order", "Satz", { words: ["There", "isn't", "any", "bread"], answer: "There isn't any bread" }),
        q("translate", "Gibt es einen Bahnhof?", { accept: ["is there a station", "is there a train station", "is there a railway station"] }),
        q("listen", "Was hörst du?", { speak: "There are two bakeries on this street.", options: ["There is two bakeries on this street.", "There are two bakeries on this street.", "They are two bakeries on this street."], answer: 1 }),
        q("mc", "There's =", { options: ["There has (immer)", "There is", "They are"], answer: 1 })
      ]
    }),
    L({
      id: "a1-can", level: "A1", title: "can / can't", kicker: "Fähigkeit", minutes: 6, xp: 18, emoji: "💪",
      theory: {
        title: "Can ist höflich, kurz und unflektiert.",
        lead: "I can swim. She can swim. Kein -s. Kein to. Frage: Can you…?",
        points: [
          { h: "Fähigkeit", p: "I can ride a bike. I can't sing." },
          { h: "Bitte", p: "Can you open the window? Could you… ist höflicher." },
          { h: "Aussprache", p: "can oft schwach /kən/. can't klar /kɑːnt/ (BE)." },
          { h: "Nicht can to", p: "I can to swim — falsch." }
        ],
        examples: [
          { en: "Can you help me?", de: "Kannst du mir helfen?" },
          { en: "She can't come today.", de: "Sie kann heute nicht kommen." },
          { en: "I can see the river from here.", de: "Ich kann den Fluss von hier sehen." }
        ]
      },
      questions: [
        q("mc", "Richtig:", { options: ["She cans swim.", "She can swims.", "She can swim."], answer: 2 }),
        q("fill", "I ___ speak Spanish. (nicht können)", { accept: ["can't", "cannot"] }),
        q("order", "Bitte", { words: ["Can", "you", "wait", "a", "moment"], answer: "Can you wait a moment" }),
        q("translate", "Kann er kochen?", { accept: ["can he cook", "can he cook?"] }),
        q("listen", "Was hörst du?", { speak: "I can't find my keys.", options: ["I can find my keys.", "I can't find my keys.", "I can fine my keys."], answer: 1 }),
        q("mc", "Nach can steht:", { options: ["to + Infinitiv", "Infinitiv ohne to", "Verb + ing immer"], answer: 1 }),
        q("fill", "___ you hear that?", { accept: ["can", "Can"] })
      ]
    }),
    L({
      id: "a2-will", level: "A2", title: "will & going to", kicker: "Zukunft", minutes: 8, xp: 22, emoji: "🔮",
      theory: {
        title: "Zwei Zukünfte, zwei Haltungen.",
        lead: "will: spontan, Versprechen, Prognose. going to: Absicht, sichtbares Indiz.",
        points: [
          { h: "will", p: "I'll get the phone! I think it'll rain. I'll help you." },
          { h: "going to", p: "I'm going to cook tonight. Look at those clouds — it's going to rain." },
          { h: "shall", p: "Shall we sit here? (Vorschlag, BE)." },
          { h: "won't", p: "will not. The printer won't start." }
        ],
        examples: [
          { en: "I'll have the soup.", de: "Ich nehme die Suppe. (spontan bestellen)" },
          { en: "We're going to move in June.", de: "Wir werden im Juni umziehen. (Plan)" },
          { en: "Shall I open the window?", de: "Soll ich das Fenster öffnen?" }
        ]
      },
      questions: [
        q("mc", "Telefon klingelt. Du sagst:", { options: ["I'm going to get it! (klassisch spontan)", "I'll get it!", "I get it tomorrow always."], answer: 1 }),
        q("fill", "Look at the sky — it ___ going to snow.", { accept: ["is"] }),
        q("mc", "We've already booked. We ___ visit Porto.", { options: ["will maybe", "are going to", "going"], answer: 1 }),
        q("order", "Versprechen", { words: ["I'll", "call", "you", "tonight"], answer: "I'll call you tonight" }),
        q("translate", "Ich werde dir helfen. (Versprechen)", { accept: ["i'll help you", "i will help you"] }),
        q("listen", "Was hörst du?", { speak: "Shall we take a break?", options: ["Shall we take a break?", "Should we took a break?", "Sell we take a break?"], answer: 0 }),
        q("mc", "won't =", { options: ["want not", "will not", "would not"], answer: 1 })
      ]
    }),
    L({
      id: "a2-someany", level: "A2", title: "some, any, much, many", kicker: "Mengen", minutes: 7, xp: 22, emoji: "🧺",
      theory: {
        title: "Mengenwörter folgen dem Nomen-Typ.",
        lead: "Zählbar: many apples, a few. Unzählbar: much water, a little. some oft +, any oft ?/−.",
        points: [
          { h: "some / any", p: "Would you like some tea? (Angebot → some). Is there any milk?" },
          { h: "much / many", p: "How much time? How many people? In positiven Sätzen oft a lot of." },
          { h: "few / little", p: "a few = ein paar (ok). few = wenige (zu wenig). analog little." },
          { h: "Unzählbar", p: "advice, information, furniture, luggage, news — ohne -s, mit much." }
        ],
        examples: [
          { en: "I don't have much time.", de: "Ich habe nicht viel Zeit." },
          { en: "There are a few tickets left.", de: "Es gibt noch ein paar Tickets." },
          { en: "Can I have some water?", de: "Kann ich etwas Wasser haben?" }
        ]
      },
      questions: [
        q("mc", "How ___ sugar?", { options: ["many", "much", "few"], answer: 1 }),
        q("mc", "How ___ chairs?", { options: ["much", "many", "little"], answer: 1 }),
        q("fill", "There isn't ___ milk.", { accept: ["any", "much"] }),
        q("mc", "advice ist:", { options: ["zählbar: an advice", "unzählbar: some advice", "immer plural"], answer: 1 }),
        q("translate", "Möchtest du etwas Tee?", { accept: ["would you like some tea", "do you want some tea"] }),
        q("listen", "Was hörst du?", { speak: "We don't have much time left.", options: ["We don't have many time left.", "We don't have much time left.", "We don't have much times left."], answer: 1 }),
        q("order", "Satz", { words: ["I", "need", "a", "little", "help"], answer: "I need a little help" })
      ]
    }),
    L({
      id: "a2-pastprog", level: "A2", title: "Past Progressive", kicker: "Hintergrund", minutes: 7, xp: 22, emoji: "🎞️",
      theory: {
        title: "Die Kamera lief schon, dann knallt das Simple Past.",
        lead: "was/were + -ing. I was cooking when she called.",
        points: [
          { h: "Form", p: "I/he/she/it was working. you/we/they were working." },
          { h: "Szene", p: "At 8 I was having dinner." },
          { h: "Unterbrechung", p: "I was walking home when it started to rain." },
          { h: "Parallel", p: "She was reading while I was cooking." }
        ],
        examples: [
          { en: "They were waiting for the bus.", de: "Sie warteten auf den Bus." },
          { en: "I wasn't sleeping.", de: "Ich schlief nicht." },
          { en: "What were you doing at ten?", de: "Was hast du um zehn gemacht?" }
        ]
      },
      questions: [
        q("fill", "I ___ watching TV when you called. (be)", { accept: ["was"] }),
        q("mc", "They ___ playing when it rained.", { options: ["was", "were", "are"], answer: 1 }),
        q("mc", "Richtig:", { options: ["I was cook.", "I was cooking.", "I were cooking."], answer: 1 }),
        q("order", "Unterbrechung", { words: ["She", "was", "leaving", "when", "I", "arrived"], answer: "She was leaving when I arrived" }),
        q("translate", "Wir haben gewartet.", { accept: ["we were waiting", "we were waiting."] }),
        q("listen", "Was hörst du?", { speak: "He was running when he fell.", options: ["He ran when he was falling.", "He was running when he fell.", "He is running when he fell."], answer: 1 }),
        q("mc", "Past Progressive malt vor allem …", { options: ["einen abgeschlossenen Punkt", "einen laufenden Hintergrund", "eine Regel"], answer: 1 })
      ]
    }),
    L({
      id: "b1-usedto", level: "B1", title: "used to", kicker: "Früher so", minutes: 7, xp: 24, emoji: "📻",
      theory: {
        title: "used to = Gewohnheit, die tot ist.",
        lead: "I used to smoke. I didn't use to like coffee. Did you use to…? Achtung: be used to = gewohnt sein.",
        points: [
          { h: "used to + Infinitiv", p: "We used to live by the sea." },
          { h: "Negation/Frage", p: "didn't use to / Did you use to — ohne -d." },
          { h: "be used to + -ing", p: "I'm used to getting up early. (jetzt gewohnt)" },
          { h: "would", p: "would für wiederholte Handlungen in Erzählungen, nicht für Zustände: He would walk… aber nicht He would live…" }
        ],
        examples: [
          { en: "I used to play the piano.", de: "Ich habe früher Klavier gespielt." },
          { en: "She didn't use to eat fish.", de: "Früher aß sie keinen Fisch." },
          { en: "I'm used to the noise now.", de: "Den Lärm bin ich jetzt gewohnt." }
        ]
      },
      questions: [
        q("mc", "Früher, nicht mehr:", { options: ["I use to run.", "I used to run.", "I am use to run."], answer: 1 }),
        q("fill", "Did you ___ to live here?", { accept: ["use"] }),
        q("mc", "I'm used to ___ early.", { options: ["get", "getting", "got"], answer: 1 }),
        q("translate", "Wir haben früher in Köln gewohnt.", { accept: ["we used to live in cologne", "we used to live in köln"] }),
        q("listen", "Was hörst du?", { speak: "I didn't use to like olives.", options: ["I didn't used to like olives.", "I didn't use to like olives.", "I'm not use to like olives."], answer: 1 }),
        q("mc", "be used to bedeutet:", { options: ["früher tun", "etwas gewohnt sein", "benutzen müssen"], answer: 1 }),
        q("order", "Satz", { words: ["He", "used", "to", "cycle", "to", "work"], answer: "He used to cycle to work" })
      ]
    }),
    L({
      id: "b1-relative", level: "B1", title: "Relativsätze", kicker: "who, which, that", minutes: 8, xp: 24, emoji: "🔗",
      theory: {
        title: "Zwei Sätze, eine Person, ein that.",
        lead: "who für Menschen, which für Dinge, that oft für beides in defining clauses. whose = dessen.",
        points: [
          { h: "Defining", p: "The woman who called is my aunt. Ohne Komma, Info nötig." },
          { h: "Non-defining", p: "Lisbon, which I love, is hilly. Mit Komma, Extra-Info. Kein that." },
          { h: "Weglassen", p: "Objekt-Relativpronomen oft weg: the book (that) I bought." },
          { h: "where / when", p: "the café where we met. the day when it snowed." }
        ],
        examples: [
          { en: "That's the dog that followed us.", de: "Das ist der Hund, der uns gefolgt ist." },
          { en: "My brother, who lives in Oslo, is visiting.", de: "Mein Bruder, der in Oslo lebt, kommt zu Besuch." },
          { en: "The keys I lost were new.", de: "Die Schlüssel, die ich verloren habe, waren neu." }
        ]
      },
      questions: [
        q("mc", "The man ___ called is here.", { options: ["which", "who", "whose"], answer: 1 }),
        q("mc", "The book ___ I bought is great. (defining, Sache)", { options: ["who", "which/that", "whose"], answer: 1 }),
        q("fill", "That's the house ___ we stayed.", { accept: ["where"] }),
        q("mc", "Non-defining erlaubt that?", { options: ["Ja", "Nein", "Nur im Past"], answer: 1 }),
        q("order", "Satz", { words: ["The", "film", "that", "we", "saw", "was", "long"], answer: "The film that we saw was long" }),
        q("translate", "Die Frau, die dort sitzt, ist Ärztin.", { accept: ["the woman who is sitting there is a doctor", "the woman that's sitting there is a doctor", "the woman that is sitting there is a doctor"] }),
        q("listen", "Was hörst du?", { speak: "This is the café where we met.", options: ["This is the café were we met.", "This is the café where we met.", "This is the café which we met."], answer: 1 })
      ]
    }),
    L({
      id: "b1-gerund", level: "B1", title: "Gerund & Infinitiv", kicker: "enjoy doing / want to", minutes: 8, xp: 24, emoji: "🌀",
      theory: {
        title: "Manche Verben wollen -ing, manche to.",
        lead: "enjoy, finish, avoid, mind + -ing. want, decide, hope, promise + to. stop doing ≠ stop to do.",
        points: [
          { h: "-ing", p: "I enjoy cooking. She's finished working. Would you mind waiting?" },
          { h: "to", p: "I hope to see you. We decided to stay." },
          { h: "beides, Bedeutung ändert sich", p: "I stopped smoking (aufgehört). I stopped to smoke (angehalten, um zu rauchen)." },
          { h: "Präposition + -ing", p: "I'm good at drawing. Thank you for coming. interested in…" }
        ],
        examples: [
          { en: "He suggested taking a taxi.", de: "Er schlug vor, ein Taxi zu nehmen." },
          { en: "I want to leave early.", de: "Ich will früh gehen." },
          { en: "She's interested in learning Portuguese.", de: "Sie interessiert sich für Portugiesisch." }
        ]
      },
      questions: [
        q("mc", "I enjoy ___ films.", { options: ["to watch", "watching", "watch"], answer: 1 }),
        q("mc", "We decided ___ at home.", { options: ["staying", "to stay", "stay"], answer: 1 }),
        q("fill", "Would you mind ___ the door? (close)", { accept: ["closing"] }),
        q("mc", "I stopped ___ years ago. (nicht mehr rauchen)", { options: ["to smoke", "smoking", "smoke"], answer: 1 }),
        q("translate", "Danke fürs Kommen.", { accept: ["thank you for coming", "thanks for coming"] }),
        q("listen", "Was hörst du?", { speak: "She promised to call me.", options: ["She promised calling me.", "She promised to call me.", "She promised call me."], answer: 1 }),
        q("order", "Satz", { words: ["I'm", "good", "at", "remembering", "names"], answer: "I'm good at remembering names" })
      ]
    }),
    L({
      id: "b2-linkers", level: "B2", title: "Verbindungswörter", kicker: "however, although, since", minutes: 8, xp: 26, emoji: "🧵",
      theory: {
        title: "Texte atmen durch die Gelenke.",
        lead: "although / even though (obwohl). however / nevertheless (jedoch). because / since / as. so / therefore.",
        points: [
          { h: "Kontrast", p: "Although it rained, we went out. It rained. However, we went out." },
          { h: "despite / in spite of", p: "+ Nomen oder -ing: despite the rain / despite feeling tired. Nicht despite it rained." },
          { h: "Grund", p: "because + Satz. because of + Nomen." },
          { h: "Folge", p: "so (neutral). therefore / as a result (förmlicher)." }
        ],
        examples: [
          { en: "Even though I was tired, I stayed.", de: "Obwohl ich müde war, blieb ich." },
          { en: "We left early because of the storm.", de: "Wir gingen wegen des Sturms früh." },
          { en: "The café was full. Therefore we waited outside.", de: "Das Café war voll. Deshalb warteten wir draußen." }
        ]
      },
      questions: [
        q("mc", "___ the rain, we walked.", { options: ["Although", "Despite", "Because"], answer: 1 }),
        q("mc", "___ it was late, she called.", { options: ["Despite", "Although", "However"], answer: 1 }),
        q("fill", "We stayed in ___ of the noise. (in spite)", { accept: ["spite"] }),
        q("mc", "because of braucht:", { options: ["einen ganzen Satz", "ein Nomen / -ing", "will"], answer: 1 }),
        q("translate", "Obwohl ich müde war, habe ich gelernt.", { accept: ["although i was tired i studied", "although i was tired, i studied", "even though i was tired i studied", "even though i was tired, i studied"] }),
        q("listen", "Was hörst du?", { speak: "However, the plan still works.", options: ["However the plan still works.", "However, the plan still works.", "How ever the plan still works."], answer: 1 }),
        q("order", "Satz", { words: ["We", "left", "because", "of", "the", "storm"], answer: "We left because of the storm" })
      ]
    }),
    L({
      id: "b2-formal", level: "B2", title: "Förmlich & locker", kicker: "Register", minutes: 7, xp: 24, emoji: "✉️",
      theory: {
        title: "Dieselbe Idee, zwei Anzüge.",
        lead: "Informell: kids, get, a lot, thanks. Förmlich: children, receive, numerous, I would be grateful.",
        points: [
          { h: "Verben", p: "get → receive/become. go up → increase. find out → discover." },
          { h: "Kürzen", p: "I'm / don't in Chats. In formellen Briefen oft ausgeschrieben." },
          { h: "Bitten", p: "Can you…? → I was wondering if you could… / Would you mind…?" },
          { h: "Abschluss", p: "Cheers / See you → Kind regards / Yours sincerely (wenn Name bekannt: sincerely; unbekannt: faithfully, BE)." }
        ],
        examples: [
          { en: "Could you send the file by Friday?", de: "Könnten Sie die Datei bis Freitag senden?" },
          { en: "I would be grateful for a reply.", de: "Ich wäre für eine Antwort dankbar." },
          { en: "The numbers increased last year.", de: "Die Zahlen sind letztes Jahr gestiegen." }
        ]
      },
      questions: [
        q("mc", "Förmlicher für kids:", { options: ["guys", "children", "folks"], answer: 1 }),
        q("mc", "Förmlicher für get a letter:", { options: ["grab a letter", "receive a letter", "snag a letter"], answer: 1 }),
        q("fill", "I would be ___ for your help. (dankbar)", { accept: ["grateful"] }),
        q("mc", "Sehr höfliche Bitte:", { options: ["Send it.", "I was wondering if you could send it.", "Yo send it."], answer: 1 }),
        q("translate", "Mit freundlichen Grüßen (an namentlich bekannte Person, BE)", { accept: ["kind regards", "yours sincerely", "sincerely"] }),
        q("listen", "Was hörst du?", { speak: "Would you mind waiting a moment?", options: ["Would you mind waiting a moment?", "Would you mind to wait a moment?", "Do you mind wait a moment?"], answer: 0 }),
        q("mc", "go up förmlich oft:", { options: ["climb up-ish", "increase", "get big"], answer: 1 })
      ]
    })
  ];

  D.lessons.push(...extraLessons);

  D.decks.push(
    {
      id: "stadt", title: "Stadt", blurb: "Ampel, Bürgeramt, Abkürzung durch den Park.",
      color: "#4A6670",
      cards: [
        { en: "crossroads", de: "Kreuzung", ex: "Turn left at the crossroads.", ipa: "/ˈkrɒsrəʊdz/" },
        { en: "pavement", de: "Bürgersteig (BE)", ex: "Don't cycle on the pavement.", ipa: "/ˈpeɪvmənt/" },
        { en: "traffic lights", de: "Ampel", ex: "Wait at the traffic lights.", ipa: "" },
        { en: "roundabout", de: "Kreisverkehr", ex: "Take the second exit at the roundabout.", ipa: "/ˈraʊndəbaʊt/" },
        { en: "suburb", de: "Vorort", ex: "They live in a quiet suburb.", ipa: "/ˈsʌbɜːb/" },
        { en: "crowded", de: "überfüllt", ex: "The tram is crowded at eight.", ipa: "/ˈkraʊdɪd/" },
        { en: "rent", de: "mieten / Miete", ex: "We rent a small flat.", ipa: "/rent/" },
        { en: "neighbour", de: "Nachbar/in (BE)", ex: "Our neighbour waters the plants.", ipa: "/ˈneɪbə/" },
        { en: "bin", de: "Mülleimer (BE)", ex: "Put it in the bin.", ipa: "/bɪn/" },
        { en: "cashpoint", de: "Geldautomat (BE)", ex: "There's a cashpoint on the corner.", ipa: "" },
        { en: "pedestrian", de: "Fußgänger/in", ex: "This street is for pedestrians only.", ipa: "/pəˈdestriən/" },
        { en: "shortcut", de: "Abkürzung", ex: "I know a shortcut through the park.", ipa: "/ˈʃɔːtkʌt/" }
      ]
    },
    {
      id: "gesundheit", title: "Gesundheit", blurb: "Schmerz beschreiben, ohne Google zu spielen.",
      color: "#6B8F71",
      cards: [
        { en: "appointment", de: "Arzttermin", ex: "I booked an appointment.", ipa: "/əˈpɔɪntmənt/" },
        { en: "prescription", de: "Rezept", ex: "Here's your prescription.", ipa: "/prɪˈskrɪpʃən/" },
        { en: "sore throat", de: "halsschmerzen", ex: "I've got a sore throat.", ipa: "" },
        { en: "fever", de: "Fieber", ex: "She has a slight fever.", ipa: "/ˈfiːvə/" },
        { en: "cough", de: "Husten", ex: "The cough kept me awake.", ipa: "/kɒf/" },
        { en: "dizzy", de: "schwindelig", ex: "I feel dizzy.", ipa: "/ˈdɪzi/" },
        { en: "allergic", de: "allergisch", ex: "I'm allergic to penicillin.", ipa: "/əˈlɜːdʒɪk/" },
        { en: "pharmacy", de: "Apotheke", ex: "The pharmacy closes at seven.", ipa: "/ˈfɑːməsi/" },
        { en: "injury", de: "Verletzung", ex: "It's a minor injury.", ipa: "/ˈɪndʒəri/" },
        { en: "recover", de: "sich erholen", ex: "He's recovering well.", ipa: "/rɪˈkʌvə/" },
        { en: "painkiller", de: "Schmerzmittel", ex: "Take a painkiller after food.", ipa: "/ˈpeɪnkɪlə/" },
        { en: "swollen", de: "geschwollen", ex: "My ankle is swollen.", ipa: "/ˈswəʊlən/" }
      ]
    },
    {
      id: "smalltalk", title: "Small Talk", blurb: "Das Wetter und die Lücke danach.",
      color: "#B85C38",
      cards: [
        { en: "How's it going?", de: "Wie läuft's?", ex: "Hey — how's it going?", ipa: "" },
        { en: "What have you been up to?", de: "Was hast du so gemacht?", ex: "What have you been up to lately?", ipa: "" },
        { en: "Same here", de: "Geht mir genauso", ex: "I'm exhausted. — Same here.", ipa: "" },
        { en: "Fair enough", de: "Verstehe / in Ordnung", ex: "I need an early night. Fair enough.", ipa: "" },
        { en: "I see what you mean", de: "Ich verstehe, was du meinst", ex: "Ah, I see what you mean.", ipa: "" },
        { en: "That makes sense", de: "Das ergibt Sinn", ex: "That makes sense now.", ipa: "" },
        { en: "No worries", de: "Kein Problem", ex: "Thanks! — No worries.", ipa: "" },
        { en: "Take care", de: "Mach's gut / Pass auf dich auf", ex: "See you. Take care.", ipa: "" },
        { en: "I'm easy", de: "Mir egal / ich bin flexibel", ex: "Pizza or pasta? I'm easy.", ipa: "" },
        { en: "Let's catch up", de: "Lass uns aufholen", ex: "Let's catch up next week.", ipa: "" },
        { en: "How come?", de: "Wieso das?", ex: "I'm leaving early. — How come?", ipa: "" },
        { en: "Long time no see", de: "Lange nicht gesehen", ex: "Long time no see!", ipa: "" }
      ]
    },
    {
      id: "idiome", title: "Idiome", blurb: "Bilder, die Native Speaker nicht erklären.",
      color: "#5C4B7A",
      cards: [
        { en: "break the ice", de: "das Eis brechen", ex: "A joke can break the ice.", ipa: "" },
        { en: "piece of cake", de: "kinderleicht", ex: "The test was a piece of cake.", ipa: "" },
        { en: "hit the books", de: "büffeln", ex: "I need to hit the books tonight.", ipa: "" },
        { en: "under the weather", de: "unpässlich / krank", ex: "I'm a bit under the weather.", ipa: "" },
        { en: "call it a day", de: "Schluss für heute", ex: "Let's call it a day.", ipa: "" },
        { en: "cost an arm and a leg", de: "ein Vermögen kosten", ex: "That sofa cost an arm and a leg.", ipa: "" },
        { en: "once in a blue moon", de: "sehr selten", ex: "We eat out once in a blue moon.", ipa: "" },
        { en: "spill the beans", de: "ausplaudern", ex: "Don't spill the beans yet.", ipa: "" },
        { en: "on the same page", de: "einer Meinung sein", ex: "Are we on the same page?", ipa: "" },
        { en: "get cold feet", de: "kalter Füße bekommen", ex: "He got cold feet before the talk.", ipa: "" },
        { en: "the last straw", de: "der Tropfen, der das Fass zum Überlaufen bringt", ex: "That was the last straw.", ipa: "" },
        { en: "keep an eye on", de: "im Auge behalten", ex: "Keep an eye on the soup.", ipa: "" }
      ]
    }
  );

  D.grammar.push(
    { id: "zukunft", title: "Zukunft", teaser: "will, going to, present.",
      body: [
        { h: "will", p: "Spontan, Versprechen, Vermutung. I'll answer that." },
        { h: "going to", p: "Absicht oder sichtbares Zeichen. I'm going to cook. It's going to rain." },
        { h: "Present Progressive", p: "Feste Arrangements. I'm meeting Jo at six." },
        { h: "Simple Present", p: "Fahrpläne. The train leaves at 9." }
      ]},
    { id: "relativa", title: "Relativsätze", teaser: "who, which, that, whose.",
      body: [
        { h: "Menschen / Dinge", p: "who · which · that (defining)." },
        { h: "Komma", p: "Extra-Info mit Komma, ohne that." },
        { h: "Objekt weglassen", p: "the song I like." },
        { h: "whose / where", p: "Besitz und Ort." }
      ]},
    { id: "gerunds", title: "Gerund & to", teaser: "enjoy doing, want to do.",
      body: [
        { h: "-ing", p: "enjoy, finish, mind, avoid, suggest." },
        { h: "to", p: "want, hope, decide, promise, refuse." },
        { h: "Bedeutung wechselt", p: "stop smoking / stop to smoke. remember doing / remember to do." },
        { h: "Präposition", p: "immer -ing: good at, interested in, thank you for." }
      ]},
    { id: "register", title: "Stil & Höflichkeit", teaser: "Was du einer Chefin nicht wie einem Kumpel sagst.",
      body: [
        { h: "Wörter tauschen", p: "get → receive, kids → children, a lot of → a great deal of." },
        { h: "Bitten weich machen", p: "I was wondering if… Would you mind…?" },
        { h: "E-Mail", p: "Dear… / Kind regards. Nicht Hey!!!" },
        { h: "Kürzel", p: "In formellen Texten I'll eher I will." }
      ]}
  );

  D.stories = [
    {
      id: "s-market", level: "A1", title: "At the market", mins: 4,
      text: "On Saturday morning, Lena walks to the market. She buys apples, bread and cheese. The apples are cheap today. \"How much is the bread?\" she asks. \"Two pounds,\" says the baker. Lena pays and says thank you. Then she sits on a bench and eats an apple. It is sweet and cold. She thinks, \"This is a good start to the day.\"",
      vocab: [{ en: "cheap", de: "günstig" }, { en: "bench", de: "Bank" }, { en: "sweet", de: "süß" }],
      quiz: [
        { q: "Wann geht Lena auf den Markt?", options: ["Sonntagabend", "Samstagmorgen", "Freitagmittag"], a: 1 },
        { q: "Was kostet das Brot?", options: ["two pounds", "two apples", "nothing"], a: 0 },
        { q: "Wie ist der Apfel?", options: ["bitter and hot", "sweet and cold", "old"], a: 1 }
      ]
    },
    {
      id: "s-train", level: "A2", title: "The last train", mins: 5,
      text: "Omar ran onto the platform. The last train to Leeds was already there. Doors were beeping. \"Wait!\" he shouted, but nobody heard him. He jumped in just in time. A woman looked up from her book. \"You were lucky,\" she said. Omar smiled, out of breath. \"I missed the one before. My meeting finished late.\" The train started to move. Rain hit the windows. Omar took out his notes and tried to read, but his hands were still shaking.",
      vocab: [{ en: "platform", de: "Bahnsteig" }, { en: "beeping", de: "piepen" }, { en: "out of breath", de: "außer Atem" }],
      quiz: [
        { q: "Wohin fährt der Zug?", options: ["London", "Leeds", "Lisbon"], a: 1 },
        { q: "Warum war Omar spät?", options: ["Er hat verschlafen", "Das Meeting endete spät", "Kein Ticket"], a: 1 },
        { q: "Was macht er im Zug zuerst?", options: ["schlafen", "Notizen lesen", "anrufen"], a: 1 }
      ]
    },
    {
      id: "s-keys", level: "B1", title: "The wrong keys", mins: 6,
      text: "Mira had just moved into a small flat above a bakery. On the third morning she stood in the hallway with two paper bags and realised the key did not turn. She tried again, more gently, then with her shoulder. Nothing. Downstairs, the baker opened his door. \"Lost already?\" he grinned. \"These might be mine. I found them on the counter. And these,\" he held up another set, \"were in my coat. I think we swapped them yesterday when you paid.\" Mira laughed, tired and relieved. The bread in the bags was still warm.",
      vocab: [{ en: "hallway", de: "Flur" }, { en: "swapped", de: "vertauscht" }, { en: "relieved", de: "erleichtert" }],
      quiz: [
        { q: "Wo wohnt Mira?", options: ["im Keller", "über einer Bäckerei", "im Hotel"], a: 1 },
        { q: "Was war passiert?", options: ["Die Tür war kaputt", "Die Schlüssel waren vertauscht", "Sie hatte keine Miete gezahlt"], a: 1 },
        { q: "Wie ist das Brot?", options: ["alt", "noch warm", "gefroren"], a: 1 }
      ]
    },
    {
      id: "s-letter", level: "B2", title: "A letter she almost sent", mins: 7,
      text: "For a week the letter sat on the kitchen table, sealed but unstamped. Nora had written it after the argument, when every sentence felt necessary. By Thursday the anger had thinned. She read it again and noticed how certain she had sounded, as if she had not also been tired, or unfair. She tore the envelope, not dramatically, and put the pages in the recycling. Then she sent a short message: \"Are you free on Sunday? I'll bring cake.\" The reply came while she was washing a cup. \"Yes. The lemon one, if you can.\"",
      vocab: [{ en: "sealed", de: "zugeklebt" }, { en: "thinned", de: "dünner geworden" }, { en: "unfair", de: "unfair" }],
      quiz: [
        { q: "Was macht Nora mit dem Brief?", options: ["Sie schickt ihn", "Sie zerreißt ihn / recycelt ihn", "Sie verbrennt das Haus"], a: 1 },
        { q: "Warum ändert sie ihre Meinung?", options: ["Die Post war zu", "Der Zorn lässt nach, sie sieht ihre eigene Unfairness", "Jemand verbietet es"], a: 1 },
        { q: "Was bringt sie am Sonntag mit?", options: ["Blumen", "Kuchen", "den Brief"], a: 1 }
      ]
    }
  ];

  // Fix typo in last story quiz if I made a mess - let me check
  // I accidentally nested options. Need to fix s-letter quiz item 2.

  D.talks = [
    {
      id: "t-cafe", level: "A1", title: "Im Café",
      lines: [
        { who: "A", en: "Hi! What can I get you?", de: "Hi! Was darf's sein?" },
        { who: "B", en: "A cappuccino and a cinnamon bun, please.", de: "Einen Cappuccino und eine Zimtschnecke, bitte." },
        { who: "A", en: "For here or to go?", de: "Hier oder zum Mitnehmen?" },
        { who: "B", en: "For here. And could I have oat milk?", de: "Hier. Und könnte ich Hafermilch haben?" },
        { who: "A", en: "Sure. That's six forty.", de: "Klar. Das macht 6,40." }
      ]
    },
    {
      id: "t-doctor", level: "A2", title: "Beim Arzt",
      lines: [
        { who: "A", en: "What seems to be the problem?", de: "Was fehlt Ihnen?" },
        { who: "B", en: "I've had a sore throat for three days.", de: "Ich habe seit drei Tagen Halsschmerzen." },
        { who: "A", en: "Any fever?", de: "Fieber?" },
        { who: "B", en: "A little, last night. And I feel dizzy when I stand up.", de: "Ein bisschen, letzte Nacht. Und mir wird schwindelig, wenn ich aufstehe." },
        { who: "A", en: "I'll take a look. Open wide, please.", de: "Ich schaue mal. Bitte weit öffnen." }
      ]
    },
    {
      id: "t-hotel", level: "A2", title: "Hotel-Check-in",
      lines: [
        { who: "A", en: "Good evening. Do you have a reservation?", de: "Guten Abend. Haben Sie eine Reservierung?" },
        { who: "B", en: "Yes, under Keller. Two nights.", de: "Ja, auf Keller. Zwei Nächte." },
        { who: "A", en: "A quiet room at the back. Breakfast is from seven to ten.", de: "Ein ruhiges Zimmer hinten. Frühstück von sieben bis zehn." },
        { who: "B", en: "Is there a lift? I have a heavy suitcase.", de: "Gibt es einen Aufzug? Ich habe einen schweren Koffer." },
        { who: "A", en: "Yes — just past the stairs. Enjoy your stay.", de: "Ja — direkt hinter der Treppe. Schönen Aufenthalt." }
      ]
    },
    {
      id: "t-work", level: "B1", title: "Meeting verschieben",
      lines: [
        { who: "A", en: "Have you got a minute?", de: "Hast du eine Minute?" },
        { who: "B", en: "Sure. What's up?", de: "Klar. Was gibt's?" },
        { who: "A", en: "Could we postpone the catch-up? The figures aren't ready.", de: "Können wir das Update verschieben? Die Zahlen sind nicht fertig." },
        { who: "B", en: "That's fine. Thursday afternoon instead?", de: "Passt. Donnerstagnachmittag stattdessen?" },
        { who: "A", en: "Perfect. I'll send a new invite.", de: "Perfekt. Ich schicke eine neue Einladung." }
      ]
    },
    {
      id: "t-opinion", level: "B2", title: "Höflich widersprechen",
      lines: [
        { who: "A", en: "I think we should launch next week.", de: "Ich denke, wir sollten nächste Woche starten." },
        { who: "B", en: "I see what you mean, but I'm not sure the copy is ready.", de: "Ich verstehe, aber ich bin nicht sicher, ob der Text sitzt." },
        { who: "A", en: "Fair point. What would you change?", de: "Guter Punkt. Was würdest du ändern?" },
        { who: "B", en: "The headline feels too loud. And we haven't tested it.", de: "Die Headline ist zu laut. Und wir haben nichts getestet." },
        { who: "A", en: "Alright. Let's give it three more days.", de: "In Ordnung. Drei Tage extra." }
      ]
    }
  ];

  D.verbs = [
    ["be", "was/were", "been", "sein"],
    ["become", "became", "become", "werden"],
    ["begin", "began", "begun", "beginnen"],
    ["break", "broke", "broken", "brechen"],
    ["bring", "brought", "brought", "bringen"],
    ["build", "built", "built", "bauen"],
    ["buy", "bought", "bought", "kaufen"],
    ["catch", "caught", "caught", "fangen"],
    ["choose", "chose", "chosen", "wählen"],
    ["come", "came", "come", "kommen"],
    ["do", "did", "done", "tun"],
    ["drink", "drank", "drunk", "trinken"],
    ["drive", "drove", "driven", "fahren"],
    ["eat", "ate", "eaten", "essen"],
    ["fall", "fell", "fallen", "fallen"],
    ["feel", "felt", "felt", "fühlen"],
    ["find", "found", "found", "finden"],
    ["fly", "flew", "flown", "fliegen"],
    ["forget", "forgot", "forgotten", "vergessen"],
    ["get", "got", "got/gotten", "bekommen/werden"],
    ["give", "gave", "given", "geben"],
    ["go", "went", "gone", "gehen"],
    ["have", "had", "had", "haben"],
    ["hear", "heard", "heard", "hören"],
    ["keep", "kept", "kept", "behalten"],
    ["know", "knew", "known", "wissen/kennen"],
    ["leave", "left", "left", "verlassen"],
    ["lose", "lost", "lost", "verlieren"],
    ["make", "made", "made", "machen"],
    ["meet", "met", "met", "treffen"],
    ["pay", "paid", "paid", "bezahlen"],
    ["put", "put", "put", "legen/stellen"],
    ["read", "read", "read", "lesen"],
    ["run", "ran", "run", "laufen"],
    ["say", "said", "said", "sagen"],
    ["see", "saw", "seen", "sehen"],
    ["sell", "sold", "sold", "verkaufen"],
    ["send", "sent", "sent", "senden"],
    ["sit", "sat", "sat", "sitzen"],
    ["sleep", "slept", "slept", "schlafen"],
    ["speak", "spoke", "spoken", "sprechen"],
    ["stand", "stood", "stood", "stehen"],
    ["take", "took", "taken", "nehmen"],
    ["tell", "told", "told", "erzählen"],
    ["think", "thought", "thought", "denken"],
    ["understand", "understood", "understood", "verstehen"],
    ["wear", "wore", "worn", "tragen"],
    ["win", "won", "won", "gewinnen"],
    ["write", "wrote", "written", "schreiben"]
  ];

  D.writes = [
    { id: "w-intro", level: "A1", title: "Stell dich vor",
      prompt: "Schreibe 4–6 kurze Sätze über dich: Name, Wohnort, Beruf oder Schule, ein Hobby.",
      hints: ["My name is…", "I live in…", "I am a… / I work as…", "In my free time I…"],
      sample: "My name is Lena. I live in Marburg. I am a student. In my free time I cook and walk by the river." },
    { id: "w-day", level: "A2", title: "Ein ganz normaler Tag",
      prompt: "Beschreibe deinen gestrigen Tag in der Vergangenheit. Mindestens fünf Sätze.",
      hints: ["Yesterday I woke up at…", "Then I…", "In the afternoon…", "I didn't…", "In the evening I…"],
      sample: "Yesterday I woke up at seven. I had coffee and walked to the station. I worked until five. I didn't cook — I bought bread. In the evening I read on the sofa." },
    { id: "w-email", level: "B1", title: "Höfliche Mail",
      prompt: "Schreibe eine kurze Mail an eine Kollegin: Du musst ein Meeting verschieben und schlägst einen neuen Termin vor.",
      hints: ["Dear…", "I'm writing to…", "Could we postpone…", "Would Thursday afternoon work?", "Kind regards"],
      sample: "Dear Anna,\n\nI'm writing to ask if we could postpone tomorrow's meeting. The figures are not ready yet. Would Thursday afternoon work for you?\n\nKind regards\nMira" },
    { id: "w-opinion", level: "B2", title: "Kurze Meinung",
      prompt: "Sollte man im Büro nur noch Englisch sprechen? Schreibe 8–12 Sätze: These, zwei Argumente, Gegenargument, Schluss.",
      hints: ["I partly agree that…", "On the one hand…", "However…", "In my view…", "Therefore…"],
      sample: "I partly agree that English helps teams work across borders. On the one hand, one shared language saves time. However, forcing it can silence people who think more clearly in German. In my view, English should be the default for mixed meetings, not for every coffee chat. Therefore the rule needs room, not ideology." }
  ];

  D.hangman = ["LANGUAGE", "GRAMMAR", "JOURNEY", "WEATHER", "KITCHEN", "STATION", "BROTHER", "QUIETLY", "ALREADY", "THROUGH", "THOUGHT", "BECAUSE", "FRIENDS", "MORNING", "EVENING", "HOLIDAY", "LIBRARY", "TEACHER", "STUDENT", "ENGLISH"];

  D.tips.push(
    "Ein Video ohne Pause ist Unterhaltung. Mit Pause und Satz nachsprechen ist Training.",
    "Lies die Geschichte einmal ohne Wörterbuch. Beim zweiten Mal darfst du nachschlagen.",
    "Unregelmäßige Verben in Dreiergruppen: go went gone — laut, nicht still."
  );

  const lessonVideo = {
    "a1-present": "v-present",
    "a1-articles": "v-articles",
    "a2-progressive": "v-present2",
    "a2-past": "v-irreg",
    "a2-will": "v-goingto",
    "b1-perfect": "v-perfect",
    "b1-conditionals": "v-if2",
    "b1-modals": "v-modals",
    "b1-usedto": "v-usedto",
    "b2-if3": "v-if3",
    "b2-phrasal": "v-phrasal"
  };
  D.lessons.forEach(l => {
    if (lessonVideo[l.id]) l.videoId = lessonVideo[l.id];
  });
})();
