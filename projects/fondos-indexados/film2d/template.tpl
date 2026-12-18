<!doctype html>
<!-- ENGINE_V2 LAYOUT_2 FABRICA_3 FABRICA_4 -->
<html lang="es" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="gsap.min.js"></script>
    <script src="ink-theater.js"></script>
    <script src="ink-pose.js"></script>
    <script src="ink-grid.js"></script>
    <script src="sent.js"></script>
    <script src="ilus.js"></script>
    <script src="kitshim.js"></script>
    <script src="props.js"></script>
    <script src="widgets.js"></script>
    <script src="modes.js"></script>
    <script src="media.js"></script>
    <script src="media_plan.js"></script>
    <script src="engine.js"></script>
    <script src="spec.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      @font-face { font-family: "InkHand"; src: url("assets/patrickhand.ttf") format("truetype"); font-display: block; }
      html, body { width: 1920px; height: 1080px; overflow: hidden; background: #0b0f14; }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #0b0f14; }
      /*__GRIDCSS__*/
      .ig-scene { display: grid; grid-template-columns: var(--cols, 0.9fr 1.3fr); }
      .L-cg { --cols: 0.9fr 1.3fr; } .L-gc { --cols: 1.3fr 0.9fr; } .L-cgg { --cols: 0.8fr 1fr 1fr; } .L-g { --cols: 1fr; }
      .ig-cell.gfx { align-items: center; justify-content: center; gap: 26px; padding-bottom: 36px; --k: 1; }
      .ig-row, .ig-stack { flex: 0 0 auto; max-width: 100%; }
      .ig-wrap { position: relative; flex: 0 0 auto; }
      .ig-wrap > svg { display: block; }
      .ig-ov { position: absolute; inset: 0; width: 100% !important; height: 100% !important; pointer-events: none; }
      .item { opacity: 0; }
      .ig-chip { font-size: calc(min(var(--k, 1), 1.2) * 54px); }
      .ig-chip.cold { border-color: var(--cold); color: var(--cold); }
      .ig-big { font-size: calc(min(var(--k, 1), 1.25) * 130px); line-height: 1; white-space: nowrap; color: var(--ink); }
      .ig-note { font-size: calc(min(var(--k, 1), 1.2) * 42px); line-height: 1.1; color: var(--grey); white-space: nowrap; }
      .ig-big.orange, .ig-note.orange { color: var(--orange); } .ig-big.red, .ig-note.red { color: var(--red); }
      .ig-big.green, .ig-note.green { color: var(--green); } .ig-big.grey, .ig-note.grey { color: var(--grey); } .ig-big.cold, .ig-note.cold { color: var(--cold); }
      .stamp { border-width: 6px; letter-spacing: 2px; }
      svg, .ig-chip { filter: url(#boil); }
      /* FABRICA_3: Stickman alone (centred) + full-stage modes (graph / breakdown / maze) + corner cameo. No blur filters: glows are gradients */
      .L-c { --cols: 1fr; }
      /* Stick-Action punch: Stickman cell + a free cell with 1-3 giant words / one big figure (auto-fitted, never over him or the subtitles) */
      .L-cp { --cols: 0.8fr 1.45fr; } .L-pc { --cols: 1.45fr 0.8fr; }
      .ig-cell.punch { align-items: center; justify-content: center; padding: 0 48px 70px; --k: 1; }
      .ig-punch { font-size: calc(min(var(--k, 1), 2.2) * 165px); line-height: 0.98; text-align: center; max-width: 100%; color: var(--ink);
        text-transform: uppercase; letter-spacing: 1px; word-break: keep-all; overflow-wrap: normal; }
      .ig-punch.red { color: var(--red); text-shadow: 0 0 40px rgba(255,90,95,.40); }
      .ig-punch.orange { color: var(--orange); text-shadow: 0 0 40px rgba(255,138,31,.40); }
      .ig-punch.green { color: var(--green); text-shadow: 0 0 40px rgba(61,220,151,.40); }
      .ig-punch.grey { color: var(--grey); } .ig-punch.cold { color: var(--cold); }
      .ig-scene.L-mode { display: block; }
      .ig-scene.L-mode::after { display: none; }
      .ig-mode { position: absolute; left: 0; right: 0; top: 0; bottom: 30px; }
      .ig-mode > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
      .ig-mode svg.flat, .ig-mode svg.flat * { filter: none; }
      .ig-cameo { position: absolute; bottom: 0; width: 230px; height: 360px; }
      .ig-cameo.left { left: 0; } .ig-cameo.right { right: 0; }
      .ig-cameo > svg { width: 100%; height: 100%; display: block; overflow: visible; }
      /* FABRICA_4: floating media windows (photo / muted clip) on the #pops overlay, outside the camera. No blur: flat offset shadows */
      #pops { position: absolute; inset: 0; pointer-events: none; z-index: 5; }
      .ig-pop { position: absolute; opacity: 0; background: #141b26; border: 2px solid rgba(255,255,255,.18); border-radius: 16px; overflow: hidden;
        box-shadow: 0 0 0 6px rgba(0,0,0,.28), 0 22px 0 -6px rgba(0,0,0,.45); }
      .ig-pop-bar { position: absolute; left: 0; right: 0; top: 0; height: 40px; display: flex; align-items: center; gap: 8px; padding: 0 16px;
        font-family: "InkHand", sans-serif; font-size: 24px; color: #c9d4e3; white-space: nowrap; overflow: hidden; }
      .ig-pop-bar i { flex: 0 0 12px; height: 12px; border-radius: 50%; background: #ff5f57; }
      .ig-pop-bar i:nth-child(2) { background: #febc2e; } .ig-pop-bar i:nth-child(3) { background: #28c840; }
      .ig-pop-bar span { margin-left: 10px; overflow: hidden; text-overflow: ellipsis; }
      .ig-pop-slot { position: absolute; left: 8px; right: 8px; top: 40px; bottom: 8px; border-radius: 10px; overflow: hidden; background: #000; }
      .ig-pop-slot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      video.ig-vid { position: absolute; left: -4000px; top: 0; width: 16px; height: 9px; z-index: 6; object-fit: cover; border-radius: 10px; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="__DUR__" data-width="1920" data-height="1080">
      <section id="sc" class="clip" data-start="0" data-duration="__DUR__" data-track-index="1">
        <svg width="0" height="0" style="position:absolute"><defs>
          <filter id="boil" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence id="boilTurb" type="fractalNoise" baseFrequency="0.012" numOctaves="1" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>
        </defs></svg>
        <div class="ig-frame" id="frame">
          <div class="ig-scenes" id="scenes"></div>
          <div class="ig-caps" id="caps"></div>
        </div>
      </section>
      <div id="pops"></div>
      <!--__VIDEOS__-->
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      if (document.fonts && document.fonts.load) { document.fonts.load("42px InkHand"); }
      var DATA = __DATA__;
      var tl = gsap.timeline({ paused: true }); window.__timelines["main"] = tl;
      FILM.init({ tl: tl, anchors: DATA.anchors, a: DATA.a, b: DATA.b, scenesEl: document.getElementById("scenes") });
      FILM.backdrop(document.getElementById("sc"), (window.SENT || []).map(function (s) { return s[0]; }));
      FILM.build(SCENES);
      FILM.captions(DATA.words, document.getElementById("caps"));
      InkTheater.boil(document.getElementById("boilTurb"), tl, { duration: FILM.dur, fps: 10 });
      window.__filmAudit = FILM.audit;
    </script>
  </body>
</html>
