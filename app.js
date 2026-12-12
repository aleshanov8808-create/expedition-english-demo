/* Экспедиция: английские слова — демо Dragon Dev. Без сборки и без внешних зависимостей. */
(function () {
  'use strict';

  /* ---------- Данные: темы и слова ---------- */
  const BLOBS = [
    'M50 6C70 4 94 20 94 48c0 26-20 46-46 46C24 94 6 74 6 50 6 26 28 8 50 6z',
    'M52 5c24 2 43 18 41 44-2 27-22 46-47 45C21 93 5 72 7 47 9 24 28 3 52 5z',
    'M46 7c22-6 46 8 48 32 3 24-8 50-33 54C36 97 8 80 6 54 4 33 24 14 46 7z',
    'M55 6c20 4 38 22 38 44 0 25-22 45-46 44C22 93 6 70 8 46 10 24 34 2 55 6z'
  ];
  const THEMES = [
    { id: 'animals', title: 'Животные', icon: '🐶', words: [
      ['cat', 'кошка', '🐱'], ['dog', 'собака', '🐶'], ['rabbit', 'кролик', '🐰'], ['fish', 'рыба', '🐟'],
      ['bird', 'птица', '🐦'], ['cow', 'корова', '🐮'], ['horse', 'лошадь', '🐴'], ['pig', 'свинья', '🐷'],
      ['frog', 'лягушка', '🐸'], ['lion', 'лев', '🦁'], ['elephant', 'слон', '🐘'], ['monkey', 'обезьяна', '🐵']
    ] },
    { id: 'colors', title: 'Цвета', icon: '🎨', locked: true, words: [] },
    { id: 'food', title: 'Еда', icon: '🍎', locked: true, words: [] }
  ].map(function (t) {
    t.words = t.words.map(function (w) { return { en: w[0], ru: w[1], pic: w[2], isColor: t.id === 'colors' }; });
    return t;
  });
  const DEMO_LOCKS = THEMES.filter(function (t) { return t.locked; });
  const isLocked = function (t) { return !t || !!t.locked; };
  const LEVELS = [
    { n: 1, title: 'Разминка',   xt: 'Базовый лагерь', mode: 'read',   opts: 3, q: 6 },
    { n: 2, title: 'Больше выбора', xt: 'Горная тропа', mode: 'read', opts: 4, q: 7 },
    { n: 3, title: 'Слушаем!',   xt: 'Радиосигнал', mode: 'listen', opts: 3, q: 7 },
    { n: 4, title: 'Супер-уши',  xt: 'Вершина', mode: 'listen', opts: 4, q: 8 }
  ];
  const STORE_KEY = 'dragondev-kids-english-v1';
  const REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Хранилище (с запасным вариантом, если localStorage закрыт) ---------- */
  let memStore = null;
  function normSave(s) {
    s = Object.assign({ name: '', sound: true, world: 'expedition', progress: {} }, s || {});
    if (!s.ver) { s.ver = 3; s.world = 'expedition'; }
    s.xp = +s.xp || 0;
    s.badges = (s.badges && typeof s.badges === 'object') ? s.badges : {};
    s.stats = Object.assign({ bestStreak: 0, correct: 0, played: 0 }, s.stats || {});
    s.progress = s.progress || {};
    return s;
  }
  function loadSave() {
    let raw = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { raw = memStore; }
    try { const s = JSON.parse(raw); if (s && typeof s === 'object') return normSave(s); } catch (e) {}
    return normSave({});
  }
  function persist() {
    const raw = JSON.stringify(save);
    try { localStorage.setItem(STORE_KEY, raw); } catch (e) { memStore = raw; }
  }
  let save = loadSave();
  const S = {            // состояние на время сессии
    voiceOk: false, voiceReady: null, voice: null, back: 'themes',
    theme: null, level: null, qs: [], qi: 0, errors: 0, score: 0, streak: 0, bestRun: 0, runBadges: [], answered: false, results: [], shownHint: false
  };

  /* ---------- Мелочи ---------- */
  const $app = document.getElementById('app');
  const esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const rnd = function (n) { return Math.floor(Math.random() * n); };
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  const nameOr = function () { return save.name || 'друг'; };
  function toast(msg, cls) {
    const t = document.getElementById('toast'); t.textContent = msg; t.className = 'toast' + (cls ? ' ' + cls : ''); t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 3200);
  }
  function getP(themeId, n) { return ((save.progress[themeId] || {})[n]) || { stars: 0, best: 0 }; }
  function setP(themeId, n, v) { (save.progress[themeId] = save.progress[themeId] || {})[n] = v; persist(); }
  function themeStars(t) { return LEVELS.reduce(function (s, l) { return s + getP(t.id, l.n).stars; }, 0); }
  function totalStars() { return THEMES.reduce(function (s, t) { return s + themeStars(t); }, 0); }
  function unlocked(t, n) { return n === 1 || getP(t.id, n - 1).stars >= 1; }
  function starsHTML(n, max) {
    let h = '';
    for (let i = 1; i <= (max || 3); i++) h += '<svg class="star' + (i <= n ? ' on' : '') + '" aria-hidden="true"><use href="#i-star"/></svg>';
    return '<span class="stars-row" role="img" aria-label="' + n + ' из ' + (max || 3) + ' звёзд">' + h + '</span>';
  }
  function effMode(level) { return level.mode === 'listen' && !S.voiceOk ? 'read' : level.mode; }

  /* ---------- Игрок: XP, уровень, серия ---------- */
  function plr(xp) {
    let L = 1; while (xp >= 25 * L * (L + 1)) L++;
    const lo = 25 * (L - 1) * L, hi = 25 * L * (L + 1);
    return { L: L, lo: lo, hi: hi, pct: Math.max(0, Math.min(1, (xp - lo) / (hi - lo))), left: hi - xp };
  }
  function multOf(streak) { return streak >= 9 ? 2.5 : streak >= 6 ? 2 : streak >= 3 ? 1.5 : 1; }
  const fmtMult = function (m) { return '×' + String(m).replace('.', ','); };
  function themeDone(t) { return LEVELS.every(function (l) { return getP(t.id, l.n).stars >= 1; }); }
  const BADGE_RULES = {
    first: function () { return totalStars() > 0; },
    theme: function () { return THEMES.some(themeDone); },
    streak5: function () { return save.stats.bestStreak >= 5; },
    flawless: function () { return THEMES.some(function (t) { return LEVELS.some(function (l) { return getP(t.id, l.n).stars === 3; }); }); },
    listener: function () { return THEMES.some(function (t) { return LEVELS.some(function (l) { const p = getP(t.id, l.n); return l.mode === 'listen' && p.heard && p.stars >= 2; }); }); },
    stars12: function () { return totalStars() >= 12; },
    all: function () { return DEMO_LOCKS.length === 0 && THEMES.every(themeDone); },
    lvl5: function () { return plr(save.xp).L >= 5; }
  };
  function evalBadges() {
    const fresh = [];
    EX.badges.forEach(function (b) { if (!save.badges[b.id] && BADGE_RULES[b.id]()) { save.badges[b.id] = Date.now(); fresh.push(b.id); } });
    if (fresh.length) persist();
    return fresh;
  }
  const badgeById = function (id) { return EX.badges.filter(function (b) { return b.id === id; })[0]; };


  /* ---------- Дракончик (встроенный SVG) ---------- */
  function dragon(mood) {
    return '<div class="dragon" data-mood="' + (mood || 'idle') + '"><svg class="dragon-svg" viewBox="0 0 200 200" aria-hidden="true"><g class="d-all">' +
      '<g class="d-tail"><path d="M138 160c38 6 54-22 42-48-4 20-20 30-46 28z" fill="#22b062"/><path d="M178 106l15 3-9 13z" fill="#ff9f43"/></g>' +
      '<g class="d-wing wl"><path d="M64 118C28 108 12 78 20 54c20 8 34 20 48 40z" fill="#8f6bff"/><path d="M58 108C40 100 30 86 28 72c14 6 24 14 34 28z" fill="#b8a2ff"/></g>' +
      '<g class="d-wing wr"><path d="M136 118c36-10 52-40 44-64-20 8-34 20-48 40z" fill="#8f6bff"/><path d="M142 108c18-8 28-22 30-36-14 6-24 14-34 28z" fill="#b8a2ff"/></g>' +
      '<ellipse cx="100" cy="144" rx="50" ry="44" fill="#35d07f"/>' +
      '<ellipse cx="100" cy="154" rx="31" ry="31" fill="#fff0b8"/>' +
      '<path d="M82 146q18 6 36 0M80 160q20 7 40 0" stroke="#f3d57a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="74" cy="187" rx="19" ry="10" fill="#22b062"/><ellipse cx="126" cy="187" rx="19" ry="10" fill="#22b062"/>' +
      '<ellipse class="al" cx="55" cy="142" rx="10" ry="15" transform="rotate(24 55 142)" fill="#2bc774"/>' +
      '<ellipse class="ar" cx="145" cy="142" rx="10" ry="15" transform="rotate(-24 145 142)" fill="#2bc774"/>' +
      '<g class="d-head"><path d="M68 52L58 22l26 18z" fill="#ffc933"/><path d="M132 52l10-30-26 18z" fill="#ffc933"/>' +
      '<path d="M88 38l12-22 12 22z" fill="#ff9f43"/>' +
      '<ellipse cx="100" cy="84" rx="58" ry="50" fill="#35d07f"/>' +
      '<ellipse cx="100" cy="106" rx="33" ry="22" fill="#9bf2c1"/>' +
      '<circle cx="91" cy="101" r="2.8" fill="#1d8f52"/><circle cx="109" cy="101" r="2.8" fill="#1d8f52"/>' +
      '<circle cx="57" cy="98" r="9" fill="#ff8fb1" opacity=".75"/><circle cx="143" cy="98" r="9" fill="#ff8fb1" opacity=".75"/>' +
      '<g class="eyes-open"><circle cx="76" cy="78" r="15" fill="#fff"/><circle cx="124" cy="78" r="15" fill="#fff"/>' +
      '<g class="d-pupils"><circle cx="78" cy="80" r="8.5" fill="#2b2160"/><circle cx="122" cy="80" r="8.5" fill="#2b2160"/>' +
      '<circle cx="81" cy="76" r="3" fill="#fff"/><circle cx="125" cy="76" r="3" fill="#fff"/></g></g>' +
      '<g class="eyes-happy" fill="none" stroke="#2b2160" stroke-width="5.5" stroke-linecap="round"><path d="M62 82q14-20 28 0"/><path d="M110 82q14-20 28 0"/></g>' +
      '<g class="brows" fill="none" stroke="#2b2160" stroke-width="4" stroke-linecap="round"><path d="M63 58q12-5 24 2"/><path d="M137 58q-12-5-24 2"/></g>' +
      '<path class="m-smile" d="M85 116q15 12 30 0" fill="none" stroke="#2b2160" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="m-open"><path d="M82 113q18 32 36 0z" fill="#7a1f3d" stroke="#2b2160" stroke-width="4" stroke-linejoin="round"/><ellipse cx="100" cy="125" rx="9" ry="5" fill="#ff7aa2"/></g>' +
      '<path class="m-soft" d="M88 118q12 7 24 0" fill="none" stroke="#2b2160" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
      '<path class="sparkle" d="M30 30l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>' +
      '<path class="sparkle s2" d="M170 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>' +
      '<path class="sparkle s3" d="M184 150l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>' +
      '</g></svg></div>';
  }


  /* ---------- Миры ---------- */
  const WORLD_IDS = ['expedition', 'forest', 'cats', 'classic'];
  const isExp = function () { return save.world === 'expedition'; };
  const isToon = function () { return save.world === 'forest' || save.world === 'cats'; };
  const uiI = function (n) { return isExp() ? EX.ui[n] : ({ back: '←', sound: '🔊', mute: '🔇', gear: '⚙️', award: '🏆' })[n] || ''; };
  const soundIcon = function () { return isExp() ? (save.sound ? EX.ui.sound : EX.ui.mute) : (save.sound ? '🔊' : '🔇'); };
  function applyWorld() {
    if (WORLD_IDS.indexOf(save.world) < 0) save.world = 'expedition';
    const w = save.world, b = document.body;
    b.dataset.world = w; b.classList.toggle('cartoon', isToon()); b.classList.toggle('exp', w === 'expedition');
    const bgEl = document.querySelector('.bg');
    bgEl.className = 'bg' + (w === 'forest' || w === 'cats' ? ' bg-' + w : w === 'expedition' ? ' bg-exp' : '');
    bgEl.innerHTML = w === 'expedition' ? EX.bg() : w === 'classic' ? '<i></i><i></i><i></i><i></i>' : KE.bg(w);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', w === 'expedition' ? '#0b1138' : w === 'forest' ? '#7fd3ff' : w === 'cats' ? '#ffe5c8' : '#7a5cff');
  }
  // герой экрана
  function heroHTML(act, big) {
    if (isExp()) return EX.bot(act === 'party' ? 'happy' : 'idle', big === false ? '' : 'big');
    return isToon() ? KE.stage(save.world, { big: big !== false, act: act || 'idle' }) : dragon(act === 'party' ? 'happy' : 'idle');
  }
  function hostHTML(mood) {
    if (isExp()) return EX.bot(mood === 'cheer' ? 'oops' : mood === 'happy' ? 'happy' : 'idle', 'sm');
    return isToon() ? KE.host(save.world, mood || 'idle') : dragon(mood || 'idle');
  }
  function setMood(mood, ms) {
    if (isExp()) {
      const b = document.querySelector('.x-coach .bot'); if (!b) return;
      b.dataset.mood = mood === 'happy' ? 'happy' : mood === 'cheer' ? 'oops' : mood === 'wow' ? 'wow' : 'idle';
      b.classList.remove('nod', 'shake'); void b.offsetWidth;
      if (mood === 'happy' || mood === 'wow') b.classList.add('nod'); else if (mood === 'cheer') b.classList.add('shake');
      if (ms) { clearTimeout(setMood.t); setMood.t = setTimeout(function () { b.dataset.mood = 'idle'; b.classList.remove('nod', 'shake'); }, ms); }
      return;
    }
    if (isToon()) {
      const st = document.querySelector('.stage.game'); if (!st) return;
      KE.setAct(st, mood === 'happy' ? 'correct' : mood === 'cheer' ? 'wrong' : 'idle');
      if (ms) { clearTimeout(setMood.t); setMood.t = setTimeout(function () { if (document.body.contains(st)) KE.setAct(st, 'idle'); }, mood === 'cheer' && save.world === 'cats' ? 2800 : ms + (save.world === 'cats' ? 900 : 0)); }
      return;
    }
    const d = document.querySelector('.coach .dragon'); if (!d) return;
    d.dataset.mood = mood;
    if (ms) { clearTimeout(setMood.t); setMood.t = setTimeout(function () { d.dataset.mood = 'idle'; }, ms); }
  }
  function say(text) {
    const b = document.getElementById('bubble'); if (!b) return;
    b.textContent = text; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  }

  /* ---------- Картинки вариантов ---------- */
  function pictureHTML(w, idx) {
    if (isExp()) return '<span class="xpic" aria-hidden="true">' + EX.icon(w) + '</span>';
    if (w.isColor) {
      const white = w.pic.toLowerCase() === '#ffffff';
      return '<svg class="blob" viewBox="0 0 100 100" aria-hidden="true"><path d="' + BLOBS[idx % BLOBS.length] + '" fill="' + w.pic + '"' +
        (white ? ' stroke="#c9cfe0" stroke-width="3"' : '') + '/><ellipse cx="34" cy="30" rx="13" ry="7" transform="rotate(-30 34 30)" fill="#fff" opacity="' + (white ? '.0' : '.45') + '"/></svg>';
    }
    return '<span class="emo" aria-hidden="true">' + w.pic + '</span>';
  }

  /* ---------- Звуки (WebAudio, без файлов) ---------- */
  let actx = null;
  function audio() {
    if (!save.sound) return null;
    try {
      if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
      if (actx.state === 'suspended') actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function tone(freq, start, dur, type, vol, slideTo) {
    const c = audio(); if (!c) return;
    try {
      const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + start;
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  const sfxC = {
    tap: function () { tone(520, 0, 0.07, 'triangle', 0.08); },
    good: function () { tone(523, 0, 0.14, 'triangle'); tone(659, 0.09, 0.14, 'triangle'); tone(784, 0.18, 0.26, 'triangle'); },
    oops: function () { tone(392, 0, 0.18, 'sine', 0.12); tone(330, 0.15, 0.28, 'sine', 0.1); },
    star: function (i) { tone(660 + i * 150, 0, 0.3, 'sine', 0.14); tone(1320 + i * 300, 0.04, 0.2, 'triangle', 0.05); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.3, 'triangle', 0.15); }); tone(1047, 0.5, 0.5, 'sine', 0.12); },
    streak: function () { tone(784, 0, 0.1, 'triangle', 0.1); tone(1047, 0.07, 0.2, 'triangle', 0.1); },
    badge: function () { sfxC.win(); }, tick: function () {}
  };
  // современные «пинги»: чистые синусы, короткие, с лёгким блеском
  const sfxE = {
    tap: function () { tone(1240, 0, 0.045, 'sine', 0.05); },
    good: function () { tone(988, 0, 0.11, 'sine', 0.1); tone(1480, 0.065, 0.2, 'sine', 0.09); tone(2960, 0.065, 0.12, 'sine', 0.025); },
    streak: function () { tone(1175, 0, 0.09, 'sine', 0.09); tone(1568, 0.06, 0.09, 'sine', 0.09); tone(2093, 0.12, 0.22, 'sine', 0.09); },
    oops: function () { tone(311, 0, 0.16, 'triangle', 0.07, 233); tone(247, 0.1, 0.22, 'triangle', 0.06, 196); },
    star: function (i) { const f = [880, 1175, 1568][i % 3]; tone(f, 0, 0.28, 'sine', 0.11); tone(f * 2, 0.02, 0.18, 'sine', 0.03); },
    win: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, i * 0.085, 0.22, 'sine', 0.09); tone(f / 2, i * 0.085, 0.3, 'triangle', 0.03); }); },
    badge: function () { [1175, 1480, 1760, 2349].forEach(function (f, i) { tone(f, i * 0.07, 0.2, 'sine', 0.07); }); },
    tick: function () { tone(1900, 0, 0.018, 'sine', 0.025); }
  };
  const sfx = {};
  ['tap', 'good', 'oops', 'star', 'win', 'streak', 'badge', 'tick'].forEach(function (k) {
    sfx[k] = function (a) { return (isExp() ? sfxE : sfxC)[k](a); };
  });


  /* ---------- Озвучка слов: вшитые записи (audio-data.js / папка audio), запасной вариант — голос браузера ---------- */
  const BUNDLED = (window.WORD_AUDIO && typeof window.WORD_AUDIO === 'object') ? window.WORD_AUDIO : {};
  const canAudio = typeof window.Audio === 'function' && Object.keys(BUNDLED).length > 0;
  const synth = ('speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined') ? window.speechSynthesis : null;
  function pickVoice() {
    let vs = [];
    try { vs = synth.getVoices() || []; } catch (e) {}
    const en = vs.filter(function (v) { return /^en([-_]|$)/i.test(v.lang || ''); });
    const best = en.filter(function (v) { return /^en[-_](US|GB)$/i.test(v.lang); });
    const pool = best.length ? best : en;
    pool.sort(function (a, b) { return (b.localService ? 1 : 0) - (a.localService ? 1 : 0) || (/US/i.test(b.lang) ? 1 : 0) - (/US/i.test(a.lang) ? 1 : 0); });
    return pool[0] || null;
  }
  function initVoice() {
    // вшитые записи есть — озвучка доступна сразу, без ожидания системных голосов
    if (canAudio) { S.voiceOk = true; S.voiceReady = Promise.resolve(true); return; }
    S.voiceReady = new Promise(function (resolve) {
      if (!synth) { S.voiceOk = false; return resolve(false); }
      let done = false;
      const finish = function () {
        if (done) return; done = true;
        S.voice = pickVoice(); S.voiceOk = !!S.voice; resolve(S.voiceOk);
      };
      const check = function () { if (pickVoice()) finish(); };
      try { synth.addEventListener('voiceschanged', check); } catch (e) { synth.onvoiceschanged = check; }
      check();
      setTimeout(finish, 1800);     // голосов нет — тихо уходим в «Читай»
    });
  }
  const audioCache = {};
  let curAudio = null, speakToken = 0;
  function audioFor(text) {
    const key = String(text).toLowerCase();
    if (audioCache[key]) return audioCache[key];
    if (!BUNDLED[key] || !canAudio) return null;
    const a = new Audio(); a.preload = 'auto'; a.src = BUNDLED[key];
    audioCache[key] = a; return a;
  }
  function stopSpeech() {
    speakToken++;
    if (curAudio) { try { curAudio.pause(); curAudio.currentTime = 0; } catch (e) {} curAudio = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
    setSpeaking(false);
  }
  let utterRef = null;
  function speakSynth(text, cb, token) {
    if (!synth) return false;
    if (!S.voice) S.voice = pickVoice();
    if (!S.voice) return false;
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = S.voice.lang || 'en-US'; u.voice = S.voice;
      u.rate = 0.8; u.pitch = 1.1; u.volume = 1;
      u.onend = function () { if (token !== speakToken) return; setSpeaking(false); cb && cb(true); };
      u.onerror = function (e) {
        if (token !== speakToken) return;
        setSpeaking(false);
        if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
        voiceFailed();
      };
      utterRef = u; setSpeaking(true);
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function speak(text, cb) {
    if (!S.voiceOk) { cb && cb(false); return false; }
    stopSpeech();
    const token = speakToken;
    const a = audioFor(text);
    if (a) {
      const fallback = function () {
        if (token !== speakToken) return;
        setSpeaking(false);
        if (curAudio === a) curAudio = null;
        // запись не воспроизвелась — пробуем голос браузера, иначе «Читай»
        if (!speakSynth(text, cb, token)) voiceFailed();
      };
      try {
        a.onended = function () { if (token !== speakToken) return; setSpeaking(false); if (curAudio === a) curAudio = null; cb && cb(true); };
        a.onerror = fallback;
        try { a.currentTime = 0; } catch (e) {}
        curAudio = a; setSpeaking(true);
        const p = a.play();
        if (p && typeof p.catch === 'function') p.catch(function (err) {
          if (token !== speakToken) return;
          // браузер не разрешил автозапуск до первого касания — не ломаем игру, кнопка «Послушать» сработает
          if (err && err.name === 'NotAllowedError') { setSpeaking(false); if (curAudio === a) curAudio = null; return; }
          if (err && err.name === 'AbortError') return;
          fallback();
        });
        return true;
      } catch (e) { fallback(); return false; }
    }
    // для слова нет записи — голос браузера, если он есть
    if (speakSynth(text, cb, token)) return true;
    if (canAudio) { cb && cb(false); return false; }
    voiceFailed(); return false;
  }
  function setSpeaking(on) { document.querySelectorAll('.say').forEach(function (b) { b.classList.toggle('speaking', on); }); }
  function voiceFailed() {
    S.voiceOk = false;
    // если сейчас вопрос «Слушай» — мягко показываем слово, игра не ломается
    if (S.qs.length && !S.answered) {
      toast('Звук не включился — показываю слово. Играем в «Читай»!');
      S.qs.forEach(function (q) { q.mode = 'read'; });
      renderQuestion(true);
    }
  }


  /* ---------- Конфетти ---------- */
  const cv = document.getElementById('confetti'), cx = cv.getContext ? cv.getContext('2d') : null;
  let parts = [], raf = 0;
  function sizeCanvas() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; }
  addEventListener('resize', sizeCanvas); sizeCanvas();
  function confetti(count, originY) {
    if (REDUCED || !cx) return;
    const cols = ['#ffc933', '#ff7a9c', '#2fd180', '#6fd3ff', '#7a5cff', '#ff9f43'], W = cv.width, dpr = devicePixelRatio;
    for (let i = 0; i < count; i++) parts.push({
      x: W / 2 + (Math.random() - .5) * W * .3, y: (originY || .35) * cv.height, vx: (Math.random() - .5) * 14 * dpr, vy: (-Math.random() * 14 - 4) * dpr,
      s: (6 + Math.random() * 8) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[rnd(cols.length)], life: 110 + rnd(50), round: Math.random() < .35
    });
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(function (p) { return p.life > 0 && p.y < cv.height + 40; });
    parts.forEach(function (p) {
      p.vy += .5 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; p.life--;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.min(1, p.life / 30);
      if (p.round) { cx.beginPath(); cx.arc(0, 0, p.s / 2, 0, 7); cx.fill(); } else cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66);
      cx.restore();
    });
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
  }


  /* ---------- Эффекты «Экспедиции»: световой импульс, искры, всплывающий XP ---------- */
  function fx(el, kind, text, strong) {
    if (REDUCED || !el || !el.animate) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const col = kind === 'good' ? '#a3ff4f' : '#ff9f1c';
    function mk(css) { const d = document.createElement('div'); d.className = 'fx'; d.style.cssText = css; document.body.appendChild(d); return d; }
    function done(d, a) { a.onfinish = function () { d.remove(); }; }
    const ring = mk('left:' + x + 'px;top:' + y + 'px;width:' + r.width * .9 + 'px;height:' + r.width * .9 + 'px;margin:' + (-r.width * .45) + 'px 0 0 ' + (-r.width * .45) + 'px;border:2px solid ' + col + ';border-radius:28%;box-shadow:0 0 22px ' + col);
    done(ring, ring.animate([{ transform: 'scale(.7)', opacity: .9 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' }));
    if (kind === 'good') {
      const n = strong ? 16 : 9, cols = ['#a3ff4f', '#22e5ff', '#ffffff', '#ffd23f'];
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, dist = 40 + Math.random() * (strong ? 90 : 60), s = 3 + Math.random() * 3;
        const p = mk('left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;margin:-' + s / 2 + 'px;border-radius:50%;background:' + cols[i % 4] + ';box-shadow:0 0 8px ' + cols[i % 4]);
        done(p, p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * dist + 'px,' + (Math.sin(a) * dist - 12) + 'px) scale(.2)', opacity: 0 }], { duration: 520 + Math.random() * 300, easing: 'cubic-bezier(.1,.7,.3,1)' }));
      }
    }
    if (text) {
      const t = mk('left:' + x + 'px;top:' + (r.top + 6) + 'px;transform:translateX(-50%)'); t.className = 'fx fx-text' + (kind === 'good' ? '' : ' bad'); t.textContent = text;
      done(t, t.animate([{ transform: 'translate(-50%,6px) scale(.8)', opacity: 0 }, { transform: 'translate(-50%,-14px) scale(1)', opacity: 1, offset: .25 }, { transform: 'translate(-50%,-44px) scale(1)', opacity: 0 }], { duration: 1000, easing: 'ease-out' }));
    }
  }
  function countUp(el, to, ms, onTick) {
    if (REDUCED || !to) { el.textContent = to; return; }
    const t0 = performance.now(); let last = 0;
    (function step(t) {
      const k = Math.min(1, (t - t0) / ms), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      el.textContent = v; if (onTick && v !== last && v % 5 === 0) onTick(); last = v;
      if (k < 1 && document.body.contains(el)) requestAnimationFrame(step); else el.textContent = to;
    })(t0);
  }


  /* ---------- Экраны ---------- */
  let screen = 'start';
  function go(s) { clearTimeout(S.nextT); stopSpeech(); screen = s; render(); window.scrollTo(0, 0); }
  function render() {
    if (screen === 'start') renderStart();
    else if (screen === 'themes') renderThemes();
    else if (screen === 'levels') renderLevels();
    else if (screen === 'game') renderQuestion(true);
    else if (screen === 'result') { if (isLocked(S.theme) || !S.last) renderThemes(); else renderResult(); }
    else if (screen === 'settings') renderSettings();
    else if (screen === 'awards') renderAwards();
  }
  function mount(html, cls) { $app.innerHTML = '<section class="screen ' + (cls || '') + '">' + html + '</section>'; }
  // кнопка-иконка: в «Экспедиции» — стеклянная, в мультяшных мирах — прежняя
  function ibtn(id, key, label, pressed) {
    return '<button class="' + (isExp() ? 'x-ib' : 'icon-btn') + '" id="' + id + '" aria-label="' + label + '"' + (pressed != null ? ' aria-pressed="' + pressed + '"' : '') + '>' +
      (key === 'sound' ? soundIcon() : uiI(key)) + '</button>';
  }

  const INTRO = {
    expedition: 'Я Нова, твой напарник по экспедиции. Исследуем английские слова вместе?',
    forest: 'Привет! Я медведь Бруно, а это енотик Шнырик. Давай учить английские слова вместе!',
    cats: 'Пи-пи! Я мышонок Пискун, а это кот Мурлыш. Давай учить английские слова вместе!',
    classic: 'Привет! Я Дракоша. Давай учить английские слова вместе!'
  };
  const WORLD_INFO = { expedition: ['Экспедиция', 'Робот Нова'], forest: ['Лесная сказка', 'Медведь и енотик'], cats: ['Кошки-мышки', 'Кот и мышонок'], classic: ['Классика', 'Дракончик'] };
  function worldCards() {
    return WORLD_IDS.map(function (id) {
      return '<button type="button" class="world-card" role="radio" data-world="' + id + '" aria-checked="' + (save.world === id) + '">' +
        (id === 'classic' ? '<div class="wp wp-classic">' + dragon('idle') + '</div>' : id === 'expedition' ? '<div class="wp wp-exp">' + EX.bot('idle') + '</div>' : KE.preview(id)) +
        '<span class="wt">' + WORLD_INFO[id][0] + '</span><span class="wd">' + WORLD_INFO[id][1] + '</span></button>';
    }).join('');
  }
  function openSettings() { S.back = screen; sfx.tap(); go('settings'); }
  function openAwards() { S.back = screen; sfx.tap(); go('awards'); }

  function renderStart() {
    const has = !!save.name, exp = isExp();
    mount(
      '<div class="start-bar">' + ibtn('btnGear', 'gear', 'Настройки') + '</div>' +
      '<div id="heroSlot" style="width:100%">' + heroHTML('idle', true) + '</div>' +
      (exp ? '<div class="x-eyebrow">Английские слова · 7–10 лет</div><h1 class="x-title">Экспедиция</h1>' : '<h1>' + (isToon() ? 'Учим английский!' : 'Дракоша учит английский') + '</h1>') +
      (exp ? '<p class="x-lead" id="introBubble">' + (has ? 'С возвращением, <b>' + esc(save.name) + '</b>. Маршрут ждёт.' : INTRO.expedition) + '</p>' :
        '<div class="bubble" id="introBubble">' + (has ? 'Привет, <b>' + esc(save.name) + '</b>! Продолжим играть?' : INTRO[save.world]) + '</div>') +
      '<form class="' + (exp ? 'x-panel x-name' : 'card name-card') + '" id="nameForm" autocomplete="off" novalidate>' +
        '<label for="nameInput">Как тебя зовут?</label>' +
        '<input id="nameInput" type="text" maxlength="14" placeholder="Например, Маша" value="' + esc(S.draftName != null ? S.draftName : save.name) + '" enterkeyhint="go" autocapitalize="words" spellcheck="false">' +
        (exp ? '<button class="x-btn primary wide" type="submit">' + (has ? 'Продолжить' : 'Начать экспедицию') + EX.ui.arrow + '</button>' :
          '<button class="btn green wide" type="submit">' + (has ? 'Играть' : 'Поехали!') + ' <span aria-hidden="true">🚀</span></button>') +
      '</form>' +
      '<p class="tagline">Животные · цвета · еда</p>', 'hero');
    const form = document.getElementById('nameForm'), inp = document.getElementById('nameInput');
    inp.addEventListener('input', function () { S.draftName = inp.value; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 14);
      if (!v) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); inp.focus(); return; }
      save.name = v; S.draftName = null; persist(); sfx.tap(); go('themes');
    });
    document.getElementById('btnGear').addEventListener('click', openSettings);
  }

  function playerCard() {
    const p = plr(save.xp);
    return '<div class="x-player"><div class="x-ring" style="--p:' + Math.round(p.pct * 100) + '"><b>' + p.L + '</b></div><div class="x-pinfo">' +
      '<div class="x-pname">' + esc(nameOr()) + '</div><div class="x-xpbar"><i style="width:' + Math.round(p.pct * 100) + '%"></i></div>' +
      '<div class="x-pxp">' + save.xp + ' XP · ещё ' + p.left + ' до уровня ' + (p.L + 1) + '</div></div></div>';
  }
  const voiceNote = function (t) { return '<div class="' + (isExp() ? 'x-note' : 'voice-note') + '">' + (isExp() ? EX.ui.mute : '🔇') + '<span>' + t + '</span></div>'; };

  const LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  function renderThemes() {
    const exp = isExp(), stars = totalStars(), max = (THEMES.length - DEMO_LOCKS.length) * LEVELS.length * 3, p = plr(save.xp);
    mount(
      (exp ? '<div class="x-top">' + playerCard() + ibtn('btnAwards', 'award', 'Награды') + ibtn('btnGear', 'gear', 'Настройки') + '</div>' :
        '<div class="topbar"><div class="stats grow"><span class="chip"><svg class="star on" aria-hidden="true"><use href="#i-star"/></svg>' + stars + ' / ' + max + '</span>' +
        '<span class="chip">⚡ Ур. ' + p.L + '</span></div>' + ibtn('btnAwards', 'award', 'Награды') + ibtn('btnGear', 'gear', 'Настройки') + '</div>') +
      '<div class="' + (exp ? 'x-coach' : 'greet') + '">' + hostHTML('idle') + '<div class="' + (exp ? 'x-say' : 'bubble') + '">Привет, <b>' + esc(nameOr()) + '</b>! ' + (exp ? 'Выбери маршрут.' : 'Выбери тему, и начнём!') + '</div></div>' +
      (!S.voiceOk && S.voiceDone() ? voiceNote('Озвучка на этом устройстве недоступна — играем в режиме «Читай».') : '') +
      (exp ? '<div class="x-sec"><span>Маршруты</span><em>' + EX.ui.star + stars + ' / ' + max + '</em></div>' : '') +
      '<div class="' + (exp ? 'x-themes' : 'themes') + '">' + THEMES.map(function (t) {
        const s = themeStars(t), m = LEVELS.length * 3;
        if (t.locked) {
          if (exp) return '<button class="x-theme demo-locked" data-locked="' + t.id + '" aria-label="' + t.title + ': доступно в полной версии"><span class="x-tico" aria-hidden="true">' + EX.themeIcon[t.id] + '</span><span class="x-ttxt"><span class="x-t1">' + t.title + '</span>' +
            '<span class="x-t2">Маршрут из полной версии</span><span class="demo-badge">' + LOCK_SVG + 'В полной версии</span></span></button>';
          return '<button class="theme demo-locked" data-locked="' + t.id + '" aria-label="' + t.title + ': доступно в полной версии"><span class="ico" aria-hidden="true">' + t.icon + '</span><span class="txt"><span class="t1">' + t.title + '</span>' +
            '<span class="t2">Тема из полной версии</span><span class="demo-badge">' + LOCK_SVG + 'В полной версии</span></span></button>';
        }
        if (exp) return '<button class="x-theme" data-theme="' + t.id + '"><span class="x-tico" aria-hidden="true">' + EX.themeIcon[t.id] + '</span><span class="x-ttxt"><span class="x-t1">' + t.title + '</span>' +
          '<span class="x-t2">' + t.words.length + ' слов · ' + s + ' из ' + m + ' звёзд</span><span class="x-xpbar thin"><i style="width:' + Math.round(s / m * 100) + '%"></i></span></span><span class="x-go" aria-hidden="true">' + EX.ui.next + '</span></button>';
        return '<button class="theme" data-theme="' + t.id + '"><span class="ico" aria-hidden="true">' + t.icon + '</span><span class="txt"><span class="t1">' + t.title + '</span>' +
          '<span class="t2">' + t.words.length + ' слов · ⭐ ' + s + ' из ' + m + '</span><span class="bar"><i style="width:' + Math.round(s / m * 100) + '%"></i></span></span><span class="go" aria-hidden="true">›</span></button>';
      }).join('') + '</div>' +
      (DEMO_LOCKS.length ? '<p class="demo-note">Это демо: открыт маршрут «Животные». Темы «Цвета» и «Еда» доступны в полной версии.</p>' : ''), 'themes');
    document.getElementById('btnAwards').addEventListener('click', openAwards);
    document.getElementById('btnGear').addEventListener('click', openSettings);
    document.querySelectorAll('.x-theme[data-theme],.theme[data-theme]').forEach(function (b) {
      b.addEventListener('click', function () {
        const t = THEMES.filter(function (t) { return t.id === b.dataset.theme; })[0];
        if (isLocked(t)) { toast('Эта тема доступна в полной версии'); return; }
        sfx.tap(); S.theme = t; go('levels');
      });
    });
    document.querySelectorAll('[data-locked]').forEach(function (b) {
      b.addEventListener('click', function () { sfx.tap(); toast('Тема «' + b.getAttribute('aria-label').split(':')[0] + '» доступна в полной версии'); });
    });
  }
  S.voiceDone = function () { return S._vd === true; };

  function bindCommon() {
    const sb = document.getElementById('btnSound');
    if (sb) sb.addEventListener('click', function () {
      save.sound = !save.sound; persist(); sb.setAttribute('aria-pressed', save.sound); sb.innerHTML = soundIcon();
      if (save.sound) sfx.tap(); else stopSpeech();
    });
  }

  function renderLevels() {
    if (isLocked(S.theme)) return renderThemes();
    const t = S.theme, exp = isExp(), nextN = (LEVELS.filter(function (l) { return unlocked(t, l.n) && getP(t.id, l.n).stars === 0; })[0] || {}).n;
    const hint = nextN ? 'Ты справишься, ' + esc(nameOr()) + '! Открывай уровни по порядку.' : 'Ух ты, ' + esc(nameOr()) + '! Тема пройдена. Попробуй собрать все звёзды!';
    let body;
    if (exp) {
      const STEP = 138, TOP = 66, H = TOP + LEVELS.length * STEP + 56, X = [24, 76];
      const pts = LEVELS.map(function (l, i) { return { x: X[i % 2], y: TOP + i * STEP }; });
      pts.push({ x: X[LEVELS.length % 2], y: TOP + LEVELS.length * STEP });
      let paths = '';
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], on = getP(t.id, LEVELS[i].n).stars > 0;
        paths += '<path class="' + (on ? 'seg on' : 'seg') + '" d="M' + a.x + ' ' + a.y + 'C' + a.x + ' ' + (a.y + STEP * .55) + ' ' + b.x + ' ' + (b.y - STEP * .55) + ' ' + b.x + ' ' + b.y + '"/>';
      }
      const stops = LEVELS.map(function (l, i) {
        const p = getP(t.id, l.n), open = unlocked(t, l.n), mode = effMode(l), side = i % 2 ? 'r' : 'l';
        const cls = !open ? 'lock' : (p.stars > 0 ? 'done' : (l.n === nextN ? 'next' : 'open'));
        return '<button class="x-stop ' + cls + ' ' + side + '" data-n="' + l.n + '" style="top:' + (pts[i].y - 40) + 'px;--x:' + pts[i].x + '%"' + (open ? '' : ' disabled aria-label="Уровень ' + l.n + ' закрыт"') + '>' +
          '<span class="x-node">' + (!open ? EX.ui.lock : p.stars > 0 ? EX.ui.check : '<b>' + l.n + '</b>') + '</span>' +
          '<span class="x-slab"><span class="x-st">' + l.xt + '</span>' +
          '<span class="x-sd">' + (mode === 'listen' ? EX.ui.headphones + 'Слушай' : EX.ui.book + 'Читай') + ' · ' + l.opts + ' варианта · ' + l.q + ' слов</span>' +
          (open ? '<span class="x-sr">' + starsHTML(p.stars) + (p.best ? '<em>рекорд ' + p.best + ' XP</em>' : '') + '</span>' : '<span class="x-sd dim">Сначала пройди предыдущий</span>') + '</span></button>';
      }).join('');
      const fin = pts[pts.length - 1], all = themeDone(t);
      body = ('<div class="x-route" style="height:' + H + 'px"><svg class="x-line" viewBox="0 0 100 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + paths + '</svg>' + stops +
        '<div class="x-stop fin ' + (all ? 'done' : 'lock') + ' ' + (LEVELS.length % 2 ? 'r' : 'l') + '" style="top:' + (fin.y - 40) + 'px;--x:' + fin.x + '%"><span class="x-node">' + EX.ui.flag + '</span><span class="x-slab"><span class="x-st">Финиш</span><span class="x-sd">' + (all ? 'Маршрут пройден' : 'Пройди все 4 уровня') + '</span></span></div></div>');
    } else {
      body = '<div class="levels">' + LEVELS.map(function (l) {
        const p = getP(t.id, l.n), open = unlocked(t, l.n), mode = effMode(l);
        const cls = !open ? '' : (p.stars > 0 ? 'done' : (l.n === nextN ? 'next' : ''));
        return '<button class="lvl ' + cls + '" data-n="' + l.n + '"' + (open ? '' : ' disabled aria-label="Уровень ' + l.n + ' закрыт"') + '>' +
          '<span class="num" aria-hidden="true">' + (open ? l.n : '🔒') + '</span><span class="txt"><span class="t1">' + l.title + '</span>' +
          '<span class="t2">' + (mode === 'listen' ? '🔊 Слушай' : '📖 Читай') + '</span><span class="t2">' + l.opts + ' картинки · ' + l.q + ' слов</span>' +
          (open ? starsHTML(p.stars) + (p.best ? '<span class="best">Рекорд: ' + p.best + ' очков</span>' : '') : '<span class="best">Пройди предыдущий уровень, чтобы открыть</span>') + '</span></button>';
      }).join('') + '</div>';
    }
    mount(
      '<div class="' + (exp ? 'x-top' : 'map-head') + '">' + ibtn('btnBack', 'back', 'Назад') +
      (exp ? '<div class="x-htitle"><span class="x-hico" aria-hidden="true">' + EX.themeIcon[t.id] + '</span><h2>' + t.title + '</h2></div>' : '<h2>' + t.icon + ' ' + t.title + '</h2>') +
      ibtn('btnSound', 'sound', 'Звук', save.sound) + '</div>' +
      (exp ? '' : '<div class="greet">' + hostHTML('idle') + '<div class="bubble">' + hint + '</div></div>') +
      (!S.voiceOk ? voiceNote('Озвучка недоступна — все уровни идут в режиме «Читай».') : '') + body, exp ? 'levels-x' : '');
    bindCommon();
    document.getElementById('btnBack').addEventListener('click', function () { sfx.tap(); go('themes'); });
    document.querySelectorAll('.x-stop[data-n]:not(:disabled),.lvl:not(:disabled)').forEach(function (b) {
      b.addEventListener('click', function () { sfx.tap(); startLevel(+b.dataset.n); });
    });
  }


  /* ---------- Игра ---------- */
  function startLevel(n) {
    if (isLocked(S.theme)) { renderThemes(); return; }
    const t = S.theme, lv = LEVELS[n - 1];
    S.voiceReady.then(function () {
      const mode = effMode(lv);
      const words = shuffle(t.words).slice(0, lv.q);
      S.level = lv; S.qi = 0; S.errors = 0; S.score = 0; S.streak = 0; S.bestRun = 0; S.runBadges = []; S.results = []; S.answered = false;
      S.qs = words.map(function (w) {
        const others = shuffle(t.words.filter(function (x) { return x.en !== w.en; })).slice(0, lv.opts - 1);
        return { word: w, opts: shuffle([w].concat(others)), mode: mode };
      });
      go('game');
    });
  }
  const hiddenWord = function (en) { return isExp() ? en.split('').map(function (c) { return c === ' ' ? '\u00a0' : '_'; }).join(' ') : '• • •'; };

  function renderQuestion(full) {
    const q = S.qs[S.qi], lv = S.level, t = S.theme, exp = isExp();
    if (q.mode === 'listen' && !S.voiceOk) q.mode = 'read';
    S.answered = false; S.shownHint = false;
    const listen = q.mode === 'listen', p = plr(save.xp), m = multOf(S.streak);
    const intro = listen ? 'Слушай внимательно и найди картинку!' : 'Найди картинку к слову!';
    const segs = S.qs.map(function (_, i) {
      return '<i class="' + (S.results[i] === true ? 'ok' : S.results[i] === false ? 'bad' : i === S.qi ? 'now' : '') + '"></i>';
    }).join('');
    mount(
      (exp ?
        '<div class="x-top">' + ibtn('btnBack', 'back', 'Выйти из уровня') +
        '<div class="x-seg grow" role="img" aria-label="Вопрос ' + (S.qi + 1) + ' из ' + S.qs.length + '">' + segs + '</div>' +
        '<div class="x-chip x-streak' + (S.streak > 0 ? ' on' : '') + '" id="streakChip" aria-label="Серия верных ответов">' + EX.ui.flame + '<b id="streakN">' + S.streak + '</b><em id="multN">' + (m > 1 ? fmtMult(m) : '') + '</em></div>' +
        ibtn('btnSound', 'sound', 'Звук', save.sound) + '</div>' +
        '<div class="x-hud"><span>УР. ' + p.L + '</span><div class="x-xpbar thin"><i style="width:' + Math.round(p.pct * 100) + '%"></i></div><span class="x-run" id="scoreChip">+' + S.score + ' XP</span></div>' +
        '<div class="x-coach">' + EX.bot('idle', 'sm') + '<div class="x-say pop" id="bubble">' + intro + '</div></div>'
      :
        '<div class="topbar"><button class="icon-btn" id="btnBack" aria-label="Выйти из уровня">←</button>' +
        '<div class="progress grow" role="img" aria-label="Вопрос ' + (S.qi + 1) + ' из ' + S.qs.length + '">' + segs + '</div>' +
        '<span class="chip" id="scoreChip" aria-label="Очки">⭐ ' + S.score + '</span>' +
        ibtn('btnSound', 'sound', 'Звук', save.sound) + '</div>' +
        (isToon() ? KE.stage(save.world, { game: true, bubble: intro }) :
        '<div class="coach">' + dragon('idle') + '<div class="bubble pop" id="bubble">' + intro + '</div></div>')) +
      '<div class="' + (exp ? 'x-panel x-prompt' : 'card prompt') + '">' +
        '<span class="' + (exp ? 'x-tag' : 'mode-tag ') + (listen ? ' listen' : '') + '">' + (exp ? (listen ? EX.ui.headphones : EX.ui.book) : (listen ? '🔊' : '📖')) + ' ' + (listen ? 'Слушай' : 'Читай') + ' · ' + t.title + ' · ' + (exp ? 'уровень ' : '') + lv.n + (exp ? '' : ' уровень') + '</span>' +
        '<div class="prompt-row">' +
          (listen ? '<button class="' + (exp ? 'x-btn primary say-btn say' : 'btn say-btn') + '" id="btnSay" aria-label="Повторить слово">' + (exp ? EX.ui.sound : '<span aria-hidden="true">🔊</span>') + ' Повторить</button>' :
                    '<div class="word" id="wordEl" lang="en">' + esc(q.word.en) + '</div><button class="say" id="btnSay" aria-label="Послушать слово">' + (exp ? EX.ui.sound : '<span aria-hidden="true">🔊</span>') + '</button>') +
        '</div>' +
        (listen ? '<div class="word hidden" id="wordEl" aria-hidden="true">' + hiddenWord(q.word.en) + '</div><button class="' + (exp ? 'x-btn ghost small' : 'btn small ghost') + ' hintbtn" id="btnHint">' + (exp ? EX.ui.eye : '<span aria-hidden="true">👀</span>') + ' Подсказка: показать слово</button>' : '') +
      '</div>' +
      '<div class="answers ' + (exp ? 'x-ans ' : '') + 'n' + lv.opts + '" id="answers">' + q.opts.map(function (o, i) {
        return '<button class="' + (exp ? 'xo' : 'opt') + '" data-en="' + esc(o.en) + '" aria-label="Вариант ' + (i + 1) + '">' + pictureHTML(o, i + S.qi) + '<span class="tick" aria-hidden="true">' + (exp ? EX.ui.check : '✓') + '</span></button>';
      }).join('') + '</div>' +
      '<div class="' + (exp ? 'x-fb' : 'feedback') + ' hide" id="fb"></div>', 'game');
    bindCommon();
    document.getElementById('btnBack').addEventListener('click', function () { stopSpeech(); sfx.tap(); go('levels'); });
    const sayBtn = document.getElementById('btnSay');
    sayBtn.addEventListener('click', function () { if (!S.voiceOk) { toast('Озвучка недоступна на этом устройстве'); return; } speak(q.word.en); });
    const hb = document.getElementById('btnHint');
    if (hb) hb.addEventListener('click', function () { S.shownHint = true; const w = document.getElementById('wordEl'); w.textContent = q.word.en; w.classList.remove('hidden'); w.removeAttribute('aria-hidden'); w.lang = 'en'; hb.remove(); });
    document.querySelectorAll('#answers button').forEach(function (b) { b.addEventListener('click', function () { answer(b); }); });
    // автопроизношение: в «Слушай» это главное задание; в «Читай» — только при включённом звуке
    if (S.voiceOk && (listen || save.sound)) setTimeout(function () { if (!S.answered && S.qs[S.qi] === q) speak(q.word.en); }, 350);
  }

  const PRAISE = ['Отлично, {n}!', 'Супер, {n}!', 'Так держать, {n}!', 'Верно! Ты молодец, {n}!', 'Ура! Правильно, {n}!', 'Класс, {n}!'];
  const CHEER = ['Ничего страшного, {n}! Ошибаться — это нормально.', 'Почти, {n}! Запоминаем вместе.', 'Не беда, {n}! Теперь ты это знаешь.', 'Ой-ой, {n}! В следующий раз получится!'];
  const PRAISE_W = { forest: ['Бруно гордится тобой, {n}!', 'Шнырик прыгает от радости! Молодец, {n}!'], cats: ['Пискун ловко схватил сыр! Умница, {n}!', 'Мурлыш не поймал! Ты молодец, {n}!'] };
  const CHEER_W = { forest: ['Ничего, {n}! Бруно тоже иногда ошибается.', 'Не беда, {n}! Шнырик сейчас всё покажет.'], cats: ['Ой, Мурлыш споткнулся! Ничего, {n}, запоминаем!', 'Хи-хи, Мурлыш запутался! Ничего, {n}, дальше получится!'] };
  const PRAISE_X = ['Точно, {n}!', 'Верно, {n}!', 'Чётко, {n}!', 'Принято, {n}!'];
  const fill = function (s) { return s.replace('{n}', nameOr()); };
  const pickLine = function (base, extra) { const a = base.concat(extra[save.world] || []); return a[rnd(a.length)]; };

  function answer(btn) {
    if (S.answered) return; S.answered = true;
    const exp = isExp(), q = S.qs[S.qi], ok = btn.dataset.en === q.word.en;
    const all = document.querySelectorAll('#answers button'); all.forEach(function (b) { b.disabled = true; });
    const right = Array.prototype.filter.call(all, function (b) { return b.dataset.en === q.word.en; })[0];
    // показать слово (в «Слушай» теперь можно)
    const w = document.getElementById('wordEl'); w.textContent = q.word.en; w.classList.remove('hidden'); w.removeAttribute('aria-hidden');
    const hb = document.getElementById('btnHint'); if (hb) hb.remove();
    const fb = document.getElementById('fb'); fb.classList.remove('hide');
    fb.innerHTML = '<div class="fw"><b lang="en">' + esc(q.word.en) + '</b><span>' + esc(q.word.ru) + '</span></div>';
    S.results[S.qi] = ok;
    const seg = document.querySelectorAll('.x-seg i,.progress i'); if (seg[S.qi]) seg[S.qi].className = ok ? 'ok' : 'bad';
    const pts = document.getElementById('scoreChip');
    if (ok) {
      S.streak++; S.bestRun = Math.max(S.bestRun, S.streak); save.stats.correct++; save.stats.bestStreak = Math.max(save.stats.bestStreak, S.streak);
      const m = multOf(S.streak), add = exp ? Math.round(10 * m) : 10 + (S.streak >= 3 ? 5 : 0); S.score += add;
      btn.classList.add('correct'); all.forEach(function (b) { if (b !== btn) b.classList.add('dim'); });
      if (exp) {
        sfx.good(); if (S.streak >= 3) setTimeout(sfx.streak, 160);
        setMood('happy', 1400);
        say(S.streak >= 3 ? 'Серия ' + S.streak + '! ' + fmtMult(m) + ' · +' + add + ' XP' : fill(PRAISE_X[rnd(PRAISE_X.length)]) + ' +' + add + ' XP');
        pts.textContent = '+' + S.score + ' XP';
        const sc = document.getElementById('streakChip'); sc.classList.add('on'); sc.classList.remove('bump'); void sc.offsetWidth; sc.classList.add('bump');
        document.getElementById('streakN').textContent = S.streak; document.getElementById('multN').textContent = m > 1 ? fmtMult(m) : '';
        fb.insertAdjacentHTML('beforeend', '<span class="x-gain">+' + add + ' XP</span>');
        fx(btn, 'good', '+' + add + ' XP', S.streak >= 3);
      } else {
        sfx.good(); setMood('happy', 1500); say(fill(pickLine(PRAISE, PRAISE_W)) + (S.streak >= 3 ? ' 🔥 Серия!' : ''));
        pts.textContent = '⭐ ' + S.score; confetti(S.streak >= 3 ? 50 : 26, .45);
      }
      const fresh = evalBadges();
      if (fresh.length) { S.runBadges = S.runBadges.concat(fresh); setTimeout(function () { toast('Награда: ' + badgeById(fresh[0]).t, 'toast-badge'); sfx.badge(); }, 500); }
      persist();
      S.nextT = setTimeout(next, exp ? 1500 : 1700);
    } else {
      S.streak = 0; S.errors++;
      btn.classList.add('wrong'); right.classList.add('reveal'); all.forEach(function (b) { if (b !== btn && b !== right) b.classList.add('dim'); });
      sfx.oops(); setMood('cheer', 1800);
      say(exp ? 'Почти. Правильный ответ — ' + q.word.en : fill(pickLine(CHEER, CHEER_W)));
      if (exp) { const sc = document.getElementById('streakChip'); sc.classList.remove('on'); document.getElementById('streakN').textContent = 0; document.getElementById('multN').textContent = ''; fx(btn, 'bad'); }
      fb.insertAdjacentHTML('beforeend', '<button class="' + (exp ? 'x-btn primary small' : 'btn green') + '" id="btnNext">Дальше ' + (exp ? EX.ui.arrow : '<span aria-hidden="true">→</span>') + '</button>');
      document.getElementById('btnNext').addEventListener('click', function () { sfx.tap(); next(); });
      document.getElementById('btnNext').focus({ preventScroll: true });
    }
    // слово звучит ещё раз — так лучше запоминается
    if (S.voiceOk && save.sound) setTimeout(function () { if (screen === 'game' && S.qs[S.qi] === q) speak(q.word.en); }, ok ? 250 : 450);
  }
  function next() {
    if (screen !== 'game') return;
    S.qi++;
    if (S.qi >= S.qs.length) return finish();
    renderQuestion(true);
  }

  function finish() {
    const lv = S.level, t = S.theme, e = S.errors;
    const stars = e === 0 ? 3 : e <= 2 ? 2 : 1, old = getP(t.id, lv.n);
    const bonus = stars * 10, gained = S.score + bonus, before = plr(save.xp);
    const heard = S.qs.every(function (q) { return q.mode === 'listen'; });
    save.xp += gained; save.stats.played++;
    const wasOpenNext = lv.n < LEVELS.length && unlocked(t, lv.n + 1);
    setP(t.id, lv.n, { stars: Math.max(old.stars, stars), best: Math.max(old.best, gained), heard: !!(old.heard || (heard && stars >= 2)) });
    const fresh = evalBadges(), after = plr(save.xp);
    S.last = { stars: stars, answers: S.score, bonus: bonus, gained: gained, newBest: gained > old.best, wasOpenNext: wasOpenNext, correct: S.qs.length - e,
      before: before, after: after, leveled: after.L > before.L, bestRun: S.bestRun, badges: S.runBadges.concat(fresh) };
    persist();
    go('result');
  }


  function renderResult() {
    const lv = S.level, t = S.theme, r = S.last, hasNext = lv.n < LEVELS.length, exp = isExp();
    const n = esc(nameOr());
    const msg = r.stars === 3 ? (exp ? 'Безупречно, ' : 'Невероятно, ') + n + '!' : r.stars === 2 ? 'Отлично, ' + n + '!' : (exp ? 'Уровень пройден, ' : 'Молодец, ') + n + '!';
    const sub = r.stars === 3 ? 'Ни одной ошибки — три звезды!' : r.stars === 2 ? 'Совсем чуть-чуть до трёх звёзд.' : 'Ты прошёл уровень. Попробуй ещё — звёзд будет больше!';
    const nb = r.badges.map(badgeById);
    if (exp) {
      const a = r.after, b = r.before, startPct = r.leveled ? 0 : Math.round(b.pct * 100);
      mount(
        '<div class="x-reshero">' + EX.bot(r.stars >= 2 ? 'happy' : 'idle', 'big') + '</div>' +
        '<h2 class="x-h">' + msg + '</h2><p class="x-sub">' + esc(t.title) + ' · ' + lv.xt + '</p>' +
        '<div class="x-bigstars" role="img" aria-label="Звёзд: ' + r.stars + ' из 3">' + [1, 2, 3].map(function (i) { return '<svg class="xs' + (i <= r.stars ? ' on' : '') + '"><use href="#i-star"/></svg>'; }).join('') + '</div>' +
        '<div class="x-panel x-resp">' +
          '<div class="x-xpbig"><span class="x-plus">+</span><span class="x-num" id="xpNum">' + (REDUCED ? r.gained : 0) + '</span><span class="x-unit">XP</span></div>' +
          '<div class="x-brk">ответы +' + r.answers + ' · бонус за звёзды +' + r.bonus + (r.newBest && r.gained > 0 ? ' · новый рекорд' : '') + '</div>' +
          '<div class="x-lvlrow"><span>Ур. ' + a.L + '</span><div class="x-xpbar big"><i id="resBar" style="width:' + (REDUCED ? Math.round(a.pct * 100) : startPct) + '%"></i></div><span>ещё ' + a.left + ' XP</span></div>' +
          (r.leveled ? '<div class="x-up">' + EX.ui.bolt + 'Новый уровень игрока — ' + a.L + '</div>' : '') +
          '<div class="x-stats"><div><b>' + r.correct + '/' + S.qs.length + '</b><span>верно</span></div><div><b>' + r.bestRun + '</b><span>серия</span></div>' +
          '<div><b>' + (r.wasOpenNext || !hasNext ? '—' : '+1') + '</b><span>' + (r.wasOpenNext || !hasNext ? 'уровень' : 'открыт уровень') + '</span></div></div>' +
          (nb.length ? '<div class="x-newb"><div class="x-newh">Новые награды</div>' + nb.map(function (b) { return '<div class="x-bi">' + EX.badge(b, true) + '<span><b>' + b.t + '</b><em>' + b.d + '</em></span></div>'; }).join('') + '</div>' : '') +
        '</div>' +
        '<div class="x-btns">' +
          (hasNext ? '<button class="x-btn primary wide" id="btnNextLvl">Следующий уровень ' + EX.ui.arrow + '</button>' : '') +
          '<div class="row"><button class="x-btn ghost" id="btnAgain">' + EX.ui.retry + 'Ещё раз</button><button class="x-btn ghost" id="btnMap">' + EX.ui.map + 'К карте</button></div></div>', 'result');
      setTimeout(function () { for (let i = 0; i < r.stars; i++) setTimeout(function () { sfx.star(i); }, i * 230); }, 150);
      setTimeout(function () { sfx.win(); }, 150);
      setTimeout(function () {
        const num = document.getElementById('xpNum'); if (!num) return;
        countUp(num, r.gained, 1100, sfx.tick);
        const bar = document.getElementById('resBar'); if (bar) bar.style.width = Math.round(a.pct * 100) + '%';
        if (nb.length) setTimeout(sfx.badge, 900);
      }, 650);
    } else {
      mount(
        (isToon() ? heroHTML(r.stars >= 2 ? 'party' : 'idle', true) : dragon('happy')) +
        '<div class="big-stars" role="img" aria-label="Звёзд: ' + r.stars + ' из 3">' + [1, 2, 3].map(function (i) { return '<svg class="star' + (i <= r.stars ? ' on' : '') + '"><use href="#i-star"/></svg>'; }).join('') + '</div>' +
        '<div class="card"><h2 style="color:var(--ink);text-shadow:none">' + msg + '</h2><p class="lead">' + sub + '</p>' +
        '<div class="score-line"><span class="chip">⭐ ' + r.gained + ' очков</span><span class="chip">✅ ' + r.correct + ' из ' + S.qs.length + '</span></div>' +
        (r.newBest && r.gained > 0 ? '<p class="lead" style="color:var(--violet-d)">🏅 Новый рекорд!</p>' : '') +
        (nb.length ? '<p class="lead" style="color:var(--violet-d)">🏆 Награда: ' + nb.map(function (b) { return b.t; }).join(', ') + '</p>' : '') +
        (hasNext && !r.wasOpenNext ? '<p class="lead" style="color:var(--mint-d)">🔓 Открыт уровень ' + (lv.n + 1) + '!</p>' : '') + '</div>' +
        '<div class="btns">' +
          (hasNext ? '<button class="btn green wide" id="btnNextLvl">Следующий уровень <span aria-hidden="true">→</span></button>' : '') +
          '<div class="row"><button class="btn sun" id="btnAgain">Ещё раз</button><button class="btn ghost" id="btnMap">К уровням</button></div></div>', 'result');
      const rd = document.querySelector('.result .dragon'); if (rd) rd.dataset.mood = r.stars >= 2 ? 'happy' : 'idle';
      const rs = document.querySelector('.result .stage'); if (rs && r.stars >= 2) KE.setAct(rs, 'party');
      setTimeout(function () { for (let i = 0; i < r.stars; i++) setTimeout(function () { sfx.star(i); }, i * 250 + 100); }, 150);
      if (r.stars >= 2) { sfx.win(); confetti(r.stars === 3 ? 140 : 80, .3); if (r.stars === 3) setTimeout(function () { confetti(80, .25); }, 600); }
    }
    document.getElementById('btnAgain').addEventListener('click', function () { sfx.tap(); startLevel(lv.n); });
    document.getElementById('btnMap').addEventListener('click', function () { sfx.tap(); go('levels'); });
    const nx = document.getElementById('btnNextLvl'); if (nx) nx.addEventListener('click', function () { sfx.tap(); startLevel(lv.n + 1); });
  }

  /* ---------- Награды ---------- */
  function renderAwards() {
    const exp = isExp(), have = EX.badges.filter(function (b) { return save.badges[b.id]; }).length;
    mount(
      '<div class="' + (exp ? 'x-top' : 'map-head') + '">' + ibtn('btnBack', 'back', 'Назад') + '<h2 class="' + (exp ? 'x-h2 grow' : '') + '">Награды</h2></div>' +
      '<div class="' + (exp ? 'x-panel' : 'card') + ' aw-sum">' + (exp ? playerCard() : '<div class="aw-lvl"><b>Уровень игрока ' + plr(save.xp).L + '</b><span>' + save.xp + ' XP · ещё ' + plr(save.xp).left + ' до следующего</span></div>') +
        '<div class="aw-row"><div><b>' + have + '/' + EX.badges.length + '</b><span>наград</span></div><div><b>' + totalStars() + '</b><span>звёзд</span></div><div><b>' + save.stats.bestStreak + '</b><span>лучшая серия</span></div></div></div>' +
      '<div class="aw-grid">' + EX.badges.map(function (b) {
        const on = !!save.badges[b.id];
        const full = DEMO_LOCKS.length > 0 && b.id === 'all' && !on;
        return '<div class="aw-card' + (on ? ' on' : '') + (full ? ' demo-full' : '') + '">' + EX.badge(b, on) + '<b>' + b.t + '</b><span>' + b.d + '</span>' + (full ? '<span class="demo-badge sm">' + LOCK_SVG + 'В полной версии</span>' : '') + '</div>';
      }).join('') + '</div>', 'awards');
    document.getElementById('btnBack').addEventListener('click', function () { sfx.tap(); go(S.back || 'themes'); });
  }

  /* ---------- Настройки ---------- */
  function renderSettings() {
    const exp = isExp();
    mount(
      '<div class="' + (exp ? 'x-top' : 'map-head') + '">' + ibtn('btnBack', 'back', 'Назад') + '<h2 class="' + (exp ? 'x-h2 grow' : '') + '">Настройки</h2></div>' +
      '<section class="set-sec ' + (exp ? 'x-panel' : 'card') + '"><h3>Имя</h3><form class="set-name" id="nameForm" autocomplete="off" novalidate>' +
        '<input id="nameInput" type="text" maxlength="14" placeholder="Как тебя зовут?" value="' + esc(save.name) + '" aria-label="Имя" autocapitalize="words" spellcheck="false">' +
        '<button class="' + (exp ? 'x-btn primary small' : 'btn green small') + '" type="submit">Сохранить</button></form></section>' +
      '<section class="set-sec ' + (exp ? 'x-panel' : 'card') + '"><h3>Мир игры</h3><div class="wgrid" role="radiogroup" id="worldGrid">' + worldCards() + '</div></section>' +
      '<section class="set-sec ' + (exp ? 'x-panel' : 'card') + '"><div class="set-line"><div><h3>Звук</h3><p>Озвучка слов и сигналы</p></div>' +
        '<button class="switch" id="swSound" role="switch" aria-checked="' + save.sound + '" aria-label="Звук"><i></i></button></div></section>' +
      '<section class="set-sec ' + (exp ? 'x-panel' : 'card') + '"><div class="set-line"><div><h3>Прогресс</h3><p>Звёзды, XP и награды</p></div>' +
        '<button class="' + (exp ? 'x-btn ghost small' : 'btn ghost small') + '" id="btnReset">' + (exp ? EX.ui.trash : '🗑️') + ' Сбросить</button></div></section>', 'settings');
    document.getElementById('btnBack').addEventListener('click', function () { sfx.tap(); go(S.back || 'themes'); });
    document.getElementById('nameForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const v = document.getElementById('nameInput').value.replace(/\s+/g, ' ').trim().slice(0, 14);
      if (!v) { toast('Впиши имя — хотя бы одну букву'); return; }
      save.name = v; persist(); sfx.good(); toast('Имя сохранено: ' + v);
    });
    document.getElementById('worldGrid').addEventListener('click', function (e) {
      const c = e.target.closest('.world-card'); if (!c || c.dataset.world === save.world) return;
      save.world = c.dataset.world; persist(); applyWorld(); sfx.tap(); renderSettings();
      const nf = document.querySelector('.world-card[aria-checked="true"]'); if (nf) nf.focus({ preventScroll: true });
    });
    const sw = document.getElementById('swSound');
    sw.addEventListener('click', function () {
      save.sound = !save.sound; persist(); sw.setAttribute('aria-checked', save.sound);
      if (save.sound) sfx.tap(); else stopSpeech();
    });
    const r = document.getElementById('btnReset'); let armed = false;
    r.addEventListener('click', function () {
      if (!armed) { armed = true; r.lastChild.textContent = ' Точно? Нажми ещё раз'; setTimeout(function () { armed = false; if (document.body.contains(r)) r.lastChild.textContent = ' Сбросить'; }, 3500); return; }
      save.progress = {}; save.xp = 0; save.badges = {}; save.stats = { bestStreak: 0, correct: 0, played: 0 }; persist();
      toast('Прогресс сброшен. Начинаем с чистого листа!'); renderSettings();
    });
  }

  /* ---------- Запуск ---------- */
  applyWorld();
  initVoice();
  S.voiceReady.then(function () { S._vd = true; if (screen === 'themes' || screen === 'levels') render(); });
  // если имя уже сохранено — стартовый экран всё равно показываем (можно поменять имя), кнопка «Играть» ведёт дальше
  renderStart();
  // для проверки: window.__kidsGame — только чтение состояния
  window.__kidsGame = { state: S, save: function () { return save; }, themes: THEMES, levels: LEVELS, demo: true };
})();

