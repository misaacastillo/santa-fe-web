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
    ['Faros traseros', 'Para el Dolphin Mini, el lateral y la tira que cruza el portón. Si tenés otro auto, consultanos igual.', 'Faro trasero', [['faro-mini', 78, 50, 38, -8, -1, -.7], ['tira-mini', 88, 50, 74, 4, 1, .5]]],
    ['Pastillas de freno', 'Para el BAIC BJ30, delanteras: Fras-le, Cobreq y Litton. Para otros modelos, pasanos año y versión.', 'Pastillas de freno', [['past-bj30-d', 70, 42, 36, -12, -1, -.7], ['past-bj30', 74, 57, 66, 10, 1, .5]]],
    ['Tuercas antirrobo', 'Para la BYD Shark, a pedido: el juego con su llave, para que no te lleven las ruedas.', 'Tuercas antirrobo', [['tuercas', 62, 50, 48, 0, 1, -.6]]],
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
    ['¿Tienen tuercas antirrobo para la BYD Shark?', 'Sí, a pedido. Cada juego viene con su llave.'],
    ['¿Hacen envíos?', 'Sí, enviamos a todo el país. También podés retirar por el local, en Quilmes.'],
    ['¿Son servicio oficial de alguna marca?', 'No. Somos una casa de repuestos independiente de Quilmes, con más de 50 años.'],
  ],
};
