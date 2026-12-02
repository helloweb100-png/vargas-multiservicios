/* Vargas Multiservicios · script.js
   «El plano vivo del hogar». Todo con respaldo: si algo falla, el contenido se ve completo. */
(function () {
  'use strict';

  /* ---- Único lugar donde vive el número de WhatsApp ---- */
  var WHATSAPP_NUMBER = '526692471881';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer:fine)').matches;
  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var easeIO = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var vw = function () { return window.innerWidth; };
  var vh = function () { return window.innerHeight; };

  function tween(dur, fn, done, ease) {
    var t0 = performance.now(), e = ease || function (t) { return t; };
    (function step(now) {
      var p = clamp((now - t0) / dur);
      fn(e(p));
      if (p < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
  }

  /* ---------- Mensajes de WhatsApp ---------- */
  var MSG = {
    general: 'Hola Vargas Multiservicios, quiero información.',
    info: 'Hola Vargas Multiservicios, quiero información.',
    visita: 'Hola Vargas Multiservicios, quiero agendar una visita para mi casa.',
    plomeria: 'Hola Vargas Multiservicios, necesito ayuda con la plomería de mi casa.',
    electrica: 'Hola Vargas Multiservicios, quiero revisar mi instalación eléctrica.',
    hidro: 'Hola Vargas Multiservicios, quiero información sobre un sistema hidroneumático para mi casa.',
    galeria: 'Hola Vargas Multiservicios, vi sus trabajos y quiero dejar mi casa en orden.',
    tablero: 'Hola Vargas Multiservicios, quiero revisar o cambiar mi centro de carga.',
    metodo: 'Hola Vargas Multiservicios, quiero empezar hoy. Les cuento qué pasa en mi casa.',
    urgencia: 'Hola Vargas Multiservicios, tengo una urgencia en mi casa y necesito ayuda ahora.',
    duda: 'Hola Vargas Multiservicios, tengo una duda y me gustaría que me ayuden.'
  };
  function waUrl(text) { return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text); }
  function wireWA(scope) {
    $$('[data-wa],[data-wa-text]', scope).forEach(function (a) {
      if (!WHATSAPP_NUMBER) { a.hidden = true; return; }
      var text = a.getAttribute('data-wa-text') || MSG[a.getAttribute('data-wa')] || MSG.general;
      a.href = waUrl(text);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  wireWA();
  if (!WHATSAPP_NUMBER) {
    var wa0 = $('#wa-float'); if (wa0) wa0.hidden = true;
    var li = $('[data-wa-item]'); if (li) li.hidden = true;
    var snd = $('#f-send'); if (snd) snd.hidden = true;
    var nw = $('#f-nowa'); if (nw) nw.hidden = false;
  }

  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2800);
  }

  /* ---------- Cargador ---------- */
  var loaderDone = false;
  function startHero() {
    if (root.classList.contains('hero-in')) return;
    if (window.anime && !rm) {
      root.classList.add('anime-on');
      try {
        window.anime({ targets: '.hl__in', translateY: ['112%', '0%'], duration: 900, delay: window.anime.stagger(90), easing: 'easeOutExpo' });
        window.anime({ targets: '.hero-rise', opacity: [0, 1], translateY: [24, 0], duration: 800, delay: window.anime.stagger(90, { start: 350 }), easing: 'easeOutCubic' });
      } catch (e) { root.classList.remove('anime-on'); }
      setTimeout(function () { root.classList.add('hero-in'); }, 1600);
    } else {
      root.classList.add('hero-in');
    }
  }
  function initLoader() {
    var L = $('#loader');
    if (!L) { startHero(); return; }
    var arc = $('#loader-arc'), pct = $('#loader-pct'), lab = $('#loader-label'), ticksG = $('#loader-ticks');
    var C = 2 * Math.PI * 92, ticks = [];
    var NS = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 60; i++) {
      var a = i / 60 * Math.PI * 2 - Math.PI / 2, r1 = i % 5 === 0 ? 104 : 108, r2 = 114;
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', 120 + Math.cos(a) * r1); ln.setAttribute('y1', 120 + Math.sin(a) * r1);
      ln.setAttribute('x2', 120 + Math.cos(a) * r2); ln.setAttribute('y2', 120 + Math.sin(a) * r2);
      ticksG.appendChild(ln); ticks.push(ln);
    }
    function render(v) {
      arc.style.strokeDashoffset = C * (1 - v / 100);
      var n = Math.round(v);
      pct.textContent = ('00' + n).slice(-3).replace(/^0+(?=\d{2})/, function (m) { return m; }) + '%';
      var lit = Math.floor(v / 100 * 60);
      for (var k = 0; k < 60; k++) ticks[k].classList.toggle('on', k < lit);
    }
    function open() {
      if (loaderDone) return; loaderDone = true;
      if (rm) {
        L.classList.add('is-fade');
        setTimeout(function () { L.classList.add('is-gone'); startHero(); }, 220);
        return;
      }
      L.classList.add('is-open');
      setTimeout(startHero, 200);
      setTimeout(function () { L.classList.add('is-gone'); }, 620);
    }
    function finish() {
      if (loaderDone) return;
      render(100); lab.textContent = 'ENERGIZADO'; L.classList.add('is-flash');
      setTimeout(open, 150);
    }
    render(0);
    if (rm) { render(100); lab.textContent = 'ENERGIZADO'; setTimeout(open, 250); return; }
    if (window.anime) {
      var o = { v: 0 };
      try {
        window.anime({ targets: o, v: 100, duration: 1700, easing: 'easeInOutQuad', update: function () { render(o.v); }, complete: finish });
      } catch (e) { tween(1700, function (p) { render(p * 100); }, finish, easeIO); }
    } else {
      tween(1700, function (p) { render(p * 100); }, finish, easeIO);
    }
    setTimeout(function () { if (!loaderDone) { render(100); lab.textContent = 'ENERGIZADO'; open(); } }, 2200);
    setTimeout(startHero, 3200);
  }

  /* ---------- Revelados a prueba de fallos ---------- */
  var revealItems = [];
  function show(el) {
    if (el.classList.contains('is-in')) return;
    var d = el.getAttribute('data-d'); if (d) el.style.setProperty('--d', d + 'ms');
    el.classList.add('is-in');
  }
  function revealVisible() {
    var h = vh();
    revealItems.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < h * .94 && r.bottom > 0) show(el);
    });
  }
  function initReveal() {
    revealItems = $$('[data-reveal],.panels__div,.plist li');
    if (rm || !('IntersectionObserver' in window)) { revealItems.forEach(show); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
    setTimeout(revealVisible, 2000);
    setTimeout(function () { revealItems.forEach(show); }, 4500);
  }

  /* ---------- Scroll global ---------- */
  var dirty = true, lastY = window.scrollY, SV = 0, hdrLastY = 0;
  var sections = [];
  function onScroll() { dirty = true; }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { dirty = true; setupPins(); buildSteps(); initFlowSize(); });
  window.addEventListener('load', function () { setupPins(); buildSteps(); dirty = true; });

  /* ---------- Cabecera, progreso, riel ---------- */
  var hdr = $('#hdr'), bar = $('#progress-bar'), railDrop = $('#rail-drop');
  var railLinks = $$('#rail a'), navLinks = $$('.nav a'), navLine = $('.nav__line');
  function updateChrome() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - vh();
    var p = h > 0 ? clamp(y / h) : 0;
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    if (railDrop) railDrop.style.setProperty('--rt', (p * 100) + '%');
    if (hdr && !root.classList.contains('menu-open')) {
      var dy = y - hdrLastY;
      if (y > 220 && dy > 6) hdr.classList.add('is-hidden');
      else if (dy < -6 || y <= 220) hdr.classList.remove('is-hidden');
      hdrLastY = y;
    }
    // sección bajo la cabecera
    var probe = 40, cur = null, curLight = false;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { cur = sections[i]; break; }
    }
    if (cur) {
      curLight = cur.getAttribute('data-theme') === 'light';
      if (hdr) hdr.classList.toggle('is-light', curLight);
    }
    // sección activa para riel / nav (centro de la ventana)
    var mid = vh() * .45, act = null;
    $$('main section[id]').forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) act = s.id;
    });
    railLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-s') === act); });
    var activeNav = null;
    navLinks.forEach(function (a) { var on = a.getAttribute('href') === '#' + act; if (on) activeNav = a; });
    if (navLine) {
      if (activeNav) {
        navLine.style.setProperty('--lx', activeNav.offsetLeft + 'px');
        navLine.style.setProperty('--lw', activeNav.offsetWidth + 'px');
        navLine.style.opacity = 1;
      } else navLine.style.opacity = 0;
    }
  }
  function initMenu() {
    var b = $('#burger'), m = $('#menu'); if (!b || !m) return;
    function set(open) {
      root.classList.toggle('menu-open', open);
      b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      m.setAttribute('aria-hidden', !open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && hdr) hdr.classList.remove('is-hidden');
    }
    b.addEventListener('click', function () { set(!root.classList.contains('menu-open')); });
    $$('a', m).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) { set(false); b.focus(); } });
    window.addEventListener('resize', function () { if (vw() >= 1100) set(false); });
  }

  /* ---------- Cursor y botones magnéticos ---------- */
  function initCursor() {
    if (!fine || rm) return;
    var c = $('#cursor'); if (!c) return;
    var x = -100, y = -100, cx = -100, cy = -100;
    document.addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; c.classList.add('on'); });
    document.addEventListener('pointerleave', function () { c.classList.remove('on'); });
    document.addEventListener('pointerover', function (e) {
      c.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,summary,label,input,textarea')));
    });
    (function loop() {
      cx = lerp(cx, x, .18); cy = lerp(cy, y, .18);
      c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
      requestAnimationFrame(loop);
    })();
    $$('.btn--mag').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) / r.width * 16, dy = (e.clientY - r.top - r.height / 2) / r.height * 16;
        b.style.transform = 'translate(' + clamp(dx, -8, 8) + 'px,' + clamp(dy, -8, 8) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- HERO: canvas de tuberías y corriente ---------- */
  var flowAPI = null;
  function initFlowSize() { if (flowAPI) flowAPI.resize(); }
  function initFlow() {
    var hero = $('#inicio'), cv = $('#flujo'); if (!hero || !cv) return;
    var ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
    var W = 0, H = 0, dpr = 1, T = { x: 0, y: 0, r: 100 };
    var pipes = [], traces = [], nodes = [], parts = [], pulses = [], sparks = [], waves = [];
    var speed = 1, visible = true, running = false, nextSpark = 0, mouse = { x: -999, y: -999 };
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function rounded(pts, r) {
      var out = [pts[0]];
      for (var i = 1; i < pts.length - 1; i++) {
        var p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
        var d1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1, d2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1;
        var rr = Math.min(r, d1 / 2, d2 / 2);
        var a = [p1[0] + (p0[0] - p1[0]) * rr / d1, p1[1] + (p0[1] - p1[1]) * rr / d1];
        var b = [p1[0] + (p2[0] - p1[0]) * rr / d2, p1[1] + (p2[1] - p1[1]) * rr / d2];
        for (var s = 0; s <= 6; s++) {
          var t = s / 6, u = 1 - t;
          out.push([u * u * a[0] + 2 * u * t * p1[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p1[1] + t * t * b[1]]);
        }
      }
      out.push(pts[pts.length - 1]); return out;
    }
    function mk(pts) {
      var cum = [0];
      for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      var p2 = new Path2D(); p2.moveTo(pts[0][0], pts[0][1]);
      for (var j = 1; j < pts.length; j++) p2.lineTo(pts[j][0], pts[j][1]);
      return { pts: pts, cum: cum, len: cum[cum.length - 1] || 1, path: p2 };
    }
    function at(p, d) {
      var cum = p.cum, lo = 0, hi = cum.length - 1;
      d = clamp(d, 0, p.len);
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (cum[m] < d) lo = m; else hi = m; }
      var seg = cum[hi] - cum[lo] || 1, t = (d - cum[lo]) / seg;
      return [p.pts[lo][0] + (p.pts[hi][0] - p.pts[lo][0]) * t, p.pts[lo][1] + (p.pts[hi][1] - p.pts[lo][1]) * t];
    }
    function build() {
      seed = 7;
      W = hero.clientWidth; H = hero.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var desk = W >= 1000, mob = W < 700;
      T = desk ? { x: W * .74, y: H * .46, r: Math.min(W, H) * .2 } : { x: W * .62, y: H * .26, r: Math.min(W, H) * .14 };
      pipes = []; traces = []; nodes = []; parts = []; pulses = [];
      var n = mob ? 6 : 9, i;
      for (i = 0; i < n; i++) {
        var pts, corners = [];
        if (i % 2 === 0) {
          var y0 = H * (.1 + i / n * .8), xa = W * (.1 + rnd() * .3), ya = T.y + (rnd() - .5) * T.r * 1.5;
          pts = [[0, y0], [xa, y0], [xa, ya], [T.x - T.r * (.55 + rnd() * .25), ya]];
        } else {
          var x0 = W * (.08 + rnd() * .75), yb = H * (.62 + rnd() * .28), xb = T.x + (rnd() - .5) * T.r * 1.3;
          pts = [[x0, H], [x0, yb], [xb, yb], [xb, T.y + T.r * .65]];
        }
        corners = [pts[1], pts[2], pts[3]];
        corners.forEach(function (c) { nodes.push({ x: c[0], y: c[1], ph: rnd(), valve: rnd() > .7 }); });
        pipes.push(mk(rounded(pts, 14)));
      }
      var tn = mob ? 4 : 6;
      for (i = 0; i < tn; i++) {
        var yy = H * (.08 + i * .075), xa2 = T.x + T.r * (.9 + rnd() * 1.4), y2 = T.y - T.r * (.2 + i * .1);
        var tp = [[W, yy], [Math.min(W - 10, xa2), yy], [Math.min(W - 10, xa2), y2], [T.x + T.r * (.55 + i * .03), y2]];
        traces.push(mk(tp));
        pulses.push({ p: traces[i], d: rnd() * traces[i].len, v: 220 + rnd() * 140 });
        if (!mob) pulses.push({ p: traces[i], d: rnd() * traces[i].len, v: 220 + rnd() * 140 });
      }
      var pc = mob ? 28 : 56;
      for (i = 0; i < pc; i++) {
        var pp = pipes[Math.floor(rnd() * pipes.length)];
        parts.push({ p: pp, d: rnd() * pp.len, v: 60 + rnd() * 80, s: 2 + rnd(), near: false });
      }
    }
    function jag(a, b) {
      var pts = [], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      for (var k = 0; k <= 7; k++) {
        var t = k / 7, off = (k === 0 || k === 7) ? 0 : (Math.random() - .5) * 28;
        pts.push([a[0] + dx * t + nx * off, a[1] + dy * t + ny * off]);
      }
      return pts;
    }
    function addSpark(a, b) { sparks.push({ pts: jag(a, b), t0: performance.now(), dur: 140 }); hero.classList.add('flash'); setTimeout(function () { hero.classList.remove('flash'); }, 120); }
    var last = 0;
    function draw(now, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      var i, p;
      pipes.forEach(function (pi) {
        ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(60,200,255,.09)'; ctx.stroke(pi.path);
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(60,200,255,.35)'; ctx.stroke(pi.path);
      });
      ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,184,28,.35)';
      traces.forEach(function (t) { ctx.stroke(t.path); });
      // nodos
      nodes.forEach(function (n) {
        var ph = ((now * .0006) + n.ph) % 1;
        ctx.strokeStyle = 'rgba(60,200,255,' + (.7 * (1 - ph)) + ')'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(n.x, n.y, 6 + ph * 12, 0, 6.283); ctx.stroke();
        ctx.fillStyle = 'rgba(7,26,63,.9)'; ctx.strokeStyle = n.valve ? '#FFB81C' : '#3CC8FF'; ctx.lineWidth = 1.4;
        if (n.valve) { ctx.beginPath(); ctx.arc(n.x, n.y, 5, 0, 6.283); ctx.fill(); ctx.stroke(); }
        else { ctx.fillRect(n.x - 3, n.y - 3, 6, 6); ctx.strokeRect(n.x - 3, n.y - 3, 6, 6); }
      });
      // partículas
      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < parts.length; i++) {
        p = parts[i];
        var pos = at(p.p, p.d), dd = Math.hypot(pos[0] - mouse.x, pos[1] - mouse.y), near = dd < 160;
        p.d += p.v * dt * speed * (near ? 1.8 : 1);
        if (p.d > p.p.len) { p.d = 0; p.p = pipes[Math.floor(Math.random() * pipes.length)]; }
        if (near) { ctx.fillStyle = 'rgba(60,200,255,.28)'; ctx.beginPath(); ctx.arc(pos[0], pos[1], p.s * 3.2, 0, 6.283); ctx.fill(); }
        ctx.fillStyle = '#3CC8FF'; ctx.beginPath(); ctx.arc(pos[0], pos[1], p.s, 0, 6.283); ctx.fill();
      }
      // pulsos eléctricos
      ctx.lineWidth = 2;
      pulses.forEach(function (pu) {
        pu.d += pu.v * dt * speed;
        if (pu.d - 40 > pu.p.len) pu.d = 0;
        for (var k = 0; k < 6; k++) {
          var a = at(pu.p, pu.d - k * 7), b = at(pu.p, pu.d - (k + 1) * 7);
          ctx.strokeStyle = 'rgba(255,200,60,' + (.95 * (1 - k / 6)) + ')';
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
      });
      ctx.globalCompositeOperation = 'source-over';
      // chispas
      if (now > nextSpark && nodes.length > 1 && !rm) {
        var A = nodes[Math.floor(Math.random() * nodes.length)], B = nodes[Math.floor(Math.random() * nodes.length)];
        if (A !== B) addSpark([A.x, A.y], [B.x, B.y]);
        nextSpark = now + 2400 + Math.random() * 2400;
      }
      sparks = sparks.filter(function (s) { return now - s.t0 < s.dur; });
      sparks.forEach(function (s) {
        ctx.shadowColor = '#FFB81C'; ctx.shadowBlur = 14; ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(s.pts[0][0], s.pts[0][1]);
        for (var q = 1; q < s.pts.length; q++) ctx.lineTo(s.pts[q][0], s.pts[q][1]);
        ctx.stroke(); ctx.shadowBlur = 0;
      });
      // ondas de clic
      waves = waves.filter(function (w) { return now - w.t0 < 700; });
      waves.forEach(function (w) {
        var t = (now - w.t0) / 700;
        ctx.strokeStyle = 'rgba(60,200,255,' + (1 - t) * .8 + ')'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(w.x, w.y, 10 + t * 120, 0, 6.283); ctx.stroke();
      });
    }
    function loop(now) {
      if (!running) return;
      var dt = Math.min((now - last) / 1000, .05); last = now;
      speed = lerp(speed, 1 + clamp(SV / 30, 0, 3), .08);
      if (!document.hidden && visible) draw(now, dt);
      requestAnimationFrame(loop);
    }
    function start() { if (running || rm) return; running = true; last = performance.now(); nextSpark = last + 2500; requestAnimationFrame(loop); }
    function stop() { running = false; }
    build();
    if (rm) { draw(performance.now(), 0); }
    flowAPI = { resize: function () { build(); if (rm) draw(performance.now(), 0); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else stop(); }, { threshold: 0 }).observe(hero);
    } else start();
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible) start(); else stop(); });
    start();
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      var vis = $('#hero-visual');
      if (vis && fine) {
        vis.style.setProperty('--px', ((e.clientX / vw()) * 2 - 1).toFixed(3));
        vis.style.setProperty('--py', ((e.clientY / vh()) * 2 - 1).toFixed(3));
      }
    });
    hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -999; });
    hero.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a,button')) return;
      var r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 1e9;
      waves.push({ x: x, y: y, t0: performance.now() });
      nodes.forEach(function (n) { var d = Math.hypot(n.x - x, n.y - y); if (d < bd) { bd = d; best = n; } });
      if (best) addSpark([best.x, best.y], [x, y]);
    });
    // desplazamiento del canvas con el scroll
    window.addEventListener('scroll', function () {
      if (rm) return;
      cv.style.transform = 'translate3d(0,' + (window.scrollY * -.15) + 'px,0)';
    }, { passive: true });
  }

  function initHeroBits() {
    // tarjeta de fotos rotativa
    var imgs = $$('.hcard img'), idx = 0;
    if (imgs.length > 1 && !rm) {
      setInterval(function () {
        if (document.hidden) return;
        imgs[idx].classList.remove('is-on'); idx = (idx + 1) % imgs.length; imgs[idx].classList.add('is-on');
      }, 3500);
    }
    // trazo del monograma con anime.js (si no, CSS)
    var st = $('.mv-stroke');
    if (st && window.anime && !rm) {
      try {
        st.style.animation = 'none';
        window.anime({ targets: st, strokeDashoffset: [0, -600], duration: 6000, easing: 'linear', loop: true });
      } catch (e) { st.style.animation = ''; }
    }
  }

  /* ---------- Cinta ---------- */
  function initMarquee() {
    if (rm) return;
    var tracks = $$('.marq__track');
    function rate() {
      var r = 1 + clamp(SV / 12, 0, 5);
      tracks.forEach(function (t) {
        var an = t.getAnimations ? t.getAnimations()[0] : null;
        if (an) an.playbackRate = r;
        t.style.setProperty('--vel', r.toFixed(2));
      });
    }
    setInterval(rate, 120);
  }

  /* ---------- Paneles de servicios (móvil: activo al centrar) ---------- */
  function updatePanels() {
    var ps = $$('.panel');
    if (vw() >= 900) { ps.forEach(function (p) { p.classList.remove('is-active'); }); return; }
    var best = null, bd = 1e9, c = vh() / 2;
    ps.forEach(function (p) {
      var r = p.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - c);
      if (r.top < vh() && r.bottom > 0 && d < bd) { bd = d; best = p; }
    });
    ps.forEach(function (p) { p.classList.toggle('is-active', p === best); });
  }

  /* ---------- Pines: portal y galería ---------- */
  var portal, gal = {};
  function setupPins() {
    var pinOn = !rm && root.classList.contains('js');
    root.classList.toggle('pin', pinOn);
    var g = $('#trabajos'), track = $('#gal-track');
    var galPin = pinOn && vw() >= 1000;
    root.classList.toggle('pin-gal', galPin);
    if (g && track) {
      if (galPin) {
        track.style.transform = '';
        var tw = track.scrollWidth;
        gal.maxX = Math.max(0, tw - vw());
        g.style.height = (gal.maxX + vh()) + 'px';
      } else { g.style.height = ''; track.style.transform = ''; gal.maxX = 0; }
      gal.on = galPin;
    }
    dirty = true;
  }
  function updatePortal() {
    var el = $('#portal'); if (!el || !root.classList.contains('pin')) return;
    var r = el.getBoundingClientRect(), total = r.height - vh();
    if (r.bottom < -50 || r.top > vh() + 50) return;
    var p = clamp(-r.top / total), o = easeIO(clamp(p / .55));
    var W = vw(), Hh = vh();
    var fw = W < 768 ? W * .7 : W * .46, fh = Hh * .52;
    var ix = (W - fw) / 2 * (1 - o), iy = (Hh - fh) / 2 * (1 - o);
    var media = $('#portal-media'), stage = $('.portal__stage', el);
    media.style.clipPath = 'inset(' + iy.toFixed(1) + 'px ' + ix.toFixed(1) + 'px ' + iy.toFixed(1) + 'px ' + ix.toFixed(1) + 'px round ' + (28 * (1 - o)).toFixed(1) + 'px)';
    stage.style.transform = 'perspective(1200px) rotateX(' + (8 * (1 - o)).toFixed(2) + 'deg)';
    $$('.portal__img img', el).forEach(function (im) { im.style.transform = 'scale(' + (1.25 - .25 * o).toFixed(3) + ')'; });
    $('.portal__shade', el).style.opacity = clamp((p - .45) / .3);
    var words = $$('.portal__words span', el);
    if (words[0]) words[0].style.transform = 'translate3d(' + (W * .1 - p * W * .5) + 'px,0,0)';
    if (words[1]) words[1].style.transform = 'translate3d(' + (-W * .5 + p * W * .6) + 'px,0,0)';
    var hint = $('#portal-hint'); if (hint) hint.style.opacity = p < .25 ? 1 : 0;
    $$('[data-p]', el).forEach(function (n) {
      var k = +n.getAttribute('data-p'), th = [0, .55, .65, .8, .88][k];
      n.classList.toggle('on', p > th);
    });
  }
  var galCards = [];
  function updateGallery() {
    var g = $('#trabajos'), track = $('#gal-track'); if (!g || !track) return;
    var r = g.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh() + 100) return;
    var n = $('#gal-n'), barEl = $('#gal-bar'), words = $('#gal-words');
    var idx = 0;
    if (gal.on) {
      var total = r.height - vh(), p = clamp(-r.top / total);
      track.style.transform = 'translate3d(' + (-p * gal.maxX).toFixed(1) + 'px,0,0)';
      if (barEl) barEl.style.transform = 'scaleX(' + p + ')';
      if (words) words.style.transform = 'translate3d(' + (-p * gal.maxX * .4) + 'px,0,0)';
      idx = Math.round(p * 5);
    } else {
      var vp = $('#gal-viewport'), cw = galCards[0] ? galCards[0].offsetWidth + 16 : 300;
      idx = vp ? Math.round(vp.scrollLeft / cw) : 0;
    }
    if (n) n.textContent = ('0' + clamp(idx + 1, 1, 6)).slice(-2);
    galCards.forEach(function (c) {
      var cr = c.getBoundingClientRect(), d = ((cr.left + cr.width / 2) - vw() / 2) / vw();
      var im = c.querySelector('.card__media img'); if (im) im.style.setProperty('--pxi', (-d * 8).toFixed(2));
    });
  }

  /* ---------- Tilt 3D (galería y bento) ---------- */
  function initTilt() {
    if (!fine || rm) return;
    function bind(host, target, max) {
      host.addEventListener('pointermove', function (e) {
        var r = host.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        target.style.setProperty('--ry', ((x - .5) * max * 2).toFixed(2) + 'deg');
        target.style.setProperty('--rx', ((.5 - y) * max * 2).toFixed(2) + 'deg');
        target.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); target.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      host.addEventListener('pointerleave', function () { target.style.setProperty('--ry', '0deg'); target.style.setProperty('--rx', '0deg'); });
    }
    $$('.bcard').forEach(function (b) { bind(b, $('.tilt', b), 6); });
    $$('.card__btn').forEach(function (b) { bind(b, b, 6); });
  }

  /* ---------- Lightbox con FLIP ---------- */
  function initLightbox() {
    var dlg = $('#lb'); if (!dlg || !dlg.showModal) return;
    var img = $('#lb-img'), t = $('#lb-t'), g = $('#lb-g');
    var items = $$('.card__btn').map(function (b) {
      var im = $('img', b);
      return { btn: b, src: im.getAttribute('src'), alt: im.getAttribute('alt'), title: $('.card__txt b', b).textContent, tag: $('.card__tag', b).textContent, w: im.getAttribute('width'), h: im.getAttribute('height') };
    });
    var cur = 0, opener = null;
    function load(i, fromRect) {
      cur = (i + items.length) % items.length;
      var it = items[cur];
      img.src = it.src; img.alt = it.alt; img.width = it.w; img.height = it.h; t.textContent = it.title; g.textContent = it.tag;
      if (fromRect && img.animate && !rm) {
        var go = function () {
          var r = img.getBoundingClientRect();
          if (!r.width) return;
          var sx = fromRect.width / r.width, sy = fromRect.height / r.height;
          img.animate([
            { transform: 'translate(' + (fromRect.left - r.left) + 'px,' + (fromRect.top - r.top) + 'px) scale(' + sx + ',' + sy + ')', borderRadius: '28px' },
            { transform: 'none', borderRadius: '16px' }
          ], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
        };
        if (img.decode) img.decode().then(go, go); else go();
      }
    }
    function open(i) {
      opener = items[i].btn;
      var rect = $('.card__media', opener).getBoundingClientRect();
      dlg.showModal(); load(i, rect);
      $('#lb-x').focus();
    }
    function close() { dlg.close(); if (opener) opener.focus(); }
    items.forEach(function (it, i) { it.btn.addEventListener('click', function () { open(i); }); });
    $('#lb-x').addEventListener('click', close);
    $('#lb-p').addEventListener('click', function () { load(cur - 1); });
    $('#lb-n').addEventListener('click', function () { load(cur + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') load(cur - 1); else if (e.key === 'ArrowRight') load(cur + 1);
      else if (e.key === 'Tab') {
        var f = $$('button', dlg), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var sx0 = null;
    dlg.addEventListener('pointerdown', function (e) { sx0 = e.clientX; });
    dlg.addEventListener('pointerup', function (e) {
      if (sx0 === null) return; var dx = e.clientX - sx0; sx0 = null;
      if (Math.abs(dx) > 60) load(cur + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Comparador antes / después ---------- */
  function initCompare() {
    var c = $('#cmp'); if (!c) return;
    var before = $('.cmp__before', c), handle = $('#cmp-handle'), rng = $('#cmp-range'), arc = $('#cmp-arc'), sec = $('#antes-despues');
    var x = 50, vis = false, demoDone = false, dragging = false;
    function set(v) {
      x = clamp(v, 0, 100);
      before.style.clipPath = 'inset(0 ' + (100 - x) + '% 0 0)';
      handle.style.left = x + '%'; rng.value = Math.round(x);
      if (sec) sec.style.setProperty('--s', (x / 100).toFixed(3));
    }
    function pos(e) { var r = c.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
    c.addEventListener('pointerdown', function (e) { dragging = true; demoDone = true; try { c.setPointerCapture(e.pointerId); } catch (er) { } pos(e); });
    c.addEventListener('pointermove', function (e) { if (dragging) pos(e); });
    c.addEventListener('pointerup', function () { dragging = false; });
    c.addEventListener('pointercancel', function () { dragging = false; });
    rng.addEventListener('input', function () { demoDone = true; set(+rng.value); });
    c.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { set(x - 4); demoDone = true; } else if (e.key === 'ArrowRight') { set(x + 4); demoDone = true; }
    });
    rng.style.pointerEvents = 'none'; c.setAttribute('tabindex', '-1');
    rng.addEventListener('focus', function () { }, false);
    // el range es el elemento enfocable; permitir foco aunque no reciba puntero
    rng.style.pointerEvents = 'none';
    function drawArc() {
      if (!vis || document.hidden) return;
      var pts = [];
      for (var y = 0; y <= 400; y += 25) pts.push((20 + (y === 0 || y === 400 ? 0 : (Math.random() - .5) * 16)).toFixed(1) + ',' + y);
      arc.setAttribute('points', pts.join(' '));
    }
    if (!rm) setInterval(drawArc, 85);
    function demo() {
      var seq = [[50, 18], [18, 82], [82, 50]], i = 0;
      (function next() {
        if (i >= seq.length || dragging) return;
        var a = seq[i][0], b = seq[i][1]; i++;
        tween(600, function (p) { if (!dragging) set(lerp(a, b, p)); }, next, easeIO);
      })();
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          vis = e.isIntersecting;
          if (e.intersectionRatio >= .5 && !demoDone && !rm) { demoDone = true; demo(); }
        });
      }, { threshold: [0, .5] }).observe(c);
    }
    set(50);
  }

  /* ---------- Método: líneas que se dibujan con el scroll ---------- */
  var stepsState = null;
  function buildSteps() {
    var steps = $('#steps'); if (!steps || rm) return;
    var old = $('.steps__svg', steps); if (old) old.remove();
    var NS = 'http://www.w3.org/2000/svg';
    var h = steps.offsetHeight, desk = vw() >= 900, cx = desk ? steps.offsetWidth / 2 : 24, A = desk ? 12 : 8;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'steps__svg'); svg.setAttribute('width', 80); svg.setAttribute('height', h);
    svg.style.left = (cx - 40) + 'px';
    function path(phase, color, w) {
      var d = 'M' + (40 + A * Math.sin(phase));
      d = 'M' + (40 + A * Math.sin(phase)) + ' 0';
      for (var y = 6; y <= h; y += 6) d += ' L' + (40 + A * Math.sin(y / 90 + phase)).toFixed(1) + ' ' + y;
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', color); p.setAttribute('stroke-width', w); p.setAttribute('stroke-linecap', 'round');
      return p;
    }
    var p1 = path(0, '#3CC8FF', 4), p2 = path(Math.PI, '#FFB81C', 3);
    var drop = document.createElementNS(NS, 'circle'); drop.setAttribute('r', 7); drop.setAttribute('fill', '#3CC8FF');
    var spark = document.createElementNS(NS, 'circle'); spark.setAttribute('r', 5); spark.setAttribute('fill', '#FFB81C');
    svg.appendChild(p1); svg.appendChild(p2); svg.appendChild(drop); svg.appendChild(spark);
    steps.appendChild(svg); steps.classList.add('has-line');
    var l1 = p1.getTotalLength(), l2 = p2.getTotalLength();
    p1.style.strokeDasharray = l1; p2.style.strokeDasharray = l2;
    stepsState = { steps: steps, p1: p1, p2: p2, l1: l1, l2: l2, drop: drop, spark: spark, h: h };
    dirty = true;
  }
  function updateSteps() {
    var s = stepsState; if (!s) return;
    var r = s.steps.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh() + 100) return;
    var tip = clamp((vh() * .6 - r.top) / r.height);
    s.p1.style.strokeDashoffset = s.l1 * (1 - tip); s.p2.style.strokeDashoffset = s.l2 * (1 - tip);
    var a = s.p1.getPointAtLength(s.l1 * tip), b = s.p2.getPointAtLength(s.l2 * tip);
    s.drop.setAttribute('cx', a.x); s.drop.setAttribute('cy', a.y); s.spark.setAttribute('cx', b.x); s.spark.setAttribute('cy', b.y);
    var tipY = tip * r.height;
    $$('.step', s.steps).forEach(function (st) {
      var n = $('.step__node', st), nr = n.getBoundingClientRect();
      n.classList.toggle('is-on', (nr.top + nr.height / 2 - r.top) <= tipY);
    });
  }

  /* ---------- Bento: máquina de escribir ---------- */
  function initTypewriter() {
    var el = $('#code-t'); if (!el || rm) return;
    var lines = ['> revisando presión… ok', '> revisando corriente… ok'], vis = false;
    var i = 0, state = 'type', wait = 0;
    var full = lines.join('\n');
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: .2 }).observe($('#code'));
    el.textContent = '';
    el.style.whiteSpace = 'pre-line';
    setInterval(function () {
      if (!vis || document.hidden) return;
      if (state === 'type') {
        i++; el.textContent = full.slice(0, i);
        if (i >= full.length) { state = 'wait'; wait = 0; }
      } else if (state === 'wait') { if (++wait > 45) { state = 'erase'; } }
      else { i = 0; el.textContent = ''; state = 'type'; }
    }, 55);
    // si nunca entra en vista, el texto completo queda visible
    setTimeout(function () { if (!el.textContent) { /* queda vacío solo hasta que entre */ } }, 100);
  }

  /* ---------- Diagnóstico ---------- */
  function initDiag() {
    var chips = $$('#dchips button'), cards = $$('.dcard'), panel = $('#dpanel'); if (!chips.length) return;
    function pick(k, focus) {
      chips.forEach(function (c, i) { c.classList.toggle('is-on', i === k); c.setAttribute('aria-selected', i === k); c.tabIndex = i === k ? 0 : -1; });
      cards.forEach(function (c, i) { c.classList.toggle('is-active', i === k); c.classList.toggle('anim', i === k); });
      panel.setAttribute('data-kind', cards[k].getAttribute('data-kind'));
      if (focus) chips[k].focus();
    }
    chips.forEach(function (c, i) {
      c.addEventListener('click', function () { pick(i); });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); pick((i + 1) % chips.length, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); pick((i + chips.length - 1) % chips.length, true); }
      });
    });
    pick(0);
  }

  /* ---------- Guardia: dial ---------- */
  function initDial() {
    var g = $('#dial-ticks'); if (!g) return;
    var NS = 'http://www.w3.org/2000/svg';
    for (var i = 0; i < 60; i++) {
      var a = i / 60 * Math.PI * 2 - Math.PI / 2, big = i % 5 === 0, r1 = big ? 196 : 206, r2 = 220;
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', 260 + Math.cos(a) * r1); ln.setAttribute('y1', 260 + Math.sin(a) * r1);
      ln.setAttribute('x2', 260 + Math.cos(a) * r2); ln.setAttribute('y2', 260 + Math.sin(a) * r2);
      ln.setAttribute('class', 'tick' + (big ? ' tick--5' : '')); ln.style.setProperty('--i', i);
      g.appendChild(ln);
    }
  }
  function updateDial() {
    var d = $('.dial__scroll'); if (!d) return;
    var r = d.getBoundingClientRect();
    if (r.bottom < -50 || r.top > vh() + 50) return;
    d.style.transform = 'rotate(' + (window.scrollY * .06).toFixed(2) + 'deg)';
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    $$('.faq details').forEach(function (d) {
      var s = $('summary', d), a = $('.faq__a', d);
      s.addEventListener('click', function (e) {
        if (rm || !a.animate) return;
        e.preventDefault();
        if (d.open) {
          var h = a.offsetHeight;
          var an = a.animate({ height: [h + 'px', '0px'], opacity: [1, 0] }, { duration: 300, easing: 'ease' });
          an.onfinish = function () { d.open = false; };
        } else {
          d.open = true;
          var h2 = a.offsetHeight;
          a.animate({ height: ['0px', h2 + 'px'], opacity: [0, 1] }, { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' });
        }
      });
    });
  }

  /* ---------- Formulario ---------- */
  function initForm() {
    var f = $('#form'); if (!f) return;
    var name = $('#f-nombre'), err = $('#f-err'), field = name.closest('.field');
    function validate() {
      var ok = name.value.trim().length > 0;
      err.hidden = ok; field.classList.toggle('has-err', !ok);
      name.setAttribute('aria-invalid', !ok);
      return ok;
    }
    name.addEventListener('blur', function () { if (name.value) validate(); });
    name.addEventListener('input', function () { if (!err.hidden) validate(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) { name.focus(); return; }
      if (!WHATSAPP_NUMBER) { toast('Llámanos al 669 247 1881'); return; }
      var sel = f.querySelector('input[name="servicio"]:checked');
      var serv = sel ? sel.value : 'información general';
      var msg = ($('#f-msg').value || '').trim();
      var text = 'Hola, soy ' + name.value.trim() + '. Necesito: ' + serv + '.' + (msg ? ' ' + msg : '');
      toast('Abriendo WhatsApp…');
      window.open(waUrl(text), '_blank', 'noopener');
    });
  }

  /* ---------- Pie y flotante ---------- */
  function updateFooter() {
    var w = $('#foot-word'), ft = $('#foot'); if (!w || !ft) return;
    var r = ft.getBoundingClientRect();
    if (r.top > vh()) return;
    var p = clamp((vh() - r.top) / (vh() * .8));
    w.style.setProperty('--w', (p * 100).toFixed(1) + '%');
  }
  function initFloat() {
    var wa = $('#wa-float');
    if (wa && WHATSAPP_NUMBER && !rm) {
      setTimeout(function () { wa.classList.add('show-bubble'); setTimeout(function () { wa.classList.remove('show-bubble'); }, 5000); }, 6000);
    }
    var up = $('#totop');
    if (up) up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }); });
  }

  /* ---------- Bucle principal ---------- */
  function frame() {
    var y = window.scrollY, dy = Math.abs(y - lastY);
    SV = lerp(SV, dy, .15); if (SV < .01) SV = 0;
    lastY = y;
    if (dirty || SV > 0 || galScrolled) {
      dirty = false; galScrolled = false;
      updateChrome(); updatePanels(); updatePortal(); updateGallery(); updateSteps(); updateDial(); updateFooter();
      revealVisible();
    }
    requestAnimationFrame(frame);
  }
  var galScrolled = false;

  /* ---------- Arranque ---------- */
  function init() {
    sections = $$('[data-theme]');
    galCards = $$('.gal .card');
    initLoader();
    initReveal();
    initMenu();
    initCursor();
    initFlow();
    initHeroBits();
    initMarquee();
    setupPins();
    initTilt();
    initLightbox();
    initCompare();
    initTypewriter();
    initDiag();
    initDial();
    initFaq();
    initForm();
    initFloat();
    var vp = $('#gal-viewport'); if (vp) vp.addEventListener('scroll', function () { galScrolled = true; }, { passive: true });
    buildSteps();
    // ancla suave con compensación de la cabecera
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var t = document.querySelector(id); if (!t) return;
        if (a.hasAttribute('data-wa') || a.hasAttribute('data-wa-text')) { if (WHATSAPP_NUMBER) return; }
        e.preventDefault();
        t.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
      });
    });
    window.addEventListener('scroll', function () { requestAnimationFrame(revealVisible); }, { passive: true });
    setTimeout(function () { setupPins(); buildSteps(); }, 1200);
    frame();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
