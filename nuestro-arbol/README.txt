NUESTRO ÁRBOL DE DESEOS
=======================
1. PROBAR: abre  index.html  con doble clic (carpeta nuestro-arbol/). Sin instalar nada.

2. CARPETAS DE RECURSOS (dentro de assets/):
   árboles: trees/ | fondos: backgrounds/ | luces: lights/ | estrellas: stars/ | adornos: decorations/
   regalos: gifts/ | sonidos: sounds/ | iconos: icons/
   Las imágenes que enviaste están copiadas como referencia-1/2/3.jpg en trees/, lights/, stars/ y decorations/ (solo para consulta).
   Los árboles, luces, estrellas y adornos se dibujan en 3D por código imitando esas referencias; sus colores y cantidades se cambian en js/config.js.
   - FONDOS: copia la imagen a assets/backgrounds/ y en js/config.js (categoría 'bg') cambia 'css' por
     "url(assets/backgrounds/mifondo.jpg) center/cover".
   - SONIDOS: pon click.mp3, send.mp3 y open.mp3 en assets/sounds/ (si faltan, no suena nada). Los nombres se cambian en config.js > sounds.

3. AÑADIR / CAMBIAR OPCIONES: todo está en js/config.js (no hay que tocar nada más):
   - textos de botones: bloque 'texts'. Nombres de opciones: campo 'name'.
   - árboles, luces, estrellas, adornos y fondos: copia una línea de su lista y cambia colores y valores.
   - regalos: lista 'gifts' (color de caja, color de lazo y proporciones w/h/d). Añade las líneas que quieras.

4. BORRAR DATOS DE PRUEBA: abre  index.html?reset  (borra árbol, mensajes y regalos) o borra los datos del sitio en el navegador.

5. SUPABASE: ya está integrado. Lee GUIA.md (paso a paso). Datos de conexión en js/supabase-config.js; SQL en supabase/.
