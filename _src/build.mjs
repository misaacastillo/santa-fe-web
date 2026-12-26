// Genera la web estática. Uso: node _src/build.mjs  (desde la raíz del repo)
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, rubros as rubrosBase, modelos as modelosBase, otrosModelos, faqGeneral, guias, marcasRepuestos, promos } from './data.mjs';
import { masItems, rubrosNuevos, modelosNuevos, paginas, pedidosModelo } from './catalogo.mjs';
import { modelosMas } from './modelos-mas.mjs';
import { marcasAuto } from './marcas.mjs';
import { chinos, marcasChinas } from './chinos.mjs';

// `rubros` son los 4 de las tarjetas de la portada; `todos` suma los que viven en el catálogo.
const rubros = rubrosBase.map((r) => ({ ...r, items: [...r.items.filter((i) => i.n !== 'Herramientas'), ...(masItems[r.slug] || [])] }));
const todos = [...rubros, ...rubrosNuevos];
const modelos = [...modelosBase, ...modelosNuevos, ...modelosMas];
const POPULARES = ['peugeot-206', 'volkswagen-gol', 'chevrolet-corsa-classic', 'fiat-palio-siena', 'peugeot-207', 'fiat-cronos-argo-mobi', 'renault-clio-kangoo', 'ford-fiesta-ka', 'volkswagen-fox-suran', 'chevrolet-onix-prisma', 'peugeot-208', 'peugeot-partner-citroen-berlingo'].map((x) => modelos.find((m) => m.slug === x));
const min = (r) => r.nombre.toLowerCase().replace('vtv', 'VTV');
// Repuestos con página propia: el nombre del catálogo enlaza ahí
const PAGINA_DE = { 'Pastillas de freno': 'pastillas-de-freno', 'Kit de embrague': 'kit-de-embrague', 'Discos de embrague': 'reparacion-de-embragues', 'Volantes de motor': 'rectificacion-de-discos-y-volantes', 'Embragues de camión': 'embragues-de-camion', 'Rectificado de campanas y cintas': 'rectificacion-de-discos-y-volantes', Amortiguadores: 'amortiguadores', Filtros: 'filtros', 'Bujías': 'bujias', 'Bujías y cables': 'bujias', 'Kits de distribución': 'kit-de-distribucion', 'Rulemanes de rueda': 'rulemanes' };

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TODAY = '2026-12-24';
const V = '20261226h';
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
  telephone: site.phoneIntl, email: site.email, priceRange: '$$', currenciesAccepted: 'ARS', paymentAccepted: 'Efectivo, Transferencia, Mercado Pago, Visa, Mastercard, Naranja X',
  address: { '@type': 'PostalAddress', streetAddress: site.street, addressLocality: site.city, addressRegion: site.region, postalCode: site.postal, addressCountry: 'AR' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: site.maps,
  openingHoursSpecification: site.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.schema, opens: h.open, closes: h.close })),
  areaServed: [...site.zonas.map((z) => ({ '@type': 'City', name: z })), { '@type': 'Country', name: 'Argentina' }],
  sameAs: [site.instagram, site.facebook],
  founder: { '@type': 'Person', name: 'Antonio Eleodoro Castillo' },
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Repuestos para autos', itemListElement: todos.map((r) => ({ '@type': 'OfferCatalog', name: r.nombre, url: `${site.url}/${r.slug}/`, description: r.items.map((i) => i.n).join(', ') })) },
};
const crumbsLd = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.url}${url}` })) });
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const ld = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;


// ---------- Identidad: header negro, Archivo Expanded cursiva, fotos enteras ----------
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
// Título de marca: 'Grande|línea fina con la *clave* en rojo'
const plano = (t) => t.replace(/&nbsp;/g, ' ').replace(/\|/g, ' ').replace(/\*/g, '');
const tit = (t) => { const [a, b] = t.split('|'); return `<span class="t1">${a}</span>${b ? ` <span class="t2">${b.replace(/\*([^*]+)\*/g, '<b>$1</b>')}</span>` : ''}`; };
const largo = (t) => Math.max(...t.split('|')[0].replace(/&nbsp;/g, '_').split(' ').map((w) => w.length));
const H = (tag, t, { id = '', cls = '', anim = true } = {}) => `<${tag}${id ? ` id="${id}"` : ''} class="dsp tt${cls ? ` ${cls}` : ''}"${anim ? ' data-in' : ''} style="--n:${largo(t)}">${tit(t)}</${tag}>`;

// Repuestos reales sin fondo: [ancho, alto]. Cada uno tiene su estela en v-<clave>-g.webp
const FOTO = { disco: [585, 412], pastilla: [680, 268], 'pastilla-dorso': [680, 264], placa: [680, 851], 'disco-emb': [680, 535], crapodina: [560, 465], 'amort-1': [680, 454], 'amort-2': [680, 522], liquido: [520, 883], aceite: [287, 414],
  'opt-song': [680, 295], 'opt-jolion': [680, 377], 'opt-tiggo4': [680, 302], 'opt-dolphin': [680, 351], 'opt-coolray': [560, 265], 'opt-x70': [560, 250], 'faro-mini': [680, 200], 'tira-mini': [760, 118], tuercas: [520, 477], 'past-bj30': [600, 237], 'past-bj30-d': [600, 233], bujia: [560, 301], bieleta: [560, 521], led: [480, 793] };
// Composiciones: [foto, ancho %, centro x %, centro y %, giro, de dónde viene (dx, dy), espejo]
const ESCENA = {
  mix: [['disco', 50, 27, 31, 10, -1, -.7], ['placa', 40, 71, 33, -10, 1, -.7], ['pastilla', 50, 31, 74, -12, -1, .5], ['crapodina', 30, 68, 77, 8, 1, .5]],
  cuotas: [['placa', 38, 27, 30, 12, -1, -.7], ['disco', 48, 70, 26, -8, 1, -.7], ['bieleta', 38, 50, 73, 4, 0, 1], ['led', 26, 20, 77, -10, -1, .5], ['bujia', 38, 81, 72, 2, 1, .5]],
  embragues: [['placa', 45, 30, 38, 12, -1, -.7], ['disco-emb', 51, 68, 40, -10, 1, -.7], ['crapodina', 34, 50, 79, -6, 0, 1]],
  frenos: [['disco', 52, 29, 34, 8, -1, -.7], ['disco', 52, 70, 37, -8, 1, -.7, 1], ['pastilla', 44, 28, 77, -10, -1, .5], ['pastilla-dorso', 44, 71, 79, 10, 1, .5, 1]],
  'suspension-y-tren-delantero': [['amort-1', 66, 36, 40, 28, -1, -.7], ['amort-2', 66, 66, 42, -28, 1, -.7, 1], ['disco', 36, 50, 82, -4, 0, 1]],
  'motor-y-mantenimiento': [['aceite', 44, 34, 46, -8, -1, -.6], ['liquido', 31, 70, 56, 10, 1, -.4]],
  pastillas: [['pastilla', 70, 42, 32, -8, -1, -.7], ['pastilla-dorso', 70, 58, 70, 8, 1, .5, 1]],
  chinos: [['opt-song', 54, 27, 26, 14, -1, -.7], ['opt-jolion', 52, 71, 27, -14, 1, -.7, 1], ['opt-tiggo4', 55, 29, 70, -8, -1, .5], ['opt-dolphin', 54, 72, 70, 14, 1, .5, 1]],
  byd: [['faro-mini', 66, 36, 24, -10, -1, -.7], ['tira-mini', 88, 52, 50, 5, 1, -.3], ['tuercas', 38, 62, 76, 0, 1, .5]],
  amortiguadores: [['amort-1', 82, 38, 48, 26, -1, -.7], ['amort-2', 82, 64, 50, -26, 1, -.7, 1]],
};
// Foto sola para el encabezado: 'corte' = foto con la diagonal de la marca, 'suelta' = producto sobre blanco
const PIC = {
  'encendido-y-luces': ['c-bujias-y-cables-900', 900, 900, 'suelta', 'Cables y bujía de encendido'],
  'accesorios-y-vtv': ['c-crique-900', 900, 900, 'suelta', 'Crique hidráulico tipo carrito'],
  'reparacion-de-embragues': ['embrague-manos-736', 736, 495, 'corte', 'Embrague en la mano, listo para revisar'],
  'rectificacion-de-discos-y-volantes': ['diag-taller', 720, 800, 'corte', 'Volante de motor en la rectificadora del taller'],
  'kit-de-distribucion': ['c-kit-distribucion-900', 900, 900, 'suelta', 'Correa de distribución con su tensor'],
  filtros: ['c-filtros-900', 900, 900, 'suelta', 'Filtros de aceite, aire y combustible'],
  bujias: ['c-bujias-y-cables-900', 900, 900, 'suelta', 'Cables y bujía de encendido'],
  rulemanes: ['c-ruleman-900', 900, 900, 'suelta', 'Ruleman de bolillas'],
};
const BAN = { 'fluidos-y-lubricantes': 'motor-y-mantenimiento', 'pastillas-de-freno': 'pastillas', 'kit-de-embrague': 'embragues', 'embragues-de-camion': 'embragues', amortiguadores: 'amortiguadores' };
const visual = (k) => { const p = PIC[k]; return p ? `<div class="bpic bpic--${p[3].replace(' ', ' bpic--')}"><img src="/assets/img/${p[0]}.webp" width="${p[1]}" height="${p[2]}" alt="${esc(p[4])}" fetchpriority="high"></div>` : escena(ESCENA[BAN[k] || k] || ESCENA.mix, { eager: true, cls: 'stage--ban', anim: true }); };
// Versión chica para las tarjetas de rubro
const MINI = {
  frenos: [['disco', 66, 42, 40, 8, -1, -.7], ['pastilla', 56, 64, 74, -10, 1, .5]],
  embragues: [['placa', 46, 32, 46, 10, -1, -.7], ['disco-emb', 54, 67, 54, -10, 1, .4]],
  'suspension-y-tren-delantero': [['amort-1', 72, 40, 48, 26, -1, -.7], ['amort-2', 72, 62, 50, -26, 1, -.7, 1]],
  'motor-y-mantenimiento': [['aceite', 40, 36, 48, -7, -1, -.6], ['liquido', 29, 68, 55, 9, 1, .4]],
};
const img = (f, cls, w, h, attrs) => `<img class="${cls}" src="/assets/img/v-${f}.webp" width="${w}" height="${h}" alt="" decoding="async"${attrs}>`;
function escena(piezas, { eager = false, cls = '', anim = false } = {}) {
  const at = eager ? '' : ' loading="lazy"';
  return `<span class="stage${cls ? ` ${cls}` : ''}"${anim ? ' data-in' : ''} aria-hidden="true"><span class="floor"></span>${piezas.map(([f, w, x, y, rot, dx, dy, esp], i) => {
    const [a, b] = FOTO[f];
    return `<span class="fly" style="--w:${w}%;--x:${x}%;--y:${y}%;--r:${rot}deg;--dx:${dx};--dy:${dy};--m:${esp ? -1 : 1};--k:${i};aspect-ratio:${a}/${b}">${img(`${f}-g`, 'fly__g fly__g--2', 228, Math.round(180 * b / a) + 48, at)}${img(`${f}-g`, 'fly__g', 228, Math.round(180 * b / a) + 48, at)}${img(f, 'fly__p', a, b, eager && i < 2 ? ' fetchpriority="high"' : at)}</span>`;
  }).join('')}</span>`;
}
const cardPic = (slug) => (MINI[slug] ? escena(MINI[slug], { cls: 'stage--mini' }) : `<span class="wear__foto"><img src="/assets/img/${PIC[slug][0]}.webp" alt="" width="${PIC[slug][1]}" height="${PIC[slug][2]}" loading="lazy"></span>`);
const barra = (items, label, cls = '') => `<ul class="barra${cls ? ` ${cls}` : ''}" aria-label="${label}" data-in>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
// [archivo, ancho, alto, nombre]. El tamaño sale de la proporción: todos ocupan la misma superficie, así ninguno se ve más chico.
const LOGOS = [['m-frasle.webp', 300, 123, 'Fras-le', 1], ['m-cobreq.webp', 600, 116, 'Cobreq', 1], ['m-litton.webp', 460, 76, 'Litton'], ['m-fremax.webp', 165, 26, 'Fremax'], ['m-luk.svg', 184, 120, 'LuK'], ['m-sachs.svg', 152, 100, 'Sachs'], ['m-skf.svg', 120, 29, 'SKF'], ['m-bosch.svg', 433, 97, 'Bosch']];
const logo = ([f, w, h, n, tinte], alt) => { const p = w / h, a = Math.min(50, Math.sqrt(5000 / p)); return `<li><img${tinte ? '' : ' class="cr"'} src="/assets/img/${f}" width="${Math.round(a * p)}" height="${Math.round(a)}" style="--a:${a.toFixed(1)}px;--p:${p.toFixed(3)}" alt="${alt ? esc(n) : ''}" loading="lazy"></li>`; };
const barraMarcas = () => `<div class="barra barra--pasa" data-in><ul aria-label="Algunas de las marcas que trabajamos">${LOGOS.map((l) => logo(l, true)).join('')}</ul><ul aria-hidden="true">${LOGOS.map((l) => logo(l, false)).join('')}</ul></div>`;
// Logos de autos chinos, todos en blanco sobre la barra negra
const LOGOS_CH = [['m-byd.svg', 400, 100, 'BYD'], ['m-baic.svg', 1000, 196, 'BAIC'], ['m-chery.svg', 500, 192, 'Chery'], ['m-mg.webp', 220, 219, 'MG'], ['m-geely.svg', 151, 25, 'Geely'], ['m-haval.svg', 1889, 231, 'Haval'], ['m-jetour.webp', 520, 50, 'Jetour'], ['m-gwm.svg', 500, 92, 'GWM'], ['m-forthing.webp', 620, 36, 'Forthing'], ['m-lynk.webp', 420, 59, 'Lynk & Co']];
// Fijas: se ven todas juntas, en las filas que hagan falta
// En el banner van solo las marcas con ópticas de la lista de Misael; la página de autos chinos muestra todas
const CH_BANNER = ['BYD', 'BAIC', 'Chery', 'Geely', 'Jetour', 'GWM', 'Lynk & Co'].map((n) => LOGOS_CH.find((l) => l[3] === n));
const barraChinos = (cls = '', marcas = LOGOS_CH) => `<ul class="barra barra--ch${cls}" aria-label="Marcas de autos chinos que trabajamos a pedido" data-in>${marcas.map((l) => logo([...l, 1], true)).join('')}</ul>`;
const BARRA_PAGOS = ['<img src="/assets/img/pago-visa.svg" width="120" height="39" alt="Visa" loading="lazy">', '<img class="alto cr" src="/assets/img/pago-mastercard.svg" width="80" height="60" alt="Mastercard" loading="lazy">', '<span class="mp"><img class="cr" src="/assets/img/pago-mercadopago.svg" width="120" height="84" alt="" loading="lazy">Mercado Pago</span>', '<img class="cr nx" src="/assets/img/pago-naranjax.svg" width="200" height="60" alt="Naranja X" loading="lazy">'];
// En el carrusel, Mercado Pago va solo con el logo. En celular los logos van sueltos y en negro (los pinta el CSS); Mastercard tiene su versión para que se distingan los dos círculos.
const BARRA_PAGOS_LOGOS = BARRA_PAGOS.map((x) => x.replace('alt="" loading="lazy">Mercado Pago', 'alt="Mercado Pago" loading="lazy">')
  .replace(/<img[^>]*pago-mastercard\.svg[^>]*>/, (img) => `<picture><source media="(max-width:760px)" srcset="/assets/img/pago-mastercard-negro.svg">${img}</picture>`));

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
<meta name="theme-color" content="#ffffff">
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
<script>document.documentElement.className = 'js'</script>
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
<a class="top__logo" href="/" aria-label="Repuestos Santa Fe, inicio"><img src="/assets/img/logo-rojo-negro.webp" width="884" height="158" alt="Repuestos Santa Fe"></a>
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

const marcasTicket = ['Volkswagen', 'Chevrolet', 'Fiat', 'Renault', 'Peugeot', 'Ford', 'Toyota', 'Citroën', 'Honda', 'Nissan', 'Jeep', 'Hyundai', 'Kia', 'Chery', 'Suzuki', 'Mitsubishi', 'Mercedes-Benz', 'Iveco', 'Audi', 'BMW', 'BYD', 'Dodge', 'RAM', 'Seat', 'Alfa Romeo', 'BAIC', 'GWM / Haval', 'Geely', 'Jetour', 'Lynk & Co', 'Forthing', 'MG'];
// Sugerencias para el casillero "Modelo": todos los de las páginas más los que se atienden sin página propia.
const sueltos = [...new Set([...modelos.flatMap((m) => m.modelo.split(/ y | e |, /).map((x) => x.replace(/ Compact$/, ''))), ...otrosModelos.flatMap(([, l]) => l), ...chinos.marcas.flatMap(([x, l]) => (x === 'Lynk & Co' ? l.map((y) => `Lynk & Co ${y}`) : l))])].sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
const chipsTicket = ['Pastillas de freno', 'Discos de freno', 'Kit de embrague', 'Amortiguadores', 'Kit de distribución', 'Tren delantero', 'Aceite y filtros'];

function ticket({ id = 'pedido', marca = '', modelo = '', reps = [], antes = [], title = 'Armá|tu *pedido*', lead = 'Elegí el repuesto, contanos qué auto tenés y mandalo por WhatsApp. Te respondemos con precio y stock.' } = {}) {
  const chips = [...new Set([...reps, ...antes, ...chipsTicket])].slice(0, 8);
  const auto = [marca, modelo].filter(Boolean).join(' ');
  return `<section class="pedido section" id="${id}" aria-labelledby="${id}-t">
<div class="wrap">
<form class="order" data-ticket action="https://wa.me/${site.wa}" method="get" target="_blank">
<div class="order__intro" data-in>
${H('h2', title, { id: `${id}-t` })}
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
<div class="field"><label for="${id}-modelo">Modelo</label><input id="${id}-modelo" name="modelo" type="text" list="${id}-modelos" placeholder="Ej.: 206" value="${esc(modelo)}" autocomplete="off"><datalist id="${id}-modelos">${sueltos.map((x) => `<option value="${esc(x)}">`).join('')}</datalist></div>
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

function faqBlock(list, title = 'Preguntas|*frecuentes*', id = 'preguntas') {
  return `<section class="faq section" id="${id}" aria-labelledby="${id}-t">
<div class="wrap faq__grid">
<div>${H('h2', title, { id: `${id}-t` })}<p class="lead" data-in style="--i:1">¿Otra duda? Escribinos y te contesta alguien del mostrador.</p><a class="lnk" data-in style="--i:2" href="${wa(waMsg('', ''))}" data-place="faq" target="_blank" rel="noopener">Preguntar por WhatsApp ${ARROW}</a></div>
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
${H('p', '¿Qué repuesto|estás *buscando*?')}
<a class="btn btn--lg" href="${wa(waMsg('', ''))}" data-place="footer-cta" target="_blank" rel="noopener">${ICON_WA} Consultar por WhatsApp</a>
</div>
${barra(BARRA_PAGOS, 'Medios de pago')}
<div class="foot__grid">
<div class="foot__brand"><img src="/assets/img/logo-rojo-negro.webp" width="884" height="158" alt="Repuestos Santa Fe" loading="lazy"><p>Casa de repuestos para autos en Quilmes desde hace más de 50 años. ${site.lema}.</p><div class="social"><a href="${site.instagram}" rel="noopener" target="_blank">Instagram</a><a href="${site.facebook}" rel="noopener" target="_blank">Facebook</a><a href="${site.maps}" rel="noopener" target="_blank">Google Maps</a></div></div>
<div><h2>Repuestos</h2><ul>${todos.map((r) => `<li><a href="/${r.slug}/">${r.nombre === 'Suspensión' ? 'Suspensión y tren delantero' : r.nombre === 'Mantenimiento' ? 'Motor y mantenimiento' : r.nombre}</a></li>`).join('')}<li><a href="/catalogo/">Catálogo completo</a></li></ul></div>
<div><h2>Lo más buscado</h2><ul>${paginas.map((p) => `<li><a href="/${p.slug}/">${p.nombre}</a></li>`).join('')}</ul></div>
<div><h2>Por marca</h2><ul>${marcasAuto.map((b) => `<li><a href="/repuestos/${b.slug}/">Repuestos ${b.marca}</a></li>`).join('')}${marcasChinas.map((b) => `<li><a href="/repuestos/${b.slug}/">Repuestos ${b.marca}</a></li>`).join('')}<li><a href="/repuestos/chery-tiggo-qq/">Repuestos Chery</a></li><li><a href="/${chinos.slug}/">Repuestos autos chinos</a></li><li><a href="/repuestos/">Todos los modelos</a></li></ul></div>
<div><h2>Guías</h2><ul>${guias.map((g) => `<li><a href="/guias/${g.slug}/">${g.titulo}</a></li>`).join('')}</ul></div>
<div><h2>Contacto</h2><address>${site.street}<br>${site.city}, ${site.region}<br><a href="tel:${site.phoneIntl}" data-place="footer">${site.phoneDisplay}</a><br><a href="mailto:${site.email}">${site.email}</a><br>Lun a vie 8 a 17 · Sáb 8 a 12</address></div>
</div>
<div class="foot__end"><span>© ${TODAY.slice(0, 4)} Repuestos Santa Fe. Envíos a todo el país.</span><span class="credits">Fotos de discos, mordazas y motor: Envy fstop (CC BY-SA 4.0), Bill Abbott (CC BY-SA 2.0) y Shixart1985 (CC BY 2.0), vía <a href="https://commons.wikimedia.org" rel="noopener" target="_blank">Wikimedia Commons</a>. <a href="/creditos/">Todos los créditos</a>.</span></div>
</div>
</footer>
<a class="wa-float" href="${wa(waMsg('', ''))}" data-place="flotante" target="_blank" rel="noopener" aria-label="Pedir presupuesto por WhatsApp">${ICON_WA}<span>Presupuesto</span></a>
<script src="/assets/js/site.js?v=${V}" defer onerror="document.documentElement.className=''"></script>
</body>
</html>`;
}

// Banner de subpágina: foto entera con el título encima
function pageHero({ h1, lead, ban, crumbs, waText, secondary }) {
  return `<section class="banner" aria-labelledby="h1">
<div class="wrap banner__in" id="contenido">
<div class="banner__txt">
<nav class="crumbs" aria-label="Estás en">${crumbs.map(([n, u], i) => (i < crumbs.length - 1 ? `<a href="${u}">${n}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${n}</span>`)).join('')}</nav>
${H('h1', h1, { id: 'h1' })}
<p class="banner__lead">${lead}</p>
<div class="btn-row"><a class="btn" href="${wa(waText)}" data-place="hero" target="_blank" rel="noopener">${ICON_WA} Pedir precio por WhatsApp</a>${secondary || '<a class="lnk" href="#pedido">Armar mi pedido</a>'}</div>
</div>
${visual(ban)}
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
${H('h2', 'Retirá|o te lo *enviamos*', { id: 'strip-t' })}
<p class="lead">${site.street}, ${site.city}. Lunes a viernes de 8 a 17 y sábados de 8 a 12. Envíos a todo el país.</p>
<div class="btn-row"><a class="btn btn--dark" href="${site.maps}" target="_blank" rel="noopener">${PIN} Cómo llegar</a><a class="btn btn--line" href="tel:${site.phoneIntl}" data-place="strip">${ICON_TEL} ${site.phoneDisplay}</a></div>
</div>
</div>
</section>`;
}

const itemPic = (i) => (i.img ? `<span class="item__pic"><img src="/assets/img/${i.img}.webp" alt="" width="72" height="72" loading="lazy" decoding="async"></span>` : '<span class="item__pic item__pic--mark" aria-hidden="true"><i></i><i></i></span>');
const itemsList = (r, max = 99) => `<ul class="items">${r.items.slice(0, max).map((i, k) => `<li class="item" data-in style="--i:${k % 3}">${itemPic(i)}<div class="item__txt"><strong>${PAGINA_DE[i.n] ? `<a href="/${PAGINA_DE[i.n]}/">${i.n}</a>` : i.n}</strong><p>${i.d}</p></div><a class="item__go" href="${wa(waMsg(i.n, ''))}" data-place="catalogo" target="_blank" rel="noopener" aria-label="Consultar ${esc(i.n)} por WhatsApp">Consultar ${ARROW}</a></li>`).join('')}</ul>`;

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

const todosLosModelos = `<li data-in><a class="mcard mcard--all" href="/repuestos/"><small>${modelos.length} páginas de modelos</small><b>Ver todos</b><span>${ARROW}</span></a></li>`;
const modelCard = (m, i) => `<li data-in style="--i:${i % 4}"><a class="mcard" href="/repuestos/${m.slug}/"><small>${m.marca}</small><b>${m.modelo}</b><span>${ARROW}</span></a></li>`;

// ---------- Carrusel de la portada ----------
// Las promos se cargan en _src/data.mjs (export const promos). Las vencidas no se muestran.
const HOY = new Date().toISOString().slice(0, 10);
const SLIDES = promos.filter((p) => !p.hasta || p.hasta >= HOY);
// Foto o video en corte diagonal: assets/img/diag-<nombre>.webp y -m.webp; si es video, además .mp4 y -m.mp4
const DIAG = { pasillo: { alt: 'Pasillo del depósito de Repuestos Santa Fe, con estanterías llenas de repuestos' }, taller: { video: true, alt: 'Volante de embrague girando en la rectificadora del taller' } };
function diagonal(n, eager) {
  const b = `/assets/img/diag-${n}`;
  return `<div class="diag">${DIAG[n].video
    ? `<video data-src-d="${b}.mp4?v=${V}" data-src-m="${b}-m.mp4?v=${V}" data-poster-m="${b}-m.webp" poster="${b}.webp" width="720" height="800" muted loop playsinline preload="none" aria-label="${DIAG[n].alt}"></video>`
    : `<picture><source media="(max-width:760px)" srcset="${b}-m.webp"><img src="${b}.webp" width="900" height="1000" alt="${DIAG[n].alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`}</div>`;
}
function carousel() {
  return `<section class="hero" aria-roledescription="carrusel" aria-label="Promociones y servicios" data-carousel>
<div class="hero__slides" id="contenido">
${SLIDES.map((s, i) => `<article class="slide${s.diagonal ? ' slide--diag' : ''}${i === 0 ? ' is-on' : ''}" aria-roledescription="diapositiva" aria-label="${i + 1} de ${SLIDES.length}"${i ? ' aria-hidden="true"' : ''} data-key="${s.key}">
<div class="wrap slide__in">
<div class="slide__txt">
${s.etiqueta ? `<p class="slide__tag">${s.etiqueta}</p>` : ''}
${H(s.h1 ? 'h1' : 'h2', s.titulo, { anim: false })}
${s.precio ? `<p class="slide__precio dsp">${s.precio}</p>` : ''}
<p class="slide__d">${s.texto}${s.nota || s.hasta ? `<small>${[s.nota, s.hasta ? `Válido hasta el ${fecha(s.hasta)}.` : ''].filter(Boolean).join(' ')}</small>` : ''}</p>
<a class="btn btn--lg" href="${wa(waMsg('', '').replace('Busco: (repuesto)', s.mensaje ? `Consulta: ${s.mensaje}` : 'Busco: (repuesto)'))}" data-place="slide-${s.key}" target="_blank" rel="noopener"${i ? ' tabindex="-1"' : ''}>${ICON_WA} ${s.boton || 'Consultar por WhatsApp'}</a>
</div>
${s.diagonal ? diagonal(s.diagonal, i === 0) : s.logos || s.pagos ? `<div class="slide__pic">${escena(ESCENA[s.fotos] || ESCENA.mix, { eager: i === 0 })}${s.logos ? barraChinos('', CH_BANNER) : barra(BARRA_PAGOS_LOGOS, 'Medios de pago', 'barra--pagos')}</div>` : escena(ESCENA[s.fotos] || ESCENA.mix, { eager: i === 0 })}
</div>
</article>`).join('\n')}
</div>
<div class="wrap hero__ui">
<div class="dots" role="group" aria-label="Elegir diapositiva">${SLIDES.map((s, i) => `<button type="button" class="dot${i === 0 ? ' is-on' : ''}" aria-label="Ver: ${esc(plano(s.titulo))}"${i === 0 ? ' aria-current="true"' : ''}><i></i></button>`).join('')}</div>
<div class="hero__ctrl"><button type="button" class="ctl" data-prev aria-label="Anterior">${ARROW}</button><button type="button" class="ctl" data-pause aria-label="Pausar el carrusel"><span class="ic-pause"></span></button><button type="button" class="ctl" data-next aria-label="Siguiente">${ARROW}</button></div>
</div>
</section>`;
}


const SUGIERE = [...new Set(todos.flatMap((r) => r.items.map((i) => i.n)))];
function finder() {
  return `<section class="finder" aria-labelledby="finder-t">
<div class="wrap">
<form class="finder__box" data-finder action="https://wa.me/${site.wa}" method="get" target="_blank">
<h2 id="finder-t" class="finder__t dsp">${tit('¿Qué repuesto|*buscás*?')}</h2>
<div class="finder__f"><label for="f-rep">Repuesto</label><input id="f-rep" name="rep" list="f-list" type="text" placeholder="Ej.: pastillas de freno" autocomplete="off"><datalist id="f-list">${SUGIERE.map((x) => `<option value="${esc(x)}">`).join('')}</datalist></div>
<div class="finder__f"><label for="f-auto">Auto, año y motor</label><input id="f-auto" name="auto" type="text" placeholder="Ej.: Gol Trend 2012 1.6" autocomplete="off"></div>
<a class="btn btn--lg finder__go" data-fsend href="${wa(waMsg('', ''))}" target="_blank" rel="noopener">${ICON_WA} Pedir precio</a>
<p class="finder__note">Te contesta una persona del mostrador, de lunes a sábado.</p>
</form>
</div>
</section>`;
}

// ---------- Rectificado: un video corto en bucle (Blender, _src/disco3d) + chispas livianas en canvas ----------
const contacto = () => { const f = join(ROOT, 'assets/disco/contacto.json'); return existsSync(f) ? readFileSync(f, 'utf8').replace(/\s/g, '') : '[]'; };
function rectificado() {
  const pasos = ['Traés la pieza gastada o marcada.', 'La rectificamos en nuestro taller.', 'Sale pareja y lista para volver al auto.'];
  return `<section class="disco" id="reparacion" data-disco aria-labelledby="rep-t">
<div class="wrap disco__in">
<div class="disco__txt">
${H('h2', 'Repará|y pagá *la mitad*', { id: 'rep-t' })}
<p class="lead">Rectificamos discos, campanas, cintas y volantes. Reparamos embragues de auto, utilitario y camión. Reparado cuesta hasta la mitad que uno nuevo.</p>
<ol class="disco__pasos">${pasos.map((p) => `<li>${p}</li>`).join('')}</ol>
<a class="btn btn--lg" href="${wa(waMsg('', '').replace('Busco: (repuesto)', 'Consulta: Quiero consultar por una reparación en el taller.'))}" data-place="reparacion" target="_blank" rel="noopener">${ICON_WA} Consultar reparación</a>
<p class="disco__links"><a href="/rectificacion-de-discos-y-volantes/">Rectificación de frenos y volantes</a><a href="/reparacion-de-embragues/">Reparación de embragues</a><a href="/embragues-de-camion/">Embragues de camión</a></p>
</div>
</div>
<div class="disco__ver"><picture><source media="(max-width:760px)" srcset="/assets/disco/disco-m.webp"><img src="/assets/disco/disco.webp" width="1200" height="675" alt="Disco de freno girando en la rectificadora" loading="lazy" decoding="async"></picture><video data-src-d="/assets/disco/disco.mp4?v=${V}" data-src-m="/assets/disco/disco-m.mp4?v=${V}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video><canvas aria-hidden="true"></canvas></div>
<script type="application/json" data-contacto>${contacto()}</script>
</section>`;
}

// ---------- Inicio ----------
function home() {
  const html = head({
    title: 'Repuestos Santa Fe: casa de repuestos en Quilmes | Frenos y embragues',
    desc: 'Casa de repuestos para autos en Quilmes con más de 50 años. Frenos, embragues, suspensión y service. 3 cuotas CFT 0 % y taller de reparación. Pedí presupuesto por WhatsApp. Envíos a todo el país.',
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
<p><b>Taller propio</b>embragues, campanas y volantes</p>
<p><b>Envíos</b>a todo el país</p>
</div>
</section>

<section class="section rubros" id="rubros" aria-labelledby="rubros-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Repuestos|que *vendemos*', { id: 'rubros-t' })}<p class="lead" data-in style="--i:1">Repuestos nuevos y reparados de las marcas que usan los talleres.</p></div>
<ul class="rgrid">
${rubros.map(rubroCard).join('\n')}
</ul>
${barraMarcas()}
</div>
</section>

${ticket()}

${rectificado()}

<section class="section catalogo" id="catalogo" aria-labelledby="cat-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Catálogo|todo lo que *tenemos*', { id: 'cat-t' })}<p class="lead" data-in style="--i:1">Tocá “Consultar” y te llega el mensaje armado por WhatsApp. No publicamos precios porque cambian seguido: te pasamos el del día.</p></div>
<div class="tabs" role="tablist" aria-label="Rubros" hidden>${todos.map((r, i) => `<button role="tab" type="button" id="tab-${r.slug}" aria-controls="cat-${r.slug}" aria-selected="${i === 0}">${r.nombre}</button>`).join('')}</div>
${todos.map((r) => `<div class="cat" id="cat-${r.slug}" role="tabpanel" aria-labelledby="tab-${r.slug}"><div class="cat__title"><h3 class="dsp">${r.nombre}</h3><a href="/${r.slug}/">Ver todo sobre ${min(r)} ${ARROW}</a></div>${itemsList(r, 6)}</div>`).join('\n')}
<p class="cat__all" data-in><a class="btn btn--dark" href="/catalogo/">Ver el catálogo completo</a></p>
</div>
</section>

<section class="section modelos" aria-labelledby="mod-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Buscá|por tu *auto*', { id: 'mod-t' })}<p class="lead" data-in style="--i:1">Los modelos que más pasan por el mostrador, con lo que más se les gasta. Si el tuyo no está, también lo atendemos.</p></div>
<ul class="mgrid">${POPULARES.map(modelCard).join('')}${todosLosModelos}</ul>
</div>
</section>

<section class="section historia" id="historia" aria-labelledby="hist-t">
<div class="wrap hist__grid">
<figure class="hist__photo" data-in><img src="/assets/img/fundadores-1200.webp" srcset="/assets/img/fundadores-640.webp 640w, /assets/img/fundadores-1200.webp 1200w" sizes="(max-width:820px) 92vw, 40vw" alt="Los fundadores de Repuestos Santa Fe" width="1200" height="1600" loading="lazy"><figcaption>Los fundadores de Repuestos Santa Fe</figcaption></figure>
<div class="hist__text">
${H('h2', '50 años|y más en *Quilmes*', { id: 'hist-t' })}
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
${H('h2', 'Vení|al *mostrador*', { id: 'local-t' })}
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
  const repChip = { frenos: ['Pastillas de freno', 'Discos de freno'], embragues: ['Kit de embrague'], 'suspension-y-tren-delantero': ['Amortiguadores', 'Tren delantero'], 'motor-y-mantenimiento': ['Kit de distribución', 'Aceite y filtros'] }[r.slug] || r.chips;
  const html = head({ title: r.seoTitle, desc: r.desc, path, graph: [crumbsLd(crumbs), faqLd(r.faq), { '@type': 'Service', name: r.titulo, serviceType: `Venta de repuestos: ${min(r)}`, provider: { '@id': STORE_ID }, areaServed: site.zonas.map((z) => ({ '@type': 'City', name: z })), url: `${site.url}${path}` }] })
    + header('rep') + `
<main>
${pageHero({ h1: { frenos: 'Frenos|repuestos en *Quilmes*', embragues: 'Embragues|en *Quilmes*', 'suspension-y-tren-delantero': 'Suspensión|y tren delantero en *Quilmes*', 'motor-y-mantenimiento': 'Mantenimiento|repuestos en *Quilmes*' }[r.slug] || r.h1, lead: r.bajada, ban: r.slug, crumbs, waText: waMsg(r.items[0].n, '') })}
<section class="section" aria-labelledby="items-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Repuestos|que *tenemos*', { id: 'items-t' })}<p class="lead" data-in style="--i:1">Tocá “Consultar” y te llega el mensaje armado por WhatsApp con el repuesto.</p></div>
${itemsList(r)}
</div>
</section>
<section class="section section--alt" aria-labelledby="sen-t">
<div class="wrap split">
<div class="split__aside">${H('h2', r.tSeñales || '¿Cuándo|hay que *cambiarlo*?', { id: 'sen-t' })}${r.foto2 ? `<figure class="photo-card${r.foto2.startsWith('c-') ? '' : ' photo-card--foto'}" data-in><img src="/assets/img/${r.foto2}.webp" alt="${esc(r.foto2Alt)}" width="900" height="900" loading="lazy"></figure>` : ''}</div>
<div><ul class="signals">${r.señales.map((s, i) => `<li data-in style="--i:${i % 3}"><span class="signals__ic" aria-hidden="true">!</span><span>${s}</span></li>`).join('')}</ul>
<p class="lead" data-in>${r.tras || '¿Notás alguna de estas señales? Mandanos el modelo del auto y te decimos qué repuesto lleva.'}</p></div>
</div>
</section>
${ticket({ reps: repChip, title: { frenos: 'Presupuesto|de *frenos*', embragues: 'Presupuesto|de *embrague*', 'suspension-y-tren-delantero': 'Presupuesto|de *suspensión*', 'motor-y-mantenimiento': 'Presupuesto|del *service*' }[r.slug] || r.pedido })}
<section class="section" aria-labelledby="mar-t">
<div class="wrap split">
${H('h2', 'Marcas|que *trabajamos*', { id: 'mar-t' })}
<ul class="brands" data-in>${r.marcas.map((m) => `<li>${m}</li>`).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="modr-t">
<div class="wrap">
<div class="sec-head">${H('h2', `${r.nombre}|por *modelo*`, { id: 'modr-t' })}</div>
<ul class="mgrid">${POPULARES.map(modelCard).join('')}${todosLosModelos}</ul>
</div>
</section>
${guiasDe(r.slug)}
${localStrip()}
${faqBlock(r.faq, `Preguntas|sobre *${min(r)}*`)}
</main>
` + footer();
  out(`${r.slug}/index.html`, html);
}

// ---------- Modelos ----------
// Repuestos que ese modelo no lleva (o no lleva en la mayoría de las versiones)
const TAMBOR = ['Campanas y cintas', 'Cilindros de rueda'], CABLES = ['Cables de bujías'];
const SIN = { 'peugeot-307-308': TAMBOR, 'volkswagen-bora-vento': [...TAMBOR, ...CABLES], 'chevrolet-cruze': [...TAMBOR, ...CABLES], 'toyota-etios-corolla': [...CABLES, 'Kit de distribución'], 'toyota-hilux': CABLES, 'ford-ranger': [...CABLES, 'Kit de distribución'], 'volkswagen-amarok': CABLES, 'volkswagen-up': CABLES };
const FEM = ['volkswagen-amarok', 'toyota-hilux', 'ford-ranger', 'ford-ecosport', 'peugeot-partner-citroen-berlingo', 'renault-duster-oroch'];
function modeloPage(m) {
  const path = `/repuestos/${m.slug}/`;
  const nombre = `${m.marca} ${m.modelo}`;
  const corto = esc(m.slug === 'renault-9-12-19' ? 'Renault 9' : m.modelo.split(/ y | e |, /)[0]);
  const fem = m.fem || FEM.includes(m.slug);
  const mk = marcasAuto.find((b) => b.marca === m.marca.split(' y ')[0]);
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', '/repuestos/'], ...(mk ? [[mk.marca, `/repuestos/${mk.slug}/`]] : []), [mk ? m.modelo : nombre, path]];
  const faq = [
    [`¿Tienen pastillas de freno y embrague para ${nombre}?`, `Sí, y también suspensión, distribución, encendido y service. Escribinos por WhatsApp con el año y el motor y te confirmamos precio y stock.`],
    ['¿Qué datos necesitan para cotizar?', m.dato],
    ['¿Hacen envíos?', 'Sí, enviamos a todo el país. En Quilmes y alrededores podés retirar por el local de lunes a viernes de 8 a 17 y sábados de 8 a 12.'],
  ];
  const otros = [...new Set([...modelos.filter((x) => x.marca === m.marca), ...POPULARES])].filter((x) => x.slug !== m.slug).slice(0, 8);
  const pedidos = pedidosModelo.map(([t, rs, l]) => [t, rs, l.filter((x) => !(m.sin || SIN[m.slug] || []).includes(x))]);
  const html = head({
    title: m.seoTitle || `Repuestos para ${nombre} en Quilmes | Repuestos Santa Fe`,
    desc: `Repuestos para ${nombre} en Quilmes: frenos, embrague, suspensión y service. Pedí presupuesto por WhatsApp. ${m.motores}.`,
    path, graph: [crumbsLd(crumbs), faqLd(faq)],
  }) + header('mod') + `
<main>
${pageHero({ h1: `Repuestos|para ${m.marca} *${m.modelo}*`, lead: m.intro, ban: m.tipico[0][2], crumbs, waText: waMsg('', nombre) })}
<section class="section" aria-labelledby="gasta-t">
<div class="wrap">
<div class="sec-head">${H('h2', `Lo que más|se le gasta ${fem ? 'a la' : 'al'} *${corto}*`, { id: 'gasta-t' })}</div>
<ul class="wear">${m.tipico.map(([t, d, rs], i) => { const r = todos.find((x) => x.slug === rs); return `<li class="wear__item" data-in style="--i:${i % 3}"><span class="wear__pic">${cardPic(rs)}</span><span class="wear__tag">${r.nombre}</span><h3>${t}</h3><p>${d}</p><a href="/${rs}/">Ver ${min(r)} ${ARROW}</a></li>`; }).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="ver-t">
<div class="wrap split">
${H('h2', 'Versiones|y *motores*', { id: 'ver-t' })}
<div class="info-card" data-in style="--i:1"><p class="lead">${m.motores}.</p><p class="note">${m.dato}</p></div>
</div>
</section>
<section class="section" aria-labelledby="ped-t">
<div class="wrap">
<div class="sec-head">${H('h2', `Todo para|tu *${corto}*`, { id: 'ped-t' })}<p class="lead" data-in style="--i:1">Tocá el repuesto y se abre WhatsApp con el pedido escrito para ${nombre}. Sumale el año y el motor.</p></div>
<div class="plist">${pedidos.map(([t, rs, l], i) => `<div class="plist__g" data-in style="--i:${i % 3}"><h3><a href="/${rs}/">${t}</a></h3><ul>${l.map((x) => `<li><a href="${wa(waMsg(x, nombre))}" data-place="modelo" target="_blank" rel="noopener">${x}${ARROW}</a></li>`).join('')}</ul></div>`).join('')}</div>
</div>
</section>
${ticket({ marca: m.marca.split(' y ')[0], modelo: m.modelo, title: `Presupuesto|para tu *${corto}*` })}
<section class="section section--alt" aria-labelledby="otros-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Otros|*modelos*', { id: 'otros-t' })}</div>
<ul class="mgrid">${otros.map(modelCard).join('')}${todosLosModelos}</ul>
</div>
</section>
${localStrip()}
${faqBlock(faq, `Preguntas|sobre ${fem ? 'la' : 'el'} *${corto}*`)}
</main>
` + footer();
  out(`repuestos/${m.slug}/index.html`, html);
}

const marcasModelos = [...new Set(modelos.map((m) => m.marca.split(' y ')[0]))];
const ancla = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, (c) => (/[\s-]/.test(c) ? '-' : ''));
function modelosHub() {
  const path = '/repuestos/';
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', path]];
  const html = head({
    title: 'Repuestos por modelo de auto en Quilmes | Repuestos Santa Fe',
    desc: 'Repuestos en Quilmes para Gol, Corsa, 206, Palio, Cronos, Onix, S10, Hilux, Amarok, Sprinter y más. Volkswagen, Chevrolet, Fiat, Renault, Peugeot y Ford.',
    path, graph: [crumbsLd(crumbs)],
  }) + header('mod') + `
<main>
${pageHero({ h1: 'Repuestos|por *modelo*', lead: 'Elegí tu auto y mirá lo que más se le gasta. Si tu modelo no está en la lista, escribinos igual: trabajamos casi todas las marcas que andan en Argentina.', ban: 'mix', crumbs, waText: waMsg('', '') })}
<section class="section" aria-labelledby="lista-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Modelos|elegí tu *auto*', { id: 'lista-t' })}<nav class="saltos" aria-label="Ir a una marca">${marcasModelos.map((x) => `<a href="#${ancla(x)}">${x}</a>`).join('')}</nav></div>
${marcasModelos.map((x) => `<div class="mbrand" id="${ancla(x)}"><h3 class="dsp">${(() => { const b = marcasAuto.find((y) => y.marca === x); return b ? `<a href="/repuestos/${b.slug}/">${x}</a>` : x; })()}</h3><ul class="mgrid">${modelos.filter((m) => m.marca.split(' y ')[0] === x).map(modelCard).join('')}</ul></div>`).join('\n')}
</div>
</section>
<section class="section section--alt" aria-labelledby="mas-t">
<div class="wrap split">
${H('h2', 'También|*atendemos*', { id: 'mas-t' })}
<ul class="brands" data-in>${otrosModelos.map(([marca, l]) => `<li>${marca} ${l.join(', ')}</li>`).join('')}<li><a href="/${chinos.slug}/">Autos chinos: ${chinos.marcas.map(([x]) => esc(x)).join(', ')}</a></li></ul>
</div>
</section>
${ticket()}
<section class="section" aria-labelledby="rub-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Repuestos|por *rubro*', { id: 'rub-t' })}</div>
<ul class="rgrid">${rubros.map(rubroCard).join('')}</ul>
</div>
</section>
</main>
` + footer();
  out('repuestos/index.html', html);
}

// ---------- Página por marca de auto ----------
function marcaPage(b) {
  const path = `/repuestos/${b.slug}/`;
  const suyos = [...modelos.filter((m) => m.marca.split(' y ')[0] === b.marca), ...(b.extra || []).map((x) => modelos.find((m) => m.slug === x))];
  const otros = (otrosModelos.find(([x]) => x === b.marca) || [, []])[1];
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', '/repuestos/'], [b.marca, path]];
  const faq = [...b.faq, [`¿Son concesionario oficial ${b.marca}?`, `No. Somos una casa de repuestos independiente de Quilmes, con más de 50 años. Trabajamos marcas de repuesto como ${['Frasle', 'LuK', 'Valeo', 'SKF', 'Sachs'].join(', ')}, según la pieza.`]];
  const lista = { '@type': 'ItemList', name: `Repuestos ${b.marca} por modelo`, itemListElement: suyos.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m.marca} ${m.modelo}`, url: `${site.url}/repuestos/${m.slug}/` })) };
  const html = head({ title: `${b.seo} | Repuestos Santa Fe`, desc: `Repuestos ${b.marca} en Quilmes para ${b.cortos}. Frenos, embrague, suspensión y service. Pedí precio por WhatsApp.`, path, graph: [crumbsLd(crumbs), faqLd(faq), lista] }) + header('mod') + `
<main>
${pageHero({ h1: `Repuestos|*${b.marca}* en Quilmes`, lead: b.lead, ban: 'mix', crumbs, waText: waMsg('', b.marca) })}
<section class="section" aria-labelledby="mm-t">
<div class="wrap">
<div class="sec-head">${H('h2', `Elegí|tu *${b.marca}*`, { id: 'mm-t' })}<p class="lead" data-in style="--i:1">Entrá a tu modelo para ver lo que más se le gasta y pedirlo directo.</p></div>
<div class="saber mlist">${suyos.map((m, i) => `<div data-in style="--i:${i % 2}"><h3><a href="/repuestos/${m.slug}/">${m.marca === b.marca ? b.marca + ' ' : ''}${m.modelo}${ARROW}</a></h3><p>${m.motores}.</p><p><b>Lo que más se gasta:</b> ${m.tipico.map(([t]) => t.replace(/^[A-ZÁÉÍÓÚ](?=[a-záéíóú])/, (c) => c.toLowerCase())).join(', ')}.</p></div>`).join('')}</div>
</div>
</section>
<section class="section section--alt" aria-labelledby="ant-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Antes|de *pedir*', { id: 'ant-t' })}</div>
<div class="saber">${b.bloques.map(([t, d], i) => `<div data-in style="--i:${i % 2}"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div>
</section>
${ticket({ marca: b.marca, title: `Presupuesto|para tu *${b.marca}*` })}
${otros.length ? `<section class="section" aria-labelledby="otr-t">
<div class="wrap split">
${H('h2', 'También|*atendemos*', { id: 'otr-t' })}
<ul class="brands" data-in>${otros.map((x) => `<li>${x}</li>`).join('')}</ul>
</div>
</section>` : ''}
<section class="section section--alt" aria-labelledby="mrub-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Repuestos|por *rubro*', { id: 'mrub-t' })}</div>
<ul class="rgrid">${rubros.map(rubroCard).join('')}</ul>
</div>
</section>
${localStrip()}
${faqBlock(faq)}
</main>
` + footer();
  out(`repuestos/${b.slug}/index.html`, html);
}

// ---------- Autos chinos ----------
function chinosPage(c) {
  const path = `/${c.slug}/`;
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', '/repuestos/'], ['Autos chinos', path]];
  const srv = { '@type': 'Service', name: 'Repuestos para autos chinos en Quilmes', serviceType: 'Venta de repuestos para autos chinos', provider: { '@id': STORE_ID }, areaServed: site.zonas.map((z) => ({ '@type': 'City', name: z })), url: `${site.url}${path}` };
  const auto = (x, m) => (m.startsWith(x) ? m : `${x} ${m}`);
  const html = head({ title: c.seoTitle, desc: c.desc, path, graph: [crumbsLd(crumbs), faqLd(c.faq), srv] }) + header('mod') + `
<main>
${pageHero({ h1: 'Repuestos|para autos *chinos*', lead: c.lead, ban: 'chinos', crumbs, waText: waMsg('', '') })}
<div class="wrap">${barraChinos(' barra--sola')}</div>
<section class="section" aria-labelledby="pz-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Qué te|*conseguimos*', { id: 'pz-t' })}</div>
<ul class="wear">${c.piezas.map(([t, d, w, esc2], i) => `<li class="wear__item" data-in style="--i:${i}"><span class="wear__pic">${escena(esc2, { cls: 'stage--mini' })}</span><h3>${t}</h3><p>${d}</p><a href="${wa(waMsg(w, ''))}" data-place="chinos" target="_blank" rel="noopener">Consultar por WhatsApp ${ARROW}</a></li>`).join('')}</ul>
</div>
</section>
<section class="section section--alt" aria-labelledby="mch-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Elegí|tu *marca*', { id: 'mch-t' })}<p class="lead" data-in style="--i:1">Tocá tu modelo y se abre WhatsApp con el pedido empezado. Si no está en la lista, escribinos igual.</p></div>
<div class="plist plist--m">${c.marcas.map(([x, l], i) => `<div class="plist__g" data-in style="--i:${i % 4}"><h3>${marcasChinas.some((b) => b.marca === x) ? `<a href="/repuestos/${x.toLowerCase()}/">Repuestos ${esc(x)}</a>` : x === 'Chery' ? '<a href="/repuestos/chery-tiggo-qq/">Repuestos Chery</a>' : `Repuestos ${esc(x)}`}</h3><ul>${l.map((m) => `<li><a href="${wa(waMsg('', auto(x, m)))}" data-place="chinos" target="_blank" rel="noopener">${m}${ARROW}</a></li>`).join('')}</ul></div>`).join('')}<div class="plist__g" data-in style="--i:1"><h3>Otras marcas</h3><p class="note plist__n">${c.otras.join(', ')}. También a pedido.</p></div></div>
</div>
</section>
<section class="section" aria-labelledby="pid-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Antes|de *pedir*', { id: 'pid-t' })}</div>
<div class="saber">${c.bloques.map(([t, d], i) => `<div data-in style="--i:${i % 2}"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div>
</section>
${ticket({ antes: ['Ópticas', 'Faros traseros', 'Pastillas de freno', 'Tuercas antirrobo'], title: 'Encargá|tu *repuesto*' })}
${localStrip()}
${faqBlock(c.faq, 'Preguntas|*frecuentes*')}
</main>
` + footer();
  out(`${c.slug}/index.html`, html);
}

// Marca china con lista de piezas propia (ej.: /repuestos/byd/)
function marcaChinaPage(b) {
  const path = `/repuestos/${b.slug}/`;
  const crumbs = [['Inicio', '/'], ['Repuestos por modelo', '/repuestos/'], ['Autos chinos', `/${chinos.slug}/`], [b.marca, path]];
  const srv = { '@type': 'Service', name: `Repuestos ${b.marca} en Quilmes`, serviceType: `Venta de repuestos ${b.marca}`, provider: { '@id': STORE_ID }, areaServed: site.zonas.map((z) => ({ '@type': 'City', name: z })), url: `${site.url}${path}` };
  const pide = (x, m) => { const [p, solo] = x.split(' para '); return wa(waMsg(p, `${b.marca} ${solo || m}`)); };
  const html = head({ title: b.seoTitle, desc: b.desc, path, graph: [crumbsLd(crumbs), faqLd(b.faq), srv] }) + header('mod') + `
<main>
${pageHero({ h1: `Repuestos|*${b.marca}* en Quilmes`, lead: b.lead, ban: b.ban, crumbs, waText: waMsg('', b.marca) })}
<section class="section section--alt" aria-labelledby="pzm-t">
<div class="wrap">
<div class="sec-head">${H('h2', `Piezas|para tu *${b.marca}*`, { id: 'pzm-t' })}<p class="lead" data-in style="--i:1">Tocá la pieza y se abre WhatsApp con el pedido escrito. Todo es a pedido: te pasamos precio y demora.</p></div>
<div class="plist plist--m">${b.modelos.map(([m, d, l], i) => `<div class="plist__g" data-in style="--i:${i}"><h3>${m}<small>${d}</small></h3><ul>${l.map((x) => `<li><a href="${pide(x, m)}" data-place="chinos" target="_blank" rel="noopener">${x}${ARROW}</a></li>`).join('')}</ul></div>`).join('')}</div>
</div>
</section>
<section class="section" aria-labelledby="pid-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Antes|de *pedir*', { id: 'pid-t' })}</div>
<div class="saber">${b.bloques.map(([t, d], i) => `<div data-in style="--i:${i % 2}"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div>
</section>
${ticket({ marca: b.marca, antes: ['Óptica delantera', 'Faro trasero', 'Paragolpe', 'Amortiguadores', 'Tuercas antirrobo'], title: `Presupuesto|para tu *${b.marca}*` })}
<section class="section" aria-labelledby="och-t">
<div class="wrap split">
${H('h2', 'Otras|marcas *chinas*', { id: 'och-t' })}
<ul class="brands" data-in>${chinos.marcas.filter(([x]) => x !== b.marca).map(([x]) => `<li>${esc(x)}</li>`).join('')}<li><a href="/${chinos.slug}/">Ver autos chinos</a></li></ul>
</div>
</section>
${localStrip()}
${faqBlock(b.faq, `Preguntas|sobre *${b.marca}*`)}
</main>
` + footer();
  out(`repuestos/${b.slug}/index.html`, html);
}

// ---------- Repuestos y servicios con página propia ----------
function repuestoPage(p) {
  const path = `/${p.slug}/`;
  const r = todos.find((x) => x.slug === p.rubro);
  const crumbs = [['Inicio', '/'], [r.nombre, `/${r.slug}/`], [p.nombre, path]];
  const srv = { '@type': 'Service', name: `${p.nombre} en Quilmes`, serviceType: p.servicio ? p.nombre : `Venta de ${p.nombre.toLowerCase()}`, provider: { '@id': STORE_ID }, areaServed: site.zonas.map((z) => ({ '@type': 'City', name: z })), url: `${site.url}${path}` };
  const html = head({ title: p.seoTitle, desc: p.desc, path, graph: [crumbsLd(crumbs), faqLd(p.faq), srv] }) + header('rep') + `
<main>
${pageHero({ h1: p.h1, lead: p.lead, ban: p.slug, crumbs, waText: waMsg(p.pide, ''), secondary: p.servicio ? '<a class="lnk" href="#pedido">Armar mi consulta</a>' : '' })}
<section class="section" aria-label="${esc(p.nombre)}: lo que conviene saber">
<div class="wrap"><div class="saber">${p.bloques.map(([t, d], i) => `<div data-in style="--i:${i % 2}"><h2>${t}</h2><p>${d}</p></div>`).join('')}</div></div>
</section>
<section class="section section--alt" aria-labelledby="para-t">
<div class="wrap">
<div class="sec-head">${H('h2', p.tLista || '¿Para|qué *auto*?', { id: 'para-t' })}<p class="lead" data-in style="--i:1">${p.lista ? 'Tocá la marca y se abre WhatsApp con la consulta escrita. Si no está en la lista, escribinos igual.' : 'Tocá tu modelo y se abre WhatsApp con el pedido escrito. Si no está en la lista, escribinos igual.'}</p></div>
<div class="plist plist--m">${(p.lista || []).map(([t, l], i) => `<div class="plist__g" data-in style="--i:${i}"><h3>${t}</h3><ul>${l.map((x) => `<li><a href="${wa(waMsg(p.pide, x))}" data-place="repuesto" target="_blank" rel="noopener">${x}${ARROW}</a></li>`).join('')}</ul></div>`).join('')}${(p.lista ? [] : marcasModelos).map((x, i) => `<div class="plist__g" data-in style="--i:${i % 4}"><h3>${x}</h3><ul>${modelos.filter((m) => m.marca.split(' y ')[0] === x).map((m) => `<li><a href="${wa(waMsg(p.pide, `${m.marca} ${m.modelo}`))}" data-place="repuesto" target="_blank" rel="noopener">${m.modelo}${ARROW}</a></li>`).join('')}</ul></div>`).join('')}</div>
</div>
</section>
${ticket({ reps: [p.pide], title: p.servicio ? 'Contanos|qué *tenés*' : 'Pedí|tu *precio*' })}
<section class="section" aria-labelledby="tam-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'También|te puede *servir*', { id: 'tam-t' })}</div>
<ul class="mgrid">${[...paginas.filter((x) => x.slug !== p.slug && x.rubro === p.rubro), ...paginas.filter((x) => x.slug !== p.slug && x.rubro !== p.rubro)].slice(0, 3).map((x, i) => `<li data-in style="--i:${i}"><a class="mcard" href="/${x.slug}/"><small>${x.servicio ? 'Taller propio' : 'Repuestos'}</small><b>${x.nombre}</b><span>${ARROW}</span></a></li>`).join('')}<li data-in style="--i:3"><a class="mcard" href="/${r.slug}/"><small>Rubro</small><b>Todo en ${min(r)}</b><span>${ARROW}</span></a></li></ul>
</div>
</section>
${localStrip()}
${faqBlock(p.faq, `Preguntas|*frecuentes*`)}
</main>
` + footer();
  out(`${p.slug}/index.html`, html);
}

function catalogoPage() {
  const path = '/catalogo/';
  const crumbs = [['Inicio', '/'], ['Catálogo', path]];
  const html = head({ title: 'Catálogo de repuestos para autos en Quilmes | Repuestos Santa Fe', desc: 'Todo lo que vendemos: frenos, embragues, suspensión, distribución, bujías, lámparas, aceites, fluidos, criques, herramientas y accesorios para el auto.', path, graph: [crumbsLd(crumbs)] }) + header('rep') + `
<main>
${pageHero({ h1: 'Catálogo|todo lo que *vendemos*', lead: 'Elegí el rubro, tocá “Consultar” y se abre WhatsApp con el pedido escrito. No publicamos precios porque cambian seguido: te pasamos el del día.', ban: 'mix', crumbs, waText: waMsg('', ''), secondary: '<a class="lnk" href="/repuestos/">Buscar por modelo</a>' })}
<nav class="indice" aria-label="Rubros del catálogo"><div class="wrap"><ul>${todos.map((r) => `<li><a href="#${r.slug}">${r.nombre}</a></li>`).join('')}</ul></div></nav>
${todos.map((r, i) => `<section class="section${i % 2 ? ' section--alt' : ''}" id="${r.slug}" aria-labelledby="${r.slug}-t"><div class="wrap"><div class="cat__title"><h2 id="${r.slug}-t" class="dsp cat__h">${r.nombre}</h2><a href="/${r.slug}/">Ver señales y preguntas ${ARROW}</a></div>${itemsList(r)}</div></section>`).join('\n')}
${ticket()}
</main>
` + footer();
  out('catalogo/index.html', html);
}

// ---------- Guías ----------
function guiaPage(g) {
  const path = `/guias/${g.slug}/`;
  const crumbs = [['Inicio', '/'], ['Guías', '/guias/'], [g.titulo, path]];
  const r = todos.find((x) => x.slug === g.rubro);
  const art = { '@type': 'Article', headline: g.titulo, description: g.desc, datePublished: g.fecha, dateModified: TODAY, inLanguage: 'es-AR', image: `${site.url}/assets/img/${g.foto}.webp`, author: { '@type': 'Organization', name: site.name, url: `${site.url}/` }, publisher: { '@id': STORE_ID }, mainEntityOfPage: `${site.url}${path}` };
  const html = head({ title: g.seoTitle, desc: g.desc, path, type: 'article', graph: [crumbsLd(crumbs), art] }) + header('guias') + `
<main>
${pageHero({ h1: g.h1, lead: g.intro, ban: g.rubro, crumbs, waText: waMsg('', ''), secondary: `<a class="lnk" href="/${r.slug}/">Ver ${min(r)}</a>` })}
<section class="section" aria-label="Guía">
<div class="wrap">
<article class="article">
<figure class="article__photo"><img src="/assets/img/${g.foto}.webp" alt="" width="1100" height="620" loading="lazy"></figure>
<p class="note">Publicado el ${fecha(g.fecha)} por el equipo de Repuestos Santa Fe.</p>
${g.tabla ? `<table class="tabla"><thead><tr>${g.tabla.cols.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${g.tabla.filas.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>` : ''}
<ol>${g.partes.map(([t, d]) => `<li data-in><h2>${t}</h2><p>${d}</p></li>`).join('')}</ol>
<div class="article__end"><p class="lead"><strong>${g.cierre}</strong></p>
<a class="btn" href="${wa(waMsg('', ''))}" data-place="guia" target="_blank" rel="noopener">${ICON_WA} Consultar por WhatsApp</a></div>
</article>
</div>
</section>
<section class="section section--alt" aria-labelledby="mas-guias-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Más|*guías*', { id: 'mas-guias-t' })}</div>
<ul class="guide-list">${[...guias.filter((x) => x.rubro === g.rubro), ...guias.filter((x) => x.rubro !== g.rubro)].filter((x) => x.slug !== g.slug).slice(0, 3).map(guideCard).join('')}</ul>
<p class="guide-more"><a class="lnk" href="/guias/">Ver todas las guías</a></p>
</div>
</section>
</main>
` + footer();
  out(`guias/${g.slug}/index.html`, html);
}
// Guías que se muestran en cada rubro (las que no tienen, no llevan la sección)
const GUIAS_RUBRO = { frenos: ['senales-cambiar-pastillas-de-freno', 'ruidos-y-vibraciones-del-auto', 'que-revisar-antes-de-viajar'], embragues: ['embrague-patina-sintomas', 'errores-que-gastan-el-embrague', 'cada-cuanto-se-cambia'], 'suspension-y-tren-delantero': ['ruidos-y-vibraciones-del-auto', 'que-revisar-antes-de-la-vtv', 'cada-cuanto-se-cambia'], 'motor-y-mantenimiento': ['cada-cuanto-se-cambia', 'como-elegir-el-aceite-del-motor', 'que-revisar-antes-de-viajar'], 'accesorios-y-vtv': ['que-revisar-antes-de-la-vtv', 'que-revisar-antes-de-viajar', 'ruidos-y-vibraciones-del-auto'], 'fluidos-y-lubricantes': ['como-elegir-el-aceite-del-motor', 'cada-cuanto-se-cambia', 'que-revisar-antes-de-viajar'] };
const guiasDe = (slug) => GUIAS_RUBRO[slug] ? `<section class="section" aria-labelledby="gui-t"><div class="wrap"><div class="sec-head">${H('h2', 'Guías|para *leer* antes', { id: 'gui-t' })}</div><ul class="guide-list">${GUIAS_RUBRO[slug].map((s, i) => guideCard(guias.find((g) => g.slug === s), i)).join('')}</ul></div></section>` : '';
const guideCard = (x, i) => `<li data-in style="--i:${i % 3}"><a href="/guias/${x.slug}/"><img src="/assets/img/${x.foto}.webp" alt="" width="600" height="400" loading="lazy"><span class="guide-list__b"><span class="wear__tag">Guía</span><strong>${x.titulo}</strong><span>${x.desc}</span></span></a></li>`;

function guiasHub() {
  const path = '/guias/';
  const crumbs = [['Inicio', '/'], ['Guías', path]];
  const html = head({ title: 'Guías para cuidar tu auto: ruidos, frenos, embrague y VTV | Repuestos Santa Fe', desc: 'Consejos simples del mostrador: por qué vibra el auto, cada cuánto se cambia cada repuesto, cómo saber si patina el embrague y qué revisar antes de viajar.', path, graph: [crumbsLd(crumbs)] }) + header('guias') + `
<main>
${pageHero({ h1: 'Guías|para cuidar tu *auto*', lead: 'Lo que explicamos todos los días en el mostrador, por escrito: señales de desgaste, hábitos que rompen piezas y cómo elegir bien.', ban: 'b-frenos', crumbs, waText: waMsg('', '') })}
<section class="section" aria-labelledby="g-t">
<div class="wrap">
<div class="sec-head">${H('h2', 'Guías|para leer antes de *comprar*', { id: 'g-t' })}</div>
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
${pageHero({ h1: 'Error 404|esta página *no existe*', lead: 'Puede que la hayamos movido. Lo que buscás seguro está en el inicio, o escribinos directo por WhatsApp.', ban: 'mix', crumbs: [['Inicio', '/'], ['No encontrada', '/404.html']], waText: waMsg('', ''), secondary: '<a class="lnk" href="/">Ir al inicio</a>' })}
</main>
` + footer();
  out('404.html', html); pages.pop();
}
// Créditos de las fotos con licencia libre (CC BY y CC BY-SA piden nombrar al autor). No se indexa.
{
  const CRED = JSON.parse(readFileSync(new URL('./creditos.json', import.meta.url), 'utf8'));
  const html = head({ title: 'Créditos de fotos | Repuestos Santa Fe', desc: 'Autores y licencias de las fotos usadas en la web de Repuestos Santa Fe.', path: '/creditos/' }).replace('index, follow', 'noindex, follow') + header() + `
<main>
${pageHero({ h1: 'Créditos|de las *fotos*', lead: 'Algunas fotos del catálogo son ilustrativas y vienen de autores que las comparten con licencia libre. Les sacamos el fondo y las recortamos. Se comparten con la misma licencia.', ban: 'mix', crumbs: [['Inicio', '/'], ['Créditos de fotos', '/creditos/']], waText: waMsg('', '') })}
<section class="section"><div class="wrap"><ul class="cred">${CRED.map(([n, a, l, u]) => `<li><b>${esc(n)}</b> ${esc(a)}, <a href="${esc(u)}" rel="noopener nofollow" target="_blank">${esc(l)}</a></li>`).join('')}</ul></div></section>
</main>
` + footer();
  out('creditos/index.html', html); pages.pop();
}

// ---------- Archivos para buscadores ----------
function seoFiles() {
  const pri = (p) => (p === 'index.html' ? '1.0' : p.split('/').length === 2 ? '0.9' : '0.7');
  const urls = pages.map((p) => `<url><loc>${site.url}/${p.replace(/index\.html$/, '')}</loc><lastmod>${TODAY}</lastmod><priority>${pri(p)}</priority></url>`);
  writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${site.url}/sitemap.xml\n`);
  writeFileSync(join(ROOT, 'site.webmanifest'), JSON.stringify({ name: site.name, short_name: 'Santa Fe', start_url: '/', display: 'standalone', background_color: '#ffffff', theme_color: '#ffffff', icons: [{ src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1));
  writeFileSync(join(ROOT, 'llms.txt'), `# ${site.name}\n\n> Casa de repuestos para autos en ${site.street}, ${site.city}, ${site.region}, Argentina. Más de 50 años. Frenos, embragues, suspensión y tren delantero, distribución, encendido, filtros y fluidos. Repuestos nuevos y reparados. Atiende particulares y talleres (cuenta corriente). Envíos a todo el país.\n\n- Presupuestos por WhatsApp: ${site.phoneIntl} (https://wa.me/${site.wa})\n- Horario: lunes a viernes de 8 a 17, sábados de 8 a 12\n- Pagos: ${site.pagos}\n- Marcas: ${marcasRepuestos.join(', ')}\n\n## Rubros\n${todos.map((r) => `- [${r.titulo}](${site.url}/${r.slug}/): ${r.desc}`).join('\n')}\n\n## Repuestos y servicios\n${paginas.map((p) => `- [${p.nombre}](${site.url}/${p.slug}/): ${p.desc}`).join('\n')}\n\n## Modelos\n${modelos.map((m) => `- [Repuestos para ${m.marca} ${m.modelo}](${site.url}/repuestos/${m.slug}/)`).join('\n')}\n\n## Guías\n${guias.map((g) => `- [${g.titulo}](${site.url}/guias/${g.slug}/)`).join('\n')}\n`);
}

home();
todos.forEach(rubroPage);
paginas.forEach(repuestoPage);
catalogoPage();
modelosHub();
marcasAuto.forEach(marcaPage);
chinosPage(chinos);
marcasChinas.forEach(marcaChinaPage);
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
