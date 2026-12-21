"""FABRICA_4.1: busca y baja las fotos y clips de apoyo de un video (ventanas flotantes) sin detener nunca la produccion.

    python scripts/buscar_medios.py <proyecto>

Lee projects/<proyecto>/medios.json (lo escribe Claude junto con spec.js):
    {"medios": [
      {"nombre": "gancho_cajero", "tipo": "clip", "busca": ["atm cash withdrawal", "cash machine"], "dur": 3.5},
      {"nombre": "billetes", "tipo": "foto", "busca": ["mexican pesos bills", "money bills"]},
      {"nombre": "buffett", "tipo": "foto", "clase": "persona", "busca": "Warren Buffett"},
      {"nombre": "gta_ciudad", "tipo": "clip", "oficial": "Tráiler oficial · Rockstar Games"}
    ]}
  - tipo "foto": Pexels -> Unsplash -> Wikimedia Commons -> Pixabay. clase "persona" o "logo": solo Wikimedia Commons
    (personas reales y marcas no salen en bancos de stock, y nunca se generan con IA).
  - tipo "clip" (2 a 4 s, mudo): Pexels Videos -> Pixabay Videos -> Wikimedia Commons (sin clave), recortado a "dur" s (3.5 por defecto), sin audio, 1280 px.
  - "oficial": material que el usuario o Claude ya puso a mano en assets/media/ (p. ej. un trailer oficial); no se busca, solo
    se registra su credito.
  - "busca" puede ser una lista: cada busqueda se prueba en todas las fuentes antes de pasar a la siguiente, mas general.
Si una fuente falla (403, sin clave, sin resultados, licencia no permitida) pasa a la siguiente; si ninguna sirve, el medio
queda sin bajar y el motor usa la escena de respaldo (alt) o quita esa ventana. Un archivo que ya existe no se vuelve a bajar.
Escribe assets/media/<nombre>.jpg|.mp4 y assets/media/CREDITOS.json (fuente, autor, licencia, enlace) para la descripcion."""
import json, re, subprocess, sys, tempfile, time
from pathlib import Path

import requests

REPO = Path(__file__).resolve().parents[1]
UA = {"User-Agent": "OpenMontageMediaFetcher/1.0 (educational video tool)"}
FOTO = ["pexels", "unsplash", "wikimedia", "pixabay"]
REAL = ["wikimedia"]                                   # personas reales y logos
CLIP = ["pexels_video", "pixabay_video", "wikimedia_video"]
MIN_W = 1000                                          # px: una foto mas chica se ve borrosa en la ventana grande
LIC_OK = re.compile(r"^(cc0|cc[- ]by(-sa)?[- ]?[\d.]*|public domain|pd\b|pd-)", re.I)
LIC_NO = re.compile(r"\b(nc|nd)\b|non-?commercial|no ?deriv|fair use", re.I)


def claves():
    env = {}
    f = REPO / ".env"
    if f.exists():
        for line in f.read_text(encoding="utf-8", errors="ignore").splitlines():
            m = re.match(r"\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$", line)
            if m: env[m.group(1)] = m.group(2).strip().strip('"').strip("'")
    return env


def get(url, **kw):
    """GET con reintento si el servidor pide esperar (429 / 5xx); 401 / 403 / 404 fallan de inmediato y se pasa a la siguiente fuente."""
    for intento in range(3):
        try: r = requests.get(url, timeout=30, **kw)
        except requests.RequestException as e:
            if intento == 2: raise RuntimeError(f"red: {type(e).__name__}")
            time.sleep(3); continue
        if r.status_code == 200: return r
        if r.status_code in (429, 500, 502, 503, 504) and intento < 2: time.sleep((4, 10)[intento]); continue
        raise RuntimeError(f"HTTP {r.status_code}")


def wm_query(params):
    """API de Wikimedia Commons; una respuesta sin 'query' (pasa a veces) se repite una vez."""
    for intento in range(2):
        j = get("https://commons.wikimedia.org/w/api.php", headers=UA, params=params).json()
        if "query" in j or intento: return j
        time.sleep(2)


def limpio(html):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html or "")).strip()


# ---------- fuentes: cada una devuelve (url_de_descarga, credito) o lanza una excepcion ----------
def pexels(q, K):
    if not K.get("PEXELS_API_KEY"): raise RuntimeError("sin PEXELS_API_KEY")
    j = get("https://api.pexels.com/v1/search", headers={"Authorization": K["PEXELS_API_KEY"]},
            params={"query": q, "per_page": 8, "orientation": "landscape"}).json()
    for p in j.get("photos", []):
        if p.get("width", 0) >= MIN_W:
            return p["src"].get("large2x") or p["src"]["original"], {"fuente": "Pexels", "autor": p.get("photographer", ""), "licencia": "Pexels License", "url": p.get("url", "")}
    raise RuntimeError("sin resultados")


def unsplash(q, K):
    if not K.get("UNSPLASH_ACCESS_KEY"): raise RuntimeError("sin UNSPLASH_ACCESS_KEY")
    h = {"Authorization": "Client-ID " + K["UNSPLASH_ACCESS_KEY"]}
    j = get("https://api.unsplash.com/search/photos", headers=h, params={"query": q, "per_page": 8, "orientation": "landscape", "content_filter": "high"}).json()
    for p in j.get("results", []):
        if p.get("width", 0) >= MIN_W:
            try: requests.get(p["links"]["download_location"], headers=h, timeout=15)   # lo pide la guia de la API de Unsplash
            except Exception: pass
            return p["urls"]["regular"], {"fuente": "Unsplash", "autor": p.get("user", {}).get("name", ""), "licencia": "Unsplash License", "url": p.get("links", {}).get("html", "")}
    raise RuntimeError("sin resultados")


def wikimedia(q, K):
    j = wm_query({
        "action": "query", "format": "json", "generator": "search", "gsrsearch": f"{q} filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 10,
        "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata", "iiurlwidth": 1600})
    pages = sorted(j.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]; md = ii.get("extmetadata", {})
        lic = limpio(md.get("LicenseShortName", {}).get("value", ""))
        if ii.get("mime") not in ("image/jpeg", "image/png", "image/webp") or ii.get("width", 0) < 600: continue
        if ii.get("width", 0) < 1.2 * ii.get("height", 1): continue          # horizontal, como las demas fuentes (la ventana es 16:9)
        if not LIC_OK.search(lic) or LIC_NO.search(lic): continue
        autor = limpio(md.get("Artist", {}).get("value", "")) or "autor desconocido"
        return ii.get("thumburl") or ii["url"], {"fuente": "Wikimedia Commons", "autor": autor[:80], "licencia": lic, "url": ii.get("descriptionurl", "")}
    raise RuntimeError("sin resultados con licencia libre")


def pixabay(q, K):
    if not K.get("PIXABAY_API_KEY"): raise RuntimeError("sin PIXABAY_API_KEY")
    j = get("https://pixabay.com/api/", params={"key": K["PIXABAY_API_KEY"], "q": q[:100], "image_type": "photo", "orientation": "horizontal", "per_page": 10, "safesearch": "true"}).json()
    for p in j.get("hits", []):
        if p.get("imageWidth", 0) >= MIN_W:
            return p["largeImageURL"], {"fuente": "Pixabay", "autor": p.get("user", ""), "licencia": "Pixabay Content License", "url": p.get("pageURL", "")}
    raise RuntimeError("sin resultados")


def pexels_video(q, K, dur):
    if not K.get("PEXELS_API_KEY"): raise RuntimeError("sin PEXELS_API_KEY")
    j = get("https://api.pexels.com/videos/search", headers={"Authorization": K["PEXELS_API_KEY"]},
            params={"query": q, "per_page": 8, "orientation": "landscape"}).json()
    for v in j.get("videos", []):
        if v.get("duration", 0) < dur + 0.5: continue
        fs = sorted((f for f in v.get("video_files", []) if f.get("file_type") == "video/mp4" and 960 <= (f.get("width") or 0) <= 1920), key=lambda f: f["width"])
        if fs:
            return fs[0]["link"], {"fuente": "Pexels", "autor": v.get("user", {}).get("name", ""), "licencia": "Pexels License", "url": v.get("url", ""), "_total": v.get("duration", 0)}
    raise RuntimeError("sin resultados")


def pixabay_video(q, K, dur):
    if not K.get("PIXABAY_API_KEY"): raise RuntimeError("sin PIXABAY_API_KEY")
    j = get("https://pixabay.com/api/videos/", params={"key": K["PIXABAY_API_KEY"], "q": q[:100], "per_page": 10, "safesearch": "true"}).json()
    for v in j.get("hits", []):
        if v.get("duration", 0) < dur + 0.5: continue
        f = v.get("videos", {}).get("medium") or v.get("videos", {}).get("large") or {}
        if f.get("url") and (f.get("width") or 0) >= 960:
            return f["url"], {"fuente": "Pixabay", "autor": v.get("user", ""), "licencia": "Pixabay Content License", "url": v.get("pageURL", ""), "_total": v.get("duration", 0)}
    raise RuntimeError("sin resultados")


def wikimedia_video(q, K, dur):
    j = wm_query({
        "action": "query", "format": "json", "generator": "search", "gsrsearch": f"{q} filetype:video", "gsrnamespace": 6, "gsrlimit": 10,
        "prop": "videoinfo", "viprop": "url|size|mime|extmetadata|derivatives"})
    pages = sorted(j.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        vi = (p.get("videoinfo") or [{}])[0]; md = vi.get("extmetadata", {})
        lic = limpio(md.get("LicenseShortName", {}).get("value", ""))
        if not LIC_OK.search(lic) or LIC_NO.search(lic): continue
        if float(vi.get("duration") or 0) < dur + 0.5 or (vi.get("width") or 0) < 854: continue
        ders = sorted((d for d in vi.get("derivatives", []) if d.get("type", "").startswith("video/webm") and 480 <= (d.get("height") or 0) <= 1080),
                      key=lambda d: -d.get("height", 0))
        url = ders[0]["src"] if ders else vi.get("url") if (vi.get("width") or 0) <= 1920 else None
        if not url: continue
        autor = limpio(md.get("Artist", {}).get("value", "")) or "autor desconocido"
        bw = (ders[0].get("bandwidth") if ders else 0) or int(vi.get("size", 0) * 8 / max(1.0, float(vi.get("duration") or 1)))
        return url, {"fuente": "Wikimedia Commons", "autor": autor[:80], "licencia": lic, "url": vi.get("descriptionurl", ""),
                     "_total": float(vi.get("duration") or 0), "_bw": bw}
    raise RuntimeError("sin resultados con licencia libre")


def aplanar(src):
    """Fotos con transparencia (PNG/WebP recortados): ffmpeg las pasa a JPG con manchas de color donde habia alfa.
    Se aplanan sobre blanco con Pillow antes de convertir; si Pillow falla, se deja el archivo como estaba."""
    try:
        from PIL import Image
        im = Image.open(src)
        if im.mode in ("RGBA", "LA", "PA") or (im.mode == "P" and "transparency" in im.info):
            im = im.convert("RGBA"); fondo = Image.new("RGB", im.size, (255, 255, 255)); fondo.paste(im, mask=im.getchannel("A"))
            dst = src.with_name(src.name + "_plano.png"); fondo.save(dst); return dst
    except Exception:
        pass
    return src


FUENTES = {"wikimedia_video": wikimedia_video, "pexels": pexels, "unsplash": unsplash, "wikimedia": wikimedia, "pixabay": pixabay, "pexels_video": pexels_video, "pixabay_video": pixabay_video}


def bajar(url, dst, max_bytes=None):
    """Descarga en una sola peticion (con un reintento si el servidor pide esperar: 429 / 503). max_bytes corta la descarga: para un
    webm basta el principio del archivo que cubre el tramo que se usa."""
    for intento in range(3):
        h = {**UA, "Range": f"bytes=0-{(max_bytes or 80_000_000) - 1}"}    # sin rango, Wikimedia responde 429 a los clientes automaticos
        with requests.get(url, headers=h, timeout=90, stream=True) as r:
            if r.status_code in (429, 503) and intento < 2: time.sleep(max((5, 15)[intento], min(30, int(r.headers.get("retry-after") or 0)))); continue
            if r.status_code not in (200, 206): raise RuntimeError(f"descarga HTTP {r.status_code}")
            n = 0
            with open(dst, "wb") as f:
                for ch in r.iter_content(1 << 16):
                    f.write(ch); n += len(ch)
                    if max_bytes and n >= max_bytes: break
            break
    if not dst.exists() or dst.stat().st_size < 10_000: raise RuntimeError("archivo vacio o muy chico")


def ff(*a):
    r = subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *map(str, a)], capture_output=True, text=True, timeout=240)
    if r.returncode: raise RuntimeError("ffmpeg: " + r.stderr.strip()[-200:])


def duracion(f):                                     # del flujo de video (un archivo sin video da 0)
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=duration,width", "-of", "csv=p=0", str(f)], capture_output=True, text=True)
    try: w, d = r.stdout.strip().splitlines()[0].split(",")[:2]; return float(d) if int(w) > 0 else 0.0
    except Exception: return 0.0


def conseguir(m, MED, K, tmp):
    nombre, tipo = m["nombre"], m.get("tipo", "foto")
    if m.get("oficial"):
        f = next((x for x in MED.glob(nombre + ".*") if x.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".mp4")), None)
        if not f: raise RuntimeError("material oficial no encontrado en assets/media (se pone a mano)")
        return {"fuente": "oficial", "autor": m["oficial"], "licencia": "uso breve como comentario", "url": m.get("url", "")}
    qs = m.get("busca") or []
    qs = [qs] if isinstance(qs, str) else qs
    orden = m.get("fuentes") or (CLIP if tipo == "clip" else REAL if m.get("clase") in ("persona", "logo") else FOTO)
    dur = max(2.0, min(4.0, float(m.get("dur", 3.5))))
    fallos = []
    for q in qs:
        for fu in orden:
            try:
                if tipo == "clip":
                    url, cred = FUENTES[fu](q, K, dur)
                    tot, bw = float(cred.pop("_total", 0) or 0), int(cred.pop("_bw", 0) or 0)
                    ss = max(0.0, min(max(1.0, tot * 0.25), 20.0, tot - dur - 0.2)) if tot else 0.0
                    src = tmp / f"{nombre}_src.vid"           # webm largo: solo el principio que cubre el tramo; mp4 de stock: entero
                    bajar(url, src, int(bw / 8 * (ss + dur + 4) * 1.6) + 2_000_000 if bw else None)
                    ff("-ss", f"{ss:.2f}", "-t", f"{dur:.2f}", "-i", src, "-map", "0:v:0", "-an", "-sn", "-dn", "-vf", "scale=1280:-2:flags=lanczos,fps=30", "-c:v", "libx264",
                       "-preset", "medium", "-crf", "21", "-pix_fmt", "yuv420p", "-g", "15", "-movflags", "+faststart", MED / f"{nombre}.mp4")
                    if duracion(MED / f"{nombre}.mp4") < 1.9: raise RuntimeError("clip demasiado corto")
                else:
                    url, cred = FUENTES[fu](q, K)
                    src = tmp / f"{nombre}_src"; bajar(url, src)
                    src = aplanar(src)
                    ff("-i", src, "-vf", "scale='min(1600,iw)':-2:flags=lanczos", "-q:v", "3", MED / f"{nombre}.jpg")
                cred["busqueda"] = q
                return cred
            except Exception as e:
                fallos.append(f"{fu} '{q}': {e}"); time.sleep(0.3)
                for ext in (".jpg", ".mp4"):
                    x = MED / (nombre + ext)
                    if x.exists() and not m.get("_tenia_" + ext): x.unlink()
    raise RuntimeError("; ".join(fallos[-4:]) or "sin busquedas")


def main():
    if len(sys.argv) < 2: sys.exit("uso: python scripts/buscar_medios.py <proyecto>")
    P = REPO / "projects" / sys.argv[1]
    spec = P / "medios.json"
    if not spec.exists(): print("  sin medios.json: video sin ventanas de apoyo"); return
    lista = json.loads(spec.read_text(encoding="utf-8")).get("medios", [])
    MED = P / "assets/media"; MED.mkdir(parents=True, exist_ok=True)
    cf = MED / "CREDITOS.json"; cred = json.loads(cf.read_text(encoding="utf-8")) if cf.exists() else {}
    K = claves(); ok = falta = 0
    with tempfile.TemporaryDirectory() as td:
        for m in lista:
            nombre = m.get("nombre")
            if not nombre: continue
            ya = [x for x in MED.glob(nombre + ".*") if x.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp", ".mp4")]
            if ya and nombre in cred:
                print(f"  {nombre}: ya estaba ({cred[nombre]['fuente']})"); ok += 1; continue
            for ext in (".jpg", ".mp4"): m["_tenia_" + ext] = (MED / (nombre + ext)).exists()
            try:
                cred[nombre] = conseguir(m, MED, K, Path(td)); ok += 1
                print(f"  {nombre}: {cred[nombre]['fuente']} - {cred[nombre]['autor']} ({cred[nombre]['licencia']})")
            except Exception as e:
                falta += 1; cred.pop(nombre, None)
                for ext in (".jpg", ".mp4"):                     # restos de un intento fallido (nunca un archivo que ya estaba)
                    x = MED / (nombre + ext)
                    if x.exists() and x not in ya: x.unlink()
                print(f"  {nombre}: SIN MEDIO, se usa la escena de respaldo o se quita la ventana ({e})")
    cf.write_text(json.dumps(cred, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"  medios: {ok} listos, {falta} sin conseguir")


if __name__ == "__main__":
    try: main()
    except Exception as e: print(f"  buscar_medios fallo ({e}): el video sigue sin las ventanas que falten")   # nunca detiene la fabrica
