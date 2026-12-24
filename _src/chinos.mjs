// Página de autos chinos (/repuestos-autos-chinos/) y logos de su barra.
// Lo de acá es A PEDIDO (dicho por Misael el 24/12/2026): no afirmar stock. Lo único que hay en el local son pastillas.
// Modelos: los que figuran a la venta en la Argentina en La Nación (31/07/2026) y Ámbito (15/04/2026).
export const chinos = {
  slug: 'repuestos-autos-chinos',
  seoTitle: 'Repuestos para autos chinos en Quilmes: BYD, BAIC, Chery y MG',
  desc: 'Ópticas, faros, pastillas y tuercas antirrobo para BYD, BAIC, Chery, GWM, Geely, Jetour, Lynk & Co, Forthing y MG. A pedido, con envío a todo el país.',
  lead: 'Ópticas y faros a pedido para todas las marcas. También tenemos pastillas de freno. Pasanos el modelo y te decimos precio y demora.',
  // [título, texto, lo que se escribe en WhatsApp, piezas]
  piezas: [
    ['Ópticas delanteras', 'De los dos lados, a pedido y para todas las marcas. Decinos si es la del conductor o la del acompañante.', 'Óptica delantera', [['opt-coolray', 74, 40, 36, -10, -1, -.7], ['opt-x70', 74, 60, 70, 8, 1, .5, 1]]],
    ['Faros traseros', 'Para el BYD Dolphin Mini y el Yuan Pro, los laterales y la tira del portón. Si tenés otro auto, consultanos igual.', 'Faro trasero', [['faro-mini', 78, 50, 38, -8, -1, -.7], ['tira-mini', 88, 50, 74, 4, 1, .5]]],
    ['Pastillas de freno', 'Para el BAIC BJ30, delanteras: Fras-le, Cobreq y Litton. Para otros modelos, pasanos año y versión.', 'Pastillas de freno', [['past-bj30-d', 70, 42, 36, -12, -1, -.7], ['past-bj30', 74, 57, 66, 10, 1, .5]]],
    ['Tuercas antirrobo', 'Para la BYD Shark, el Song Pro, el Dolphin Mini y el Atto 2: el juego con su llave, a pedido.', 'Tuercas antirrobo', [['tuercas', 62, 50, 48, 0, 1, -.6]]],
  ],
  marcas: [
    ['BYD', ['Dolphin Mini', 'Yuan Pro', 'Song Pro', 'Atto 2', 'Seal U', 'Shark']],
    ['BAIC', ['BJ30', 'BJ40', 'BJ60', 'X35', 'X55', 'EU5']],
    ['Chery', ['Tiggo 2', 'Tiggo 4', 'Tiggo 7', 'Tiggo 8', 'QQ']],
    ['GWM', ['Haval Jolion', 'Haval H6', 'Poer', 'Tank 300', 'Ora 03']],
    ['Jetour', ['X50', 'X70', 'Dashing', 'T1', 'T2']],
    ['Forthing', ['T5', 'U-Tour', 'Friday']],
    ['MG', ['MG3', 'ZS', 'Cyberster']],
    ['Geely', ['EX5', 'Icon']],
    ['Lynk & Co', ['01', '06', '08']],
  ],
  otras: ['Changan', 'DFSK', 'JAC', 'GAC', 'Foton', 'Maxus', 'Kaiyi', 'Dongfeng', 'Leapmotor'],
  bloques: [
    ['La versión exacta', 'Muchos de estos autos tienen dos o tres versiones con ópticas distintas. Fijate el nombre completo en la cédula o en la tapa del baúl.'],
    ['Híbrido, eléctrico o naftero', 'Un mismo modelo puede venir de más de una forma, y cambian frenos y suspensión. Contanos cuál es el tuyo.'],
    ['Una foto resuelve casi todo', 'Mandanos la pieza rota y, si se ve, la etiqueta con el código que trae atrás. Con eso pedimos la correcta.'],
    ['Cómo es a pedido', 'Te pasamos precio y demora antes de encargar nada. Cuando llega te avisamos: la retirás en Quilmes o te la enviamos.'],
  ],
  faq: [
    ['¿Tienen ópticas para autos chinos?', 'Las traemos a pedido para todas las marcas: BYD, BAIC, Chery, GWM y Haval, Geely, Jetour, Lynk & Co, Forthing y MG, entre otras. Escribinos por WhatsApp con el modelo y te pasamos precio y demora.'],
    ['¿Venden pastillas de freno para autos chinos?', 'Sí. Para el BAIC BJ30 trabajamos Fras-le, Cobreq y Litton. Para otro modelo, pasanos el año y la versión y te confirmamos.'],
    ['¿Consiguen el faro trasero del BYD Dolphin Mini?', 'Sí, a pedido. Decinos si es el del costado izquierdo, el derecho o la tira del portón.'],
    ['¿Tienen tuercas antirrobo para la BYD Shark?', 'Sí, a pedido. Es rosca 14x1,5 y el juego viene con su llave.'],
    ['¿Hacen envíos?', 'Sí, enviamos a todo el país. También podés retirar por el local, en Quilmes.'],
    ['¿Son servicio oficial de alguna marca?', 'No. Somos una casa de repuestos independiente de Quilmes, con más de 50 años.'],
  ],
};

// Página BYD (/repuestos/byd/). Piezas del listado del proveedor que pasó Misael el 24/12/2026 (47 artículos).
// En la web NO van precios, códigos ni el nombre del proveedor. Para sumar otra marca con su lista, copiar este bloque y agregarlo a `marcasChinas`.
export const marcasChinas = [{
  slug: 'byd', marca: 'BYD', ban: 'byd',
  seoTitle: 'Repuestos BYD en Quilmes: Dolphin Mini, Yuan Pro y Song Pro',
  desc: 'Ópticas, faros traseros, paragolpes, amortiguadores y tuercas antirrobo para BYD Dolphin Mini, Yuan Pro, Song Pro, Atto 2 y Shark. A pedido, con envíos.',
  lead: 'Ópticas, faros, paragolpes y amortiguadores a pedido para los BYD que más se ven en la calle. Decinos la pieza y te pasamos precio y demora.',
  modelos: [
    ['Dolphin Mini', 'Desde 2025', ['Óptica delantera', 'Faro trasero exterior', 'Faro trasero central', 'Paragolpe delantero', 'Spoiler de paragolpe delantero', 'Soporte de paragolpe delantero', 'Soporte de paragolpe trasero', 'Alma de paragolpe delantero', 'Alma de paragolpe trasero', 'Amortiguador delantero', 'Radiador', 'Electroventilador', 'Tuercas antirrobo', 'Cubrealfombras']],
    ['Yuan Pro', 'Desde 2024', ['Óptica delantera', 'Faro trasero', 'Faro trasero central', 'Paragolpe delantero', 'Spoiler de paragolpe delantero', 'Amortiguador trasero', 'Cubrealfombras']],
    ['Song Pro', 'Desde 2023', ['Óptica delantera', 'Spoiler de paragolpe delantero', 'Amortiguador delantero', 'Amortiguador trasero', 'Tuercas antirrobo', 'Cubrealfombras']],
    ['Shark y Atto 2', 'Desde 2025', ['Tuercas antirrobo para Shark', 'Tuercas antirrobo para Atto 2']],
  ],
  bloques: [
    ['¿Izquierda o derecha?', 'Se dice siempre sentado al volante: la izquierda es la del conductor. Ópticas, faros, soportes y amortiguadores se piden por lado.'],
    ['Yuan Pro: hay dos ópticas', 'Existe más de una óptica para el mismo auto y la diferencia de precio es grande. Mandanos una foto de la tuya prendida y otra de la etiqueta de atrás.'],
    ['Faro trasero en tres partes', 'En el Dolphin Mini el faro de cada costado y la tira del portón son piezas separadas. Si se rompió una sola, no hace falta cambiar todo.'],
    ['Después de un topetazo', 'Adentro del paragolpe van el alma y los soportes, que se doblan aunque afuera se vea poco. Pedí que los revisen antes de encargar.'],
    ['Tuercas antirrobo', 'La Shark y el Song Pro llevan rosca 14x1,5. El Dolphin Mini y el Atto 2 usan otro juego, así que no se intercambian.'],
    ['Otra pieza u otro BYD', 'Si no está en la lista, preguntanos igual. Buscamos si se consigue y te avisamos por WhatsApp.'],
  ],
  faq: [
    ['¿Tienen repuestos para BYD?', 'Sí, a pedido. Conseguimos ópticas, faros traseros, paragolpes, amortiguadores, tuercas antirrobo y más para Dolphin Mini, Yuan Pro, Song Pro, Atto 2 y Shark.'],
    ['¿Qué consiguen para el BYD Dolphin Mini?', 'Óptica, faro trasero exterior y central, paragolpe con sus soportes y alma, amortiguador delantero, radiador, electroventilador, tuercas antirrobo y cubrealfombras.'],
    ['¿Cuánto tarda?', 'Depende de la pieza. Te confirmamos precio y demora por WhatsApp antes de encargarla.'],
    ['¿Hacen envíos?', 'Sí, enviamos a todo el país. También podés retirar por el local, en Quilmes.'],
    ['¿Son servicio oficial BYD?', 'No. Somos una casa de repuestos independiente de Quilmes, con más de 50 años.'],
  ],
}];
