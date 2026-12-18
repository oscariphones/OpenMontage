/* MEDIA_V2 (FABRICA_4.1): floating media windows (photo or muted video clip). One timing plan shared by the browser engine (engine.js draws
 * the windows), film2d/build.py (node evaluates it to write the static <video> tags: HyperFrames only drives <video> elements that are
 * direct children of the composition root and present in the HTML file), chk_items.cjs and scripts/sfx_sync.py.
 *   sc.mode = "ventana": full-stage window; sc.media = [{ src, cap, t }] (the first t defaults to sc.a; each one stays until the next);
 *     sc.alt = the scene to use instead (same a / b) if none of its media could be fetched (scripts/buscar_medios.py never stops the factory).
 *   sc.pops = [{ src, cap, t, d = 2.8, pos = "auto"|"tl"|"tr"|"bl"|"br", w = 520 }]: small window over a classic scene; "auto" picks the
 *     free corner (engine.js) and a pop that does not fit anywhere, has no media, or collided in audit_dyn (POPS_OFF) is dropped.
 * cap is optional: without it the window shows the credit that buscar_medios.py stored (MEDIA[src].cred).
 * src = file stem in projects/<p>/assets/media/ (jpg / png / webp / mp4). A video starts after the window has landed and stops before it
 * leaves; meanwhile the window shows the clip's first frame, and the last frame holds if the window outlives the clip. */
(function (root) {
  "use strict";
  var POP = { bar: 40, pad: 8, inT: 0.45, outT: 0.3, d: 2.8, w: 520, margin: 36 };
  function ex(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
  // has(src) -> true if the media file exists. Returns a NEW array of the same length (scene indexes, and so plan keys, stay stable).
  function resolve(SCENES, has) {
    return SCENES.map(function (sc) {
      var o = sc;
      if (sc.mode === "ventana") {
        var L = [].concat(sc.media || []).filter(function (m) { return has(m.src); });
        if (!L.length) o = sc.alt ? ex(sc.alt, { a: sc.a, b: sc.b, pops: sc.pops, _alt: true }) : ex(sc, { media: [] });
        else if (L.length < [].concat(sc.media).length) { if (L[0].t == null || L[0].t > sc.a) L[0] = ex(L[0], { t: sc.a }); o = ex(sc, { media: L }); }
      }
      if (o.pops && o.pops.some(function (p) { return !has(p.src); })) o = ex(o, { pops: o.pops.filter(function (p) { return has(p.src); }) });
      return o;
    });
  }
  function item(m, kind, si, i, t0, t1, MEDIA) {
    var md = MEDIA[m.src] || null, o = { m: m, md: md, kind: kind, key: "v" + si + "_" + kind.charAt(0) + "_" + m.src, t0: t0, t1: t1, v0: null, v1: null };
    if (md && md.video) {
      o.v0 = +(t0 + POP.inT + 0.02).toFixed(3); o.v1 = +Math.min(t1 - POP.outT - 0.02, o.v0 + md.dur - 0.05).toFixed(3);
      if (o.v1 - o.v0 < 0.3) o.v0 = o.v1 = null;
    }
    return o;
  }
  // SCENES must already be resolved; off = keys dropped by the factory after a collision in audit_dyn
  function plan(SCENES, MEDIA, PA, PB, off) {
    var out = [], skip = {};
    (off || root.POPS_OFF || []).forEach(function (k) { skip[k] = 1; });
    SCENES.forEach(function (sc, si) {
      if (!(sc.a >= PA - 1e-6 && sc.b <= PB + 1e-6)) return;
      if (sc.mode === "ventana") {
        var L = [].concat(sc.media || []);
        L.forEach(function (m, i) {
          var t0 = i === 0 ? (m.t != null ? m.t : sc.a) : m.t, nx = L[i + 1], t1 = nx ? nx.t + 0.25 : sc.b;
          out.push(item(m, "ventana", si, i, t0, t1, MEDIA));
        });
      }
      (sc.pops || []).forEach(function (p, i) { var o = item(p, "pop", si, i, p.t, p.t + (p.d || POP.d), MEDIA); if (!skip[o.key]) out.push(o); });
    });
    return out;
  }
  root.MEDIA_PLAN = { plan: plan, resolve: resolve, POP: POP };
})(typeof window !== "undefined" ? window : globalThis);
