// Bix the Bull: Bullsburg's coach. One short tip per screen, cheers on wins and helps after a wrong answer.
// Tips are fixed text written for kids (no AI). Seen tips are remembered in S.coach; the Bix button brings the tip back.
(function () {
  if (typeof S === 'undefined') return;
  var ES = S.lang === 'es';
  var BIX = '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
    '<path d="M30 40 C14 36 8 22 12 12 C18 22 26 26 38 30 Z" fill="#F3E3C3" stroke="#3A2416" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M90 40 C106 36 112 22 108 12 C102 22 94 26 82 30 Z" fill="#F3E3C3" stroke="#3A2416" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse cx="22" cy="52" rx="12" ry="7" transform="rotate(-20 22 52)" fill="#B9774A" stroke="#3A2416" stroke-width="3"/>' +
    '<ellipse cx="98" cy="52" rx="12" ry="7" transform="rotate(20 98 52)" fill="#B9774A" stroke="#3A2416" stroke-width="3"/>' +
    '<path d="M60 22 C84 22 96 38 96 58 C96 80 84 98 60 98 C36 98 24 80 24 58 C24 38 36 22 60 22 Z" fill="#B9774A" stroke="#3A2416" stroke-width="3"/>' +
    '<path d="M32 40 C36 22 84 22 88 40 Z" fill="#05803F" stroke="#3A2416" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M60 38 L96 40 C98 44 92 46 86 45 L60 43 Z" fill="#05803F" stroke="#3A2416" stroke-width="3" stroke-linejoin="round"/>' +
    '<circle cx="60" cy="27" r="3.5" fill="#F7C948" stroke="#3A2416" stroke-width="2"/>' +
    '<ellipse cx="46" cy="56" rx="6" ry="7" fill="#FFFFFF" stroke="#3A2416" stroke-width="2.5"/><ellipse cx="74" cy="56" rx="6" ry="7" fill="#FFFFFF" stroke="#3A2416" stroke-width="2.5"/>' +
    '<circle cx="47" cy="57.5" r="3.2" fill="#1B1208"/><circle cx="75" cy="57.5" r="3.2" fill="#1B1208"/><circle cx="48.2" cy="56" r="1.1" fill="#FFFFFF"/><circle cx="76.2" cy="56" r="1.1" fill="#FFFFFF"/>' +
    '<path d="M39 47 Q46 43 52 46" fill="none" stroke="#3A2416" stroke-width="2.5" stroke-linecap="round"/><path d="M68 46 Q74 43 81 47" fill="none" stroke="#3A2416" stroke-width="2.5" stroke-linecap="round"/>' +
    '<ellipse cx="60" cy="80" rx="22" ry="15" fill="#F3D9B5" stroke="#3A2416" stroke-width="3"/><ellipse cx="51" cy="78" rx="3" ry="4" fill="#6B4027"/><ellipse cx="69" cy="78" rx="3" ry="4" fill="#6B4027"/>' +
    '<path d="M52 87 Q60 93 68 87" fill="none" stroke="#3A2416" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="35" cy="70" r="4.5" fill="#E8907A" opacity=".55"/><circle cx="85" cy="70" r="4.5" fill="#E8907A" opacity=".55"/></svg>';
  window.TT_bix = BIX;

  var TIPS = {
    first: ['Hi, I’m Bix, your money coach! Tap the big green button to start your first lesson. It only takes a few minutes.', '¡Hola, soy Bix, tu entrenador de dinero! Toca el botón verde grande para empezar tu primera lección. Solo toma unos minutos.'],
    map: ['Welcome back! Tap the green Continue button to pick up where you left off. Each lesson you finish lights up a star.', '¡Bienvenido de nuevo! Toca el botón verde para seguir donde te quedaste. Cada lección que terminas te da estrellas.'],
    lesson: ['Read the short lesson, then answer the questions. Wrong answers are OK. Just try again!', 'Lee la lección corta y luego responde las preguntas. Equivocarse está bien. ¡Solo inténtalo otra vez!'],
    market: ['This is pretend money, so you can’t lose real cash. Tap a company, buy a few shares, then tap Next day to see what happens.', 'Este dinero es de mentira, así que no puedes perder dinero real. Toca una empresa, compra unas acciones y luego toca Next day para ver qué pasa.'],
    charts: ['Each candle is one day. Green means the price went up. Red means it went down. Tap a day to read it.', 'Cada vela es un día. Verde significa que el precio subió. Rojo significa que bajó. Toca un día para leerlo.'],
    options: ['Options are an advanced tool. Take it slow and read each box before you trade.', 'Las opciones son una herramienta avanzada. Ve despacio y lee cada recuadro antes de operar.'],
    words: ['Stuck on a word? Look it up here. Every money word in the game has a simple meaning.', '¿Una palabra difícil? Búscala aquí. Cada palabra de dinero del juego tiene un significado sencillo.'],
    wise: ['This shows how ready you are for your school’s money test. Practice until your bar passes the line!', 'Esto muestra qué tan listo estás para el examen de dinero de tu escuela. ¡Practica hasta que tu barra pase la línea!'],
    life: ['Life After 18: make grown-up choices with pretend money, like a job, rent and bills, and see how your year turns out.', 'La vida después de los 18: toma decisiones de adulto con dinero de mentira, como trabajo, renta y cuentas, y mira cómo te va en el año.']
  };
  var CHEER = [['Great job! Keep going!', '¡Buen trabajo! ¡Sigue así!'], ['You’re getting smarter with money!', '¡Cada vez sabes más de dinero!'], ['Boom! That’s how it’s done.', '¡Así se hace!']];
  var HELP = [['That’s OK! Read the choices again. Which one matches the lesson?', '¡Está bien! Lee las opciones otra vez. ¿Cuál coincide con la lección?'], ['Almost! Mistakes help your brain learn. Try another one.', '¡Casi! Los errores ayudan a tu cerebro a aprender. Prueba otra.'], ['Take your time. Think about what the lesson said.', 'Tómate tu tiempo. Piensa en lo que dijo la lección.']];
  var L = function (pair) { return ES ? pair[1] : pair[0]; };
  var seen = function () { if (!S.coach || typeof S.coach !== 'object') S.coach = {}; return S.coach; };
  var cur = 'map';

  // Bix is always on screen: one bar at the top of every screen. First visit to a screen shows the full tip;
  // after that a short line. Tapping Bix shows the full tip again.
  var SHORT = {
    lesson: ['Read each card, then answer. Mistakes are OK!', 'Lee cada tarjeta y responde. ¡Equivocarse está bien!'],
    market: ['Pick a company, buy a few shares, then tap Next day.', 'Elige una empresa, compra unas acciones y toca Next day.'],
    charts: ['Green candle: price went up. Red: it went down.', 'Vela verde: el precio subió. Roja: bajó.'],
    options: ['Advanced tool! Read each box before you trade.', '¡Herramienta avanzada! Lee cada recuadro antes de operar.'],
    words: ['Look up any money word here.', 'Busca aquí cualquier palabra de dinero.'],
    wise: ['Practice until your bar passes the line!', '¡Practica hasta que tu barra pase la línea!'],
    life: ['Make grown-up choices and see how your year goes.', 'Toma decisiones de adulto y mira cómo te va.'],
    mymap: ['Tap a glowing circle to play that stage.', 'Toca un círculo brillante para jugar esa etapa.'],
    today: ['Do one thing today to keep your streak going!', '¡Haz una cosa hoy para seguir tu racha!'],
    study: ['Review questions you missed. That’s how you remember!', 'Repasa las preguntas que fallaste. ¡Así se recuerda!'],
    missions: ['Finish missions to earn bonus XP.', 'Completa misiones para ganar XP extra.'],
    levels: ['Earn XP in lessons to reach the next level.', 'Gana XP en las lecciones para subir de nivel.'],
    how: ['Pick any track. You can switch anytime.', 'Elige cualquier ruta. Puedes cambiar cuando quieras.'],
    settings: ['Need help? Tap me anytime.', '¿Necesitas ayuda? Tócame cuando quieras.']
  };
  var bar = document.createElement('div'); bar.id = 'bixbar'; bar.className = 'coach coach-sm'; bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite');
  bar.innerHTML = '<button type="button" class="coach-face" aria-label="' + (ES ? 'Ayuda de Bix' : 'Help from Bix') + '">' + BIX + '</button><div class="coach-say"><b>Bix</b><p></p><div class="coach-acts" hidden><button type="button" class="btn sun coach-go"></button><button type="button" class="btn ghost coach-later">' + (ES ? 'Ahora no' : 'Not now') + '</button></div></div>';
  var main = document.querySelector('main.wrap'); if (main) main.prepend(bar);
  var barP = bar.querySelector('p');
  // ---------- Bix's plan: the teacher pack's 18-week order, by progress (stages cleared), not by clock ----------
  // Lessons stay the backbone; at set points Bix sends players to Life After 18, the Practice Market, Test Prep and review.
  var bixCss = document.createElement('style'); bixCss.textContent = '#bixbar .coach-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#bixbar .coach-acts[hidden]{display:none}#bixbar .coach-acts .btn{padding:8px 14px;font-size:14px;min-height:0}'; document.head.appendChild(bixCss);
  var acts = bar.querySelector('.coach-acts'), goBtn = bar.querySelector('.coach-go'), laterBtn = bar.querySelector('.coach-later'), STEP = null;
  // (inside this file L() is the language picker, so stages come from the game's TRACK and BYID lists)
  function allStages() { try { return TRACK.invest.concat(TRACK.money).map(function (id) { return BYID[id]; }).filter(Boolean); } catch (e) { return []; } }
  function stagesOf(w) { return allStages().filter(function (x) { return x.world === w; }); }
  function bossDone(w) { var b = stagesOf(w).filter(function (x) { return x.boss; })[0]; return !!(b && S.stars && S.stars[b.id]); }
  function doneIn(w) { return stagesOf(w).filter(function (x) { return S.stars && S.stars[x.id]; }).length; }
  function firstOf(w) { var f = stagesOf(w)[0]; return f && f.id; }
  function canPlay(id) { try { return !!id && !paid(id); } catch (e) { return false; } }
  function full() { return !!(S.full || S.sch); }
  function lifeRuns() { return (S.life && (S.life.runs || 1)) || 0; }
  function tests() { return (S.wt || []).length; }
  function topicTries(t) { return ((S.wq || {})[t] || []).length; }
  function marketTried() { try { var m = S.mkt; return !!(m && (Object.keys(m.hold || {}).length || (m.day || 0) > (m.startDay || 0))); } catch (e) { return false; } }
  function dueN() { try { return typeof srDue === 'function' ? srDue().length : 0; } catch (e) { return 0; } }
  function today() { try { return dayKey(); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function snoozed(id) { var z = seen().later || {}; return z[id] === today(); }
  function setTrack(t) { try { S.trk = t; save(); } catch (e) {} }
  function openLife() { if (typeof window.TT_openLife === 'function') window.TT_openLife(); }
  function openWise() { if (typeof window.TT_openWise === 'function') window.TT_openWise(); }
  // ---------- Class plan: the EPF Starter Kit (Teacher Pack) order, one world a week ----------
  // The teacher picks the week on the dashboard (S.sch.kw = 1-7). With no week set, Bix follows the kit order by progress.
  var KIT = [6, 7, 8, 9, 10, 11, 1];
  function inClass() { return !!(S.sch && S.sch.cls); }
  function kw() { var k = inClass() ? +(S.sch.kw || 0) : 0; return k >= 1 && k <= 7 ? k : 0; }
  function nextIn(w) { var s = stagesOf(w).filter(function (x) { return !(S.stars && S.stars[x.id]); })[0]; return s && s.id; }
  // Everyone follows the kit order: class students by their teacher's week, solo players (app or web) by progress.
  // Solo players skip a world they can't open yet (full game) and go to the next one they can.
  function classWorld() { if (kw()) return KIT[kw() - 1];
    for (var i = 0; i < KIT.length; i++) { var id = nextIn(KIT[i]); if (id && (inClass() || canPlay(id))) return KIT[i]; } return 0; }
  function wName(w) { try { var o = WORLDS.filter(function (x) { return x.n === w; })[0]; return o ? o.name : ''; } catch (e) { return ''; } }
  function sTitle(id) { var s = BYID[id], t = (s && s.title) || ''; return /[.?!]$/.test(t) ? t : t + '.'; }
  window.TT_classWorld = classWorld;
  // the map may have drawn before this file loaded: redraw once so Continue follows the plan
  setTimeout(function () { try { if (typeof renderMap === 'function' && document.getElementById('continue')) renderMap(); } catch (e) {} }, 0);
  window.TT_kitFirst = function () { try { var id = nextIn(KIT[0]); return id && canPlay(id) ? id : null; } catch (e) { return null; } };
  window.TT_classNext = function () { try { var w = classWorld(), id = w && nextIn(w); return id && canPlay(id) && isUnlocked(id) ? id : null; } catch (e) { return null; } };
  // students can open this week's world in order, even if the class skipped ahead of them
  var _iu = window.isUnlocked;
  if (typeof _iu === 'function') window.isUnlocked = isUnlocked = function (id) {
    if (_iu(id)) return true;
    try { var w = classWorld(), s = BYID[id]; if (!w || !s || s.world !== w) return false;
      var list = stagesOf(w), i = list.map(function (x) { return x.id; }).indexOf(id);
      return i === 0 || (i > 0 && !!(S.stars && S.stars[list[i - 1].id])); } catch (e) { return false; } };
  var PLAN = [
    { id: 'class', when: function () { var w = classWorld(), id = w && nextIn(w); return !!id && canPlay(id); },
      say: function () { var w = classWorld(), id = nextIn(w), d = doneIn(w), n = stagesOf(w).length, wk = KIT.indexOf(w) + 1, nm = wName(w), t = sTitle(id);
        var head = kw() ? ['Your class is on Week ' + wk + ': ' + nm + '. ', 'Tu clase est\u00e1 en la semana ' + wk + ': ' + nm + '. ']
                 : inClass() ? ['Your class plan, week ' + wk + ': ' + nm + '. ', 'El plan de tu clase, semana ' + wk + ': ' + nm + '. ']
                 : ['Next on your plan: ' + nm + '. ', 'Lo siguiente en tu plan: ' + nm + '. '];
        return d ? [head[0] + 'You\u2019ve done ' + d + ' of ' + n + '. Next up: ' + t, head[1] + 'Llevas ' + d + ' de ' + n + '. Sigue: ' + t]
                 : [head[0] + 'Start with ' + t + ' I\u2019ll help you the whole way!', head[1] + 'Empieza con ' + t + ' \u00a1Yo te ayudo todo el camino!']; },
      btn: function () { var w = classWorld(); return doneIn(w) ? ['Keep going', 'Seguir'] : ['Start ' + wName(w), 'Empezar']; },
      go: function () { var id = nextIn(classWorld()); if (!id) return; try { setTrack(trackOf(id)); } catch (e) {} openStage(id); } },
    { id: 'classahead', when: function () { var k = kw(), w = k && k < 7 ? KIT[k] : 0, id = w && nextIn(w); return !!(k && !nextIn(KIT[k - 1]) && id && canPlay(id) && isUnlocked(id)); },
      say: function () { var k = kw(), nm = wName(KIT[k - 1]), nx = wName(KIT[k]); return ['You finished this week\u2019s world, ' + nm + '! Want a head start on Week ' + (k + 1) + ': ' + nx + '?', '\u00a1Terminaste el mundo de esta semana, ' + nm + '! \u00bfQuieres adelantarte a la semana ' + (k + 1) + ': ' + nx + '?']; },
      btn: function () { return ['Start ' + wName(KIT[kw()]), 'Empezar']; },
      go: function () { var id = nextIn(KIT[kw()]); if (!id) return; try { setTrack(trackOf(id)); } catch (e) {} openStage(id); } },
    { id: 'start', when: function () { return !Object.keys(S.stars || {}).length; },
      say: function () { return ['Your first lesson takes about 2 minutes. Tap Start and I\u2019ll be right here to help!', 'Tu primera lecci\u00f3n toma unos 2 minutos. \u00a1Toca Empezar y yo te ayudo!']; },
      btn: ['Start lesson 1', 'Empezar la lecci\u00f3n 1'], go: function () { openStage('s1'); } },
    { id: 'review', when: function () { return Object.keys(S.stars || {}).length >= 3 && dueN() >= 8; },
      say: function () { var n = dueN(); return ['You have ' + n + ' questions ready to review. A quick review now helps you remember them on test day!', 'Tienes ' + n + ' preguntas para repasar. ¡Un repaso rápido ahora te ayuda a recordarlas el día del examen!']; },
      btn: ['Review now', 'Repasar'], go: function () { try { startReview(); } catch (e) {} } },
    { id: 'life1', when: function () { return bossDone(6) && !lifeRuns(); },
      say: function () { return ['You know how paychecks work now. Try Life After 18: pick a job and live your first month on your own, with pretend money!', 'Ya sabes cómo funciona un cheque de pago. Prueba La vida después de los 18: elige un trabajo y vive tu primer mes, ¡con dinero de mentira!']; },
      btn: ['Try Life After 18', 'Probar'], go: openLife },
    { id: 'stocks', when: function () { return (bossDone(8) || (!full() && bossDone(6))) && !doneIn(1) && canPlay(firstOf(1)); },
      say: function () { return ['Next on your path: Stock Street! Learn what a stock is and how companies grow.', 'Lo siguiente en tu camino: ¡Stock Street! Aprende qué es una acción y cómo crecen las empresas.']; },
      btn: ['Start Stock Street', 'Empezar'], go: function () { setTrack('invest'); openStage(firstOf(1)); } },
    { id: 'market', when: function () { return doneIn(1) >= 1 && !marketTried(); },
      say: function () { return ['Practice Market time! Buy a few shares with your $10,000 of pretend money, then tap Next day to see what happens.', '¡Hora del Mercado de práctica! Compra unas acciones con tus $10,000 de mentira y toca Next day para ver qué pasa.']; },
      btn: ['Open the market', 'Abrir el mercado'], go: function () { go('market'); } },
    { id: 'wise1', when: function () { return bossDone(1) && full() && !tests() && topicTries('investing') < 5; },
      say: function () { return ['Checkpoint! Practice the Saving and investing topic in Test Prep, then try your first practice test.', '¡Punto de control! Practica el tema Ahorro e inversión en la preparación para el examen y luego intenta tu primera prueba de práctica.']; },
      btn: ['Open Test Prep', 'Abrir'], go: openWise },
    { id: 'credit', when: function () { return bossDone(1) && bossDone(8) && !doneIn(9) && canPlay(firstOf(9)); },
      say: function () { return ['Back to Money Skills: Credit Canyon is next. Learn how credit cards, scores and loans really work.', 'De vuelta a Habilidades de dinero: sigue Credit Canyon. Aprende cómo funcionan las tarjetas de crédito, el puntaje y los préstamos.']; },
      btn: ['Go to Credit Canyon', 'Ir'], go: function () { setTrack('money'); openStage(firstOf(9)); } },
    { id: 'life2', when: function () { return bossDone(9) && full() && lifeRuns() < 2; },
      say: function () { return ['You beat the Debt Dragon! Play Life After 18 again and watch how credit cards and loans change your year.', '¡Venciste al Dragón de la Deuda! Juega otra vez La vida después de los 18 y mira cómo las tarjetas y préstamos cambian tu año.']; },
      btn: ['Play Life After 18', 'Jugar'], go: openLife },
    { id: 'wise2', when: function () { return bossDone(11) && full() && tests() < 2; },
      say: function () { return ['You finished Money Skills! Take a full practice test to see if you are ready for your finance test.', '¡Terminaste Habilidades de dinero! Haz una prueba de práctica completa para ver si estás listo para tu examen de finanzas.']; },
      btn: ['Take a practice test', 'Hacer la prueba'], go: openWise }
  ];
  function planStep() { if (S.teacher) return null; for (var i = 0; i < PLAN.length; i++) { var p = PLAN[i]; try { if (!snoozed(p.id) && p.when()) return p; } catch (e) {} } return null; }
  function hideActs() { STEP = null; acts.hidden = true; }
  goBtn.onclick = function () { var p = STEP; hideActs(); if (p) { try { window.TT_track && window.TT_track('bix_' + p.id); } catch (e) {} p.go(); } };
  laterBtn.onclick = function () { if (STEP) { var z = seen().later = seen().later || {}; z[STEP.id] = today(); try { save(); } catch (e) {} } hideActs(); say(homeLine()); };
  window.TT_bixPlan = function () { var p = planStep(); return p && p.id; };
  function homeLine() { var nx = document.getElementById('continue'), lab = nx ? nx.textContent.replace(/^[^:]*:\s*/, '').trim().replace(/[?¿]+$/, '') : '';
    return lab ? T2('Ready for ' + lab + '? Tap the green button!', '¿Listo para ' + lab + '? ¡Toca el botón verde!') : T2('Pick a track below and let’s go!', '¡Elige una ruta abajo y vamos!'); }
  function say(t) { if (barP.textContent !== t) { barP.textContent = t; bar.classList.remove('bix-pop'); void bar.offsetWidth; bar.classList.add('bix-pop'); } }
  function show(id, force) {
    cur = id;
    var long = TIPS[id] && (force || !seen()[id]);
    if (long) { hideActs(); say(L(TIPS[id])); seen()[id] = 1; try { save(); } catch (e) {} return; }
    if (id === 'map' || id === 'first') { var p = planStep(); if (p) { STEP = p; goBtn.textContent = L(typeof p.btn === 'function' ? p.btn() : p.btn); acts.hidden = false; return say(L(p.say())); } hideActs(); return say(homeLine()); }
    hideActs(); say(SHORT[id] ? L(SHORT[id]) : homeLine());
  }
  bar.querySelector('.coach-face').onclick = function () { if (TIPS[cur]) say(L(TIPS[cur])); else if (SHORT[cur]) say(L(SHORT[cur])); };
  var T2 = function (en, es) { return ES ? es : en; };
  function mapId() { return Object.keys(S.stars || {}).length ? 'map' : 'first'; }
  window.TT_coach = show;

  // hook the screens
  var _go = window.go || go;
  window.go = go = function (tab, keep) { var r = _go.apply(this, arguments); if (!keep) setTimeout(function () { if (tab !== 'map') return show(tab); homeOrMap(); }, 30); return r; };
  document.querySelectorAll('.tab').forEach(function (t) { t.onclick = function () { go(t.dataset.tab); }; });
  function homeOrMap() { var c = document.body.classList; if (c.contains('sheetview') || c.contains('focus')) return; show(c.contains('mapview') ? 'mymap' : mapId()); }
  var _show = showMap; window.showMap = showMap = function () { var r = _show.apply(this, arguments); setTimeout(homeOrMap, 30); return r; };
  var _open = openStage; window.openStage = openStage = function (id) { var r = _open.apply(this, arguments); setTimeout(function () { if (document.body.classList.contains('focus')) show('lesson'); }, 30); return r; };
  ['TT_openWise', 'TT_openLife'].forEach(function (k, i) { var f = window[k]; if (typeof f !== 'function') return;
    window[k] = function () { var r = f.apply(this, arguments); setTimeout(function () { show(i ? 'life' : 'wise'); }, 30); return r; }; });

  // cheer and help inside quizzes: add a line from Bix to the answer box
  var mo = new MutationObserver(function () {
    var w = document.getElementById('why'); if (!w) return; var box = w.querySelector('.why'); if (!box || box.querySelector('.coach-line')) return;
    var ok = box.classList.contains('ok'), pick = (ok ? CHEER : HELP)[Math.floor(Math.random() * 3)];
    var line = document.createElement('div'); line.className = 'coach-line'; line.innerHTML = '<span class="coach-mini">' + BIX + '</span><span>' + L(pick) + '</span>';
    box.appendChild(line);
  });
  var stage = document.getElementById('stage'); if (stage) mo.observe(stage, { childList: true, subtree: true });

  // ---------- Home: only Bix, Continue and the 4 tracks. Everything else lives in the ☰ menu ----------
  var T2 = function (en, es) { return ES ? es : en; };
  var SHEETS = { today: ['☀️', 'Today: daily goal & quiz', 'Hoy: meta diaria y quiz'], missions: ['🏅', 'Missions', 'Misiones'], levels: ['⭐', 'Player levels', 'Niveles'],
    how: ['ℹ️', 'How Bullsburg works', 'Cómo funciona Bullsburg'], settings: ['⚙️', 'Settings & more', 'Ajustes y más'] };
  var built = false, slot, keep = {}, sheet, sheetBody, sheetTitle, curSheet = null;
  function closeMenu() { document.body.classList.remove('menu-open'); var mb = document.getElementById('menu-btn'); if (mb) mb.setAttribute('aria-expanded', 'false'); }
  function showSheet(id) {
    if (id === 'study') { closeMenu(); var r = openStudy(); show('study'); return r; }
    var el = keep[id]; if (!el) return; closeMenu();
    if (TAB !== 'map' || document.getElementById('map-home').hidden) go('map');
    mapView(false); curSheet = id;
    park(); sheetBody.appendChild(el); el.hidden = false; if (el.tagName === 'DETAILS') el.open = true;
    sheetTitle.textContent = T2(SHEETS[id][1], SHEETS[id][2]);
    document.body.classList.add('sheetview'); show(id); window.scrollTo(0, 0); }
  function park() { var h = document.getElementById('sheet-hold'); while (sheetBody && sheetBody.firstChild) { var c = sheetBody.firstChild; if (h && c.nodeType === 1 && !c.matches('details.how')) h.appendChild(c); else c.remove(); } }
  function closeSheet() { var was = document.body.classList.contains('sheetview'); document.body.classList.remove('sheetview'); curSheet = null; park(); if (was && !document.body.classList.contains('mapview')) show(mapId()); }
  window.TT_sheet = showSheet;
  function buildHome() {
    var mh = document.querySelector('#map-home .map-head'), grid = document.querySelector('#map-home .map-grid'), worlds = document.getElementById('worlds');
    if (!mh || !grid || !worlds) return;
    if (!built) { built = true; document.body.classList.add('hacc-on');
      slot = document.createElement('div'); slot.id = 'trk-slot'; mh.after(slot);
      var home = document.getElementById('map-home');
      var mp = document.createElement('div'); mp.id = 'map-page';
      mp.innerHTML = '<div class="mp-top"><button type="button" class="btn ghost" id="mp-back">' + T2('← Home', '← Inicio') + '</button><h2>' + T2('My map', 'Mi mapa') + '</h2></div>';
      mp.appendChild(worlds); home.appendChild(mp);
      mp.querySelector('#mp-back').onclick = function () { mapView(false); window.scrollTo(0, 0); };
      sheet = document.createElement('div'); sheet.id = 'sheet-page';
      sheet.innerHTML = '<div class="mp-top"><button type="button" class="btn ghost" id="sh-back">' + T2('← Home', '← Inicio') + '</button><h2 id="sh-title"></h2></div><div id="sh-body"></div>';
      home.appendChild(sheet); sheetBody = sheet.querySelector('#sh-body'); sheetTitle = sheet.querySelector('#sh-title');
      sheet.querySelector('#sh-back').onclick = function () { closeSheet(); window.scrollTo(0, 0); };
      var cards = grid.querySelectorAll('.side > .card:not(#today-card)');
      keep.today = document.getElementById('today-card'); keep.missions = cards[0]; keep.levels = cards[1];
      var fm = document.querySelector('footer .foot-more'); if (fm) { keep.settings = fm; fm.open = true; }
      var hold = document.createElement('div'); hold.id = 'sheet-hold'; hold.hidden = true; home.appendChild(hold);
      ['today', 'missions', 'levels', 'settings'].forEach(function (k) { if (keep[k]) hold.appendChild(keep[k]); });
      grid.hidden = true;
      // menu items under the tabs
      var nav = document.getElementById('main-nav');
      if (nav) { var hr = document.createElement('div'); hr.className = 'm-sep'; hr.setAttribute('role', 'presentation'); nav.appendChild(hr);
        [['today'], ['study', '📚', 'Study Hall', 'Sala de estudio'], ['missions'], ['levels'], ['how'], ['settings']].forEach(function (x) {
          var id = x[0], d = SHEETS[id] || [x[1], x[2], x[3]], b = document.createElement('button'); b.type = 'button'; b.className = 'mitem'; b.dataset.sheet = id;
          b.innerHTML = '<span class="mi-ic" aria-hidden="true">' + d[0] + '</span><span>' + T2(d[1], d[2]) + '</span>';
          b.onclick = function (e) { e.stopPropagation(); showSheet(id); }; nav.appendChild(b); }); } }
    // each render: the tracks go on top; the explainer is kept for its menu page
    var trk = worlds.querySelector('.tracks'); if (trk) { slot.innerHTML = ''; slot.appendChild(trk); }
    if (trk) trk.querySelectorAll('[data-trk="invest"],[data-trk="money"]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(function () { closeSheet(); mapView(true); window.scrollTo(0, 0); }, 0); }); });
    mapView(document.body.classList.contains('mapview'));
    var how = worlds.querySelector('details.how'); if (how) { how.open = true; keep.how = how; if (curSheet === 'how') { park(); sheetBody.appendChild(how); } else how.remove(); }
    var any = Object.keys(S.stars || {}).length;
    document.querySelectorAll('#main-nav .mitem').forEach(function (b) { var id = b.dataset.sheet;
      b.hidden = (id === 'study' && !any) || ((id === 'missions' || id === 'levels') && !any); });
  }
  function mapView(on) { document.body.classList.toggle('mapview', !!on); if (on) closeSheet();
    document.querySelectorAll('nav.tabs .tab[data-tab="map"]').forEach(function (t) { var isMap = t.classList.contains('mapbtn'); if (TAB === 'map') t.setAttribute('aria-selected', String(isMap === !!on)); });
    show(on ? 'mymap' : mapId()); }
  window.TT_mapView = mapView;
  document.querySelectorAll('nav.tabs .tab').forEach(function (t) { t.onclick = function () { var mv = t.classList.contains('mapbtn'); if (t.dataset.tab === 'map' && !mv) return goHome(); closeSheet(); go(t.dataset.tab); if (t.dataset.tab === 'map') { mapView(mv); window.scrollTo(0, 0); } else mapView(false); }; });
  function goHome() { closeMenu(); closeSheet(); document.body.classList.remove('mapview'); go('map'); mapView(false); window.scrollTo(0, 0); }
  window.TT_home = goHome;
  document.querySelectorAll('a.logo').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); goHome(); }; });
  var _sm2 = showMap; window.showMap = showMap = function () { var keepMap = document.body.classList.contains('mapview') && arguments[0] === 'map'; var r = _sm2.apply(this, arguments); closeSheet(); if (!keepMap) { document.body.classList.remove('mapview'); mapView(false); } return r; };
  var _rm = renderMap; window.renderMap = renderMap = function () { var r = _rm.apply(this, arguments); try { buildHome(); } catch (e) {} return r; };
  try { buildHome(); } catch (e) {}

  // Bix also greets new players in the welcome box
  function greet() { var t = document.getElementById('pw-title'); if (!t || t.dataset.bix || !/2-minute|2 minutos/.test(t.textContent)) return; t.dataset.bix = '1';
    var f = document.createElement('div'); f.className = 'coach-hello'; f.innerHTML = '<span class="coach-mini" style="width:46px;height:46px">' + BIX + '</span><span>' + (ES ? '¡Hola! Soy Bix. ¡Vamos a aprender juntos!' : 'Hi! I’m Bix. Let’s learn together!') + '</span>';
    var eb = t.previousElementSibling; (eb || t).before(f); }
  greet(); setTimeout(greet, 400);
  setTimeout(function () { var v = location.hash.replace('#', ''); show(v && v !== 'map' && TIPS[v] ? v : mapId()); }, 60);
})();
