# Manual técnico — Calendario de Adviento

## 1. Introducción
Aplicación estática (HTML5, CSS3, JavaScript ES6+) sin frameworks, backend ni dependencias externas; funciona sin conexión. Incluye 24 ventanas con apertura 3D, nieve y destellos configurables, bloqueo por fechas, contenido multimedia, persistencia en `localStorage`, teclado, ARIA y `prefers-reduced-motion`.

## 2. Instalación y ejecución
Descomprime el ZIP y abre `index.html` con doble clic. No necesita servidor: **los scripts son clásicos, no módulos ES** (los navegadores bloquean módulos desde `file://`). Servidor opcional: VS Code → *Live Server* → «Go Live», o `python3 -m http.server`.
Si un recurso no carga: revisa la ruta (relativa, mayúsculas exactas) y la consola (F12).
Comprobación: con `testMode:true` y `testDate:"2026-12-05"` deben verse 5 ventanas rojas (disponibles) y 19 azules (bloqueadas).

## 3. Arquitectura
Orden de carga (todos cuelgan de `Advent`):
| Archivo | Responsabilidad |
|---|---|
| `js/config.js` | **Editable.** Configuración y los 24 días |
| `js/date-manager.js` | `getToday`, `canOpenDay`, `daysUntilChristmas` |
| `js/storage-manager.js` | Guarda/lee días abiertos |
| `js/content-manager.js` | Día → elementos DOM por tipo |
| `js/modal-manager.js` | Ventana de contenido, foco, Esc |
| `js/animation-manager.js` | Tema CSS, secuencia de apertura, destellos, nieve |
| `js/calendar.js` | Crea ventanas y estados |
| `js/main.js` | Arranque |
`css/main.css` agrupa base, layout, calendario, animaciones, modal y responsive (cambio respecto al esquema original, por simplicidad). Solo conviene editar `config.js`.

## 4. Personalización
Ver `GUIA_PERSONALIZACION.md`. El calendario tiene 25 días: 24 ventanas pequeñas y el día 25 como ventana grande central (`li.big` en `main.css`: rejilla de 6 columnas × 5 filas en todos los tamaños, con el 25 en columnas 3-4 y filas 2-4). Cambiar el número de ventanas exige tocar `calendar.js`, `date-manager.js` y las reglas de rejilla (no está parametrizado).

## 5. Fechas
`getToday` devuelve `{y,m,d}` numéricos: del dispositivo (o de `timeZone` con `Intl.DateTimeFormat`) o, con `testMode`, de `testDate`/`?fecha=`. `canOpenDay(day,today,year)`: año anterior → false; posterior → true; mes < 12 → false; si no, `today.d >= day`. Sin horas, no hay desfases de zona. Al cambiar de día, recarga. Otro año: cambia `year` (el progreso se guarda por año). En pruebas aparece un banner rojo.
**Limitación:** es protección de interfaz; quien cambie el reloj o edite el código puede saltarla. Sin servidor no se puede impedir.

## 6. Animaciones
`openDoor()` añade clases a `.door`: `pressing` → `opening` (las dos hojas `.sash.left` y `.sash.right` rotan con `rotateY(±var(--angle))` desde sus bisagras (`transform-origin` izquierda/derecha), bajo `perspective:600px` en `.door`; después el modal hace zoom desde la ventana pulsada (`.modal-card`, `transform:scale()`)) → destellos `.spark` → tras `contentDelayMs` se abre el modal. Tiempos desde `CONFIG.animation`, pasados al CSS como variables (`--open-ms`, `--ease`…). Desactiva con `snow:false` / `sparkles:false`. Con movimiento reducido se omiten esperas y partículas. Para nuevas animaciones: `@keyframes` + clase en `main.css` y activarla en `openDoor`.

## 7. Persistencia
Clave `advent-<año>-opened` con p. ej. `[1,2,5]`. La disponibilidad no se guarda: se calcula por fecha. Si falla `localStorage` se usa memoria. Borrar datos del navegador reinicia el progreso. Reinicio: botón al pie (con confirmación).

## 8. Mantenimiento
Nuevo tipo de contenido: añade una función a `renderers` (`content-manager.js`). Cambiar diseño: solo `main.css`. Sustituir recursos: mismo nombre de archivo. Rendimiento: imágenes < 300 KB. Cada Navidad: cambia `year` y contenido.

## 9. FAQ
- **Imágenes no aparecen:** ruta mal escrita (se muestra «No se encuentra la imagen»).
- **Vídeo no suena:** usa MP4 H.264; los embeds requieren Internet.
- **Ventanas no se abren:** error de sintaxis en `config.js`; mira la consola.
- **Días futuros desbloqueados:** `testMode:true` o reloj del dispositivo incorrecto.
- **Progreso no se guarda:** navegación privada o datos borrados.
- **Sin animaciones:** «reducir movimiento» activo en el sistema.
