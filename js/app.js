(() => {
  const DATA = window.LUMO_DATA;
  const SUBJECTS = window.LUMO_SUBJECTS || {};
  const $ = (sel, el = document) => el.querySelector(sel);
  const app = $("#app");
  const mobileNav = $("#mobile-nav");

  const STORE = "lumo-user-v1";

  const defaultUser = () => ({
    name: "",
    level: "A1",
    xp: 0,
    streak: 0,
    lastActive: null,
    goal: 15,
    completed: [],
    srs: {},
    days: {},
    watched: [],
    stories: [],
    talks: [],
    writings: {},
    subjects: {
      mathe: { xp: 0, completed: [], attempts: 0, correct: 0, lastActive: null, streak: 0, days: {} },
      deutsch: { xp: 0, completed: [], attempts: 0, correct: 0, lastActive: null, streak: 0, days: {} }
    },
    onboarded: false,
    created: Date.now()
  });

  let user = loadUser();
  let view = "landing";
  let params = {};
  let session = null;

  function loadUser() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return defaultUser();
      const u = { ...defaultUser(), ...JSON.parse(raw) };
      u.watched = u.watched || [];
      u.stories = u.stories || [];
      u.talks = u.talks || [];
      u.writings = u.writings || {};
      u.subjects = u.subjects || {};
      Object.keys(SUBJECTS).forEach(id => {
        u.subjects[id] = { ...defaultUser().subjects[id], ...(u.subjects[id] || {}) };
        u.subjects[id].completed = u.subjects[id].completed || [];
        u.subjects[id].days = u.subjects[id].days || {};
      });
      return u;
    } catch {
      return defaultUser();
    }
  }
  function save() {
    localStorage.setItem(STORE, JSON.stringify(user));
  }

  function subjectState(id) {
    if (!user.subjects) user.subjects = {};
    if (!user.subjects[id]) user.subjects[id] = { xp: 0, completed: [], attempts: 0, correct: 0, lastActive: null, streak: 0, days: {} };
    user.subjects[id].completed = user.subjects[id].completed || [];
    user.subjects[id].days = user.subjects[id].days || {};
    return user.subjects[id];
  }

  function addSubjectXp(id, n) {
    const s = subjectState(id);
    const t = todayKey();
    if (s.lastActive !== t) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yk = y.toISOString().slice(0, 10);
      s.streak = s.lastActive === yk ? (s.streak || 0) + 1 : 1;
      s.lastActive = t;
    }
    s.xp += n;
    s.days[t] = (s.days[t] || 0) + n;
    save();
  }

  function subjectLessonById(subjectId, id) {
    return SUBJECTS[subjectId]?.lessons.find(l => l.id === id);
  }

  function subjectDone(subjectId, id) {
    return subjectState(subjectId).completed.includes(id);
  }

  function subjectUnlocked(subjectId, lesson) {
    const s = SUBJECTS[subjectId];
    const list = s?.lessons || [];
    if (lesson.schoolYear) {
      const sameYear = list.filter(l => l.schoolYear === lesson.schoolYear);
      const index = sameYear.findIndex(l => l.id === lesson.id);
      return index <= 0 || subjectDone(subjectId, sameYear[index - 1].id);
    }
    const index = list.findIndex(l => l.id === lesson.id);
    return index <= 0 || subjectDone(subjectId, list[index - 1].id);
  }

  function subjectTodayXp(subjectId) {
    return subjectState(subjectId).days[todayKey()] || 0;
  }

  function todayKey() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }
  function bumpStreak() {
    const t = todayKey();
    if (user.lastActive === t) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const yk = y.toISOString().slice(0, 10);
    user.streak = user.lastActive === yk ? user.streak + 1 : 1;
    user.lastActive = t;
    user.days[t] = (user.days[t] || 0) + 1;
    save();
  }
  function addXp(n) {
    user.xp += n;
    bumpStreak();
    user.days[todayKey()] = (user.days[todayKey()] || 0) + n;
    save();
  }

  function speak(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB";
    u.rate = 0.92;
    const voices = speechSynthesis.getVoices();
    const v = voices.find(x => /en-GB|en_GB|English.*UK/i.test(x.lang + x.name)) ||
              voices.find(x => /^en/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[.,!?]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function okAnswer(given, accept) {
    const g = norm(given);
    return accept.some(a => norm(a) === g);
  }

  function lessonsFor(level) {
    return DATA.lessons.filter(l => l.level === level);
  }
  function lessonById(id) {
    return DATA.lessons.find(l => l.id === id);
  }
  function isDone(id) {
    return user.completed.includes(id);
  }
  function levelRank(lv) {
    return ["A1", "A2", "B1", "B2"].indexOf(lv);
  }
  function isUnlocked(lesson) {
    if (levelRank(lesson.level) <= levelRank(user.level)) return true;
    const same = DATA.lessons.filter(l => l.level === lesson.level);
    const idx = same.findIndex(l => l.id === lesson.id);
    const order = ["A1", "A2", "B1", "B2"];
    const prev = order[order.indexOf(lesson.level) - 1];
    const prevDone = !prev || lessonsFor(prev).every(l => isDone(l.id));
    if (!prevDone) return false;
    if (idx <= 0) return true;
    return isDone(same[idx - 1].id);
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initials() {
    const n = (user.name || "Du").trim();
    return n.slice(0, 1).toUpperCase();
  }

  /* ---------- Router ---------- */
  function parseHash() {
    const h = (location.hash || "#/").replace(/^#/, "");
    const [path, q] = h.split("?");
    const parts = path.split("/").filter(Boolean);
    const query = Object.fromEntries(new URLSearchParams(q || ""));
    return { parts, query };
  }

  function route() {
    const prev = view;
    const { parts, query } = parseHash();
    params = { ...query };
    const p0 = parts[0] || "";
    if (!p0) view = "landing";
    else if (p0 === "start") view = "onboard";
    else if (p0 === "einstufung") view = "placement";
    else if (p0 === "app") view = "home";
    else if (p0 === "lernen") view = "learn";
    else if (p0 === "lektion" && parts[1]) {
      view = "lesson";
      params.id = parts[1];
    }
    else if (p0 === "vokabeln") {
      view = parts[1] ? "deck" : "vocab";
      params.id = parts[1];
    }
    else if (p0 === "grammatik") {
      view = parts[1] ? "grammar-item" : "grammar";
      params.id = parts[1];
    }
    else if (p0 === "profil") view = "profile";
    else if (p0 === "schnell") view = "sprint";
    else if (p0 === "videos") {
      view = parts[1] ? "video" : "videos";
      params.id = parts[1];
    }
    else if (p0 === "studio") view = "studio";
    else if (p0 === "lesen") {
      view = parts[1] ? "story" : "stories";
      params.id = parts[1];
    }
    else if (p0 === "sprechen") {
      view = parts[1] ? "talk" : "talks";
      params.id = parts[1];
    }
    else if (p0 === "verben") view = "verbs";
    else if (p0 === "galgen") view = "hangman";
    else if (p0 === "spiele") view = "games";
    else if (p0 === "schreiben") {
      view = parts[1] ? "write" : "writes";
      params.id = parts[1];
    }
    else if (p0 === "suche") view = "search";
    else if (p0 === "faecher") view = "subjects";
    else if (SUBJECTS[p0]) {
      params.subject = p0;
      if (parts[1] === "lektion" && parts[2]) {
        view = "subject-lesson";
        params.id = parts[2];
      } else if (parts[1] === "trainer") {
        view = "subject-trainer";
      } else if (parts[1] === "stoffplan") {
        view = "subject-curriculum";
      } else {
        view = "subject-home";
      }
    }
    else view = "landing";

    const appViews = ["home", "learn", "lesson", "vocab", "deck", "grammar", "grammar-item", "profile", "sprint", "videos", "video", "studio", "stories", "story", "talks", "talk", "verbs", "hangman", "games", "writes", "write", "search", "subjects", "subject-home", "subject-lesson", "subject-trainer", "subject-curriculum"];
    if (appViews.includes(view) && !user.onboarded) {
      location.hash = "#/start";
      return;
    }
    if (prev === "sprint" && view !== "sprint" && session?.timer) {
      clearInterval(session.timer);
      session.timer = null;
    }
    render();
  }

  window.addEventListener("hashchange", route);

  /* ---------- Chrome ---------- */
  function side(active) {
    return `
      <aside class="sidemenu">
        <a class="brand" href="#/app"><img src="img/mascot.jpg" alt="" />Lumo</a>
        <nav>
          <a class="${active === "home" ? "active" : ""}" href="#/app">Heute</a>
          <a class="${active === "learn" ? "active" : ""}" href="#/lernen">Lernpfad</a>
          <a class="${active === "videos" || active === "video" ? "active" : ""}" href="#/videos">Videos</a>
          <a class="${active === "vocab" || active === "deck" ? "active" : ""}" href="#/vokabeln">Vokabeln</a>
          <a class="${["subjects","subject-home","subject-lesson","subject-trainer"].includes(active) ? "active" : ""}" href="#/faecher">Fächer</a>
          <a class="${["studio","grammar","grammar-item","stories","story","talks","talk","verbs","hangman","games","profile","search","write"].includes(active) ? "active" : ""}" href="#/studio">Studio</a>
        </nav>
        <div class="grow"></div>
        <div class="userpill">
          <div class="avatar">${esc(initials())}</div>
          <div>
            <strong>${esc(user.name || "Gast")}</strong>
            <small>${user.xp} XP · ${user.streak} Tage</small>
          </div>
        </div>
      </aside>`;
  }

  function shell(active, inner) {
    mobileNav.hidden = false;
    mobileNav.querySelectorAll("a").forEach(a => {
      const navKey =
        active === "home" ? "app" :
        active === "learn" ? "lernen" :
        active === "videos" || active === "video" ? "videos" :
        active === "vocab" || active === "deck" ? "vokabeln" :
        ["studio", "grammar", "grammar-item", "stories", "story", "talks", "talk", "verbs", "hangman", "games", "profile", "search", "writes", "write"].includes(active) ? "studio" : "";
      a.classList.toggle("active", a.dataset.nav === navKey);
    });
    return `<div class="app-shell">${side(active)}<main class="main fade-in">${inner}</main></div>`;
  }

  /* ---------- Fächer: eigene Lumo-Versionen ---------- */
  function subjectSide(s, active) {
    return `
      <aside class="sidemenu subject-menu ${s.tone}">
        <a class="brand" href="#/app"><img src="img/mascot.jpg" alt="" />Lumo</a>
        <div class="subject-switcher"><span class="subject-icon">${s.icon}</span><div><strong>${esc(s.name)}</strong><small>eigener Lernpfad</small></div></div>
        <nav>
          <a class="${active === "subject-home" ? "active" : ""}" href="#/${s.id}">Übersicht</a>
          <a class="${active === "subject-trainer" ? "active" : ""}" href="#/${s.id}/trainer">Trainer</a>
          ${s.curriculum ? `<a class="${active === "subject-curriculum" ? "active" : ""}" href="#/${s.id}/stoffplan">Stoffplan</a>` : ""}
          <a class="${active === "subjects" ? "active" : ""}" href="#/faecher">Alle Fächer</a>
          <a href="#/app">Lumo Englisch</a>
        </nav>
        <div class="grow"></div>
        <div class="userpill"><div class="avatar">${esc(initials())}</div><div><strong>${esc(user.name || "Gast")}</strong><small>${subjectState(s.id).xp} XP · ${subjectState(s.id).streak} Tage</small></div></div>
      </aside>`;
  }

  function subjectShell(subjectId, active, inner) {
    const s = SUBJECTS[subjectId];
    mobileNav.hidden = false;
    mobileNav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.dataset.nav === "studio"));
    return `<div class="app-shell subject-app subject-${s.tone}">${subjectSide(s, active)}<main class="main fade-in">${inner}</main></div>`;
  }

  function subjects() {
    return shell("subjects", `
      <p class="kicker">Lumo wächst mit dir</p>
      <h1 class="serif" style="font-size:2.35rem;margin:4px 0 8px">Ein Weg. Mehrere Fächer.</h1>
      <p class="muted" style="max-width:58ch">Lumo ist nicht nur Englisch. Jedes Fach bekommt seinen eigenen Lernpfad, eigene Beispiele und einen eigenen Trainer — aber dieselbe ruhige Idee: kurz lernen, direkt anwenden, später wiederholen.</p>
      <div class="subject-grid" style="margin-top:22px">
        ${Object.values(SUBJECTS).map(s => {
          const st = subjectState(s.id);
          const done = st.completed.length;
          const next = s.lessons.find(l => !subjectDone(s.id, l.id));
          return `<a class="subject-card ${s.tone}" href="#/${s.id}">
            <div class="subject-card-top"><span class="subject-icon">${s.icon}</span><span class="chip">${done}/${s.lessons.length} Lektionen</span></div>
            <h2>${esc(s.name)}</h2><p>${esc(s.tagline)}</p>
            <div class="subject-progress"><span style="width:${(done / s.lessons.length) * 100}%"></span></div>
            <small>${next ? "Als Nächstes: " + esc(next.title) : "Pfad abgeschlossen — stark!"}</small>
          </a>`;
        }).join("")}
        <div class="subject-card coming"><div class="subject-card-top"><span class="subject-icon">✦</span><span class="chip">bald</span></div><h2>Lumo Natur</h2><p>Naturwissenschaften in kleinen Experimenten.</p><div class="coming-line">Dein nächstes Fach?</div></div>
      </div>
      <div class="card subject-principles" style="margin-top:18px"><div><div class="tiny">Was gleich bleibt</div><h3>Dein Fortschritt gehört dir.</h3></div><p class="muted">Alle Fächer teilen Tagesfokus, Feedback und eine klare nächste Aufgabe. Die Inhalte und Statistiken bleiben getrennt, damit Mathe nicht deine Englisch-Serie überschreibt.</p></div>
    `);
  }

  function subjectCurriculum() {
    const s = SUBJECTS[params.subject];
    if (!s || !s.curriculum) return subjects();
    const interactive = new Map(s.lessons.filter(l => l.topicId).map(l => [l.topicId, l]));
    const groups = [];
    s.curriculum.forEach(year => { if (!groups.includes(year.group)) groups.push(year.group); });
    return subjectShell(s.id, "subject-curriculum", `<a class="muted" href="#/${s.id}">← ${esc(s.name)}</a><div class="subject-heading ${s.tone}" style="margin-top:14px"><div class="subject-heading-icon">📚</div><div><p class="kicker">Stoffplan</p><h1 class="serif">${esc(s.name)} Klasse 1 bis 13</h1><p>Der komplette Überblick von der Grundschule bis zur gymnasialen Oberstufe. Interaktive Themen sind direkt verlinkt. Die genaue Reihenfolge kann je nach Bundesland und Schulform abweichen.</p></div></div>${groups.map(group => `<section class="curriculum-section"><div class="curriculum-group-label">${esc(group)}</div>${s.curriculum.filter(y => y.group === group).map(year => `<details class="curriculum-card" ${year.id === "klasse-1" || year.id === "klasse-5" || year.id === "klasse-11" ? "open" : ""}><summary><span><b>${esc(year.label)}</b><small>${year.topics.length} Themen · ${year.lessonCount || 0} interaktiv</small></span><i>⌄</i></summary><div class="topic-list">${year.topics.map(([id, title]) => { const l = interactive.get(id); return l ? `<a class="topic-item active" href="#/${s.id}/lektion/${l.id}"><span>✓</span><b>${esc(title)}</b><em>Übung öffnen →</em></a>` : `<div class="topic-item"><span>·</span><b>${esc(title)}</b><em>Stoff</em></div>`; }).join("")}</div></details>`).join("")}</section>`).join("")}`);
  }

  function subjectHome() {
    const s = SUBJECTS[params.subject];
    if (!s) return subjects();
    const st = subjectState(s.id);
    const done = st.completed.length;
    const next = s.lessons.find(l => !subjectDone(s.id, l.id)) || s.lessons[0];
    const today = subjectTodayXp(s.id);
    const goal = 20;
    return subjectShell(s.id, "subject-home", `
      <div class="subject-heading ${s.tone}"><div class="subject-heading-icon">${s.icon}</div><div><p class="kicker">Dein ${esc(s.short)}-Pfad</p><h1 class="serif">${esc(s.name)}</h1><p>${esc(s.description)}</p></div></div>
      <div class="grid-2 subject-stat-grid" style="margin-top:20px">
        <div class="card subject-focus ${s.tone}"><div class="tiny">Heute</div><h2>${esc(next.title)}</h2><p>${esc(next.kicker)} · ${next.minutes} Min · ${next.xp} XP</p><div class="progress-mini"><span style="width:${Math.min(100, (today / goal) * 100)}%"></span></div><small>${today}/${goal} XP für deinen Tagesfokus</small><div style="margin-top:16px"><a class="btn subject-btn" href="#/${s.id}/lektion/${next.id}">Lektion starten →</a></div></div>
        <div class="card"><div class="tiny">Dein Stand</div><div class="big-stat-row"><strong>${done}/${s.lessons.length}</strong><span>Lektionen<br>geschafft</span></div><div class="subject-progress"><span style="width:${(done / s.lessons.length) * 100}%"></span></div><div class="subject-mini-stats"><span>⚡ ${st.xp} XP</span><span>🔥 ${st.streak} Tage</span><span>✓ ${st.correct} Treffer</span></div></div>
      </div>
      <div class="subject-quick"><a class="quick-card ${s.tone}" href="#/${s.id}/trainer"><b>⚡ 10-Fragen-Trainer</b><span>Gemischte Aufgaben aus allen Themen</span></a>${s.curriculum ? `<a class="quick-card" href="#/${s.id}/stoffplan"><b>📚 Vollständiger Stoffplan</b><span>Klasse 1 bis 13 · alle Themen</span></a>` : ""}<a class="quick-card" href="#/faecher"><b>＋ Fach wechseln</b><span>Deutsch, Englisch und mehr</span></a></div>
      <div class="row" style="margin:28px 0 10px"><h2 class="serif" style="margin:0">Dein Lernpfad</h2><span class="chip">${done}/${s.lessons.length}</span></div>
      <div class="subject-lessons">${s.lessons.map((l, i) => { const locked = !subjectUnlocked(s.id, l); const isDoneL = subjectDone(s.id, l.id); return `<a class="subject-lesson-row ${locked ? "lock" : ""}" href="${locked ? "#" : "#/${s.id}/lektion/" + l.id}"><span class="badge-emoji">${isDoneL ? "✓" : locked ? "🔒" : l.emoji}</span><span><b>${i + 1}. ${esc(l.title)}</b><small>${esc(l.kicker)} · ${l.minutes} Min · ${l.xp} XP</small></span><em>${isDoneL ? "fertig" : locked ? "später" : "öffnen"}</em></a>`; }).join("")}</div>
      <p class="muted subject-tip">${esc(s.tips[new Date().getDate() % s.tips.length])}</p>
    `);
  }

  function startSubjectLesson(subjectId, id) {
    const lesson = subjectLessonById(subjectId, id);
    if (!lesson) return;
    session = { kind: "subject-lesson", subject: subjectId, id, i: 0, correct: 0, judged: false, sel: null, awarded: false };
  }

  function renderSubjectQuestion(q, prefix = "subject") {
    if (q.type === "mc") {
      return `<div class="q-prompt">${esc(q.prompt)}</div><div class="options" id="${prefix}-opts">${q.options.map((o, i) => `<button class="opt ${session.sel === i ? "sel" : ""}" data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
    }
    return `<div class="q-prompt">${esc(q.prompt)}</div>${q.hint ? `<p class="muted">${esc(q.hint)}</p>` : ""}<input class="answer-input" id="${prefix}-answer" autocomplete="off" placeholder="Deine Antwort" />`;
  }

  function subjectQuestionLabel(q) {
    return q.type === "mc" ? "Auswahl" : "Einsetzen";
  }

  function subjectLessonView() {
    const s = SUBJECTS[params.subject];
    const lesson = subjectLessonById(params.subject, params.id);
    if (!s || !lesson) return subjects();
    if (!session || session.kind !== "subject-lesson" || session.subject !== s.id || session.id !== lesson.id) startSubjectLesson(s.id, lesson.id);
    const total = lesson.questions.length + 1;
    const step = session.i;
    if (step === 0) return subjectShell(s.id, "subject-home", `<div class="player"><div class="topbar"><a class="icon-btn" href="#/${s.id}">✕</a><div class="bar"><span style="width:0%"></span></div></div><article class="play-card subject-theory"><div class="tiny">${esc(lesson.level)} · ${esc(lesson.kicker)}</div><h2>${esc(lesson.theory.title)}</h2><p class="muted">${esc(lesson.theory.lead)}</p><div class="theory-points">${lesson.theory.points.map(p => `<div><b>${esc(p.h)}</b><span>${esc(p.p)}</span></div>`).join("")}</div><div class="tiny">Beispiele</div><div class="subject-examples">${lesson.theory.examples.map(x => `<span>${esc(x)}</span>`).join("")}</div></article><div class="player-actions"><button class="btn subject-btn" id="subject-start">Üben →</button></div></div>`);
    if (step > lesson.questions.length) {
      const acc = Math.round((session.correct / lesson.questions.length) * 100);
      return subjectShell(s.id, "subject-home", `<div class="player"><article class="play-card result subject-result"><div class="subject-result-icon">${s.icon}</div><div class="tiny">Lektion geschafft</div><h2>${esc(lesson.title)}</h2><p class="muted">${session.correct} von ${lesson.questions.length} richtig · ${acc}%</p><div class="xp">+${Math.max(8, Math.round(lesson.xp * (0.5 + acc / 200)))} XP</div><div class="player-actions" style="justify-content:center"><a class="btn ghost" href="#/${s.id}">Pfad</a><a class="btn subject-btn" href="#/${s.id}/trainer">Weiter trainieren</a></div></article></div>`);
    }
    const q = lesson.questions[step - 1];
    return subjectShell(s.id, "subject-home", `<div class="player"><div class="topbar"><a class="icon-btn" href="#/${s.id}">✕</a><div class="bar"><span style="width:${(step / total) * 100}%"></span></div><span class="muted">${step}/${lesson.questions.length}</span></div><article class="play-card"><div class="tiny">${subjectQuestionLabel(q)} · ${esc(lesson.title)}</div>${renderSubjectQuestion(q)}<div id="subject-fb"></div></article><div class="player-actions"><button class="btn subject-btn" id="subject-check" ${session.judged ? "hidden" : ""}>Prüfen</button><button class="btn sage" id="subject-next" ${session.judged ? "" : "hidden"}>Weiter</button></div></div>`);
  }

  function gradeSubjectQuestion(q, prefix = "subject") {
    if (q.type === "mc") return session.sel != null && session.sel === q.answer;
    const answer = $("#" + prefix + "-answer")?.value || "";
    return !!answer.trim() && okAnswer(answer, q.accept);
  }

  function showSubjectFeedback(good, q, prefix = "subject") {
    const box = $("#" + prefix + "-fb");
    if (!box) return;
    const right = q.type === "mc" ? q.options[q.answer] : q.accept[0];
    box.innerHTML = `<div class="feedback ${good ? "good" : "bad"}">${good ? "Stimmt." : `Fast. Richtig wäre: <b>${esc(right)}</b>.`}${q.tip ? " " + esc(q.tip) : ""}</div>`;
  }

  function bindSubjectLesson() {
    const s = SUBJECTS[params.subject];
    const lesson = subjectLessonById(params.subject, params.id);
    if (!s || !lesson || !session || session.kind !== "subject-lesson") return;
    $("#subject-start")?.addEventListener("click", () => { session.i = 1; session.judged = false; session.sel = null; render(); });
    if (session.i === 0 || session.i > lesson.questions.length) return;
    const q = lesson.questions[session.i - 1];
    $("#subject-opts")?.addEventListener("click", e => { const b = e.target.closest(".opt"); if (!b || session.judged) return; session.sel = Number(b.dataset.i); $("#subject-opts").querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === b)); });
    $("#subject-check")?.addEventListener("click", () => {
      if (session.judged) return;
      if (q.type === "mc" && session.sel == null) return;
      if (q.type === "fill" && !( $("#subject-answer")?.value || "" ).trim()) return;
      const good = gradeSubjectQuestion(q);
      session.judged = true;
      const st = subjectState(s.id);
      st.attempts = (st.attempts || 0) + 1;
      if (good) { session.correct++; st.correct = (st.correct || 0) + 1; }
      if (q.type === "mc") document.querySelectorAll("#subject-opts .opt").forEach(el => { const i = Number(el.dataset.i); if (i === q.answer) el.classList.add("good"); if (i === session.sel && !good) el.classList.add("bad"); });
      showSubjectFeedback(good, q);
      $("#subject-check").hidden = true; $("#subject-next").hidden = false;
      save();
    });
    $("#subject-next")?.addEventListener("click", () => { session.i++; session.judged = false; session.sel = null; if (session.i > lesson.questions.length && !session.awarded) { const st = subjectState(s.id); if (!st.completed.includes(lesson.id)) st.completed.push(lesson.id); addSubjectXp(s.id, Math.max(8, Math.round(lesson.xp * (0.5 + session.correct / lesson.questions.length / 2)))); session.awarded = true; } render(); });
  }

  function startSubjectTrainer(subjectId) {
    const s = SUBJECTS[subjectId];
    const pool = s.lessons.flatMap(l => l.questions.map(q => ({ ...q, lessonTitle: l.title })));
    session = { kind: "subject-trainer", subject: subjectId, queue: shuffle(pool).slice(0, 10), i: 0, correct: 0, judged: false, sel: null, awarded: false };
  }

  function subjectTrainer() {
    const s = SUBJECTS[params.subject];
    if (!s) return subjects();
    if (!session || session.kind !== "subject-trainer" || session.subject !== s.id) startSubjectTrainer(s.id);
    if (session.i >= session.queue.length) return subjectShell(s.id, "subject-trainer", `<div class="player"><article class="play-card result subject-result"><div class="subject-result-icon">⚡</div><div class="tiny">Trainer beendet</div><h2>${session.correct}/${session.queue.length} richtig</h2><p class="muted">Du hast Themen aus dem ganzen ${esc(s.short)}-Pfad gemischt.</p><div class="xp">+${12 + session.correct * 2} XP</div><div class="player-actions" style="justify-content:center"><button class="btn subject-btn" id="trainer-again">Nochmal</button><a class="btn ghost" href="#/${s.id}">Zum Pfad</a></div></article></div>`);
    const q = session.queue[session.i];
    return subjectShell(s.id, "subject-trainer", `<div class="player"><div class="topbar"><a class="icon-btn" href="#/${s.id}">✕</a><div class="bar"><span style="width:${(session.i / session.queue.length) * 100}%"></span></div><span class="muted">${session.i + 1}/10</span></div><article class="play-card"><div class="tiny">⚡ Trainer · ${esc(q.lessonTitle)}</div>${renderSubjectQuestion(q, "trainer")}<div id="trainer-fb"></div></article><div class="player-actions"><button class="btn subject-btn" id="trainer-check" ${session.judged ? "hidden" : ""}>Prüfen</button><button class="btn sage" id="trainer-next" ${session.judged ? "" : "hidden"}>Nächste</button></div></div>`);
  }

  function bindSubjectTrainer() {
    const s = SUBJECTS[params.subject];
    if (!s || !session || session.kind !== "subject-trainer") return;
    $("#trainer-again")?.addEventListener("click", () => { startSubjectTrainer(s.id); render(); });
    if (session.i >= session.queue.length) return;
    const q = session.queue[session.i];
    $("#trainer-opts")?.addEventListener("click", e => { const b = e.target.closest(".opt"); if (!b || session.judged) return; session.sel = Number(b.dataset.i); $("#trainer-opts").querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === b)); });
    $("#trainer-check")?.addEventListener("click", () => { if (session.judged || (q.type === "mc" && session.sel == null) || (q.type === "fill" && !( $("#trainer-answer")?.value || "" ).trim())) return; const good = gradeSubjectQuestion(q, "trainer"); session.judged = true; const st = subjectState(s.id); st.attempts = (st.attempts || 0) + 1; if (good) { session.correct++; st.correct = (st.correct || 0) + 1; } if (q.type === "mc") document.querySelectorAll("#trainer-opts .opt").forEach(el => { const i = Number(el.dataset.i); if (i === q.answer) el.classList.add("good"); if (i === session.sel && !good) el.classList.add("bad"); }); showSubjectFeedback(good, q, "trainer"); $("#trainer-check").hidden = true; $("#trainer-next").hidden = false; save(); });
    $("#trainer-next")?.addEventListener("click", () => { session.i++; session.judged = false; session.sel = null; if (session.i >= session.queue.length && !session.awarded) { addSubjectXp(s.id, 12 + session.correct * 2); session.awarded = true; } render(); });
  }

  /* ---------- Landing ---------- */
  function landing() {
    mobileNav.hidden = true;
    const cta = user.onboarded ? "#/app" : "#/start";
    const ctaLabel = user.onboarded ? "Weiterlernen" : "Kostenlos starten";
    return `
      <header class="topnav">
        <a class="brand" href="#/"><img src="img/mascot.jpg" alt="" />Lumo</a>
        <div class="nav-links">
          <a class="hide-sm" href="#so">Ansatz</a>
          <a class="hide-sm" href="#/videos">Videos</a>
          <a class="btn coral" href="${cta}">${ctaLabel}</a>
        </div>
      </header>
      <section class="hero">
        <div class="hero-copy">
          <div class="kicker">Englisch für Deutschsprachige</div>
          <h1>Kein Katalog.<br>Ein Weg.</h1>
          <p class="lead">englisch-hilfen.de hat fast alles. Lumo macht daraus das, was fehlt: Reihenfolge, Wiederholung, Feedback — und zehn ruhige Minuten, die sitzen.</p>
          <div class="hero-actions">
            <a class="btn coral" href="${cta}">${ctaLabel}</a>
            <a class="btn ghost" href="#/einstufung">2‑Minuten‑Einstufung</a>
          </div>
        </div>
        <div class="hero-art"><img src="img/hero.jpg" alt="Person lernt Englisch am sonnigen Schreibtisch" /></div>
      </section>
      <section class="stats">
        <div class="stat"><b>${DATA.lessons.length}</b><span>Lektionen von A1 bis B2</span></div>
        <div class="stat"><b>${DATA.videos.length}</b><span>YouTube-Lernvideos mit Quiz</span></div>
        <div class="stat"><b>${DATA.decks.length}</b><span>Vokabeldecks mit Wiederholung</span></div>
        <div class="stat"><b>10</b><span>Minuten reichen für heute</span></div>
      </section>
      <section class="section subject-promo">
        <div class="row"><div><p class="kicker">Neu in Lumo</p><h2>Lernen ist größer als Englisch.</h2><p class="sub">Derselbe klare Weg jetzt auch für Mathe und Deutsch.</p></div><a class="btn ghost" href="#/faecher">Fächer ansehen →</a></div>
        <div class="subject-grid landing-subjects">
          ${Object.values(SUBJECTS).map(s => `<a class="subject-card ${s.tone}" href="#/${s.id}"><div class="subject-card-top"><span class="subject-icon">${s.icon}</span><span class="chip">${s.lessons.length} Lektionen</span></div><h2>${esc(s.name)}</h2><p>${esc(s.tagline)}</p><small>${esc(s.description)}</small></a>`).join("")}
        </div>
      </section>
      <section class="section" id="so">
        <h2>Was an der alten Seite hakt</h2>
        <p class="sub">Inhaltlich legendär — als Lernsystem eine Schublade ohne Beschriftung.</p>
        <div class="compare">
          <article class="old">
            <h3>englisch-hilfen.de</h3>
            <ul>
              <li>600+ Übungen als Listen, sortiert nach Symbolen</li>
              <li>Grammatik und Übung leben auf getrennten Seiten</li>
              <li>Kein Fortschritt, keine Wiederholung, kein Pfad</li>
              <li>Design von einer anderen Internetepoche</li>
              <li>„Aufgaben‑Nr. 4738“ statt: Du bist hier.</li>
            </ul>
          </article>
          <article class="neu">
            <h3>Lumo</h3>
            <ul>
              <li>Ein Pfad pro Niveau. Die nächste Lektion ist offensichtlich.</li>
              <li>Regel, Beispiel, Aufgabe — in einem Atemzug</li>
              <li>XP, Serie, Spaced Repetition für Wörter</li>
              <li>YouTube von BBC, mmmEnglish & Co. — plus Mini-Quiz danach</li>
              <li>Lesen, Dialoge, Galgenraten, unregelmäßige Verben</li>
            </ul>
          </article>
        </div>
      </section>
      <section class="section">
        <h2>Drei Dinge, die das Lernen tragen</h2>
        <p class="sub">Nicht mehr Features. Die richtigen.</p>
        <div class="features">
          <article class="feat">
            <img src="img/lesson-path.jpg" alt="" />
            <h3>Der Pfad</h3>
            <p>A1 bis B2 in kleinen Lektionen. Theorie, dann 7 Aufgaben mit sofortigem Feedback.</p>
          </article>
          <article class="feat">
            <img src="img/vocab.jpg" alt="" />
            <h3>Wörter, die zurückkommen</h3>
            <p>Karten zum Umdrehen. Danach fragt Lumo dich wieder — zuerst morgen, dann in drei Tagen.</p>
          </article>
          <article class="feat">
            <img src="img/listen.jpg" alt="" />
            <h3>Videos & Ohr</h3>
            <p>Echte Lehrer auf YouTube, dann drei Fragen. Plus Geschichten, Dialoge, Galgenraten.</p>
          </article>
        </div>
      </section>
      <section class="section" id="weg">
        <h2>So läuft ein Tag</h2>
        <div class="steps">
          <div class="step"><div class="num">01</div><h3>Heute öffnen</h3><p class="muted">Drei Karten: Lektion, Wörter, Schnellrunde. Kein Menü‑Dschungel.</p></div>
          <div class="step"><div class="num">02</div><h3>Eine Idee begreifen</h3><p class="muted">Eine Regel, drei Sätze, dann üben — bis der Fehler erklärt ist.</p></div>
          <div class="step"><div class="num">03</div><h3>Gehen</h3><p class="muted">XP zählen leise mit. Morgen liegt die Serie bereit.</p></div>
        </div>
      </section>
      <footer class="site">
        <span>Lumo · gemacht als klarere Alternative zu einem großen Archiv.</span>
        <a href="${cta}">${ctaLabel} →</a>
      </footer>`;
  }

  /* ---------- Onboarding ---------- */
  function onboard() {
    mobileNav.hidden = true;
    const step = Number(params.step || 0);
    const name = user.name || "";
    if (step === 0) {
      return `
        <div class="center-wrap fade-in">
          <a class="brand" href="#/"><img src="img/mascot.jpg" alt="" />Lumo</a>
          <p class="kicker" style="margin-top:28px">Willkommen</p>
          <h1 class="serif" style="font-size:2.4rem;margin:8px 0 8px">Wie dürfen wir dich nennen?</h1>
          <p class="muted">Nur lokal in deinem Browser. Kein Konto.</p>
          <input class="name-input" id="name" placeholder="z. B. Mira" value="${esc(name)}" />
          <div style="margin-top:18px"><button class="btn coral full" id="next">Weiter</button></div>
        </div>`;
    }
    if (step === 1) {
      const levels = DATA.levels;
      return `
        <div class="center-wrap fade-in">
          <p class="kicker">Niveau</p>
          <h1 class="serif" style="font-size:2.3rem">Wo stehst du ungefähr?</h1>
          <p class="muted">Oder mach die kurze Einstufung — zwei Minuten, zehn Sätze.</p>
          <div class="choices" id="levels">
            ${levels.map(l => `
              <button class="choice ${user.level === l.id ? "sel" : ""}" data-id="${l.id}">
                <b>${l.id} · ${l.name}</b><span class="muted">${l.blurb}</span>
              </button>`).join("")}
          </div>
          <a class="btn ghost full" href="#/einstufung" style="margin-bottom:10px">Lieber einstufen</a>
          <button class="btn coral full" id="next">Pfad anlegen</button>
        </div>`;
    }
    return `
      <div class="center-wrap fade-in">
        <p class="kicker">Tagesziel</p>
        <h1 class="serif" style="font-size:2.3rem">Wie viel ist ehrlich?</h1>
        <div class="choices" id="goals">
          ${[10, 15, 20].map(n => `
            <button class="choice ${user.goal === n ? "sel" : ""}" data-n="${n}">
              <b>${n} Minuten</b><span class="muted">${n === 10 ? "Ein Espresso." : n === 15 ? "Der Sweet Spot." : "Wenn wirklich Zeit ist."}</span>
            </button>`).join("")}
        </div>
        <button class="btn coral full" id="go">Loslegen</button>
      </div>`;
  }

  function bindOnboard() {
    const step = Number(params.step || 0);
    if (step === 0) {
      $("#next")?.addEventListener("click", () => {
        user.name = ($("#name").value || "Freund").trim();
        save();
        location.hash = "#/start?step=1";
      });
    }
    if (step === 1) {
      $("#levels")?.addEventListener("click", e => {
        const b = e.target.closest(".choice");
        if (!b) return;
        user.level = b.dataset.id;
        save();
        $("#levels").querySelectorAll(".choice").forEach(x => x.classList.toggle("sel", x === b));
      });
      $("#next")?.addEventListener("click", () => { location.hash = "#/start?step=2"; });
    }
    if (step === 2) {
      $("#goals")?.addEventListener("click", e => {
        const b = e.target.closest(".choice");
        if (!b) return;
        user.goal = Number(b.dataset.n);
        save();
        $("#goals").querySelectorAll(".choice").forEach(x => x.classList.toggle("sel", x === b));
      });
      $("#go")?.addEventListener("click", () => {
        user.onboarded = true;
        save();
        location.hash = "#/app";
      });
    }
  }

  /* ---------- Placement ---------- */
  function placement() {
    mobileNav.hidden = true;
    if (!session || session.kind !== "place") {
      session = { kind: "place", i: 0, score: 0, answers: [] };
    }
    const qs = DATA.placement;
    if (session.i >= qs.length) {
      const s = session.score;
      const level = s <= 3 ? "A1" : s <= 5 ? "A2" : s <= 7 ? "B1" : "B2";
      const names = { A1: "Fundament", A2: "Alltag", B1: "Sicherheit", B2: "Feinschliff" };
      return `
        <div class="center-wrap fade-in">
          <p class="kicker">Ergebnis</p>
          <h1 class="serif" style="font-size:2.6rem">${level} · ${names[level]}</h1>
          <p class="muted">${s} von ${qs.length} getroffen. Das ist ein Startpunkt, kein Urteil.</p>
          <button class="btn coral full" id="accept">Mit ${level} starten</button>
          <p style="text-align:center;margin-top:14px"><a href="#/start">Lieber selbst wählen</a></p>
        </div>`;
    }
    const q = qs[session.i];
    return `
      <div class="center-wrap fade-in">
        <div class="topbar"><div class="bar"><span style="width:${(session.i / qs.length) * 100}%"></span></div>
        <span class="muted">${session.i + 1}/${qs.length}</span></div>
        <h2 class="serif">${esc(q.q)}</h2>
        <div class="options" id="opts">
          ${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}
        </div>
      </div>`;
  }

  function bindPlacement() {
    const qs = DATA.placement;
    if (session?.kind === "place" && session.i >= qs.length) {
      $("#accept")?.addEventListener("click", () => {
        const s = session.score;
        user.level = s <= 3 ? "A1" : s <= 5 ? "A2" : s <= 7 ? "B1" : "B2";
        user.onboarded = true;
        if (!user.name) user.name = "Freund";
        save();
        session = null;
        location.hash = "#/app";
      });
      return;
    }
    $("#opts")?.addEventListener("click", e => {
      const b = e.target.closest(".opt");
      if (!b || !session) return;
      const i = Number(b.dataset.i);
      const q = qs[session.i];
      if (i === q.answer) session.score++;
      session.i++;
      render();
    });
  }

  /* ---------- Home ---------- */
  function greeting() {
    const h = new Date().getHours();
    const hi = h < 11 ? "Guten Morgen" : h < 18 ? "Hey" : "Guten Abend";
    return `${hi}${user.name ? ", " + user.name : ""}`;
  }

  function nextLesson() {
    const order = ["A1", "A2", "B1", "B2"];
    const start = order.indexOf(user.level);
    const pool = DATA.lessons.filter(l => order.indexOf(l.level) >= start || !isDone(l.id));
    return DATA.lessons.find(l => !isDone(l.id) && isUnlocked(l)) || DATA.lessons.find(l => !isDone(l.id)) || DATA.lessons[0];
  }

  function dueCards() {
    const now = Date.now();
    let n = 0;
    for (const deck of DATA.decks) {
      for (const c of deck.cards) {
        const k = deck.id + ":" + c.en;
        const s = user.srs[k];
        if (!s || s.due <= now) n++;
      }
    }
    return n;
  }

  function home() {
    const next = nextLesson();
    const due = dueCards();
    const todayXp = user.days[todayKey()] || 0;
    const goalXp = user.goal * 2;
    return shell("home", `
      <div class="row">
        <div>
          <p class="kicker">Heute</p>
          <h1 class="serif" style="font-size:2.2rem;margin:4px 0 0">${esc(greeting())}</h1>
        </div>
        <div class="chips">
          <span class="chip gold">🔥 ${user.streak} Tage</span>
          <span class="chip sage">${user.xp} XP</span>
        </div>
      </div>
      <div class="grid-2" style="margin-top:22px">
        <div class="card">
          <div class="tiny">Dein Weg</div>
          <h2 style="margin:6px 0 4px">${esc(next.title)}</h2>
          <p class="muted">${next.kicker} · ${next.level} · ${next.minutes} Min</p>
          <div class="progress-mini" style="width:100%;margin:14px 0"><span style="width:${Math.min(100, (todayXp / goalXp) * 100)}%"></span></div>
          <p class="muted tiny" style="letter-spacing:0">Tagesziel ${todayXp}/${goalXp} XP</p>
          <div style="margin-top:16px"><a class="btn coral" href="#/lektion/${next.id}">Lektion öffnen</a></div>
        </div>
        <div class="card" style="background:#2c3554;color:#f6efe3;border:0">
          <div class="tiny" style="color:#c9c3b6">Serie</div>
          <h2 style="margin:8px 0;color:#fff">${user.streak} Tage</h2>
          <p style="color:#c9c3b6;margin:0">Zehn Minuten. Dann darfst du das Internet wieder haben.</p>
        </div>
      </div>
      <h3 class="serif" style="margin:28px 0 10px">Heute auf dem Tisch</h3>
      <div class="path">
        <a class="path-item" href="#/lektion/${next.id}">
          <div class="dot">${next.emoji}</div>
          <div><strong>${esc(next.title)}</strong><div class="muted">Lektion · ${next.xp} XP</div></div>
          <span class="muted">→</span>
        </a>
        <a class="path-item" href="#/videos">
          <div class="dot">▶</div>
          <div><strong>Ein Lernvideo</strong><div class="muted">${(DATA.videos || []).length} Stück, nach Niveau sortiert</div></div>
          <span class="muted">→</span>
        </a>
        <a class="path-item" href="#/vokabeln">
          <div class="dot">◈</div>
          <div><strong>Wörter wiederholen</strong><div class="muted">${due} Karten sind fällig</div></div>
          <span class="muted">→</span>
        </a>
        <a class="path-item" href="#/lesen">
          <div class="dot">📖</div>
          <div><strong>Kurzgeschichte</strong><div class="muted">Lesen, dann drei Fragen</div></div>
          <span class="muted">→</span>
        </a>
        <a class="path-item" href="#/schnell">
          <div class="dot">⚡</div>
          <div><strong>Schnellrunde</strong><div class="muted">60 Sekunden, nur Instinkt</div></div>
          <span class="muted">→</span>
        </a>
        <a class="path-item" href="#/faecher">
          <div class="dot">✦</div>
          <div><strong>Andere Fächer</strong><div class="muted">Lumo Mathe und Lumo Deutsch</div></div>
          <span class="muted">→</span>
        </a>
      </div>
      <p class="muted" style="margin-top:28px">${esc(DATA.tips[new Date().getDate() % DATA.tips.length])}</p>
    `);
  }

  /* ---------- Learn ---------- */
  function learn() {
    const levels = DATA.levels;
    return shell("learn", `
      <p class="kicker">Lernpfad</p>
      <h1 class="serif" style="font-size:2.2rem;margin:4px 0 18px">Von Fundament bis Feinschliff</h1>
      ${levels.map(lv => {
        const list = lessonsFor(lv.id);
        const done = list.filter(l => isDone(l.id)).length;
        return `
          <section style="margin-bottom:28px">
            <div class="row">
              <h2 style="margin:0">${lv.id} · ${lv.name}</h2>
              <span class="chip">${done}/${list.length}</span>
            </div>
            <p class="muted" style="margin:6px 0 12px">${lv.blurb}</p>
            <div class="lesson-list">
              ${list.map(l => {
                const lock = !isUnlocked(l);
                const doneL = isDone(l.id);
                return `
                  <a class="lesson-row ${lock ? "lock" : ""}" href="${lock ? "#" : "#/lektion/" + l.id}">
                    <div class="badge-emoji">${doneL ? "✓" : lock ? "🔒" : l.emoji}</div>
                    <div>
                      <strong>${esc(l.title)}</strong>
                      <div class="muted">${l.kicker} · ${l.minutes} Min · ${l.xp} XP</div>
                    </div>
                    <span class="muted">${doneL ? "fertig" : lock ? "" : "öffnen"}</span>
                  </a>`;
              }).join("")}
            </div>
          </section>`;
      }).join("")}
    `);
  }

  /* ---------- Lesson player ---------- */
  function startLesson(id) {
    const lesson = lessonById(id);
    if (!lesson) return;
    session = {
      kind: "lesson",
      id,
      i: 0,
      correct: 0,
      judged: false,
      sel: null,
      built: [],
      pool: lesson.questions.slice()
    };
  }

  function lessonView() {
    const lesson = lessonById(params.id);
    if (!lesson) {
      return shell("learn", `<p>Lektion nicht gefunden.</p>`);
    }
    if (!session || session.kind !== "lesson" || session.id !== lesson.id) {
      startLesson(lesson.id);
    }
    const total = session.pool.length + 1;
    const step = session.i;
    const pct = Math.min(100, (step / total) * 100);

    if (step === 0) {
      const t = lesson.theory;
      return shell("learn", `
        <div class="player fade-in">
          <div class="topbar">
            <a class="icon-btn" href="#/lernen" title="Schließen">✕</a>
            <div class="bar"><span style="width:${pct}%"></span></div>
          </div>
          <article class="play-card">
            <div class="tiny">${lesson.level} · ${lesson.kicker}</div>
            <h2>${esc(t.title)}</h2>
            <p class="muted">${esc(t.lead)}</p>
            <div class="theory-points">
              ${t.points.map(p => `<div><b>${p.h}</b><span>${p.p}</span></div>`).join("")}
            </div>
            <div class="tiny">Beispiele</div>
            ${t.examples.map(ex => `
              <div class="ex-row">
                <p><button class="linkish" data-speak="${esc(ex.en)}" style="border:0;background:0;padding:0;font-weight:650;text-align:left">${esc(ex.en)} ▹</button></p>
                <p class="muted">${esc(ex.de)}</p>
              </div>`).join("")}
            ${lesson.videoId ? `<div style="margin-top:16px"><a class="btn ghost" href="#/videos/${lesson.videoId}">▶ Video dazu ansehen</a></div>` : ""}
          </article>
          <div class="player-actions"><button class="btn coral" id="go">Üben</button></div>
        </div>`);
    }

    if (step > session.pool.length) {
      const acc = Math.round((session.correct / session.pool.length) * 100);
      const gained = Math.max(8, Math.round(lesson.xp * (0.5 + acc / 200)));
      return shell("learn", `
        <div class="player fade-in">
          <article class="play-card result">
            <img src="img/trophy.jpg" alt="" />
            <div class="tiny">Lektion geschafft</div>
            <h2>${esc(lesson.title)}</h2>
            <p class="muted">${session.correct} von ${session.pool.length} richtig · ${acc}%</p>
            <div class="xp">+${gained} XP</div>
            <div class="player-actions" style="justify-content:center">
              <a class="btn ghost" href="#/lernen">Pfad</a>
              <a class="btn coral" href="#/app">Heute</a>
            </div>
          </article>
        </div>`);
    }

    const q = session.pool[step - 1];
    return shell("learn", `
      <div class="player fade-in">
        <div class="topbar">
          <a class="icon-btn" href="#/lernen">✕</a>
          <div class="bar"><span style="width:${pct}%"></span></div>
          <span class="muted">${step}/${session.pool.length}</span>
        </div>
        <article class="play-card">
          <div class="tiny">${typeLabel(q.type)}</div>
          ${renderQuestion(q)}
          <div id="fb"></div>
        </article>
        <div class="player-actions">
          <button class="btn coral" id="check" ${session.judged ? "hidden" : ""}>Prüfen</button>
          <button class="btn sage" id="nextq" ${session.judged ? "" : "hidden"}>Weiter</button>
        </div>
      </div>`);
  }

  function typeLabel(t) {
    return ({
      mc: "Auswahl", fill: "Einsetzen", translate: "Übersetzen",
      order: "Satzbau", listen: "Hören"
    })[t] || t;
  }

  function renderQuestion(q) {
    if (q.type === "mc" || q.type === "listen") {
      const listen = q.type === "listen"
        ? `<button class="listen-btn" id="play" type="button" aria-label="Abspielen">▶</button>`
        : "";
      return `${listen}<div class="q-prompt">${esc(q.prompt)}</div>
        <div class="options" id="opts">
          ${q.options.map((o, i) => `<button class="opt ${session.sel === i ? "sel" : ""}" data-i="${i}">${esc(o)}</button>`).join("")}
        </div>`;
    }
    if (q.type === "fill" || q.type === "translate") {
      return `<div class="q-prompt">${esc(q.prompt)}</div>
        ${q.hint ? `<p class="muted">${esc(q.hint)}</p>` : ""}
        <input class="answer-input" id="ans" autocomplete="off" placeholder="Deine Antwort" />`;
    }
    if (q.type === "order") {
      const remain = q.words.filter(w => !session.built.includes(w) || session.built.filter(x => x === w).length < q.words.filter(x => x === w).length);
      // simpler: show unused by index
      const used = session.built.slice();
      const left = [];
      const counts = {};
      used.forEach(w => { counts[w] = (counts[w] || 0) + 1; });
      const availCounts = {};
      q.words.forEach(w => { availCounts[w] = (availCounts[w] || 0) + 1; });
      q.words.forEach((w, idx) => {
        const usedN = used.filter(x => x === w).length;
        const shown = left.filter(x => x.w === w).length;
        if (shown < (availCounts[w] - (counts[w] || 0))) left.push({ w, idx });
      });
      // unique leftover words in original order
      const leftover = [];
      const seen = {};
      q.words.forEach(w => {
        const need = q.words.filter(x => x === w).length - (counts[w] || 0);
        const have = leftover.filter(x => x === w).length;
        if (have < need) leftover.push(w);
      });
      return `<div class="q-prompt">${esc(q.prompt)}</div>
        <div class="built" id="built">${used.map((w, i) => `<button class="word" data-rm="${i}">${esc(w)}</button>`).join("") || "<span class='muted'>Tippe die Wörter in der richtigen Folge</span>"}</div>
        <div class="words" id="bank">${leftover.map((w, i) => `<button class="word" data-add="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;
    }
    return "";
  }

  function showFb(good, q, given) {
    const box = $("#fb");
    if (!box) return;
    const extra = q.tip ? ` ${q.tip}` : "";
    if (good) {
      box.innerHTML = `<div class="feedback good">Stimmt.${extra}</div>`;
    } else {
      const right = q.accept ? q.accept[0] : q.answer !== undefined && q.options ? q.options[q.answer] : q.answer;
      box.innerHTML = `<div class="feedback bad">Fast. Richtig wäre: <b>${esc(right)}</b>.${extra}</div>`;
    }
  }

  function bindLesson() {
    const lesson = lessonById(params.id);
    if (!lesson || !session || session.kind !== "lesson") return;

    document.querySelectorAll("[data-speak]").forEach(b => {
      b.addEventListener("click", () => speak(b.dataset.speak));
    });
    $("#go")?.addEventListener("click", () => {
      session.i = 1;
      session.judged = false;
      session.sel = null;
      session.built = [];
      render();
    });

    if (session.i === 0 || session.i > session.pool.length) return;

    const q = session.pool[session.i - 1];
    $("#play")?.addEventListener("click", () => speak(q.speak));
    $("#opts")?.addEventListener("click", e => {
      const b = e.target.closest(".opt");
      if (!b || session.judged) return;
      session.sel = Number(b.dataset.i);
      $("#opts").querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === b));
    });
    $("#bank")?.addEventListener("click", e => {
      const b = e.target.closest("[data-add]");
      if (!b || session.judged) return;
      session.built.push(b.dataset.add);
      render();
    });
    $("#built")?.addEventListener("click", e => {
      const b = e.target.closest("[data-rm]");
      if (!b || session.judged) return;
      session.built.splice(Number(b.dataset.rm), 1);
      render();
    });

    $("#check")?.addEventListener("click", () => {
      if (session.judged) return;
      let good = false;
      if (q.type === "mc" || q.type === "listen") {
        if (session.sel == null) return;
        good = session.sel === q.answer;
        document.querySelectorAll(".opt").forEach(el => {
          const i = Number(el.dataset.i);
          if (i === q.answer) el.classList.add("good");
          if (i === session.sel && !good) el.classList.add("bad");
        });
      } else if (q.type === "fill" || q.type === "translate") {
        const val = $("#ans")?.value || "";
        if (!val.trim()) return;
        good = okAnswer(val, q.accept);
      } else if (q.type === "order") {
        if (!session.built.length) return;
        good = session.built.join(" ") === q.answer;
      }
      session.judged = true;
      if (good) session.correct++;
      showFb(good, q);
      $("#check").hidden = true;
      $("#nextq").hidden = false;
    });

    $("#nextq")?.addEventListener("click", () => {
      session.i++;
      session.judged = false;
      session.sel = null;
      session.built = [];
      if (session.i > session.pool.length && !session.awarded) {
        const acc = session.correct / session.pool.length;
        const gained = Math.max(8, Math.round(lesson.xp * (0.5 + acc / 2)));
        if (!isDone(lesson.id)) user.completed.push(lesson.id);
        addXp(gained);
        session.awarded = true;
      }
      render();
    });
  }

  /* ---------- Vocab ---------- */
  function vocab() {
    return shell("vocab", `
      <div class="row">
        <div>
          <p class="kicker">Wortschatz</p>
          <h1 class="serif" style="font-size:2.2rem;margin:4px 0">Karten, die zurückkommen</h1>
        </div>
        <a class="btn ghost" href="#/schnell">Schnellrunde</a>
      </div>
      <p class="muted">Tippe ein Deck. Zuerst die Bedeutung, dann sagst du, wie sicher du warst.</p>
      <div class="deck-grid" style="margin-top:18px">
        ${DATA.decks.map(d => {
          const due = d.cards.filter(c => {
            const s = user.srs[d.id + ":" + c.en];
            return !s || s.due <= Date.now();
          }).length;
          return `
            <a class="deck" href="#/vokabeln/${d.id}" style="background:${d.color}">
              <div class="tiny" style="color:#fff">${due} fällig</div>
              <h2 style="margin:8px 0 0;color:#fff">${esc(d.title)}</h2>
              <small>${esc(d.blurb)}</small>
            </a>`;
        }).join("")}
      </div>
    `);
  }

  function dueForDeck(deck) {
    const now = Date.now();
    return deck.cards.filter(c => {
      const s = user.srs[deck.id + ":" + c.en];
      return !s || s.due <= now;
    });
  }

  function startDeck(id) {
    const deck = DATA.decks.find(d => d.id === id);
    if (!deck) return;
    let cards = dueForDeck(deck);
    if (!cards.length) cards = deck.cards.slice();
    session = { kind: "deck", id, queue: shuffle(cards.slice()), i: 0, flip: false, done: 0 };
  }

  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }

  function deckView() {
    const deck = DATA.decks.find(d => d.id === params.id);
    if (!deck) return shell("vocab", "<p>Deck nicht gefunden.</p>");
    if (!session || session.kind !== "deck" || session.id !== deck.id) startDeck(deck.id);
    if (session.i >= session.queue.length) {
      return shell("vocab", `
        <div class="player fade-in">
          <article class="play-card result">
            <img src="img/vocab.jpg" alt="" />
            <h2>${esc(deck.title)} für heute</h2>
            <p class="muted">${session.done} Karten angefasst. Sie kommen zurück, wenn es Zeit ist.</p>
            <div class="player-actions" style="justify-content:center">
              <a class="btn ghost" href="#/vokabeln">Decks</a>
              <button class="btn coral" id="again">Noch eine Runde</button>
            </div>
          </article>
        </div>`);
    }
    const c = session.queue[session.i];
    return shell("vocab", `
      <div class="player fade-in">
        <div class="topbar">
          <a class="icon-btn" href="#/vokabeln">✕</a>
          <div class="bar"><span style="width:${(session.i / session.queue.length) * 100}%"></span></div>
          <span class="muted">${session.i + 1}/${session.queue.length}</span>
        </div>
        <div class="flash ${session.flip ? "flip" : ""}" id="flash">
          <div class="flash-inner">
            <div class="face">
              <div class="tiny">Englisch</div>
              <h2>${esc(c.en)}</h2>
              <p class="muted">${c.ipa || "tippen zum Umdrehen"}</p>
              <button class="btn ghost" id="say">Aussprache</button>
            </div>
            <div class="face back">
              <div class="tiny">Deutsch</div>
              <h2>${esc(c.de)}</h2>
              <p>${esc(c.ex)}</p>
            </div>
          </div>
        </div>
        ${session.flip ? `
          <div class="srs-btns">
            <button class="btn ghost" data-g="again">Nochmal</button>
            <button class="btn" data-g="good">Sitzt</button>
            <button class="btn sage" data-g="easy">Leicht</button>
          </div>` : `<button class="btn coral full" id="flip">Aufdecken</button>`}
      </div>`);
  }

  function schedule(key, grade) {
    const now = Date.now();
    const cur = user.srs[key] || { interval: 0, due: 0, reps: 0 };
    let interval = 12 * 3600 * 1000;
    if (grade === "again") interval = 10 * 60 * 1000;
    else if (grade === "good") interval = cur.reps < 1 ? 24 * 3600 * 1000 : Math.min(cur.interval * 2.2 || 2 * 86400000, 21 * 86400000);
    else if (grade === "easy") interval = Math.min((cur.interval || 86400000) * 3.5, 40 * 86400000);
    user.srs[key] = { interval, due: now + interval, reps: (cur.reps || 0) + 1 };
    save();
  }

  function bindDeck() {
    const deck = DATA.decks.find(d => d.id === params.id);
    if (!deck || !session || session.kind !== "deck") return;
    $("#again")?.addEventListener("click", () => { startDeck(deck.id); render(); });
    if (session.i >= session.queue.length) return;
    const c = session.queue[session.i];
    const key = deck.id + ":" + c.en;
    $("#say")?.addEventListener("click", e => { e.stopPropagation(); speak(c.en); });
    $("#flip")?.addEventListener("click", () => { session.flip = true; render(); });
    $("#flash")?.addEventListener("click", e => {
      if (e.target.closest("#say")) return;
      session.flip = !session.flip;
      render();
    });
    document.querySelectorAll("[data-g]").forEach(b => {
      b.addEventListener("click", () => {
        schedule(key, b.dataset.g);
        session.done++;
        session.i++;
        session.flip = false;
        addXp(2);
        render();
      });
    });
  }

  /* ---------- Grammar ---------- */
  function grammar() {
    return shell("grammar", `
      <p class="kicker">Nachschlagen</p>
      <h1 class="serif" style="font-size:2.2rem;margin:4px 0 8px">Regeln, kurz gehalten</h1>
      <p class="muted">Keine 219 Einzelseiten. Die Gelenke, die fast jede Aufgabe tragen.</p>
      <div class="g-grid" style="margin-top:18px">
        ${DATA.grammar.map(g => `
          <a class="card clickable g-card" href="#/grammatik/${g.id}" style="text-decoration:none">
            <h3>${esc(g.title)}</h3>
            <p class="muted" style="margin:0">${esc(g.teaser)}</p>
          </a>`).join("")}
      </div>
    `);
  }

  function grammarItem() {
    const g = DATA.grammar.find(x => x.id === params.id);
    if (!g) return shell("grammar", "<p>Nicht gefunden.</p>");
    const related = DATA.lessons.filter(l =>
      (g.id === "zeiten" && /present|past|perfect|progressive/i.test(l.id)) ||
      (g.id === "artikel" && /article/i.test(l.id)) ||
      (g.id === "if" && /condition|if3/i.test(l.id)) ||
      (g.id === "modals" && /modal/i.test(l.id)) ||
      (g.id === "praepositionen" && /preposition/i.test(l.id))
    );
    return shell("grammar", `
      <a class="muted" href="#/grammatik">← Grammatik</a>
      <h1 class="serif" style="font-size:2.3rem;margin:8px 0">${esc(g.title)}</h1>
      <div class="theory-points">
        ${g.body.map(p => `<div><b>${esc(p.h)}</b><span>${esc(p.p)}</span></div>`).join("")}
      </div>
      ${related.length ? `<h3>Dazu üben</h3><div class="lesson-list">${related.map(l => `
        <a class="lesson-row" href="#/lektion/${l.id}">
          <div class="badge-emoji">${l.emoji}</div>
          <div><strong>${esc(l.title)}</strong><div class="muted">${l.level}</div></div>
        </a>`).join("")}</div>` : ""}
    `);
  }

  /* ---------- Sprint ---------- */
  function startSprint() {
    const pool = [];
    DATA.decks.forEach(d => d.cards.forEach(c => pool.push({ ...c, deck: d.title })));
    session = {
      kind: "sprint",
      queue: shuffle(pool).slice(0, 24),
      i: 0,
      score: 0,
      left: 60,
      over: false,
      timer: null
    };
  }

  function sprint() {
    if (!session || session.kind !== "sprint") startSprint();
    if (session.over) {
      return shell("vocab", `
        <div class="player fade-in">
          <article class="play-card result">
            <h2>${session.score} Treffer</h2>
            <p class="muted">In einer Minute. Instinkt zählt — Feinschliff kommt in den Decks.</p>
            <div class="xp">+${session.score * 2} XP</div>
            <div class="player-actions" style="justify-content:center">
              <button class="btn coral" id="again">Nochmal</button>
              <a class="btn ghost" href="#/vokabeln">Zu den Decks</a>
            </div>
          </article>
        </div>`);
    }
    const c = session.queue[session.i % session.queue.length];
    const wrongs = shuffle(
      DATA.decks.flatMap(d => d.cards).filter(x => x.en !== c.en)
    ).slice(0, 3).map(x => x.de);
    const opts = shuffle([c.de, ...wrongs]);
    return shell("vocab", `
      <div class="player fade-in">
        <div class="row">
          <div class="tiny">Schnellrunde</div>
          <span class="chip coral" id="clock">${session.left}s</span>
        </div>
        <article class="play-card" style="min-height:280px">
          <div class="tiny">${esc(c.deck)}</div>
          <div class="q-prompt" style="font-size:2rem">${esc(c.en)}</div>
          <div class="options" id="opts">
            ${opts.map(o => `<button class="opt" data-a="${esc(o)}" data-right="${o === c.de}">${esc(o)}</button>`).join("")}
          </div>
        </article>
      </div>`);
  }

  function bindSprint() {
    if (!session || session.kind !== "sprint") return;
    if (session.over) {
      $("#again")?.addEventListener("click", () => { startSprint(); render(); });
      return;
    }
    if (!session.timer) {
      session.timer = setInterval(() => {
        if (!session || session.kind !== "sprint") return;
        session.left--;
        const clock = $("#clock");
        if (clock) clock.textContent = session.left + "s";
        if (session.left <= 0) {
          clearInterval(session.timer);
          session.timer = null;
          session.over = true;
          addXp(session.score * 2);
          render();
        }
      }, 1000);
    }
    $("#opts")?.addEventListener("click", e => {
      const b = e.target.closest(".opt");
      if (!b) return;
      if (b.dataset.right === "true") session.score++;
      session.i++;
      render();
    });
  }

  /* ---------- Profile ---------- */
  function profile() {
    const days = [];
    for (let i = 20; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = d.toISOString().slice(0, 10);
      days.push({ k, on: !!user.days[k], today: k === todayKey() });
    }
    return shell("profile", `
      <p class="kicker">Profil</p>
      <h1 class="serif" style="font-size:2.2rem;margin:4px 0">${esc(user.name || "Du")}</h1>
      <div class="grid-3" style="margin:18px 0">
        <div class="card"><div class="tiny">XP</div><h2 style="margin:6px 0">${user.xp}</h2></div>
        <div class="card"><div class="tiny">Serie</div><h2 style="margin:6px 0">${user.streak}</h2></div>
        <div class="card"><div class="tiny">Lektionen</div><h2 style="margin:6px 0">${user.completed.length}/${DATA.lessons.length}</h2></div>
      </div>
      <div class="grid-3" style="margin:0 0 18px">
        <div class="card"><div class="tiny">Videos</div><h2 style="margin:6px 0">${(user.watched || []).length}/${DATA.videos.length}</h2></div>
        <div class="card"><div class="tiny">Geschichten</div><h2 style="margin:6px 0">${(user.stories || []).length}/${DATA.stories.length}</h2></div>
        <div class="card"><div class="tiny">Dialoge</div><h2 style="margin:6px 0">${(user.talks || []).length}/${DATA.talks.length}</h2></div>
      </div>
      <div class="card">
        <div class="tiny">Die letzten drei Wochen</div>
        <div class="cal">${days.map(d => `<i class="${d.on ? "on" : ""} ${d.today ? "today" : ""}" title="${d.k}"></i>`).join("")}</div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="tiny">Niveau</div>
        <div class="choices" id="lv" style="margin-top:10px">
          ${DATA.levels.map(l => `<button class="choice ${user.level === l.id ? "sel" : ""}" data-id="${l.id}"><b>${l.id}</b> ${l.name}</button>`).join("")}
        </div>
      </div>
      <p style="margin-top:22px"><button class="btn ghost" id="reset">Fortschritt löschen</button></p>
    `);
  }

  function bindProfile() {
    $("#lv")?.addEventListener("click", e => {
      const b = e.target.closest(".choice");
      if (!b) return;
      user.level = b.dataset.id;
      save();
      render();
    });
    $("#reset")?.addEventListener("click", () => {
      if (!confirm("Wirklich alles zurücksetzen?")) return;
      user = defaultUser();
      save();
      location.hash = "#/";
    });
  }

  /* ---------- Studio hub ---------- */
  function studio() {
    return shell("studio", `
      <p class="kicker">Studio</p>
      <h1 class="serif" style="font-size:2.2rem;margin:4px 0 8px">Mehr als Lücken</h1>
      <p class="muted">Videos, Texte, Stimmen, Spiele — alles, was ein Katalog nicht anordnet.</p>
      <div class="hub" style="margin-top:18px">
        <a class="card clickable" href="#/videos"><div class="tiny">YouTube</div><h3>Lernvideos</h3><p class="muted" style="margin:0">${DATA.videos.length} Filme mit Quiz</p></a>
        <a class="card clickable" href="#/lesen"><div class="tiny">Lesen</div><h3>Kurzgeschichten</h3><p class="muted" style="margin:0">${DATA.stories.length} Texte + Verständnis</p></a>
        <a class="card clickable" href="#/sprechen"><div class="tiny">Sprechen</div><h3>Dialoge</h3><p class="muted" style="margin:0">${DATA.talks.length} Szenen zum Nachsprechen</p></a>
        <a class="card clickable" href="#/verben"><div class="tiny">Drill</div><h3>Unregelmäßige Verben</h3><p class="muted" style="margin:0">${DATA.verbs.length} Dreier: go / went / gone</p></a>
        <a class="card clickable" href="#/spiele"><div class="tiny">Pause</div><h3>Spiele</h3><p class="muted" style="margin:0">Galgenraten, Schnellrunde</p></a>
        <a class="card clickable" href="#/grammatik"><div class="tiny">Nachschlagen</div><h3>Grammatik</h3><p class="muted" style="margin:0">${DATA.grammar.length} kurze Karten</p></a>
        <a class="card clickable" href="#/profil"><div class="tiny">Du</div><h3>Profil</h3><p class="muted" style="margin:0">${user.xp} XP · ${user.streak} Tage</p></a>
        <a class="card clickable" href="#/schreiben"><div class="tiny">Schreiben</div><h3>Vier Prompts</h3><p class="muted" style="margin:0">Von der Vorstellung bis zur Mail</p></a>
        <a class="card clickable" href="#/suche"><div class="tiny">Finden</div><h3>Suche</h3><p class="muted" style="margin:0">Lektionen, Videos, Wörter</p></a>
        <a class="card clickable" href="#/einstufung"><div class="tiny">Check</div><h3>Einstufung</h3><p class="muted" style="margin:0">Zehn Sätze, neues Niveau</p></a>
        <a class="card clickable subject-studio-card" href="#/faecher"><div class="tiny">Neu · Fächer</div><h3>Mathe & Deutsch</h3><p class="muted" style="margin:0">Eigene Lernpfade mit Trainer</p></a>
      </div>
    `);
  }

  function games() {
    return shell("studio", `
      <a class="muted" href="#/studio">← Studio</a>
      <h1 class="serif" style="font-size:2.2rem;margin:8px 0">Spiele</h1>
      <div class="hub">
        <a class="card clickable" href="#/schnell"><h3>Schnellrunde</h3><p class="muted">60 Sekunden Vokabeln</p></a>
        <a class="card clickable" href="#/galgen"><h3>Galgenraten</h3><p class="muted">Englische Wörter, sieben Leben</p></a>
        <a class="card clickable" href="#/verben"><h3>Verb-Drill</h3><p class="muted">Past & Participle tippen</p></a>
      </div>
    `);
  }

  /* ---------- Videos ---------- */
  function videos() {
    const topic = params.topic || "alle";
    const q = (params.q || "").toLowerCase();
    const topics = ["alle", ...Array.from(new Set(DATA.videos.map(v => v.topic)))];
    const list = DATA.videos.filter(v =>
      (topic === "alle" || v.topic === topic) &&
      (!q || (v.title + v.ch + v.blurb + v.level).toLowerCase().includes(q))
    );
    return shell("videos", `
      <p class="kicker">YouTube</p>
      <h1 class="serif" style="font-size:2.2rem;margin:4px 0 6px">Lehrer, die du hören kannst</h1>
      <p class="muted">BBC Learning English, mmmEnglish und klare Alltagsgespräche. Danach ein Mini-Quiz — sonst war's nur Netflix.</p>
      <input class="search-box" id="vq" placeholder="Suchen: Present, Accent, Bus…" value="${esc(params.q || "")}" />
      <div class="filter-row">
        ${topics.map(t => `<a class="${topic === t ? "on" : ""}" href="#/videos?topic=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}
      </div>
      <div class="video-grid">
        ${list.map(v => `
          <a class="card clickable v-card" href="#/videos/${v.id}">
            <img src="https://img.youtube.com/vi/${v.yt}/hqdefault.jpg" alt="" />
            <div class="pad">
              <div class="tiny">${v.level} · ${v.mins} Min · ${esc(v.topic)}</div>
              <h3>${esc(v.title)}</h3>
              <p class="muted" style="margin:0">${esc(v.ch)}</p>
            </div>
          </a>`).join("") || "<p class='muted'>Nichts gefunden.</p>"}
      </div>
    `);
  }

  function bindVideos() {
    const box = $("#vq");
    if (!box) return;
    box.addEventListener("keydown", e => {
      if (e.key !== "Enter") return;
      const t = params.topic ? "&topic=" + encodeURIComponent(params.topic) : "";
      location.hash = "#/videos?q=" + encodeURIComponent(box.value) + t;
    });
  }

  function videoView() {
    const v = DATA.videos.find(x => x.id === params.id);
    if (!v) return shell("videos", "<p>Video nicht gefunden.</p>");
    if (!session || session.kind !== "video" || session.id !== v.id) {
      session = { kind: "video", id: v.id, qi: 0, score: 0, judged: false, sel: null, phase: "watch" };
    }
    const related = DATA.videos.filter(x => x.id !== v.id && (x.topic === v.topic || x.level === v.level)).slice(0, 3);
    const quizDone = session.phase === "done";
    const q = v.quiz[session.qi];
    return shell("videos", `
      <a class="muted" href="#/videos">← Videos</a>
      <div class="tiny" style="margin-top:10px">${v.level} · ${esc(v.ch)} · ${v.mins} Min</div>
      <h1 class="serif" style="font-size:1.9rem;margin:4px 0 8px">${esc(v.title)}</h1>
      <p class="muted">${esc(v.blurb)}</p>
      <div class="yt-wrap">
        <iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?rel=0" title="${esc(v.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
      ${v.lesson ? `<p><a class="btn ghost" href="#/lektion/${v.lesson}">Dazu die Lumo-Lektion</a></p>` : ""}
      <div class="card" style="margin-top:8px">
        <div class="tiny">Mini-Quiz</div>
        ${quizDone ? `
          <h3>${session.score}/${v.quiz.length} richtig</h3>
          <p class="muted">Gesehen zählt erst, wenn der Kopf mitarbeitet.</p>
          <button class="btn coral" id="rewatch">Quiz nochmal</button>
        ` : `
          <p class="q-prompt" style="font-size:1.1rem">${esc(q.q)}</p>
          <div class="options" id="vqopts">
            ${q.options.map((o, i) => `<button class="opt ${session.sel === i ? "sel" : ""}" data-i="${i}">${esc(o)}</button>`).join("")}
          </div>
          <div id="vfb"></div>
          <div class="player-actions">
            <button class="btn coral" id="vcheck" ${session.judged ? "hidden" : ""}>Prüfen</button>
            <button class="btn sage" id="vnext" ${session.judged ? "" : "hidden"}>Weiter</button>
          </div>
        `}
      </div>
      ${related.length ? `<h3 style="margin-top:28px">Ähnlich</h3><div class="video-grid">${related.map(r => `
        <a class="card clickable v-card" href="#/videos/${r.id}">
          <img src="https://img.youtube.com/vi/${r.yt}/hqdefault.jpg" alt="" />
          <div class="pad"><h3>${esc(r.title)}</h3><p class="muted" style="margin:0">${r.level}</p></div>
        </a>`).join("")}</div>` : ""}
    `);
  }

  function bindVideo() {
    const v = DATA.videos.find(x => x.id === params.id);
    if (!v || !session || session.kind !== "video") return;
    $("#rewatch")?.addEventListener("click", () => {
      session = { kind: "video", id: v.id, qi: 0, score: 0, judged: false, sel: null, phase: "watch" };
      render();
    });
    $("#vqopts")?.addEventListener("click", e => {
      const b = e.target.closest(".opt");
      if (!b || session.judged) return;
      session.sel = Number(b.dataset.i);
      $("#vqopts").querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === b));
    });
    $("#vcheck")?.addEventListener("click", () => {
      if (session.sel == null || session.judged) return;
      const q = v.quiz[session.qi];
      const good = session.sel === q.a;
      if (good) session.score++;
      session.judged = true;
      document.querySelectorAll("#vqopts .opt").forEach(el => {
        const i = Number(el.dataset.i);
        if (i === q.a) el.classList.add("good");
        if (i === session.sel && !good) el.classList.add("bad");
      });
      $("#vfb").innerHTML = `<div class="feedback ${good ? "good" : "bad"}">${good ? "Stimmt." : "Die andere Option sitzt besser."}</div>`;
      $("#vcheck").hidden = true;
      $("#vnext").hidden = false;
    });
    $("#vnext")?.addEventListener("click", () => {
      session.qi++;
      session.judged = false;
      session.sel = null;
      if (session.qi >= v.quiz.length) {
        session.phase = "done";
        if (!user.watched.includes(v.id)) user.watched.push(v.id);
        addXp(8 + session.score * 3);
      }
      render();
    });
  }

  /* ---------- Stories ---------- */
  function stories() {
    return shell("studio", `
      <a class="muted" href="#/studio">← Studio</a>
      <h1 class="serif" style="font-size:2.2rem;margin:8px 0 8px">Kurzgeschichten</h1>
      <p class="muted">Einmal ohne Wörterbuch. Dann die Wörter. Dann drei Fragen.</p>
      <div class="lesson-list" style="margin-top:16px">
        ${DATA.stories.map(s => `
          <a class="lesson-row" href="#/lesen/${s.id}">
            <div class="badge-emoji">${user.stories.includes(s.id) ? "✓" : "📖"}</div>
            <div><strong>${esc(s.title)}</strong><div class="muted">${s.level} · ${s.mins} Min</div></div>
          </a>`).join("")}
      </div>
    `);
  }

  function storyView() {
    const s = DATA.stories.find(x => x.id === params.id);
    if (!s) return shell("studio", "<p>Nicht gefunden.</p>");
    if (!session || session.kind !== "story" || session.id !== s.id) {
      session = { kind: "story", id: s.id, phase: "read", qi: 0, score: 0, sel: null, judged: false };
    }
    if (session.phase === "done") {
      return shell("studio", `
        <div class="player">
          <article class="play-card result">
            <h2>${esc(s.title)}</h2>
            <p class="muted">${session.score}/${s.quiz.length} Verständnisfragen</p>
            <div class="xp">+${10 + session.score * 4} XP</div>
            <div class="player-actions" style="justify-content:center">
              <a class="btn ghost" href="#/lesen">Texte</a>
              <a class="btn coral" href="#/app">Heute</a>
            </div>
          </article>
        </div>`);
    }
    if (session.phase === "quiz") {
      const q = s.quiz[session.qi];
      return shell("studio", `
        <div class="player">
          <div class="topbar"><a class="icon-btn" href="#/lesen">✕</a>
          <div class="bar"><span style="width:${(session.qi / s.quiz.length) * 100}%"></span></div></div>
          <article class="play-card">
            <div class="tiny">Verstehen</div>
            <div class="q-prompt">${esc(q.q)}</div>
            <div class="options" id="sopts">
              ${q.options.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}
            </div>
          </article>
        </div>`);
    }
    return shell("studio", `
      <a class="muted" href="#/lesen">← Geschichten</a>
      <div class="tiny" style="margin-top:10px">${s.level} · ${s.mins} Min</div>
      <h1 class="serif" style="font-size:2rem;margin:4px 0 14px">${esc(s.title)}</h1>
      <article class="story"><p>${esc(s.text)}</p></article>
      <div class="tiny" style="margin-top:18px">Wörter</div>
      <div class="voc-chips">
        ${s.vocab.map(w => `<button data-speak="${esc(w.en)}"><b>${esc(w.en)}</b> · ${esc(w.de)}</button>`).join("")}
      </div>
      <button class="btn coral" id="squiz" style="margin-top:10px">Drei Fragen</button>
    `);
  }

  function bindStory() {
    const s = DATA.stories.find(x => x.id === params.id);
    if (!s || !session || session.kind !== "story") return;
    document.querySelectorAll("[data-speak]").forEach(b => b.addEventListener("click", () => speak(b.dataset.speak)));
    $("#squiz")?.addEventListener("click", () => { session.phase = "quiz"; render(); });
    $("#sopts")?.addEventListener("click", e => {
      const b = e.target.closest(".opt");
      if (!b) return;
      const q = s.quiz[session.qi];
      if (Number(b.dataset.i) === q.a) session.score++;
      session.qi++;
      if (session.qi >= s.quiz.length) {
        session.phase = "done";
        if (!user.stories.includes(s.id)) user.stories.push(s.id);
        addXp(10 + session.score * 4);
      }
      render();
    });
  }

  /* ---------- Talks ---------- */
  function talks() {
    return shell("studio", `
      <a class="muted" href="#/studio">← Studio</a>
      <h1 class="serif" style="font-size:2.2rem;margin:8px 0">Dialoge</h1>
      <p class="muted">Linie antippen = hören. Dann selbst die Rolle.</p>
      <div class="lesson-list" style="margin-top:16px">
        ${DATA.talks.map(t => `
          <a class="lesson-row" href="#/sprechen/${t.id}">
            <div class="badge-emoji">${user.talks.includes(t.id) ? "✓" : "💬"}</div>
            <div><strong>${esc(t.title)}</strong><div class="muted">${t.level} · ${t.lines.length} Zeilen</div></div>
          </a>`).join("")}
      </div>
    `);
  }

  function talkView() {
    const t = DATA.talks.find(x => x.id === params.id);
    if (!t) return shell("studio", "<p>Nicht gefunden.</p>");
    const hide = (params.hide || "").toUpperCase();
    return shell("studio", `
      <a class="muted" href="#/sprechen">← Dialoge</a>
      <div class="row" style="margin-top:10px">
        <div>
          <div class="tiny">${t.level}</div>
          <h1 class="serif" style="font-size:2rem;margin:4px 0">${esc(t.title)}</h1>
        </div>
      </div>
      <div class="filter-row">
        <a class="${!hide ? "on" : ""}" href="#/sprechen/${t.id}">Beide Rollen</a>
        <a class="${hide === "A" ? "on" : ""}" href="#/sprechen/${t.id}?hide=A">Ich bin A</a>
        <a class="${hide === "B" ? "on" : ""}" href="#/sprechen/${t.id}?hide=B">Ich bin B</a>
      </div>
      <div class="dialogue">
        ${t.lines.map((ln, i) => {
          const mine = hide && ln.who === hide;
          return `<button class="bubble ${ln.who === "B" ? "b" : ""}" data-line="${i}" style="text-align:left">
            <div class="who">${ln.who}</div>
            <div>${mine ? "<em>… deine Zeile. Antippen zum Hören.</em>" : esc(ln.en)}</div>
            ${!mine ? `<div class="de">${esc(ln.de)}</div>` : ""}
          </button>`;
        }).join("")}
      </div>
      <p style="margin-top:16px"><button class="btn coral" id="tall">Ganzen Dialog hören</button>
      <button class="btn ghost" id="tdone">Als geübt markieren</button></p>
    `);
  }

  function bindTalk() {
    const t = DATA.talks.find(x => x.id === params.id);
    if (!t) return;
    document.querySelectorAll("[data-line]").forEach(b => {
      b.addEventListener("click", () => speak(t.lines[Number(b.dataset.line)].en));
    });
    $("#tall")?.addEventListener("click", () => {
      let i = 0;
      const next = () => {
        if (i >= t.lines.length) return;
        speak(t.lines[i].en);
        i++;
        const wait = Math.min(4200, 900 + t.lines[i - 1].en.length * 55);
        setTimeout(next, wait);
      };
      next();
    });
    $("#tdone")?.addEventListener("click", () => {
      if (!user.talks.includes(t.id)) user.talks.push(t.id);
      addXp(10);
      location.hash = "#/sprechen";
    });
  }

  /* ---------- Verbs ---------- */
  function startVerbs() {
    session = { kind: "verbs", queue: shuffle(DATA.verbs.slice()), i: 0, score: 0, judged: false };
  }
  function verbs() {
    if (!session || session.kind !== "verbs") startVerbs();
    if (session.i >= 12) {
      return shell("studio", `
        <div class="player"><article class="play-card result">
          <h2>${session.score}/12</h2>
          <p class="muted">Unregelmäßige sind Muskeln. Nochmal morgen.</p>
          <div class="xp">+${session.score * 2} XP</div>
          <div class="player-actions" style="justify-content:center">
            <button class="btn coral" id="vagain">Noch 12</button>
            <a class="btn ghost" href="#/studio">Studio</a>
          </div>
        </article></div>
        <div class="card" style="margin-top:16px;overflow:auto">
          <table class="verb-table"><tr><th>Infinitiv</th><th>Past</th><th>Participle</th><th></th></tr>
          ${DATA.verbs.slice(0, 16).map(v => `<tr><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td><td class="muted">${v[3]}</td></tr>`).join("")}
          </table>
          <p class="muted">Die ganze Liste: ${DATA.verbs.length} Verben — im Drill rotieren sie.</p>
        </div>`);
    }
    const v = session.queue[session.i];
    return shell("studio", `
      <div class="player">
        <div class="topbar"><a class="icon-btn" href="#/studio">✕</a>
        <div class="bar"><span style="width:${(session.i / 12) * 100}%"></span></div>
        <span class="muted">${session.i + 1}/12</span></div>
        <article class="play-card">
          <div class="tiny">Unregelmäßig</div>
          <h2 style="font-size:2.2rem;margin:8px 0">${esc(v[0])}</h2>
          <p class="muted">${esc(v[3])} · tippe Simple Past und Past Participle</p>
          <input class="answer-input" id="past" placeholder="Simple Past  z. B. went" style="margin:8px 0" />
          <input class="answer-input" id="part" placeholder="Past Participle  z. B. gone" />
          <div id="vfb"></div>
        </article>
        <div class="player-actions"><button class="btn coral" id="vcheck">Prüfen</button></div>
      </div>
    `);
  }

  function bindVerbs() {
    if (!session || session.kind !== "verbs") return;
    $("#vagain")?.addEventListener("click", () => { startVerbs(); render(); });
    if (session.i >= 12) return;
    const v = session.queue[session.i];
    $("#vcheck")?.addEventListener("click", () => {
      const p = norm($("#past").value);
      const r = norm($("#part").value);
      const okP = v[1].split("/").some(x => norm(x) === p);
      const okR = v[2].split("/").some(x => norm(x) === r);
      const good = okP && okR;
      if (good) session.score++;
      $("#vfb").innerHTML = `<div class="feedback ${good ? "good" : "bad"}">${good ? "Sitzt." : `Richtig: <b>${v[1]} / ${v[2]}</b>`}</div>`;
      $("#vcheck").textContent = "Weiter";
      $("#vcheck").id = "vnext";
      $("#vnext").addEventListener("click", () => {
        session.i++;
        if (session.i >= 12) addXp(session.score * 2);
        render();
      }, { once: true });
    });
  }

  /* ---------- Hangman ---------- */
  function startHang() {
    const w = DATA.hangman[Math.floor(Math.random() * DATA.hangman.length)];
    session = { kind: "hang", word: w, got: new Set(), dead: 0, over: false, win: false };
  }
  function hangman() {
    if (!session || session.kind !== "hang") startHang();
    const w = session.word;
    const shown = w.split("").map(ch => session.got.has(ch) ? ch : "_").join(" ");
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    if (session.over) {
      return shell("studio", `
        <div class="player"><article class="play-card result">
          <div class="tiny">${session.win ? "Gerettet" : "Das Wort war"}</div>
          <h2>${w}</h2>
          <p class="muted">${session.win ? "Sieben Leben waren genug." : "Nächste Runde, anderes Wort."}</p>
          ${session.win ? `<div class="xp">+12 XP</div>` : ""}
          <div class="player-actions" style="justify-content:center">
            <button class="btn coral" id="hagain">Neues Wort</button>
            <a class="btn ghost" href="#/spiele">Spiele</a>
          </div>
        </article></div>`);
    }
    return shell("studio", `
      <div class="player hang">
        <div class="row" style="width:100%"><a class="muted" href="#/spiele">← Spiele</a>
        <span class="chip coral">${7 - session.dead} Leben</span></div>
        <div class="hang-word">${shown}</div>
        <div class="alpha">
          ${letters.map(l => {
            const used = session.got.has(l);
            const bad = used && !w.includes(l);
            return `<button data-l="${l}" class="${bad ? "dead" : used ? "on" : ""}" ${used ? "disabled" : ""}>${l}</button>`;
          }).join("")}
        </div>
      </div>
    `);
  }
  function bindHang() {
    if (!session || session.kind !== "hang") return;
    $("#hagain")?.addEventListener("click", () => { startHang(); render(); });
    document.querySelectorAll("[data-l]").forEach(b => {
      b.addEventListener("click", () => {
        const l = b.dataset.l;
        session.got.add(l);
        if (!session.word.includes(l)) session.dead++;
        const done = session.word.split("").every(ch => session.got.has(ch));
        if (done) { session.over = true; session.win = true; addXp(12); }
        if (session.dead >= 7) { session.over = true; session.win = false; }
        render();
      });
    });
  }

  /* ---------- Schreiben & Suche ---------- */
  function writes() {
    return shell("studio", `<a class="muted" href="#/studio">← Studio</a><p class="kicker" style="margin-top:14px">Schreiben</p><h1 class="serif" style="font-size:2.2rem;margin:4px 0 8px">Worte werden besser, wenn sie raus dürfen.</h1><p class="muted">Vier Aufgaben mit Satzstartern, Mustertext und genug Platz für deine Version.</p><div class="writing-grid" style="margin-top:18px">${(DATA.writes || []).map(w => `<a class="card clickable writing-card" href="#/schreiben/${w.id}"><div class="tiny">${esc(w.level)} · ${user.writings[w.id] ? "gespeichert" : "offen"}</div><h3>${esc(w.title)}</h3><p class="muted">${esc(w.prompt)}</p><span>${user.writings[w.id] ? "Weiter bearbeiten →" : "Aufgabe öffnen →"}</span></a>`).join("")}</div>`);
  }

  function writeView() {
    const w = (DATA.writes || []).find(x => x.id === params.id);
    if (!w) return shell("studio", "<p>Schreibaufgabe nicht gefunden.</p>");
    const saved = typeof user.writings[w.id] === "string" ? user.writings[w.id] : (user.writings[w.id]?.text || "");
    return shell("studio", `<a class="muted" href="#/schreiben">← Schreiben</a><div class="tiny" style="margin-top:14px">${esc(w.level)} · Schreibaufgabe</div><h1 class="serif" style="font-size:2.15rem;margin:4px 0 8px">${esc(w.title)}</h1><div class="card writing-prompt"><strong>Deine Aufgabe</strong><p style="margin:6px 0 0">${esc(w.prompt)}</p></div><div class="tiny" style="margin-top:18px">Hilfen</div><div class="writing-hints">${w.hints.map(h => `<button class="hint-chip" data-hint="${esc(h)}">${esc(h)}</button>`).join("")}</div><textarea class="writing-area" id="writing-area" placeholder="Schreib hier deine Version …">${esc(saved)}</textarea><div class="row"><span class="muted" id="word-count">0 Wörter</span><button class="btn coral" id="save-writing">Speichern & abschließen</button></div><details class="sample-box"><summary>Mustertext erst danach ansehen</summary><p>${esc(w.sample)}</p></details>`);
  }

  function bindWrite() {
    const w = (DATA.writes || []).find(x => x.id === params.id);
    const area = $("#writing-area");
    if (!w || !area) return;
    const count = () => { const n = norm(area.value).split(" ").filter(Boolean).length; const box = $("#word-count"); if (box) box.textContent = n + (n === 1 ? " Wort" : " Wörter"); };
    count();
    area.addEventListener("input", count);
    document.querySelectorAll("[data-hint]").forEach(b => b.addEventListener("click", () => { area.value += (area.value ? " " : "") + b.dataset.hint; area.focus(); count(); }));
    $("#save-writing")?.addEventListener("click", () => { const text = area.value.trim(); if (!text) { area.focus(); return; } const first = !user.writings[w.id]; user.writings[w.id] = text; if (first) addXp(12); else save(); location.hash = "#/schreiben"; });
  }

  function search() {
    const q = (params.q || "").trim().toLowerCase();
    const hit = (text) => !q || String(text || "").toLowerCase().includes(q);
    const lessons = DATA.lessons.filter(l => hit([l.title, l.kicker, l.level, l.theory?.lead].join(" "))).slice(0, 8);
    const videos = (DATA.videos || []).filter(v => hit([v.title, v.ch, v.topic, v.blurb].join(" "))).slice(0, 8);
    const decks = (DATA.decks || []).filter(d => hit([d.title, d.blurb, ...(d.cards || []).map(c => c.en + " " + c.de)].join(" "))).slice(0, 8);
    const grammarHits = (DATA.grammar || []).filter(g => hit([g.title, g.teaser, ...(g.body || []).map(x => x.p)].join(" "))).slice(0, 8);
    const subjectHits = Object.values(SUBJECTS).filter(s => hit([s.name, s.description, ...s.lessons.map(l => l.title)].join(" ")));
    const total = lessons.length + videos.length + decks.length + grammarHits.length + subjectHits.length;
    const empty = q && !total ? `<div class="card"><h3>Nichts gefunden</h3><p class="muted">Versuch es mit „Past“, „Prozent“ oder „Komma“.</p></div>` : "";
    const resultBlock = (title, items) => !items.length ? "" : `<section class="search-group"><div class="row"><h2 class="serif">${title}</h2><span class="chip">${items.length}</span></div><div class="lesson-list">${items.map(x => x.html).join("")}</div></section>`;
    return shell("search", `<a class="muted" href="#/studio">← Studio</a><p class="kicker" style="margin-top:14px">Finden</p><h1 class="serif" style="font-size:2.2rem;margin:4px 0 8px">Alles an einem Ort.</h1><input class="search-box" id="global-search" autofocus placeholder="Suche: Prozent, Present, Komma …" value="${esc(params.q || "")}" /><p class="muted">${q ? total + " Treffer für „" + esc(params.q) + "“" : "Durchsuche Lektionen, Videos, Wörter, Grammatik und Fächer."}</p>${empty}${resultBlock("Lektionen", lessons.map(l => ({ html: `<a class="lesson-row" href="#/lektion/${l.id}"><div class="badge-emoji">${l.emoji}</div><div><strong>${esc(l.title)}</strong><div class="muted">${esc(l.level)} · ${esc(l.kicker)}</div></div><span class="muted">→</span></a>` }))) || ""}${resultBlock("Videos", videos.map(v => ({ html: `<a class="lesson-row" href="#/videos/${v.id}"><div class="badge-emoji">▶</div><div><strong>${esc(v.title)}</strong><div class="muted">${esc(v.level)} · ${esc(v.ch)}</div></div><span class="muted">→</span></a>` }))) || ""}${resultBlock("Vokabeldecks", decks.map(d => ({ html: `<a class="lesson-row" href="#/vokabeln/${d.id}"><div class="badge-emoji">◈</div><div><strong>${esc(d.title)}</strong><div class="muted">${d.cards.length} Wörter</div></div><span class="muted">→</span></a>` }))) || ""}${resultBlock("Grammatik", grammarHits.map(g => ({ html: `<a class="lesson-row" href="#/grammatik/${g.id}"><div class="badge-emoji">Aa</div><div><strong>${esc(g.title)}</strong><div class="muted">${esc(g.teaser)}</div></div><span class="muted">→</span></a>` }))) || ""}${resultBlock("Fächer", subjectHits.map(s => ({ html: `<a class="lesson-row" href="#/${s.id}"><div class="badge-emoji">${s.icon}</div><div><strong>${esc(s.name)}</strong><div class="muted">${s.lessons.length} eigene Lektionen</div></div><span class="muted">→</span></a>` }))) || ""}`);
  }

  function bindSearch() {
    const box = $("#global-search");
    if (!box) return;
    box.addEventListener("keydown", e => { if (e.key === "Enter") location.hash = "#/suche?q=" + encodeURIComponent(box.value); });
  }

  /* ---------- Render ---------- */
  function render() {
    const map = {
      landing, onboard, placement, home, learn,
      lesson: lessonView, vocab, deck: deckView,
      grammar, "grammar-item": grammarItem,
      profile, sprint, studio, games,
      videos, video: videoView,
      stories, story: storyView,
      talks, talk: talkView,
      verbs, hangman, writes, write: writeView, search,
      subjects, "subject-home": subjectHome, "subject-lesson": subjectLessonView, "subject-trainer": subjectTrainer, "subject-curriculum": subjectCurriculum
    };
    const fn = map[view] || landing;
    if (view === "landing" || view === "onboard" || view === "placement") mobileNav.hidden = true;
    app.innerHTML = fn();
    const binders = {
      onboard: bindOnboard,
      placement: bindPlacement,
      lesson: bindLesson,
      deck: bindDeck,
      profile: bindProfile,
      sprint: bindSprint,
      videos: bindVideos,
      video: bindVideo,
      story: bindStory,
      talk: bindTalk,
      verbs: bindVerbs,
      hangman: bindHang,
      write: bindWrite,
      search: bindSearch,
      "subject-lesson": bindSubjectLesson,
      "subject-trainer": bindSubjectTrainer
    };
    binders[view]?.();
  }

  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};
  route();
})();
