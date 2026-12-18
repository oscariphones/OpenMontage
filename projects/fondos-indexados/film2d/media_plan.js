/* MEDIA_V1 (FABRICA_4): floating media windows (photo or muted video clip). One timing plan shared by the browser engine (engine.js draws
 * the windows) and film2d/build.py (node evaluates it to write the static <video> tags: HyperFrames only drives <video> elements that are
 * direct children of the composition root and present in the HTML file).
 *   sc.mode = "ventana": full-stage window; sc.media = [{ src, cap, t }] (the first t defaults to sc.a; each one stays until the next).
 *   sc.pops = [{ src, cap, t, d = 2.8, pos = "tl"|"tr"|"bl"|"br", w = 520 }]: small window over any scene (audited: never over the
 *   Stickman, a punch text, a visible item or the subtitles).
 * src = file stem in projects/<p>/assets/media/ (jpg / png / webp / mp4). A video starts after the window has landed and stops before it
 * leaves; meanwhile the window shows the clip's first frame, and the last frame holds if the window outlives the clip. */
(function (root) {
  "use strict";
  var POP = { bar: 40, pad: 8, inT: 0.45, outT: 0.3, d: 2.8, w: 520, margin: 36 };
  function item(m, kind, si, i, t0, t1, MEDIA) {
    var md = MEDIA[m.src] || null, o = { m: m, md: md, kind: kind, key: "v" + si + "_" + kind.charAt(0) + i, t0: t0, t1: t1, v0: null, v1: null };
    if (md && md.video) {
      o.v0 = +(t0 + POP.inT + 0.02).toFixed(3); o.v1 = +Math.min(t1 - POP.outT - 0.02, o.v0 + md.dur - 0.05).toFixed(3);
      if (o.v1 - o.v0 < 0.3) o.v0 = o.v1 = null;
    }
    return o;
  }
  function plan(SCENES, MEDIA, PA, PB) {
    var out = [];
    SCENES.forEach(function (sc, si) {
      if (!(sc.a >= PA - 1e-6 && sc.b <= PB + 1e-6)) return;
      if (sc.mode === "ventana") {
        var L = [].concat(sc.media || []);
        L.forEach(function (m, i) {
          var t0 = i === 0 ? (m.t != null ? m.t : sc.a) : m.t, nx = L[i + 1], t1 = nx ? nx.t + 0.25 : sc.b;
          out.push(item(m, "ventana", si, i, t0, t1, MEDIA));
        });
      }
      (sc.pops || []).forEach(function (p, i) { out.push(item(p, "pop", si, i, p.t, p.t + (p.d || POP.d), MEDIA)); });
    });
    return out;
  }
  root.MEDIA_PLAN = { plan: plan, POP: POP };
})(typeof window !== "undefined" ? window : globalThis);
