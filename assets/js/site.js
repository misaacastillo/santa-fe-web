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
  d.querySelectorAll('.top nav a').forEach(function (a) { a.addEventListener('click', function () { root.classList.remove('nav-open'); if (mb) mb.setAttribute('aria-expanded', 'false'); }); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('nav-open')) { root.classList.remove('nav-open'); mb && mb.focus(); } });

  // Entradas escalonadas
  var ins = d.querySelectorAll('[data-in]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    ins.forEach(function (el) { io.observe(el); });
      } else { ins.forEach(function (el) { el.classList.add('in'); }); }

  // Abierto / cerrado (hora de Buenos Aires)
  d.querySelectorAll('[data-status]').forEach(function (el) {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var g = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var wd = g('weekday'), h = parseInt(g('hour'), 10) % 24, m = parseInt(g('minute'), 10), t = h * 60 + m;
      var close = null;
      if (['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(wd) > -1) close = 17 * 60; else if (wd === 'Sat') close = 12 * 60;
      if (close && t >= 8 * 60 && t < close) { el.textContent = 'Abierto ahora · cierra a las ' + (close / 60) + ' h'; el.classList.add('is-open'); }
      else { el.textContent = 'Cerrado ahora · escribinos y te respondemos al abrir'; el.classList.add('is-closed'); }
    } catch (e) {}
  });

  // Barra superior: se oscurece al bajar
  var top = d.querySelector('.top');
  if (top) { var onS = function () { top.classList.toggle('is-scrolled', window.scrollY > 24); }; onS(); window.addEventListener('scroll', onS, { passive: true }); }

  // Piezas en 3D: se inclinan con el mouse (solo con puntero fino)
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    d.querySelectorAll('.hero__art[data-tilt]').forEach(function (el) {
      var zone = el.closest('.hero') || el, raf = 0;
      zone.addEventListener('pointermove', function (e) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          var r = zone.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          el.style.setProperty('--ry', (x * 16).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-y * 12).toFixed(2) + 'deg');
        });
      });
      zone.addEventListener('pointerleave', function () { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
    });
  }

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

  // Videos: se cargan y reproducen solo cuando aparecen en pantalla
  var vids = d.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!reduce) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } } else if (v.src) v.pause(); }); }, { rootMargin: '200px' });
    vids.forEach(function (v) { vo.observe(v); });
  } else vids.forEach(function (v) { v.src = v.dataset.src; });

  // Seguimiento de clics de contacto
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('data-send')) return;
    var h = a.getAttribute('href');
    if (h.indexOf('wa.me') > -1) track('whatsapp_click', { place: a.dataset.place || 'link' });
    else if (h.indexOf('tel:') === 0) track('phone_click', { place: a.dataset.place || 'link' });
    else if (h.indexOf('google.com/maps') > -1) track('maps_click', {});
  });

  // Barra fija del celular y botón flotante: aparecen después de la portada
  var dock = d.querySelector('.dock'), fl = d.querySelector('.wa-float'), hero = d.querySelector('.hero');
  if (hero && (dock || fl) && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { var show = !es[0].isIntersecting; dock && dock.classList.toggle('is-on', show); fl && fl.classList.toggle('is-on', show); }).observe(hero);
  }

})();
