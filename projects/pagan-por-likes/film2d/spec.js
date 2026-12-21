/* Te pagan $300 por dar likes... hasta que les pagas tú (estafa de tareas, México) (FABRICA_4.1): the whole film as data. Times are REAL seconds of the narration.
 * Alternates classic scenes (Stickman + window) with Graph, Breakdown, Maze, Stick-Action (punch text) and Ventana (real photo or muted clip, auto-fetched
 * from medios.json, with an alt fallback scene); never > 2 classic scenes in a row. Section 3 (SUSCRÍBETE) is the mandatory subscribe reminder.
 * Graph amounts are labelled as examples. */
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
  sc(0, S(1), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[0, "phone"], [S(0) + 2.6, "cheer"]] },
    media: [{ src: "gancho_likes", t: 0 }],
    alt: { L: "c", poses: [[0, "phone"], [S(0) + 2.0, "cheer"]], g: [], punch: { text: "$300 DIARIOS", k: "green", t: S(0) + 1.6 } } });
  sc(S(1), S(2), "cg", [[S(1), "phone"], [S(1) + 2.2, "cheer"]], [
    [c("das unos likes", "green", S(1) + 1.0)],
    [c("te depositan de verdad", "green", S(1) + 2.6)]
  ], { wt: "parece real" });
  sc(S(2), S(3), "c", [[S(2), "look"], [S(2) + 1.4, "shock"]], [], { punch: { text: "LA CARNADA", k: "red", t: S(2) + 1.8 } });
  // 2 DE QUÉ VA ESTO
  sc(S(3), S(5), "cg", [[S(3), "point"], [S(4), "give"]], [
    [c("cómo funciona paso a paso", "orange", S(3) + 1.0)],
    [c("las señales para detectarla", "green", S(4) + 1.0)]
  ], { wt: "el tema de hoy" });
  // 3 SUSCRÍBETE (recordatorio obligatorio)
  sc(S(5), S(7), "cg", [[S(5), "point"], [S(5) + 2.0, "cheer"], [S(6), "give"]], [
    [big("SUSCRÍBETE", "red", S(5) + 3.0, { x: "stamp" })],
    [c("una estafa explicada cada semana", "orange", S(6) + 1.0)]
  ], { wt: "antes de seguir" });
  sc(S(7), S(8), "c", [[S(7), "point"]], [], { enter: "left", punch: { text: "EL ANZUELO", k: "orange", t: S(7) + 0.4 } });
  // 4 EL ANZUELO
  sc(S(8), S(9), "g", [], [], { mode: "ventana", cameo: { pos: "right", poses: [[S(8), "phone"], [S(8) + 2.0, "think"]] },
    media: [{ src: "celular_chat", t: S(8) }],
    alt: { L: "c", poses: [[S(8), "phone"], [S(8) + 1.6, "think"]], g: [], punch: { text: "NÚMERO DESCONOCIDO", k: "orange", t: S(8) + 1.4 } } });
  sc(S(9), S(10), "cg", [[S(9), "give"], [S(9) + 2.0, "cheer"]], [
    [c("trabajo desde casa", "green", S(9) + 0.8)],
    [c("sin experiencia", "green", S(9) + 1.8), c("horario libre", "green", S(9) + 2.6)]
  ], { wt: "la oferta" });
  sc(S(10), S(11), "cg", [[S(10), "phone"], [S(10) + 2.4, "shrug"]], [
    [p("phone", S(10) + 0.6, { s: 0.4 }), c("dar like a videos", "orange", S(10) + 1.4)],
    [c("seguir cuentas", "orange", S(10) + 2.6), c("mandar una captura", "orange", S(10) + 3.4)]
  ], { wt: "la tarea" });
  // 5 LA CARNADA
  sc(S(11), S(12), "g", [], [], { mode: "graph", k: "green", title: "lo que te pagan al principio (ejemplo)", cl: "te depositaron", f: { pre: "$" },
    pts: [[S(11) + 0.3, 0, "tarea 1"], [S(11) + 1.5, 60, "tarea 5"], [S(11) + 2.7, 150, "día 1"]],
    cameo: { pos: "right", poses: [[S(11), "phone"], [S(11) + 2.0, "cheer"]] } });
  sc(S(12), S(13), "c", [[S(12), "think"], [S(12) + 1.4, "stop"]], [], { punch: { text: "PARA QUE CONFÍES", k: "orange", t: S(12) + 1.6 } });
  sc(S(13), S(15), "g", [], [], { mode: "maze", kind: "nodes", k: "red", title: "el grupo", t0: S(13) + 0.2, hub: "tú",
    nodes: ["«gané $2,000»", "«pagué la renta»", "perfil falso", "perfil falso", "perfil falso", "perfil falso"],
    beats: [[S(13) + 1.2, "todos presumen", "orange"], [S(14) + 1.4, "son parte de la estafa", "red"]] });
  // 6 LA TRAMPA
  sc(S(15), S(16), "g", [], [], { mode: "ventana", cameo: { pos: "left", poses: [[S(15), "worry"], [S(15) + 2.0, "point"]] },
    media: [{ src: "transferencia", t: S(15) }],
    alt: { L: "c", poses: [[S(15), "worry"], [S(15) + 1.6, "point"]], g: [], punch: { text: "DEPOSITA PRIMERO", k: "red", t: S(15) + 1.4 } } });
  sc(S(16), S(17), "cg", [[S(16), "shrug"], [S(16) + 2.4, "worry"]], [
    [c("«inversión»", "orange", S(16) + 0.8), c("«membresía»", "orange", S(16) + 1.4)],
    [c("«tareas especiales»", "orange", S(16) + 2.2)],
    [c("siempre es tu dinero", "red", S(16) + 3.4)]
  ], { wt: "los nombres" });
  sc(S(17), S(19), "g", [], [], { mode: "graph", k: "red", title: "tu dinero en su plataforma (ejemplo)", cl: "tu saldo", f: { pre: "$" },
    pts: [[S(17) + 0.3, 1000, "depósito"], [S(17) + 1.8, 1300, "te regresan más"], [S(18) + 0.8, 10000, "depósito grande"], [S(18) + 2.6, 10000, "«congelado»"]],
    cameo: { pos: "right", poses: [[S(17), "cheer"], [S(18) + 2.4, "shock"]] } });
  sc(S(19), S(20), "g", [], [], { mode: "breakdown", title: "para «liberar» tu dinero", center: ["tu dinero", "congelado"], ck: "red", t0: S(19) + 0.2,
    parts: [["una comisión", "", "red", S(19) + 1.2], ["otra comisión", "", "red", S(19) + 2.4], ["y otra más", "", "red", S(19) + 3.4]] });
  sc(S(20), S(21), "c", [[S(20), "worry"], [S(20) + 1.4, "facepalm"]], [], { punch: { text: "DESAPARECE", k: "red", t: S(20) + 1.8 } });
  // 7 POR QUÉ CAES
  sc(S(21), S(23), "cg", [[S(21), "think"], [S(22), "worry"]], [
    [c("el primer pago es real", "green", S(21) + 1.2), c("apaga tus alarmas", "red", S(21) + 3.0)],
    [c("presión del grupo", "orange", S(22) + 1.2), c("miedo a perder", "red", S(22) + 2.8)]
  ], { wt: "por qué caes" });
  // 8 LAS SEÑALES
  sc(S(23), S(24), "cg", [[S(23), "point"], [S(23) + 2.4, "stop"]], [
    [c("ninguna empresa seria", "green", S(23) + 1.0)],
    [c("paga por dar likes", "red", S(23) + 2.8, { x: "strike" })]
  ], { wt: "señal 1" });
  sc(S(24), S(25), "c", [[S(24), "point"], [S(24) + 1.4, "stop"]], [], { punch: { text: "ES ESTAFA", k: "red", t: S(24) + 2.0 } });
  sc(S(25), S(27), "g", [], [], { mode: "breakdown", title: "más señales", center: ["la oferta", "de trabajo"], ck: "orange", t0: S(25) + 0.2,
    parts: [["ganancias rápidas", "", "red", S(25) + 1.4], ["grupos donde todos presumen", "", "red", S(25) + 3.0], ["no des tus datos", "", "green", S(26) + 1.4]] });
  // 9 SI YA CAÍSTE
  sc(S(27), S(30), "g", [], [], { mode: "maze", kind: "rings", k: "green", title: "si ya caíste", t0: S(27) + 0.2,
    beats: [[S(27) + 1.6, "no pagues comisiones", "red"], [S(28) + 1.2, "guarda las capturas", "green"], [S(29) + 1.0, "avisa a tu banco", "green"], [S(29) + 2.6, "policía cibernética", "green"]] });
  // 10 CIERRE
  sc(S(30), S(31), "c", [[S(30), "think"], [S(30) + 1.6, "stop"]], [], { punch: { text: "ERES EL PRODUCTO", k: "orange", t: S(30) + 2.0 } });
  sc(S(31), END, "cg", [[S(31), "calm"], [S(32), "point"], [S(32) + 2.6, "cheer"]], [
    [c("contenido educativo", "grey", S(31) + 0.8)],
    [c("compártelo con quien busca trabajo", "green", S(32) + 1.4)]
  ], { wt: "tu turno" });

  root.SCENES = SC;
})(window);
