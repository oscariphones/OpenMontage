---
name: finanzas-video-factory
description: Convierte una transcripción (de YouTube, de El Cazador o de transcripciones_pendientes/) en un video 2D de finanzas en español con estilo Fábrica 2.0: guion propio, escenas spec.js con Stickman, voz clonada Chatterbox, fondo 2.5D, cámara dinámica, efectos de sonido sincronizados, render local con fabrica_video.py y subida privada a YouTube. Úsala siempre que el usuario pida "haz un video con esta transcripción", "procesa la siguiente transcripción pendiente", "otro video de finanzas", "corre la fábrica", o mencione guion_*.txt, spec.js, fabrica_video.py o un tema de finanzas personales para el canal (deuda, ahorro, inversión, interés compuesto, riqueza, negocio), aunque no diga "fábrica".
---

# Fábrica de videos de finanzas (Fábrica 2.0)

Convierte una transcripción en un video publicado en privado. El reparto de trabajo es la regla central del flujo y la decidió el usuario: **Claude hace todo lo creativo** (guion, escenas, metadatos) y **`fabrica_video.py` solo ensambla** (voz, efectos, build, auditoría, render, mezcla, unión y subida). Nunca le pidas al usuario que escriba el guion o las escenas, y no esperes confirmación entre pasos: corre el flujo completo y al final reporta.

`REGLAS_VIDEO.md` (raíz del repo) tiene los detalles de la voz y la mezcla, y lo que se aprendió de errores pasados. Léelo una vez por sesión antes de empezar. Esta skill añade las reglas visuales y de sonido de Fábrica 2.0, que tienen prioridad donde choquen con él.

## Restricciones del equipo (por qué el flujo es lento a propósito)

- La RAM es baja: **nunca** lances renders, voz u otros procesos pesados en paralelo. `fabrica_video.py` ya renderiza una parte a la vez con 1 hilo y espera RAM libre. No lo "aceleres".
- La voz clonada corre en CPU (≈2-3 veces la duración del audio). Lánzala en segundo plano y no la vigiles en bucle.
- No hagas commit ni push por iniciativa propia. Si el usuario lo pide, `projects/` está en .gitignore: añade con `-f` solo las fuentes (guion, voice.py, film2d/spec.js, medios.json, metadatos_brief.json); nunca renders, audio ni `assets/media/` (fotos y clips de terceros).

## Flujo

### 0. Fuente y proyecto
Toma la transcripción indicada o la más antigua de `transcripciones_pendientes/` (el link va en la primera línea). Elige un nombre de proyecto corto en kebab-case (`projects/<proyecto>/`). Si ya existe un proyecto con ese tema, pregunta antes de pisarlo: es lo único que justifica interrumpir.

### 1. Guion → `projects/<proyecto>/guion_<tema>.txt`
- Extrae **ideas**, no traduzcas ni copies frases. El guion es nuevo, en español neutro y enérgico, de ~3-4 min (≈35-40 frases con la voz clonada).
- **Corrige las cifras.** Las transcripciones automáticas deforman los números ("0.2 %" que en realidad era 0.02 %). Comprueba que cada cifra sea coherente y no inventes datos: si algo es dudoso, dilo en genérico.
- Formato: cabecera `FUENTE:` y `FORMATO:`, luego secciones `## NOMBRE` con **una frase por línea**.
- **Gancho de 15 s:** cero saludos y nada de "en este video te voy a explicar". Empieza clavando el dolor del espectador o con una afirmación polémica. La primera ventana de texto aparece después del gancho.
- **Que cualquier persona lo entienda (objetivo de todos los videos, decisión del usuario 2026-10-21):** escribe para alguien sin ninguna formación financiera. Palabras de todos los días, frases cortas, un solo concepto por frase. Cada término técnico (deducible, ISR, CAT...) se explica con palabras simples la primera vez que aparece, idealmente con una comparación cotidiana (escalera, cubetas, alcancía) y un ejemplo con pesos redondos. Nada de siglas sin decir qué son ni de jerga de contador. Si dudas, elige la versión más sencilla aunque sea menos precisa, siempre que no sea falsa. Lo mismo vale para los chips de `spec.js`: palabras simples, no tecnicismos.
- **Recordatorio de suscripción (obligatorio desde 2026-10-21, decisión del usuario):** justo después de presentar de qué trata el video y **antes** de la explicación, el video se interrumpe con una sección `## SUSCRÍBETE` de 1-3 frases que motiven a suscribirse (qué gana el espectador: "si esto te sirve, suscríbete, cada semana te explico el dinero sin rodeos..."), y luego retoma con algo como "ahora sí, vamos a lo importante". Debe ser la 2.ª o 3.ª sección (normalmente GANCHO → presentación del tema → SUSCRÍBETE). Varía la redacción en cada video para que no suene a plantilla y conéctala con el tema. `fabrica_video.py` se detiene si falta. En `spec.js` esa escena lleva un cambio de pose festivo (`point` → `cheer`), un `big("SUSCRÍBETE", "red", t, { x: "stamp" })` y un chip como `c("activa la campanita", "orange", t)`. El capítulo de esa sección en el brief puede llamarse "Suscríbete".
- Cierra con la aclaración "contenido educativo, no asesoría financiera" (y "el promedio histórico no es promesa" si hay rendimientos) y una llamada a la acción.

### 2. Brief de metadatos → `projects/<proyecto>/metadatos_brief.json`
Sigue la estructura de un brief existente (por ejemplo `projects/riqueza-generacional/metadatos_brief.json`):
- 3 títulos de contraste o clickbait (≤70 caracteres ideal), `titulo_elegido`, descripción, 5 hashtags y etiquetas.
- `capitulos`, con una clave por cada `## SECCION` del guion.
- `miniatura`: solo `expresion`, `postura`, `objeto` (objeto secundario según el tema) y `texto` (2-3 líneas, ≤7 palabras). El estilo del Prompt Maestro es inamovible y lo pone el script.

### 3. Escenas → `projects/<proyecto>/film2d/spec.js` y medios → `projects/<proyecto>/medios.json`
Lee `references/spec-guia.md`: tiene la sintaxis, las poses, los widgets y una escena de ejemplo. Escribe en el mismo paso las 2 a 4 ventanas de apoyo y su `medios.json` (sección FABRICA_4.1, abajo). `spec.js` usa índices de frase `S(k)`, no segundos, así que puedes escribirlo antes de tener la voz. Diseña con las reglas de Fábrica 2.0 (abajo) en mente: casi todo el dinamismo sale de cómo escribes `spec.js`.

### 4. Motor Fábrica 2.0
El fondo 2.5D y la cámara dinámica ya los hace el motor (marca `FABRICA_2.1`), y `fabrica_video.py` lo copia a cada proyecto. No hace falta tocarlo. Solo lee `references/motor-fabrica-2.md` si `cam_check.cjs` falla o si vas a ajustar la cámara.

### 5. Ensamblar
```
python fabrica_video.py <proyecto>
```
Lánzalo en segundo plano y guarda el log en `projects/<proyecto>/fabrica.log`. Las etapas son: plantilla → voz → **medios de las ventanas (2a)** → **efectos (2b)** → build → auditoría → render → mezcla → unión → metadatos y subida privada. El script se detiene si la auditoría no da 0 problemas o si la mezcla queda fuera de -14 LUFS / TP ≤ -2 dBTP.
- Si la auditoría falla: corrige `spec.js` (solapes, filas de más, elementos fuera de su escena) y vuelve a correr. Las etapas hechas se saltan solas.
- Si cambian el guion o la voz: borra `assets/audio/sentences/` y corre con `--force`.
- Para probar solo el audio: `--prueba-audio 30`. Para revisar sin render: `--sin-render`.
- Si la voz falla al cargar el modelo con `The paging file is too small` (error 1455), es falta de memoria en ese momento, no un error del guion. Comprueba que no quede nada pesado tuyo corriendo (capturas, auditorías) y reintenta una vez. Si vuelve a fallar, pide al usuario que cierre programas como Chrome.
- Si Pixabay responde `HTTP Error 403` al bajar la música, copia `assets/music/lofi.mp3` y `CREDITOS.txt` de otro proyecto reciente (misma búsqueda por defecto, licencia libre) y vuelve a correr la fábrica; las etapas hechas se saltan solas. Menciónalo en el reporte.

### 6. Verificación y reporte
Antes de dar el video por bueno:
- La auditoría dio 0 issues en todas las partes.
- Capturas (`npx hyperframes snapshot . --at <t>` dentro de `projects/<p>/hyperframes/fN`) de al menos 3 momentos: un cambio de pose (antes, a mitad y después del zoom), una ventana llena y el gancho con su ventana de apoyo.
- `assets/audio/sfx_events.json` tiene swish y clicks en número razonable (más o menos uno por pose y uno por viñeta).
- La duración de `renders/final.mp4` coincide con la locución.

En el reporte di qué verificaste y qué no. Normalmente no viste el video entero en movimiento ni escuchaste la mezcla completa, y los tiempos de las palabras de los subtítulos son proporcionales, no medidos. Al terminar, mueve la transcripción usada fuera de `transcripciones_pendientes/` solo si el usuario ya lo hace así; si no, menciónalo.

## FABRICA_3: formatos que alternan (retención, decisión del usuario 2026-11-12)

Las escenas ya no son siempre el personaje a la izquierda con una ventana a la derecha. `spec.js` alterna 4 formatos (sintaxis y ejemplos en `references/spec-guia.md`, sección FABRICA_3):
1. **Graph**: gráfica de línea a pantalla completa con un contador que sube o baja con las cifras del guion.
2. **Breakdown**: desglose con líneas conectoras y etiquetas `01`, `02`, `03` que revelan las partes ocultas de una deuda, un impuesto o un negocio.
3. **Minimalist-Maze**: laberinto, anillos que se cierran o red de nodos con puntos brillantes para representar la trampa.
4. **Stick-Action**: el personaje solo, entrando o saliendo caminando, con poses de tensión (`shock`, `facepalm`, `stop`), **siempre acompañado de un texto gigante** (`punch`: 1 a 3 palabras clave o una cifra grande) en el espacio libre, y que dura **máximo 1 o 2 frases cortas de transición**. También puede aparecer como cameo en una esquina de los otros modos.

Cada video usa los 4 formatos y nunca más de 2 escenas clásicas seguidas. El motor lo pone `fabrica_video.py` desde la plantilla (marca `FABRICA_3`); los brillos son degradados radiales, nunca filtros de desenfoque (RAM del render). Las tres auditorías (`chk_items`, `audit_dyn`, `cam_check`) revisan también los modos.

## FABRICA_4.1: ventanas de apoyo automáticas (todos los videos, decisión del usuario 2026-12-18)

Cada video lleva fotos o clips reales en ventanas flotantes, para que el espectador vea a qué cosa, lugar o persona se refiere la voz. Claude solo las declara; el resto es automático y nunca detiene la producción. La sintaxis y un ejemplo están en `references/spec-guia.md`, sección FABRICA_4.1.
1. **De 2 a 4 ventanas por video:** una escena `ventana` obligatoria en los primeros 25 s (el gancho) y 1 a 3 más en los cambios de tema a mitad del video. Los pops de esquina son un extra opcional que el motor descarta si no hay hueco.
2. **Fotos reales primero** (zoom sutil) para objetos, logos y escenarios. Los clips mudos de 2 a 4 s se usan solo en el gancho o el momento clave, máximo 2 por video, para que el render siga rápido: las partes con clip se renderizan en tramos de 20 s.
3. **Nunca se detiene por un medio.** `scripts/buscar_medios.py` (paso 2a) prueba en orden Pexels → Unsplash → Wikimedia Commons → Pixabay para fotos, y Pexels → Pixabay → Wikimedia Commons para clips. Si una fuente falla (403, 401, 429, sin clave o sin resultados), pasa a la siguiente. Si ninguna sirve, la escena usa su respaldo `alt` y la ventana se omite.
4. **Auditoría de colisiones siempre activa:** `audit_dyn` revisa que ninguna ventana tape al personaje, el texto gigante, las gráficas ni los subtítulos. Un pop que choca se quita solo (`hyperframes/pops_off.json`) y se reconstruye; cualquier otro choque detiene la fábrica.

Los créditos quedan en `assets/media/CREDITOS.json`, en la barra de cada ventana y en la descripción de YouTube. En el reporte, di qué ventanas salieron con medio y cuáles usaron su respaldo; la salida del paso `[2a]` en `fabrica.log` lo dice.

Mientras `PEXELS_API_KEY`, `PIXABAY_API_KEY` y `UNSPLASH_ACCESS_KEY` estén vacías en `.env`, todo sale de Wikimedia Commons, que no pide clave. Funciona, pero hay menos variedad. Si el usuario agrega esas claves, se usan solas, sin tocar código.

## Reglas Fábrica 2.0

Estas tres reglas son obligatorias en cada video. Cada una tiene una parte que hace el motor o el script y otra que depende de cómo diseñes `spec.js`. Si diseñas sin pensar en ellas, el motor no tiene con qué trabajar.

### Fondo 2.5D
La cuadrícula tech-grid es el plano de fondo: paneo lento y continuo con parallax (la capa lejana va más lenta que la cercana) y un desenfoque ligero. El Stickman, las ventanas, los chips y los subtítulos van **nítidos** en primer plano. Ese contraste de nitidez es lo que da profundidad.
- Lo hace el motor (ver `references/motor-fabrica-2.md`). El desenfoque se simula con degradados suaves o una textura pre-desenfocada, **no** con `filter: blur` ni `backdrop-filter` sobre una capa a pantalla completa: eso se repinta en cada fotograma y revienta la RAM del render.
- En `spec.js` no hay nada que hacer, salvo no tapar el fondo con ventanas enormes en todas las escenas.

### Cámara dinámica
Un plano fijo largo con un muñeco quieto se siente como diapositiva. La cámara debe acompañar la acción:
- **Zoom al Stickman:** dentro de cada tramo sin cortes, la cámara se acerca al personaje en un cambio de pose o, en los planos largos, en un hueco entre viñetas, y vuelve a la ventana antes de que aparezca la siguiente.
- **Paneo suave hacia la ventana de texto** en cada corte.
- **Sin planos fijos de más de 5 s:** lo que no reciba zoom recibe una deriva lenta de empuje (2.5 %). Esto sustituye la antigua regla "sin zoom lento" de REGLAS_VIDEO.md.

`cam_check.cjs` (etapa 4) hace fallar la fábrica si queda un plano fijo de más de 5 s o una ventana sale de cuadro.

Cómo se traduce en `spec.js`:
- Cada escena con personaje lleva **al menos un cambio de pose**. En escenas de más de ~5 s, pon una segunda pose a mitad (`[[S(5), "point"], [S(6), "worry"]]`).
- No repitas la misma pose en escenas seguidas. Si la pose no cambia, no hay swish.
- Para que el zoom caiga **justo en el cambio de pose** (lo más vistoso), deja ≥1.8 s entre la pose y la siguiente viñeta. Si las viñetas llegan antes, el motor busca otro hueco o se queda en la ventana, porque el texto siempre tiene prioridad.

### Diseño de sonido
El sonido lo pone código, no a mano: `scripts/sfx_sync.py` (etapa 2b de la fábrica) evalúa `spec.js` con los tiempos reales de la voz y coloca:
- **swish** (roce) en cada cambio de pose y en cada caminata;
- **click** de interfaz en cada viñeta de texto (`c`, `big`, notas);
- **pop** suave en ilustraciones y widgets.

La pista `assets/audio/sfx.wav` se suma a nivel fijo, muy por debajo de la voz, antes de normalizar a -14 LUFS. Los sonidos son de la librería Pixabay del repo (`.agents/skills/hyperframes-media/assets/sfx/`, uso libre).

Cómo se traduce en `spec.js`:
- Da a cada viñeta su propio `t`. Varias viñetas al mismo tiempo se funden en un solo click (separación mínima 0.14 s), y una ráfaga de clicks seguidos suena a ametralladora: espacia las apariciones ≥0.4 s.
- Si un video concreto pide otro balance, ajusta con `python scripts/sfx_sync.py <p> --click-db -22 --swish-db -18` (o `--sin-pop`) antes de la mezcla. La fábrica rehace la mezcla sola si `sfx.wav` es más nuevo.
