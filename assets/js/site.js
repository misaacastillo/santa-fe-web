// Repuestos Santa Fe · comportamiento de la web (sin dependencias).
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var WA = '5491131706892';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  function track(name, params) { try { window.dataLayer.push(Object.assign({ event: name }, params || {})); if (window.gtag) window.gtag('event', name, params || {}); if (window.fbq && name === 'whatsapp_click') window.fbq('track', 'Contact'); } catch (e) {} }

  // Menú del celular
  var mb = d.querySelector('.menu-btn');
  if (mb) mb.addEventListener('click', function () {
    var open = root.classList.toggle('nav-open');
    mb.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  var sc = d.querySelector('.scrim'); if (sc) sc.addEventListener('click', function () { root.classList.remove('nav-open'); if (mb) mb.setAttribute('aria-expanded', 'false'); });
  d.querySelectorAll('.top nav a').forEach(function (a) { a.addEventListener('click', function () { root.classList.remove('nav-open'); if (mb) mb.setAttribute('aria-expanded', 'false'); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('nav-open')) { root.classList.remove('nav-open'); mb && mb.focus(); } });

  // Entradas escalonadas
  var ins = d.querySelectorAll('[data-in]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    ins.forEach(function (el) { io.observe(el); });
      } else { ins.forEach(function (el) { el.classList.add('in'); }); }

  // Cabecera: línea fina al despegarse. Portada: los repuestos se abren al bajar
  var top = d.querySelector('.top'), heroEl = d.querySelector('[data-carousel]'), tick = false;
  function onScroll() {
    tick = false; var y = window.scrollY;
    if (top) top.classList.toggle('is-stuck', y > 8);
    if (heroEl && !reduce && y < heroEl.offsetHeight + 200) heroEl.style.setProperty('--s', Math.min(1.4, y / (heroEl.offsetHeight * 0.7)).toFixed(3));
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Rectificado: el scroll elige el cuadro del disco y las chispas salen en vivo del punto donde apoya la piedra
  var saveData = navigator.connection && navigator.connection.saveData;
  d.querySelectorAll('[data-disco]').forEach(function (sec) {
    var cv = sec.querySelector('.disco__cv'), ch = sec.querySelector('.disco__ch'), cx = cv && cv.getContext && cv.getContext('2d'), sx = cx && ch.getContext('2d');
    if (!sx || reduce || saveData || !('IntersectionObserver' in window)) return;
    var small = window.matchMedia('(max-width:760px)').matches, N = small ? 48 : 96, dir = '/assets/disco/' + (small ? 'm/' : 'd/');
    var CT = []; try { CT = JSON.parse(sec.querySelector('[data-contacto="' + (small ? 'm' : 'd') + '"]').textContent); } catch (e) {}
    var IW = small ? 760 : 1440, IH = small ? 760 : 810, pin = sec.firstElementChild, li = sec.querySelectorAll('.disco__pasos li'), ol = sec.querySelector('.disco__pasos');
    var fr = new Array(N), cur = 0, goal = 0, shown = -1, raf = 0, near = false, inView = false, W = 0, Hh = 0, dpr = 1, k = 1, ox = 0, oy = 0;
    var P = [], MAX = small ? 260 : 620, heat = 0, last = 0, carry = 0;
    sec.classList.add('is-live');

    function load() { // primero cada 8 cuadros y después el resto: funciona desde el arranque
      var q = [], seen = {}; [8, 4, 2, 1].forEach(function (st) { for (var i = 0; i < N; i += st) if (!seen[i]) { seen[i] = 1; q.push(i); } });
      function next() {
        if (!q.length) return; var i = q.shift(), im = new Image();
        im.src = dir + (i < 10 ? '0' : '') + i + '.webp?v=' + sec.dataset.v;
        im.decode().then(function () { fr[i] = im; shown = -1; run(); next(); }, next);
      }
      for (var n = 0; n < 6; n++) next();
    }
    function size() {
      var b = cv.parentNode.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5);
      W = b.width; Hh = b.height; [cv, ch].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(Hh * dpr); });
      k = Math.max(W / IW, Hh / IH); if (small) k = Math.min(W / IW, Hh / IH) * 1.12;
      ox = (W - IW * k) * (small ? 0.5 : 0.62); oy = (Hh - IH * k) * 0.5; shown = -1;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); sx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.imageSmoothingQuality = 'high';
    }
    function draw() {
      var want = Math.round(cur), best = -1;
      for (var o = 0; o < N && best < 0; o++) { if (fr[want - o]) best = want - o; else if (fr[want + o]) best = want + o; }
      if (best < 0 || best === shown) return;
      cx.fillStyle = '#0b0b0b'; cx.fillRect(0, 0, W, Hh); cx.drawImage(fr[best], ox, oy, IW * k, IH * k); shown = best;
    }
    function born(x, y, a, v, life, w, gen) { if (P.length < MAX) P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: life, w: w, g: gen }); }
    function sparks(dt) {
      var c = CT[Math.max(0, Math.min(N - 1, Math.round(cur)))], u = IW * k / 1440 * (small ? 1.5 : 1), X = 0, Y = 0, on = c && c[4] && heat > 0.02;
      if (c) { X = ox + c[0] * IW * k; Y = oy + c[1] * IH * k; }
      if (on) {
        var base = Math.atan2(c[3], c[2]) - 0.3; carry += dt * (small ? 330 : 760) * heat;
        while (carry > 1) {
          carry--; var f = Math.random(), sp = (Math.random() + Math.random() - 1) * 0.30, fast = 0.35 + Math.pow(Math.random(), 0.7);
          born(X + (Math.random() - 0.5) * 26 * u, Y + (Math.random() - 0.5) * 10 * u, base + sp + (f < 0.12 ? (Math.random() - 0.5) * 1.5 : 0), fast * 980 * u, 0.28 + Math.random() * 0.62, (0.7 + Math.random() * 1.3) * Math.max(0.8, u), 0);
        }
      }
      sx.clearRect(0, 0, W, Hh); sx.globalCompositeOperation = 'lighter'; sx.lineCap = 'round';
      if (on) {
        var fl = heat * (0.75 + Math.random() * 0.25), rad = 120 * u, gr = sx.createRadialGradient(X, Y, 0, X, Y, rad);
        gr.addColorStop(0, 'rgba(255,236,190,' + 0.9 * fl + ')'); gr.addColorStop(0.12, 'rgba(255,170,60,' + 0.55 * fl + ')'); gr.addColorStop(0.45, 'rgba(255,90,15,' + 0.16 * fl + ')'); gr.addColorStop(1, 'rgba(255,60,0,0)');
        sx.fillStyle = gr; sx.fillRect(X - rad, Y - rad, rad * 2, rad * 2);
      }
      for (var i = P.length - 1; i >= 0; i--) {
        var p = P[i]; p.t += dt; if (p.t > p.life || p.y > Hh + 40 || p.x < -40) { P[i] = P[P.length - 1]; P.pop(); continue; }
        var dr = Math.exp(-1.5 * dt); p.vx *= dr; p.vy = p.vy * dr + 1150 * u * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (!p.g && p.t > p.life * 0.6 && Math.random() < dt * 1.6) { var a = Math.atan2(p.vy, p.vx), v = Math.hypot(p.vx, p.vy); for (var n = 0; n < 5; n++) born(p.x, p.y, a + (Math.random() - 0.5) * 2.4, v * (0.25 + Math.random() * 0.45), 0.12 + Math.random() * 0.2, p.w * 0.6, 1); p.t = p.life; continue; }
        var q = p.t / p.life, qc = p.g ? q + 0.35 : q, al = q < 0.7 ? 1 : (1 - q) / 0.3, tail = 0.030 - 0.012 * q;
        var gC = qc < 0.25 ? '255,244,214' : qc < 0.5 ? '255,205,110' : qc < 0.75 ? '255,146,44' : '240,84,22';
        sx.strokeStyle = 'rgba(' + gC + ',' + (al * 0.95).toFixed(2) + ')'; sx.lineWidth = p.w * (1 - q * 0.45);
        sx.beginPath(); sx.moveTo(p.x, p.y); sx.lineTo(p.x - p.vx * tail, p.y - p.vy * tail); sx.stroke();
      }
    }
    function step(now) {
      raf = 0; var dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016); last = now;
      var df = goal - cur, mv = Math.abs(df) < 0.04 ? df : df * (1 - Math.exp(-11 * dt)); cur += mv; draw();
      var push = Math.min(1, Math.abs(mv) / dt / (small ? 7 : 14)); heat = push > heat ? heat + (push - heat) * Math.min(1, dt * 14) : heat * Math.exp(-2.2 * dt);
      if (heat < 0.02) heat = 0;
      sparks(dt);
      if (inView && (cur !== goal || heat || P.length)) raf = requestAnimationFrame(step); else last = 0;
    }
    function run() { if (!raf && inView) raf = requestAnimationFrame(step); }
    function measure() {
      if (!near) return;
      var r = sec.getBoundingClientRect(), off = top ? top.offsetHeight : 0, p = Math.max(0, Math.min(1, (off - r.top) / (r.height - pin.offsetHeight)));
      goal = Math.min(1, p / 0.94) * (N - 1); ol.style.setProperty('--p', Math.min(1, p / 0.94).toFixed(3));
      var a = p < 0.14 ? 0 : p < 0.82 ? 1 : 2; li.forEach(function (x, i) { x.classList.toggle('on', i === a); });
      run();
    }
    size();
    // Los cuadros se bajan recién cuando la persona empieza a bajar: no compiten con la portada ni gastan datos de más
    var close = false, moved = window.scrollY > 0;
    function begin() { if (close && moved && !near) { near = true; load(); measure(); } }
    new IntersectionObserver(function (es) { close = es[0].isIntersecting; begin(); }, { rootMargin: '1400px 0px' }).observe(sec);
    window.addEventListener('scroll', function () { moved = true; begin(); }, { passive: true, once: true });
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; if (inView) { measure(); run(); } }).observe(sec);
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', function () { var b = cv.parentNode.getBoundingClientRect(); if (Math.abs(b.width - W) > 1 || Math.abs(b.height - Hh) > 1) { size(); measure(); draw(); } });
  });

  // Carrusel de portada: pasa solo, se pausa con el mouse, el foco o el botón
  d.querySelectorAll('[data-carousel]').forEach(function (hero) {
    var slides = hero.querySelectorAll('.slide'), dots = hero.querySelectorAll('.dot'), pb = hero.querySelector('[data-pause]');
    var n = slides.length, cur = 0, timer = 0, DUR = 6500, paused = reduce, hold = false, mob = window.matchMedia('(max-width:760px)');
    hero.style.setProperty('--dur', DUR + 'ms');
    function vid(s, on) {
      var v = s.querySelector('video'); if (!v) return;
      if (on) {
        var src = mob.matches ? v.dataset.srcM : v.dataset.srcD;
        if (v.getAttribute('src') !== src) { v.poster = mob.matches ? v.dataset.posterM : v.poster; v.src = src; }
        if (!reduce) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } else if (v.src) v.pause();
    }
    function go(i, user) {
      i = (i + n) % n;
      slides.forEach(function (s, k) {
        var on = k === i; s.classList.toggle('is-on', on); s.setAttribute('aria-hidden', on ? 'false' : 'true');
        s.querySelectorAll('a,button').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
        vid(s, on);
      });
      dots.forEach(function (dt, k) { dt.classList.remove('is-on'); dt.removeAttribute('aria-current'); void dt.offsetWidth; if (k === i) { dt.classList.add('is-on'); dt.setAttribute('aria-current', 'true'); } });
      cur = i; schedule();
    }
    function schedule() { clearTimeout(timer); if (!paused && !hold) timer = setTimeout(function () { go(cur + 1); }, DUR); }
    function setHold(h) { hold = h; hero.classList.toggle('is-paused', paused || hold); schedule(); }
    dots.forEach(function (dt, k) { dt.addEventListener('click', function () { go(k, true); }); });
    var pv = hero.querySelector('[data-prev]'), nx = hero.querySelector('[data-next]');
    pv && pv.addEventListener('click', function () { go(cur - 1, true); });
    nx && nx.addEventListener('click', function () { go(cur + 1, true); });
    if (pb) pb.addEventListener('click', function () { paused = !paused; pb.setAttribute('aria-label', paused ? 'Reanudar el carrusel' : 'Pausar el carrusel'); hero.classList.toggle('is-paused', paused || hold); schedule(); });
    if (window.matchMedia('(pointer:fine)').matches) { hero.addEventListener('mouseenter', function () { setHold(true); }); hero.addEventListener('mouseleave', function () { setHold(false); }); }
    hero.addEventListener('focusin', function () { setHold(true); }); hero.addEventListener('focusout', function () { setHold(false); });
    // deslizar con el dedo
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true); x0 = null; });
    d.addEventListener('visibilitychange', function () { setHold(d.hidden); });
    hero.classList.toggle('is-paused', paused);
    go(0); void hero.offsetWidth;
  });

  requestAnimationFrame(function () { root.classList.add('go'); });

  // Catálogo en pestañas (sin JavaScript se ven todos los rubros)
  d.querySelectorAll('.catalogo').forEach(function (sec) {
    var tl = sec.querySelector('.tabs'); if (!tl) return;
    var tabs = tl.querySelectorAll('[role="tab"]'), panels = sec.querySelectorAll('.cat');
    tl.hidden = false; sec.classList.add('has-tabs');
    function pick(t, focus) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
      panels.forEach(function (p) { p.hidden = p.id !== t.getAttribute('aria-controls'); if (!p.hidden) p.querySelectorAll('[data-in]').forEach(function (n) { n.classList.add('in'); }); });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(t); });
      t.addEventListener('keydown', function (e) { var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); } });
    });
    pick(tabs[0]);
  });

  // Ticket de pedido → WhatsApp
  d.querySelectorAll('[data-ticket]').forEach(function (form) {
    var slips = form.querySelectorAll('[data-slip]');
    var send = form.querySelector('[data-send]');
    function val(n) { var el = form.elements[n]; return el ? (el.value || '').trim() : ''; }
    function msg() {
      var reps = Array.prototype.slice.call(form.querySelectorAll('input[name="rep"]:checked')).map(function (i) { return i.value; });
      var otro = val('otro'); if (otro) reps.push(otro);
      var auto = [val('marca'), val('modelo'), val('anio'), val('motor')].filter(Boolean).join(' ');
      var lines = ['Hola Repuestos Santa Fe, les escribo desde la web.'];
      lines.push('Busco: ' + (reps.length ? reps.join(', ') : '(repuesto)'));
      lines.push('Auto: ' + (auto || '(marca, modelo, año y motor)'));
      lines.push('¿Tienen stock y qué precio tiene?');
      return lines.join('\n');
    }
    function render() {
      var t = msg();
      var h = t.split('\n').map(function (l, i) { var s = l.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); return i === 1 || i === 2 ? s.replace(/^(\w+:)/, '<b>$1</b>') : s; }).join('\n');
      slips.forEach(function (sl) { sl.innerHTML = h; });
      if (send) send.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
    }
    form.addEventListener('input', render); form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); render(); track('whatsapp_click', { place: 'ticket' }); window.open(send.href, '_blank', 'noopener'); });
    if (send) send.addEventListener('click', function () { render(); track('whatsapp_click', { place: 'ticket' }); });
    render();
  });

  // Buscador rápido: arma el mensaje con el repuesto y el auto
  d.querySelectorAll('[data-finder]').forEach(function (form) {
    var go = form.querySelector('[data-fsend]');
    function msg() {
      var rep = (form.elements.rep.value || '').trim(), auto = (form.elements.auto.value || '').trim();
      return ['Hola Repuestos Santa Fe, les escribo desde la web.', 'Busco: ' + (rep || '(repuesto)'), 'Auto: ' + (auto || '(marca, modelo, año y motor)'), '¿Tienen stock y qué precio tiene?'].join('\n');
    }
    function upd() { go.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg()); }
    form.addEventListener('input', upd);
    go.addEventListener('click', function () { upd(); track('whatsapp_click', { place: 'buscador', repuesto: form.elements.rep.value || '' }); });
    form.addEventListener('submit', function (e) { e.preventDefault(); upd(); track('whatsapp_click', { place: 'buscador' }); window.open(go.href, '_blank', 'noopener'); });
    upd();
  });

  // Videos: se cargan y reproducen solo cuando aparecen en pantalla
  var vids = d.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduce) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } } else if (v.src) v.pause(); }); }, { rootMargin: '200px' });
    vids.forEach(function (v) { vo.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });

  // Seguimiento de clics de contacto
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('data-send') || a.hasAttribute('data-fsend')) return;
    var h = a.getAttribute('href');
    if (h.indexOf('wa.me') > -1) track('whatsapp_click', { place: a.dataset.place || 'link' });
    else if (h.indexOf('tel:') === 0) track('phone_click', { place: a.dataset.place || 'link' });
    else if (h.indexOf('google.com/maps') > -1) track('maps_click', {});
  });

})();
