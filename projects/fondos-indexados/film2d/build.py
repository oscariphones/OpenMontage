"""Assemble the fondos-indexados film as HyperFrames compositions f1..fN from the shared 2D kit.
   python film2d/build.py [f1 f2 ...]   (times are real narration seconds: identity retime)
   MODES_V1 (FABRICA_3): also copies film2d/modes.js (graph / breakdown / maze scenes) into every part.
   ILUS_V1: 2D illustrations (PNG with alpha / SVG) from assets/ilustraciones/ (repo library) and projects/<p>/assets/ilustraciones/
   (per-project override) are copied into each part, downscaled if huge (render RAM), and listed in ilus.js for the engine.
   MEDIA_V1 (FABRICA_4): photos / muted clips from projects/<p>/assets/media/ named in spec.js (sc.mode "ventana" media, sc.pops) are copied
   into each part (photos downscaled to 1280 px, clips re-encoded H.264 960 px wide without audio + first / last frame JPG), listed in media.js,
   and every clip occurrence gets a static <video> tag at the composition root (timing from film2d/media_plan.js, evaluated with node).
   MEDIA_V2 (FABRICA_4.1): each medium carries its credit from assets/media/CREDITOS.json (scripts/buscar_medios.py), media missing on disk
   are resolved the same way as the engine (sc.alt / pop dropped), and hyperframes/pops_off.json (pops the factory removed after a
   collision in audit_dyn) is passed to the engine as window.POPS_OFF."""
import json, re, shutil, struct, subprocess, sys
from pathlib import Path

H = Path(__file__).resolve().parent            # .../fondos-indexados/film2d
PROJ = H.parent
HF = PROJ / "hyperframes"
REPO = PROJ.parents[1]
IT = REPO / "ink-theater"
TL = json.load(open(PROJ / "assets/audio/timeline.json", encoding="utf-8"))
SENT = TL["sentences"]; TOTAL = TL["duration"]
# part boundary = start of the section closest to the middle (cut falls between scenes)
_starts = [s["start"] for k, s in enumerate(SENT) if k and s["section"] != SENT[k - 1]["section"]]
SPLIT = min(_starts, key=lambda t: abs(t - TOTAL / 2))   # exact: scenes must fit inside a part
PARTS = {"f1": (0.0, SPLIT), "f2": (SPLIT, TOTAL)}
an = [[0.0, 0.0], [TOTAL, TOTAL]]

words = []
for k, s in enumerate(SENT):
    toks = s["text"].split(); d = s["end"] - s["start"]
    wt = [max(len(re.sub(r"\W", "", x)), 1) + (2.5 if x[-1:] in ",;:" else 0) + (4 if x[-1:] in ".?!…" else 0) for x in toks]
    tot = sum(wt); tt = s["start"]
    for i, (tok, x) in enumerate(zip(toks, wt)):
        dd = d * x / tot
        words.append({"word": tok, "k": k, "startMs": int(round(tt * 1000)), "endMs": int(round((tt + dd) * 1000)), "pageBreakAfter": i == len(toks) - 1 or tok[-1:] in ".?!"}); tt += dd

grid_css = subprocess.run(["node", "-e", "global.window={};require(process.argv[1]);process.stdout.write(window.InkGrid.css())", str(IT / "ink-grid.js")],
                          capture_output=True, text=True, encoding="utf-8").stdout
# ---- illustration library: only the names spec.js mentions are copied (a file named like a prop, e.g. house.png, replaces that line icon) ----
ILL_MAX = 1200          # px, longest side: bigger PNGs are downscaled in the part copy (decoded images live in RAM on every frame)
def ill_size(f):
    if f.suffix.lower() == ".png":
        b = f.read_bytes()[:24]
        if b[:8] != b"\x89PNG\r\n\x1a\n": sys.exit(f"{f} no es un PNG valido")
        return struct.unpack(">II", b[16:24])
    t = f.read_text(encoding="utf-8", errors="ignore")[:4000]
    m = re.search(r'viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)', t)
    if not m: m = re.search(r'<svg[^>]*\swidth="([\d.]+)(?:px)?"[^>]*\sheight="([\d.]+)(?:px)?"', t)
    if not m: sys.exit(f"{f}: el SVG necesita viewBox (o width/height) para saber su proporcion")
    return float(m.group(1)), float(m.group(2))
lib = {}
for d in (REPO / "assets/ilustraciones", PROJ / "assets/ilustraciones"):          # project files win over the shared library
    for f in sorted(d.glob("*")) if d.exists() else []:
        if f.suffix.lower() in (".png", ".svg"): lib[f.stem] = f
used = set(re.findall(r'"([A-Za-z0-9_\-]+)"', (H / "spec.js").read_text(encoding="utf-8"))) & set(lib)

# ---- MEDIA_V1: photos and clips for the floating media windows ----
MED_DIR = PROJ / "assets/media"; MED_MAX = 1280
med = {f.stem: f for f in sorted(MED_DIR.glob("*")) if f.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".mp4")} if MED_DIR.exists() else {}
med_used = set(re.findall(r'"([A-Za-z0-9_\-]+)"', (H / "spec.js").read_text(encoding="utf-8"))) & set(med)
_cf = MED_DIR / "CREDITOS.json"; CRED = json.loads(_cf.read_text(encoding="utf-8")) if _cf.exists() else {}
_po = HF / "pops_off.json"; POPS_OFF = json.loads(_po.read_text(encoding="utf-8")) if _po.exists() else []
def probe(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", str(f)], capture_output=True, text=True)
    j = json.loads(r.stdout); st = j["streams"][0]; return int(st["width"]), int(st["height"]), float(j.get("format", {}).get("duration") or 0)
def ff(*a): subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *map(str, a)], check=True)
def media_part(d):
    md, ad = {}, d / "assets/media"
    if ad.exists(): shutil.rmtree(ad)
    for nm in sorted(med_used):
        f = med[nm]; ad.mkdir(parents=True, exist_ok=True); w, h, dur = probe(f)
        if f.suffix.lower() == ".mp4":
            k = min(1.0, 960 / w); w2, h2 = 2 * round(w * k / 2), 2 * round(h * k / 2); dst = ad / f"{nm}.mp4"
            ff("-i", f, "-an", "-vf", f"scale={w2}:{h2}:flags=lanczos,fps=30", "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-pix_fmt", "yuv420p", "-g", "15", "-movflags", "+faststart", dst)
            w, h, dur = probe(dst)
            ff("-i", dst, "-frames:v", "1", "-q:v", "3", ad / f"{nm}_first.jpg")
            ff("-sseof", "-0.08", "-i", dst, "-frames:v", "1", "-update", "1", "-q:v", "3", ad / f"{nm}_last.jpg")
            md[nm] = {"src": f"assets/media/{nm}.mp4", "w": w, "h": h, "video": True, "dur": round(dur, 3), "first": f"assets/media/{nm}_first.jpg", "last": f"assets/media/{nm}_last.jpg"}
        else:
            k = min(1.0, MED_MAX / max(w, h)); w2, h2 = round(w * k), round(h * k); dst = ad / f"{nm}.jpg"
            ff("-i", f, "-vf", f"scale={w2}:{h2}:flags=lanczos", "-q:v", "3", dst)
            md[nm] = {"src": f"assets/media/{nm}.jpg", "w": w2, "h": h2, "video": False}
    for nm, m in md.items():
        c = CRED.get(nm)
        if c: m["cred"] = c["autor"] if c.get("fuente") == "oficial" else f'{"Video" if m["video"] else "Foto"}: {c.get("autor") or "autor"} / {c["fuente"]}'
    (d / "media.js").write_text("window.MEDIA=" + json.dumps(md, ensure_ascii=False) + ";\nwindow.POPS_OFF=" + json.dumps(POPS_OFF) + ";", encoding="utf-8")
    return md
PLAN_JS = r"""global.window=global;window.KIT={C:{grey:'#9aa',orange:'#f80',red:'#f55',green:'#3d9',faint:'#555',cold:'#7cf',ink:'#fff'}};
const fs=require('fs');const a=JSON.parse(fs.readFileSync(0,'utf8'));window.SENT=a.sent;window.MEDIA=a.media;require(a.spec);require(a.plan);
const SC=window.MEDIA_PLAN.resolve(window.SCENES,s=>!!window.MEDIA[s]);
process.stdout.write(JSON.stringify(window.MEDIA_PLAN.plan(SC,window.MEDIA,a.a,a.b,a.off).filter(o=>o.v0!=null).map(o=>({key:o.key,src:o.md.src,v0:o.v0,v1:o.v1}))));"""
def videos_html(md, a, b):
    if not any(m.get("video") for m in md.values()): return ""
    arg = {"sent": [[round(s["start"], 3), round(s["end"], 3)] for s in SENT], "media": md, "spec": str(H / "spec.js"), "plan": str(H / "media_plan.js"), "a": a, "b": b, "off": POPS_OFF}
    r = subprocess.run(["node", "-e", PLAN_JS], input=json.dumps(arg), capture_output=True, text=True, encoding="utf-8")
    if r.returncode: sys.exit("media_plan.js fallo: " + r.stderr)
    tags = [f'<video id="{v["key"]}" class="ig-vid" src="{v["src"]}" muted playsinline preload="auto" data-start="{v["v0"] - a:.3f}" data-duration="{v["v1"] - v["v0"]:.3f}" data-media-start="0" data-track-index="{3 + i}"></video>'
            for i, v in enumerate(json.loads(r.stdout))]
    return "\n      ".join(tags)

tpl = (H / "template.tpl").read_text(encoding="utf-8")
for name in (sys.argv[1:] or list(PARTS)):
    a, b = PARTS[name]; d = HF / name; (d / "assets").mkdir(parents=True, exist_ok=True)
    for f in ["ink-theater.js", "ink-pose.js", "ink-grid.js"]: shutil.copy(IT / f, d / f)
    for f in ["props.js", "kitshim.js", "widgets.js", "modes.js", "media_plan.js", "engine.js", "spec.js", "gsap.min.js"]: shutil.copy(H / f, d / f)
    shutil.copy(IT / "assets/patrickhand.ttf", d / "assets/patrickhand.ttf"); shutil.copy(IT / "assets/OFL.txt", d / "assets/OFL.txt")
    ilus, ad = {}, d / "assets/ilus"
    if ad.exists(): shutil.rmtree(ad)
    for nm in sorted(used):
        f = lib[nm]; ad.mkdir(parents=True, exist_ok=True); dst = ad / f.name; iw, ih = ill_size(f)
        if f.suffix.lower() == ".png" and max(iw, ih) > ILL_MAX:
            k = ILL_MAX / max(iw, ih); iw, ih = round(iw * k), round(ih * k)
            subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(f), "-vf", f"scale={iw}:{ih}:flags=lanczos", "-pix_fmt", "rgba", str(dst)], check=True)
        else: shutil.copy(f, dst)
        ilus[nm] = {"src": f"assets/ilus/{f.name}", "w": iw, "h": ih}
    (d / "ilus.js").write_text("window.ILUS=" + json.dumps(ilus, ensure_ascii=False) + ";", encoding="utf-8")
    (d / "sent.js").write_text("window.SENT=" + json.dumps([[round(s["start"], 3), round(s["end"], 3)] for s in SENT]) + ";", encoding="utf-8")
    w = [dict(x, startMs=int(x["startMs"] - a * 1000), endMs=int(x["endMs"] - a * 1000)) for x in words if a * 1000 - 20 <= x["startMs"] <= b * 1000 + 20]
    data = {"a": a, "b": b, "anchors": an, "words": w}
    md = media_part(d)
    html = tpl.replace("<!--__VIDEOS__-->", videos_html(md, a, b)).replace("/*__GRIDCSS__*/", grid_css).replace("__DUR__", f"{b - a:.3f}").replace("__DATA__", json.dumps(data, ensure_ascii=False))
    (d / "index.html").write_text(html, encoding="utf-8")
    print(name, round(a, 2), "->", round(b, 2), "dur", round(b - a, 2), "s, words", len(w), "ilustraciones", len(ilus), "medios", len(md), "clips", html.count("<video "))
