/* TEXTOS, OPCIONES Y REGALOS: edita aquí sin tocar la lógica. */
window.CONFIG={
texts:{title:'Arbolito de los Deseos',welcome:'Un rincón mágico donde cada deseo se convierte en un regalo y donde puedes expresarte como quieras.',start:'Comenzar',custom:'Personaliza tu arbolito',save:'Guardar mi árbol',myTree:'Arbolito Mágico',change:'Cambiar árbol',wish:'Dejar mi regalito (puedes tantos como quieras)',titlePh:'Título (opcional)',textPh:'Escribe aquí lo que quieras compartir…',send:'Enviar',retry:'Reintentar',cancel:'Cancelar',close:'Cerrar',saved:'Tu deseo se ha guardado ✨',error:'No se pudo guardar. Inténtalo de nuevo.',offline:'Sin conexión con el servidor. Reintentando…'},
/* Sonidos opcionales: si el archivo no existe, simplemente no suena. */
sounds:{click:'assets/sounds/click.mp3',send:'assets/sounds/send.mp3',open:'assets/sounds/open.mp3'},
categories:[
/* ÁRBOLES: shape = bonsai | cloud | pine. leafA/B/C = colores de hojas (oscuro, medio, luz). rocks = piedras de la base. */
{id:'tree',name:'Árbol',options:[
 {name:'Árbol encantado',shape:'bonsai',seed:3,leafA:'#2f55d6',leafB:'#7a3fd0',leafC:'#ff5fb0',glow:['#4fc3ff','#ff6fd8','#a98bff'],trunk:'#2a2a62',trunkHi:'#6d62c0',rock:'#4a5c9c',rocks:9,grass:true},
 {name:'Cerezo rosa',shape:'cloud',seed:8,leafA:'#d93bbd',leafB:'#ff6fdc',leafC:'#ffc9f5',trunk:'#8a6a52',trunkHi:'#e0b890',rock:'#cfc3b3',rocks:7,petals:true},
 {name:'Pino de hojas',shape:'pine',seed:2,leafA:'#3d8a28',leafB:'#5fb336',leafC:'#a6e65e',trunk:'#5a3a28',trunkHi:'#8a5e44',rocks:0}]},
/* LUCES: type = cascade (hilos) | swag (guirnaldas) | stars (espiral de estrellitas). */
{id:'lights',name:'Luces',options:[
 {name:'Cascada de hilos',type:'cascade',n:70,cols:['#ff9fcf','#9fdcff','#fff0c8','#b9ffe0','#d7b8ff'],size:3.4,twk:2.2,wire:'rgba(255,225,190,.55)'},
 {name:'Guirnalda dorada',type:'swag',levels:5,fest:4,cols:['#ffd66b','#ffe38f','#ffc94d'],size:4.6,twk:1.4,wire:'rgba(255,248,230,.7)'},
 {name:'Estrellitas rosas',type:'stars',n:34,turns:6,cols:['#ff9fe0','#ffb8ec','#ff86d2'],size:5.5,twk:2,wire:'rgba(255,190,235,.6)'}]},
/* ESTRELLAS: kind = galaxy | gold | glass. */
{id:'star',name:'Estrella',options:[
 {name:'Cristal galaxia',kind:'galaxy',cols:['#4a2bb0','#6a3de0','#c04be0','#3f6fe0','#ff7ad9'],edge:'#e8d0ff',glow:'#b57bff'},
 {name:'Dorada brillante',kind:'gold',dark:'#9a6a1e',light:'#fff6cc',glow:'#ffd76a'},
 {name:'Cristal rosa',kind:'glass',col:'#ff9ccb',light:'#ffe3f1',dark:'#e0508f',glow:'#ff9ccb'}]},
/* ADORNOS: kind = ball | ribbon | heart. n = cantidad, size = tamaño. */
{id:'ornaments',name:'Adornos',options:[
 {name:'Bolas pastel',kind:'ball',n:16,size:.17,cols:['#f7bfd9','#f9d0e6','#e9bdf2','#f4a9cd']},
 {name:'Lazos',kind:'ribbon',n:14,size:.15,cols:['#e8667f','#f08aa0','#d9546f']},
 {name:'Corazones',kind:'heart',n:14,size:.19,cols:['#f4a6c8','#ee8bb8','#f8c0d8']}]},
{id:'bg',name:'Fondo',options:[
 {name:'Noche mágica',css:'radial-gradient(circle at 50% 78%,#8e4fb8 0,transparent 55%),linear-gradient(#1d1040,#3b1f6b 70%,#5a2d82)'},
 {name:'Amanecer rosa',css:'radial-gradient(circle at 50% 80%,#ffe3f1 0,transparent 55%),linear-gradient(#b99cf0,#f2a6d0 75%,#ffd0e4)'},
 {name:'Bosque lila',css:'radial-gradient(circle at 50% 75%,#d8c2ff 0,transparent 50%),linear-gradient(#2a1a5c,#6a4cb0 70%,#9f7fdc)'},
{name:'Salón',css:'url(assets/backgrounds/salon.jpeg) center/cover'}
]}],
/* Regalos: color de caja, color de lazo y proporciones (ancho, alto, fondo). Añade o quita líneas. */
gifts:[
 {box:'#ff8fc7',ribbon:'#fff3b0',w:1,h:1,d:1},
 {box:'#b79cf5',ribbon:'#ffd0ea',w:1.15,h:.8,d:1.15},
 {box:'#ffd4ea',ribbon:'#a57cf0',w:.85,h:1.3,d:.85},
 {box:'#9fdcff',ribbon:'#ff9ccb',w:1.3,h:.75,d:1},
 {box:'#fff0a8',ribbon:'#d27fe0',w:1,h:1.1,d:1},
 {box:'#d6b8ff',ribbon:'#ff8fb8',w:.9,h:.9,d:1.2}]
};
