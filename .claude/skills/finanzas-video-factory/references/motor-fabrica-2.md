# Motor Fábrica 2.0: cómo funciona (implementado el 2026-10-12)

La plantilla `projects/fondos-indexados/film2d/engine.js` lleva la marca `FABRICA_2.1` (2.0 + variación de zooms). `fabrica_video.py` copia el motor a cualquier proyecto que no la tenga. Lee esto solo si vas a tocar el motor o si `cam_check.cjs` falla y necesitas entender por qué.

## Fondo 2.5D: `ink-theater/ink-grid.js`
`film2d/build.py` copia este archivo en cada build.
- Las líneas de la cuadrícula (`.tg-far`, `.tg-near`, `.tg-pulse`) son degradados simétricos de bordes suaves: alfa máximo en el borde de la celda y 0 a 3-4 px. Se leen como desenfocadas sin usar `filter`.
- El paneo lento con parallax (capa lejana a 14 px/s, cercana a 34 px/s) no cambió.
- **Prohibido** `filter: blur()` o `backdrop-filter` sobre capas a pantalla completa: se repintan en cada fotograma y el render con 1 hilo se queda sin RAM.
- El primer plano no se toca: Stickman, ventanas, chips y subtítulos siguen nítidos.

## Cámara: `engine.js`, objeto `CAM` + `E.camera()`
1. **Tomas de ventana** (`E.shots`): paneo y zoom hacia la ventana en cada corte, ahora más suave (`power2.inOut`, 0.95 s).
2. **Zoom al Stickman dentro de cada tramo estático:** cada escena con personaje registra un `E.spots` (sus poses y los tiempos de sus viñetas). `pickSpot` busca dentro del tramo:
   - primero un **cambio de pose** que deje ≥1.75 s libres antes de la siguiente viñeta;
   - si el tramo dura más de `holdMax` (5 s) y no hay pose que sirva, un **hueco entre viñetas**, preferiblemente ~3 s después de empezar el tramo.

   La cámara entra en 0.55 s (`power3.inOut`), se queda hasta 1.3 s y vuelve exactamente al encuadre anterior antes de que caiga la siguiente viñeta. Ninguna viñeta aparece mientras la cámara está sobre el Stickman.
3. **Encuadre del zoom** (`charShot`), relativo al plano actual:
   - **Normal:** ×1.10 (o ×1.08 / ×1.06); el Stickman se desliza un 30 % hacia el centro; el borde inferior queda fijo; ventanas y cabeza enteras en cuadro.
   - **Reacción** (cuando la ventana ya llena el cuadro a 1.14 y el Stickman está en el borde): ×1.06 / ×1.04; la cabeza va al 25 % del ancho; la ventana puede salirse **solo lo que mide su relleno interno (5 %)**, así que el texto nunca se corta.
   - Si nada encaja, no hay zoom en ese momento.
4. **Variación orgánica** (`FABRICA_2.1`): cada acercamiento varía ligeramente su escala (±0.03 sobre el factor), cuánto se centra el Stickman (±10 %) y su duración (±4 %). La variación es pseudoaleatoria pero **determinista** (`vary(t, canal)`, sembrada por el instante del zoom), así que auditoría, capturas y render ven la misma cámara; nunca uses `Math.random`. La duración no puede pasar de ~0.575 s: más larga, se solaparía con el regreso.
5. **Deriva:** lo que siga estático más de 5 s recibe un empuje lento ×1.025 con 8 px hacia el Stickman y el borde inferior fijo.

Estos parámetros viven en `CAM` (`charPunch`, `charCenter`, `loosePunch`, `looseX`, `looseCrop`, `varyPunch`, `varyCenter`, `varyDur`, `charGap`, `charHold`, `holdMax`, `drift`, `driftX`). Ajústalos ahí, no con parches en `spec.js`.

## Verificación automática
`fabrica_video.py` (etapa 4) corre `node cam_check.cjs fN 0.2` en cada parte, además de `audit_dyn.cjs` y `chk_items.cjs`. El chequeo recorre el video cada 0.2 s y **falla** si hay:
- una ventana visible fuera de cuadro o encima de los subtítulos fuera de un zoom al Stickman;
- un tramo estático de más de 5 s;
- errores de página.

Los recortes durante un zoom se informan aparte (`recorte_en_zoom`) y no hacen fallar el chequeo: el borde de la ventana sale un máximo del ~5 % de su ancho. Con `--list` muestra todos los movimientos (`win`, `char`, `back`, `drift`) con sus tiempos, que es lo primero que hay que mirar si algo se ve raro.

Referencia en `riqueza-generacional` (2026-10-12): 33 zooms al Stickman en 201 s, 3 derivas, 0 tramos estáticos de más de 5 s, 0 ventanas fuera de cuadro, recorte máximo durante el zoom 4.1 % del ancho, auditoría 0 issues.


## FABRICA_3 (modos de escena)
- `film2d/modes.js` dibuja Graph / Breakdown / Maze en un SVG de 1700 x 760 (el área de escena sobre los subtítulos), clase `flat` (sin el filtro boil). Brillos: degradados radiales; cero `filter: blur` / `backdrop-filter`.
- Contadores: GSAP con una función setter (no `onUpdate`), para que el número sea correcto en cada fotograma buscado por el render.
- Transformaciones de SVG que giran o escalan alrededor de un punto: tween de atributo (`attr: { transform: "rotate(a cx cy)" }`), no `svgOrigin` en varios tweens del mismo elemento (con eso los anillos se iban de lugar).
- Cámara: una escena de modo es un plano general (`r: null`); el planificador le pone la deriva lenta si dura más de 5 s. El cameo no recibe zoom.
- Stick-Action: el personaje va dentro de un `<g>` que se voltea con `transform` para mirar hacia donde camina; sin zoom mientras entra o sale.

## FABRICA_4.1 (ventanas de apoyo automáticas)
- `scripts/buscar_medios.py <proyecto>` (paso 2a) lee `medios.json` y deja en `assets/media/` el `<nombre>.jpg` o el `<nombre>.mp4` (H.264, 1280 px, sin audio), junto con `CREDITOS.json`. Todas las descargas piden un rango de bytes, porque sin rango Wikimedia responde 429 a los clientes automáticos. Los 429 y 5xx se reintentan. Cualquier otro error pasa a la siguiente fuente. El script nunca termina con error.
- `MEDIA_PLAN.resolve(SCENES, has)` (`media_plan.js`, marca `MEDIA_V2`) se aplica igual en el motor, en `build.py` (etiquetas `<video>`) y en `sfx_sync.py`. Una ventana sin medios pasa a ser su `alt`; un pop sin medio desaparece. Las claves de las ventanas usan el nombre del medio (`v<escena>_p_<src>`), así que no cambian cuando se quita otro medio.
- Los pops se colocan en `E.media`. `E.occ[escena]` guarda las cajas de ventanas, textos gigantes, items sueltos y el Stickman, agrandadas ×1.15 desde el centro (más 28 px) para cubrir el zoom de la cámara. Se prueban 4 esquinas y 3 tamaños; si nada cabe, el pop va a `__filmDropped` y `audit_dyn` lo lista como `POPS_DROPPED`.
- La fábrica guarda en `hyperframes/pops_off.json` los pops descartados por el motor o con choque en `audit_dyn`. Después repite `sfx_sync` y el build, que pasa la lista al motor como `window.POPS_OFF`, y vuelve a auditar (hasta 3 veces).

