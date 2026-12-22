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
    go(0);
  });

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
