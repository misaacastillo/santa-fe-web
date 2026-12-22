// Genera la web estática. Uso: node _src/build.mjs  (desde la raíz del repo)
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, rubros, modelos, otrosModelos, faqGeneral, guias, marcasRepuestos } from './data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TODAY = '2026-12-21';
const V = '20261222a';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wa = (text) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
const waMsg = (busco, auto) => `Hola Repuestos Santa Fe, les escribo desde la web.\nBusco: ${busco || '(repuesto)'}\nAuto: ${auto || '(marca, modelo, año y motor)'}\n¿Tienen stock y qué precio tiene?`;
const out = (path, html) => { const f = join(ROOT, path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html); pages.push(path); };
const pages = [];
const fecha = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
const ICON_TEL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>';

// ---------- Datos estructurados ----------
const STORE_ID = `${site.url}/#tienda`;
const store = {
  '@type': 'AutoPartsStore', '@id': STORE_ID, name: site.name, slogan: site.lema, url: `${site.url}/`,
  logo: `${site.url}/assets/img/icon-512.png`, image: [`${site.url}/assets/img/local-frente-720.webp`, `${site.url}/assets/img/og.jpg`],
  telephone: site.phoneIntl, email: site.email, priceRange: '$$', currenciesAccepted: 'ARS', paymentAccepted: 'Efectivo, Transferencia, Mercado Pago, Visa, American Express',
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.postal, addressCountry: 'AR' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.maps,
  openingHoursSpecification: site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.schema, opens: h.open, closes: h.close })),
  areaServed: [...site.zonas.map((z) => ({ '@type': 'City', name: z })), { '@type': 'Country', name: 'Argentina' }],
  sameAs: [site.instagram, site.facebook],
  founder: { '@type': 'Person', name: 'Antonio Eleodoro Castillo' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Repuestos para autos', itemListElement: rubros.map((r) => ({ '@type': 'OfferCatalog', name: r.nombre, url: `${site.url}/${r.slug}/`, itemListElement: r.items.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: i.n } })) })) },
};
const crumbsLd = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.url}${url}` })) });
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;


// ---------- Identidad: header negro, Archivo Expanded cursiva, fotos enteras ----------
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
// Fotos grandes: [ancho grande, ancho chico, alto/ancho]
const BIG = {
  'h-llanta': [1920, 960, 1280 / 1920], 'h-local': [1920, 960, 1080 / 1920], 'b-estanterias': [1920, 960, 1080 / 1920], 'h-stock': [1920, 960, 1080 / 1920], 'h-envios': [1920, 960, 1080 / 1920],
  'b-frenos': [1757, 900, 970 / 1757], 'b-embragues': [1080, 800, 600 / 1080], 'b-suspension': [1920, 960, 1285 / 1920],
  'b-service': [1920, 960, 1282 / 1920], 'b-deposito': [1600, 800, 900 / 1600],
};
const bigPic = (k, alt = '', eager = false) => { const [a, b, r] = BIG[k]; return `<picture><source media="(max-width:760px)" srcset="/assets/img/${k}-m.webp" width="800" height="1000"><img src="/assets/img/${k}-${a}.webp" srcset="/assets/img/${k}-${b}.webp ${b}w, /assets/img/${k}-${a}.webp ${a}w" sizes="100vw" width="${a}" height="${Math.round(a * r)}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`; };
const RUBRO_BAN = { frenos: 'b-frenos', embragues: 'b-embragues', 'suspension-y-tren-delantero': 'b-suspension', 'motor-y-mantenimiento': 'b-service' };
const RUBRO_CARD = { frenos: ['freno-manos-735', 735, 735], embragues: ['embrague-manos-736', 736, 495], 'suspension-y-tren-delantero': ['b-suspension-960', 960, 642], 'motor-y-mantenimiento': ['b-service-960', 960, 641] };
const cardPic = (slug) => { const [f, w, h] = RUBRO_CARD[slug]; return `<img src="/assets/img/${f}.webp" width="${w}" height="${h}" alt="" loading="lazy" decoding="async">`; };

function head({ title, desc, path, image = '/assets/img/og.jpg', graph = [], preloadHero = null, type = 'website' }) {
  const url = `${site.url}${path}`;
  return `<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0b0b0b">
<meta name="geo.region" content="AR-B"><meta name="geo.placename" content="Quilmes"><meta name="geo.position" content="${site.geo.lat};${site.geo.lng}"><meta name="ICBM" content="${site.geo.lat}, ${site.geo.lng}">
<meta property="og:type" content="${type}"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/assets/img/icon-512.png" type="image/png"><link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/archivo-expanded-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-500.woff2" as="font" type="font/woff2" crossorigin>
${preloadHero ? `<link rel="preload" as="image" href="${preloadHero}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="/assets/css/site.css?v=${V}">
${ld([{ '@type': 'WebSite', '@id': `${site.url}/#web`, url: `${site.url}/`, name: site.name, inLanguage: 'es-AR', publisher: { '@id': STORE_ID } }, store, ...graph])}
<!-- Medición: pegar acá el código de Google Analytics 4 (G-XXXX) y/o el píxel de Meta. Los clics a WhatsApp ya se envían como evento "whatsapp_click" al dataLayer. -->
</head>
<body>
<a class="skip" href="#contenido">Saltar al contenido</a>`;
}

function header(active = '') {
  const l = (href, txt, key) => `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${txt}</a>`;
  return `<header class="top">
<div class="wrap top__in">
<button class="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
<a class="top__logo" href="/" aria-label="Repuestos Santa Fe, inicio"><img src="/assets/img/logo-claro.webp" width="439" height="78" alt="Repuestos Santa Fe" fetchpriority="high"></a>
<nav id="menu" class="top__nav" aria-label="Principal">
<p class="top__nav-t" aria-hidden="true">Menú</p>
${l('/#rubros', 'Repuestos', 'rep')}
${l('/repuestos/', 'Por modelo', 'mod')}
${l('/#reparacion', 'Reparación', 'rep2')}
${l('/guias/', 'Guías', 'guias')}
${l('/#local', 'El local', 'local')}
<a class="btn top__nav-btn" href="/#pedido" data-place="menu">Pedir presupuesto</a>
<p class="top__nav-foot">${site.street}, ${site.city}<br>Lun a vie 8 a 17 · Sáb 8 a 12</p>
</nav>
<a class="btn btn--sm top__cta" href="/#pedido" data-place="nav">Pedir presupuesto</a>
<a class="top__call" href="tel:${site.phoneIntl}" data-place="nav" aria-label="Llamar por teléfono">${ICON_TEL}</a>
</div>
<div class="scrim" aria-hidden="true"></div>
</header>`;
}

const marcasTicket = ['Peugeot', 'Volkswagen', 'Fiat', 'Chevrolet', 'Renault', 'Ford', 'Toyota', 'Citroën', 'Nissan', 'Honda'];
const chipsTicket = ['Pastillas de freno', 'Discos de freno', 'Kit de embrague', 'Amortiguadores', 'Kit de distribución', 'Tren delantero', 'Aceite y filtros'];

function ticket({ id = 'pedido', marca = '', modelo = '', reps = [], title = 'Armá tu pedido', lead = 'Elegí el repuesto, contanos qué auto tenés y mandalo por WhatsApp. Te respondemos con precio y stock.' } = {}) {
  const chips = [...new Set([...reps, ...chipsTicket])].slice(0, 8);
  const auto = [marca, modelo].filter(Boolean).join(' ');
  return `<section class="pedido section" id="${id}" aria-labelledby="${id}-t">
<div class="wrap">
<form class="order" data-ticket action="https://wa.me/${site.wa}" method="get" target="_blank">
<div class="order__intro" data-in>
<h2 id="${id}-t" class="dsp">${title}</h2>
<p class="lead">${lead}</p>
<div class="chat" aria-hidden="true">
<div class="chat__head"><span class="chat__avatar"><img src="/assets/img/avatar.webp" alt="" width="40" height="40" loading="lazy"></span><span><b>Repuestos Santa Fe</b><small>Mostrador · Quilmes</small></span></div>
<div class="chat__body"><div class="bubble" data-slip>${esc(waMsg(reps.join(', '), auto))}</div></div>
</div>
</div>
<div class="order__form" data-in style="--i:1">
<fieldset>
<legend><span class="num">1</span>¿Qué repuesto buscás?</legend>
<div class="chips">
${chips.map((c) => `<label class="chip"><input type="checkbox" name="rep" value="${esc(c)}"${reps.includes(c) ? ' checked' : ''}><span>${esc(c)}</span></label>`).join('\n')}
</div>
<div class="field"><label for="${id}-otro">Otro repuesto</label><input id="${id}-otro" name="otro" type="text" placeholder="Ej.: bomba de agua, crapodina" autocomplete="off"></div>
</fieldset>
<fieldset>
<legend><span class="num">2</span>¿Qué auto tenés?</legend>
<div class="row2">
<div class="field"><label for="${id}-marca">Marca</label><select id="${id}-marca" name="marca"><option value="">Elegí la marca</option>${marcasTicket.map((m) => `<option${m === marca ? ' selected' : ''}>${m}</option>`).join('')}<option value="">Otra</option></select></div>
<div class="field"><label for="${id}-modelo">Modelo</label><input id="${id}-modelo" name="modelo" type="text" placeholder="Ej.: 206" value="${esc(modelo)}" autocomplete="off"></div>
<div class="field"><label for="${id}-anio">Año</label><input id="${id}-anio" name="anio" type="text" inputmode="numeric" placeholder="Ej.: 2009" autocomplete="off"></div>
<div class="field"><label for="${id}-motor">Motor</label><input id="${id}-motor" name="motor" type="text" placeholder="Ej.: 1.6 nafta" autocomplete="off"></div>
</div>
</fieldset>
<a class="btn btn--block send" data-send href="${wa(waMsg(reps.join(', '), auto))}" target="_blank" rel="noopener">${ICON_WA} Enviar por WhatsApp</a>
<p class="note">Lunes a viernes de 8 a 17 y sábados de 8 a 12. Si podés, sumá una foto del repuesto viejo en el chat.</p>
</div>
</form>
</div>
</section>`;
}

function faqBlock(list, title = 'Preguntas frecuentes', id = 'preguntas') {
  return `<section class="faq section" id="${id}" aria-labelledby="${id}-t">
<div class="wrap faq__grid">
<div><h2 id="${id}-t" class="dsp" data-in>${title}</h2><p class="lead" data-in style="--i:1">¿Otra duda? Escribinos y te contesta alguien del mostrador.</p><a class="lnk" data-in style="--i:2" href="${wa(waMsg('', ''))}" data-place="faq" target="_blank" rel="noopener">Preguntar por WhatsApp ${ARROW}</a></div>
<div class="faq__list">
${list.map(([q, a], i) => `<details name="faq"${i === 0 ? ' open' : ''} data-in style="--i:${i % 3}"><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join('\n')}
</div>
</div>
</section>`;
}

function footer() {
  return `<footer class="foot">
<div class="wrap">
<div class="foot__cta">
<p class="dsp">¿Qué repuesto<br>estás buscando?</p>
<a class="btn btn--lg" href="${wa(waMsg('', ''))}" data-place="footer-cta" target="_blank" rel="noopener">${ICON_WA} Escribinos por WhatsApp</a>
</div>
<div class="foot__grid">
<div class="foot__brand"><img src="/assets/img/logo-claro.webp" width="439" height="78" alt="Repuestos Santa Fe" loading="lazy"><p>Casa de repuestos para autos en Quilmes desde hace más de 50 años. ${site.lema}.</p><div class="social"><a href="${site.instagram}" rel="noopener" target="_blank">Instagram</a><a href="${site.facebook}" rel="noopener" target="_blank">Facebook</a><a href="${site.maps}" rel="noopener" target="_blank">Google Maps</a></div></div>
<div><h2>Repuestos</h2><ul>${rubros.map((r) => `<li><a href="/${r.slug}/">${r.nombre === 'Suspensión' ? 'Suspensión y tren delantero' : r.nombre === 'Mantenimiento' ? 'Motor y mantenimiento' : r.nombre}</a></li>`).join('')}</ul></div>
<div><h2>Por modelo</h2><ul>${modelos.slice(0, 6).map((m) => `<li><a href="/repuestos/${m.slug}/">${m.marca} ${m.modelo}</a></li>`).join('')}<li><a href="/repuestos/">Todos los modelos</a></li></ul></div>
<div><h2>Guías</h2><ul>${guias.map((g) => `<li><a href="/guias/${g.slug}/">${g.titulo}</a></li>`).join('')}</ul></div>
<div><h2>Contacto</h2><address>${site.street}<br>${site.city}, ${site.region}<br><a href="tel:${site.phoneIntl}" data-place="footer">${site.phoneDisplay}</a><br><a href="mailto:${site.email}">${site.email}</a><br>Lun a vie 8 a 17 · Sáb 8 a 12</address></div>
</div>
<div class="foot__end"><span>© ${TODAY.slice(0, 4)} Repuestos Santa Fe. Envíos a todo el país.</span><span class="credits">Fotos de discos, mordazas y motor: Envy fstop (CC BY-SA 4.0), Bill Abbott (CC BY-SA 2.0) y Shixart1985 (CC BY 2.0), vía <a href="https://commons.wikimedia.org" rel="noopener" target="_blank">Wikimedia Commons</a>.</span></div>
</div>
</footer>
<a class="wa-float" href="${wa(waMsg('', ''))}" data-place="flotante" target="_blank" rel="noopener" aria-label="Pedir presupuesto por WhatsApp">${ICON_WA}<span>Presupuesto</span></a>
<script src="/assets/js/site.js?v=${V}" defer></script>
</body>
</html>`;
}

// Banner de subpágina: foto entera con el título encima
function pageHero({ h1, lead, ban, crumbs, waText, secondary }) {
  return `<section class="banner" aria-labelledby="h1">
${ban ? bigPic(ban, '', true) : ''}
<div class="wrap banner__in" id="contenido">
<nav class="crumbs" aria-label="Estás en">${crumbs.map(([n, u], i) => (i < crumbs.length - 1 ? `<a href="${u}">${n}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${n}</span>`)).join('')}</nav>
<h1 id="h1" class="dsp">${h1}</h1>
<p class="banner__lead">${lead}</p>
<div class="btn-row"><a class="btn" href="${wa(waText)}" data-place="hero" target="_blank" rel="noopener">${ICON_WA} Pedir precio por WhatsApp</a>${secondary || '<a class="btn btn--ghost" href="#pedido">Armar mi pedido</a>'}</div>
</div>
</section>`;
}

function localStrip() {
  return `<section class="strip section" aria-labelledby="strip-t">
<div class="wrap strip__grid">
<div class="strip__pics" data-in>
<img src="/assets/img/local-frente-720.webp" alt="Frente de Repuestos Santa Fe en Av. Rodolfo López 680, Quilmes" width="720" height="540" loading="lazy">
<video data-src="/assets/img/volante-loop.mp4" poster="/assets/img/volante-poster.webp" width="640" height="640" muted loop playsinline preload="none" aria-label="Volante de motor girando en el rectificado"></video>
</div>
<div class="strip__text" data-in style="--i:1">
<h2 id="strip-t" class="dsp">Retirá en Quilmes o te lo enviamos</h2>
<p class="lead">${site.street}, ${site.city}. Lunes a viernes de 8 a 17 y sábados de 8 a 12. Envíos a todo el país.</p>
<div class="btn-row"><a class="btn btn--dark" href="${site.maps}" target="_blank" rel="noopener">${PIN} Cómo llegar</a><a class="btn btn--line" href="tel:${site.phoneIntl}" data-place="strip">${ICON_TEL} ${site.phoneDisplay}</a></div>
</div>
</div>
</section>`;
}

const itemPic = (i) => (i.img ? `<span class="item__pic${i.photo ? ' item__pic--photo' : ''}"><img src="/assets/img/${i.img}.webp" alt="" width="72" height="72" loading="lazy" decoding="async"></span>` : '<span class="item__pic item__pic--mark" aria-hidden="true"><i></i><i></i></span>');
const itemsList = (r) => `<ul class="items">${r.items.map((i, k) => `<li class="item" data-in style="--i:${k % 3}">${itemPic(i)}<div class="item__txt"><strong>${i.n}</strong><p>${i.d}</p></div><a class="item__go" href="${wa(waMsg(i.n, ''))}" data-place="catalogo" target="_blank" rel="noopener" aria-label="Consultar ${esc(i.n)} por WhatsApp">Consultar ${ARROW}</a></li>`).join('')}</ul>`;

const rubroCard = (r, i) => `<li class="rcard" data-in style="--i:${i % 4}">
<a href="/${r.slug}/">
<span class="rcard__pic">${cardPic(r.slug)}</span>
<span class="rcard__body">
<span class="rcard__title dsp">${r.nombre}</span>
<span class="rcard__list">${r.items.slice(0, 4).map((x) => x.n).join(' · ')}</span>
<span class="rcard__more">Ver ${r.nombre.toLowerCase()} ${ARROW}</span>
</span>
</a>
</li>`;

const modelCard = (m, i) => `<li data-in style="--i:${i % 4}"><a class="mcard" href="/repuestos/${m.slug}/"><small>${m.marca}</small><b>${m.modelo}</b><span>${ARROW}</span></a></li>`;

// ---------- Carrusel de la portada ----------
const SLIDES = [
  { key: 'quilmes', pic: 'h-local', alt: 'Pasillo de Repuestos Santa Fe con cajoneras y estanterías llenas de repuestos', t: 'Repuestos<br>en Quilmes', d: 'Frenos, embragues, suspensión y service para tu auto. Decinos qué auto tenés y te pasamos precio y stock por WhatsApp.', cta: 'Pedir precio por WhatsApp', msg: '', h1: true },
  { key: 'cuotas', pic: 'h-stock', alt: 'Estanterías con cajas de repuestos', t: '3 y 6 cuotas<br>sin interés', d: 'Con tarjetas de crédito bancarias, en repuestos y reparaciones. Consultá las promociones vigentes.', cta: 'Consultar las cuotas', msg: 'Quiero consultar por las cuotas sin interés.' },
  { key: 'taller', video: true, alt: 'Volante de motor en el rectificado de nuestro taller', t: 'Repará y pagá<br>la mitad', d: 'Traé tu embrague, tu volante o tus discos a nuestro taller: reparados cuestan hasta la mitad que uno nuevo.', cta: 'Cotizar mi reparación', msg: 'Quiero consultar por una reparación en el taller.' },
  { key: 'envios', pic: 'h-envios', alt: 'Utilitario de reparto de Repuestos Santa Fe', t: 'Envíos a<br>todo el país', d: 'Retirás en el local de Quilmes o te lo mandamos. Talleres con cuenta corriente.', cta: 'Consultar un envío', msg: 'Quiero consultar por un envío.' },
];
function carousel() {
  return `<section class="hero" aria-roledescription="carrusel" aria-label="Promociones y servicios" data-carousel>
<div class="hero__slides" id="contenido">
${SLIDES.map((s, i) => `<article class="slide${i === 0 ? ' is-on' : ''}" aria-roledescription="diapositiva" aria-label="${i + 1} de ${SLIDES.length}"${i ? ' aria-hidden="true"' : ''} data-key="${s.key}">
<div class="slide__media">${s.video ? `<video class="slide__video" data-src-d="/assets/img/taller-d.mp4" data-src-m="/assets/img/taller-m.mp4" poster="/assets/img/taller-d.webp" data-poster-m="/assets/img/taller-m.webp" muted loop playsinline preload="none" aria-label="${esc(s.alt)}"></video>` : bigPic(s.pic, s.alt, i === 0)}</div>
<div class="wrap slide__in">
${s.h1 ? `<h1 class="slide__t dsp">${s.t}</h1>` : `<h2 class="slide__t dsp">${s.t}</h2>`}
<p class="slide__d">${s.d}</p>
<a class="btn btn--lg" href="${wa(waMsg('', '').replace('Busco: (repuesto)', s.msg ? `Consulta: ${s.msg}` : 'Busco: (repuesto)'))}" data-place="slide-${s.key}" target="_blank" rel="noopener"${i ? ' tabindex="-1"' : ''}>${ICON_WA} ${s.cta}</a>
</div>
</article>`).join('\n')}
</div>
<div class="wrap hero__ui">
<div class="dots" role="group" aria-label="Elegir diapositiva">${SLIDES.map((s, i) => `<button type="button" class="dot${i === 0 ? ' is-on' : ''}" aria-label="Ver: ${esc(s.t.replace('<br>', ' '))}"${i === 0 ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div>
<div class="hero__ctrl"><button type="button" class="ctl" data-prev aria-label="Anterior">${ARROW}</button><button type="button" class="ctl" data-pause aria-label="Pausar el carrusel"><span class="ic-pause"></span></button><button type="button" class="ctl" data-next aria-label="Siguiente">${ARROW}</button></div>
</div>
</section>`;
}


const SUGIERE = [...new Set(rubros.flatMap((r) => r.items.map((i) => i.n)))];
function finder() {
  return `<section class="finder" aria-labelledby="finder-t">
<div class="wrap">
<form class="finder__box" data-finder action="https://wa.me/${site.wa}" method="get" target="_blank">
<h2 id="finder-t" class="finder__t dsp">¿Qué repuesto buscás?</h2>
<div class="finder__f"><label for="f-rep">Repuesto</label><input id="f-rep" name="rep" list="f-list" type="text" placeholder="Ej.: pastillas de freno" autocomplete="off"><datalist id="f-list">${SUGIERE.map((x) => `<option value="${esc(x)}">`).join('')}</datalist></div>
<div class="finder__f"><label for="f-auto">Auto, año y motor</label><input id="f-auto" name="auto" type="text" placeholder="Ej.: Gol Trend 2012 1.6" autocomplete="off"></div>
<a class="btn btn--lg finder__go" data-fsend href="${wa(waMsg('', ''))}" target="_blank" rel="noopener">${ICON_WA} Pedir precio</a>
<p class="finder__note">Te contesta una persona del mostrador, de lunes a sábado.</p>
</form>
</div>
</section>`;
}

// ---------- Inicio ----------
function home() {
  const html = head({
    title: 'Repuestos Santa Fe | Repuestos para autos en Quilmes: frenos, embragues y suspensión',
    desc: 'Casa de repuestos para autos en Quilmes con más de 50 años. Frenos, embragues, suspensión y service. Cuotas sin interés y taller de reparación. Pedí presupuesto por WhatsApp. Envíos a todo el país.',
    path: '/',
    graph: [faqLd(faqGeneral)],
  }) + header() + `
<main>
${carousel()}
${finder()}

<section class="facts" aria-label="Por qué elegirnos">
<div class="wrap facts__row">
<p><b>+50 años</b>en Quilmes, en la misma familia</p>
<p><b>${marcasRepuestos.length} marcas</b>de primera línea</p>
<p><b>Taller propio</b>reparación de embragues y volantes</p>
<p><b>Envíos</b>a todo el país</p>
</div>
</section>

<section class="section rubros" id="rubros" aria-labelledby="rubros-t">
<div class="wrap">
<div class="sec-head"><h2 id="rubros-t" class="dsp" data-in>Lo que vendemos</h2><p class="lead" data-in style="--i:1">Repuestos nuevos y reparados de las marcas que usan los talleres.</p></div>
<ul class="rgrid">
${rubros.map(rubroCard).join('\n')}
</ul>
</div>
</section>

${ticket()}

<section class="repara" id="reparacion" aria-labelledby="rep-t">
<div class="repara__media"><video data-src="/assets/img/taller-d.mp4" poster="/assets/img/taller-d.webp" width="1280" height="720" muted loop playsinline preload="none" aria-label="Volante de motor en el rectificado de nuestro taller"></video></div>
<div class="wrap repara__in">
<h2 id="rep-t" class="dsp" data-in>Repará y pagá la mitad</h2>
<p class="lead" data-in style="--i:1">En nuestro taller reparamos embragues, volantes y discos. Un repuesto reparado cuesta hasta la mitad que uno nuevo y sale con garantía del taller.</p>
<ul class="repara__list" data-in style="--i:2"><li>Discos y placas de embrague</li><li>Rectificado de volantes</li><li>Rectificado de discos y campanas de freno</li></ul>
<a class="btn btn--lg" data-in style="--i:3" href="${wa(waMsg('', '').replace('Busco: (repuesto)', 'Consulta: Quiero consultar por una reparación en el taller.'))}" data-place="reparacion" target="_blank" rel="noopener">${ICON_WA} Consultar reparación</a>
</div>
</section>

<section class="section catalogo" id="catalogo" aria-labelledby="cat-t">
<div class="wrap">
<div class="sec-head"><h2 id="cat-t" class="dsp" data-in>Todo el catálogo</h2><p class="lead" data-in style="--i:1">Tocá “Consultar” y te llega el mensaje armado por WhatsApp. No publicamos precios porque cambian seguido: te pasamos el del día.</p></div>
<div class="tabs" role="tablist" aria-label="Rubros" hidden>${rubros.map((r, i) => `<button role="tab" type="button" id="tab-${r.slug}" aria-controls="cat-${r.slug}" aria-selected="${i === 0}">${r.nombre}</button>`).join('')}</div>
${rubros.map((r) => `<div class="cat" id="cat-${r.slug}" role="tabpanel" aria-labelledby="tab-${r.slug}"><div class="cat__title"><h3 class="dsp">${r.nombre}</h3><a href="/${r.slug}/">Ver todo sobre ${r.nombre.toLowerCase()} ${ARROW}</a></div>${itemsList(r)}</div>`).join('\n')}
</div>
</section>

<section class="section modelos" aria-labelledby="mod-t">
<div class="wrap">
<div class="sec-head"><h2 id="mod-t" class="dsp" data-in>Buscá por tu auto</h2><p class="lead" data-in style="--i:1">Los modelos que más pasan por el mostrador, con lo que más se les gasta. Si el tuyo no está, también lo atendemos.</p></div>
<ul class="mgrid">${modelos.map(modelCard).join('')}<li data-in><a class="mcard mcard--all" href="/repuestos/"><small>Todos</small><b>Ver modelos</b><span>${ARROW}</span></a></li></ul>
</div>
</section>

<section class="section historia" id="historia" aria-labelledby="hist-t">
<div class="wrap hist__grid">
<figure class="hist__photo" data-in><img src="/assets/img/fundadores-1200.webp" srcset="/assets/img/fundadores-640.webp 640w, /assets/img/fundadores-1200.webp 1200w" sizes="(max-width:820px) 92vw, 40vw" alt="Los fundadores de Repuestos Santa Fe" width="1200" height="1600" loading="lazy"><figcaption>Los fundadores de Repuestos Santa Fe</figcaption></figure>
<div class="hist__text">
<h2 id="hist-t" class="dsp" data-in>Más de 50 años en Quilmes</h2>
<p class="lead" data-in style="--i:1">Repuestos Santa Fe la fundó Antonio Eleodoro Castillo y hoy la sigue llevando su familia. Empezamos con frenos y embragues, como todavía dice el cartel, y fuimos sumando suspensión, tren delantero y todo lo del service.</p>
<div class="facts2">
<div data-in><b>Talleres</b><span>Los talleres de la zona sur nos compran todos los días, muchos con cuenta corriente.</span></div>
<div data-in style="--i:1"><b>Particulares</b><span>Te explicamos qué lleva tu auto y por qué, sin venderte de más.</span></div>
</div>
<a class="btn btn--dark" data-in style="--i:2" href="${wa(waMsg('', ''))}" data-place="historia" target="_blank" rel="noopener">${ICON_WA} Hablar con el mostrador</a>
</div>
</div>
</section>

<section class="section local" id="local" aria-labelledby="local-t">
<div class="wrap local__grid">
<div class="local__card" data-in>
<h2 id="local-t" class="dsp">Vení al mostrador</h2>
<dl>
<div><dt>Dirección</dt><dd>${site.street}, ${site.city}, ${site.region}</dd></div>
<div><dt>Horario</dt><dd>Lunes a viernes de 8 a 17<br>Sábados de 8 a 12</dd></div>
<div><dt>WhatsApp</dt><dd><a href="${wa(waMsg('', ''))}" data-place="local" target="_blank" rel="noopener">${site.phoneDisplay}</a></dd></div>
<div><dt>Correo</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
<div><dt>Pagos</dt><dd>${site.pagos}</dd></div>
<div><dt>Zona</dt><dd>${site.zonas.join(', ')}. Envíos a todo el país.</dd></div>
</dl>
<div class="btn-row"><a class="btn btn--dark" href="${site.maps}" target="_blank" rel="noopener">${PIN} Cómo llegar</a><a class="btn btn--line" href="tel:${site.phoneIntl}" data-place="local">${ICON_TEL} Llamar</a></div>
</div>
<div class="local__pics" data-in style="--i:1">
<img class="a" src="/assets/img/local-frente-720.webp" alt="Frente del local de Repuestos Santa Fe en Av. Rodolfo López 680" width="720" height="540" loading="lazy">
<video class="b" data-src="/assets/img/volante-loop.mp4" poster="/assets/img/volante-poster.webp" width="640" height="640" muted loop playsinline preload="none" aria-label="Volante de motor girando en el rectificado"></video>
<img class="c" src="/assets/img/local-utilitario-800.webp" alt="Utilitario de reparto de Repuestos Santa Fe" width="800" height="450" loading="lazy">
</div>
</div>
</section>

${faqBlock(faqGeneral)}
</main>
` + footer();
  out('index.html', html);
}

// ---------- Rubros ----------
function rubroPage(r) {
  const path = `/${r.slug}/`;
  const crumbs = [['Inicio', '/'], [r.titulo.replace(' en Quilmes', ''), path]];
  const repChip = { frenos: ['Pastillas de freno', 'Discos de freno'], embragues: ['Kit de embrague'], 'suspension-y-tren-delantero': ['Amortiguadores', 'Tren delantero'], 'motor-y-mantenimiento': ['Kit de distribución', 'Aceite y filtros'] }[r.slug];
  const html = head({ title: r.seoTitle, desc: r.desc, path, graph: [crumbsLd(crumbs), faqLd(r.faq), { '@type': 'Service', name: r.titulo, serviceType: `Venta de repuestos de ${r.nombre.toLowerCase()}`, provider: { '@id': STORE_ID }, areaServed: site.zonas.map((z) => ({ '@type': 'City', name: z })), url: `${site.url}${path}` }] })
    + header('rep') + `
<main>
${pageHero({ h1: r.titulo, lead: r.bajada, ban: RUBRO_BAN[r.slug], crumbs, waText: waMsg(r.items[0].n, '') })}
<section class="section" aria-labelledby="items-t">
<div class="wrap">
<div class="sec-head"><h2 id="items-t" class="dsp" data-in>Qué tenemos</h2><p class="lead" data-in style="--i:1">Tocá “Consultar” y te llega el mensaje armado por WhatsApp con el repuesto.</p></div>
${itemsList(r)}
</div>
</section>
<section class="section section--alt" aria-labelledby="sen-t">
<div class="wrap split">
<div class="split__aside"><h2 id="sen-t" class="dsp" data-in>¿Cuándo hay que cambiarlo?</h2><figure class="photo-card" data-in><img src="/assets/img/${r.foto2}.webp" alt="${esc(r.foto2Alt)}" width="480" height="480" loading="lazy"></figure></div>
<div><ul class="signals">${r.señales.map((s, i) => `<li data-in style="--i:${i % 3}"><span class="signals__ic" aria-hidden="true">!</span><span>${s}</span></li>`).join('')}</ul>
<p class="lead" data-in>¿Notás alguna de estas señales? Mandanos el modelo del auto y te decimos qué repuesto lleva.</p></div>
</div>
</section>
${ticket({ reps: repChip, title: { frenos: 'Presupuesto de frenos', embragues: 'Presupuesto de embrague', 'suspension-y-tren-delantero': 'Presupuesto de suspensión', 'motor-y-mantenimiento': 'Presupuesto del service' }[r.slug] })}
<section class="section" aria-labelledby="mar-t">
<div class="wrap split">
<h2 id="mar-t" class="dsp" data-in>Marcas que trabajamos</h2>
<ul class="brands" data-in>${r.marcas.map((m) => `<li>${m}</li>`).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="modr-t">
<div class="wrap">
<div class="sec-head"><h2 id="modr-t" class="dsp" data-in>${r.nombre} por modelo</h2></div>
<ul class="mgrid">${modelos.map(modelCard).join('')}</ul>
</div>
</section>
${localStrip()}
${faqBlock(r.faq, `Preguntas sobre ${r.nombre.toLowerCase()}`)}
</main>
` + footer();
  out(`${r.slug}/index.html`, html);
}

// ---------- Modelos ----------
function modeloPage(m) {
  const path = `/repuestos/${m.slug}/`;
  const nombre = `${m.marca} ${m.modelo}`;
  const corto = esc(m.modelo.split(' y ')[0]);
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', '/repuestos/'], [nombre, path]];
  const faq = [
    [`¿Tienen repuestos para ${nombre}?`, `Sí. Trabajamos frenos, embragues, suspensión y service para ${nombre}. Escribinos por WhatsApp con el año y el motor y te confirmamos precio y stock.`],
    ['¿Qué datos necesitan para cotizar?', m.dato],
    ['¿Hacen envíos?', 'Sí, enviamos a todo el país. En Quilmes y alrededores podés retirar por el local de lunes a viernes de 8 a 17 y sábados de 8 a 12.'],
  ];
  const otros = modelos.filter((x) => x.slug !== m.slug);
  const html = head({
    title: `Repuestos para ${nombre} en Quilmes | Repuestos Santa Fe`,
    desc: `Repuestos para ${nombre} en Quilmes: frenos, embrague, suspensión y service. ${m.motores}. Pedí presupuesto por WhatsApp con el año y el motor.`,
    path, graph: [crumbsLd(crumbs), faqLd(faq)],
  }) + header('mod') + `
<main>
${pageHero({ h1: `Repuestos para ${nombre}`, lead: m.intro, ban: RUBRO_BAN[m.tipico[0][2]], crumbs, waText: waMsg('', nombre) })}
<section class="section" aria-labelledby="gasta-t">
<div class="wrap">
<div class="sec-head"><h2 id="gasta-t" class="dsp" data-in>Lo que más se le gasta al ${corto}</h2></div>
<ul class="wear">${m.tipico.map(([t, d, rs], i) => { const r = rubros.find((x) => x.slug === rs); return `<li class="wear__item" data-in style="--i:${i % 3}"><span class="wear__pic">${cardPic(rs)}</span><span class="wear__tag">${r.nombre}</span><h3>${t}</h3><p>${d}</p><a href="/${rs}/">Ver ${r.nombre.toLowerCase()} ${ARROW}</a></li>`; }).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="ver-t">
<div class="wrap split">
<h2 id="ver-t" class="dsp" data-in>Versiones y motores</h2>
<div class="info-card" data-in style="--i:1"><p class="lead">${m.motores}.</p><p class="note">${m.dato}</p></div>
</div>
</section>
${ticket({ marca: m.marca, modelo: m.modelo, title: `Presupuesto para tu ${corto}` })}
<section class="section section--alt" aria-labelledby="otros-t">
<div class="wrap">
<div class="sec-head"><h2 id="otros-t" class="dsp" data-in>Otros modelos</h2></div>
<ul class="mgrid">${otros.map(modelCard).join('')}<li data-in><a class="mcard mcard--all" href="/repuestos/"><small>Todos</small><b>Ver modelos</b><span>${ARROW}</span></a></li></ul>
</div>
</section>
${localStrip()}
${faqBlock(faq, `Preguntas sobre el ${corto}`)}
</main>
` + footer();
  out(`repuestos/${m.slug}/index.html`, html);
}

function modelosHub() {
  const path = '/repuestos/';
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', path]];
  const html = head({
    title: 'Repuestos por modelo de auto en Quilmes | Repuestos Santa Fe',
    desc: 'Repuestos para Peugeot 206, 207 y 208, VW Gol, Fiat Palio y Siena, Chevrolet Corsa y Classic, Renault Clio y Kangoo, Ford Fiesta y Ka y muchos más, en Quilmes.',
    path, graph: [crumbsLd(crumbs)],
  }) + header('mod') + `
<main>
${pageHero({ h1: 'Repuestos por modelo', lead: 'Elegí tu auto y mirá lo que más se le gasta. Si tu modelo no está en la lista, escribinos igual: trabajamos casi todas las marcas que andan en Argentina.', ban: 'b-estanterias', crumbs, waText: waMsg('', '') })}
<section class="section" aria-labelledby="lista-t">
<div class="wrap">
<div class="sec-head"><h2 id="lista-t" class="dsp" data-in>Modelos</h2></div>
<ul class="mgrid">${modelos.map(modelCard).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="mas-t">
<div class="wrap split">
<h2 id="mas-t" class="dsp" data-in>También atendemos</h2>
<ul class="brands" data-in>${otrosModelos.map((o) => `<li>${o}</li>`).join('')}</ul>
</div>
</section>
${ticket()}
<section class="section" aria-labelledby="rub-t">
<div class="wrap">
<div class="sec-head"><h2 id="rub-t" class="dsp" data-in>Por rubro</h2></div>
<ul class="rgrid">${rubros.map(rubroCard).join('')}</ul>
</div>
</section>
</main>
` + footer();
  out('repuestos/index.html', html);
}

// ---------- Guías ----------
function guiaPage(g) {
  const path = `/guias/${g.slug}/`;
  const crumbs = [['Inicio', '/'], ['Guías', '/guias/'], [g.titulo, path]];
  const r = rubros.find((x) => x.slug === g.rubro);
  const art = { '@type': 'Article', headline: g.titulo, description: g.desc, datePublished: g.fecha, dateModified: TODAY, inLanguage: 'es-AR', image: `${site.url}/assets/img/${g.foto}.webp`, author: { '@type': 'Organization', name: site.name, url: `${site.url}/` }, publisher: { '@id': STORE_ID }, mainEntityOfPage: `${site.url}${path}` };
  const html = head({ title: g.seoTitle, desc: g.desc, path, type: 'article', graph: [crumbsLd(crumbs), art] }) + header('guias') + `
<main>
${pageHero({ h1: g.titulo, lead: g.intro, ban: RUBRO_BAN[g.rubro], crumbs, waText: waMsg('', ''), secondary: `<a class="btn btn--ghost" href="/${r.slug}/">Ver ${r.nombre.toLowerCase()}</a>` })}
<section class="section" aria-label="Guía">
<div class="wrap">
<article class="article">
<figure class="article__photo"><img src="/assets/img/${g.foto}.webp" alt="" width="1100" height="620" loading="lazy"></figure>
<p class="note">Publicado el ${fecha(g.fecha)} por el equipo de Repuestos Santa Fe.</p>
<ol>${g.partes.map(([t, d]) => `<li data-in><h2>${t}</h2><p>${d}</p></li>`).join('')}</ol>
<div class="article__end"><p class="lead"><strong>${g.cierre}</strong></p>
<a class="btn" href="${wa(waMsg('', ''))}" data-place="guia" target="_blank" rel="noopener">${ICON_WA} Consultar por WhatsApp</a></div>
</article>
</div>
</section>
<section class="section section--alt" aria-labelledby="mas-guias-t">
<div class="wrap">
<div class="sec-head"><h2 id="mas-guias-t" class="dsp" data-in>Más guías</h2></div>
<ul class="guide-list">${guias.filter((x) => x.slug !== g.slug).map(guideCard).join('')}</ul>
</div>
</section>
</main>
` + footer();
  out(`guias/${g.slug}/index.html`, html);
}
const guideCard = (x, i) => `<li data-in style="--i:${i % 3}"><a href="/guias/${x.slug}/"><img src="/assets/img/${x.foto}.webp" alt="" width="600" height="400" loading="lazy"><span class="guide-list__b"><span class="wear__tag">Guía</span><strong>${x.titulo}</strong><span>${x.desc}</span></span></a></li>`;

function guiasHub() {
  const path = '/guias/';
  const crumbs = [['Inicio', '/'], ['Guías', path]];
  const html = head({ title: 'Guías para cuidar tu auto: frenos, embrague y aceite | Repuestos Santa Fe', desc: 'Consejos simples del mostrador de Repuestos Santa Fe: cuándo cambiar pastillas, cómo cuidar el embrague y qué aceite usar.', path, graph: [crumbsLd(crumbs)] }) + header('guias') + `
<main>
${pageHero({ h1: 'Guías para cuidar tu auto', lead: 'Lo que explicamos todos los días en el mostrador, por escrito: señales de desgaste, hábitos que rompen piezas y cómo elegir bien.', ban: 'b-frenos', crumbs, waText: waMsg('', '') })}
<section class="section" aria-labelledby="g-t">
<div class="wrap">
<div class="sec-head"><h2 id="g-t" class="dsp" data-in>Todas las guías</h2></div>
<ul class="guide-list">${guias.map(guideCard).join('')}</ul>
</div>
</section>
${ticket()}
</main>
` + footer();
  out('guias/index.html', html);
}

// ---------- Redirecciones de la web vieja y 404 ----------
function redirect(from, to) {
  out(from, `<!DOCTYPE html><html lang="es-AR"><head><meta charset="utf-8"><title>Repuestos Santa Fe</title><link rel="canonical" href="${site.url}${to}"><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script></head><body><p><a href="${to}">Seguir a la nueva página</a></p></body></html>`);
  pages.pop();
}
function notFound() {
  const html = head({ title: 'Página no encontrada | Repuestos Santa Fe', desc: 'La página que buscás no existe. Pedí tu repuesto por WhatsApp.', path: '/404.html' }).replace('index, follow', 'noindex') + header() + `
<main>
${pageHero({ h1: 'Esta página no existe', lead: 'Puede que la hayamos movido. Lo que buscás seguro está en el inicio, o escribinos directo por WhatsApp.', ban: 'b-deposito', crumbs: [['Inicio', '/'], ['No encontrada', '/404.html']], waText: waMsg('', ''), secondary: '<a class="btn btn--ghost" href="/">Ir al inicio</a>' })}
</main>
` + footer();
  out('404.html', html); pages.pop();
}

// ---------- Archivos para buscadores ----------
function seoFiles() {
  const pri = (p) => (p === 'index.html' ? '1.0' : p.split('/').length === 2 ? '0.9' : '0.7');
  const urls = pages.map((p) => `<url><loc>${site.url}/${p.replace(/index\.html$/, '')}</loc><lastmod>${TODAY}</lastmod><priority>${pri(p)}</priority></url>`);
  writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
  writeFileSync(join(ROOT, 'site.webmanifest'), JSON.stringify({ name: site.name, short_name: 'Santa Fe', start_url: '/', display: 'standalone', background_color: '#0b0b0b', theme_color: '#0b0b0b', icons: [{ src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1));
  writeFileSync(join(ROOT, 'llms.txt'), `# ${site.name}\n\n> Casa de repuestos para autos en ${site.street}, ${site.city}, ${site.region}, Argentina. Más de 50 años. Frenos, embragues, suspensión y tren delantero, distribución, encendido, filtros y fluidos. Repuestos nuevos y reparados. Atiende particulares y talleres (cuenta corriente). Envíos a todo el país.\n\n- Presupuestos por WhatsApp: ${site.phoneIntl} (https://wa.me/${site.wa})\n- Horario: lunes a viernes de 8 a 17, sábados de 8 a 12\n- Pagos: ${site.pagos}\n- Marcas: ${marcasRepuestos.join(', ')}\n\n## Rubros\n${rubros.map((r) => `- [${r.titulo}](${site.url}/${r.slug}/): ${r.desc}`).join('\n')}\n\n## Modelos\n${modelos.map((m) => `- [Repuestos para ${m.marca} ${m.modelo}](${site.url}/repuestos/${m.slug}/)`).join('\n')}\n\n## Guías\n${guias.map((g) => `- [${g.titulo}](${site.url}/guias/${g.slug}/)`).join('\n')}\n`);
}

home();
rubros.forEach(rubroPage);
modelosHub();
modelos.forEach(modeloPage);
guiasHub();
guias.forEach(guiaPage);
notFound();
redirect('nav/repuestos-del-automotor.html', '/repuestos/');
redirect('nav/acerca-de-nosotros.html', '/#historia');
redirect('nav/blog.html', '/guias/');
redirect('nav/ubicacion.html', '/#local');
redirect('nav/accesorios.html', '/');
seoFiles();
console.log(`${pages.length} páginas indexables generadas`);
