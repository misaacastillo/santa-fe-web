// Contenido de la web. Todo lo que hay que tocar para cambiar textos está acá.
export const site = {
  name: 'Repuestos Santa Fe',
  url: 'https://santaferepuestos.com',
  lema: 'Expertos en lo que hacemos',
  phoneDisplay: '11 3170-6892',
  phoneIntl: '+5491131706892',
  wa: '5491131706892',
  email: 'repuestos.santafe0@gmail.com',
  street: 'Av. Rodolfo López 680',
  city: 'Quilmes',
  region: 'Buenos Aires',
  postal: 'B1878',
  geo: { lat: -34.72364, lng: -58.27017 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Repuestos+Santa+Fe+Av.+Rodolfo+L%C3%B3pez+680+Quilmes',
  instagram: 'https://www.instagram.com/repuestos_santa_fe/',
  facebook: 'https://www.facebook.com/santafe.repuestos',
  hours: [
    { days: 'Lunes a viernes', open: '08:00', close: '17:00', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { days: 'Sábados', open: '08:00', close: '12:00', schema: ['Saturday'] },
  ],
  pagos: 'Efectivo, transferencia, Mercado Pago y tarjetas Visa, Mastercard y Naranja X',
  zonas: ['Quilmes', 'Quilmes Oeste', 'Bernal', 'San Francisco Solano', 'Ezpeleta', 'Berazategui', 'Florencio Varela', 'Avellaneda'],
};

// ---------- PROMOS DEL CARRUSEL DE LA PORTADA ----------
// Cada bloque { } es una diapositiva y siempre sale con su botón de WhatsApp. El orden de acá es el orden en la web.
//   titulo:  'Palabra grande|línea fina con la *clave* en rojo'
//   precio:  opcional, por ejemplo '$ 89.900'
//   nota:    opcional, letra chica (CFT, condiciones, stock)
//   hasta:   opcional, 'AAAA-MM-DD'. Muestra la fecha y la promo no sale más al regenerar la web después de ese día
//   fotos:   mix, cuotas, embragues, frenos, suspension-y-tren-delantero o motor-y-mantenimiento
//   diagonal: en vez de fotos: 'pasillo' (foto del local) o 'taller' (video de la rectificadora) en corte diagonal
//   logos:   true agrega debajo de las fotos la barra negra con los logos de autos chinos
//   pagos:   true agrega debajo de las fotos la barra negra con Visa, Mastercard, Mercado Pago y Naranja X
//   h1:      true en una sola (la de Quilmes): es el título que lee Google, aunque no sea la primera
//   etiqueta: opcional, cartelito rojo arriba del título (ej.: 'Novedad')
//   boton:   opcional; si falta dice "Consultar por WhatsApp"
//   mensaje: lo que le llega escrito al mostrador
export const promos = [
  { key: 'chinos', etiqueta: 'Novedad', fotos: 'chinos', logos: true, titulo: 'Ópticas|para autos *chinos*', texto: 'Las traemos a pedido para todas las marcas. También tenemos pastillas de freno. Decinos tu modelo.', mensaje: 'Quiero consultar por un repuesto para un auto chino.' },
  { key: 'quilmes', h1: true, diagonal: 'pasillo', titulo: 'Repuestos|en *Quilmes*', texto: 'Frenos, embragues, suspensión y service para tu auto. Decinos qué auto tenés y te pasamos precio y stock.' },
  { key: 'byd', etiqueta: 'Novedad', pagos: true, fotos: 'byd', titulo: 'BYD|Dolphin Mini y *Shark*', texto: 'Faros traseros, ópticas y paragolpes para el Dolphin Mini, y tuercas antirrobo para la Shark. Todo a pedido.', mensaje: 'Quiero consultar por un repuesto para BYD.' },
  { key: 'cuotas', pagos: true, fotos: 'cuotas', titulo: '3&nbsp;cuotas|*CFT 0 %* con tarjeta', texto: 'En repuestos y reparaciones. Consultá las tarjetas y la vigencia.', nota: 'CFT 0 % · TNA 0 % · TEA 0 %.', mensaje: 'Quiero consultar por las 3 cuotas.' },
  { key: 'taller', diagonal: 'taller', titulo: 'Repará|y pagá *la mitad*', texto: 'Embragues de auto y camión, discos, campanas, cintas y volantes: reparados en nuestro taller cuestan hasta la mitad que uno nuevo.', mensaje: 'Quiero consultar por una reparación en el taller.' },
  { key: 'envios', pagos: true, fotos: 'suspension-y-tren-delantero', titulo: 'Envíos|a todo el *país*', texto: 'Retirás en el local de Quilmes o te lo mandamos. Talleres con cuenta corriente.', mensaje: 'Quiero consultar por un envío.' },
];

export const marcasRepuestos = ['Frasle', 'Fremax', 'Litton', 'Cobreq', 'Mintex', 'Icer', 'Bosch', 'Brembo', 'Wagner', 'LuK', 'Valeo', 'Sachs', 'SKF', 'Gates', 'Dayco', 'NGK', 'Mann', 'Mahle', 'Delphi', 'Denso', 'Hella', 'Febi', 'Continental', 'Total'];

// Rubros: cada uno tiene su página.
export const rubros = [
  {
    slug: 'frenos',
    nombre: 'Frenos',
    titulo: 'Repuestos de frenos en Quilmes',
    seoTitle: 'Repuestos de frenos en Quilmes: pastillas, discos y campanas | Repuestos Santa Fe',
    desc: 'Pastillas, discos, campanas, bombas y cilindros de freno para tu auto en Quilmes. Frasle, Fremax, Litton, Cobreq y Bosch. Pedí presupuesto por WhatsApp.',
    bajada: 'Pastillas, discos, campanas, bombas y líquido para que el auto frene como tiene que frenar. Decinos el modelo y te pasamos precio y stock.',
    foto: 'freno-manos', fotoAlt: 'Mecánico montando un disco de freno con su mordaza', foto2: 'c-discos-900', foto2Alt: 'Discos de freno Litton con su caja', foto2Cut: false,
    marcas: ['Frasle', 'Fremax', 'Litton', 'Cobreq', 'Mintex', 'Icer', 'Bosch', 'Brembo', 'Wagner'],
    items: [
      { n: 'Pastillas de freno', d: 'Delanteras y traseras, de compuesto orgánico o semimetálico según el uso del auto.', img: 'c-pastillas' },
      { n: 'Discos de freno', d: 'Ventilados y macizos. Se cambian de a pares, siempre con pastillas nuevas.', img: 'c-discos' },
      { n: 'Campanas de freno', d: 'Para autos con freno a tambor atrás, con sus cintas y kits de resortes.', img: 'c-campana' },
      { n: 'Bombas de freno', d: 'Bomba principal para cuando el pedal se hunde o pierde líquido.', img: 'c-bomba-freno' },
      { n: 'Cilindros de rueda', d: 'Cilindros traseros para freno a tambor, de bronce o aluminio.', img: 'c-cilindro' },
      { n: 'Líquido de frenos', d: 'DOT 3 y DOT 4. Conviene cambiarlo cada dos años porque absorbe humedad.', img: 'c-liquido-frenos' },
    ],
    señales: [
      'Chillido agudo al frenar: el testigo de las pastillas está tocando el disco.',
      'Vibración en el pedal o en el volante: discos alabeados o gastados.',
      'Pedal blando o que se hunde: aire o pérdida en el circuito.',
      'El auto tira para un lado al frenar: mordaza trabada o pastillas desparejas.',
    ],
    faq: [
      ['¿Cada cuánto se cambian las pastillas?', 'Depende del manejo: en ciudad, con muchas frenadas, duran menos. Como referencia, conviene revisarlas cada 20.000 km y suelen cambiarse entre los 30.000 y los 60.000 km.'],
      ['¿Tengo que cambiar los discos junto con las pastillas?', 'No siempre. Si el disco está por debajo del espesor mínimo grabado en su borde, o tiene escalón o vibra, sí. Si cambiás discos, poné pastillas nuevas.'],
      ['¿Qué necesito decirles para cotizar?', 'Marca, modelo, año y motor del auto, y si es adelante o atrás. Si podés, mandanos una foto del repuesto viejo por WhatsApp.'],
    ],
  },
  {
    slug: 'embragues',
    nombre: 'Embragues',
    titulo: 'Embragues en Quilmes',
    seoTitle: 'Kits de embrague en Quilmes: LuK, Valeo y Sachs | Repuestos Santa Fe',
    desc: 'Kits de embrague, crapodinas, bombas, bombines, cables y horquillas para tu auto en Quilmes. LuK, Valeo y Sachs. También reparamos discos de embrague.',
    bajada: 'Kits completos, crapodinas, bombas, bombines, cables y horquillas. Nuevos o reparados: también reparamos discos de embrague.',
    foto: 'embrague-manos', fotoAlt: 'Manos con guantes sosteniendo un embrague', foto2: 'c-kit-embrague-900', foto2Alt: 'Kit de embrague con volante, disco, placa y crapodina', foto2Cut: true,
    marcas: ['LuK', 'Valeo', 'Sachs', 'SKF'],
    items: [
      { n: 'Kit de embrague', d: 'Placa, disco y crapodina juntos, para que todo trabaje parejo desde el primer día.', img: 'c-kit-embrague' },
      { n: 'Crapodinas', d: 'Mecánicas e hidráulicas. Si hace ruido al pisar el pedal, suele ser ella.', img: 'c-crapodina' },
      { n: 'Bombas de embrague', d: 'Para embragues hidráulicos: si el pedal no vuelve o queda a fondo.', img: 'c-bomba-embrague' },
      { n: 'Bombines de embrague', d: 'El cilindro esclavo, en la caja. Se cambia junto con la bomba si pierde.', img: 'c-bombin' },
      { n: 'Cables de embrague', d: 'Para autos con accionamiento a cable. Un cable duro desgasta todo lo demás.', img: 'c-cable-embrague' },
      { n: 'Horquillas', d: 'La palanca que empuja la crapodina. Se revisa siempre que se abre la caja.', img: 'c-horquilla' },
    ],
    señales: [
      'El auto acelera pero no avanza igual: el embrague patina.',
      'Cuesta meter los cambios o rascan: no desacopla del todo.',
      'Ruido al pisar el pedal: crapodina gastada.',
      'El pedal quedó duro, blando o no vuelve: cable, bomba o bombín.',
    ],
    faq: [
      ['¿Conviene cambiar el kit completo?', 'Sí. Placa, disco y crapodina se gastan juntos y la mano de obra es la misma. Cambiar solo el disco suele salir más caro a la larga.'],
      ['¿Reparan discos de embrague?', 'Sí, reparamos discos de embrague. Consultanos por WhatsApp con la marca y modelo del auto y te decimos si conviene repararlo o cambiarlo.'],
      ['¿Qué datos necesitan?', 'Marca, modelo, año y motor. Si el auto tiene volante bimasa o caja automatizada, avisanos.'],
    ],
  },
  {
    slug: 'suspension-y-tren-delantero',
    nombre: 'Suspensión',
    titulo: 'Suspensión y tren delantero en Quilmes',
    seoTitle: 'Amortiguadores, espirales y tren delantero en Quilmes | Repuestos Santa Fe',
    desc: 'Amortiguadores, espirales, bieletas, semiejes, crucetas y rulemanes de rueda en Quilmes. Sachs y SKF. Pedí presupuesto por WhatsApp con tu modelo.',
    bajada: 'Amortiguadores, espirales, bieletas, semiejes y rulemanes para que el auto vuelva a ir derecho y sin golpes.',
    foto: 'deposito-800', fotoAlt: 'Estanterías del depósito con cajas de repuestos', foto2: 'c-amortiguador-900', foto2Alt: 'Amortiguador Sachs con su caja', foto2Cut: true,
    marcas: ['Sachs', 'SKF', 'Febi', 'Continental'],
    items: [
      { n: 'Amortiguadores', d: 'Delanteros y traseros, a gas o hidráulicos. Se cambian de a pares por eje.', img: 'c-amortiguador' },
      { n: 'Espirales', d: 'Originales y reforzados, para cuando el auto quedó bajo o golpea.', img: 'c-espirales' },
      { n: 'Bieletas', d: 'La barra que une la estabilizadora: el clásico ruido al pasar lomos de burro.', img: 'c-bieleta' },
      { n: 'Semiejes y homocinéticas', d: 'Si hace “tac tac” al doblar con el volante girado, revisá la homocinética.', img: 'c-semieje' },
      { n: 'Crucetas', d: 'Para cardanes de utilitarios y camionetas con tracción trasera.', img: 'c-cruceta' },
      { n: 'Rulemanes de rueda', d: 'Un zumbido que sube con la velocidad suele ser un ruleman de rueda.', img: 'c-ruleman' },
    ],
    señales: [
      'El auto rebota o se hunde al frenar: amortiguadores cansados.',
      'Golpes secos en el tren delantero al pasar pozos: bieletas, bujes o rótulas.',
      'Zumbido que aumenta con la velocidad: ruleman de rueda.',
      'Gasta las cubiertas de un solo lado: tren delantero desalineado o con juego.',
    ],
    faq: [
      ['¿Hay que cambiar los amortiguadores de a dos?', 'Sí, siempre por eje: los dos delanteros o los dos traseros. Uno nuevo y uno viejo hacen que el auto trabaje desparejo.'],
      ['¿Cada cuánto se cambian?', 'Como referencia, entre 60.000 y 80.000 km, antes si andás mucho por calles rotas o con carga.'],
      ['¿Qué datos necesitan?', 'Marca, modelo, año y si es adelante o atrás. Para semiejes, el motor y si tiene ABS.'],
    ],
  },
  {
    slug: 'motor-y-mantenimiento',
    nombre: 'Mantenimiento',
    titulo: 'Repuestos de mantenimiento en Quilmes',
    seoTitle: 'Distribución, bujías, filtros y aceite en Quilmes | Repuestos Santa Fe',
    desc: 'Kits de distribución, bujías, cables, filtros, aceite, bombas de agua y fluidos para el service de tu auto en Quilmes. Gates, Dayco, NGK, Mann y Total.',
    bajada: 'Distribución, bujías y cables, filtros, aceite y fluidos: todo lo del service en un solo lugar.',
    foto: 'local-utilitario-800', fotoAlt: 'Utilitario de Repuestos Santa Fe frente al local', foto2: 'c-aceite-900', foto2Alt: 'Bidón de aceite de motor Total Quartz 10W-40', foto2Cut: true,
    marcas: ['Gates', 'Dayco', 'SKF', 'NGK', 'Bosch', 'Mann', 'Mahle', 'Total'],
    items: [
      { n: 'Kits de distribución', d: 'Correa, tensor y rodillos. Si se corta la correa, el motor se rompe: no se estira.', img: 'c-kit-distribucion' },
      { n: 'Aceite de motor', d: 'Mineral, semisintético y sintético, en la viscosidad que pide tu motor.', img: 'c-aceite' },
      { n: 'Bujías y cables', d: 'Para autos nafteros y a GNC. Un tirón al acelerar puede ser encendido.', img: 'c-bujias-y-cables' },
      { n: 'Filtros', d: 'De aceite, aire, combustible y habitáculo para el service completo.', img: 'c-filtros' },
      { n: 'Bombas de agua', d: 'Se cambian junto con la distribución cuando la mueve la misma correa.', img: 'c-bomba-agua' },
      { n: 'Herramientas', d: 'Criques y lo necesario para trabajar seguro debajo del auto.', img: 'c-crique' },
    ],
    señales: [
      'Se cumplió el kilometraje de la distribución que indica el fabricante.',
      'Tirones o falla al acelerar: bujías o cables de encendido.',
      'Pierde agua o calienta: bomba de agua o mangueras.',
      'Pasaron 10.000 km o un año desde el último cambio de aceite.',
    ],
    faq: [
      ['¿Cada cuánto cambio la distribución?', 'Lo indica el fabricante de cada motor, en general entre 40.000 y 60.000 km o cada 4 años. Decinos el motor y te decimos qué kit lleva.'],
      ['¿Qué aceite le pongo?', 'El que pide el manual de tu auto. Si no lo tenés, pasanos marca, modelo, año y motor y te recomendamos uno.'],
      ['¿Tienen bujías para GNC?', 'Sí. Decinos el motor y si el auto tiene equipo de GNC.'],
    ],
  },
];

// Modelos con página propia. Contenido revisable por el mostrador.
export const modelos = [
  {
    slug: 'peugeot-206', marca: 'Peugeot', modelo: '206',
    motores: 'Nafta 1.4 y 1.6, diésel 1.9 y 2.0 HDi según versión',
    intro: 'El 206 es de los autos más vistos en las calles de Quilmes y sigue andando muchísimo. Tenemos lo que más se le gasta: frenos, embrague, tren trasero y suspensión.',
    tipico: [
      ['Tren trasero', 'Los rulemanes de los brazos del eje trasero se gastan y la rueda se inclina hacia adentro. Si ves las ruedas de atrás “en V”, es eso.', 'suspension-y-tren-delantero'],
      ['Embrague', 'Kit de embrague y cable: un cable duro hace que el pedal pese y gasta la crapodina.', 'embragues'],
      ['Frenos delanteros', 'Pastillas y discos delanteros, y campanas atrás en las versiones con tambor.', 'frenos'],
      ['Tren delantero', 'Bieletas y bujes de parrilla: el ruido metálico al pasar lomos de burro.', 'suspension-y-tren-delantero'],
    ],
    dato: 'Para no equivocarnos, pasanos el año y el motor: el 206 tuvo varias versiones y algunos repuestos cambian según el motor.',
  },
  {
    slug: 'peugeot-207', marca: 'Peugeot', modelo: '207 Compact',
    motores: 'Nafta 1.4 y 1.6, diésel según versión',
    intro: 'El 207 Compact comparte buena parte de la mecánica con el 206, así que muchos repuestos de frenos, tren trasero y suspensión los tenemos para los dos.',
    tipico: [
      ['Frenos', 'Pastillas y discos delanteros, campanas y cilindros atrás.', 'frenos'],
      ['Tren trasero', 'Rulemanes de brazo del eje trasero, igual que en el 206.', 'suspension-y-tren-delantero'],
      ['Embrague', 'Kits completos y cables para las versiones con accionamiento a cable.', 'embragues'],
      ['Distribución', 'Kit de distribución y bomba de agua en el service grande.', 'motor-y-mantenimiento'],
    ],
    dato: 'Decinos si es 207 Compact (sedán o hatch) y el motor. Con eso te confirmamos el repuesto exacto.',
  },
  {
    slug: 'peugeot-208', marca: 'Peugeot', modelo: '208',
    motores: 'Nafta 1.2, 1.5, 1.6 y 1.6 THP según año y versión',
    intro: 'Para el 208, tanto la primera generación como la actual, trabajamos frenos, embragues, suspensión y todo el service.',
    tipico: [
      ['Pastillas y discos', 'Delanteros con más desgaste en uso urbano.', 'frenos'],
      ['Embrague', 'Kits completos; algunas versiones con accionamiento hidráulico.', 'embragues'],
      ['Amortiguadores', 'Delanteros y traseros, de a pares por eje.', 'suspension-y-tren-delantero'],
      ['Service', 'Filtros, aceite y bujías.', 'motor-y-mantenimiento'],
    ],
    dato: 'El 208 cambió de generación en 2020: pasanos el año y el motor para darte el repuesto correcto.',
  },
  {
    slug: 'volkswagen-gol', marca: 'Volkswagen', modelo: 'Gol y Gol Trend',
    motores: 'Nafta 1.4 y 1.6, diésel 1.9 en los modelos más viejos',
    intro: 'Del Gol clásico al Gol Trend, es uno de los autos que más pasan por el mostrador. Tenemos embragues, frenos, distribución y tren delantero.',
    tipico: [
      ['Embrague', 'Kit completo, crapodina y cable. El cable es una pieza que conviene cambiar con el kit.', 'embragues'],
      ['Distribución', 'Kit de correa y tensor, y bomba de agua cuando corresponde.', 'motor-y-mantenimiento'],
      ['Frenos', 'Pastillas y discos adelante, campanas y cilindros atrás.', 'frenos'],
      ['Tren delantero', 'Bieletas, rótulas y semiejes.', 'suspension-y-tren-delantero'],
    ],
    dato: 'Gol, Gol Power o Gol Trend llevan repuestos distintos en varias piezas: decinos cuál es y el año.',
  },
  {
    slug: 'fiat-palio-siena', marca: 'Fiat', modelo: 'Palio y Siena',
    motores: 'Nafta 1.3, 1.4 Fire y 1.6, diésel 1.7 según versión',
    intro: 'Palio, Siena y Palio Weekend comparten casi todo. Tenemos pastillas, discos, embragues y suspensión para las distintas versiones.',
    tipico: [
      ['Frenos', 'Pastillas Frasle y discos Litton para Palio y Siena, entre otras marcas.', 'frenos'],
      ['Embrague', 'Kits completos y cables de embrague.', 'embragues'],
      ['Suspensión', 'Amortiguadores y espirales, también para la Weekend con carga.', 'suspension-y-tren-delantero'],
      ['Service', 'Distribución, filtros y aceite para motores Fire y 1.6.', 'motor-y-mantenimiento'],
    ],
    dato: 'Decinos si es Palio, Siena o Weekend, el año y el motor.',
  },
  {
    slug: 'chevrolet-corsa-classic', marca: 'Chevrolet', modelo: 'Corsa y Classic',
    motores: 'Nafta 1.4 y 1.6, diésel 1.7 según versión',
    intro: 'Corsa, Corsa Classic y Classic siguen siendo autos de trabajo y de familia en la zona. Tenemos lo que más se les gasta.',
    tipico: [
      ['Embrague', 'Kit completo y cable de embrague.', 'embragues'],
      ['Distribución', 'Correa, tensor y bomba de agua.', 'motor-y-mantenimiento'],
      ['Tren delantero', 'Bieletas, rótulas, bujes y semiejes.', 'suspension-y-tren-delantero'],
      ['Frenos', 'Pastillas, discos, campanas y cilindros de rueda.', 'frenos'],
    ],
    dato: 'Pasanos el año y si es Corsa, Corsa Classic o Classic: algunas piezas cambian entre versiones.',
  },
  {
    slug: 'renault-clio-kangoo', marca: 'Renault', modelo: 'Clio y Kangoo',
    motores: 'Nafta 1.2 y 1.6, diésel 1.5 dCi y 1.9 según versión',
    intro: 'Clio para el día a día y Kangoo para el trabajo: los dos comparten mucha mecánica. Tenemos frenos, embrague y suspensión.',
    tipico: [
      ['Frenos', 'Pastillas y discos adelante, campanas atrás.', 'frenos'],
      ['Embrague', 'Kits y crapodinas; la Kangoo con carga los gasta más rápido.', 'embragues'],
      ['Suspensión', 'Amortiguadores y espirales, reforzados para la Kangoo.', 'suspension-y-tren-delantero'],
      ['Distribución', 'Kits de distribución para nafta y diésel.', 'motor-y-mantenimiento'],
    ],
    dato: 'Decinos modelo, año y motor. En la Kangoo, también si es de carga o de pasajeros.',
  },
  {
    slug: 'ford-fiesta-ka', marca: 'Ford', modelo: 'Fiesta y Ka',
    motores: 'Nafta 1.0, 1.5 y 1.6, diésel 1.4 según versión',
    intro: 'Para Fiesta y Ka, de las distintas generaciones, tenemos frenos, embragues, suspensión y repuestos de service.',
    tipico: [
      ['Frenos', 'Pastillas, discos y campanas.', 'frenos'],
      ['Embrague', 'Kits completos y accionamiento.', 'embragues'],
      ['Tren delantero', 'Bieletas, semiejes y amortiguadores.', 'suspension-y-tren-delantero'],
      ['Service', 'Distribución, bujías y filtros.', 'motor-y-mantenimiento'],
    ],
    dato: 'El Fiesta y el Ka tuvieron muchas generaciones: el año y el motor son clave para darte el repuesto justo.',
  },
];

// Otros modelos que se atienden sin página propia (se listan como texto en /repuestos/).
export const otrosModelos = [
  ['Volkswagen', ['Gol Power', 'Gol Country', 'Senda', 'Gacel', 'Passat', 'Tiguan', 'Tera', 'Caddy', 'Transporter']],
  ['Chevrolet', ['Montana', 'Captiva', 'Trailblazer', 'Astra GSi', 'Luv', 'C10', 'Silverado', 'Joy']],
  ['Fiat', ['Bravo', 'Stilo', 'Marea', 'Tempra', 'Regata', '600', '500', 'Titano', 'Linea', 'Grand Siena', 'Weekend']],
  ['Renault', ['Symbol', 'Twingo', 'Express', 'Koleos', 'Alaskan', 'Kardian', 'Stepway', 'R11', 'R18', 'R21', 'Laguna']],
  ['Peugeot', ['405', '406', '407', '508', 'Expert', 'Landtrek', '106']],
  ['Ford', ['Falcon', 'Sierra', 'Orion', 'Galaxy', 'Courier', 'Maverick', 'Bronco Sport', 'F-150', 'Cargo']],
  ['Toyota', ['SW4', 'Corolla Cross', 'Yaris Cross', 'RAV4', 'Camry', 'Hiace']],
  ['Citroën', ['C3 Aircross', 'C3 Picasso', 'C5', 'Saxo', 'ZX', 'Basalt', 'Jumpy', '3CV']],
  ['Honda', ['Accord', 'WR-V']],
  ['Nissan', ['X-Trail', 'Pathfinder', 'Terrano', 'X-Terra']],
  ['Suzuki', ['Fun', 'Swift', 'Vitara', 'Grand Vitara', 'Jimny']],
  ['Mitsubishi', ['L200', 'Montero', 'Outlander', 'Lancer']],
  ['Hyundai', ['Creta', 'i10', 'i30', 'H1', 'H100', 'Accent']],
  ['Kia', ['Picanto', 'Rio', 'Soul', 'Sorento', 'Seltos']],
  ['Otras', ['Jeep Commander', 'RAM 1500', 'Dodge Journey', 'Seat Ibiza', 'Seat Córdoba', 'Audi A3', 'Audi A4', 'BMW Serie 3', 'Alfa Romeo 145', 'Mercedes-Benz Vito', 'Daewoo Lanos']],
];

export const faqGeneral = [
  ['¿Cómo pido un presupuesto?', 'Por WhatsApp al 11 3170-6892. Decinos marca, modelo, año y motor del auto y qué repuesto buscás. Si podés, mandá una foto del repuesto viejo. Te respondemos con precio y stock.'],
  ['¿Hacen envíos?', 'Sí, enviamos a todo el país. En Quilmes y alrededores también podés pasar a retirar por el local.'],
  ['¿Trabajan con talleres?', 'Sí. Atendemos talleres mecánicos de la zona, muchos con cuenta corriente. Escribinos y lo charlamos.'],
  ['¿Cómo puedo pagar?', 'Efectivo, transferencia, Mercado Pago y tarjetas Visa, Mastercard y Naranja X.'],
  ['¿Tienen repuestos reparados?', 'Sí, además de repuestos nuevos trabajamos repuestos reparados. Por ejemplo, reparamos discos de embrague.'],
  ['¿Reparan embragues de camión?', 'Sí. Reparamos discos y placas de embrague de camión en nuestro taller de Quilmes. Mandanos una foto por WhatsApp con la marca y el modelo del camión.'],
  ['¿Rectifican campanas y cintas de freno?', 'Sí. Rectificamos campanas, cintas, discos de freno y volantes de motor. Traé las piezas desmontadas.'],
  ['¿Y si no tienen el repuesto?', 'Te avisamos por WhatsApp si lo podemos conseguir y en cuánto tiempo, así no perdés el viaje.'],
  ['¿Cuál es el horario?', 'Lunes a viernes de 8 a 17 y sábados de 8 a 12, en Av. Rodolfo López 680, Quilmes.'],
];

export const guias = [
  {
    // Las cuatro guías que siguen salen de lo que la gente escribe en Google (autocompletado de Argentina y Trends, 24/12/2026).
    slug: 'que-revisar-antes-de-viajar',
    titulo: 'Qué revisar en el auto antes de viajar',
    h1: 'Qué revisar|antes de *viajar*',
    seoTitle: 'Qué revisar en el auto antes de viajar | Repuestos Santa Fe',
    desc: 'Aceite, refrigerante, frenos, cubiertas, luces y qué llevar en el baúl: la lista para revisar el auto antes de salir a la ruta en vacaciones.',
    fecha: '2026-12-24', rubro: 'fluidos-y-lubricantes', foto: 'g-viaje',
    intro: 'Hacelo una semana antes, no la noche anterior. Así, si aparece algo, hay tiempo de conseguir el repuesto y de pedir turno en el taller.',
    partes: [
      ['Aceite del motor', 'Medilo con el motor frío y el auto en un lugar plano. Tiene que quedar entre las dos marcas de la varilla. Si estás cerca del cambio, hacelo antes de salir.'],
      ['Refrigerante y mangueras', 'El calor y la ruta son la peor combinación para un motor que ya venía justo. Mirá el nivel en el depósito y que no haya mangueras resecas ni manchas en el piso. Nunca abras la tapa con el motor caliente.'],
      ['Frenos', 'Con el auto cargado se frena en más metros. Si chilla, vibra o el pedal baja más que antes, revisá pastillas, discos y líquido antes de cargar las valijas.'],
      ['Cubiertas, también la de auxilio', 'Presión en frío según el manual, que suele pedir más con el auto cargado. Buscá cortes, globos y desgaste de un solo lado. Fijate que estén el crique y la llave de ruedas, y la llave de las tuercas antirrobo si tiene.'],
      ['Correas', 'Si no sabés cuándo se cambió la de distribución, averigualo antes de hacer cientos de kilómetros. Si se corta, puede romper el motor.'],
      ['Batería, luces y escobillas', 'Si arranca pesado, hacela medir. Probá todas las luces con alguien mirando desde afuera y cambiá las escobillas si dejan rayas.'],
      ['Qué llevar', 'Licencia, cédula, comprobante del seguro y VTV al día. La ley de tránsito también pide matafuego y balizas portátiles: fijate el vencimiento del matafuego antes de salir. Sumá una linterna y un par de guantes.'],
    ],
    cierre: 'Mandanos el modelo y te pasamos precio de todo lo que te falte en un solo mensaje. Estamos en Quilmes y también enviamos.',
  },
  {
    slug: 'cada-cuanto-se-cambia',
    titulo: 'Cada cuánto se cambia cada repuesto del auto',
    h1: 'Cada cuánto|se *cambia*',
    seoTitle: 'Cada cuánto se cambia la correa, las bujías, el aceite y los frenos',
    desc: 'Correa de distribución, aceite, filtros, bujías, pastillas, líquido de frenos y amortiguadores: cada cuántos kilómetros se cambian.',
    fecha: '2026-12-24', rubro: 'motor-y-mantenimiento', foto: 'g-cada-cuanto',
    intro: 'Son valores de referencia para un auto de uso normal. El que manda es el manual de tu motor: hay diferencias grandes entre uno y otro.',
    tabla: { cols: ['Repuesto', 'Cada cuánto'], filas: [
      ['Correa de distribución', '40.000 a 60.000 km o 4 años'],
      ['Aceite y filtro de aceite', '5.000 a 15.000 km según el aceite, o una vez por año'],
      ['Bujías comunes', '20.000 a 30.000 km'],
      ['Pastillas de freno', 'Revisar cada 20.000 km; suelen durar entre 30.000 y 60.000'],
      ['Líquido de frenos', 'Cada 2 años'],
      ['Amortiguadores', '60.000 a 80.000 km, de a dos por eje'],
    ] },
    partes: [
      ['Correa de distribución: no la estires', 'No avisa. Si se corta con el motor andando, en muchos autos los pistones golpean las válvulas. Conviene cambiar el kit completo, con tensor y, si la mueve la misma correa, la bomba de agua. Hay motores con cadena o con intervalos más largos: confirmá el tuyo.'],
      ['Aceite: contá también los meses', 'Un auto que anda poco también necesita el cambio, porque el aceite envejece. En ciudad, con viajes cortos y mucho arranque, conviene acortar el plazo.'],
      ['Bujías: depende del material', 'Las de platino e iridio duran bastante más que las comunes. Con GNC se gastan antes. Si el auto tironea o le cuesta arrancar, revisalas junto con los cables.'],
      ['Pastillas y discos', 'No hay un kilometraje fijo: depende de cuánto frenás. Se mira el espesor. Los discos se miden al cambiar las pastillas y, si dan, se rectifican.'],
      ['Si compraste un usado', 'Cuando no hay comprobante de la distribución, lo prudente es tomarla como vencida. Es lo primero que conviene cambiar.'],
    ],
    cierre: 'Pasanos marca, modelo, año, motor y kilómetros, y te decimos qué le toca y cuánto sale.',
  },
  {
    slug: 'ruidos-y-vibraciones-del-auto',
    titulo: 'Por qué vibra o hace ruido el auto',
    h1: 'Por qué vibra|o hace *ruido* el auto',
    seoTitle: 'Por qué vibra el auto al frenar o hace ruido al doblar',
    desc: 'Vibra al frenar, golpea en los pozos, hace clac al doblar o zumba en la ruta: qué repuesto puede ser cada ruido y qué revisar primero.',
    fecha: '2026-12-24', rubro: 'suspension-y-tren-delantero', foto: 'g-ruidos',
    intro: 'El cuándo importa más que el cómo suena. Fijate si aparece al frenar, al doblar, al acelerar o en los pozos: con eso ya se achica mucho la lista.',
    partes: [
      ['Vibra al frenar', 'Casi siempre son los discos, gastados en forma despareja. Si se siente en el volante, suelen ser los de adelante. Se miden y, según el espesor, se rectifican o se cambian junto con las pastillas.'],
      ['Chilla o raspa al frenar', 'Un chillido agudo puede ser el testigo de desgaste de las pastillas. Si raspa como metal con metal, no sigas andando: ya está comiendo el disco.'],
      ['Clac, clac al doblar', 'Si suena al acelerar con el volante girado, apunta a la homocinética, en la punta del semieje. Muchas veces empezó con un fuelle roto que perdió la grasa.'],
      ['Golpe seco en los pozos', 'Bieletas, bujes de parrilla, rótulas o amortiguadores. Si además el auto sigue rebotando después de una loma, mirá primero los amortiguadores.'],
      ['Zumbido que crece con la velocidad', 'Puede ser un ruleman de rueda, sobre todo si cambia al doblar para un lado. También una cubierta con desgaste desparejo, así que conviene descartarla antes.'],
      ['Vibra el volante en la ruta, sin frenar', 'Empezá por lo barato: balanceo y alineación. Si sigue, se revisan cubiertas, extremos de dirección y homocinéticas.'],
      ['Vibra parado, con el motor en marcha', 'Puede ser un soporte de motor vencido o una falla de encendido, por bujías, cables o bobina. Si parpadea la luz del motor, no lo exijas y hacelo ver.'],
    ],
    cierre: 'Grabá el ruido con el celular y mandalo por WhatsApp con el modelo del auto. No reemplaza al mecánico, pero ayuda a saber qué repuesto cotizar.',
  },
  {
    slug: 'embrague-patina-sintomas',
    titulo: 'Embrague que patina: síntomas y de qué depende el precio',
    h1: 'Embrague|que *patina*',
    seoTitle: 'Embrague patina: síntomas y cuánto sale cambiarlo | Repuestos Santa Fe',
    desc: 'El motor sube de vueltas y el auto no avanza: cómo saber si patina el embrague, qué se cambia y de qué depende cuánto sale en Argentina.',
    fecha: '2026-12-24', rubro: 'embragues', foto: 'g-embrague',
    intro: 'Pisás el acelerador, el motor sube de vueltas y el auto no acompaña. Ese es el síntoma clásico, y se nota antes en las marchas largas.',
    partes: [
      ['Patina en cuarta y quinta', 'En las marchas largas el embrague hace más fuerza, por eso empieza ahí. En una subida o con el auto cargado se siente más.'],
      ['Olor a quemado', 'Es el disco recalentado. Si aparece después de una maniobra larga, dejalo enfriar. Si aparece seguido, ya está gastado.'],
      ['Pedal duro, muy alto o que vibra', 'El pedal duro suele ser la placa o el cable. Si vibra al arrancar en primera, puede haber aceite en el disco o un volante marcado.'],
      ['Cuestan los cambios o rasca la marcha atrás', 'Ahí el problema es al revés: no desacopla. Puede ser la crapodina, el cable o el bombín, y a veces se arregla sin cambiar todo el embrague.'],
      ['Qué se cambia', 'Placa, disco y crapodina, todo junto. La mano de obra es la misma y no conviene bajar la caja dos veces. El volante se revisa y, si está marcado, se rectifica.'],
      ['De qué depende cuánto sale', 'Del auto, de la marca del kit, de si la crapodina es hidráulica y de si el volante es bimasa, que encarece bastante. A eso se suma la mano de obra del taller, que se paga aparte.'],
      ['Reparar en vez de comprar nuevo', 'En muchos casos se puede reparar el embrague usado y sale menos que uno nuevo. Lo hacemos en el local, y también para camiones.'],
    ],
    cierre: 'Mandanos marca, modelo, año y motor. Te pasamos el precio del kit nuevo y, si se puede, el de repararlo.',
  },
  {
    // Datos leídos en vtv.gba.gob.ar el 24/12/2026 (plazos, preguntas frecuentes, chequeo técnico, plantas). Revisar si cambian.
    slug: 'que-revisar-antes-de-la-vtv',
    titulo: 'Qué revisar en el auto antes de la VTV',
    h1: 'Qué revisar|antes de la *VTV*',
    seoTitle: 'VTV en Quilmes: qué revisar en el auto antes de ir | Repuestos Santa Fe',
    desc: 'Frenos, luces, suspensión y dirección: qué mirar antes de la VTV, cuándo te toca según la patente y dónde están las plantas de Quilmes.',
    fecha: '2026-12-24', rubro: 'accesorios-y-vtv', foto: 'guia-vtv-1100',
    intro: 'La mayoría de las cosas por las que un auto no pasa la VTV se ven o se escuchan antes. Con media hora de revisión te ahorrás volver.',
    partes: [
      ['Fijate cuándo te toca', 'En la Provincia de Buenos Aires, un auto particular la hace por primera vez a los dos años de patentado y después todos los años. El mes depende del último número de la patente: 1 noviembre, 2 febrero, 3 marzo, 4 abril, 5 mayo, 6 junio, 7 julio, 8 agosto, 9 septiembre y 0 octubre.'],
      ['Probá todas las luces', 'Posición, bajas, altas, giros, balizas, freno, marcha atrás y patente. Pedile a alguien que mire mientras pisás el freno. Una lámpara quemada es de lo más barato de arreglar.'],
      ['Escuchá y sentí los frenos', 'Si chilla, vibra o el auto se va para un lado, revisá pastillas, discos y campanas antes de sacar el turno. Probá también que el freno de mano sostenga.'],
      ['Buscá ruidos en suspensión y dirección', 'Golpes en los pozos, volante con juego o cubiertas gastadas de un solo lado apuntan a amortiguadores, bujes, rótulas o extremos.'],
      ['Mirá las cubiertas y el parabrisas', 'Revisá el dibujo, la presión y que no haya cortes. Los vidrios polarizados también se observan, y en el parabrisas son motivo de rechazo.'],
      ['¿VTV y RTO es lo mismo?', 'Es el mismo tipo de control con dos nombres. VTV se le dice en la Provincia y en la Ciudad de Buenos Aires; RTO, a la revisión nacional y a la de otras provincias. Con un auto radicado en la Provincia, la que te toca es la VTV.'],
      ['Llevá los papeles y el turno', 'Hace falta turno previo. Llevá DNI, cédula y licencia vigente. En Quilmes hay plantas en Bernal (Av. Dardo Rocha 849) y en Solano (Av. 844 N° 1951).'],
      ['Si no pasa, tenés 60 días', 'Arreglás lo que te marcaron y volvés a la misma planta dentro de los 60 días, sin pagar de nuevo. Traenos el papel con las observaciones y te decimos qué repuesto necesitás.'],
    ],
    cierre: 'Nosotros vendemos los repuestos, no hacemos la VTV. Los turnos, la tarifa y los requisitos al día están en <a href="https://vtv.gba.gob.ar/" rel="noopener" target="_blank">vtv.gba.gob.ar</a>, de donde tomamos estos datos en diciembre de 2026.',
  },
  {
    slug: 'senales-cambiar-pastillas-de-freno',
    titulo: 'Cómo saber si las pastillas de freno están gastadas',
    h1: 'Cómo saber|si las *pastillas* están gastadas',
    seoTitle: 'Pastillas de freno gastadas: 6 señales para darte cuenta',
    desc: 'Chillido, vibración, pedal blando: cómo darte cuenta de que las pastillas de freno están gastadas y cada cuánto revisarlas.',
    fecha: '2024-12-13', rubro: 'frenos', foto: 'pastillas-litton-1100',
    intro: 'Las pastillas de freno son de esas piezas que nadie mira hasta que es tarde. Dejarlas pasar no solo es peligroso: termina rompiendo también los discos y las mordazas, y la cuenta sale mucho más cara.',
    partes: [
      ['Chillido agudo al frenar', 'Muchas pastillas traen un testigo metálico que chilla cuando el material de fricción llegó al mínimo. Es el auto avisándote que hay que cambiarlas.'],
      ['Vibración en el pedal o el volante', 'Si vibra al frenar, lo más probable es que los discos estén alabeados o gastados de forma despareja. En ese caso, además de pastillas, hay que cambiar o rectificar los discos.'],
      ['El auto tarda más en frenar', 'Si necesitás más distancia para frenar, las pastillas perdieron capacidad. No esperes a un susto en la ruta.'],
      ['Pedal blando o que se hunde', 'Puede ser desgaste, pero también aire o una pérdida en el circuito hidráulico. Hay que revisarlo enseguida.'],
      ['Pastillas cristalizadas', 'Con mucho calor la superficie se endurece y queda brillosa como un vidrio. Frenan menos y chillan aunque todavía tengan material. Lo habitual es cambiarlas y revisar los discos.'],
      ['Luz de frenos en el tablero', 'Muchos autos tienen un sensor de desgaste que enciende una luz. Si se prendió, no es para dentro de un mes.'],
    ],
    cierre: 'Como referencia, revisalas cada 20.000 km. En ciudad, con muchas frenadas, duran menos. Si querés, pasanos el modelo y te decimos qué pastillas lleva.',
  },
  {
    slug: 'errores-que-gastan-el-embrague',
    titulo: 'Seis errores que gastan el embrague',
    h1: 'Seis errores|que gastan el *embrague*',
    seoTitle: '6 errores comunes que gastan el embrague | Repuestos Santa Fe',
    desc: 'Pie apoyado en el pedal, sostener el auto en subida con el embrague y otros hábitos que acortan la vida del embrague.',
    fecha: '2025-02-08', rubro: 'embragues', foto: 'embrague-manos-736',
    intro: 'El embrague es de los arreglos más caros del auto. Con algunos hábitos simples puede durar más de 150.000 km; con malos hábitos, puede no llegar a 50.000.',
    partes: [
      ['Manejar con el pie apoyado en el pedal', 'Aunque sea apenas apoyado, el pedal empuja la crapodina y el disco patina un poco todo el tiempo. El pie va al costado, no arriba del pedal.'],
      ['Sostener el auto en subida con el embrague', 'Jugar con embrague y acelerador para no irse para atrás recalienta el disco. Para eso está el freno de mano.'],
      ['Soltar el pedal de golpe', 'Los cambios bruscos castigan el disco y la caja. Buscá el punto de embrague y soltá de forma progresiva.'],
      ['Llevar la mano en la palanca', 'La mano apoyada empuja las horquillas de la caja y las gasta. Las dos manos en el volante.'],
      ['Arrancar en segunda', 'Hace patinar el disco mucho más que en primera, sobre todo en subida o con carga.'],
      ['No revisar el líquido del embrague hidráulico', 'En los embragues hidráulicos, un nivel bajo o una pérdida hacen que no desacople bien. Revisalo en cada service.'],
    ],
    cierre: 'Si el auto ya patina o cuesta meter los cambios, mandanos el modelo por WhatsApp y te cotizamos el kit completo.',
  },
  {
    slug: 'como-elegir-el-aceite-del-motor',
    titulo: 'Cómo elegir el aceite del motor',
    h1: 'Cómo elegir|el aceite del *motor*',
    seoTitle: 'Cómo elegir el aceite correcto para tu motor | Repuestos Santa Fe',
    desc: 'Qué significa 10W-40, diferencias entre aceite mineral, semisintético y sintético, y cada cuánto cambiarlo.',
    fecha: '2025-03-15', rubro: 'motor-y-mantenimiento', foto: 'g-aceite',
    intro: 'El aceite es lo que cuida al motor por dentro. Elegir bien es simple si sabés leer dos números y qué tipo te pide tu auto.',
    partes: [
      ['Qué quiere decir 10W-40', 'El primer número, con la W, indica qué tan fluido es en frío: más bajo, mejor arranque. El segundo, la viscosidad con el motor caliente: más alto, más protección en motores gastados o con calor.'],
      ['Mineral, semisintético o sintético', 'El mineral es el más económico y se cambia más seguido, cada 5.000 a 7.000 km. El semisintético es el equilibrio, cada 7.500 a 10.000 km. El sintético protege mejor y aguanta hasta 10.000 a 15.000 km.'],
      ['Lo que manda es el manual', 'El fabricante dice qué tipo y qué viscosidad usar. Seguirlo cuida el motor y, en autos nuevos, la garantía.'],
      ['Casos especiales', 'Motores con muchos kilómetros suelen andar mejor con más viscosidad, como 15W-40 o 20W-50. Los turbo piden sintético de calidad. Con GNC, conviene un aceite preparado para más temperatura.'],
    ],
    cierre: 'Si hacés trayectos cortos o andás en tierra, acortá los intervalos. Decinos marca, modelo y motor y te recomendamos el aceite y los filtros.',
  },
];
