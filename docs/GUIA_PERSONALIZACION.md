# Guía rápida de personalización

**Solo editas `js/config.js`.** Ignora el resto. Tus fotos, vídeos y audios van en `assets/images`, `assets/videos` y `assets/audio` (nombres sin tildes ni espacios).

## Textos
```js
title: "Veinticuatro pequeñas luces",   // ← tu título
```
## Fotografías
```js
{ day: 5, type: "image", title: "Recuerdo", src: "assets/images/foto.jpg", alt: "Descripción", caption: "Pie de foto" }
```
Galería: `type:"gallery", images:[{src:"assets/images/a.jpg", alt:"..."}, {src:"assets/images/b.jpg", alt:"..."}]`
## Canciones
```js
{ day: 6, type: "audio", title: "Para ti", src: "assets/audio/cancion.mp3", message: "Dale al play" }
```
## Vídeos
```js
{ day: 7, type: "video", title: "Mensaje", src: "assets/videos/video.mp4" }                    // local
{ day: 8, type: "video", title: "Vídeo", embed: "https://www.youtube.com/embed/ID_DEL_VIDEO" }  // externo (necesita Internet)
```
## Enlaces
```js
{ day: 9, type: "link", title: "Mira esto", message: "Texto", url: "https://...", buttonText: "Abrir" }
```
## Varias cosas en un día
```js
{ day: 10, type: "custom", title: "Gran sorpresa", blocks: [
  { type: "text", message: "Hola" }, { type: "image", src: "assets/images/a.jpg", alt: "..." },
  { type: "audio", src: "assets/audio/a.mp3" }, { type: "link", url: "https://...", buttonText: "Ver" } ] }
```
## Colores y aspecto
Cambia `colors`, `backgroundImage` y el bloque `animation` (nieve, destellos, velocidad, duración).

## Probar fechas
`testMode: true` y `testDate: "2026-12-10"` (o abre `index.html?fecha=2026-12-05`). **Antes de entregar, vuelve a `testMode: false`.** El botón «Reiniciar progreso» está al pie.

## Si algo falla
Revisa comas, comillas y llaves `{ }`, y abre la consola (F12).

## Escena navideña
En `config.js`: `scene: { enabled: true, santa: true, santaSeconds: 28 }`. Pon `enabled:false` para quitarla o `santa:false` para quitar solo el trineo.

## Mensajes de ventana bloqueada
En `js/config.js`, bloque `lockedMessages`: añade, borra o cambia frases (entre comillas y con coma). Al pulsar una ventana bloqueada sale una al azar.

## Día 25
Es la ventana grande del centro. Se edita igual que los demás en `Advent.DAYS` (`day: 25`).

## Música de fondo
Copia tu canción a `assets/audio/` y en `js/config.js`:
```js
music: { enabled: true, src: "assets/audio/mi-cancion.mp3", volume: 0.4 }
```
Aparece un botón ♪ abajo a la derecha para silenciarla. Los navegadores no dejan sonar nada hasta que la persona toca la página, así que empieza en el primer clic. Se pausa sola mientras suena un audio o vídeo de una casilla.

## Vídeo o música en una casilla concreta
A cualquier día, además de su texto o foto, añade `video` y/o `audio` (se muestran debajo):
```js
{ day: 4, type: "text", title: "Mira esto", message: "Hoy hay sorpresa",
  video: "assets/videos/dia4.mp4",        // vídeo justo debajo del texto
  audio: "assets/audio/dia4.mp3" }        // música que solo suena al abrir esta casilla
```
Para un vídeo de YouTube usa `videoEmbed: "https://www.youtube.com/embed/ID"`. También puedes añadir `image: "assets/images/foto.jpg", imageAlt: "..."`. Al cerrar la casilla, el audio y el vídeo se paran.

## Que el audio suene solo al abrir la casilla
Por defecto (`autoplayAudio: true` en `js/config.js`) el audio de una casilla empieza solo al abrirla. Si algún día quieres que haya que darle al play: `audioAutoplay: false` en ese día. Si el navegador lo bloquea (a veces pasa en el móvil), queda el reproductor con su botón de play.

## Volumen del audio de una casilla
`audioVolume: 0.5` en ese día (de 0 a 1). El general está en `audioVolume` de `config.js`.

## Ampliar fotos
Al pulsar una foto se ve a pantalla completa (se cierra pulsando o con Esc). Para desactivarlo: `imageZoom: false` en `js/config.js`.

## Pie de vídeo
En un bloque o día de tipo vídeo: `caption: "Texto"`. Si el vídeo va añadido a un texto o foto (`video:` / `videoEmbed:`), usa `videoCaption: "Texto"`.
