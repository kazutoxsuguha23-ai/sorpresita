/* DATOS DE LA JUGADORA (provisionales: cámbialos). Todo lo de la ficha y el HUD sale de aquí. */
window.SAO_JUGADOR = {
  nombre: "Meishix",            // INSERTAR AQUÍ EL NOMBRE DE JUGADORA
  nombreRegistro: "Meishix(F)",   // nombre que sale en la pantalla de registro de LINK START (en el vídeo era "Kirito(M)")
  musicaFondo: "audio/aincrad.mp3",   // canción de fondo en Aincrad (pon el archivo en pagina-sao/audio/). Se repite en bucle
  volumenMusica: 0.5,                 // de 0 a 1
  sonidos: { abrir: "audio/menu-abrir.mp3", click: "audio/menu-click.mp3", cerrar: "audio/menu-cerrar.mp3" },   // sonidos del menú (borra una línea para quitar ese sonido)
  uid: "SAO-000000",           // INSERTAR AQUÍ EL UID
  nivel: 26, hp: 10000, hpMax: 10000, estado: "CONNECTED",
  avatar: "img/avatar.png",    // imagen del menú Equipo
  sonidoInicio: "audio/link-start.mp3",   // sonido de LINK START (pon el archivo en pagina-sao/audio/; si no existe, no suena)
  info: [["Clase", "Undine"], ["Gremio", "Caballeros de la Hermandad de Sangre"], ["Ciudad", "Lloret de Mar"]]   // líneas de "Información de personaje"
};
