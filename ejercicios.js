'use strict';
/* Guion de cada animación. col/com/exp/mal siguen los cuatro consejos de tecnica.js:
   [texto, punto que señala, cambios]. A = inicio, B = final. exc = qué tramo se frena. T = [ida, pausa, vuelta] en segundos. */
{
const A = window.ANIM, {EJ, Q} = A, polea = Q.polea;
const fS = {h: [0, 115], sw: 16, hw: 9, p: [23, 193], r: [21, 154], m: [30, 66], e: [34, 92]};
const fSb = {...fS, h: [0, 156], tl: .88, r: [38, 160], m: [30, 113], e: [35, 138]};
const aB = {arriba: 1, h: [0, 128], sw: 17, hw: 9, p: [20, 212], r: [16, 172]};            /* tumbado, visto desde arriba */
const arribaB = {v: 'f', eq: ['fBanco', 'fBarraManos'], A: {...aB, m: [36, 72], e: [28, 76]}, B: {...aB, m: [36, 98], e: [38, 101]}};

const sqA = {h: [156, 115.5], t: 6, b: [-25, 178], p: [158, 194]}, sqB = {h: [138, 161], t: 34, b: [-30, 190], p: [158, 194]};
EJ.sentadilla = {eq: ['barraEsp'], exc: 'ida', T: [3, 0, 1.4],
  A: sqA, B: sqB,
  col: [['Pies algo más abiertos que hombros', 'pie', {v: 'p', A: {a: 44, g: 0}}], ['Puntas unos 15º hacia fuera', null, {v: 'p', A: {a: 44, g: 15}}], ['Barra en el trapecio, no en el cuello', 'hom']],
  com: [['Coge aire y aprieta el abdomen', 'lum'], ['Rodillas hacia la punta del pie', 'rod', {v: 'f', eq: ['fBarra'], A: fS, B: fSb}], ['Empuja con todo el pie', 'pie']],
  exp: [['Baja en 2-3 segundos, sin rebotar', 'cad'], ['Al subir, espalda contra la barra', 'hom']],
  mal: [['Rodillas hacia dentro', 'rod', {}, {r: [11, 164]}, {v: 'f', eq: ['fBarra'], A: fS, B: fSb}], ['Talones levantados', 'tob', {}, {p: [160, 185], fp: 28, h: [146, 158]}], ['La cadera sube antes que el pecho', 'cad', {}, {}, {sec: [sqA, sqB, {...sqB, h: [134, 128], t: 64}, sqA]}]]};
EJ.banca = {eq: ['bancoPlano', 'barraMano'], exc: 'ida', T: [2, 0, 1.4],
  A: {h: [178, 140], t: -90, m: [131, 90], p: [214, 194]}, B: {h: [178, 140], t: -90, m: [149, 125], p: [214, 194]},
  col: [['Ojos debajo de la barra', 'cab'], ['Omóplatos juntos y hacia abajo', 'hom'], ['Pies firmes en el suelo', 'pie'], ['Antebrazos verticales abajo', 'cod', {P: {m: [149, 125]}}]],
  com: [['Codos a 45-60º, no abiertos', 'cod', arribaB], ['Baja a la parte baja del pecho', 'man'], ['Sube arriba y un poco atrás', 'man']],
  exp: [['Baja en 2 segundos y toca sin rebotar', 'man'], ['Empuja también con las piernas', 'pie']],
  mal: [['Codos abiertos a 90º', 'cod', {m: [42, 72], e: [40, 76]}, {m: [42, 82], e: [44, 83]}, arribaB], ['Despegar el culo del banco', 'cad', {h: [176, 125], t: -108, c: -5}]]};
EJ.dominada = {eq: ['barraFija', 'lastre'], exc: 'vuelta', T: [1.4, .5, 3],
  A: {h: [157, 134], t: 0, m: [163, 34], g: [4, -72]}, B: {h: [160, 89], t: -12, m: [163, 34], g: [8, -66]},
  col: [['Agarre algo más ancho que hombros', 'man'], ['Cuerpo firme, costillas metidas', 'lum']],
  com: [['Primero baja los hombros', 'hom'], ['Codos hacia las costillas', 'cod'], ['Hasta pasar la barbilla', 'cab']],
  exp: [['Baja en 2-3 segundos', 'cod'], ['Estira los brazos casi del todo', 'man']],
  mal: [['Balancearte', 'cad', {h: [178, 131], t: -22, g: [40, -20]}, {h: [176, 95], t: -26, g: [50, -10]}], ['Encoger los hombros', 'hom', {sh: 7, h: [157, 140]}, {sh: 7}], ['Media repetición', 'cab', {}, {h: [158, 112], t: -5}]]};
EJ.rdl = {eq: ['barraMano2'], exc: 'ida', T: [3, 0, 1.5],
  A: {h: [156, 115.5], t: 3, m: [164, 117], p: [154, 194]}, B: {h: [128, 124], t: 70, m: [166, 155], p: [154, 194]},
  col: [['Pies a la anchura de la cadera', 'pie', {v: 'f', eq: ['fBarraManos'], A: {h: [0, 115], hw: 8, p: [11, 193], r: [11, 154], m: [22, 117], recto: 1}}], ['Rodillas un poco dobladas', 'rod'], ['Peso pegado a las piernas', 'man']],
  com: [['Lleva la cadera hacia atrás', 'cad'], ['Sube apretando el glúteo', 'cad']],
  exp: [['Baja en 3 s hasta estirar el femoral', [146, 142]], ['Con media espinilla vale', 'man']],
  mal: [['Redondear la espalda', 'lum', {}, {c: 13, cb: 30}], ['Separar el peso del cuerpo', 'man', {m: [186, 108]}, {m: [198, 146]}]]};
EJ.excentrico = {eq: ['pesas'], exc: 'ida', T: [5, 0, 1.2],
  A: {h: [155, 115.5], t: 0, b: [4, 152], p: [155, 194]}, B: {h: [155, 115.5], t: 0, b: [-2, 14], p: [155, 194]},
  col: [['Codos quietos junto al cuerpo', 'cod']], com: [['Baja tú solo, muy despacio', 'man'], ['Sube con ayuda o algo de impulso', 'man']],
  exp: [['Baja en 4-5 segundos', 'man'], ['Hasta estirar casi del todo', 'man']],
  mal: [['Dejar caer el peso al final', 'man', {}, {}, {rap: 1}], ['Adelantar los codos', 'cod', {b: [42, 165]}, {b: [30, 40]}]]};
const pf = {h: [0, 118], hw: 9, p: [21, 193], r: [23, 156], m: [2, 86], m2: [-1, 86], e: [21, 98], e2: [-21, 98]};
EJ.pallof = {v: 'c', exc: 'vuelta', T: [1.4, 2, 1.4], A: {m: [0, 110], g: 0}, B: {m: [0, 80], g: 0},
  col: [['De lado a la polea, manos al pecho', 'man', {v: 'f', eq: ['fPolea'], A: pf}], ['Pies a la anchura de los hombros', 'pie', {v: 'f', eq: ['fPolea'], A: pf}], ['Rodillas algo dobladas', 'rod', {v: 'f', eq: ['fPolea'], A: pf}]],
  com: [['Estira los brazos al frente', 'man'], ['No dejes que el peso te gire', 'pecho']], exp: [['Aguanta 2 segundos con los brazos', 'man'], ['Suelta el aire ahí', 'cab']],
  mal: [['Girar la cadera o los hombros', 'hom', {}, {g: 32, m: [34, 92]}]]};
EJ.hipthrust = {eq: ['bancoThrust', 'barraCad'], exc: 'vuelta', T: [1.2, 2, 2],
  A: {s: [118, 150], t: -54, cb: 34, m: [165, 166], p: [203, 194]}, B: {s: [118, 150], t: -88, cb: 34, m: [166, 135], p: [203, 194]},
  col: [['Banco justo bajo los omóplatos', 'hom', {P: {t: -88, m: [166, 135]}}], ['Arriba, espinillas verticales', 'rod', {P: {t: -88, m: [166, 135]}}]],
  com: [['Empuja con todo el pie', 'pie'], ['Hasta quedar en línea', 'cad'], ['Barbilla algo metida', 'cab']], exp: [['Aprieta el glúteo 1-2 s arriba', 'cad'], ['Baja en 2 segundos', 'cad']],
  mal: [['Subir más arqueando la lumbar', 'lum', {}, {t: -106, c: -9, m: [164, 124]}], ['Pies muy lejos: tira el femoral', 'pie', {p: [226, 194]}, {p: [226, 194]}], ['Pies muy cerca: tira el cuádriceps', 'pie', {p: [180, 194]}, {p: [180, 194]}]]};
EJ.hipthrust1 = {eq: ['bancoThrust', 'pesaCad'], exc: 'vuelta', T: [1.2, 2, 2],
  A: {s: [118, 150], t: -54, cb: 34, m: [165, 166], p: [203, 194], g2: [128, 60]}, B: {s: [118, 150], t: -88, cb: 34, m: [166, 135], p: [203, 194], g2: [128, 60]},
  col: [['Omóplatos apoyados en el banco', 'hom', {P: {t: -88, m: [166, 135]}}], ['Mancuerna en la cadera que trabaja', 'man', {P: {t: -88, m: [166, 135]}}], ['La otra pierna, en el aire', 'rod2', {P: {t: -88, m: [166, 135]}}]],
  com: [['Empuja con todo el pie', 'pie'], ['Cadera y tronco en línea', 'cad']], exp: [['Aprieta el glúteo 1-2 s arriba', 'cad'], ['Empieza por la pierna más floja', 'rod']],
  mal: [['La cadera se queda caída', 'cad', {}, {t: -70, m: [165, 148]}], ['Subir arqueando la lumbar', 'lum', {}, {t: -106, c: -9, m: [164, 124]}]]};
EJ.inclinado = {eq: ['bancoRespaldo', 'pesas'], exc: 'ida', T: [3, 0, 1.4],
  A: {h: [180, 164], t: -60, m: [143, 90], p: [222, 194]}, B: {h: [180, 164], t: -60, m: [155, 124], p: [222, 194]},
  col: [['Banco a unos 30º', [118, 146]], ['Omóplatos juntos y hacia abajo', 'hom'], ['Pies firmes en el suelo', 'pie']],
  com: [['Baja a la parte alta del pecho', 'man'], ['Codos a 45-60º, no a 90º', 'cod']], exp: [['Baja en 2-3 segundos', 'man'], ['Nota el pecho estirado', 'pecho']],
  mal: [['Banco muy alto: pasa al hombro', 'hom', {t: -24, h: [172, 164], m: [156, 70]}, {t: -24, h: [172, 164], m: [172, 108]}], ['Codos abiertos a 90º', 'cod', {m: [42, 72], e: [40, 76]}, {m: [42, 82], e: [44, 83]}, {...arribaB, eq: ['fBanco', 'fPesas']}]]};
EJ.remoancho = {eq: ['asientoFijo', polea(290, 132), 'agarre'], exc: 'vuelta', T: [1.3, 1, 3],
  A: {h: [142, 158], t: 5, m: [195, 126], p: [204, 180], fp: -50}, B: {h: [142, 158], t: -4, m: [161, 130], p: [204, 180], fp: -50},
  col: [['Agarre más ancho que los hombros', 'man'], ['Pecho alto', 'pecho'], ['Codos a unos 60-70º del cuerpo', 'cod', {v: 'f', eq: [], A: {h: [0, 158], p: [20, 193], r: [18, 158], b: [66, 72], al: .35, espalda: 1}}]],
  com: [['Tira a la parte baja del pecho', 'man'], ['Lleva los codos atrás', 'cod']], exp: [['Aprieta 1 segundo atrás', 'hom'], ['Vuelve en 3 segundos', 'man']],
  mal: [['Balancear el tronco', 'hom', {t: 32, m: [216, 130]}, {t: -26, m: [150, 126]}], ['Hombros a las orejas', 'hom', {sh: 8}, {sh: 8}]]};
EJ.remopecho = {eq: ['asiento', [[2, () => { A.pad([160, 104], [160, 146]); }], [1, J => { A.linea(J.man, [214, 199], 4); }]], 'agarre'], exc: 'vuelta', T: [1.3, 1, 3],
  A: {h: [140, 158], t: 6, m: [195, 118], p: [178, 194]}, B: {h: [140, 158], t: 6, m: [163, 128], p: [178, 194]},
  col: [['Pecho pegado al apoyo', 'pecho'], ['Hombros lejos de las orejas', 'hom']], com: [['Lleva los codos hacia atrás', 'cod'], ['Vuelve despacio', 'man']],
  exp: [['Aprieta 1 segundo atrás', 'hom'], ['Al volver, estira bien la espalda', 'man']],
  mal: [['Despegar el pecho', 'pecho', {}, {t: -20, m: [150, 124]}], ['Hombros a las orejas', 'hom', {sh: 8}, {sh: 8}]]};
EJ.remobanco = {eq: ['bancoPecho', 'pesas'], exc: 'vuelta', T: [1.3, 1, 3],
  A: {h: [126, 138], t: 55, m: [167, 161], p: [74, 190], fp: 50, cb: -10}, B: {h: [126, 138], t: 55, m: [149, 133], p: [74, 190], fp: 50, cb: -10},
  col: [['Banco a 30-45º, boca abajo', 'lum'], ['Pecho pegado', 'pecho'], ['Pies firmes en el suelo', 'pie']], com: [['Codos atrás, hacia la cadera', 'cod'], ['Baja despacio', 'man']],
  exp: [['Aprieta la espalda 1 segundo arriba', 'hom'], ['Abajo, deja estirar los hombros', 'man']],
  mal: [['Despegar el pecho', 'pecho', {}, {t: 32, m: [144, 118]}], ['Tirar con las manos, no con los codos', 'man', {}, {m: [180, 128], sg: 1}]]};
EJ.militar = {eq: ['bancoRespaldo', 'pesas'], exc: 'vuelta', T: [1.4, 0, 3],
  A: {h: [150, 160], t: -6, m: [160, 98], p: [186, 194]}, B: {h: [150, 160], t: -6, m: [149, 61.5], p: [186, 194]},
  col: [['Espalda apoyada, abdomen firme', 'lum'], ['Codos un poco por delante', 'cod']], com: [['Empuja hacia arriba', 'man'], ['Baja hasta las orejas', 'man']],
  exp: [['Baja en 2-3 segundos', 'man'], ['Antebrazos siempre verticales', 'cod', {v: 'f', eq: ['fPesas'], A: {h: [0, 158], p: [20, 193], r: [18, 160], b: [72, 178]}, B: {h: [0, 158], p: [20, 193], r: [18, 160], b: [158, 184]}}]],
  mal: [['Arquear la lumbar', 'lum', {c: -10, h: [160, 160], t: -14}], ['Codos muy atrás', 'cod', {m: [130, 92], sg: 1}, {}]]};
EJ.extcuad = {eq: ['bancoRespaldo', 'rodillo'], exc: 'vuelta', T: [1.3, 1, 3],
  A: {h: [138, 140], t: -14, g: [86, -4], g2: [86, 2], m: [138, 142], fp: -5}, B: {h: [138, 140], t: -14, g: [86, 84], g2: [86, 2], m: [138, 142], fp: -65},
  col: [['Rodilla en el eje de la máquina', 'rod'], ['Espalda pegada', 'lum'], ['Rodillo justo encima del pie', 'tob']], com: [['Estira la pierna del todo', 'tob'], ['Baja despacio', 'tob']],
  exp: [['Aguanta 1 segundo arriba', 'rod'], ['Baja en 3 segundos', 'tob']],
  mal: [['Lanzar el peso', 'tob', {}, {}, {rap: 1}], ['Levantar el culo del asiento', 'cad', {}, {h: [144, 128], t: -34, m: [138, 130]}]]};
const lm = {h: [0, 117], hw: 10, p: [25, 193], r: [25, 155], recto: 1, m: [2, 62], m2: [-3, 62]};
const lmD = {...lm, m: [44, 104], m2: [39, 104]}, lmI = {...lm, m: [-39, 104], m2: [-44, 104]};
EJ.landmine = {v: 'f', eq: ['fLandmine'], exc: 'ida', T: [2.6, 2, 2.6], A: lm, B: lmD, sec: [lm, lmD, lm, lmI, lm],
  col: [['Pies más abiertos que los hombros', 'pie'], ['Brazos casi estirados', 'cod']], com: [['Lleva la barra en arco', 'man'], ['Frénala en cada lado', 'man']], exp: [['La barra te gira, tú no la dejas', 'lum'], ['Lento y con poco peso', 'man']],
  mal: [['Girar la cadera', 'cad', {}, {h: [10, 118], t: 16, r2: [-14, 156], hw: 6, m: [58, 106], m2: [53, 106]}], ['Doblar los codos', 'cod', {m: [2, 84], m2: [-3, 84], recto: 0, e: [27, 94]}, {m: [26, 106], m2: [21, 106], recto: 0, e: [36, 90], e2: [-20, 98]}]]};
EJ.fondos = {eq: ['paralelas'], exc: 'ida', T: [3, 0, 1.4],
  A: {s: [161, 68], t: 16, m: [160, 119], g: [6, -80]}, B: {s: [174, 97], t: 34, m: [160, 119], g: [14, -92]},
  col: [['Hombros abajo', 'hom'], ['Tronco inclinado hacia delante', 'pecho']], com: [['Codos algo abiertos', 'cod'], ['Baja hasta el brazo paralelo', 'cod']], exp: [['Baja en 3 segundos', 'hom'], ['Sin rebote abajo', 'cod']],
  mal: [['Bajar demasiado: sufre el hombro', 'hom', {}, {s: [180, 117], t: 40, g: [30, -95]}], ['Hombros encogidos', 'hom', {sh: 8, s: [161, 76]}, {sh: 8}]]};
EJ.femoralpie = {eq: [[[1, () => { A.pad([170, 108], [170, 142]); A.pata(178, 100); A.linea([178, 100], [196, 96], 4); }]], 'rodilloTalon'], exc: 'vuelta', T: [1.3, 1, 3],
  A: {h: [152, 116], t: 14, m: [196, 96], g: [2, -4], p2: [154, 194]}, B: {h: [152, 116], t: 14, m: [196, 96], g: [2, -112], p2: [154, 194], fp: 80},
  col: [['Cadera pegada a la almohadilla', 'cad'], ['Rodillo justo encima del talón', 'tob']], com: [['Talón hacia el glúteo', 'tob'], ['Sin mover la cadera', 'cad']], exp: [['Aguanta 1 segundo arriba', 'tob'], ['Baja en 3 hasta estirar casi todo', 'tob']],
  mal: [['Ayudarte con la cadera', 'cad', {}, {g: [30, -84], t: 34, h: [146, 117]}], ['Arquear la lumbar', 'lum', {}, {c: -11, t: 6, g: [-14, -120]}]]};
const la = {h: [0, 115], p: [14, 193], r: [13, 154], b: [10, 4]};
EJ.lateral = {v: 'f', eq: ['fPesas'], exc: 'vuelta', T: [1.4, .4, 3], A: la, B: {...la, b: [86, 78]},
  col: [['Tronco un poco inclinado', 'pecho', {v: 's', eq: ['pesas'], A: {h: [152, 116], t: 12, b: [4, 16], p: [156, 194]}}], ['Codos ligeramente doblados', 'cod']], com: [['Hasta la altura del hombro', 'man'], ['Guía con el codo', 'cod']],
  exp: [['Manos lejos, no arriba', 'man'], ['Baja en 3 segundos', 'man']], mal: [['Encoger los hombros', 'hom', {}, {sh: 9, b: [98, 92]}], ['Balancearte', 'cad', {h: [148, 116], t: 24, b: [10, 20]}, {h: [160, 116], t: -14, b: [70, 80]}, {v: 's', eq: ['pesas'], A: {p: [156, 194]}, B: {p: [156, 194]}}]]};
EJ.predicador = {eq: ['asiento', 'predicador', 'pesas'], exc: 'vuelta', T: [1.3, 0, 3],
  A: {h: [120, 158], t: 14, b: [45, 50], p: [152, 194]}, B: {h: [120, 158], t: 14, b: [45, 168], p: [152, 194]},
  col: [['Axila en el borde del banco', 'hom'], ['Todo el brazo pegado', 'cod']], com: [['Sube sin despegar el brazo', 'man'], ['Baja hasta estirar casi del todo', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Lo de abajo es lo que más cuenta', 'cod']],
  mal: [['Dejar caer el peso: sufre el codo', 'cod', {}, {}, {rap: 1}], ['Despegar el brazo', 'cod', {}, {b: [76, 176]}]]};
EJ.dragon = {eq: [[[0, () => { A.pad([74, 164], [176, 164]); A.pata(90, 168); A.pata(162, 168); }]]], exc: 'ida', T: [5, 0, 1.6],
  A: {s: [112, 151], t: -134, cb: 44, c: 9, m: [88, 158], g: [140, 140], fp: -60}, B: {s: [112, 151], t: -98, cb: 8, c: 2, m: [88, 158], g: [98, 98], fp: -60},
  col: [['Agárrate detrás de la cabeza', 'man'], ['Apoya los omóplatos, no el cuello', [128, 151]], ['Cuello y cabeza relajados', 'cab']], com: [['Baja el cuerpo en bloque', 'cad'], ['Glúteos y abdomen apretados', 'cad']], exp: [['Baja en 3-5 segundos', 'tob'], ['Más fácil: rodillas dobladas', 'rod', {A: {s: [112, 151], t: -134, cb: 44, c: 9, m: [88, 158], g: [140, 24], fp: 0}, B: {s: [112, 151], t: -98, cb: 8, c: 2, m: [88, 158], g: [120, 40], fp: 0}}]],
  mal: [['Arquear la lumbar', 'lum', {}, {t: -112, c: -12, g: [74, 82]}], ['Doblar la cadera', 'cad', {g: [172, 172]}, {t: -88, g: [150, 150]}]]};
EJ.tricepsover = {eq: [polea(34, 112), 'cuerda'], exc: 'vuelta', T: [1.4, 0, 3],
  A: {h: [148, 119], t: 18, b: [152, 262], p: [172, 194], p2: [124, 192], fp2: 20}, B: {h: [148, 119], t: 18, b: [150, 138], p: [172, 194], p2: [124, 192], fp2: 20},
  col: [['De espaldas a la polea', 'lum'], ['Un pie adelantado', 'pie'], ['Codos al frente, junto a la cabeza', 'cod']], com: [['Mueve solo el codo', 'cod'], ['Estira los brazos del todo', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Nota el tríceps bien estirado', 'cod']],
  mal: [['Mover los codos', 'cod', {b: [110, 235]}, {b: [80, 100]}], ['Arquear la lumbar', 'lum', {c: -11, t: 4, h: [156, 119]}]]};
EJ.frances = {eq: ['bancoPlano', 'pesasV'], exc: 'ida', T: [3, 0, 1.4],
  A: {h: [178, 140], t: -90, b: [196, 190], p: [214, 194]}, B: {h: [178, 140], t: -90, b: [196, 292], p: [214, 194]},
  col: [['Brazos un poco hacia atrás', 'cod']], com: [['Dobla solo el codo', 'cod'], ['Baja a los lados de la cabeza', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Nota el tríceps estirado', 'cod']],
  mal: [['Mover el hombro', 'hom', {b: [160, 160]}, {b: [236, 300]}], ['Abrir los codos', 'cod', {m: [16, 70], e: [32, 78]}, {m: [16, 58], e: [46, 76]}, {v: 'f', eq: ['fBanco', 'fPesas'], A: aB, B: aB}]]};
EJ.triceps = {eq: [polea(206, 26), 'cuerda'], exc: 'vuelta', T: [1.2, 1, 3],
  A: {h: [148, 116], t: 12, b: [-2, 112], p: [152, 194]}, B: {h: [148, 116], t: 12, b: [-2, 6], p: [152, 194]},
  col: [['Codos pegados y quietos', 'cod'], ['Tronco un poco inclinado', 'pecho']], com: [['Estira el brazo del todo', 'man'], ['Sube pasada la horizontal', 'man']], exp: [['Aprieta 1 segundo abajo', 'cod'], ['Sube en 2-3 segundos', 'man']],
  mal: [['Los codos se van hacia delante', 'cod', {b: [58, 140]}, {}], ['Empujar con el cuerpo', 'hom', {}, {t: 40, h: [138, 117], b: [6, 4]}]]};
const fp = {h: [0, 115], p: [14, 193], r: [13, 154], espalda: 0};
const fpF = {v: 'f', eq: ['fCuerda'], A: {...fp, b: [60, 200], bl: .45, al: .5}, B: {...fp, b: [94, 172], bl: 1, al: .95}};
EJ.facepull = {eq: [polea(288, 52), 'cuerda'], exc: 'vuelta', T: [1.4, 2, 2.4],
  A: {h: [138, 115.5], t: -4, m: [185, 58], e: [24, -4], p: [146, 194], p2: [126, 193]}, B: {h: [138, 115.5], t: -4, m: [143, 46], e: [-9, -3], p: [146, 194], p2: [126, 193]},
  col: [['Polea a la altura de la cara o más', [288, 52]], ['Pulgares hacia ti y un paso atrás', 'man']], com: [['Tira hacia la frente', 'man'], ['Codos altos, separa la cuerda', 'cod', fpF]],
  exp: [['Aguanta 1-2 segundos atrás', 'cod'], ['Vuelve despacio', 'man']], mal: [['Echar el cuerpo atrás', 'hom', {}, {t: -24, c: -6, h: [146, 116], m: [130, 52]}], ['Codos caídos', 'cod', {}, {b: [38, 168]}, fpF]]};
const ruA = {k: [112, 193], g: [-18, -90], t: 66, c: 4, m: [170, 187], fp: 90, cb: 10}, ruB = {k: [112, 193], g: [-60, -90], t: 80, c: 3, m: [243, 187], fp: 90, cb: 8};
EJ.rueda = {eq: ['rueda'], exc: 'ida', T: [3, 0, 1.6],
  A: ruA, B: ruB,
  col: [['De rodillas sobre algo blando', 'rod'], ['Manos bajo los hombros', 'man'], ['Pelvis metida', 'cad']], com: [['Cadera y brazos a la vez', 'cad'], ['Vuelve tirando del abdomen', 'lum']], exp: [['Baja en 3 segundos', 'man'], ['Hasta donde aguantes firme', 'lum']],
  mal: [['Se hunde la lumbar', 'lum', {}, {c: -14, g: [-66, -90], t: 74}], ['Volver echando el culo atrás', 'cad', {}, {}, {sec: [ruA, ruB, {...ruA, g: [28, -90], t: 82, m: [176, 187]}, ruA]}]]};

/* ---------- sustitutos ---------- */
const de = (o, x) => ({...o, ...x}), huella = (txt, g, at = null) => [txt, at, {v: 'p', A: {a: 44, g}}];
const goA = {h: [156, 115.5], t: 3, m: [174, 86], p: [158, 194]}, goB = {h: [138, 161], t: 24, m: [175, 132], p: [158, 194]};
EJ.goblet = {eq: ['pesaGoblet'], exc: 'ida', T: [3, 1, 1.4], A: goA, B: goB,
  col: [['Mancuerna pegada al pecho', 'man'], huella('Algo más abiertos que los hombros', 0, 'pie'), huella('Puntas unos 15º hacia fuera', 15)], com: [['Baja entre las piernas', 'cad'], ['Pecho alto', 'pecho'], ['Empuja con todo el pie', 'pie']],
  exp: [['Baja en 3 segundos', 'cad'], ['Para 1 segundo abajo', 'cad']], mal: [['La mancuerna te lleva hacia delante', 'man', {}, {t: 46, m: [200, 134], c: 8}]]};
EJ.multipower = {eq: [[[0, () => A.linea([144, -10], [144, 200], 5)]], 'barraEsp'], exc: 'ida', T: [3, 0, 1.4],
  A: {h: [150, 117], t: 3, b: [-25, 178], p: [168, 194]}, B: {h: [136, 159], t: 19, b: [-25, 180], p: [168, 194]},
  col: [['Pies un poco adelantados', 'pie'], huella('Puntas unos 15º hacia fuera', 15)], com: [['Espalda firme', 'lum'], ['Empuja con todo el pie', 'pie']], exp: [['Baja en 3 segundos', 'cad'], ['Sin rebotar abajo', 'cad']],
  mal: [['Rodillas hacia dentro', 'rod', {}, {r: [11, 164]}, {v: 'f', eq: ['fBarra'], A: fS, B: fSb}], ['Talones levantados', 'tob', {}, {p: [168, 186], fp: 28}]]};
const bancoBajo = [[0, () => { A.pad([78, 172], [114, 172]); A.pata(84, 176); A.pata(108, 176); }]], atras = {p2: [100, 163], fp2: 180};
EJ.bulgara = {eq: [bancoBajo, 'pesas'], exc: 'ida', T: [3, 1, 1.4],
  A: {h: [160, 122], t: 4, b: [2, 5], p: [188, 194], ...atras}, B: {h: [150, 159], t: 14, b: [2, 5], p: [188, 194], ...atras},
  col: [['Empeine apoyado en un banco bajo', 'tob2'], ['Paso no muy largo', 'pie'], ['Una mancuerna en cada mano', 'man']],
  com: [['Baja recto hacia el suelo', 'cad'], ['Rodilla hacia la punta del pie', 'rod'], ['Empuja con el pie de delante', 'pie']],
  exp: [['Baja en 3 segundos', 'cad'], ['Para 1 segundo abajo', 'cad']],
  mal: [['Paso muy largo: tira de la ingle', 'cad', {h: [162, 138], p: [214, 194]}, {h: [160, 162], p: [214, 194], t: 6}], ['Caer hacia delante', 'pecho', {}, {t: 52, c: 8, h: [146, 156]}], ['Empujar con la pierna de atrás', 'rod2', {h: [146, 128]}, {h: [138, 158]}]]};
/* Sentadilla con cinturón: el peso cuelga de la cadera y sube por el cable cuando te levantas */
const anilla = J => { const d = [150 - J.cad[0], 203 - J.cad[1]], l = Math.hypot(...d); return A.punto(J.cad, [d[0] / l, d[1] / l], 26); };
const maqCint = [[0, J => { const y = 172 - (161 - J.cad[1]) * .9; A.linea([282, 200], [282, 60], 5); A.linea([258, 200], [258, 60], 5); A.linea([256, 58], [284, 58], 6); A.linea([270, 60], [270, y], 1.6, A.COL.cable); for (let i = 0; i < 4; i++) A.linea([261, y + i * 7], [279, y + i * 7], 5.4, A.COL.hierro); A.linea([212, 200], [212, 106], 5); A.linea([212, 107], [190, 107], 4); }],
  [1, J => { A.disco([150, 205], 6, A.COL.hierro); A.disco([150, 205], 2, '#cfd5e2'); }],
  [2, J => { const a = A.punto(J.cad, J.u, 3), n = anilla(J); A.linea(n, [150, 203], 2.6, A.COL.cable); A.linea(A.punto(a, J.fr, -10), A.punto(a, J.fr, 10), 7, '#8a6b45'); A.linea(A.punto(a, J.fr, 9), n, 2.6, '#8a6b45'); A.linea(A.punto(a, J.fr, -9), n, 2.6, '#8a6b45'); }]];
const fCint = [[0, () => { for (const x of [126, 194]) A.linea([x, 200], [x, 106], 4); }], [2, J => { const [x, y] = J.cad, b = Math.min(y + 26, 194); A.linea([x - 15, y - 3], [x + 15, y - 3], 7, '#8a6b45'); for (const z of [-13, 13]) A.linea([x + z, y], [x, b], 2.6, '#8a6b45'); A.linea([x, b], [x, 202], 2.6, A.COL.cable); A.disco([x, 204], 6, A.COL.hierro); }]];
const fcA = {...fS, m: [34, 108], e: [36, 92]}, fcB = {...fSb, m: [34, 108], e: [38, 126]}, frenteC = {v: 'f', eq: [fCint], A: fcA, B: fcB};
EJ.cinturon = {eq: [maqCint], exc: 'ida', T: [3, 1, 1.4],
  A: {h: [152, 115.5], t: 3, m: [190, 104], p: [156, 194]}, B: {h: [136, 160], t: 20, m: [190, 104], p: [156, 194]},
  col: [['Cinturón en los huesos de la cadera', 'cad'], ['Enganche centrado entre los pies', [160, 200], frenteC], huella('Puntas unos 15º hacia fuera', 15)],
  com: [['Pecho alto, espalda firme', 'pecho'], ['Manos solo para el equilibrio', 'man'], ['Rodillas hacia la punta del pie', 'rod', frenteC], ['Sube empujando con todo el pie', 'pie']],
  exp: [['Baja en 3 segundos', 'cad'], ['Para 1 segundo abajo', 'cad']],
  mal: [['Tirar con los brazos', 'man', {}, {h: [127, 154], t: 8}], ['Rodillas hacia dentro', 'rod', {}, {r: [11, 164]}, frenteC], ['Redondear la lumbar abajo', 'lum', {}, {t: 40, c: 12, cb: 20}]]};
const trineo = [[0, J => { const a = A.punto(J.cad, J.fr, -15); A.linea([88, 40], [186, 180], 5); A.pad(A.punto(a, J.u, -4), A.punto(a, J.u, 62)); A.pad([190, 204], [222, 184]); }]];
EJ.hack = {eq: [trineo], exc: 'ida', T: [3, 0, 1.4], A: {h: [150, 126], t: -35, m: [150, 92], p: [200, 184], fp: -32}, B: {h: [169, 153], t: -35, m: [169, 119], p: [200, 184], fp: -32},
  col: [['Espalda y cadera pegadas', 'cad'], ['Pies a la anchura de los hombros', 'pie']], com: [['Baja controlando', 'cad'], ['Sube sin bloquear la rodilla de golpe', 'rod']], exp: [['Baja en 3 segundos', 'cad'], ['Tan hondo como puedas', 'cad']],
  mal: [['La cadera se despega abajo', 'cad', {}, {h: [178, 146], c: 10}]]};
const prensa = [[0, J => { const a = A.punto(J.cad, J.fr, -15); A.pad(A.punto(a, J.u, -4), A.punto(a, J.u, 66)); A.pad([102, 183], [132, 183]); A.linea([112, 186], [112, 200], 4); A.linea([146, 176], [226, 60], 5); const p = A.punto(J.tob, [.7, -.7], 9); A.pad(A.punto(p, [.7, .7], 16), A.punto(p, [-.7, -.7], 26)); }]];
EJ.prensa = {eq: [prensa], exc: 'ida', T: [3, 0, 1.4], A: {h: [110, 166], t: -50, m: [103, 173], p: [164, 112], fp: -135, p2: [152, 193], fp2: 0}, B: {h: [110, 166], t: -50, m: [103, 173], p: [141, 134], fp: -135, p2: [152, 193], fp2: 0},
  col: [['Pie en línea con el hombro', 'pie'], ['Punta algo hacia fuera', 'pie'], ['Espalda y cadera pegadas', 'cad']], com: [['Rodilla hacia la punta del pie', 'rod'], ['Empuja con todo el pie', 'pie']], exp: [['Baja en 3 segundos', 'rod'], ['Con la cadera siempre pegada', 'cad']],
  mal: [['Bajar tanto que se redondea la lumbar', 'cad', {}, {p: [132, 141], h: [116, 160], c: 11}], ['Bloquear la rodilla de golpe', 'rod', {}, {}, {rap: 1}]]};
EJ.puente = {eq: ['pesaCad'], exc: 'vuelta', T: [1.2, 2, 2], A: {s: [110, 187], t: -90, m: [158, 174], p: [192, 194]}, B: {s: [110, 187], t: -125, cb: 34, m: [147, 151], p: [192, 194]},
  col: [['Pies cerca del culo', 'pie'], ['Peso sobre la cadera', 'cad']], com: [['Mete la pelvis', 'cad'], ['Empuja con todo el pie', 'pie']], exp: [['Aguanta 2 segundos arriba', 'cad']], mal: [['Arquear la lumbar arriba', 'lum', {}, {c: -11, t: -136, m: [142, 145]}]]};
EJ.pullthrough = {eq: [polea(44, 178), 'cuerda'], exc: 'ida', T: [3, 0, 1.4], A: {h: [156, 116], t: 2, m: [158, 118], p: [158, 194]}, B: {h: [130, 126], t: 66, m: [146, 150], p: [158, 194]},
  col: [['De espaldas a la polea baja', 'lum'], ['Cuerda entre las piernas', 'man']], com: [['Lleva la cadera hacia atrás', 'cad'], ['Vuelve apretando el glúteo', 'cad']], exp: [['Nota cómo se estira el femoral', [146, 150]]],
  mal: [['Hacer una sentadilla', 'rod', {}, {h: [140, 158], t: 30, m: [150, 160]}], ['Tirar con los brazos', 'man', {m: [172, 92]}, {}]]};
const cabTob = (x, y) => [[0, () => A.torre(x, y)], [3, J => A.linea([x, y], J.tob, 1.6, A.COL.cable)]];
EJ.patada = {eq: [cabTob(252, 184)], exc: 'vuelta', T: [1.2, 1, 2.4], A: {h: [154, 117], t: 24, m: [214, 92], g: [14, 8], p2: [160, 194], e: [24, 12]}, B: {h: [154, 117], t: 24, m: [214, 92], g: [-38, -42], p2: [160, 194], e: [24, 12]},
  col: [['Agárrate a la torre', 'man'], ['Tronco un poco inclinado', 'pecho']], com: [['Pierna atrás desde la cadera', 'cad'], ['Vuelve despacio', 'tob']], exp: [['Aguanta 1 segundo atrás', 'tob']], mal: [['Arquear la lumbar', 'lum', {}, {c: -12, t: 10, g: [-54, -62]}]]};
EJ.patada.A.m = EJ.patada.B.m = [218, 90]; EJ.patada.A.t = EJ.patada.B.t = 30;
const camilla = [[0, () => { A.pad([126, 160], [214, 160]); A.pata(140, 164); A.pata(202, 164); }]];
EJ.femoralmaq = {eq: [camilla, 'rodilloTalon'], exc: 'vuelta', T: [1.3, 0, 3], A: {h: [138, 145], t: 90, cb: -16, m: [204, 178], g: [-86, -88], fp: 90}, B: {h: [138, 145], t: 90, cb: -16, m: [204, 178], g: [-86, -192], fp: 192},
  col: [['Rodilla en el eje de la máquina', 'rod'], ['Cadera bien pegada', 'cad']], com: [['Dobla la rodilla del todo', 'tob'], ['Vuelve despacio', 'tob']], exp: [['Baja en 3 segundos', 'tob'], ['Estira casi del todo', 'rod']],
  mal: [['Levantar la cadera', 'cad', {}, {h: [142, 130], t: 106, g: [-66, -190]}], ['Soltar el peso de golpe', 'tob', {}, {}, {rap: 1}]]};
EJ.hiperext = {eq: [[[0, () => { A.pad([148, 156], [166, 136], 11); A.linea([158, 148], [158, 200], 5); A.linea([84, 200], [158, 168], 4); }]]], exc: 'ida', T: [3, 0, 1.4], A: {h: [146, 134], t: 40, b: [-6, 160], g: [-40, -40], fp: 10}, B: {h: [146, 134], t: 124, b: [-90, 76], g: [-40, -40], fp: 10},
  col: [['Almohadilla debajo de la cadera', 'cad']], com: [['Baja con la espalda recta', 'lum'], ['Sube hasta quedar en línea', 'hom']], exp: [['Baja en 3 segundos', 'hom'], ['Aprieta el glúteo arriba', 'cad']],
  mal: [['Pasarte arriba arqueando la lumbar', 'lum', {t: 14, c: -12, b: [20, 186]}, {}]]};
const jal = [[0, () => { A.linea([206, -20], [206, 200], 6); A.linea([158, -20], [206, -20], 5); A.disco([160, -18], 5, A.COL.hierro); }], [1, J => A.linea([160, -18], J.man, 1.6, A.COL.cable)], [2, () => A.disco([177, 142], 7, A.COL.acol)], [3, J => A.disco(J.man, 3.2, A.COL.hierro)]];
EJ.jalon = {eq: ['asiento', jal], exc: 'vuelta', T: [1.3, 1, 3], A: {h: [150, 160], t: -6, m: [158, 62], p: [184, 194]}, B: {h: [150, 160], t: -14, m: [158, 108], p: [184, 194]},
  col: [['Muslos bien sujetos', [177, 142]], ['Pecho alto', 'pecho'], ['Tronco un poco hacia atrás', 'hom']], com: [['Primero baja los hombros', 'hom'], ['Codos hacia las costillas', 'cod']], exp: [['Aguanta 1 segundo abajo', 'man'], ['Sube en 3 segundos', 'man']],
  mal: [['Tirar con impulso', 'hom', {t: 8, m: [166, 66]}, {t: -40, m: [138, 116]}, {rap: 1}]]};
const pj = {h: [0, 118], tl: .52, p: [14, 193], r: [15, 155], b: [6, 3]};
EJ.pajaro = {v: 'f', eq: ['fPesas'], exc: 'vuelta', T: [1.4, 1, 3], A: pj, B: {...pj, b: [92, 82]},
  col: [['Tronco muy inclinado', 'pecho', {v: 's', eq: ['pesas'], A: {h: [138, 121], t: 72, b: [4, 4], p: [156, 194]}}], ['Codos un poco doblados y fijos', 'cod']], com: [['Abre los brazos a los lados', 'man'], ['Baja despacio', 'man']], exp: [['Aguanta 1 segundo arriba', 'cod'], ['Manos lejos, no atrás', 'man']],
  mal: [['Usar impulso con el cuerpo', 'pecho', {}, {tl: .9, b: [96, 90]}, {rap: 1}]]};
EJ.remo1 = {eq: [[[1, () => { A.pad([104, 170], [206, 170]); A.pata(118, 174); A.pata(194, 174); }]], 'pesas1'], exc: 'vuelta', T: [1.3, 0, 3], A: {h: [130, 126], t: 80, cb: -14, m: [179, 168], p: [120, 194], m2: [186, 164], g2: [10, -88], fp2: 90}, B: {h: [130, 126], t: 80, cb: -14, m: [152, 130], p: [120, 194], m2: [186, 164], g2: [10, -88], fp2: 90},
  col: [['Mano y rodilla en el banco', 'man2'], ['Espalda recta', 'lum']], com: [['Codo hacia la cadera', 'cod'], ['Baja despacio', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Abajo, deja estirar el hombro', 'hom']], mal: [['Girar el tronco', 'hom', {}, {t: 58, m: [146, 108]}]]};
Q.pesas1 = Q.pesas.slice(1);
const palanca = [[1, J => { A.linea([J.man[0] - 6, 20], J.man, 5); A.linea([90, 20], [J.man[0] - 6, 20], 4); }], [3, J => A.linea(A.punto(J.man, [0, -7]), A.punto(J.man, [0, 7]), 4, A.COL.hierro)]];
EJ.pechomaq = {eq: ['bancoRespaldo', palanca], exc: 'vuelta', T: [1.3, 0, 3], A: {h: [138, 160], t: -4, m: [153, 124], p: [174, 194]}, B: {h: [138, 160], t: -4, m: [184, 120], p: [174, 194]},
  col: [['Manos a media altura del pecho', 'man'], ['Omóplatos juntos', 'hom']], com: [['Empuja sin adelantar los hombros', 'hom'], ['Vuelve despacio', 'man']], exp: [['Vuelve en 3 segundos', 'man'], ['Nota el pecho estirado', 'pecho']],
  mal: [['Despegar la espalda', 'lum', {}, {t: 20, m: [204, 128]}], ['Encoger los hombros', 'hom', {sh: 8}, {sh: 8}]]};
EJ.bancamanc = {...EJ.banca, eq: ['bancoPlano', 'pesasV'], T: [3, 0, 1.4], A: {...EJ.banca.A, m: [132, 89]}, B: {...EJ.banca.B, m: [146, 129]},
  col: [['Omóplatos juntos y hacia abajo', 'hom'], ['Pies firmes en el suelo', 'pie']], com: [['Codos a 45-60º', 'cod', {...arribaB, eq: ['fBanco', 'fPesas']}], ['Baja a los lados del pecho', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Nota el pecho estirado', 'pecho']],
  mal: [['Chocar las mancuernas arriba', 'man', {m: [3, 74], e: [22, 76]}, {}, {...arribaB, eq: ['fBanco', 'fPesas'], sec: [{...aB, m: [36, 98], e: [38, 101]}, {...aB, m: [5, 74], e: [22, 80]}, {...aB, m: [36, 98], e: [38, 101]}]}]]};
const flA = {tb: [68, 188], t: 70, g: [-70, -70], m: [191, 196], fp: 90, cb: -12}, flB = {tb: [68, 188], t: 86, g: [-86, -86], m: [191, 196], fp: 90, cb: -12};
EJ.flexion = {exc: 'ida', T: [3, 0, 1.4], A: flA, B: flB, col: [['Manos algo más que los hombros', 'man'], ['Cuerpo en línea', 'cad']], com: [['Baja con los codos a unos 45º', 'cod'], ['Hasta rozar el suelo', 'pecho']], exp: [['Baja en 3 segundos', 'pecho'], ['Arriba, empuja un poco más', 'hom']],
  mal: [['Hundir la lumbar', 'lum', {c: -9, g: [-76, -66]}, {c: -9, g: [-94, -80], t: 80}], ['Quedarte a medias', 'cod', {}, {t: 76, g: [-76, -76]}]]};
EJ.flexcerr = {...EJ.flexion, col: [['Manos a la anchura de los hombros', 'man'], ['Cuerpo en línea', 'cad']], com: [['Codos pegados al cuerpo', 'cod'], ['Empuja hasta estirar', 'man']], exp: [['Baja en 3 segundos', 'pecho']],
  mal: [['Hundir la lumbar', 'lum', {c: -9, g: [-76, -66]}, {c: -9, g: [-94, -80], t: 80}], ['Abrir los codos', 'cod', {m: [20, 70], e: [24, 90]}, {m: [22, 84], e: [44, 84]}, {v: 'f', eq: [], A: {...aB, espalda: 1}, B: {...aB, espalda: 1}}]]};
const plA = {tb: [64, 188], t: 82, g: [-82, -82], b: [0, 88], fp: 90, cb: -10};
EJ.plancha = {exc: 'no', T: [1, 3, 1], A: plA, B: plA, col: [['Codos bajo los hombros', 'cod'], ['Pelvis metida', 'cad']], com: [['Cuerpo recto', 'lum'], ['No dejes de respirar', 'cab']], exp: [['Tira de los codos hacia los pies', 'cod']],
  mal: [['Hundir la lumbar', 'lum', {}, {c: -12, g: [-90, -76]}], ['Levantar el culo', 'cad', {}, {g: [-58, -58], t: 112}]]};
const pla = {h: [0, 115], p: [3, 194], r: [6, 154], b: [84, 40], al: .5, m2: [-15, 108], e2: [-34, 92], rot: 73, en: [78, 192]};
EJ.planchalat = {v: 'f', exc: 'no', T: [1.2, 3, 1], A: {...pla, h: [12, 116], t: -9}, B: pla, col: [['Codo justo debajo del hombro', 'cod', {A: pla}], ['Cuerpo en línea', 'cad', {A: pla}]], com: [['Levanta la cadera', 'cad'], ['No dejes de respirar', 'cab']], exp: [['Empuja el suelo con el antebrazo', 'cod'], ['Más difícil: levanta una pierna', 'pie2', {A: pla, B: {...pla, p2: [-32, 188], r2: [-20, 154]}}]],
  mal: [['La cadera se cae', 'cad', {...pla}, {...pla, h: [15, 116], t: -12}]]};
const dbA = {s: [112, 187], t: -90, b: [180, 180], b2: [180, 180], g: [180, 90], g2: [178, 90], fp: -80};
EJ.deadbug = {exc: 'no', T: [2.4, .6, 2], A: dbA, B: {...dbA, b: [262, 262], g2: [98, 98]}, col: [['Brazos al techo', 'man'], ['Rodillas a 90º', 'rod'], ['Lumbar pegada al suelo', 'lum']], com: [['Estira brazo y pierna contrarios', 'man'], ['Suelta el aire al estirar', 'cab']], exp: [['Hazlo lento', 'tob2']], mal: [['La lumbar se despega', 'lum', {}, {b: [262, 262], g2: [98, 98], c: -12}]]};
const bdA = {k: [116, 193], g: [0, -90], t: 85, cb: -16, b: [6, -4], m2: [170, 196], g2: [0, -90], fp: 90};
EJ.birddog = {exc: 'no', T: [2, 2, 2], A: bdA, B: {...bdA, b: [98, 98], g2: [-92, -92]}, col: [['Manos bajo los hombros', 'man'], ['Rodillas bajo la cadera', 'rod']], com: [['Estira brazo y pierna contrarios', 'man'], ['Hasta quedar en línea', 'tob2']], exp: [['Aguanta 2-3 segundos', 'tob2']], mal: [['Arquear la lumbar', 'lum', {}, {b: [116, 116], g2: [-122, -122], c: -13}]]};
const cuA = {m: [160, 12], h: [156, 112], t: 0, g: [3, -14], fp: 40};
EJ.elevpiernas = {eq: ['barraFija'], exc: 'vuelta', T: [1.3, .4, 3], A: cuA, B: {m: [160, 12], h: [162, 109], t: -16, c: 8, g: [104, 96], fp: 20}, col: [['Hombros activos', 'hom']], com: [['Sube las piernas', 'tob'], ['Al final, enrolla la pelvis', 'cad']], exp: [['Baja en 2-3 segundos', 'tob'], ['Más fácil: rodillas dobladas', 'rod', {A: cuA, B: {m: [160, 12], h: [162, 109], t: -16, c: 8, g: [118, 20], fp: 0}}]],
  mal: [['Balancearte', 'cad', {h: [138, 110], t: 20, g: [-24, -30]}, {h: [180, 106], t: -28, g: [70, 60]}, {rap: 1}]]};
EJ.crunch = {eq: [polea(206, 0), 'cuerda'], exc: 'vuelta', T: [1.3, 1, 3], A: {k: [128, 193], g: [-8, -90], t: 18, m: [165, 94], fp: 90, cb: 12}, B: {k: [128, 193], g: [-8, -90], t: 74, c: 15, m: [197, 157], fp: 90, cb: 40},
  col: [['De rodillas frente a la polea', 'rod'], ['Cuerda a los lados de la cabeza', 'man'], ['Cadera quieta', 'cad']], com: [['Costillas hacia la pelvis', 'lum'], ['Suelta el aire al bajar', 'cab']], exp: [['Aguanta 1 segundo abajo', 'lum'], ['Sube despacio', 'hom']],
  mal: [['Sentarte hacia atrás', 'cad', {}, {g: [44, -90], t: 70, c: 4, m: [150, 150]}], ['Tirar con los brazos', 'man', {}, {t: 24, c: 0, m: [166, 132]}]]};
const barritas = [[1, () => { A.linea([134, 162], [172, 162], 5); A.pata(140, 162); A.pata(166, 162); }]], lsB = {s: [152, 109], t: -2, m: [152, 160], g: [92, 92], fp: 60};
EJ.lsit = {eq: [barritas], exc: 'no', T: [1.4, 3, 1.4], A: {...lsB, g: [74, 6], fp: 10}, B: lsB, col: [['Brazos estirados', 'cod'], ['Hombros lejos de las orejas', 'hom'], ['Pecho alto', 'pecho']], com: [['Sube las piernas juntas', 'tob'], ['A la altura de la cadera', 'rod']], exp: [['Aprieta cuádriceps, estira las puntas', 'pie'], ['Más fácil: dobla una pierna', 'rod', {A: {...lsB, g: [74, 6]}, B: {...lsB, g: [100, 20], g2: [92, 92]}}]],
  mal: [['Encoger los hombros', 'hom', {g: [74, 6], sh: 9, s: [152, 118]}, {sh: 9, s: [152, 118]}]]};
const cuP = {h: [155, 115.5], t: 0, p: [155, 194]};
EJ.curl = {eq: ['pesas'], exc: 'vuelta', T: [1.3, 1, 3], A: {...cuP, b: [-2, 12]}, B: {...cuP, b: [4, 152]}, col: [['Codos junto al cuerpo', 'cod'], ['Hombros quietos', 'hom']], com: [['Sube girando la palma hacia arriba', 'man'], ['Baja hasta estirar casi del todo', 'man']], exp: [['Aprieta 1 segundo arriba', 'man'], ['Baja en 3 segundos', 'man']],
  mal: [['Balancearte', 'hom', {t: 12, h: [150, 116]}, {t: -18, h: [164, 116]}, {rap: 1}], ['Adelantar los codos', 'cod', {}, {b: [48, 170]}]]};
EJ.martillo = {...EJ.curl, eq: ['pesasV'], col: [['Palmas mirándose', 'man'], ['Codos junto al cuerpo', 'cod']], com: [['Sube sin girar la muñeca', 'man'], ['Baja despacio', 'man']], exp: [['Baja en 3 segundos', 'man']]};
const muneca = [[3, (J, P) => { const d = A.dir(P.mu), q = A.punto(J.man, d, 9); A.linea(J.man, q, 9, A.COL.piel); A.placa(q, 11); }]];
const an = {h: [128, 160], t: 32, b: [16, 80], p: [168, 194], mu: 30};
EJ.antebrazo = {eq: ['asiento', muneca], exc: 'vuelta', T: [1.2, 1, 3], A: an, B: {...an, mu: 140}, col: [['Antebrazos apoyados en los muslos', 'cod'], ['Muñecas por fuera', 'man']], com: [['Sube solo con la muñeca', 'man'], ['Baja despacio', 'man']], exp: [['Baja en 3 segundos', 'man'], ['Deja rodar la barra a los dedos', 'man']], mal: [['Mover los codos', 'cod', {}, {b: [40, 120], mu: 150}]]};
const paA = {h: [156, 117], t: 2, b: [0, 0], g: [20, 6], g2: [-14, -34], fp2: 30, fp: 0}, paB = {h: [156, 117], t: 2, b: [0, 0], g: [-14, -34], g2: [20, 6], fp: 30, fp2: 0};
EJ.granjero = {eq: ['pesas'], exc: 'no', T: [1.6, .1, 1.6], A: paA, B: paB, sec: [paA, paB, paA, paB, paA], col: [['Peso en las dos manos', 'man'], ['Hombros abajo y pecho alto', 'hom']], com: [['Pasos cortos y firmes', 'pie']], exp: [['Aprieta fuerte el agarre', 'man']], mal: [['Inclinarte hacia un lado', 'hom', {}, {t: 14}, {v: 'f', eq: ['fPesas'], A: la, B: la}]]};
EJ.colgarse = {eq: ['barraFija'], exc: 'no', T: [1.4, 3, 1.4], A: {...cuA, sh: 7, h: [156, 119]}, B: cuA, col: [['Agarre a la anchura de los hombros', 'man']], com: [['Hombros un poco activos', 'hom'], ['No dejes de respirar', 'cab']], exp: [['Prueba con una toalla en la barra', 'man']], mal: [['Dejarte caer del todo', 'hom', {}, {sh: 9, h: [156, 121]}]]};
const isA = {h: [134, 156], t: 0, b: [10, 80], p: [173, 194]};
EJ.isometrica = {eq: [[[0, () => A.linea([116, 10], [116, 200], 9, A.COL.acol)]]], exc: 'no', T: [1, 3, 1], A: isA, B: isA, col: [['Espalda contra la pared', 'lum'], ['Rodillas a unos 90º', 'rod']], com: [['No apoyes las manos', 'man'], ['No dejes de respirar', 'cab']], exp: [['Empuja el suelo con fuerza', 'pie']], mal: [['Rodillas hacia dentro', 'rod', {}, {r: [9, 164]}, {v: 'f', eq: [], A: {...fSb, tl: 1, b: [10, 6], m: null, e: null}, B: {...fSb, tl: 1, b: [10, 6], m: null, e: null}}]]};
const barraSuelo = [[1, J => { A.linea([296, 199], J.man, 5); }], [3, J => A.disco(A.punto(J.man, [-1, 0]), 6, A.COL.hierro)]];
EJ.pressland = {eq: [barraSuelo], exc: 'vuelta', T: [1.4, 0, 3], A: {h: [148, 118], t: 8, m: [170, 84], p: [170, 194], p2: [124, 192], fp2: 20}, B: {h: [148, 118], t: 12, m: [192, 40], p: [170, 194], p2: [124, 192], fp2: 20},
  col: [['La barra a la altura del hombro', 'man'], ['Un pie algo adelantado', 'pie'], ['Abdomen firme', 'lum']], com: [['Empuja arriba y hacia delante', 'man'], ['Baja controlando', 'man']], exp: [['Estira bien el brazo', 'man'], ['El hombro acompaña', 'hom']], mal: [['Arquear la lumbar', 'lum', {}, {c: -11, t: -12, m: [180, 36], h: [156, 118]}]]};

/* ---------- versiones para entrenar en casa ---------- */
/* Multiestación compacta vista de lado. x = punta de la base; d = 1 mira a la izquierda (la persona, de cara a ella), -1 al revés.
   movil: parte de las piernas 'abajo', 'arriba' o 'pie' (sigue al tobillo). cable: 'baja' o 'alta'. fin: punto al que va el cable. */
const NEG = '#14161c', POLB = 44, POLA = 14;
const multi = (x, {d = 1, movil = 'abajo', cable = 'baja', fin = 'man', capa = 2} = {}) => { const p = (o, y) => [x + d * o, y], L = A.linea, H = A.COL.hierro, H2 = A.COL.hierro2; return [
  [0, () => {
    L(p(90, 152), p(104, 176), 5, H); L(p(104, 176), p(110, 198), 5, H); L(p(76, 50), p(76, 172), 34, '#20232c'); L(p(90, 54), p(91, 88), 6, '#b5403f');
    L(p(0, 196), p(96, 196), 6, H); L(p(52, 194), p(52, 28), 7, H); L(p(66, 34), p(POLA, 19), 6, H); L(p(34, 26), p(34, 62), 5, H); L(p(52, 48), p(34, 48), 3.5, H);
    L(p(46, 62), p(26, 62), 5, H); L(p(26, 62), p(20, 72), 5, H); L(p(20, 76), p(20, 98), 8, NEG); L(p(20, 102), p(17, 116), 3.5, H2);
    L(p(POLB, 78), p(POLB, 134), 9, '#3c404b'); L(p(12, 150), p(44, 150), 7, '#3c404b'); L(p(6, 192), p(13, 180), 4.5, H2);
    A.disco(p(POLB, 186), 5.5, H2); A.disco(p(POLB, 186), 2, '#cfd5e2'); A.disco(p(POLA, 24), 5.5, H2); A.disco(p(POLA, 24), 2, '#cfd5e2');
    if (cable !== 'alta') { L(p(POLA - 5, 33), p(POLA + 5, 33), 4, H); L(p(POLA - 5, 33), p(POLA - 8, 38), 4, H); }
    if (movil === 'abajo') { L(p(2, 146), p(-2, 160), 5, H); L(p(-2, 160), p(6, 178), 5, H); A.disco(p(6, 179), 6.5, NEG); }
    if (movil === 'arriba') { L(p(2, 146), p(-3, 130), 5, H); L(p(-3, 130), p(6, 112), 5, H); A.disco(p(6, 111), 6.5, NEG); }
  }],
  [movil === 'pie' ? 1 : 3, () => A.disco(p(2, 146), 6.5, NEG)],
  ...(movil === 'pie' ? [[3, J => { const f = J.fp * Math.PI / 180, q = A.punto(J.tob, [Math.cos(f), Math.sin(f) - .4], 7); L(p(2, 146), q, 4.5, H); A.disco(q, 6.5, NEG); L(p(POLB, 186), q, 1.6, A.COL.cable); }]] : [[capa, J => L(cable === 'alta' ? p(POLA, 24) : p(POLB, 186), J[fin], 1.6, A.COL.cable)]])
]; };
const polB = (x, d = 1) => [x + d * POLB, 186], polAl = (x, d = 1) => [x + d * POLA, 24];
const poste = x => [0, () => { A.linea([x, 200], [x, 20], 5); A.linea([x - 14, 199], [x + 14, 199], 4); }], agarrado = [3, J => A.disco(J.man2, 4, A.COL.pielF)];
const buP = {b: [2, 5], p: [188, 194], ...atras, m2: [200, 106]};
EJ.bulgara1 = {...EJ.bulgara, eq: [bancoBajo, [poste(200)], 'pesas1', [agarrado]],
  A: {h: [160, 122], t: 4, ...buP}, B: {h: [150, 159], t: 14, ...buP},
  col: [['Empeine apoyado en el banco', 'tob2'], ['Mancuerna en una mano', 'man'], ['La otra mano, en la torre', 'man2']],
  mal: [['Paso muy largo: tira de la ingle', 'cad', {h: [162, 138], p: [214, 194]}, {h: [160, 162], p: [214, 194], t: 6}], ['Caer hacia delante', 'pecho', {}, {t: 46, c: 8, h: [146, 156]}]]};
EJ.excpolea = {eq: [multi(190), 'agarre'], exc: 'ida', T: [5, 0, 1.2],
  A: {...cuP, b: [4, 146], b2: [-6, 4]}, B: {...cuP, b: [0, 16], b2: [-6, 4]},
  col: [['Asa enganchada a la polea baja', polB(190)], ['Mirando a la máquina', 'cab'], ['Codo quieto junto al cuerpo', 'cod']], com: [['Baja solo con ese brazo', 'man'], ['Sube ayudándote con la otra mano', 'man', {A: {...cuP, b: [0, 16], m2: [176, 118]}, B: {...cuP, b: [4, 146], m2: [174, 82]}}]],
  exp: [['Baja en 4-5 segundos', 'man'], ['Hasta estirar casi del todo', 'man']],
  mal: [['Dejar caer el peso al final', 'man', {}, {}, {rap: 1}], ['Adelantar el codo', 'cod', {b: [42, 160]}, {b: [34, 44]}]]};
const pr = {h: [0, 152], hw: 9, r: [14, 191], p: [16, 196], m: [2, 122], m2: [-1, 122], e: [21, 134], e2: [-21, 134]};
const fPoleaB = [...multi(206), [3, J => A.linea(A.punto(J.man, [-3, -5]), A.punto(J.man, [-3, 5]), 4, A.COL.hierro)]], prF = {v: 'f', eq: [fPoleaB], A: pr};
EJ.pallofrod = {...EJ.pallof, col: [['Asa enganchada a la polea baja', polB(206), prF], ['De rodillas, de lado a la máquina', 'rod', prF], ['El asa en el pecho, con dos manos', 'man', prF], ['Glúteos y abdomen apretados', 'lum', prF]],
  mal: [['Girar los hombros', 'hom', {}, {g: 32, m: [34, 92]}]]};
EJ.inclbarra = {...EJ.inclinado, eq: ['bancoRespaldo', 'barraMano'],
  mal: [EJ.inclinado.mal[0], ['Codos abiertos a 90º', 'cod', {m: [42, 72], e: [40, 76]}, {m: [42, 82], e: [44, 83]}, arribaB]]};
const rsP = {h: [122, 187], p: [194, 183], fp: -65};
EJ.remosuelo = {...EJ.remoancho, eq: [multi(194), 'agarre'], A: {...rsP, t: 8, m: [178, 152]}, B: {...rsP, t: -4, m: [142, 158]},
  col: [['Barra ancha en la polea baja', polB(194)], ['Pies en los reposapiés', 'pie'], ['Rodillas algo dobladas', 'rod'], ['Agarre más ancho que los hombros', 'man']],
  mal: [['Balancear el tronco', 'hom', {t: 34, m: [198, 160]}, {t: -28, m: [132, 156]}], ['Redondear la lumbar', 'lum', {c: 12, cb: 20}, {c: 12, cb: 20}]]};
const miP = {h: [150, 116], t: 0, p: [150, 194], m2: [192, 92]};
EJ.militar1 = {eq: [[poste(192)], 'pesas1', [agarrado]], exc: 'vuelta', T: [1.4, 0, 3], A: {...miP, b: [36, 176]}, B: {...miP, b: [172, 182]},
  col: [['Mancuerna a la altura del hombro', 'man'], ['La otra mano, en la torre', 'man2'], ['Glúteos y abdomen firmes', 'lum']], com: [['Empuja hacia arriba', 'man'], ['Baja hasta la oreja', 'man']],
  exp: [['Baja en 2-3 segundos', 'man'], ['Antebrazo siempre vertical', 'cod']],
  mal: [['Arquear la lumbar', 'lum', {c: -11, t: -10, h: [158, 116]}], ['Impulso con las piernas', 'rod', {h: [146, 130]}, {}, {rap: 1}]]};
const rpP = {h: [130, 125], t: 45, cb: -12, p: [168, 194], p2: [116, 192], fp2: 12, m2: [156, 138]};
EJ.remopolea = {eq: [multi(208), 'agarre'], exc: 'vuelta', T: [1.3, 1, 3], A: {...rpP, m: [195, 128]}, B: {...rpP, m: [147, 112]},
  col: [['Asa enganchada a la polea baja', polB(208)], ['Un paso atrás y un pie adelantado', 'pie'], ['Tronco a unos 45º, espalda recta', 'lum'], ['La otra mano, en el muslo', 'man2']], com: [['Codo hacia la cadera', 'cod'], ['Vuelve despacio', 'man']],
  exp: [['Aprieta la espalda 1 segundo', 'hom'], ['Al volver, deja estirar el hombro', 'man']], mal: [['Redondear la espalda', 'lum', {c: 12, cb: 22}, {c: 12, cb: 22}], ['Levantar o girar el tronco', 'hom', {}, {t: 14, m: [142, 104]}]]};
const feX = 158, feP = {h: [145, 116], t: 10, m: [177, 98], p2: [140, 194]};
const tobillera = [3, J => { const d = [J.rod[0] - J.tob[0], J.rod[1] - J.tob[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l], c = A.punto(J.tob, [d[0] / l, d[1] / l], 4); A.linea(A.punto(c, n, 5), A.punto(c, n, -5), 5, A.COL.hierro); }];
EJ.femoralcasa = {eq: [multi(feX, {movil: 'arriba', fin: 'tob'}), [tobillera]], exc: 'vuelta', T: [1.3, 1, 3], A: {...feP, g: [3, -4]}, B: {...feP, g: [3, -108], fp: 80},
  col: [['Parte móvil levantada del todo', [feX + 6, 111]], ['Tobillera en la polea baja', polB(feX)], ['Mirando a la máquina', 'cab'], ['Rodilla bajo el rodillo fijo', 'rod']],
  com: [['Talón hacia el glúteo', 'tob'], ['Sin mover la cadera', 'cad']], exp: [['Aguanta 1 segundo arriba', 'tob'], ['Baja en 3 hasta estirar casi todo', 'tob']],
  mal: [['Despegar la rodilla del rodillo', 'rod', {}, {g: [-24, -112]}], ['Arquear la lumbar', 'lum', {}, {c: -11, t: 2, g: [-6, -116]}]]};
EJ.extcuadcasa = {...EJ.extcuad, eq: [multi(167, {d: -1, movil: 'pie'})], A: {h: [140, 138], t: 0, g: [88, -2], g2: [86, 0], m: [150, 139], fp: -5}, B: {h: [140, 138], t: 0, g: [88, 84], g2: [86, 0], m: [150, 139], fp: -65},
  col: [['Cable en la parte móvil', polB(167, -1)], ['Espalda pegada al respaldo', 'lum'], ['Rodillo fijo bajo la rodilla', [165, 146]], ['El móvil, justo encima del pie', 'tob']],
  mal: [['Lanzar el peso', 'tob', {}, {}, {rap: 1}], ['Levantar el culo del asiento', 'cad', {}, {h: [146, 127], t: -20, m: [146, 134]}]]};
EJ.tricepsovercasa = {...EJ.tricepsover, eq: [multi(108, {d: -1}), 'cuerda'], col: [['Cuerda en la polea baja', polB(108, -1)], ['De espaldas a la máquina', 'lum'], ['Un pie adelantado', 'pie'], ['Codos al frente, junto a la cabeza', 'cod']]};
const trP = {b2: [-6, 6]};
EJ.tricepscasa = {...EJ.triceps, eq: [multi(178, {cable: 'alta'}), 'agarre'], A: {...EJ.triceps.A, ...trP}, B: {...EJ.triceps.B, ...trP}, col: [['Asa enganchada a la polea alta', polAl(178)], ['Codo pegado y quieto', 'cod'], ['Tronco un poco inclinado', 'pecho']],
  mal: [['El codo se va hacia delante', 'cod', {b: [58, 140]}, {}], EJ.triceps.mal[1]]};
EJ.facepullcasa = {...EJ.facepull, eq: [multi(210, {cable: 'alta'}), 'cuerda'], col: [['Cuerda en la polea alta', polAl(210)], ['Pulgares hacia ti, dos pasos atrás', 'man']]};
EJ.francescasa = {...EJ.frances, eq: ['bancoPlano', Q.pesasV.slice(1)], A: {...EJ.frances.A, b2: [30, 80]}, B: {...EJ.frances.B, b2: [30, 80]}, col: [['Mancuerna en una mano', 'man'], ['Brazo un poco hacia atrás', 'cod']],
  com: [['Dobla solo el codo', 'cod'], ['Baja al lado de la cabeza', 'man']], mal: [['Mover el hombro', 'hom', {b: [160, 160]}, {b: [236, 300]}]]};
const l1 = {...la, m2: [-43, 106]};
EJ.lateral1 = {...EJ.lateral, eq: [[poste(117)], Q.pesasV.slice(1), [agarrado]], A: l1, B: {...l1, b: [86, 78]}, col: [['Mancuerna en una mano', 'man'], ['La otra, agarrada a la torre', 'man2'], ['Cuerpo recto, sin tirar de ella', 'pecho'], ['Codo ligeramente doblado', 'cod']],
  exp: [['Mano lejos, no arriba', 'man'], ['Baja en 3 segundos', 'man']], mal: [['Encoger el hombro', 'hom', {}, {sh: 9, b: [98, 92]}], ['Inclinar el cuerpo', 'pecho', {}, {t: -14, b: [84, 76]}]]};
const ppP = {k: [118, 193], g: [0, -90], t: 14, fp: 90, b2: [20, 60]};
EJ.predpolea = {...EJ.predicador, eq: ['predicador', multi(200), 'agarre'], A: {...ppP, b: [45, 52]}, B: {...ppP, b: [45, 160]},
  col: [['Asa enganchada a la polea baja', polB(200)], ['Banco inclinado delante de la máquina', 'hom'], ['Todo el brazo apoyado', 'cod']], com: [['Tira del asa hacia ti', 'man'], ['Baja hasta estirar casi del todo', 'man']]};
const dsS = {s: [112, 187], m: [87, 184], fp: -60};
EJ.dragonsuelo = {...EJ.dragon, eq: [[[0, () => { A.pad([62, 176], [84, 176], 44); }]]], A: {...dsS, t: -134, cb: 44, c: 9, g: [140, 140]}, B: {...dsS, t: -100, cb: 10, c: 2, g: [100, 100]},
  col: [['Agárrate a algo que no se mueva', 'man'], ['Apoya los omóplatos, no el cuello', [128, 187]], ['Cuello y cabeza relajados', 'cab']],
  exp: [['Baja en 3-5 segundos', 'tob'], ['Más fácil: rodillas dobladas', 'rod', {A: {...dsS, t: -134, cb: 44, c: 9, g: [140, 24], fp: 0}, B: {...dsS, t: -104, cb: 8, g: [124, 50], fp: 0}}]],
  mal: [['Arquear la lumbar', 'lum', {}, {t: -116, c: -12, g: [84, 90]}], ['Doblar la cadera', 'cad', {g: [172, 172]}, {t: -92, g: [150, 150]}]]};
}
