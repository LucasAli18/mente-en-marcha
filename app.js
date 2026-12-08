/* Mente en Marcha — Etapa 1
   Todo corre en el navegador. El progreso se guarda solo en este dispositivo (localStorage). */
(function () {
  'use strict';

  var M = window.MENTE;
  var KEY = 'mente.v1';
  var INTERVALS = [1, 3, 7, 14, 30]; // días hasta el próximo repaso, según la "caja"
  var EX = M.ejercicios;
  var byId = {};
  EX.forEach(function (e) { byId[e.id] = e; });
  // Ruta (lenguaje) → nivel → temas. Se recorre una vez para saber a qué ruta y nivel pertenece cada tema.
  var RUTAS = M.temas[0].rutas;
  var SUBS = [];
  var subById = {};
  var subIndex = {};
  RUTAS.forEach(function (r) {
    r.niveles.forEach(function (n, ni) {
      n.subs.forEach(function (sub, si) {
        sub.ruta = r; sub.nivel = n; sub.nivelIdx = ni; sub.idx = si;
        subIndex[sub.id] = SUBS.length; subById[sub.id] = sub; SUBS.push(sub);
      });
    });
  });
  var NIVEL_ICON = { basico: '🟢', intermedio: '🟡', experto: '🔴' };
  var SHORT_OK = ['tarjeta', 'hueco', 'predecir', 'ordenar', 'decidir', 'bug'];
  var HEAVY = ['escribir', 'criterios', 'proyecto', 'consulta'];
  var EXAM_LEN = 10, EXAM_PASS = 0.7;

  var TYPE_LABEL = {
    tarjeta: '🃏 Tarjeta de repaso', hueco: '🔤 Completá el hueco', predecir: '🔮 ¿Qué muestra este código?',
    ordenar: '🧩 Ordená las líneas', bug: '🐞 Cazá el error', escribir: '✍️ Escribí el código', consulta: '🗄️ Escribí la consulta',
    decidir: '🧭 ¿Cómo lo harías?', proyecto: '🗂️ Revisá el proyecto', criterios: '✍️ Escribí el código (se corrige por criterios)'
  };
  var PRAISE = ['¡Muy bien!', '¡Eso es!', '¡Excelente!', '¡Así se hace!', '¡Correcto!', '¡Bien ahí!'];
  var SOFT = ['No pasa nada, fijate:', 'Casi. Mirá esto:', 'Es parte de aprender. Fijate:', 'Lo repasamos más adelante. Mirá:'];

  /* ---------- utilidades ---------- */
  function h(tag, props) {
    var el = document.createElement(tag);
    var p = props || {};
    Object.keys(p).forEach(function (k) {
      var v = p[k];
      if (v === false || v == null) return;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmt(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function today() { return fmt(new Date()); }
  function parse(s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function dayDiff(a, b) { return Math.round((parse(a) - parse(b)) / 864e5); }
  function addDays(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return fmt(d); }
  function toast(msg) {
    var zone = document.getElementById('toast-zone');
    var t = h('div', { class: 'toast', role: 'status' }, msg);
    zone.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  /* ---------- estado ---------- */
  function fresh() {
    return {
      v: 1, ex: {}, log: {}, sessions: 0, recent: [], badges: {},
      streak: { count: 0, best: 0, lastDay: null, shieldUsed: null },
      unlocked: {}, passed: {}, lessons: {},
      settings: { fs: 2, contrast: false, ruta: 'fund' },
      warm: { seq: { len: 3 }, pairs: { n: 3 }, slow: true, sound: false, mazos: {}, last: {}, total: 0 }
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && s.v === 1) {
          var f = fresh();
          s.streak = Object.assign(f.streak, s.streak);
          s.settings = Object.assign(f.settings, s.settings);
          s.warm = Object.assign(f.warm, s.warm);
          return Object.assign(f, s);
        }
      }
    } catch (e) { /* almacenamiento no disponible */ }
    return fresh();
  }
  var st = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignorar */ } }

  function applySettings() {
    var cl = document.documentElement.classList;
    [1, 2, 3, 4].forEach(function (n) { cl.toggle('fs-' + n, st.settings.fs === n); });
    document.body.classList.toggle('hc', !!st.settings.contrast);
  }

  /* ---------- racha con escudo de descanso ---------- */
  function shieldAvailable() {
    return !st.streak.shieldUsed || dayDiff(today(), st.streak.shieldUsed) >= 7;
  }
  function streakView() {
    var s = st.streak;
    if (!s.lastDay) return { n: 0, doneToday: false, risk: false };
    var gap = dayDiff(today(), s.lastDay);
    if (gap <= 0) return { n: s.count, doneToday: true, risk: false };
    if (gap === 1) return { n: s.count, doneToday: false, risk: false };
    if (gap === 2 && shieldAvailable()) return { n: s.count, doneToday: false, risk: true };
    return { n: 0, doneToday: false, risk: false, lost: s.count > 0 };
  }
  function bumpStreak() {
    var s = st.streak, t = today(), msg = null;
    if (s.lastDay === t) return null;
    if (!s.lastDay) s.count = 1;
    else {
      var gap = dayDiff(t, s.lastDay);
      if (gap === 1) s.count += 1;
      else if (gap === 2 && shieldAvailable()) { s.count += 1; s.shieldUsed = t; msg = 'Ayer descansaste y tu escudo 🛡️ cuidó la racha.'; }
      else s.count = 1;
    }
    s.lastDay = t;
    s.best = Math.max(s.best, s.count);
    return msg;
  }

  /* ---------- repetición espaciada ---------- */
  function exState(id) {
    if (!st.ex[id]) st.ex[id] = { box: -1, due: today(), ok: 0, bad: 0 };
    return st.ex[id];
  }
  function grade(id, result) {
    var s = exState(id);
    if (result === 'ok') { s.box = Math.min(s.box + 1, 4); s.ok++; }
    else if (result === 'meh') { s.box = Math.max(s.box, 0); s.ok++; if (s.box > 0) s.box--; }
    else { s.box = 0; s.bad++; }
    s.due = addDays(today(), INTERVALS[Math.max(s.box, 0)]);
  }
  function isMastered(id) { var s = st.ex[id]; return !!s && s.box >= 3; }
  function countDone(subId) {
    return EX.filter(function (e) { return e.sub === subId && st.ex[e.id] && st.ex[e.id].ok > 0; }).length;
  }
  function exOfSub(id) { return EX.filter(function (e) { return e.sub === id; }); }
  function levelRatio(r, ni) {
    var list = [];
    r.niveles[ni].subs.forEach(function (sub) { list = list.concat(exOfSub(sub.id)); });
    if (!list.length) return null;
    return list.filter(function (e) { return st.ex[e.id] && st.ex[e.id].ok > 0; }).length / list.length;
  }
  function levelPassed(r, ni) { return !!(st.passed && st.passed[r.id + ':' + ni]); }
  function levelUnlocked(r, ni) {
    if (ni === 0) return true;
    if (!r.niveles[ni].subs.length) return false;
    if (levelPassed(r, ni - 1)) return true;
    if (st.unlocked && st.unlocked[r.id + ':' + ni]) return true;
    var ratio = levelRatio(r, ni - 1);
    return ratio !== null && ratio >= 0.7;
  }
  function subUnlocked(sub) {
    if (!levelUnlocked(sub.ruta, sub.nivelIdx)) return false;
    if (sub.idx === 0) return true;
    var prev = sub.nivel.subs[sub.idx - 1];
    return countDone(prev.id) >= Math.min(5, exOfSub(prev.id).length);
  }
  function dueCount() {
    var t = today();
    return EX.filter(function (e) { var s = st.ex[e.id]; return s && s.box >= 0 && s.due <= t && subById[e.sub].ruta.id === st.settings.ruta && subUnlocked(subById[e.sub]); }).length;
  }
  function targetLevel() {
    var r = st.recent;
    if (r.length < 5) return 1;
    var acc = r.reduce(function (a, b) { return a + b; }, 0) / r.length;
    return acc >= 0.85 ? 3 : acc >= 0.6 ? 2 : 1;
  }

  function buildSession(mode, sub) {
    var t = today();
    var pool = EX.filter(function (e) { return sub ? e.sub === sub : (subById[e.sub].ruta.id === st.settings.ruta && subUnlocked(subById[e.sub])); });
    if (mode === 'short') pool = pool.filter(function (e) { return e.level <= 2 && SHORT_OK.indexOf(e.type) >= 0; });
    var len = mode === 'short' ? 4 : 8;
    var tl = mode === 'short' ? 1 : targetLevel();
    var seen = pool.filter(function (e) { return st.ex[e.id] && st.ex[e.id].box >= 0; });
    var due = seen.filter(function (e) { return st.ex[e.id].due <= t; })
      .sort(function (a, b) { return st.ex[a.id].due.localeCompare(st.ex[b.id].due); });
    var fresh_ = pool.filter(function (e) { return !st.ex[e.id] || st.ex[e.id].box < 0; })
      .sort(function (a, b) { return subIndex[a.sub] - subIndex[b.sub] || Math.abs(a.level - tl) - Math.abs(b.level - tl); });
    var q = [];
    function add(e) { if (q.length < len && q.indexOf(e.id) < 0) q.push(e.id); }
    due.slice(0, Math.ceil(len / 2)).forEach(add);
    fresh_.forEach(add);
    due.forEach(add);
    seen.slice().sort(function (a, b) { return st.ex[a.id].box - st.ex[b.id].box; }).forEach(add);
    q = shuffle(q);
    if (q.length > 1 && HEAVY.indexOf(byId[q[0]].type) >= 0) { var tmp = q[0]; q[0] = q[q.length - 1]; q[q.length - 1] = tmp; }
    return q;
  }

  /* ---------- insignias ---------- */
  var BADGES = [
    { id: 'primer', ico: '🌱', n: 'Primer paso', ok: function () { return st.sessions >= 1; } },
    { id: 'r3', ico: '🔥', n: '3 días seguidos', ok: function () { return st.streak.best >= 3; } },
    { id: 'r7', ico: '🏅', n: '7 días seguidos', ok: function () { return st.streak.best >= 7; } },
    { id: 'r30', ico: '🏆', n: '30 días seguidos', ok: function () { return st.streak.best >= 30; } },
    { id: 'r100', ico: '👑', n: '100 días seguidos', ok: function () { return st.streak.best >= 100; } },
    { id: 'codigo', ico: '⌨️', n: 'Primer código escrito', ok: function () { return EX.some(function (e) { return (e.type === 'escribir' || e.type === 'criterios' || e.type === 'consulta') && st.ex[e.id] && st.ex[e.id].ok > 0; }); } },
    { id: 'a50', ico: '🎯', n: '50 aciertos', ok: function () { return totalOk() >= 50; } },
    { id: 'a150', ico: '🚀', n: '150 aciertos', ok: function () { return totalOk() >= 150; } },
    { id: 'asc1', ico: '🪜', n: 'Primer ascenso', ok: function () { return Object.keys(st.passed).length >= 1; } },
    { id: 'asc3', ico: '🎓', n: '3 ascensos', ok: function () { return Object.keys(st.passed).length >= 3; } },
    { id: 'exp', ico: '💎', n: 'Examen experto aprobado', ok: function () { return Object.keys(st.passed).some(function (k) { return /:2$/.test(k); }); } },
    { id: 'cal1', ico: '🎲', n: 'Primer juego mental', ok: function () { return st.warm.total >= 1; } },
    { id: 'cal10', ico: '🧩', n: '10 juegos mentales', ok: function () { return st.warm.total >= 10; } },
    { id: 'cal5', ico: '🎖️', n: 'Probaste los 5 juegos', ok: function () { return ['seq', 'pares', 'termino', 'explicar', 'proceso'].every(function (g) { return st.warm.last[g]; }); } },
    { id: 'tema', ico: '🧠', n: 'Dominaste un tema', ok: function () { return SUBS.some(function (s) { var l = EX.filter(function (e) { return e.sub === s.id; }); return l.every(function (e) { return isMastered(e.id); }); }); } }
  ];
  function totalOk() { return Object.keys(st.ex).reduce(function (a, k) { return a + st.ex[k].ok; }, 0); }
  function checkBadges() {
    var fresh_ = [];
    BADGES.forEach(function (b) { if (!st.badges[b.id] && b.ok()) { st.badges[b.id] = today(); fresh_.push(b); } });
    return fresh_;
  }

  /* ---------- ejecutor de código (Web Worker aislado, con tiempo límite) ---------- */
  var WORKER_SRC =
    'self.onmessage=function(e){var d=e.data,fn;' +
    'try{fn=new Function(d.code+"\\n;return typeof "+d.fnName+"===\\"function\\"?"+d.fnName+":undefined;")();}' +
    'catch(err){self.postMessage({fatal:String(err)});return;}' +
    'if(!fn){self.postMessage({fatal:"No encontré la función "+d.fnName+". Revisá que el nombre esté escrito igual."});return;}' +
    'var out=d.tests.map(function(t){var r={};try{var got=fn.apply(null,JSON.parse(JSON.stringify(t[0])));' +
    'r.got=got===undefined?"undefined":JSON.stringify(got);r.pass=JSON.stringify(got)===JSON.stringify(t[1]);}' +
    'catch(err){r.pass=false;r.err=String(err);}return r;});self.postMessage({results:out});};';

  function runTests(code, fnName, tests) {
    return new Promise(function (resolve) {
      var w, url, timer;
      function done(v) { clearTimeout(timer); if (w) w.terminate(); if (url) URL.revokeObjectURL(url); resolve(v); }
      try {
        url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
        w = new Worker(url);
      } catch (err) { done({ fatal: 'Este navegador no permite ejecutar código acá.' }); return; }
      w.onmessage = function (e) { done(e.data); };
      w.onerror = function (e) { done({ fatal: e.message || 'Error al ejecutar tu código.' }); };
      timer = setTimeout(function () { done({ fatal: 'Tu código tarda demasiado. ¿Hay un bucle que nunca termina?' }); }, 2500);
      w.postMessage({ code: code, fnName: fnName, tests: tests });
    });
  }

  /* ---------- ejecutor de Python (Pyodide en un Web Worker de módulo) ---------- */
  var pyWorker = null, pyReady = null, pySeq = 0;
  function isPy(ex) { return subById[ex.sub].ruta.id === 'py'; }
  function pyfy(s) { return String(s).replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False').replace(/\bnull\b/g, 'None'); }
  function resetPy() { try { if (pyWorker) pyWorker.terminate(); } catch (e) { /* ya cerrado */ } pyWorker = null; pyReady = null; }
  function getPy() {
    if (pyReady) return pyReady;
    pyReady = new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error('Python tardó demasiado en cargar. Revisá tu conexión y probá de nuevo.')); }, 60000);
      try { pyWorker = new Worker('py-worker.js', { type: 'module' }); } catch (e) { clearTimeout(timer); reject(new Error('Este navegador no puede ejecutar Python acá.')); return; }
      pyWorker.addEventListener('message', function onMsg(e) {
        if (e.data.ready) { clearTimeout(timer); pyWorker.removeEventListener('message', onMsg); resolve(); }
        else if (e.data.fatal && !e.data.id) { clearTimeout(timer); reject(new Error(e.data.fatal)); }
      });
      pyWorker.addEventListener('error', function () { clearTimeout(timer); reject(new Error('No pude iniciar Python en este navegador.')); });
    });
    pyReady.catch(function () { resetPy(); });
    return pyReady;
  }
  function runPython(code, fnName, tests) {
    return new Promise(function (resolve) {
      var done = false, timer;
      function finish(v) { if (done) return; done = true; clearTimeout(timer); resolve(v); }
      getPy().then(function () {
        var id = ++pySeq, w = pyWorker;
        function onMsg(e) { if (e.data.id === id) { w.removeEventListener('message', onMsg); finish(e.data); } }
        w.addEventListener('message', onMsg);
        timer = setTimeout(function () { w.removeEventListener('message', onMsg); resetPy(); finish({ fatal: 'Tu código tarda demasiado. ¿Hay un bucle que nunca termina?' }); }, 6000);
        w.postMessage({ id: id, code: code, fnName: fnName, tests: tests });
      }, function (err) { finish({ fatal: err.message || 'No pude cargar Python.' }); });
    });
  }
  function runCode(ex, code) { return isPy(ex) ? runPython(code, ex.fnName, ex.tests) : runTests(code, ex.fnName, ex.tests); }

  /* ---------- ejecutores de SQL (SQLite con sql.js y PostgreSQL con PGlite, en Web Workers) ---------- */
  var sqlW = { sqlite: null, pg: null }, sqlP = { sqlite: null, pg: null }, sqlSeq = 0;
  function sqlEngine(ex) { return subById[ex.sub].ruta.id === 'pg' ? 'pg' : 'sqlite'; }
  function resetSql(k) { try { if (sqlW[k]) sqlW[k].terminate(); } catch (e) { /* ya cerrado */ } sqlW[k] = null; sqlP[k] = null; }
  function getSql(k) {
    if (sqlP[k]) return sqlP[k];
    sqlP[k] = new Promise(function (resolve, reject) {
      var timer = setTimeout(function () { reject(new Error('La base de datos tardó demasiado en cargar. Probá de nuevo.')); }, 60000);
      var w;
      try { w = k === 'pg' ? new Worker('pg-worker.js', { type: 'module' }) : new Worker('sqlite-worker.js'); } catch (e) { clearTimeout(timer); reject(new Error('Este navegador no puede ejecutar bases de datos acá.')); return; }
      sqlW[k] = w;
      w.addEventListener('message', function onMsg(e) {
        if (e.data.ready) { clearTimeout(timer); w.removeEventListener('message', onMsg); resolve(); }
        else if (e.data.fatal && !e.data.id) { clearTimeout(timer); reject(new Error(e.data.fatal)); }
      });
      w.addEventListener('error', function () { clearTimeout(timer); reject(new Error('No pude iniciar la base de datos en este navegador.')); });
    });
    sqlP[k].catch(function () { resetSql(k); });
    return sqlP[k];
  }
  function runSql(k, seed, sql, verify) {
    return new Promise(function (resolve) {
      var done = false, timer;
      function finish(v) { if (done) return; done = true; clearTimeout(timer); resolve(v); }
      getSql(k).then(function () {
        var id = ++sqlSeq, w = sqlW[k];
        function onMsg(e) { if (e.data.id === id) { w.removeEventListener('message', onMsg); finish(e.data); } }
        w.addEventListener('message', onMsg);
        timer = setTimeout(function () { w.removeEventListener('message', onMsg); resetSql(k); finish({ fatal: 'Tu consulta tarda demasiado. ¿Falta una condición de salida?' }); }, 8000);
        w.postMessage({ id: id, seed: seed, sql: sql, verify: verify || null });
      }, function (err) { finish({ fatal: err.message || 'No pude cargar la base de datos.' }); });
    });
  }
  function preloadFor(q) {
    if (q.some(function (id) { return byId[id].type === 'escribir' && isPy(byId[id]); })) getPy().catch(function () { /* se avisa al probar */ });
    ['sqlite', 'pg'].forEach(function (k) {
      if (q.some(function (id) { return byId[id].type === 'consulta' && sqlEngine(byId[id]) === k; })) getSql(k).catch(function () { /* se avisa al probar */ });
    });
  }

  /* ---------- sesión ---------- */
  var S = null; // sesión en curso
  var view = 'home';
  var root = document.getElementById('app');
  var navEl = document.getElementById('nav');

  function startSession(mode, sub) {
    var q = buildSession(mode, sub);
    if (!q.length) { toast('No hay ejercicios disponibles todavía.'); return; }
    S = { mode: mode, sub: sub || null, queue: q, retry: q.map(function () { return false; }), i: 0, answered: 0, okc: 0, seenIds: {} };
    preloadFor(q);
    view = 'session';
    render();
  }

  /* ---------- examen de ascenso ---------- */
  function buildExam(r, ni) {
    var subs = r.niveles[ni].subs;
    var by = {};
    EX.forEach(function (e) {
      if (e.type !== 'tarjeta' && subs.some(function (s) { return s.id === e.sub; })) (by[e.sub] = by[e.sub] || []).push(e);
    });
    var lists = Object.keys(by).map(function (k) { return shuffle(by[k]); });
    var q = [];
    for (var i = 0; q.length < EXAM_LEN; i++) {
      var any = false;
      lists.forEach(function (l) { if (l[i] && q.length < EXAM_LEN) { q.push(l[i].id); any = true; } });
      if (!any) break;
    }
    return shuffle(q);
  }
  function startExam(r, ni) {
    var q = buildExam(r, ni);
    if (q.length < 4) { toast('Este nivel todavía no tiene ejercicios suficientes para un examen.'); return; }
    S = { mode: 'exam', exam: { ruta: r, ni: ni }, sub: null, queue: q, retry: q.map(function () { return false; }), i: 0, answered: 0, okc: 0 };
    preloadFor(q);
    view = 'session';
    render();
  }

  function renderSession() {
    if (S.i >= S.queue.length) { finishSession(); return; }
    var ex = byId[S.queue[S.i]];
    var total = S.queue.length;
    var ctx = { ex: ex, hints: 0, attempts: 0, shown: false, done: false, exam: S.mode === 'exam' };

    var work = h('div', { class: 'work' });
    var card = h('div', { class: 'card' },
      h('div', { class: 'tag' }, TYPE_LABEL[ex.type] + (S.retry[S.i] ? ' · otra vez' : '')),
      work
    );
    var fbZone = h('div', { 'aria-live': 'polite' });
    var cont = h('button', { class: 'primary block', hidden: true, onclick: function () { S.i++; render(); } }, 'Continuar ➜');

    ctx.conclude = function (result, fbTitle, fbBody) {
      if (ctx.done) return;
      ctx.done = true;
      work.inert = true;
      work.classList.add('locked');
      var retry = S.retry[S.i];
      if (result !== 'skip' && !retry) {
        grade(ex.id, result);
        S.answered++;
        var good = result === 'ok' || result === 'meh';
        if (good) S.okc++;
        st.recent.push(good ? 1 : 0);
        if (st.recent.length > 12) st.recent.shift();
        var d = st.log[today()] || (st.log[today()] = { done: 0, ok: 0 });
        d.done++; if (good) d.ok++;
        if (!good && S.mode !== 'exam') { S.queue.push(ex.id); S.retry.push(true); }
      }
      save();
      var ok = result === 'ok' || result === 'meh';
      fbZone.innerHTML = '';
      fbZone.appendChild(h('div', { class: 'fb ' + (ok ? 'ok' : 'bad') },
        h('h3', null, (ok ? '✅ ' : '💪 ') + fbTitle),
        fbBody
      ));
      cont.hidden = false;
      cont.focus();
    };

    BUILDERS[ex.type](ex, ctx, work);

    var top = h('div', { class: 'topbar' },
      h('div', null,
        h('div', { class: 'small muted' }, S.mode === 'exam' ? '🏁 Examen · ' + S.exam.ruta.nombre + ' ' + S.exam.ruta.niveles[S.exam.ni].nombre + ' · pregunta ' + (S.i + 1) + ' de ' + total : 'Ejercicio ' + (S.i + 1) + ' de ' + total + (S.mode === 'short' ? ' · sesión corta' : '')),
        h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': S.i }, h('i', { style: 'width:' + Math.round((S.i / total) * 100) + '%' }))
      ),
      h('button', { class: 'ghost', onclick: function () { endEarly(); } }, S.mode === 'exam' ? 'Salir del examen' : 'Terminar por hoy')
    );

    var skip = h('button', { class: 'ghost block mt', onclick: function () { if (!ctx.done) ctx.conclude('skip', 'Lo dejamos para otro día', h('p', null, 'Sin problema, no cuenta en tu contra.')); } }, 'Saltar este ejercicio');

    root.innerHTML = '';
    var parts = [top, card, fbZone, cont];
    if (S.mode !== 'exam') parts.push(skip);
    root.append.apply(root, parts);
    window.scrollTo(0, 0);
  }

  function endEarly() {
    if (S && S.mode === 'exam') {
      if (window.confirm('¿Salir del examen? No se guarda el resultado y podés volver a intentarlo cuando quieras.')) { S = null; view = 'home'; render(); }
      return;
    }
    if (S && S.answered >= 3) finishSession();
    else {
      if (S && S.answered > 0) toast('Con 3 ejercicios o más cuenta para tu racha. ¡Mañana seguimos!');
      S = null; view = 'home'; render();
    }
  }

  function finishSession() {
    if (S.mode === 'exam') {
      var pct = S.answered ? S.okc / S.answered : 0;
      var pass = pct >= EXAM_PASS;
      if (pass) st.passed[S.exam.ruta.id + ':' + S.exam.ni] = today();
      S.examResult = { pass: pass, pct: pct };
    }
    var counted = S.answered >= 3;
    var shieldMsg = null, newBadges = [];
    if (counted) {
      st.sessions++;
      shieldMsg = bumpStreak();
      newBadges = checkBadges();
      save();
    }
    if (!counted && S.examResult && S.examResult.pass) newBadges = checkBadges();
    S.summary = { counted: counted, shieldMsg: shieldMsg, badges: newBadges };
    view = 'summary';
    render();
  }

  /* ---------- constructores de ejercicios ---------- */
  function codeBlock(lines) {
    var pre = h('pre', { class: 'code' });
    lines.forEach(function (l, i) {
      var parts = l.split('___');
      parts.forEach(function (p, k) {
        pre.appendChild(document.createTextNode(p));
        if (k < parts.length - 1) pre.appendChild(h('span', { class: 'blank' }, '___'));
      });
      if (i < lines.length - 1) pre.appendChild(document.createTextNode('\n'));
    });
    return pre;
  }

  function hintBlock(ctx, ex) {
    if (ctx.exam) return h('div');
    var hints = ex.hints || [];
    var box = h('div', { class: 'hints' });
    var btn = h('button', { class: 'ghost', onclick: function () {
      if (ctx.hints < hints.length) {
        box.appendChild(h('div', { class: 'hint' }, '💡 ' + hints[ctx.hints]));
        ctx.hints++;
        if (ctx.hints >= hints.length) btn.disabled = true;
      }
    } }, '💡 Dame una pista');
    if (!hints.length) btn.hidden = true;
    return h('div', null, btn, box);
  }

  function resultFor(ctx, good) { return good ? (ctx.hints > 0 || ctx.attempts > 2 ? 'meh' : 'ok') : 'bad'; }
  function explainP(ex, extra) { return h('div', null, extra ? h('p', null, extra) : null, ex.explain ? h('p', null, ex.explain) : null); }

  var BUILDERS = {
    tarjeta: function (ex, ctx, work) {
      var ans = h('div', { class: 'cardans', hidden: true }, ex.a);
      var rate = h('div', { class: 'rate', hidden: true },
        h('p', { class: 'muted small' }, '¿Cuánto te acordabas? Sé sincero: eso decide cuándo te lo vuelvo a mostrar.'),
        h('button', { class: 'primary', onclick: function () { ctx.conclude('ok', '¡Genial!', h('p', null, 'Te lo muestro de nuevo más adelante.')); } }, '😊 Lo sabía'),
        h('button', { onclick: function () { ctx.conclude('meh', 'Vamos bien', h('p', null, 'Lo repasamos pronto para afianzarlo.')); } }, '🤔 Más o menos'),
        h('button', { onclick: function () { ctx.conclude('bad', 'Está bien no acordarse', h('p', null, 'Por eso repasamos: lo vamos a ver otra vez hoy y mañana.')); } }, '😅 No me acordaba')
      );
      var show = h('button', { class: 'primary block', onclick: function () { ans.hidden = false; rate.hidden = false; show.hidden = true; } }, 'Mostrar respuesta');
      work.append(h('div', { class: 'cardq' }, ex.q), show, ans, rate);
    },

    hueco: optionsBuilder,
    predecir: optionsBuilder,
    decidir: optionsBuilder,

    ordenar: function (ex, ctx, work) {
      var tokens = ex.lines.map(function (t, i) { return { id: i, text: t }; });
      var order = shuffle(tokens);
      for (var tries = 0; tries < 6 && order.every(function (t, i) { return t.text === ex.lines[i]; }); tries++) order = shuffle(tokens);
      var pool = order.slice(), placed = [];
      var poolEl = h('div', { class: 'zone', 'data-empty': 'Ya colocaste todas las líneas' });
      var placedEl = h('div', { class: 'zone', 'data-empty': 'Tocá las líneas en el orden correcto' });
      var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
        ctx.attempts++;
        var ok = placed.every(function (t, i) { return t.text === ex.lines[i]; });
        if (ok) ctx.conclude(resultFor(ctx, true), pick(PRAISE), explainP(ex));
        else ctx.conclude('bad', pick(SOFT), h('div', null, h('p', null, 'El orden correcto es:'), codeBlock(ex.lines), explainP(ex)));
      } }, 'Comprobar');
      function draw() {
        poolEl.innerHTML = ''; placedEl.innerHTML = '';
        poolEl.classList.toggle('empty', !pool.length);
        placedEl.classList.toggle('empty', !placed.length);
        pool.forEach(function (t) { poolEl.appendChild(h('button', { class: 'tok', onclick: function () { pool.splice(pool.indexOf(t), 1); placed.push(t); draw(); } }, t.text)); });
        placed.forEach(function (t, i) { placedEl.appendChild(h('button', { class: 'tok sel', 'aria-label': 'Línea ' + (i + 1) + ': ' + t.text + '. Tocá para devolverla', onclick: function () { placed.splice(placed.indexOf(t), 1); pool.push(t); draw(); } }, t.text)); });
        check.disabled = pool.length > 0;
      }
      work.append(h('p', null, ex.prompt), h('h3', null, 'Líneas sueltas'), poolEl, h('h3', null, 'Tu programa'), placedEl, hintBlock(ctx, ex), check);
      draw();
    },

    bug: function (ex, ctx, work) {
      var selLine = null, selFix = null;
      var fixOpts = h('div', { class: 'opts', hidden: true });
      var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
        ctx.attempts++;
        var lineOk = selLine === ex.bugLine, fixOk = selFix === ex.answer;
        if (lineOk && fixOk) ctx.conclude(resultFor(ctx, true), pick(PRAISE), explainP(ex));
        else {
          var msg = !lineOk ? 'El error estaba en la línea ' + (ex.bugLine + 1) + '.' : 'Encontraste la línea, pero la corrección era otra.';
          ctx.conclude('bad', pick(SOFT), h('div', null, h('p', null, msg), h('pre', { class: 'code' }, ex.options[ex.answer]), explainP(ex)));
        }
      } }, 'Comprobar');
      var linesEl = h('div', { class: 'lines', role: 'group', 'aria-label': 'Líneas del código' });
      ex.lines.forEach(function (l, i) {
        var b = h('button', { class: 'lineb', 'aria-pressed': 'false', onclick: function () {
          selLine = i;
          Array.prototype.forEach.call(linesEl.children, function (c, k) { c.classList.toggle('sel', k === i); c.setAttribute('aria-pressed', String(k === i)); });
          fixOpts.hidden = false; update();
        } }, h('span', { class: 'n' }, String(i + 1)), h('span', null, l));
        linesEl.appendChild(b);
      });
      shuffle(ex.options.map(function (o, i) { return i; })).forEach(function (i) {
        var b = h('button', { class: 'opt', onclick: function () {
          selFix = i;
          Array.prototype.forEach.call(fixOpts.querySelectorAll('.opt'), function (c) { c.classList.toggle('sel', c === b); });
          update();
        } }, ex.options[i]);
        fixOpts.appendChild(b);
      });
      function update() { check.disabled = selLine == null || selFix == null; }
      work.append(h('p', null, ex.prompt), linesEl, h('h3', null, '¿Cómo se arregla esa línea?'), fixOpts, hintBlock(ctx, ex), check);
    },

    proyecto: function (ex, ctx, work) {
      var selFile = ex.files[0].path, selLine = null, selFix = null;
      var treeEl = h('div', { class: 'tree', role: 'group', 'aria-label': 'Archivos del proyecto' });
      var viewer = h('div');
      var note = h('p', { class: 'small muted' });
      var fixOpts = h('div', { class: 'opts', hidden: true });
      var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
        ctx.attempts++;
        var fileOk = selLine.file === ex.bug.file, lineOk = fileOk && selLine.line === ex.bug.line, fixOk = selFix === ex.answer;
        if (lineOk && fixOk) ctx.conclude(resultFor(ctx, true), pick(PRAISE), explainP(ex, 'El error estaba en ' + ex.bug.file + ', línea ' + (ex.bug.line + 1) + '.'));
        else {
          var msg = !lineOk ? 'El error estaba en ' + ex.bug.file + ', línea ' + (ex.bug.line + 1) + '.' : 'Encontraste la línea, pero la corrección era otra.';
          ctx.conclude('bad', pick(SOFT), h('div', null, h('p', null, msg), h('pre', { class: 'code' }, ex.options[ex.answer]), explainP(ex)));
        }
      } }, 'Comprobar');
      function drawTree() {
        treeEl.innerHTML = '';
        var groups = {}, order = [];
        ex.files.forEach(function (f) {
          var i = f.path.lastIndexOf('/'), dir = i < 0 ? '' : f.path.slice(0, i);
          if (!groups[dir]) { groups[dir] = []; order.push(dir); }
          groups[dir].push(f);
        });
        order.sort(function (a, b) { return a === '' ? -1 : b === '' ? 1 : a.localeCompare(b); });
        treeEl.appendChild(h('div', { class: 'tdir' }, '📁 mi-proyecto/'));
        order.forEach(function (dir) {
          if (dir) treeEl.appendChild(h('div', { class: 'tdir ind' }, '📁 ' + dir + '/'));
          groups[dir].forEach(function (f) {
            var on = f.path === selFile;
            treeEl.appendChild(h('button', { class: 'tfile ' + (dir ? 'ind2' : 'ind') + (on ? ' sel' : ''), 'aria-pressed': String(on), onclick: function () { selFile = f.path; drawTree(); drawViewer(); } }, '📄 ' + f.path.slice(f.path.lastIndexOf('/') + 1)));
          });
        });
      }
      function drawViewer() {
        viewer.innerHTML = '';
        var f = ex.files.filter(function (x) { return x.path === selFile; })[0];
        viewer.appendChild(h('div', { class: 'small muted' }, 'Viendo: ' + f.path));
        var list = h('div', { class: 'lines', role: 'group', 'aria-label': 'Líneas de ' + f.path });
        f.lines.forEach(function (l, i) {
          var on = selLine && selLine.file === f.path && selLine.line === i;
          list.appendChild(h('button', { class: 'lineb' + (on ? ' sel' : ''), 'aria-pressed': String(!!on), onclick: function () {
            selLine = { file: f.path, line: i };
            fixOpts.hidden = false; check.disabled = selFix == null;
            note.textContent = 'Marcaste la línea ' + (i + 1) + ' de ' + f.path + '.';
            drawViewer();
          } }, h('span', { class: 'n' }, String(i + 1)), h('span', null, l)));
        });
        viewer.appendChild(list);
      }
      shuffle(ex.options.map(function (o, i) { return i; })).forEach(function (i) {
        var b = h('button', { class: 'opt', onclick: function () {
          selFix = i;
          Array.prototype.forEach.call(fixOpts.querySelectorAll('.opt'), function (c) { c.classList.toggle('sel', c === b); });
          check.disabled = selLine == null;
        } }, ex.options[i]);
        fixOpts.appendChild(b);
      });
      drawTree(); drawViewer();
      work.append(h('p', null, ex.prompt), treeEl, viewer, note, h('h3', null, '¿Cómo se arregla esa línea?'), fixOpts, hintBlock(ctx, ex), check);
    },

    criterios: function (ex, ctx, work) {
      var ta = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Tu código Java' });
      ta.value = ex.starter;
      var out = h('div', { 'aria-live': 'polite' });
      var solBtn = h('button', { class: 'ghost block mt', hidden: true, onclick: function () {
        if (ctx.exam) { ctx.conclude('bad', 'Entregado', h('p', null, 'Quedó registrado como no resuelto.')); return; }
        ctx.conclude('bad', 'Mirá una solución y la practicamos de nuevo', h('div', null, h('pre', { class: 'code' }, ex.solution), h('p', null, 'Leela con calma y fijate en qué se parece y en qué se diferencia de lo tuyo.')));
      } }, ctx.exam ? 'Entregar y seguir' : 'Ver una solución');
      var run = h('button', { class: 'primary block', onclick: function () {
        ctx.attempts++;
        var code = ta.value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
        var res = ex.checks.map(function (c) { return new RegExp(c.re).test(code); });
        var all = res.every(Boolean);
        out.innerHTML = '';
        var list = h('ul', { class: 'tests' });
        ex.checks.forEach(function (c, i) { list.appendChild(h('li', { class: res[i] ? 'pass' : 'miss' }, (res[i] ? '✅ ' : '⬜ Falta: ') + c.desc)); });
        out.appendChild(list);
        if (all) { solBtn.hidden = true; ctx.conclude(resultFor(ctx, true), pick(PRAISE) + ' Cumple todos los criterios.', h('div', null, h('p', null, 'Una posible solución, para comparar:'), h('pre', { class: 'code' }, ex.solution))); }
        else if (ctx.attempts >= 2 || ctx.hints >= (ex.hints || []).length) solBtn.hidden = false;
      } }, '🔍 Revisar mi código');
      work.append(h('p', null, ex.prompt),
        h('p', { class: 'small muted' }, 'ℹ️ Java no se puede ejecutar en el navegador: tu código se revisa contra una lista de criterios. No importa el estilo, sino que tenga lo esencial.'),
        ta, hintBlock(ctx, ex), run, out, solBtn);
    },

    consulta: function (ex, ctx, work) {
      var k = sqlEngine(ex), base = M.bases[ex.base];
      var seed = base[k];
      var ta = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Tu consulta SQL' });
      ta.value = ex.starter || '';
      var out = h('div', { 'aria-live': 'polite' });
      function table(res) {
        if (!res.columns || !res.columns.length) return h('p', { class: 'muted small' }, '(sin resultados)');
        var t = h('table', { class: 'rs' });
        t.appendChild(h('tr', null, res.columns.map(function (c) { return h('th', null, c); })));
        res.rows.slice(0, 30).forEach(function (r) { t.appendChild(h('tr', null, r.map(function (v) { return h('td', null, SQLCMP.normVal(v)); }))); });
        return h('div', { class: 'rswrap' }, t, res.rows.length > 30 ? h('p', { class: 'muted small' }, '… y ' + (res.rows.length - 30) + ' fila(s) más') : null);
      }
      var run = h('button', { class: 'primary block', onclick: function () {
        run.disabled = true; run.textContent = 'Ejecutando…';
        Promise.all([runSql(k, seed, ta.value, ex.verify), runSql(k, seed, ex.solution, ex.verify)]).then(function (rs) {
          run.disabled = false; run.textContent = '▶ Ejecutar mi consulta';
          var u = rs[0], sol = rs[1];
          out.innerHTML = '';
          if (u.fatal || sol.fatal) { out.appendChild(h('div', { class: 'fb bad' }, h('h3', null, '⚠️ Algo no anda'), h('p', null, u.fatal || sol.fatal))); return; }
          ctx.attempts++;
          var cmp = SQLCMP.compare(u, sol, !!ex.ordered);
          if (!u.error) out.appendChild(table(u));
          if (cmp.ok) { solBtn.hidden = true; ctx.conclude(resultFor(ctx, true), pick(PRAISE) + ' El resultado coincide.', h('div', null, h('p', null, 'Una posible solución, para comparar:'), h('pre', { class: 'code' }, ex.solution), explainP(ex))); return; }
          out.appendChild(h('div', { class: 'fb bad' }, h('h3', null, '🔎 Todavía no'), h('p', null, cmp.msg)));
          if (ctx.attempts >= 2 || ctx.hints >= (ex.hints || []).length) solBtn.hidden = false;
        });
      } }, '▶ Ejecutar mi consulta');
      var solBtn = h('button', { class: 'ghost block mt', hidden: true, onclick: function () {
        if (ctx.exam) { ctx.conclude('bad', 'Entregado', h('p', null, 'Quedó registrado como no resuelto.')); return; }
        ctx.conclude('bad', 'Mirá una solución y la practicamos de nuevo', h('div', null, h('pre', { class: 'code' }, ex.solution), explainP(ex)));
      } }, ctx.exam ? 'Entregar y seguir' : 'Ver una solución');
      var schema = h('details', { class: 'schema' }, h('summary', null, '📋 Ver las tablas (' + base.nombre + ')'), h('pre', { class: 'code' }, base.esquema));
      work.append(h('p', null, ex.prompt),
        h('p', { class: 'small muted' }, k === 'pg' ? '🐘 PostgreSQL real, corre en tu navegador sin internet. Cada vez que ejecutás, la base vuelve a su estado original.' : '🗄️ SQL corre en tu navegador sin internet. Cada vez que ejecutás, la base vuelve a su estado original.'),
        schema, ta, hintBlock(ctx, ex), run, out, solBtn);
    },

    escribir: function (ex, ctx, work) {
      var py = isPy(ex);
      function sv(v) { var t = JSON.stringify(v); return py ? pyfy(t) : t; }
      var ta = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': py ? 'Tu código Python' : 'Tu código' });
      ta.value = ex.starter;
      var out = h('div', { 'aria-live': 'polite' });
      var run = h('button', { class: 'primary block', onclick: function () {
        run.disabled = true; run.textContent = 'Probando…';
        runCode(ex, ta.value).then(function (r) {
          run.disabled = false; run.textContent = '▶ Probar mi código';
          ctx.attempts++;
          out.innerHTML = '';
          if (r.fatal) { out.appendChild(h('div', { class: 'fb bad' }, h('h3', null, '⚠️ Algo no anda'), h('p', null, r.fatal))); revealSolBtn(); return; }
          var passAll = r.results.every(function (x) { return x.pass; });
          var list = h('ul', { class: 'tests' });
          r.results.forEach(function (x, i) {
            var t = ex.tests[i];
            var call = ex.fnName + '(' + t[0].map(sv).join(', ') + ')';
            var txt = x.pass ? '✅ ' + call + ' → ' + sv(t[1])
              : '❌ ' + call + ' → esperaba ' + sv(t[1]) + (x.err ? ', pero dio error: ' + x.err : ', pero devolvió ' + (py ? pyfy(x.got) : x.got));
            list.appendChild(h('li', { class: x.pass ? 'pass' : 'fail' }, txt));
          });
          out.appendChild(list);
          if (passAll) { solBtn.hidden = true; ctx.conclude(resultFor(ctx, true), pick(PRAISE) + ' Pasaron todas las pruebas.', h('div', null, h('p', null, 'Una posible solución, para comparar:'), h('pre', { class: 'code' }, ex.solution))); }
          else revealSolBtn();
        });
      } }, '▶ Probar mi código');
      var solBtn = h('button', { class: 'ghost block mt', hidden: true, onclick: function () {
        if (ctx.exam) { ctx.conclude('bad', 'Entregado', h('p', null, 'Quedó registrado como no resuelto.')); return; }
        ctx.conclude('bad', 'Mirá una solución y la practicamos de nuevo', h('div', null, h('pre', { class: 'code' }, ex.solution), h('p', null, 'Leela con calma: entender una solución también es aprender.')));
      } }, ctx.exam ? 'Entregar y seguir' : 'Ver una solución');
      function revealSolBtn() { if (ctx.attempts >= 2 || ctx.hints >= (ex.hints || []).length) solBtn.hidden = false; }
      work.append(h('p', null, ex.prompt), py ? h('p', { class: 'small muted' }, '🐍 Python corre en tu navegador, sin internet. La primera vez tarda un instante en arrancar.') : null, ta, hintBlock(ctx, ex), run, out, solBtn);
    }
  };

  function optionsBuilder(ex, ctx, work) {
    var sel = null;
    var list = h('div', { class: 'opts', role: 'radiogroup', 'aria-label': 'Opciones' });
    var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
      ctx.attempts++;
      if (sel === ex.answer) ctx.conclude(resultFor(ctx, true), pick(PRAISE), explainP(ex));
      else ctx.conclude('bad', pick(SOFT), explainP(ex, 'La respuesta era: ' + ex.options[ex.answer]));
    } }, 'Comprobar');
    shuffle(ex.options.map(function (o, i) { return i; })).forEach(function (i) {
      var b = h('button', { class: 'opt' + (ex.type === 'decidir' ? ' txt' : ''), role: 'radio', 'aria-checked': 'false', onclick: function () {
        sel = i;
        Array.prototype.forEach.call(list.children, function (c) { c.classList.toggle('sel', c === b); c.setAttribute('aria-checked', String(c === b)); });
        check.disabled = false;
      } }, ex.options[i]);
      list.appendChild(b);
    });
    work.append(h('p', null, ex.prompt), ex.lines ? codeBlock(ex.lines) : null, list, hintBlock(ctx, ex), check);
  }

  /* ---------- teoría ---------- */
  var lessonSub = null;
  function openLesson(sub) { lessonSub = sub; st.lessons[sub.id] = today(); save(); view = 'lesson'; render(); }
  function openSub(sub) {
    if (M.lecciones && M.lecciones[sub.id] && !st.lessons[sub.id]) { openLesson(sub); return; }
    startSession('normal', sub.id);
  }
  function renderLesson() {
    var sub = lessonSub, L = M.lecciones[sub.id];
    return h('div', null,
      h('p', { class: 'small muted' }, sub.ruta.icono + ' ' + sub.ruta.nombre + ' · ' + sub.nivel.nombre),
      h('h1', null, '📖 ' + sub.nombre),
      h('div', { class: 'card hero' }, h('p', null, L.resumen)),
      L.secciones.map(function (sec) {
        var ps = Array.isArray(sec.p) ? sec.p : [sec.p];
        return h('div', { class: 'card' },
          h('h2', null, sec.t),
          ps.map(function (t) { return h('p', null, t); }),
          sec.dibujo ? (function () { var d = h('div', { class: 'dg' }); d.innerHTML = sec.dibujo; return d; })() : null,
          sec.lista ? h('ul', { class: 'bul' }, sec.lista.map(function (t) { return h('li', null, t); })) : null,
          sec.code ? h('pre', { class: 'code' }, sec.code) : null,
          sec.nota ? h('p', { class: 'nota' }, '⚠️ ' + sec.nota) : null
        );
      }),
      L.errores && L.errores.length ? h('div', { class: 'card' }, h('h2', null, '⚠️ Errores comunes'), h('ul', { class: 'bul' }, L.errores.map(function (t) { return h('li', null, t); }))) : null,
      L.probalo ? h('div', { class: 'card' }, h('h2', null, '🧪 Probalo vos'), h('p', null, L.probalo), h('p', { class: 'small muted' }, 'Podés hacerlo en papel, en tu cabeza o en el editor de tu computadora. Después pasá a los ejercicios.')) : null,
      h('div', { class: 'card' }, h('h3', null, '💡 Para recordar'), h('p', null, L.recordar)),
      h('button', { class: 'primary block', onclick: function () { startSession('normal', sub.id); } }, '▶ Empezar los ejercicios'),
      h('button', { class: 'ghost block mt', onclick: function () { view = 'home'; render(); } }, 'Volver')
    );
  }

  /* ---------- pantallas ---------- */
  function greeting() {
    var hr = new Date().getHours();
    return hr < 6 ? '¡Buenas noches!' : hr < 13 ? '¡Buen día!' : hr < 20 ? '¡Buenas tardes!' : '¡Buenas noches!';
  }

  function gardenEmoji() {
    var stages = ['🌱', '🌿', '🍀', '🌷', '🌻', '🌳', '🍎'];
    var n = st.sessions, out = [];
    for (var i = Math.max(0, n - 28); i < n; i++) out.push(stages[i % stages.length]);
    return out.length ? out.join('') : '🌱';
  }

  function renderHome() {
    var sv = streakView();
    var due = dueCount();
    var shield = shieldAvailable();
    var el = h('div', null,
      h('h1', null, '🧠 Mente en Marcha'),
      h('p', { class: 'muted' }, greeting() + ' Un poquito por día es lo que más rinde.'),

      h('div', { class: 'card hero' },
        h('div', { class: 'row' },
          h('div', { class: 'stat' }, h('span', { class: 'big' }, '🔥 ' + sv.n), h('span', null, sv.n === 1 ? 'día seguido' : 'días seguidos')),
          h('div', { class: 'grow' }),
          h('span', { class: 'pill ' + (shield ? 'ok' : '') }, shield ? '🛡️ Escudo de descanso: listo' : '🛡️ Escudo usado (vuelve pronto)')
        ),
        h('p', { class: 'small muted' }, 'Mejor racha: ' + st.streak.best + ' · Sesiones: ' + st.sessions + '. Si un día no podés, el escudo cuida tu racha: una vez por semana.'),
        sv.risk ? h('p', { class: 'pill warn' }, 'Ayer no practicaste: hoy tu escudo cuida la racha 🛡️') : null,
        sv.lost ? h('p', { class: 'pill' }, 'La racha se reinició. ¡Empezamos otra, sin culpa! 💪') : null,
        sv.doneToday ? h('p', { class: 'pill ok' }, '✅ Hoy ya practicaste. Lo de más es un regalo.') : null,
        h('p', { class: 'small muted mt' }, 'Ruta activa: ' + (RUTAS.filter(function (r) { return r.id === st.settings.ruta; })[0] || RUTAS[0]).nombre + ' (podés cambiarla más abajo)'),
        h('button', { class: 'primary block mt', onclick: function () { startSession('normal'); } }, sv.doneToday ? '▶ Practicar un poco más' : '▶ Sesión de hoy (≈ 10 min)'),
        h('button', { class: 'block mt', onclick: function () { startSession('short'); } }, '😴 Hoy estoy cansado: sesión corta'),
        due > 0 ? h('p', { class: 'small muted' }, '🔁 Repasos pendientes: ' + due + ' (se incluyen en tu sesión)') : null
      ),

      h('div', { class: 'card' },
        h('h2', null, '🎲 Juegos para la mente'),
        h('p', { class: 'muted' }, 'Secuencias, pares, conceptos y más: unos minutos para entrenar la memoria. También suman a tu racha.'),
        h('button', { class: 'block', onclick: function () { view = 'warm'; render(); } }, 'Ver los juegos')
      ),

      h('div', { class: 'card' },
        h('h2', null, '🌱 Tu jardín'),
        h('div', { class: 'garden', 'aria-label': st.sessions + ' sesiones completadas' }, gardenEmoji()),
        h('p', { class: 'small muted' }, 'Cada sesión completada planta algo nuevo.')
      ),

      renderTree(),

      h('div', { class: 'card' },
        h('h2', null, '🏅 Insignias'),
        h('div', { class: 'badges' }, BADGES.map(function (b) {
          return h('span', { class: 'badge' + (st.badges[b.id] ? '' : ' off') }, b.ico + ' ' + b.n);
        }))
      )
    );
    return el;
  }

  function renderTree() {
    var rutaSel = RUTAS.filter(function (r) { return r.id === st.settings.ruta; })[0] || RUTAS[0];
    var chips = h('div', { class: 'chips', role: 'tablist', 'aria-label': 'Elegí tu ruta' }, RUTAS.map(function (r) {
      var on = r === rutaSel;
      return h('button', { class: 'chip' + (on ? ' on' : ''), role: 'tab', 'aria-selected': String(on), onclick: function () { st.settings.ruta = r.id; save(); render(); } }, r.icono + ' ' + r.nombre);
    }));
    var niveles = rutaSel.niveles.map(function (n, ni) {
      var open = levelUnlocked(rutaSel, ni);
      var total = 0, mastered = 0;
      n.subs.forEach(function (sub) { var l = exOfSub(sub.id); total += l.length; mastered += l.filter(function (e) { return isMastered(e.id); }).length; });
      var head = h('div', { class: 'row' },
        h('h3', { class: 'lvl grow' }, NIVEL_ICON[n.id] + ' ' + n.nombre),
        total ? h('span', { class: 'pill' }, 'Dominados ' + mastered + ' / ' + total) : null
      );
      if (!n.subs.length) return h('div', { class: 'lvlbox' }, head, h('p', { class: 'muted small' }, '🚧 Próximamente: lo vamos armando juntos.'));
      var box = h('div', { class: 'lvlbox' + (open ? '' : ' locked') }, head);
      if (!open) {
        var prevOpen = ni > 0 && levelUnlocked(rutaSel, ni - 1) && rutaSel.niveles[ni - 1].subs.length;
        box.append(h('p', { class: 'muted small' }, 'Se abre al completar el 70% del nivel anterior o aprobando su examen de ascenso.'));
        if (prevOpen) box.append(h('button', { class: 'ghost', onclick: function () { startExam(rutaSel, ni - 1); } }, '🏁 Ya sé esto: rendir el examen de «' + rutaSel.niveles[ni - 1].nombre + '»'));
      }
      var list = h('div', { class: 'subs' });
      n.subs.forEach(function (sub) {
        var ex = exOfSub(sub.id);
        var m = ex.filter(function (e) { return isMastered(e.id); }).length;
        var ok = subUnlocked(sub);
        var prev = sub.idx > 0 ? sub.nivel.subs[sub.idx - 1] : null;
        list.appendChild(h('div', { class: 'sub' + (ok ? '' : ' locked') },
          h('div', { class: 'ico' }, ok ? sub.icono : '🔒'),
          h('div', null,
            h('strong', null, sub.nombre),
            h('div', { class: 'small muted' }, ok ? sub.intro : (open && prev ? 'Completá ' + Math.min(5, exOfSub(prev.id).length) + ' ejercicios de «' + prev.nombre + '»' : sub.intro)),
            h('div', { class: 'bar', role: 'progressbar', 'aria-label': 'Dominado ' + m + ' de ' + ex.length, 'aria-valuenow': m, 'aria-valuemin': 0, 'aria-valuemax': ex.length }, h('i', { style: 'width:' + Math.round(m / ex.length * 100) + '%' })),
            h('div', { class: 'small muted' }, 'Dominados: ' + m + ' de ' + ex.length)
          ),
          h('div', { class: 'row subbtns' },
            M.lecciones && M.lecciones[sub.id] ? h('button', { class: 'ghost grow', onclick: function () { openLesson(sub); } }, st.lessons[sub.id] ? '📖 Teoría' : '📖 Leer la teoría') : null,
            h('button', { class: 'grow', disabled: !ok, onclick: function () { openSub(sub); } }, 'Practicar')
          )
        ));
      });
      box.appendChild(list);
      if (open) {
        var passed = levelPassed(rutaSel, ni);
        var nextN = rutaSel.niveles[ni + 1];
        box.append(
          h('button', { class: 'block mt' + (passed ? '' : ' primary'), onclick: function () { startExam(rutaSel, ni); } },
            passed ? '🏁 Repetir el examen de ascenso' : (nextN && nextN.subs.length ? '🏁 Examen de ascenso → ' + nextN.nombre : '🏁 Examen final de ' + n.nombre)),
          h('p', { class: 'small muted' }, passed ? '🏆 Aprobado el ' + st.passed[rutaSel.id + ':' + ni] + '.' : EXAM_LEN + ' preguntas mezcladas, sin pistas. Con ' + Math.round(EXAM_PASS * EXAM_LEN) + ' aciertos o más subís de nivel.')
        );
      }
      return box;
    });
    return h('div', { class: 'card' },
      h('h2', null, '💻 Programación'),
      h('p', { class: 'muted small' }, 'Elegí una ruta. Tu sesión de hoy practica la ruta activa; podés cambiarla cuando quieras.'),
      chips,
      h('p', { class: 'muted' }, rutaSel.desc),
      h('div', { class: 'ladder', role: 'group', 'aria-label': 'Escalera de niveles' }, rutaSel.niveles.map(function (n, ni) {
        var o = levelUnlocked(rutaSel, ni), pz = levelPassed(rutaSel, ni);
        var state = !n.subs.length ? 'Próximamente' : pz ? '🏆 Aprobado' : o ? 'En curso' : '🔒 Bloqueado';
        return h('div', { class: 'step' + (pz ? ' done' : (o && n.subs.length ? ' now' : '')) }, h('div', { class: 'si' }, NIVEL_ICON[n.id]), h('strong', null, n.nombre), h('div', { class: 'small' }, state));
      })),
      niveles,
      h('h3', { class: 'mt' }, 'Próximamente'),
      h('div', { class: 'soon' }, M.proximos.map(function (p) { return h('span', { class: 'pill' }, p.icono + ' ' + p.nombre); }))
    );
  }

  function renderExamSummary() {
    var r = S.examResult, ex = S.exam, nv = ex.ruta.niveles[ex.ni], next = ex.ruta.niveles[ex.ni + 1];
    var fresh_ = (S.summary && S.summary.badges) || [];
    return h('div', { class: 'center' },
      h('h1', null, r.pass ? '🏆 ¡Aprobaste!' : '💪 Casi'),
      h('div', { class: 'card' },
        h('p', { class: 'big' }, S.okc + ' / ' + S.answered),
        h('p', null, 'Examen de ascenso: ' + ex.ruta.nombre + ' · ' + nv.nombre),
        r.pass
          ? h('p', { class: 'pill ok' }, next && next.subs.length ? '🪜 Subiste a ' + next.nombre : '💎 Completaste el nivel final')
          : h('p', { class: 'muted' }, 'Hacen falta ' + Math.round(EXAM_PASS * S.queue.length) + ' aciertos. No pasa nada: repasá la teoría de los temas donde fallaste y volvé a intentarlo cuando quieras. Las preguntas cambian cada vez.')
      ),
      fresh_.length ? h('div', { class: 'card' }, h('h2', null, '🏅 ¡Nueva insignia!'), h('div', { class: 'badges' }, fresh_.map(function (b) { return h('span', { class: 'badge' }, b.ico + ' ' + b.n); }))) : null,
      r.pass ? null : h('button', { class: 'primary block', onclick: function () { startExam(ex.ruta, ex.ni); } }, '🔁 Reintentar el examen'),
      h('button', { class: (r.pass ? 'primary ' : 'ghost mt ') + 'block', onclick: function () { S = null; view = 'home'; render(); } }, 'Volver al inicio')
    );
  }

  function renderSummary() {
    if (S.mode === 'exam') return renderExamSummary();
    var sum = S.summary;
    var pct = S.answered ? Math.round(S.okc / S.answered * 100) : 0;
    var sv = streakView();
    var el = h('div', { class: 'center' },
      h('h1', null, sum.counted ? '🎉 ¡Sesión completa!' : 'Gracias por intentarlo'),
      h('div', { class: 'card' },
        h('p', { class: 'big' }, S.okc + ' / ' + S.answered),
        h('p', null, 'respuestas acertadas (' + pct + '%).'),
        h('p', { class: 'muted' }, pct >= 70 ? 'Muy buen trabajo. El cerebro se entrena justamente con esfuerzo así.' : 'Equivocarse es parte del entrenamiento: lo que fallaste vuelve pronto y así se fija.'),
        sum.counted ? h('p', { class: 'pill ok' }, '🔥 Racha: ' + sv.n + (sv.n === 1 ? ' día' : ' días')) : h('p', { class: 'muted small' }, 'Con 3 ejercicios o más la sesión cuenta para tu racha.'),
        sum.counted ? h('p', null, '🌱 Plantaste algo nuevo en tu jardín.') : null,
        sum.shieldMsg ? h('p', { class: 'pill warn' }, sum.shieldMsg) : null
      ),
      sum.badges.length ? h('div', { class: 'card' }, h('h2', null, '🏅 ¡Nueva insignia!'), h('div', { class: 'badges' }, sum.badges.map(function (b) { return h('span', { class: 'badge' }, b.ico + ' ' + b.n); }))) : null,
      h('button', { class: 'primary block', onclick: function () { startSession(S.mode, S.sub); } }, '▶ Una más'),
      h('button', { class: 'ghost block mt', onclick: function () { S = null; view = 'home'; render(); } }, 'Volver al inicio')
    );
    return el;
  }

  function renderProgress() {
    var days = [];
    for (var i = 13; i >= 0; i--) days.push(addDays(today(), -i));
    var max = Math.max.apply(null, days.map(function (d) { return (st.log[d] || { done: 0 }).done; }).concat([1]));
    var chart = h('div', { class: 'chart', role: 'img', 'aria-label': 'Ejercicios por día, últimos 14 días' }, days.map(function (d) {
      var n = (st.log[d] || { done: 0 }).done;
      return h('div', { class: 'col' + (n ? '' : ' zero') }, h('i', { style: 'height:' + Math.max(2, Math.round(n / max * 100)) + '%', title: d + ': ' + n }), h('span', { class: 'lab' }, d.slice(8)));
    }));
    var tot = 0, ok = 0;
    Object.keys(st.log).forEach(function (d) { tot += st.log[d].done; ok += st.log[d].ok; });
    var weak = Object.keys(st.ex).filter(function (id) { return byId[id] && st.ex[id].bad > 0; })
      .sort(function (a, b) { return st.ex[b].bad - st.ex[a].bad; }).slice(0, 5);
    return h('div', null,
      h('h1', null, '📈 Tu progreso'),
      h('div', { class: 'card' },
        h('div', { class: 'row' },
          h('div', null, h('div', { class: 'big' }, String(st.sessions)), h('div', { class: 'small muted' }, 'sesiones')),
          h('div', null, h('div', { class: 'big' }, String(totalOk())), h('div', { class: 'small muted' }, 'aciertos')),
          h('div', null, h('div', { class: 'big' }, tot ? Math.round(ok / tot * 100) + '%' : '–'), h('div', { class: 'small muted' }, 'precisión')),
          h('div', null, h('div', { class: 'big' }, String(st.streak.best)), h('div', { class: 'small muted' }, 'mejor racha'))
        )
      ),
      h('div', { class: 'card' }, h('h2', null, 'Últimos 14 días'), chart, h('p', { class: 'small muted' }, 'Cada barra son los ejercicios de ese día. Los días en blanco están bien: lo que importa es la tendencia.')),
      h('div', { class: 'card' }, h('h2', null, 'Dominio por tema'), h('ul', { class: 'list' }, SUBS.map(function (s) {
        var list = EX.filter(function (e) { return e.sub === s.id; });
        var m = list.filter(function (e) { return isMastered(e.id); }).length;
        return h('li', null, h('span', null, s.icono + ' ' + s.nombre + ' · ' + s.ruta.nombre + ' ' + s.nivel.nombre), h('strong', null, m + ' / ' + list.length));
      }))),
      h('div', { class: 'card' }, h('h2', null, 'Para repasar'),
        weak.length ? h('ul', { class: 'list' }, weak.map(function (id) { return h('li', null, h('span', null, byId[id].t || byId[id].prompt), h('span', { class: 'muted' }, st.ex[id].bad + ' fallos')); }))
          : h('p', { class: 'muted' }, 'Todavía no hay puntos débiles. ¡Excelente comienzo!'))
    );
  }

  function renderSettings() {
    var fileIn = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr', id: 'imp', onchange: function (e) {
      var f = e.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var d = JSON.parse(rd.result);
          if (!d || d.v !== 1 || typeof d.ex !== 'object') throw new Error('x');
          if (!window.confirm('Esto reemplaza tu progreso actual. ¿Continuar?')) return;
          st = Object.assign(fresh(), d); save(); applySettings(); toast('Progreso importado ✔'); render();
        } catch (err) { toast('Ese archivo no parece una copia válida.'); }
      };
      rd.readAsText(f);
    } });
    return h('div', null,
      h('h1', null, '⚙️ Ajustes'),
      h('div', { class: 'card' },
        h('h2', null, 'Lectura cómoda'),
        h('div', { class: 'row' },
          h('button', { onclick: function () { st.settings.fs = Math.max(1, st.settings.fs - 1); save(); applySettings(); render(); }, 'aria-label': 'Letra más chica' }, 'A−'),
          h('span', null, 'Tamaño de letra: ' + st.settings.fs + ' / 4'),
          h('button', { onclick: function () { st.settings.fs = Math.min(4, st.settings.fs + 1); save(); applySettings(); render(); }, 'aria-label': 'Letra más grande' }, 'A+')
        ),
        h('button', { class: 'block mt', 'aria-pressed': String(!!st.settings.contrast), onclick: function () { st.settings.contrast = !st.settings.contrast; save(); applySettings(); render(); } }, (st.settings.contrast ? '✅ ' : '⬜ ') + 'Alto contraste')
      ),
      h('div', { class: 'card' },
        h('h2', null, 'Tus datos'),
        h('p', { class: 'muted' }, 'Tu progreso se guarda solo en este dispositivo: no se sube a ningún servidor. Hacé una copia de vez en cuando (por ejemplo para mostrársela a tu médico o cambiar de celular).'),
        h('button', { class: 'block', onclick: exportData }, '⬇️ Guardar copia de mi progreso'),
        h('label', { class: 'btn block mt', for: 'imp', tabindex: '0', onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileIn.click(); } } }, '⬆️ Cargar una copia'),
        fileIn,
        h('button', { class: 'block mt danger', onclick: function () {
          if (window.confirm('Se borra TODO tu progreso en este dispositivo. ¿Seguro?')) { st = fresh(); save(); applySettings(); toast('Progreso borrado.'); view = 'home'; render(); }
        } }, '🗑️ Borrar todo el progreso')
      ),
      h('div', { class: 'card' },
        h('h2', null, 'Un consejo'),
        h('p', { class: 'muted' }, 'Esta app es un apoyo para practicar y estudiar, no reemplaza el trabajo con tu equipo de neurorrehabilitación. Si algún ejercicio te agota o frustra, usá la sesión corta o frená: descansar también es parte del entrenamiento.')
      )
    );
  }

  function exportData() {
    var blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
    var a = h('a', { href: URL.createObjectURL(blob), download: 'mente-en-marcha-' + today() + '.json' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- calentamiento cerebral (minijuegos) ---------- */
  var CAL = M.calentamiento || { mazos: [], explicar: [], procesos: [] };
  var GAMES = {
    seq: { ico: '🔴', n: 'Secuencia', mem: 'Memoria de trabajo', desc: 'Mirá una secuencia de formas y colores y repetila en el mismo orden.' },
    pares: { ico: '🃏', n: 'Pares', mem: 'Memoria visual', desc: 'Dá vuelta las cartas y encontrá las parejas.' },
    termino: { ico: '🔗', n: 'Concepto y definición', mem: 'Memoria para estudiar', desc: 'Unir cada término con su significado. Lo que olvidás vuelve pronto.' },
    explicar: { ico: '🗣️', n: 'Explicalo con tus palabras', mem: 'Comprensión y habla', desc: 'Explicá un concepto (escribiendo o dictando) y compará con un modelo.' },
    proceso: { ico: '🪜', n: 'Ordená el proceso', mem: 'Secuencias lógicas', desc: 'Poné en orden los pasos de un proceso o una línea de tiempo.' }
  };
  var GAME_ORDER = ['seq', 'pares', 'termino', 'explicar', 'proceso'];
  var W = null; // juego en curso: { queue, i, results, token, summary }

  function enabledMazos() {
    var on = CAL.mazos.filter(function (m) { return st.warm.mazos[m.id] !== false; });
    return on.length ? on : CAL.mazos;
  }
  function stopGame() { if (W) W.token++; }
  function startWarm(types) {
    W = { queue: types, i: 0, results: [], token: 0 };
    view = 'game'; render();
  }
  function todayTypes() {
    var last = st.warm.last;
    var order = shuffle(GAME_ORDER).sort(function (a, b) { return (last[a] || '').localeCompare(last[b] || ''); });
    return shuffle(order.slice(0, 3));
  }
  function endWarm() {
    if (W && W.results.length >= 1) { finishWarm(); return; }
    W = null; view = 'warm'; render();
  }
  function finishWarm() {
    var counted = W.results.length >= 1, shieldMsg = null, newBadges = [];
    if (counted) { st.sessions++; shieldMsg = bumpStreak(); newBadges = checkBadges(); save(); }
    W.summary = { counted: counted, shieldMsg: shieldMsg, badges: newBadges };
    view = 'wsummary'; render();
  }

  function renderGame() {
    if (W.i >= W.queue.length) { finishWarm(); return; }
    var type = W.queue[W.i], G = GAMES[type], token = ++W.token;
    var work = h('div', { class: 'work' });
    var fbZone = h('div', { 'aria-live': 'polite' });
    var last = W.i + 1 >= W.queue.length;
    var cont = h('button', { class: 'primary block', hidden: true, onclick: function () { W.i++; render(); } }, last ? 'Terminar ➜' : 'Siguiente juego ➜');
    var finished = false;
    var ctx = {
      alive: function () { return !!W && W.token === token && view === 'game'; },
      later: function (fn, ms) { setTimeout(function () { if (ctx.alive()) fn(); }, ms); },
      finish: function (res) {
        if (finished) return; finished = true;
        W.results.push(res);
        st.warm.total++; st.warm.last[type] = today();
        var d = st.log[today()] || (st.log[today()] = { done: 0, ok: 0 });
        d.done++; d.ok++;
        save();
        fbZone.innerHTML = '';
        fbZone.appendChild(h('div', { class: 'fb ok' }, h('h3', null, '✅ ' + res.title), res.body));
        cont.hidden = false; cont.focus();
      }
    };
    var card = h('div', { class: 'card' },
      h('div', { class: 'tag' }, G.ico + ' ' + G.n + ' · ' + G.mem),
      work
    );
    GAME_BUILD[type](work, ctx);
    var top = h('div', { class: 'topbar' },
      h('div', null,
        h('div', { class: 'small muted' }, 'Juego ' + (W.i + 1) + ' de ' + W.queue.length),
        h('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': W.queue.length, 'aria-valuenow': W.i }, h('i', { style: 'width:' + Math.round((W.i / W.queue.length) * 100) + '%' }))
      ),
      h('button', { class: 'ghost', onclick: function () { endWarm(); } }, 'Terminar por hoy')
    );
    root.innerHTML = '';
    root.append(top, card, fbZone, cont);
    window.scrollTo(0, 0);
  }

  // varias rondas dentro de un juego: build(i, box, done(good, nodo)) y finalize(stats)
  function rounds(work, ctx, total, build, finalize) {
    var i = 0, stats = { ok: 0, total: total };
    function step() {
      if (!ctx.alive()) return;
      work.innerHTML = '';
      var box = h('div');
      work.appendChild(h('p', { class: 'small muted' }, 'Parte ' + (i + 1) + ' de ' + total));
      work.appendChild(box);
      build(i, box, function (good, node) {
        if (good) stats.ok++;
        var nb = h('button', { class: 'primary block mt', onclick: function () { i++; if (i < total) step(); else { work.innerHTML = ''; work.appendChild(h('p', { class: 'cardq' }, '🎉 ¡Terminaste este juego!')); finalize(stats); } } }, i + 1 < total ? 'Seguir ➜' : 'Ver resultado ➜');
        box.append(node, nb); nb.focus();
      });
    }
    step();
  }

  /* --- Secuencia --- */
  var SEQ_K = [
    { s: '▲', n: 'rojo', bg: '#ef4444', fg: '#ffffff', f: 262 },
    { s: '■', n: 'azul', bg: '#3b82f6', fg: '#ffffff', f: 330 },
    { s: '●', n: 'verde', bg: '#22c55e', fg: '#06270f', f: 392 },
    { s: '★', n: 'amarillo', bg: '#eab308', fg: '#1a1300', f: 523 }
  ];
  var audioCtx = null;
  function beep(freq) {
    if (!st.warm.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = freq; g.gain.value = 0.08; o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.25);
    } catch (e) { /* sin sonido */ }
  }
  function gameSeq(work, ctx) {
    var ROUNDS = 4, len = st.warm.seq.len, round = 0, okc = 0, seq = [], pos = 0, replayed = false, helped = 0;
    W.debug = { get seq() { return seq; } };
    var msg = h('p', { class: 'cardq', 'aria-live': 'polite' }, '');
    var pad = h('div', { class: 'seqpad' });
    var btns = SEQ_K.map(function (k, i) {
      var b = h('button', { class: 'seqb', style: 'background:' + k.bg + ';color:' + k.fg, 'aria-label': k.n + ' ' + k.s, disabled: true, onclick: function () { tap(i); } }, k.s);
      pad.appendChild(b); return b;
    });
    function enable(on) { btns.forEach(function (b) { b.disabled = !on; }); }
    function flash(i, ms) { btns[i].classList.add('lit'); beep(SEQ_K[i].f); setTimeout(function () { btns[i].classList.remove('lit'); }, ms); }
    var go = h('button', { class: 'primary block', onclick: function () { newRound(); } }, '▶ Ver la secuencia');
    var again = h('button', { class: 'ghost block mt', hidden: true, onclick: function () { replayed = true; helped++; play(); } }, '👁 Ver otra vez (una sola vez)');
    var tools = h('div', { class: 'row mt' });
    function drawTools() {
      tools.innerHTML = '';
      tools.append(
        h('button', { class: 'ghost', 'aria-pressed': String(!!st.warm.slow), onclick: function () { st.warm.slow = !st.warm.slow; save(); drawTools(); } }, (st.warm.slow ? '🐢 Despacio' : '🐇 Normal')),
        h('button', { class: 'ghost', 'aria-pressed': String(!!st.warm.sound), onclick: function () { st.warm.sound = !st.warm.sound; save(); drawTools(); if (st.warm.sound) beep(392); } }, (st.warm.sound ? '🔊 Sonido: sí' : '🔇 Sonido: no'))
      );
    }
    function label() { return 'Ronda ' + (round + 1) + ' de ' + ROUNDS + ' · ' + len + ' elementos'; }
    function newRound() {
      seq = [];
      for (var k = 0; k < len; k++) { var v; do { v = Math.floor(Math.random() * 4); } while (k > 0 && v === seq[k - 1]); seq.push(v); }
      replayed = false; play();
    }
    function play() {
      enable(false); go.hidden = true; again.hidden = true;
      msg.textContent = 'Mirá con atención… (' + label() + ')';
      var on = st.warm.slow ? 1000 : 650, off = st.warm.slow ? 450 : 300, t = 600;
      seq.forEach(function (v) { ctx.later(function () { flash(v, on - 100); }, t); t += on + off; });
      ctx.later(function () {
        pos = 0; enable(true);
        msg.textContent = 'Ahora repetila: tocá en el mismo orden. Van 0 de ' + len + '.';
        again.hidden = replayed;
      }, t);
    }
    function tap(i) {
      if (pos >= seq.length) return;
      flash(i, 220);
      if (i === seq[pos]) {
        pos++;
        if (pos === seq.length) endRound(true); else msg.textContent = 'Ahora repetila: tocá en el mismo orden. Van ' + pos + ' de ' + len + '.';
      } else endRound(false);
    }
    function endRound(success) {
      enable(false); again.hidden = true;
      var shown = seq.map(function (v) { return SEQ_K[v].s; }).join(' ');
      if (success) { okc++; len = Math.min(9, len + 1); } else len = Math.max(2, len - 1);
      round++;
      msg.textContent = (success ? '¡Muy bien! ' : 'Casi. ') + 'La secuencia era: ' + shown;
      if (round < ROUNDS) { go.textContent = '▶ Siguiente ronda'; go.hidden = false; go.focus(); }
      else {
        st.warm.seq.len = len;
        ctx.finish({ line: 'Secuencia: ' + okc + ' de ' + ROUNDS + ' · la próxima vez empezás con ' + len + ' elementos', title: okc + ' de ' + ROUNDS + ' secuencias',
          body: h('p', null, okc >= 3 ? 'Muy bien. La próxima vez la secuencia será un poquito más larga.' : 'Está bien: la próxima vez ajusto el largo para que sea cómodo.') });
      }
    }
    work.append(h('p', { class: 'muted' }, 'Mirá las luces y repetí el orden. No hay límite de tiempo para responder.'), msg, pad, go, again, tools);
    msg.textContent = label();
    drawTools();
  }

  /* --- Pares --- */
  var EMOJIS = ['🍎', '🐶', '🚗', '🌳', '⭐', '🎈', '🍕', '🐱', '⚽', '🎸', '🌙', '🔑', '🚲', '🍋', '☂️', '🎁'];
  function gamePares(work, ctx) {
    var n = st.warm.pairs.n;
    var faces = shuffle(EMOJIS).slice(0, n);
    var cards = shuffle(faces.concat(faces)).map(function (f) { return { f: f, up: false, done: false, el: null }; });
    W.debug = { cards: cards };
    var first = null, hold = null, moves = 0, matched = 0;
    var cols = cards.length <= 6 ? 3 : 4;
    var grid = h('div', { class: 'pairgrid', style: 'grid-template-columns:repeat(' + cols + ',minmax(0,1fr))' });
    var info = h('p', { class: 'muted', 'aria-live': 'polite' }, '');
    function say() { info.textContent = 'Intentos: ' + moves + ' · Parejas encontradas: ' + matched + ' de ' + n; }
    function paint(c) {
      var i = cards.indexOf(c), face = c.up || c.done;
      c.el.textContent = face ? c.f : '❔';
      c.el.className = 'pc' + (c.done ? ' done' : c.up ? ' up' : '');
      c.el.setAttribute('aria-label', 'Carta ' + (i + 1) + (face ? ': ' + c.f : ', boca abajo'));
    }
    function clearHold() { if (!hold) return; var hh = hold; hold = null; hh.forEach(function (c) { c.up = false; paint(c); }); }
    function flip(c) {
      if (c.up || c.done) return;
      clearHold();
      c.up = true; paint(c);
      if (!first) { first = c; return; }
      moves++;
      if (first.f === c.f) {
        first.done = c.done = true; first.up = c.up = false; paint(first); paint(c); first = null; matched++;
        say();
        if (matched === n) end();
      } else {
        hold = [first, c]; first = null; say();
        var mine = hold;
        setTimeout(function () { if (hold === mine) clearHold(); }, 1400);
      }
    }
    cards.forEach(function (c) { c.el = h('button', { onclick: function () { flip(c); } }); paint(c); grid.appendChild(c.el); });
    function end() {
      var next = n;
      if (moves <= n * 2 + 1) next = Math.min(8, n + 1); else if (moves > n * 4) next = Math.max(3, n - 1);
      st.warm.pairs.n = next;
      ctx.finish({ line: 'Pares: ' + n + ' parejas en ' + moves + ' intentos', title: 'Encontraste las ' + n + ' parejas',
        body: h('p', null, 'Lo hiciste en ' + moves + ' intentos. ' + (next > n ? 'La próxima vez serán más cartas.' : next < n ? 'La próxima vez serán menos cartas, para ir cómodo.' : 'La próxima vez, el mismo tamaño.')) });
    }
    work.append(h('p', { class: 'muted' }, 'Tocá dos cartas. Si son iguales, se quedan. Si no, se dan vuelta solas (o tocá otra para seguir).'), info, grid);
    say();
  }

  /* --- Concepto y definición --- */
  function allTerms() {
    var out = [];
    enabledMazos().forEach(function (m) { m.terminos.forEach(function (t) { out.push({ id: 'cal:' + t.id, t: t.t, d: t.d, mazo: m }); }); });
    return out;
  }
  function gameTermino(work, ctx) {
    var pool = allTerms(), t0 = today();
    var seen = pool.filter(function (x) { return st.ex[x.id] && st.ex[x.id].box >= 0; });
    var q = shuffle(seen.filter(function (x) { return st.ex[x.id].due <= t0; })).slice(0, 3);
    shuffle(pool.filter(function (x) { return !st.ex[x.id] || st.ex[x.id].box < 0; })).forEach(function (x) { if (q.length < 5) q.push(x); });
    shuffle(seen).forEach(function (x) { if (q.length < 5 && q.indexOf(x) < 0) q.push(x); });
    q = shuffle(q);
    rounds(work, ctx, q.length, function (i, box, done) {
      var it = q[i], dir = Math.random() < 0.5 ? 'td' : 'dt';
      var others = shuffle(it.mazo.terminos.filter(function (x) { return 'cal:' + x.id !== it.id; })).slice(0, 3);
      var opts = shuffle([{ ok: true, txt: dir === 'td' ? it.d : it.t }].concat(others.map(function (x) { return { ok: false, txt: dir === 'td' ? x.d : x.t }; })));
      var sel = null;
      var list = h('div', { class: 'opts', role: 'radiogroup', 'aria-label': 'Opciones' });
      var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
        var good = opts[sel].ok;
        grade(it.id, good ? 'ok' : 'bad');
        list.inert = true; check.hidden = true;
        Array.prototype.forEach.call(list.children, function (b, k) { if (opts[k].ok) b.classList.add('right'); else if (k === sel) b.classList.add('wrong'); });
        save();
        done(good, h('div', { class: 'fb ' + (good ? 'ok' : 'bad') }, h('h3', null, good ? '✅ ' + pick(PRAISE) : '💪 ' + pick(SOFT)), h('p', null, h('strong', null, it.t + ': '), it.d), good ? null : h('p', { class: 'muted small' }, 'Lo vas a volver a ver pronto.')));
      } }, 'Comprobar');
      opts.forEach(function (o, k) {
        var b = h('button', { class: 'opt txt', role: 'radio', 'aria-checked': 'false', onclick: function () {
          sel = k; Array.prototype.forEach.call(list.children, function (c) { c.classList.toggle('sel', c === b); c.setAttribute('aria-checked', String(c === b)); }); check.disabled = false;
        } }, o.txt);
        list.appendChild(b);
      });
      box.append(h('p', { class: 'small muted' }, it.mazo.icono + ' ' + it.mazo.nombre),
        dir === 'td' ? h('div', { class: 'cardq' }, '¿Qué significa «' + it.t + '»?') : h('div', { class: 'cardq' }, it.d), 
        dir === 'td' ? null : h('p', { class: 'muted' }, '¿A qué término corresponde?'),
        list, check);
    }, function (stats) {
      ctx.finish({ line: 'Concepto y definición: ' + stats.ok + ' de ' + stats.total, title: stats.ok + ' de ' + stats.total + ' correctas',
        body: h('p', null, stats.ok === stats.total ? 'Todas bien. Los que acertás vuelven más espaciados.' : 'Lo que falló vuelve pronto para que se fije; así funciona la repetición espaciada.') });
    });
  }

  /* --- Explicalo con tus palabras --- */
  function gameExplicar(work, ctx) {
    var ids = enabledMazos().map(function (m) { return m.id; });
    var pool = CAL.explicar.filter(function (e) { return ids.indexOf(e.mazo) >= 0; });
    var t0 = today();
    var fresh_ = shuffle(pool.filter(function (e) { return !st.ex['cal:' + e.id] || st.ex['cal:' + e.id].box < 0; }));
    var due = shuffle(pool.filter(function (e) { var s = st.ex['cal:' + e.id]; return s && s.box >= 0 && s.due <= t0; }));
    var q = due.slice(0, 1).concat(fresh_).concat(shuffle(pool)).filter(function (e, k, a) { return a.indexOf(e) === k; }).slice(0, 2);
    rounds(work, ctx, q.length, function (i, box, done) {
      var it = q[i];
      var ta = h('textarea', { class: 'say', 'aria-label': 'Tu explicación', placeholder: 'Escribí con tus palabras… (o tocá el micrófono del teclado y dictala)' });
      var reveal = h('div', { hidden: true });
      var seeBtn = h('button', { class: 'primary block', onclick: function () {
        ta.readOnly = true; seeBtn.hidden = true; reveal.hidden = false;
      } }, 'Ya la expliqué: ver el modelo');
      var marks = it.claves.map(function () { return false; });
      var keyList = h('div', { class: 'opts', role: 'group', 'aria-label': 'Ideas clave' });
      it.claves.forEach(function (c, k) {
        var b = h('button', { class: 'opt txt', 'aria-pressed': 'false', onclick: function () {
          marks[k] = !marks[k]; b.classList.toggle('sel', marks[k]); b.setAttribute('aria-pressed', String(marks[k]));
        } }, c);
        keyList.appendChild(b);
      });
      var fin = h('button', { class: 'primary block', onclick: function () {
        var n = marks.filter(Boolean).length;
        var res = n === it.claves.length ? 'ok' : n >= 1 ? 'meh' : 'bad';
        grade('cal:' + it.id, res); save();
        reveal.hidden = true;
        done(res !== 'bad', h('div', { class: 'fb ' + (res === 'bad' ? 'bad' : 'ok') }, h('h3', null, res === 'ok' ? '✅ ¡Dijiste todo lo importante!' : res === 'meh' ? '👍 Bien, te faltó alguna idea' : '💪 Fue difícil, y está bien'), h('p', null, res === 'bad' ? 'Releé el modelo y lo repasamos pronto.' : 'Lo repasamos más adelante para que se fije.')));
      } }, 'Listo');
      reveal.append(h('div', { class: 'cardans' }, h('strong', null, 'Modelo: '), it.modelo),
        h('p', null, '¿Mencionaste estas ideas? Tocá las que sí:'), keyList, fin);
      box.append(h('p', { class: 'small muted' }, (CAL.mazos.filter(function (m) { return m.id === it.mazo; })[0] || {}).nombre || ''),
        h('div', { class: 'cardq' }, it.t),
        h('p', { class: 'muted small' }, 'No hay respuesta mala: lo importante es intentar explicarlo sin mirar. Podés escribir o dictar con el micrófono del teclado.'),
        ta, seeBtn, reveal);
    }, function (stats) {
      ctx.finish({ line: 'Explicalo con tus palabras: ' + stats.total + ' conceptos explicados', title: 'Explicaste ' + stats.total + ' conceptos',
        body: h('p', null, 'Explicar con tus palabras es de las mejores formas de estudiar: te muestra qué entendiste de verdad.') });
    });
  }

  /* --- Ordená el proceso --- */
  function gameProceso(work, ctx) {
    var ids = enabledMazos().map(function (m) { return m.id; });
    var pool = CAL.procesos.filter(function (p) { return ids.indexOf(p.mazo) >= 0; });
    if (!pool.length) pool = CAL.procesos;
    var q = shuffle(pool).slice(0, 3);
    rounds(work, ctx, q.length, function (i, box, done) {
      var it = q[i];
      var tokens = it.pasos.map(function (t, k) { return { id: k, text: t }; });
      var order = shuffle(tokens);
      for (var tries = 0; tries < 8 && order.every(function (t, k) { return t.id === k; }); tries++) order = shuffle(tokens);
      var poolArr = order.slice(), placed = [];
      var poolEl = h('div', { class: 'zone', 'data-empty': 'Ya colocaste todos los pasos' });
      var placedEl = h('div', { class: 'zone', 'data-empty': 'Tocá los pasos en el orden correcto' });
      var check = h('button', { class: 'primary block', disabled: true, onclick: function () {
        var good = placed.every(function (t, k) { return t.id === k; });
        grade('cal:' + it.id, good ? 'ok' : 'bad'); save();
        poolEl.inert = true; placedEl.inert = true; check.hidden = true;
        done(good, h('div', { class: 'fb ' + (good ? 'ok' : 'bad') }, h('h3', null, good ? '✅ ' + pick(PRAISE) : '💪 ' + pick(SOFT)),
          good ? null : h('div', null, h('p', null, 'El orden correcto es:'), h('ol', { class: 'steps' }, it.pasos.map(function (p) { return h('li', null, p); })))));
      } }, 'Comprobar');
      function draw() {
        poolEl.innerHTML = ''; placedEl.innerHTML = '';
        poolEl.classList.toggle('empty', !poolArr.length);
        placedEl.classList.toggle('empty', !placed.length);
        poolArr.forEach(function (t) { poolEl.appendChild(h('button', { class: 'tok txt', onclick: function () { poolArr.splice(poolArr.indexOf(t), 1); placed.push(t); draw(); } }, t.text)); });
        placed.forEach(function (t, k) { placedEl.appendChild(h('button', { class: 'tok txt sel', 'aria-label': 'Paso ' + (k + 1) + ': ' + t.text + '. Tocá para devolverlo', onclick: function () { placed.splice(placed.indexOf(t), 1); poolArr.push(t); draw(); } }, (k + 1) + '. ' + t.text)); });
        check.disabled = poolArr.length > 0;
      }
      draw();
      box.append(h('div', { class: 'cardq' }, it.t), h('p', { class: 'muted small' }, 'Tocá los pasos de a uno, empezando por el primero.'), placedEl, poolEl, check);
    }, function (stats) {
      ctx.finish({ line: 'Ordená el proceso: ' + stats.ok + ' de ' + stats.total + ' en orden', title: stats.ok + ' de ' + stats.total + ' en el orden correcto',
        body: h('p', null, 'Ordenar pasos entrena la secuencia lógica, clave para estudiar cualquier tema.') });
    });
  }

  var GAME_BUILD = { seq: gameSeq, pares: gamePares, termino: gameTermino, explicar: gameExplicar, proceso: gameProceso };

  function renderWarm() {
    var cards = GAME_ORDER.map(function (k) {
      var G = GAMES[k], lvl = '';
      if (k === 'seq') lvl = 'Nivel actual: ' + st.warm.seq.len + ' elementos';
      else if (k === 'pares') lvl = 'Nivel actual: ' + st.warm.pairs.n + ' parejas';
      else if (k === 'termino') { var ts = allTerms(); lvl = 'Dominados: ' + ts.filter(function (x) { return isMastered(x.id); }).length + ' de ' + ts.length; }
      else if (k === 'explicar') lvl = 'Conceptos para explicar: ' + CAL.explicar.length;
      else lvl = 'Procesos disponibles: ' + CAL.procesos.length;
      return h('div', { class: 'card' },
        h('div', { class: 'row' }, h('h2', { class: 'grow' }, G.ico + ' ' + G.n), h('span', { class: 'pill' }, G.mem)),
        h('p', { class: 'muted' }, G.desc),
        h('p', { class: 'small muted' }, lvl + (st.warm.last[k] ? ' · último: ' + st.warm.last[k] : '')),
        h('button', { class: 'block', onclick: function () { startWarm([k]); } }, '▶ Jugar')
      );
    });
    var chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Temas' }, CAL.mazos.map(function (m) {
      var on = st.warm.mazos[m.id] !== false;
      return h('button', { class: 'chip' + (on ? ' on' : ''), 'aria-pressed': String(on), onclick: function () { st.warm.mazos[m.id] = !on; save(); render(); } }, m.icono + ' ' + m.nombre);
    }));
    return h('div', null,
      h('h1', null, '🎲 Juegos para la mente'),
      h('p', { class: 'muted' }, 'Ejercicios cortos, sin tiempo límite y sin presión. Cada juego entrena un tipo distinto de memoria. Completar uno ya cuenta para tu racha.'),
      h('div', { class: 'card hero' },
        h('button', { class: 'primary block', onclick: function () { startWarm(todayTypes()); } }, '▶ Calentamiento de hoy (≈ 3 min)'),
        h('p', { class: 'small muted' }, 'Son 3 juegos distintos: elijo los que hace más tiempo que no jugás.')
      ),
      cards,
      h('div', { class: 'card' },
        h('h2', null, '📚 Temas para los juegos de estudio'),
        h('p', { class: 'muted small' }, 'Elegí de qué querés que sean los conceptos y los procesos.'),
        chips
      )
    );
  }

  function renderWarmSummary() {
    var sum = W.summary, sv = streakView();
    return h('div', { class: 'center' },
      h('h1', null, sum.counted ? '🎉 ¡Calentamiento completo!' : 'Gracias por intentarlo'),
      h('div', { class: 'card' },
        h('ul', { class: 'list', style: 'text-align:left' }, W.results.map(function (r) { return h('li', null, h('span', null, r.line)); })),
        sum.counted ? h('p', { class: 'pill ok mt' }, '🔥 Racha: ' + sv.n + (sv.n === 1 ? ' día' : ' días')) : null,
        sum.counted ? h('p', null, '🌱 Plantaste algo nuevo en tu jardín.') : null,
        sum.shieldMsg ? h('p', { class: 'pill warn' }, sum.shieldMsg) : null
      ),
      sum.badges.length ? h('div', { class: 'card' }, h('h2', null, '🏅 ¡Nueva insignia!'), h('div', { class: 'badges' }, sum.badges.map(function (b) { return h('span', { class: 'badge' }, b.ico + ' ' + b.n); }))) : null,
      h('button', { class: 'primary block', onclick: function () { startWarm(todayTypes()); } }, '▶ Otro calentamiento'),
      h('button', { class: 'ghost block mt', onclick: function () { W = null; view = 'home'; render(); } }, 'Volver al inicio')
    );
  }

  /* ---------- navegación / render ---------- */
  function renderNav() {
    navEl.innerHTML = '';
    if (view === 'session' || view === 'game') { navEl.hidden = true; return; }
    navEl.hidden = false;
    [['home', '🏠 Inicio'], ['warm', '🎲 Juegos'], ['progress', '📈 Progreso'], ['settings', '⚙️ Ajustes']].forEach(function (x) {
      navEl.appendChild(h('button', { 'aria-current': (view === x[0] || (x[0] === 'warm' && view === 'wsummary')) ? 'page' : null, onclick: function () { S = null; if (W && x[0] !== 'warm') { stopGame(); W = null; } view = x[0]; render(); } }, x[1]));
    });
  }

  function render() {
    renderNav();
    if (W && view !== 'game' && view !== 'wsummary') stopGame();
    if (view === 'session') { renderSession(); return; }
    if (view === 'game') { renderGame(); return; }
    var el = view === 'summary' ? renderSummary()
      : view === 'wsummary' ? renderWarmSummary()
      : view === 'warm' ? renderWarm()
      : view === 'lesson' ? renderLesson()
      : view === 'progress' ? renderProgress()
      : view === 'settings' ? renderSettings()
      : renderHome();
    root.innerHTML = '';
    root.appendChild(el);
    window.scrollTo(0, 0);
  }

  applySettings();
  render();

  // Gancho mínimo para pruebas automáticas
  window.__mente = { state: function () { return st; }, session: function () { return S; }, warm: function () { return W; }, byId: byId, setView: function (v) { view = v; render(); } };
})();
