// Comprueba que cada item de spec.js aparece dentro de su escena: a <= t <= b - 0.5 (usa los tiempos reales de sent.js).
// CHK_V2 (FABRICA_3): tambien revisa los tiempos de los modos (graph pts, breakdown parts/total, maze beats, t0), las poses del cameo,
// que el modo exista, y que una escena con entrada + salida caminando dure lo suficiente.
// CHK_V3 (FABRICA_4): modo "ventana" (media 1 a 3) y ventanas emergentes sc.pops (dentro de la escena, 1.5 a 4.5 s, sin Stick-Action).
// CHK_V4 (FABRICA_4.1, ventanas de apoyo automaticas): un video con ventanas declara de 2 a 4 (minimo 2 escenas "ventana"; los pops
// son extra y se caen si no hay esquina libre), y una escena ventana empieza en los primeros 25 s; maximo 2 clips de video (gancho / momento clave: el resto, fotos); toda escena "ventana" trae su
// respaldo sc.alt (se usa si buscar_medios.py no consigue el medio) y el respaldo se revisa como una escena mas; los pops van solo
// en escenas clasicas (ni modos ni Stick-Action). cap ya no es obligatorio: sin cap la ventana muestra el credito guardado.
// Stick-Action (layout "c"): siempre con texto gigante punch (1 a 3 palabras o una cifra) y como maximo 2 frases de transicion.
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = process.argv[2] || "f1", ctx = { window: {} }; ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext("var KIT={C:{grey:1,orange:1,red:1,green:1,faint:1,cold:1}};", ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "sent.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "spec.js"), "utf8"), ctx);
if (fs.existsSync(path.join(dir, "media.js"))) vm.runInContext(fs.readFileSync(path.join(dir, "media.js"), "utf8"), ctx);
const MEDIA = ctx.MEDIA || {}, medF = path.resolve(dir, "..", "..", "medios.json");
const TIPO = {}; if (fs.existsSync(medF)) (JSON.parse(fs.readFileSync(medF, "utf8")).medios || []).forEach((m) => { TIPO[m.nombre] = m.tipo || "foto"; });
const esClip = (src) => TIPO[src] ? TIPO[src] === "clip" : !!(MEDIA[src] && MEDIA[src].video);
const MODOS = ["graph", "breakdown", "maze", "stick", "ventana"];
let bad = 0, n = 0;
const falla = (msg) => { bad++; console.log(msg); };
const fuera = (s, i, lbl, t) => { n++; if (t == null) return; if (t < s.a - 0.05 || t > s.b - 0.5) falla(`escena ${i} [${s.a.toFixed(1)}-${s.b.toFixed(1)}] "${lbl}" aparece en t=${(+t).toFixed(1)}`); };
const flat = (rows) => { const o = []; (rows || []).forEach((r) => r.forEach((it) => { if (it.row || it.col) o.push(...flat([it.row || it.col])); else o.push(it); })); return o; };
function revisa(s, i) {
  flat(s.g).concat(flat(s.g2)).forEach((it) => fuera(s, i, it.c || it.big || it.p || it.w, it.t));
  if (s.mode && !MODOS.includes(s.mode)) falla(`escena ${i}: modo desconocido "${s.mode}"`);
  if (s.t0 != null) fuera(s, i, "t0", s.t0);
  (s.pts || []).forEach((p, k) => fuera(s, i, `punto ${k + 1}`, p[0]));
  (s.parts || []).forEach((p, k) => fuera(s, i, `parte 0${k + 1}`, p[3]));
  if (s.total) fuera(s, i, "total", s.total[3]);
  (s.beats || []).forEach((b) => fuera(s, i, b[1], b[0]));
  ((s.cameo && s.cameo.poses) || []).forEach((p) => fuera(s, i, "cameo " + p[1], p[0]));
  if (s.mode === "graph" && (s.pts || []).length < 2) falla(`escena ${i}: graph necesita al menos 2 puntos`);
  if (s.mode === "breakdown" && !((s.parts || []).length >= 2 && s.parts.length <= 5)) falla(`escena ${i}: breakdown necesita 2 a 5 partes`);
  if ((s.enter || s.exit) && s.b - s.a < (s.enter && s.exit ? 4.5 : 3)) falla(`escena ${i}: muy corta para entrar/salir caminando (${(s.b - s.a).toFixed(1)} s)`);
  const stick = s.L === "c" || !!s.punch;
  if (stick) {
    const p = s.punch, words = p && p.text ? String(p.text).trim().split(/\s+/).length : 0;
    if (!p || !p.text) falla(`escena ${i}: Stick-Action (personaje solo) sin texto gigante punch`);
    else if (words > 3) falla(`escena ${i}: punch "${p.text}" tiene ${words} palabras (maximo 3 o una cifra)`);
    if (p) fuera(s, i, "punch " + p.text, p.t);
    const frases = ctx.SENT.filter((x) => x[0] >= s.a - 0.05 && x[0] < s.b - 0.05).length;
    if (frases > 2) falla(`escena ${i}: Stick-Action dura ${frases} frases (maximo 2 frases cortas de transicion)`);
  }
  if (s.mode === "ventana") {
    const L = [].concat(s.media || []);
    if (L.length < 1 || L.length > 3) falla(`escena ${i}: ventana necesita 1 a 3 medios (tiene ${L.length})`);
    L.forEach((m, k) => { if (!m.src) falla(`escena ${i}: ventana medio ${k + 1} sin src`); if (k) fuera(s, i, "ventana " + m.src, m.t); });
    if (!s.alt || !(s.alt.mode || s.alt.L)) falla(`escena ${i}: ventana sin escena de respaldo alt (se usa si no se consigue el medio)`);
    else if (s.alt.mode === "ventana") falla(`escena ${i}: el respaldo alt no puede ser otra ventana`);
  }
  (s.pops || []).forEach((p) => {
    const d = p.d || 2.8; fuera(s, i, "pop " + p.src, p.t);
    if (!p.src) falla(`escena ${i}: pop sin src`);
    if (p.t + d > s.b - 0.2) falla(`escena ${i}: pop "${p.src}" termina despues de la escena`);
    if (d < 1.5 || d > 4.5) falla(`escena ${i}: pop "${p.src}" dura ${d} s (1.5 a 4.5)`);
    if (stick) falla(`escena ${i}: no se pone pop en Stick-Action (taparia el texto gigante)`);
    else if (s.mode && s.mode !== "stick") falla(`escena ${i}: no se pone pop en un modo (${s.mode}): taparia la grafica`);
  });
  if (s.enter) (s.poses || []).slice(1).forEach((p) => { if (p[0] < s.a + 1.2) falla(`escena ${i}: pose "${p[1]}" antes de terminar la entrada caminando`); });
}
ctx.SCENES.forEach((s, i) => {
  revisa(s, i);
  if (s.alt) { const r = Object.assign({}, s.alt, { a: s.a, b: s.b, pops: s.pops }); revisa(r, i + " (respaldo)"); }
});
// ventanas de apoyo del video completo (reglas del usuario 2026-12-18)
const ven = [];
ctx.SCENES.forEach((s) => {
  if (s.mode === "ventana") ven.push({ t: s.a, escena: true, clips: [].concat(s.media || []).filter((m) => esClip(m.src)).length });
  (s.pops || []).forEach((p) => ven.push({ t: p.t, escena: false, clips: esClip(p.src) ? 1 : 0 }));
});
if (ven.length) {
  // las escenas "ventana" siempre se ven (o su respaldo); un pop solo si hay esquina libre, por eso no cuenta para el minimo ni para el gancho
  const clips = ven.reduce((x, v) => x + v.clips, 0), esc = ven.filter((v) => v.escena);
  if (esc.length < 2 || ven.length > 4) falla(`ventanas de apoyo: ${esc.length} escenas ventana y ${ven.length - esc.length} pops (minimo 2 escenas ventana, maximo 4 en total)`);
  if (!esc.some((v) => v.t < 25)) falla("ventanas de apoyo: ninguna escena ventana empieza en los primeros 25 s (el gancho lleva una)");
  if (clips > 2) falla(`ventanas de apoyo: ${clips} clips de video (maximo 2: gancho y momento clave; el resto, fotos)`);
  console.log(`ventanas de apoyo: ${ven.length} declaradas, ${clips} clips`);
} else if (fs.existsSync(path.resolve(dir, "..", "..", "renders", "final.mp4"))) console.log("ventanas de apoyo: ninguna (video anterior a FABRICA_4.1)");
else falla("ventanas de apoyo: el spec no declara ninguna (los videos nuevos llevan 2 a 4: ver spec-guia.md, FABRICA_4.1)");
console.log(dir, "items", n, "fuera de escena", bad);
process.exit(bad ? 1 : 0);
