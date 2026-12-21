/* Tu aguinaldo llegó incompleto: quién se quedó con lo que falta (México, diciembre 2026) (FABRICA_4.1): the whole film as data. Times are REAL seconds of the narration.
 * Alternates classic scenes (Stickman + window) with Graph, Breakdown, Maze, Stick-Action (punch text) and Ventana (real photo or muted clip, auto-fetched
 * from medios.json, with an alt fallback scene); never > 2 classic scenes in a row. Section 3 (SUSCRÍBETE) is the mandatory subscribe reminder.
 * Example figures ($15,000 salary -> $7,500 aguinaldo; exempt 30 UMA = $3,519) are labelled as examples in the narration. */
(function (root) {
  "use strict";
  var C = root.KIT.C, GREY = C.grey, SENT = root.SENT;
  var S = function (k) { return SENT[k][0]; };
  function ex(a, b) { for (var k in b) a[k] = b[k]; return a; }
  var p = function (n, t, o) { return ex({ p: n, t: t }, o); };
  var w = function (n, t, o) { return ex({ w: n, t: t }, o); };
  var c = function (x, k, t, o) { return ex({ c: x, k: k, t: t }, o); };
  var big = function (x, k, t, o) { return ex({ big: x, k: k, t: t }, o); };
  var SC = [];
  function sc(a, b, L, poses, g, o) { SC.push(ex({ a: a, b: b, L: L, poses: poses, g: g }, o || {})); }
  var END = SENT[SENT.length - 1][1] + 1.2;

  // 1 GANCHO
  sc(0, S(1), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[0, "look"], [S(0) + 2.2, "shock"]] },
    media: [{ src: "gancho_dinero", t: 0 }],
    alt: { L: "c", poses: [[0, "look"], [S(0) + 1.8, "shock"]], g: [], punch: { text: "¿Y EL RESTO?", k: "red", t: S(0) + 1.4 } } });
  sc(S(1), S(2), "c", [[S(1), "look"], [S(1) + 1.4, "facepalm"]], [], { punch: { text: "FALTA DINERO", k: "red", t: S(1) + 1.6 } });
  sc(S(2), S(3), "g", [], [], { mode: "graph", k: "red", title: "tu aguinaldo (ejemplo)", cl: "lo que te queda", f: { pre: "$" },
    pts: [[S(2) + 0.3, 7500, "diciembre"], [S(2) + 1.5, 3500, "Navidad"], [S(2) + 2.7, 0, "enero"]],
    cameo: { pos: "right", poses: [[S(2), "worry"], [S(2) + 2.4, "shock"]] } });
  // 2 DE QUÉ VA ESTO
  sc(S(3), S(5), "cg", [[S(3), "point"], [S(4), "give"]], [
    [c("cuánto te toca de verdad", "green", S(3) + 1.0)],
    [c("quién se quedó con lo que falta", "orange", S(3) + 2.8)],
    [c("3 trampas de diciembre", "red", S(4) + 1.2)]
  ], { wt: "el tema de hoy" });
  // 3 SUSCRÍBETE (recordatorio obligatorio)
  sc(S(5), S(7), "cg", [[S(5), "point"], [S(5) + 2.0, "cheer"], [S(6), "give"]], [
    [big("SUSCRÍBETE", "red", S(5) + 3.0, { x: "stamp" })],
    [c("activa la campanita", "orange", S(6) + 1.0)]
  ], { wt: "antes de seguir" });
  sc(S(7), S(8), "c", [[S(7), "cheer"]], [], { enter: "left", punch: { text: "A LAS CUENTAS", k: "green", t: S(7) + 0.4 } });
  // 4 CUÁNTO TE TOCA
  sc(S(8), S(10), "cg", [[S(8), "think"], [S(9), "point"]], [
    [c("pago extra por ley", "green", S(8) + 1.0)],
    [c("mínimo 15 días de sueldo", "green", S(9) + 1.0)],
    [c("antes del 20 de diciembre", "orange", S(9) + 2.8)]
  ], { wt: "el aguinaldo" });
  sc(S(10), S(12), "g", [], [], { mode: "breakdown", title: "cuánto te toca (ejemplo)", center: ["$15,000", "al mes"], ck: "green", t0: S(10) + 0.3,
    parts: [["sueldo diario", "$500", "green", S(10) + 2.6], ["por 15 días", "× 15", "orange", S(11) + 0.6]],
    total: ["tu aguinaldo", "$7,500", "green", S(11) + 2.6] });
  sc(S(12), S(13), "cg", [[S(12), "give"], [S(12) + 2.0, "shrug"]], [
    [c("¿no trabajaste todo el año?", "orange", S(12) + 0.8)],
    [c("te toca por los días trabajados", "green", S(12) + 2.6)]
  ], { wt: "ojo" });
  // 5 EL MORDISCO DEL SAT
  sc(S(13), S(14), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[S(13), "look"], [S(13) + 1.8, "worry"]] },
    media: [{ src: "billetes_pesos", t: S(13) }],
    alt: { L: "c", poses: [[S(13), "look"], [S(13) + 1.4, "worry"]], g: [], punch: { text: "EL IMPUESTO", k: "red", t: S(13) + 1.2 } } });
  sc(S(14), S(16), "cg", [[S(14), "point"], [S(15), "give"]], [
    [c("ISR = impuesto a lo que ganas", "orange", S(14) + 1.0)],
    [p("shield", S(15) + 1.0, { s: 0.4 }), c("una parte va protegida", "green", S(15) + 2.0)]
  ], { wt: "el mordisco" });
  sc(S(16), S(19), "g", [], [], { mode: "breakdown", title: "tu aguinaldo de $7,500 (ejemplo)", center: ["$7,500", "aguinaldo"], ck: "orange", t0: S(16) + 0.3,
    parts: [["sin impuesto", "$3,519", "green", S(16) + 1.8], ["paga impuesto", "$3,981", "red", S(17) + 1.2]],
    total: ["por eso llega", "más chico", "red", S(18) + 1.0],
    cameo: { pos: "right", poses: [[S(16), "think"], [S(18), "facepalm"]] } });
  // 6 POR QUÉ A VECES TE QUITAN MÁS
  sc(S(19), S(20), "c", [[S(19), "think"], [S(19) + 1.4, "stop"]], [], { punch: { text: "OJO AQUÍ", k: "orange", t: S(19) + 1.6 } });
  sc(S(20), S(22), "cg", [[S(20), "point"], [S(21), "worry"]], [
    [c("aguinaldo + sueldo del mes", "orange", S(20) + 1.2)],
    [w("stairs", S(21) + 0.8, { n: 4, sc: 0.4 }), c("más alto, más porcentaje", "red", S(21) + 2.4)]
  ], { wt: "el escalón" });
  sc(S(22), S(23), "cg", [[S(22), "calm"], [S(22) + 1.6, "cheer"]], [
    [c("¿te quitaron de más?", "orange", S(22) + 0.8)],
    [c("lo recuperas en tu declaración anual", "green", S(22) + 2.6)]
  ], { wt: "buena noticia" });
  // 7 TRAMPA UNO: EL ADELANTO
  sc(S(23), S(26), "g", [], [], { mode: "maze", kind: "rings", k: "red", title: "trampa 1: el adelanto", t0: S(23) + 0.3,
    beats: [[S(23) + 1.6, "te prestan hoy", "orange"], [S(24) + 1.0, "intereses", "red"], [S(24) + 2.4, "comisiones", "red"], [S(25) + 1.4, "lo gastas antes de tenerlo", "red"]] });
  // 8 TRAMPA DOS: LOS MESES SIN INTERESES
  sc(S(26), S(27), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(26), "look"], [S(26) + 1.8, "worry"]] },
    media: [{ src: "compras_navidad", t: S(26) }],
    alt: { L: "c", poses: [[S(26), "look"], [S(26) + 1.4, "worry"]], g: [], punch: { text: "A MESES", k: "orange", t: S(26) + 1.2 } } });
  sc(S(27), S(28), "g", [], [], { mode: "graph", k: "orange", title: "lo que te falta pagar (ejemplo)", cl: "todavía debes", f: { pre: "$" },
    pts: [[S(27) + 0.3, 6000, "diciembre"], [S(27) + 1.6, 3000, "junio"], [S(27) + 2.9, 500, "otro diciembre"]] });
  // 9 TRAMPA TRES: LA CUESTA DE ENERO
  sc(S(28), S(29), "c", [[S(28), "look"], [S(28) + 1.4, "shock"]], [], { enter: "right", punch: { text: "ENERO", k: "red", t: S(28) + 1.8 } });
  sc(S(29), S(30), "cg", [[S(29), "slump"], [S(29) + 2.4, "worry"]], [
    [c("predial", "red", S(29) + 0.8), c("inscripciones", "red", S(29) + 1.4)],
    [c("deudas de las fiestas", "red", S(29) + 2.2)],
    [c("la quincena tarda", "orange", S(29) + 3.4)]
  ], { wt: "trampa 3" });
  // 10 CÓMO USARLO BIEN
  sc(S(30), S(33), "g", [], [], { mode: "breakdown", title: "divide tu aguinaldo", center: ["tu aguinaldo", "en 3 partes"], ck: "green", t0: S(30) + 0.3,
    parts: [["paga deudas caras", "", "orange", S(30) + 1.8], ["colchón para enero", "", "green", S(31) + 1.2], ["disfruta sin culpa", "", "green", S(32) + 1.2]],
    cameo: { pos: "right", poses: [[S(30), "point"], [S(32), "cheer"]] } });
  sc(S(33), S(34), "cg", [[S(33), "point"], [S(33) + 2.2, "give"]], [
    [c("¿no te lo pagaron a tiempo?", "orange", S(33) + 0.8)],
    [c("PROFEDET: asesoría gratis", "green", S(33) + 2.8)]
  ], { wt: "tus derechos" });
  // 11 CIERRE
  sc(S(34), S(35), "c", [[S(34), "think"], [S(34) + 1.6, "cheer"]], [], { punch: { text: "EMPIEZA BIEN", k: "green", t: S(34) + 1.8 } });
  sc(S(35), END, "cg", [[S(35), "calm"], [S(36), "point"], [S(36) + 2.6, "cheer"]], [
    [c("contenido educativo", "grey", S(35) + 0.8)],
    [c("¿en qué lo vas a usar?", "green", S(36) + 1.4)]
  ], { wt: "tu turno" });

  root.SCENES = SC;
})(window);
