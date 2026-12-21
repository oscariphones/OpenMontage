/* La pantalla de $8,000 que terminas pagando en $15,000: abonos chiquitos (México) (FABRICA_4.1): the whole film as data. Times are REAL seconds of the narration.
 * Alternates classic scenes (Stickman + window) with Graph, Breakdown, Maze, Stick-Action (punch text) and Ventana (real photo or muted clip, auto-fetched
 * from medios.json, with an alt fallback scene); never > 2 classic scenes in a row. Section 3 (SUSCRÍBETE) is the mandatory subscribe reminder.
 * Example figures ($8,000 cash vs 78 x $199 = $15,522) are labelled as examples in the narration. */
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
  sc(0, S(1), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[0, "look"], [S(0) + 2.4, "point"]] },
    media: [{ src: "gancho_tienda", t: 0 }],
    alt: { L: "c", poses: [[0, "look"], [S(0) + 1.8, "point"]], g: [], punch: { text: "$199 SEMANALES", k: "orange", t: S(0) + 1.4 } } });
  sc(S(1), S(2), "g", [], [], { mode: "graph", k: "red", title: "lo que de verdad pagas (ejemplo)", cl: "la pantalla", f: { pre: "$" },
    pts: [[S(1) + 0.3, 8000, "de contado"], [S(1) + 2.2, 15522, "a crédito"]],
    cameo: { pos: "right", poses: [[S(1), "worry"], [S(1) + 2.2, "shock"]] } });
  sc(S(2), S(3), "c", [[S(2), "think"], [S(2) + 1.6, "facepalm"]], [], { punch: { text: "MEDIA VERDAD", k: "red", t: S(2) + 1.8 } });
  // 2 DE QUÉ VA ESTO
  sc(S(3), S(5), "cg", [[S(3), "point"], [S(4), "give"]], [
    [c("cómo funcionan los abonos", "orange", S(3) + 1.0)],
    [c("la pregunta antes de firmar", "green", S(4) + 1.2)]
  ], { wt: "el tema de hoy" });
  // 3 SUSCRÍBETE (recordatorio obligatorio)
  sc(S(5), S(7), "cg", [[S(5), "point"], [S(5) + 2.0, "cheer"], [S(6), "give"]], [
    [big("SUSCRÍBETE", "red", S(5) + 3.0, { x: "stamp" })],
    [c("un truco destapado cada semana", "orange", S(6) + 1.0)]
  ], { wt: "antes de seguir" });
  sc(S(7), S(8), "c", [[S(7), "cheer"]], [], { enter: "left", punch: { text: "CALCULADORA", k: "green", t: S(7) + 0.4 } });
  // 4 LA PREGUNTA TRAMPA
  sc(S(8), S(9), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(8), "look"], [S(8) + 1.8, "think"]] },
    media: [{ src: "vendedor_tienda", t: S(8) }],
    alt: { L: "c", poses: [[S(8), "look"], [S(8) + 1.4, "think"]], g: [], punch: { text: "EL VENDEDOR", k: "orange", t: S(8) + 1.2 } } });
  sc(S(9), S(11), "g", [], [], { mode: "maze", kind: "maze", k: "red", title: "la pregunta trampa", t0: S(9) + 0.2,
    beats: [[S(9) + 0.8, "¿cuánto pagas a la semana?", "orange"], [S(10) + 1.0, "olvidas el precio total", "red"]] });
  sc(S(11), S(12), "cg", [[S(11), "shrug"], [S(11) + 2.2, "calm"]], [
    [c("$200 a la semana", "green", S(11) + 0.8)],
    [c("«suena a nada»", "orange", S(11) + 2.6)]
  ], { wt: "el truco" });
  // 5 LAS CUENTAS
  sc(S(12), S(13), "cg", [[S(12), "think"], [S(12) + 1.8, "point"]], [
    [c("ejemplo con números redondos", "grey", S(12) + 1.0)]
  ], { wt: "las cuentas" });
  sc(S(13), S(17), "g", [], [], { mode: "breakdown", title: "la pantalla (ejemplo)", center: ["$8,000", "de contado"], ck: "green", t0: S(13) + 0.3,
    parts: [["pago semanal", "$199", "orange", S(14) + 1.2], ["78 pagos", "$15,522", "red", S(15) + 1.8]],
    total: ["pagas de más", "≈ $7,500", "red", S(16) + 1.6],
    cameo: { pos: "right", poses: [[S(13), "think"], [S(16), "shock"]] } });
  // 6 EL PLAZO LARGUÍSIMO
  sc(S(17), S(18), "c", [[S(17), "look"], [S(17) + 1.4, "shock"]], [], { enter: "right", punch: { text: "AÑO Y MEDIO", k: "red", t: S(17) + 1.8 } });
  sc(S(18), S(19), "cg", [[S(18), "slump"], [S(18) + 2.2, "shrug"]], [
    [p("tv", S(18) + 0.6, { s: 0.4 }), c("ya salió un modelo nuevo", "orange", S(18) + 1.4)],
    [c("la tuya vale menos", "red", S(18) + 3.0)]
  ], { wt: "el plazo" });
  // 7 QUÉ ES EL CAT
  sc(S(19), S(20), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[S(19), "think"], [S(19) + 1.8, "point"]] },
    media: [{ src: "contrato_firma", t: S(19) }],
    alt: { L: "c", poses: [[S(19), "think"], [S(19) + 1.4, "point"]], g: [], punch: { text: "EL CAT", k: "orange", t: S(19) + 1.2 } } });
  sc(S(20), S(22), "cg", [[S(20), "point"], [S(21), "give"]], [
    [c("CAT = costo anual total", "orange", S(20) + 1.0)],
    [c("intereses + comisiones", "red", S(21) + 1.4)],
    [c("lo que cuesta en un año", "orange", S(21) + 3.0)]
  ], { wt: "el número oculto" });
  sc(S(22), S(23), "c", [[S(22), "point"], [S(22) + 1.4, "stop"]], [], { punch: { text: "MÁS CARO", k: "red", t: S(22) + 1.6 } });
  sc(S(23), S(24), "cg", [[S(23), "worry"], [S(23) + 2.4, "shrug"]], [
    [c("en los abonos: muy alto", "red", S(23) + 1.0)],
    [p("dashed", S(23) + 2.2, { s: 0.36 }), c("casi nadie lo menciona", "orange", S(23) + 2.8)]
  ], { wt: "ojo" });
  // 8 LOS EXTRAS
  sc(S(24), S(26), "g", [], [], { mode: "maze", kind: "nodes", k: "red", title: "lo que se suma", t0: S(24) + 0.2, hub: "tu pantalla",
    nodes: ["seguro", "garantía", "atrasos", "cobranza", "llamadas", "intereses"],
    beats: [[S(24) + 1.4, "seguro que no pediste", "orange"], [S(24) + 3.0, "garantía extendida", "orange"], [S(25) + 1.4, "cargos por atraso", "red"], [S(25) + 3.0, "cobranza", "red"]] });
  // 9 CÓMO DEFENDERTE
  sc(S(26), S(28), "cg", [[S(26), "point"], [S(27), "phone"]], [
    [c("precio de contado", "green", S(26) + 1.4), c("total al final", "green", S(26) + 3.0)],
    [p("phone", S(27) + 0.8, { s: 0.38 }), c("semanal × semanas", "orange", S(27) + 1.8)]
  ], { wt: "cómo defenderte" });
  sc(S(28), S(30), "g", [], [], { mode: "breakdown", title: "antes de firmar", center: ["tu compra", "a crédito"], ck: "green", t0: S(28) + 0.3,
    parts: [["júntalo y paga de contado", "", "green", S(28) + 1.4], ["compara el CAT", "", "green", S(29) + 1.6]] });
  // 10 CIERRE
  sc(S(30), S(31), "c", [[S(30), "think"], [S(30) + 1.6, "cheer"]], [], { punch: { text: "PRECIO REAL", k: "orange", t: S(30) + 1.8 } });
  sc(S(31), END, "cg", [[S(31), "calm"], [S(32), "point"], [S(32) + 2.6, "cheer"]], [
    [c("contenido educativo", "grey", S(31) + 0.8)],
    [c("¿cuánto terminaste pagando?", "green", S(32) + 1.4)]
  ], { wt: "tu turno" });

  root.SCENES = SC;
})(window);
