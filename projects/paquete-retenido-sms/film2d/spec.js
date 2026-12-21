/* Tu paquete está retenido: el mensaje de $30 que te vacía la tarjeta (México, diciembre 2026) (FABRICA_4.1): the whole film as data. Times are REAL seconds of the narration.
 * Alternates classic scenes (Stickman + window) with Graph, Breakdown, Maze, Stick-Action (punch text) and Ventana (real photo or muted clip, auto-fetched
 * from medios.json, with an alt fallback scene); never > 2 classic scenes in a row. Section 3 (SUSCRÍBETE) is the mandatory subscribe reminder.
 * Amounts ($30 fee, thousands stolen) are labelled as examples. */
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
  var END = SENT[SENT.length - 1][1] + 1.2;

  // 1 GANCHO
  sc(0, S(1), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[0, "phone"], [S(0) + 2.6, "shock"]] },
    media: [{ src: "gancho_celular", t: 0 }],
    alt: { L: "c", poses: [[0, "phone"], [S(0) + 2.0, "shock"]], g: [], punch: { text: "PAGA $30", k: "red", t: S(0) + 1.6 } } });
  sc(S(1), S(2), "c", [[S(1), "look"], [S(1) + 1.4, "shock"]], [], { punch: { text: "TU TARJETA", k: "red", t: S(1) + 1.8 } });
  sc(S(2), S(3), "g", [], [], { mode: "maze", kind: "maze", k: "red", title: "la temporada perfecta", t0: S(2) + 0.2,
    beats: [[S(2) + 1.0, "diciembre", "orange"], [S(2) + 2.4, "todos esperan paquetes", "red"]] });
  // 2 DE QUÉ VA ESTO
  sc(S(3), S(5), "cg", [[S(3), "point"], [S(4), "give"]], [
    [c("cómo funciona por dentro", "orange", S(3) + 1.0)],
    [c("detectarlo en 5 segundos", "green", S(4) + 1.0)]
  ], { wt: "el tema de hoy" });
  // 3 SUSCRÍBETE (recordatorio obligatorio)
  sc(S(5), S(7), "cg", [[S(5), "point"], [S(5) + 2.0, "cheer"], [S(6), "give"]], [
    [big("SUSCRÍBETE", "red", S(5) + 3.0, { x: "stamp" })],
    [c("una estafa nueva cada semana", "orange", S(6) + 1.0)]
  ], { wt: "antes de seguir" });
  sc(S(7), S(8), "c", [[S(7), "cheer"]], [], { enter: "left", punch: { text: "EL PAQUETE", k: "orange", t: S(7) + 0.4 } });
  // 4 EL MENSAJE
  sc(S(8), S(9), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(8), "look"], [S(8) + 1.8, "phone"]] },
    media: [{ src: "repartidor", t: S(8) }],
    alt: { L: "c", poses: [[S(8), "look"], [S(8) + 1.4, "phone"]], g: [], punch: { text: "UN MENSAJE", k: "orange", t: S(8) + 1.2 } } });
  sc(S(9), S(10), "cg", [[S(9), "phone"], [S(9) + 1.8, "think"]], [
    [p("phone", S(9) + 0.6, { s: 0.4 }), c("empresa conocida", "orange", S(9) + 1.2)],
    [c("número de guía", "orange", S(9) + 2.2), c("un enlace", "red", S(9) + 2.8)]
  ], { wt: "el mensaje" });
  sc(S(10), S(12), "g", [], [], { mode: "breakdown", title: "lo que te dice", center: ["tu paquete", "detenido"], ck: "orange", t0: S(10) + 0.3,
    parts: [["falta tu dirección", "", "orange", S(10) + 2.0], ["pago de aduana", "", "red", S(10) + 3.6], ["si no pagas hoy, se pierde", "", "red", S(11) + 1.2]] });
  // 5 PASO UNO: LA PÁGINA FALSA
  sc(S(12), S(13), "cg", [[S(12), "point"], [S(12) + 2.4, "worry"]], [
    [p("laptop", S(12) + 0.8, { s: 0.42 }), c("mismos colores", "orange", S(12) + 1.6)],
    [c("mismo logo", "orange", S(12) + 2.6), c("página falsa", "red", S(12) + 3.4)]
  ], { wt: "paso 1" });
  sc(S(13), S(14), "cg", [[S(13), "give"], [S(13) + 2.0, "shrug"]], [
    [c("tu nombre", "orange", S(13) + 0.8), c("tu dirección", "orange", S(13) + 1.6)],
    [p("card", S(13) + 2.4, { s: 0.38 }), c("los datos de tu tarjeta", "red", S(13) + 3.0)]
  ], { wt: "te piden" });
  sc(S(14), S(15), "c", [[S(14), "think"], [S(14) + 1.4, "shrug"]], [], { punch: { text: "SOLO 30 PESOS", k: "orange", t: S(14) + 1.6 } });
  // 6 PASO DOS: EL CÓDIGO
  sc(S(15), S(16), "cg", [[S(15), "phone"], [S(15) + 2.2, "look"]], [
    [c("te llega un código", "orange", S(15) + 1.0)],
    [c("«escríbelo para confirmar»", "red", S(15) + 2.8)]
  ], { wt: "paso 2" });
  sc(S(16), S(18), "g", [], [], { mode: "maze", kind: "nodes", k: "red", title: "lo que abre tu código", t0: S(16) + 0.2, hub: "tu código",
    nodes: ["tu tarjeta", "su celular", "compras grandes", "tu cuenta", "tus datos", "tu dinero"],
    beats: [[S(16) + 1.4, "es la llave", "red"], [S(17) + 1.0, "registran tu tarjeta", "red"], [S(17) + 2.8, "compras grandes", "red"]] });
  sc(S(18), S(19), "g", [], [], { mode: "graph", k: "red", title: "lo que pagas vs lo que se llevan (ejemplo)", cl: "en tu tarjeta", f: { pre: "$" },
    pts: [[S(18) + 0.3, 30, "el envío"], [S(18) + 1.8, 8000, "en minutos"]],
    cameo: { pos: "right", poses: [[S(18), "worry"], [S(18) + 1.8, "shock"]] } });
  // 7 LA VARIANTE DE LA LLAMADA
  sc(S(19), S(20), "c", [[S(19), "phone"], [S(19) + 1.6, "shock"]], [], { enter: "left", punch: { text: "TE LLAMAN", k: "red", t: S(19) + 1.8 } });
  sc(S(20), S(22), "cg", [[S(20), "phone"], [S(21), "stop"]], [
    [c("«léeme el código»", "red", S(20) + 1.0)],
    [c("«para entregarte tu paquete»", "orange", S(20) + 2.6)],
    [c("es la llave de tu cuenta", "red", S(21) + 1.4)]
  ], { wt: "la llamada" });
  // 8 POR QUÉ FUNCIONA
  sc(S(22), S(24), "g", [], [], { mode: "breakdown", title: "por qué funciona", center: ["el fraude", "del paquete"], ck: "red", t0: S(22) + 0.3,
    parts: [["todos esperamos algo", "", "orange", S(22) + 1.6], ["monto chiquito", "$30", "orange", S(23) + 0.8], ["la prisa", "", "red", S(23) + 2.6]] });
  // 9 CÓMO DETECTARLO
  sc(S(24), S(25), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[S(24), "point"], [S(24) + 1.8, "stop"]] },
    media: [{ src: "celular_mensaje", t: S(24) }],
    alt: { L: "c", poses: [[S(24), "point"], [S(24) + 1.4, "stop"]], g: [], punch: { text: "NO COBRAN ASÍ", k: "green", t: S(24) + 1.2 } } });
  sc(S(25), S(27), "cg", [[S(25), "think"], [S(26), "point"]], [
    [c("revisa la dirección", "orange", S(25) + 1.2), c("letras raras = falsa", "red", S(25) + 3.0)],
    [c("escribe tú la página oficial", "green", S(26) + 1.6)],
    [c("busca ahí tu guía", "green", S(26) + 3.4)]
  ], { wt: "cómo detectarlo" });
  sc(S(27), S(28), "c", [[S(27), "point"], [S(27) + 1.4, "stop"]], [], { punch: { text: "NUNCA EL CÓDIGO", k: "red", t: S(27) + 1.6 } });
  // 10 SI YA CAÍSTE
  sc(S(28), S(31), "g", [], [], { mode: "maze", kind: "rings", k: "green", title: "si ya caíste", t0: S(28) + 0.2,
    beats: [[S(28) + 1.4, "llama a tu banco", "green"], [S(28) + 3.4, "bloquea tu tarjeta", "green"], [S(29) + 1.0, "reporta los cargos", "green"], [S(30) + 1.4, "queja ante CONDUSEF", "green"]] });
  // 11 CIERRE
  sc(S(31), S(32), "cg", [[S(31), "point"], [S(31) + 1.8, "give"]], [
    [p("box", S(31) + 0.6, { s: 0.4 }), c("un paquete de verdad", "green", S(31) + 1.2)],
    [c("nunca pide tu tarjeta por mensaje", "red", S(31) + 2.6)]
  ], { wt: "recuerda" });
  sc(S(32), END, "cg", [[S(32), "calm"], [S(33), "point"], [S(33) + 2.6, "cheer"]], [
    [c("contenido educativo", "grey", S(32) + 0.8)],
    [c("compártelo con quien espera un paquete", "green", S(33) + 1.4)]
  ], { wt: "tu turno" });

  root.SCENES = SC;
})(window);
