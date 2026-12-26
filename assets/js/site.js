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

  // Rectificado: el video se baja recién al acercarse, y las chispas se achican solas si el equipo no llega
  var saveData = navigator.connection && navigator.connection.saveData;
  d.querySelectorAll('[data-disco]').forEach(function (sec) {
    var box = sec.querySelector('.disco__ver'), v = box.querySelector('video'), cv = box.querySelector('canvas'), cx = cv.getContext && cv.getContext('2d');
    if (reduce || saveData || !cx || !('IntersectionObserver' in window)) return;
    var small = window.matchMedia('(max-width:760px)').matches, C = []; try { C = JSON.parse(sec.querySelector('[data-contacto]').textContent); } catch (e) {}
    // el video de celular es el cuadrado que va de x=490 a x=1165 del cuadro de 1200x675
    var IW = small ? 675 : 1200, IH = 675, OFF = small ? 490 : 0, px = small ? .5 : .62, W, Hh, k, ox, oy, P = [], raf = 0, last = 0, carry = 0, seen = false, slow = 0, rate = small ? 150 : 300;
    function size() {
      var b = box.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, 1.5); W = b.width; Hh = b.height;
      cv.width = Math.round(W * r); cv.height = Math.round(Hh * r); cx.setTransform(r, 0, 0, r, 0, 0);
      k = Math.max(W / IW, Hh / IH); ox = (W - IW * k) * px; oy = (Hh - IH * k) * .5;
    }
    function frame(now) {
      raf = 0; if (!seen || v.paused) { cx.clearRect(0, 0, W, Hh); P.length = 0; last = 0; return; }
      var gap = last ? now - last : 16, dt = Math.min(.033, gap / 1000); last = now;
      if (gap > 30 && gap < 400) { if (++slow > 25) { slow = 0; rate *= .5; } } else if (slow > 0) slow -= .5;
      var c = C[Math.floor(v.currentTime * 24) % C.length], u = k * (small ? 1.25 : 1); cx.clearRect(0, 0, W, Hh);
      if (c && rate > 20) {
        var X = ox + (c[0] * 1200 - OFF) * k, Y = oy + c[1] * 675 * k, base = Math.atan2(c[3], c[2]) - .3; carry += dt * rate;
        while (carry > 1) { carry--; var a = base + (Math.random() + Math.random() - 1) * .32, sp = (.35 + Math.pow(Math.random(), .7)) * 760 * u; P.push([X + (Math.random() - .5) * 16 * u, Y, Math.cos(a) * sp, Math.sin(a) * sp, 0, .25 + Math.random() * .5, .7 + Math.random() * 1.1]); }
        cx.globalCompositeOperation = 'lighter'; var R = 70 * u, g = cx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, 'rgba(255,226,170,.8)'); g.addColorStop(.2, 'rgba(255,150,50,.32)'); g.addColorStop(1, 'rgba(255,70,0,0)'); cx.fillStyle = g; cx.fillRect(X - R, Y - R, R * 2, R * 2);
      }
      // cuatro tandas por color: cuatro trazos por cuadro en vez de uno por chispa
      var B = [[], [], [], []], COL = ['#fff4d6', '#ffcd6e', '#ff922c', '#a83a10'], dr = Math.exp(-1.5 * dt);
      for (var i = P.length - 1; i >= 0; i--) { var p = P[i]; p[4] += dt; if (p[4] > p[5]) { P[i] = P[P.length - 1]; P.pop(); continue; } p[2] *= dr; p[3] = p[3] * dr + 900 * u * dt; p[0] += p[2] * dt; p[1] += p[3] * dt; B[Math.min(3, p[4] / p[5] * 4 | 0)].push(p); }
      B.forEach(function (L, n) { if (!L.length) return; cx.strokeStyle = COL[n]; cx.lineWidth = Math.max(1, (1.7 - n * .25) * Math.max(.8, u)); cx.beginPath(); L.forEach(function (p) { cx.moveTo(p[0], p[1]); cx.lineTo(p[0] - p[2] * .024, p[1] - p[3] * .024); }); cx.stroke(); });
      raf = requestAnimationFrame(frame);
    }
    function run() { if (!raf && seen) raf = requestAnimationFrame(frame); }
    v.addEventListener('playing', function () { box.classList.add('is-play'); run(); });
    new IntersectionObserver(function (es) {
      seen = es[es.length - 1].isIntersecting;
      if (!seen) { if (v.src) v.pause(); return; }
      if (!v.src) { v.muted = true; v.src = small ? v.dataset.srcM : v.dataset.srcD; }
      size(); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    }, { rootMargin: '200px 0px' }).observe(box);
    window.addEventListener('resize', function () { if (seen) size(); });
  });

  // Carrusel de portada: pasa solo cada 5 segundos y se pausa con el botón
  d.querySelectorAll('[data-carousel]').forEach(function (hero) {
    var slides = hero.querySelectorAll('.slide'), dots = hero.querySelectorAll('.dot'), pb = hero.querySelector('[data-pause]');
    var n = slides.length, cur = 0, timer = 0, DUR = 5000, paused = reduce, hold = false, mob = window.matchMedia('(max-width:760px)');
    hero.style.setProperty('--dur', DUR + 'ms');
    var warm = 0;
    function load(v) {
      if (!v || reduce || (navigator.connection && navigator.connection.saveData)) return;
      var src = mob.matches ? v.dataset.srcM : v.dataset.srcD;
      if (v.getAttribute('src') !== src) { if (mob.matches) v.poster = v.dataset.posterM; v.preload = 'auto'; v.src = src; }
    }
    // Las fotos de cada diapositiva se bajan recién cuando le toca ser la próxima, o todas si alguien toca el carrusel
    var todas = false;
    function cerca(j) { slides.forEach(function (s, k) { s.classList.toggle('is-near', todas || k === j || k === cur); }); }
    function abrir() { if (!todas) { todas = true; cerca(cur); } }
    ['touchstart', 'pointermove', 'focusin'].forEach(function (ev) { hero.addEventListener(ev, abrir, { passive: true, once: true }); });
    function vid(s, on) {
      var v = s.querySelector('video'); if (!v) return;
      if (on) {
        load(v);
        if (v.src) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } else if (v.src) v.pause();
    }
    function go(i, user) {
      i = (i + n) % n;
      slides.forEach(function (s, k) {
        var on = k === i; s.classList.toggle('is-on', on); if (on) s.classList.add('is-near'); s.setAttribute('aria-hidden', on ? 'false' : 'true');
        s.querySelectorAll('a,button').forEach(function (a) { a.tabIndex = on ? 0 : -1; });
        vid(s, on);
      });
      dots.forEach(function (dt, k) { dt.classList.remove('is-on'); dt.removeAttribute('aria-current'); void dt.offsetWidth; if (k === i) { dt.classList.add('is-on'); dt.setAttribute('aria-current', 'true'); } });
      cur = i; hero.classList.toggle('on-diag', slides[i].classList.contains('slide--diag')); schedule();
      clearTimeout(warm); warm = setTimeout(function () { cerca((i + 1) % n); load(slides[(i + 1) % n].querySelector('video')); }, 1500); // el próximo video ya queda listo
    }
    function schedule() { clearTimeout(timer); if (!paused && !hold) timer = setTimeout(function () { go(cur + 1); }, DUR); }
    function setHold(h) { hold = h; hero.classList.toggle('is-paused', paused || hold); schedule(); }
    dots.forEach(function (dt, k) { dt.addEventListener('click', function () { go(k, true); }); });
    var pv = hero.querySelector('[data-prev]'), nx = hero.querySelector('[data-next]');
    pv && pv.addEventListener('click', function () { go(cur - 1, true); });
    nx && nx.addEventListener('click', function () { go(cur + 1, true); });
    if (pb) pb.addEventListener('click', function () { paused = !paused; pb.setAttribute('aria-label', paused ? 'Reanudar el carrusel' : 'Pausar el carrusel'); hero.classList.toggle('is-paused', paused || hold); schedule(); });
    // Pasa siempre solo; se frena únicamente sobre el botón de WhatsApp (para no cambiarlo justo al tocarlo) o al navegar con teclado
    hero.querySelectorAll('.slide .btn').forEach(function (a) { a.addEventListener('mouseenter', function () { setHold(true); }); a.addEventListener('mouseleave', function () { setHold(false); }); });
    hero.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) setHold(true); }); hero.addEventListener('focusout', function () { setHold(false); });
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
  // En celular, el botón verde aparece cuando el botón de WhatsApp del carrusel sale de pantalla
  var carr = document.querySelector('.hero__slides');
  if (carr && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { document.documentElement.classList.toggle('en-carrusel', es[es.length - 1].isIntersecting); }, { rootMargin: '-180px 0px 0px 0px' }).observe(carr);
  }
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
