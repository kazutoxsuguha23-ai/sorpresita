(function(){
window.Gifts={
 /* Posición en espiral alrededor del árbol: reparte sin límite y sin apilar. */
 layout(i){const r0=2.3,c2=.1764,a=i*2.39996+Math.random()*.35,r=Math.sqrt(r0*r0+c2*i)*(1+Math.random()*.04);
  return{i,x:r*Math.cos(a),z:r*Math.sin(a),rot:Math.random()*6.283,s:.85+Math.random()*.3,design:Math.floor(Math.random()*CONFIG.gifts.length)}},
 toGift(m,fresh){return Object.assign({id:m.id,msg:m,born:fresh?performance.now():0},m.gift)},
 uid(){return window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)},
 fmt(iso){return new Date(iso).toLocaleString('es-ES',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}
};})();
