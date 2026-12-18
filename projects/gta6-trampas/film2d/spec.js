/* GTA 6 ya salió: las 3 trampas que te cuestan más que el juego (México) (FABRICA_4): the whole film as data. Times are REAL seconds of the narration.
 * FABRICA_4: alternates classic scenes (Stickman + window) with Graph, Breakdown, Maze, Stick-Action (punch text) and Ventana (muted 2-4 s clips of the
 * official GTA VI Trailer 2 in a floating window, credited to Rockstar Games); never > 2 classic scenes in a row.
 * Section 3 (SUSCRÍBETE) is the mandatory subscribe reminder after the topic intro. Example figures are labelled as examples in the narration. */
(function (root) {
  "use strict";
  var C = root.KIT.C, GREY = C.grey, SENT = root.SENT;
  var S = function (k) { return SENT[k][0]; };
  function ex(a, b) { for (var k in b) a[k] = b[k]; return a; }
  var p = function (n, t, o) { return ex({ p: n, t: t }, o); };
  var c = function (x, k, t, o) { return ex({ c: x, k: k, t: t }, o); };
  var big = function (x, k, t, o) { return ex({ big: x, k: k, t: t }, o); };
  var SC = [];
  function sc(a, b, L, poses, g, o) { SC.push(ex({ a: a, b: b, L: L, poses: poses, g: g }, o || {})); }
  var END = SENT[SENT.length - 1][1] + 1.2, RS = "Tráiler oficial · Rockstar Games";

  // 1 GANCHO
  sc(0, S(1), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[0, "look"], [S(0) + 2.0, "cheer"]] },
    media: [{ src: "gta_ciudad", cap: RS, t: 0 }] });
  sc(S(1), S(2), "c", [[S(1), "look"], [S(1) + 1.2, "shock"]], [], { punch: { text: "3 TRAMPAS", k: "red", t: S(1) + 1.6 } });
  sc(S(2), S(3), "g", [], [], { mode: "breakdown", title: "lo que viene con GTA 6", center: ["GTA 6", "el juego"], ck: "orange", t0: S(2) + 0.2,
    parts: [["te roban la cuenta", "", "red", S(2) + 0.8], ["te endeudan", "", "orange", S(2) + 2.2], ["te cobran poquito a poco", "", "red", S(2) + 3.6]] });
  // 2 DE QUÉ VA ESTO
  sc(S(3), S(5), "cg", [[S(3), "point"], [S(4), "give"]], [
    [c("cómo funciona cada trampa", "orange", S(3) + 1.0)],
    [c("disfrutarlo sin vaciar tu cartera", "green", S(4) + 1.2)]
  ], { wt: "el tema de hoy" });
  // 3 SUSCRÍBETE (recordatorio obligatorio)
  sc(S(5), S(7), "cg", [[S(5), "point"], [S(5) + 2.0, "cheer"], [S(6), "give"]], [
    [big("SUSCRÍBETE", "red", S(5) + 3.2, { x: "stamp" })],
    [c("cada semana, una trampa", "orange", S(6) + 1.0)]
  ], { wt: "antes de seguir" });
  sc(S(7), S(8), "c", [[S(7), "cheer"]], [], { enter: "left", punch: { text: "A JUGAR", k: "green", t: S(7) + 0.4 } });
  // 4 CUÁNTO CUESTA DE VERDAD
  sc(S(8), S(10), "g", [], [], { mode: "breakdown", title: "cuánto cuesta en México", center: ["edición normal", "un solo pago"], ck: "green", t0: S(8) + 0.2,
    parts: [["Xbox digital", "$1,499", "green", S(8) + 2.0], ["física", "$1,799", "orange", S(8) + 3.6]],
    total: ["lo pagas", "una vez", "green", S(9) + 1.6] });
  sc(S(10), S(11), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(10), "think"], [S(10) + 1.8, "worry"]] },
    media: [{ src: "gta_calle", cap: RS, t: S(10) }] });
  // 5 TRAMPA UNO: EL JUEGO GRATIS
  sc(S(11), S(13), "cg", [[S(11), "look"], [S(12), "phone"]], [
    [p("laptop", S(11) + 1.0, { s: 0.45 }), c("«GTA 6 gratis para PC»", "red", S(12) + 0.6)],
    [c("«versión de prueba»", "orange", S(12) + 2.4), c("«acceso anticipado»", "orange", S(12) + 3.6)]
  ], { wt: "trampa 1" });
  sc(S(13), S(14), "c", [[S(13), "point"], [S(13) + 1.4, "stop"]], [], { punch: { text: "NO EXISTE", k: "red", t: S(13) + 1.6 } });
  sc(S(14), S(16), "g", [], [], { mode: "maze", kind: "nodes", k: "red", title: "lo que se llevan", t0: S(14) + 0.2, hub: "descarga falsa",
    nodes: ["contraseñas", "tu tarjeta", "tu cuenta", "tus fotos", "tu correo", "tu banco"],
    beats: [[S(14) + 1.0, "trae virus", "red"], [S(14) + 2.8, "roba contraseñas", "red"], [S(15) + 1.6, "solo tienda oficial", "green"]] });
  // 6 TRAMPA DOS: LOS MESES SIN INTERESES
  sc(S(16), S(18), "cg", [[S(16), "think"], [S(17), "give"]], [
    [p("card", S(16) + 0.6, { s: 0.4 }), c("tarjeta de crédito", "orange", S(16) + 1.2)],
    [c("meses sin intereses", "green", S(17) + 2.2)]
  ], { wt: "trampa 2" });
  sc(S(18), S(19), "g", [], [], { mode: "graph", k: "orange", title: "tus pagos al mes (ejemplo)", cl: "cada mes", f: { pre: "$" },
    pts: [[S(18) + 0.4, 1100, "el juego"], [S(18) + 1.8, 2300, "+ el celular"], [S(18) + 3.2, 3600, "+ otra compra"]] });
  sc(S(19), S(20), "g", [], [], { mode: "breakdown", title: "ejemplo a 12 meses", center: ["$13,000", "a 12 meses"], ck: "orange", t0: S(19) + 0.2,
    parts: [["consola", "", "orange", S(19) + 1.4], ["juego", "", "orange", S(19) + 1.9], ["control", "", "orange", S(19) + 2.4]],
    total: ["cada mes", "≈ $1,083", "red", S(19) + 4.2] });
  sc(S(20), S(21), "cg", [[S(20), "worry"], [S(20) + 2.6, "slump"]], [
    [c("pago para no generar intereses", "green", S(20) + 1.0)],
    [c("si no lo cubres: intereses", "red", S(20) + 3.4)]
  ], { wt: "ojo" });
  sc(S(21), S(22), "c", [[S(21), "worry"], [S(21) + 1.6, "facepalm"]], [], { punch: { text: "12 MESES", k: "red", t: S(21) + 1.8 } });
  // 7 TRAMPA TRES: EL DINERO DE MENTIRA
  sc(S(22), S(23), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[S(22), "look"], [S(22) + 1.6, "point"]] },
    media: [{ src: "gta_caja", cap: RS, t: S(22) }] });
  sc(S(23), S(25), "cg", [[S(23), "give"], [S(24), "shrug"]], [
    [c("pesos", "green", S(23) + 0.8), c("monedas del juego", "orange", S(23) + 1.8)],
    [c("siempre te sobra o te falta", "red", S(24) + 1.6)]
  ], { wt: "trampa 3" });
  sc(S(25), S(26), "c", [[S(25), "phone"], [S(25) + 1.4, "shock"]], [], { punch: { text: "UN BOTÓN", k: "red", t: S(25) + 1.8 } });
  // 8 EL NEGOCIO REAL
  sc(S(26), S(28), "g", [], [], { mode: "breakdown", title: "de cada $10 que gana la dueña de GTA", center: ["$10", "que gana"], ck: "orange", t0: S(26) + 0.3,
    parts: [["compras dentro de sus juegos", "≈ $8", "red", S(27) + 2.2], ["venta de juegos y lo demás", "≈ $2", "grey", S(27) + 4.0]] });
  sc(S(28), S(29), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(28), "point"], [S(28) + 2.2, "shrug"]] },
    media: [{ src: "gta_accion", cap: RS, t: S(28) }] });
  // 9 CÓMO PROTEGERTE
  sc(S(29), S(31), "cg", [[S(29), "point"], [S(30), "give"]], [
    [c("solo la tienda oficial", "green", S(29) + 1.2)],
    [c("a meses: solo lo que pagas completo", "green", S(30) + 1.4)]
  ], { wt: "cómo protegerte" });
  sc(S(31), S(33), "g", [], [], { mode: "maze", kind: "rings", k: "green", title: "cierra la puerta", t0: S(31) + 0.2,
    beats: [[S(31) + 0.8, "borra tu tarjeta", "green"], [S(31) + 2.6, "límite al mes", "green"], [S(32) + 1.4, "controles para niños", "green"]] });
  // 10 LA LECCIÓN
  sc(S(33), S(34), "c", [[S(33), "think"], [S(33) + 1.6, "stop"]], [], { punch: { text: "EL PRIMER DÍA", k: "orange", t: S(33) + 1.4 } });
  sc(S(34), S(35), "g", [], [], { mode: "graph", k: "red", title: "lo que de verdad cuesta (ejemplo)", cl: "en total", f: { pre: "$" },
    pts: [[S(34) + 0.3, 1799, "día 1"], [S(34) + 1.5, 3500, "mes 3"], [S(34) + 2.7, 6000, "mes 12"]] });
  // 11 CIERRE
  sc(S(35), S(36), "cg", [[S(35), "cheer"], [S(35) + 2.0, "give"]], [
    [c("disfruta el juego", "green", S(35) + 0.8)],
    [c("cuida tu dinero", "orange", S(35) + 2.4)]
  ], { wt: "último consejo" });
  sc(S(36), END, "cg", [[S(36), "calm"], [S(37), "point"], [S(37) + 2.6, "cheer"]], [
    [c("contenido educativo", "grey", S(36) + 0.8)],
    [c("cuéntame en comentarios", "green", S(37) + 2.6)]
  ], { wt: "tu turno" });

  root.SCENES = SC;
})(window);
