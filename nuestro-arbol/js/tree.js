/* Render 3D propio en canvas (sin librerías). Reproduce los diseños de las imágenes de referencia. */
(function(){
const TAU=Math.PI*2,L=[-.4,.75,.55];
const rng=s=>()=>{s=s*16807%2147483647;return(s-1)/2147483646};
const HX={},hx=h=>typeof h!=='string'?h:HX[h]||(HX[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
const mx=(a,b,t)=>{a=hx(a);b=hx(b);return a.map((v,i)=>v+(b[i]-v)*t)};
const sh=(c,k)=>`rgb(${hx(c).map(v=>Math.max(0,Math.min(255,v*k))|0)})`;
const rg=(c,a)=>{c=hx(c);return`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`};
const nrm=v=>{const m=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/m,v[1]/m,v[2]/m]};
const cl=v=>Math.max(0,Math.min(1,v));
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const hs=a=>{a=Math.sin(a)*43758.5453;return a-Math.floor(a)};
const eob=t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
const FACES=[['t',[0,1,0],[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]],['px',[1,0,0],[[1,0,-1],[1,0,1],[1,1,1],[1,1,-1]]],['nx',[-1,0,0],[[-1,0,-1],[-1,0,1],[-1,1,1],[-1,1,-1]]],['pz',[0,0,1],[[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]],['nz',[0,0,-1],[[-1,0,-1],[1,0,-1],[1,1,-1],[-1,1,-1]]]];

/* ---------- geometría ---------- */
function face(a,b,c,ctr){let n=cross(sub(b,a),sub(c,a));const m=[(a[0]+b[0]+c[0])/3-ctr[0],(a[1]+b[1]+c[1])/3-ctr[1],(a[2]+b[2]+c[2])/3-ctr[2]];if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0)n=[-n[0],-n[1],-n[2]];return{v:[a,b,c],n:nrm(n)}}
function rockFaces(x,z,r,rd){
 const ring=[0,1,2,3].map(k=>{const a=k*Math.PI/2+rd()*.6,q=r*(.75+.5*rd());return[x+Math.cos(a)*q,r*.4*(.5+rd()),z+Math.sin(a)*q]});
 const top=[x+(rd()-.5)*r*.3,r*(.8+.3*rd()),z+(rd()-.5)*r*.3],bot=[x,0,z],c=[x,r*.35,z],F=[];
 for(let k=0;k<4;k++){const a=ring[k],b=ring[(k+1)%4];F.push(face(top,a,b,c),face(bot,b,a,c))}
 return F}
function wood(p,sub=4){const o=[];for(let i=0;i<p.length-1;i++){const p0=p[Math.max(0,i-1)],p1=p[i],p2=p[i+1],p3=p[Math.min(p.length-1,i+2)];
 for(let s=0;s<sub;s++){const t=s/sub,t2=t*t,t3=t2*t;o.push([0,1,2,3].map(k=>.5*(2*p1[k]+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3)))}}
 o.push(p[p.length-1].slice());return o}
function build(T){
 if(T._g)return T._g;
 const r=rng(T.seed||5),g={leaves:[],blades:[],lumps:[],wood:[],rocks:[],tufts:[],glows:[],surf:[],h:4.5,y0:.9};
 if(T.shape==='pine'){
  const J=20;
  for(let j=0;j<J;j++){const t=j/(J-1),y0=.5+t*3.8,Lb=1.55*(1-t*.90)+.35,W=.3*Lb,nb=Math.round(9-t*3);
  //for(let j=0;j<J;j++){const t=j/(J-1),y0=.5+t*3.7,Lb=1.55*(1-t*.86)+.15,W=.3*Lb,nb=Math.round(9-t*5.5);
   for(let b=0;b<nb;b++){const a=j*.9+b/nb*TAU+r()*.25,ca=Math.cos(a),sa=Math.sin(a),mid=[],lt=[],rt=[];
    for(let k=0;k<=6;k++){const u=k/6,rr=Lb*u*(.97+.06*r()),yy=y0+Lb*(.2*u-.5*u*u)+.05*Lb*Math.sin(Math.PI*u),w=W*Math.sin(Math.PI*Math.pow(u,.75)),c=[ca*rr,yy,sa*rr];
     mid.push(c);lt.push([c[0]-sa*w,c[1]-.03*Lb,c[2]+ca*w]);rt.push([c[0]+sa*w,c[1]-.03*Lb,c[2]-ca*w])}
    const mr=mid.slice().reverse();
    g.blades.push({c:mx(T.leafA,T.leafB,cl(t*.8+(r()-.5)*.35)),h:[{p:lt.concat(mr),n:nrm([ca*.3-sa*.35,1,sa*.3+ca*.35])},{p:rt.concat(mr),n:nrm([ca*.3+sa*.35,1,sa*.3-ca*.35])}]});
    g.surf.push({p:mid[4],n:nrm([ca*.5,.9,sa*.5])})}}
  g.h=4.5;g.y0=.9;g.wood.push(wood([[0,0,0,.2],[0,1,0,.16],[0,2.2,0,.08],[0,4.3,0,.05]],3));
  //  g.h=4.5;g.y0=.9;g.wood.push(wood([[0,0,0,.2],[0,1,0,.16],[0,2.2,0,.08]],3));
 }else{
  const bon=T.shape==='bonsai';
  const LP=bon?[[-1.5,3.2,.2,.95],[-.6,3.6,-.5,1],[.5,3.9,.3,1.1],[1.4,3.7,-.2,.9],[1.9,3.1,.4,.7],[.2,3.1,.9,.9],[-.9,3,.9,.7],[.8,3.2,-.8,.8],[-.2,4.2,0,.7]]
   :[[0,3,0,1.3],[-1.2,2.7,.2,.95],[1.3,2.8,-.2,1],[.2,3.8,.1,.95],[-.7,3.5,.5,.8],[.8,3.5,-.5,.8],[0,2.6,1,.8],[-.3,2.6,-1,.8]];
  const cn=[0,0,0];LP.forEach(l=>{for(let i=0;i<3;i++)cn[i]+=l[i]/LP.length});
  const uf=p=>bon?cl(.5+p[0]*.2+(p[1]-3.2)*.22):cl((p[1]-2.1)/2.7);
  const col=u=>u<.5?mx(T.leafA,T.leafB,u*2):mx(T.leafB,T.leafC,(u-.5)*2);
  g.y0=2.2;let top=0;
  LP.forEach(l=>{g.lumps.push({c:[l[0],l[1],l[2]],R:l[3],col:col(uf(l))});
   const n=Math.round(l[3]*l[3]*170);
   for(let i=0;i<n;i++){const d=nrm([r()*2-1,r()*2-1,r()*2-1]),f=.85+.15*r(),p=[l[0]+d[0]*l[3]*f,l[1]+d[1]*l[3]*f*.85,l[2]+d[2]*l[3]*f];
    if(LP.some(o=>o!==l&&Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2])<o[3]*.88))continue;
    const nn=nrm([d[0]*.75+(p[0]-cn[0])*.2,d[1]*.75+(p[1]-cn[1])*.2+.15,d[2]*.75+(p[2]-cn[2])*.2]);
    g.leaves.push({p,n:nn,s:.2+.12*r(),a:r()*3.14,c:col(uf(p))});g.surf.push({p,n:nn});top=Math.max(top,p[1])}});
  g.h=top;
  const W=bon?[[[.1,0,0,.5],[.2,.45,.1,.42],[-.1,.95,.15,.36],[-.3,1.45,0,.3],[-.1,1.95,-.15,.26],[.1,2.4,-.05,.22],[.1,3,0,.16],[0,3.6,0,.09]],
   [[-.1,1.9,-.1,.2],[-.6,2.2,0,.14],[-1.1,2.6,.1,.1],[-1.6,3,.2,.06]],[[.1,2.3,-.05,.18],[.7,2.5,-.2,.12],[1.3,2.8,-.2,.09],[1.9,3,.1,.05]],[[-.3,1.5,0,.18],[-.9,1.6,.4,.1],[-1.4,1.9,.5,.06]],
   [[.1,.3,0,.3],[.7,.05,.3,.12],[1.1,0,.4,.05]],[[0,.3,0,.3],[-.6,.05,-.4,.12],[-1,0,-.5,.05]],[[.1,.3,.1,.28],[.1,.05,.8,.1],[.2,0,1.2,.04]]]:[];
  if(!bon){for(let s=0;s<4;s++){const p=[];for(let k=0;k<6;k++){const an=s*1.57+k*.7,q=.12*(1+.3*Math.sin(k+s));p.push([Math.cos(an)*q,k*.5,Math.sin(an)*q,.13-.015*k])}W.push(p)}
   W.push([[0,2.2,0,.06],[-.8,2.9,.1,.04],[-1.2,3.4,0,.03]],[[0,2.2,0,.06],[.8,2.8,-.1,.04],[1.3,3.3,0,.03]]);
   for(let i=0;i<6;i++){const a=i*1.05+r()*.4;W.push([[0,.5,0,.1],[Math.cos(a)*.5,.2,Math.sin(a)*.5,.05],[Math.cos(a)*1,.03,Math.sin(a)*1,.025]])}}
  W.forEach(p=>g.wood.push(wood(p)));
  if(bon)for(let i=0;i<55;i++){const s=g.surf[(r()*g.surf.length)|0];g.glows.push({p:s.p.map((v,k)=>v+s.n[k]*.05),n:s.n,c:T.glow[i%T.glow.length],ph:r()*6})}
 }
 if(T.rocks)for(let i=0;i<T.rocks;i++){const a=i/T.rocks*TAU+r()*.5,q=1.15+r()*.85,rr=.2+r()*.3;g.rocks.push(...rockFaces(Math.cos(a)*q,Math.sin(a)*q,rr,r))}
 if(T.grass)for(let i=0;i<16;i++){const a=r()*TAU,q=1+r()*1.1;g.tufts.push({p:[Math.cos(a)*q,0,Math.sin(a)*q],b:[0,1,2,3].map(()=>[(r()-.5)*.35,.25+.25*r()])})}
 return T._g=g}
function placeLights(g,Li){
 const r=rng(11),S=g.surf,out={pts:[],wires:[]},y0=g.y0,y1=g.h-.35;
 const pick=(ty,ta)=>{let b=null,bs=1e9;for(const s of S){let da=Math.atan2(s.p[2],s.p[0])-ta;da=Math.atan2(Math.sin(da),Math.cos(da));const dy=s.p[1]-ty,sc=dy*dy*3+da*da*.5+(s.n[1]<-.3?1:0);if(sc<bs){bs=sc;b=s}}return b.p.map((v,i)=>v+b.n[i]*.1)};
 if(Li.type==='cascade'){for(let i=0;i<Li.n;i++){let s=S[(r()*S.length)|0];for(let q=0;q<6&&s.n[1]<-.1;q++)s=S[(r()*S.length)|0];
  const p=s.p.map((v,k)=>v+s.n[k]*.08);out.pts.push({p,c:Li.cols[i%Li.cols.length],ph:r()*6});out.wires.push([[p[0]-s.n[0]*.45,p[1]+.3+.35*r(),p[2]-s.n[2]*.45],p])}}
 else if(Li.type==='swag'){const M=30;for(let lv=0;lv<Li.levels;lv++){const yk=y0+(lv+.5)/Li.levels*(y1-y0);let prev=null,first=null;
  for(let j=0;j<M;j++){const p=pick(yk-.22*Math.sin(Math.PI*((j/M*Li.fest)%1)),j/M*TAU);if(prev)out.wires.push([prev,p]);else first=p;prev=p;if(j%3===0)out.pts.push({p,c:Li.cols[(j/3|0)%Li.cols.length],ph:r()*6})}
  out.wires.push([prev,first])}}
 else{let prev=null;for(let i=0;i<Li.n;i++){const t=i/(Li.n-1),p=pick(y0+t*(y1-y0),t*Li.turns*TAU);if(prev)out.wires.push([prev,p]);prev=p;out.pts.push({p,c:Li.cols[i%Li.cols.length],ph:r()*6})}}
 return out}
function placeOrn(g,n){const r=rng(7),S=g.surf,o=[];for(let i=0,t=0;i<n&&t<400;t++){const s=S[(r()*S.length)|0];if(s.n[1]<-.1||s.p[1]<g.y0)continue;
 const p=s.p.map((v,k)=>v+s.n[k]*.14);if(o.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2])<.5))continue;o.push(p);i++}return o}
function starGeo(S){
 if(S._g)return S._g;const R=.42,T=[],d=R*(S.kind==='gold'?.34:.28);
 if(S.kind==='glass'){const N=40,p=[];for(let i=0;i<N;i++){const a=Math.PI/2+i/N*TAU,u=Math.pow(.5+.5*Math.cos(5*(a-Math.PI/2)),1.2),q=R*(.55+.45*u);p.push([q*Math.cos(a),q*Math.sin(a),0])}
  for(let i=0;i<N;i++){const a=p[i],b=p[(i+1)%N];T.push([[0,0,d*1.5],a,b],[[0,0,-d*1.5],b,a])}}
 else{const ri=R*(S.kind==='gold'?.4:.46),v=[];for(let k=0;k<10;k++){const a=Math.PI/2+k*Math.PI/5,q=k%2?ri:R;v.push([q*Math.cos(a),q*Math.sin(a),0])}
  for(let k=0;k<10;k++){const a=v[k],b=v[(k+1)%10];T.push([[0,0,d],a,b],[[0,0,-d],b,a])}}
 return S._g={T,R}}

class TreeView{
 constructor(cv,o={}){
  this.cv=cv;this.zk=1;this.x=cv.getContext('2d');this.o=o;this.cfg={tree:0,lights:0,star:0,ornaments:0,bg:0};this.gifts=[];this.ang=.6;this.pitch=.3;this.parts=[];this.hits=[];this.run=false;this.onOpen=null;this.sc=0;this.drag=0;
  this.amb=Array.from({length:o.static?0:46},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.7+.5,p:Math.random()*6,v:.01+Math.random()*.03}));
  if(o.static){cv.width=cv.height=96;this.W=this.H=96;this.d=1}
  else{this.bind();new ResizeObserver(()=>this.resize()).observe(cv);this.resize()}
 }
 opt(id){const c=window.CONFIG.categories.find(c=>c.id===id);return c.options[this.cfg[id]]||c.options[0]}
 resize(){const r=this.cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);this.W=r.width;this.H=r.height;this.d=d;this.cv.width=Math.round(r.width*d);this.cv.height=Math.round(r.height*d)}
 bind(){
  const cv=this.cv;let dr=null;
  cv.addEventListener('pointerdown',e=>{dr={x:e.clientX,y:e.clientY,m:0};this.drag=1;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-dr.x;dr.m+=Math.abs(dx)+Math.abs(e.clientY-dr.y);dr.x=e.clientX;dr.y=e.clientY;this.ang+=dx*.009});
  const up=e=>{if(!dr)return;const m=dr.m;dr=null;this.drag=0;if(m<18&&e.type==='pointerup')this.click(e)};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  //ZOOM
  const lim=k=>Math.max(.5,Math.min(2.5,k));
  cv.addEventListener('wheel',e=>{e.preventDefault();this.zk=lim(this.zk*(e.deltaY<0?1.1:.9))},{passive:false});
  const pt=new Map();let d0=0;
  cv.addEventListener('pointerdown',e=>pt.set(e.pointerId,e));
  cv.addEventListener('pointermove',e=>{if(!pt.has(e.pointerId))return;pt.set(e.pointerId,e);if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(d0)this.zk=lim(this.zk*d/d0);d0=d}});
  const pu=e=>{pt.delete(e.pointerId);d0=0};
  cv.addEventListener('pointerup',pu);cv.addEventListener('pointercancel',pu);
 }
 click(e){
  const r=this.cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let b=null;
  for(const h of this.hits)if(Math.hypot(px-h.x,py-h.y)<h.r&&(!b||h.z>b.z))b=h;
  if(b&&!b.g.openAt){b.g.openAt=performance.now();b.g.fired=0;this.burst(b.x,b.y,10)}
 }
 burst(x,y,n){const cs=['#fff','#ffd6f5','#d9c2ff','#ffe9a8'];for(let i=0;i<n;i++){const a=Math.random()*TAU,s=40+Math.random()*120;this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,l:.9,m:.9,r:1.5+Math.random()*2,c:cs[i%4]})}}
 start(){if(this.run)return;this.run=true;this.last=performance.now();const f=t=>{if(!this.run)return;const dt=Math.min(.05,(t-this.last)/1000);this.last=t;if(!this.drag)this.ang+=dt*.25;for(const p of this.parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt}this.parts=this.parts.filter(p=>p.l>0);this.draw(t/1000);requestAnimationFrame(f)};requestAnimationFrame(f)}
 stop(){this.run=false}
 rv(x,y,z){const X=x*this.cs+z*this.sn,Z=-x*this.sn+z*this.cs;return[X,y*this.cp-Z*this.sp,y*this.sp+Z*this.cp]}
 pr(x,y,z){const v=this.rv(x,y,z),k=9/(9-v[2]);return{x:this.cx+v[0]*k*this.sc,y:this.cy-(v[1]-this.yo*this.cp)*k*this.sc,z:v[2],k}}
 P(pts,c,b=0,e){const p=pts.map(q=>this.pr(q[0],q[1],q[2]));let z=0;for(const v of p)z+=v.z;this.q.push({z:z/p.length+b,p,c,e})}
 F(z,f){this.q.push({z,f})}
 dot(px,py,r,col,a){a=cl(a);const x=this.x;x.save();x.globalCompositeOperation='lighter';x.fillStyle=col;x.globalAlpha=.22*a;x.beginPath();x.arc(px,py,r*3.4,0,TAU);x.fill();x.globalAlpha=.8*a;x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();x.arc(px,py,r*.45,0,TAU);x.fill();x.restore()}
 lit(n){return Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2])}
 box(cx,cz,w,h,d,rot,y0,col,only,bias=0){
  const c=Math.cos(rot),s=Math.sin(rot),V=(a,b,e)=>{const lx=a*w/2,lz=e*d/2;return[cx+lx*c+lz*s,y0+b*h,cz-lx*s+lz*c]};
  for(const[n,m,vs]of FACES){if(only&&!only.includes(n))continue;
   const wn=this.rv(m[0]*c+m[2]*s,m[1],-m[0]*s+m[2]*c);if(wn[2]<=.02)continue;
   this.P(vs.map(v=>V(v[0],v[1],v[2])),sh(col,.5+.75*this.lit(wn)),bias)}
 }
 gbow(px,py,s,col){const x=this.x;x.save();x.translate(px,py);x.fillStyle=col;x.strokeStyle=sh(col,.7);x.lineWidth=1;for(const sg of[-1,1]){x.beginPath();x.ellipse(sg*s*.6,-s*.1,s*.6,s*.38,sg*-.5,0,TAU);x.fill();x.stroke()}x.beginPath();x.arc(0,0,s*.26,0,TAU);x.fill();x.stroke();x.restore()}
 sstar(px,py,R,col,a,rot){const x=this.x;x.save();x.translate(px,py);x.rotate(rot);x.beginPath();for(let i=0;i<10;i++){const q=i%2?R*.5:R,t=-Math.PI/2+i*Math.PI/5;x[i?'lineTo':'moveTo'](q*Math.cos(t),q*Math.sin(t))}x.closePath();x.fillStyle=rg(col,.78*a);x.fill();x.strokeStyle=rg('#ffffff',.7*a);x.lineWidth=.8;x.stroke();x.restore();this.dot(px,py,R*.35,col,a*.8)}
 /* Adorno 1: bola de cristal pastel (lisa, rayas o lunares) con casquillo dorado */
 ball(px,py,s,col,st){
  const x=this.x,lt=mx(col,'#ffffff',.55);x.save();x.translate(px,py);
  const g=x.createRadialGradient(-s*.35,-s*.4,s*.08,0,0,s*1.05);g.addColorStop(0,rg(lt,1));g.addColorStop(.5,rg(col,1));g.addColorStop(1,sh(col,.68));
  x.fillStyle=g;x.beginPath();x.arc(0,0,s,0,TAU);x.fill();x.save();x.clip();
  x.fillStyle=x.strokeStyle='rgba(255,255,255,.92)';
  if(st===1){x.lineWidth=s*.26;for(const ph of[.3,-.25]){x.beginPath();let on=false;for(let j=0;j<=40;j++){const t=j/40*TAU,v=this.rv(Math.cos(ph)*Math.cos(t),Math.sin(ph),Math.cos(ph)*Math.sin(t));if(v[2]>0){x[on?'lineTo':'moveTo'](v[0]*s,-v[1]*s);on=true}else on=false}x.stroke()}}
  else if(st===2){for(const la of[-.95,-.5,0,.5,.95]){const m=Math.max(4,Math.round(9*Math.cos(la)));for(let j=0;j<m;j++){const t=(j+(la>0?.5:0))/m*TAU,v=this.rv(Math.cos(la)*Math.cos(t),Math.sin(la),Math.cos(la)*Math.sin(t));
   if(v[2]>.12){x.save();x.translate(v[0]*s,-v[1]*s);x.rotate(Math.atan2(-v[1],v[0])+Math.PI/2);x.beginPath();x.ellipse(0,0,s*.14,s*.14*v[2],0,0,TAU);x.fill();x.restore()}}}}
  const o=x.createRadialGradient(0,0,s*.4,0,0,s);o.addColorStop(0,'rgba(255,255,255,0)');o.addColorStop(1,'rgba(90,30,90,.3)');x.fillStyle=o;x.fillRect(-s,-s,2*s,2*s);x.restore();
  x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.ellipse(-s*.38,-s*.42,s*.22,s*.12,-.7,0,TAU);x.fill();
  const v=this.rv(0,1,0),tx=v[0]*s,ty=-v[1]*s;x.save();x.translate(tx,ty);x.rotate(Math.atan2(ty,tx)+Math.PI/2);
  const cg=x.createLinearGradient(-s*.25,0,s*.25,0);cg.addColorStop(0,'#c8902a');cg.addColorStop(.5,'#ffe9a0');cg.addColorStop(1,'#b07a20');x.fillStyle=cg;x.fillRect(-s*.25,-s*.28,s*.5,s*.3);
  x.strokeStyle='#e0b050';x.lineWidth=s*.07;x.beginPath();x.ellipse(0,-s*.42,s*.14,s*.14,0,0,TAU);x.stroke();x.restore();x.restore()}
 /* Adorno 2: lazo rosa 3D brillante */
 ribbon(px,py,s,col){const x=this.x,lt=mx(col,'#ffffff',.4),dk=sh(col,.7);x.save();x.translate(px,py);x.scale(s,s);
  const tail=m=>{x.save();x.scale(m,1);x.beginPath();x.moveTo(-.1,.1);x.lineTo(-.85,1);x.lineTo(-.45,1.1);x.lineTo(.02,.3);x.closePath();const g=x.createLinearGradient(-.8,.4,0,.8);g.addColorStop(0,rg(lt,1));g.addColorStop(1,dk);x.fillStyle=g;x.fill();x.restore()};
  const wing=m=>{x.save();x.scale(m,1);x.beginPath();x.moveTo(-.12,0);x.bezierCurveTo(-.45,-.9,-1.25,-.85,-1.25,-.05);x.bezierCurveTo(-1.25,.65,-.55,.7,-.12,.14);x.closePath();const g=x.createLinearGradient(-1.2,-.6,-.1,.3);g.addColorStop(0,rg(lt,1));g.addColorStop(.6,rg(col,1));g.addColorStop(1,dk);x.fillStyle=g;x.fill();
   x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=.04;x.beginPath();x.moveTo(-.4,-.55);x.quadraticCurveTo(-.9,-.65,-1.1,-.3);x.stroke();x.restore()};
  tail(1);tail(-1);wing(1);wing(-1);
  const g=x.createLinearGradient(-.2,-.2,.2,.2);g.addColorStop(0,rg(lt,1));g.addColorStop(1,dk);x.fillStyle=g;x.beginPath();if(x.roundRect)x.roundRect(-.2,-.22,.4,.44,.12);else x.rect(-.2,-.22,.4,.44);x.fill();x.restore()}
 /* Adorno 3: corazón (satinado, acanalado o con purpurina) con casquillo plateado */
 heart(px,py,s,col,st,i,now){
  const x=this.x;x.save();x.translate(px,py);const u=s*1.1;x.scale(u,u);
  const path=()=>{x.beginPath();x.moveTo(0,.6);x.bezierCurveTo(-1.3,-.15,-.85,-1,0,-.38);x.bezierCurveTo(.85,-1,1.3,-.15,0,.6)};
  const g=x.createRadialGradient(-.35,-.4,.05,-.1,-.1,1.3);g.addColorStop(0,rg(mx(col,'#ffffff',.6),1));g.addColorStop(.45,rg(col,1));g.addColorStop(1,sh(col,.72));
  path();x.fillStyle=g;x.fill();x.save();path();x.clip();
  if(st===1){x.lineWidth=.05;for(let k=-4;k<=4;k++){x.strokeStyle=k%2?'rgba(255,255,255,.35)':rg(mx(col,'#7a2050',.5),.35);x.beginPath();x.moveTo(k*.22,-.85);x.quadraticCurveTo(k*.55,-.05,0,.6);x.stroke()}}
  else if(st===2){for(let j=0;j<28;j++){x.fillStyle=`rgba(255,255,255,${.35+.65*Math.abs(Math.sin(now*3+j+i))})`;x.beginPath();x.arc(hs(i*13+j)*2.4-1.2,hs(i*7+j*3)*1.5-.85,.035,0,TAU);x.fill()}}
  x.restore();x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(-.5,-.55,.22,.12,-.5,0,TAU);x.fill();
  const cg=x.createLinearGradient(-.17,0,.17,0);cg.addColorStop(0,'#9aa0b8');cg.addColorStop(.5,'#f6f6fa');cg.addColorStop(1,'#8e94ac');x.fillStyle=cg;x.fillRect(-.17,-.8,.34,.38);
  x.strokeStyle='#cfd3e0';x.lineWidth=.05;x.beginPath();x.ellipse(0,-.95,.13,.17,0,0,TAU);x.stroke();x.restore()}
 tree(T,g,now){
  const x=this.x;
  for(const w of g.wood)for(let i=0;i<w.length-1;i++){const A=w[i],B=w[i+1],a=this.pr(A[0],A[1],A[2]),b=this.pr(B[0],B[1],B[2]),wd=(A[3]+B[3])*this.sc*(a.k+b.k)/2;
   this.F((a.z+b.z)/2,()=>{x.lineCap='round';x.strokeStyle=sh(T.trunk,.8);x.lineWidth=wd;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();x.strokeStyle=sh(T.trunkHi,.95);x.lineWidth=wd*.4;x.beginPath();x.moveTo(a.x-wd*.15,a.y-wd*.05);x.lineTo(b.x-wd*.15,b.y-wd*.05);x.stroke()})}
  for(const f of g.rocks){const nv=this.rv(f.n[0],f.n[1],f.n[2]);if(nv[2]<=-.05)continue;this.P(f.v,sh(T.rock,.5+.75*this.lit(nv)),0)}
  for(const t of g.tufts){const b=this.pr(t.p[0],0,t.p[2]);this.F(b.z+.05,()=>{x.lineCap='round';t.b.forEach((q,i)=>{x.strokeStyle=i%2?'#58c27e':'#3b9a7a';x.lineWidth=2;x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x+q[0]*this.sc,b.y-q[1]*this.sc*b.k);x.stroke()})})}
  for(const bl of g.blades)for(const h of bl.h){const lit=this.lit(this.rv(h.n[0],h.n[1],h.n[2]));this.P(h.p,sh(mx(bl.c,T.leafC,Math.max(0,lit-.6)*.9),.55+.7*lit),0)}
  for(const lp of g.lumps){const p=this.pr(lp.c[0],lp.c[1],lp.c[2]),R=lp.R*.93*this.sc*p.k;
   this.F(p.z-lp.R*.35,()=>{const gd=x.createRadialGradient(p.x-R*.3,p.y-R*.35,R*.1,p.x,p.y,R);gd.addColorStop(0,sh(lp.col,.95));gd.addColorStop(1,sh(lp.col,.5));x.fillStyle=gd;x.beginPath();x.arc(p.x,p.y,R,0,TAU);x.fill()})}
  for(const lf of g.leaves){const nv=this.rv(lf.n[0],lf.n[1],lf.n[2]);if(nv[2]<-.4)continue;const lit=this.lit(nv),k=.5+.72*lit,hl=Math.max(0,lit-.68)*.8,c=lf.c,p=this.pr(lf.p[0],lf.p[1],lf.p[2]),rx=lf.s*this.sc*p.k*.62;
   this.q.push({z:p.z,l:[p.x,p.y,rx,rx*.55,lf.a,`rgb(${(c[0]+(255-c[0])*hl)*k|0},${(c[1]+(255-c[1])*hl)*k|0},${(c[2]+(255-c[2])*hl)*k|0})`]})}
  for(const gl of g.glows){const nv=this.rv(gl.n[0],gl.n[1],gl.n[2]);if(nv[2]<-.2)continue;const p=this.pr(gl.p[0],gl.p[1],gl.p[2]);this.F(p.z+.05,()=>this.dot(p.x,p.y,2.4*p.k*this.sc/70,gl.c,.5+.5*Math.sin(now*2+gl.ph)))}
  if(T.petals)for(let i=0;i<30;i++){const t=(now*.12+i*.137)%1,a=i*2.4+now*.15,q=1+((i*7)%10)/10*1.6,p=this.pr(Math.cos(a)*q+Math.sin(now+i)*.15,5-t*5,Math.sin(a)*q),al=Math.sin(t*Math.PI);
   this.F(p.z+.2,()=>{x.save();x.globalAlpha=al*.9;x.fillStyle='#ffb3ee';x.translate(p.x,p.y);x.rotate(now*1.5+i);x.beginPath();x.ellipse(0,0,.07*this.sc*p.k,.035*this.sc*p.k,0,0,TAU);x.fill();x.restore()})}
 }
 lights(Li,now){
  const key=this.cfg.tree+'-'+this.cfg.lights;if(this._lk!==key){this._lk=key;this._lp=placeLights(this._g,Li)}
  const x=this.x,pts=this._lp.pts,wires=this._lp.wires;
  for(const w of wires){const a=this.pr(w[0][0],w[0][1],w[0][2]),b=this.pr(w[1][0],w[1][1],w[1][2]);
   this.F((a.z+b.z)/2+.1,()=>{x.save();x.strokeStyle=Li.wire;x.lineWidth=Li.type==='cascade'?.8:1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();x.restore()})}
  pts.forEach((q,i)=>{const p=this.pr(q.p[0],q.p[1],q.p[2]),a=.65+.35*Math.sin(now*Li.twk+q.ph),r=Li.size*p.k*this.sc/70;
   this.F(p.z+.15,()=>{
    if(Li.type==='swag'){x.save();x.globalCompositeOperation='lighter';const gd=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3);gd.addColorStop(0,rg('#fffbe0',a));gd.addColorStop(.3,rg(q.c,.8*a));gd.addColorStop(1,rg(q.c,0));x.fillStyle=gd;x.beginPath();x.arc(p.x,p.y,r*3,0,TAU);x.fill();x.restore()}
    else if(Li.type==='stars')this.sstar(p.x,p.y,r*1.6,q.c,a,q.ph);
    else{this.dot(p.x,p.y,r*.9,q.c,a);x.save();x.fillStyle=rg('#ffffff',.8*a);x.beginPath();x.ellipse(p.x,p.y,r*.35,r*.7,0,0,TAU);x.fill();x.restore()}})})
 }
 orns(g,now){
  const O=this.opt('ornaments'),key=this.cfg.tree+'-'+O.n;if(this._ok!==key){this._ok=key;this._op=placeOrn(g,O.n)}
  this._op.forEach((q,i)=>{const p=this.pr(q[0],q[1],q[2]),col=O.cols[i%O.cols.length],s=O.size*this.sc*p.k;
   this.F(p.z+.1,()=>{if(O.kind==='ribbon')this.ribbon(p.x,p.y,s,col);else if(O.kind==='heart')this.heart(p.x,p.y,s,col,i%3,i,now);else this.ball(p.x,p.y,s,col,i%3)})})
 }
 star(S,g,now){
  const G=starGeo(S),R=G.R,cy=g.h+R*.65,yaw=-this.ang+.35+.45*Math.sin(now*.7),c=Math.cos(yaw),s=Math.sin(yaw),x=this.x;
  const tr=v=>[v[0]*c+v[2]*s,cy+v[1],-v[0]*s+v[2]*c],ctr=[0,cy,0],sp=this.pr(0,cy,0);
  this.F(sp.z+.1,()=>this.dot(sp.x,sp.y,R*.55*this.sc*sp.k,S.glow,.55+.15*Math.sin(now*2)));
  G.T.forEach((t,idx)=>{const f=face(tr(t[0]),tr(t[1]),tr(t[2]),ctr),nv=this.rv(f.n[0],f.n[1],f.n[2]);if(nv[2]<=0)return;const lit=this.lit(nv);let col,e;
   if(S.kind==='galaxy'){col=sh(mx(S.cols[(idx*5+(idx>>1))%S.cols.length],'#ffffff',lit*.18),.55+.75*lit);e=S.edge}
   else if(S.kind==='gold'){col=sh(mx(S.dark,S.light,Math.pow(cl(lit*1.15),.9)),1);e=sh(S.dark,.9)}
   else{col=sh(mx(mx(S.dark,S.col,cl(.25+lit*.9)),S.light,Math.max(0,lit-.7)),1)}
   this.P(f.v,col,.3,e)});
  if(S.kind==='glass')this.F(sp.z+.6,()=>{x.save();x.fillStyle='rgba(255,255,255,.55)';x.translate(sp.x-R*.18*this.sc,sp.y-R*.3*this.sc);x.rotate(-.7);x.beginPath();x.ellipse(0,0,R*.28*this.sc,R*.1*this.sc,0,0,TAU);x.fill();x.restore()});
  else this.F(sp.z+.6,()=>{x.save();x.globalCompositeOperation='lighter';for(let k=0;k<10;k+=2){const a=Math.PI/2+k*Math.PI/5,v=tr([R*Math.cos(a),R*Math.sin(a),0]),p=this.pr(v[0],v[1],v[2]),al=cl(.4+.6*Math.sin(now*3+k)),len=R*.7*this.sc*p.k;
   x.strokeStyle=rg(S.glow,al);x.lineWidth=1.2;x.beginPath();x.moveTo(p.x-len,p.y);x.lineTo(p.x+len,p.y);x.moveTo(p.x,p.y-len);x.lineTo(p.x,p.y+len);x.stroke()}x.restore()});
 }
 draw(now){
  const W=this.W,H=this.H;if(!W||!H)return;
  const x=this.x,T=this.opt('tree'),G=this.gifts,v=this.o.view||{};
  x.setTransform(this.d,0,0,this.d,0,0);x.clearRect(0,0,W,H);
  let mr=3;for(const g of G)mr=Math.max(mr,Math.hypot(g.x,g.z)+.7);
  const ts=Math.min(H/7,W/(2*mr*1.1))*(v.zoom||1)*this.zk;this.sc=this.sc?this.sc+(ts-this.sc)*.06:ts;
  this.yo=v.cy!==undefined?v.cy:2.4;this.cx=W/2;this.cy=H/2;
  this.cs=Math.cos(this.ang);this.sn=Math.sin(this.ang);this.cp=Math.cos(this.pitch);this.sp=Math.sin(this.pitch);
  for(const p of this.amb){p.y-=p.v*.016;if(p.y<0)p.y=1;this.dot(p.x*W,p.y*H,p.r*(1+.5*Math.sin(now*2+p.p)),'#fff',.35+.3*Math.sin(now*1.5+p.p))}
  const o0=this.pr(0,0,0),gr=this.sc*mr*1.05;
  x.save();x.translate(o0.x,o0.y);x.scale(1,this.sp);const g1=x.createRadialGradient(0,0,0,0,0,gr);g1.addColorStop(0,'rgba(255,225,245,.5)');g1.addColorStop(.6,'rgba(220,180,255,.22)');g1.addColorStop(1,'rgba(220,180,255,0)');x.fillStyle=g1;x.beginPath();x.arc(0,0,gr,0,TAU);x.fill();x.restore();
  x.fillStyle='rgba(50,15,80,.28)';
  for(const g of G){const p=this.pr(g.x,0,g.z),r=g.s*.3*this.sc*p.k;x.beginPath();x.ellipse(p.x,p.y,r,r*this.sp,0,0,TAU);x.fill()}
  this.q=[];const gm=build(T);this._g=gm;
  this.tree(T,gm,now);this.lights(this.opt('lights'),now);this.orns(gm,now);this.star(this.opt('star'),gm,now);
  const nw=performance.now();this.hits=[];
  for(const g of G){
   const D=CONFIG.gifts[g.design%CONFIG.gifts.length],s=.42*g.s;let yo=0,rot=g.rot;
   if(g.born){const t=(nw-g.born)/1100;if(t<1)yo=3.4*(1-eob(t));else if(!g.landed){g.landed=1;const p=this.pr(g.x,.3,g.z);this.burst(p.x,p.y,18)}}
   if(g.openAt){const t=(nw-g.openAt)/650;if(t>=1){g.openAt=0;if(!g.fired){g.fired=1;if(this.onOpen)this.onOpen(g)}}else{yo+=.45*Math.sin(t*Math.PI);rot+=Math.sin(t*18)*.2*(1-t)}}
   const w=D.w*s,h=D.h*s,d=D.d*s;
   this.box(g.x,g.z,w,h,d,rot,yo,D.box);
   this.box(g.x,g.z,w*1.04,h*1.03,d*.2,rot,yo,D.ribbon,['t','px','nx'],.02);
   this.box(g.x,g.z,w*.2,h*1.03,d*1.04,rot,yo,D.ribbon,['t','pz','nz'],.02);
   const bp=this.pr(g.x,yo+h*1.03+s*.08,g.z),bs=s*.38*this.sc*bp.k;
   this.F(bp.z+.06,()=>this.gbow(bp.x,bp.y,bs,D.ribbon));
   const c=this.pr(g.x,yo+h/2,g.z);this.hits.push({g,x:c.x,y:c.y,z:c.z,r:Math.max(w,d,h)*.75*this.sc*c.k+14});
  }
  this.q.sort((a,b)=>a.z-b.z);
  for(const it of this.q){
   if(it.l){const l=it.l;x.fillStyle=l[5];x.beginPath();x.ellipse(l[0],l[1],l[2],l[3],l[4],0,TAU);x.fill()}
   else if(it.f)it.f();
   else{x.beginPath();it.p.forEach((p,i)=>x[i?'lineTo':'moveTo'](p.x,p.y));x.closePath();x.lineJoin='round';x.fillStyle=it.c;x.fill();
    if(it.e){x.strokeStyle=it.e;x.lineWidth=1}else{x.strokeStyle=it.c;x.lineWidth=.8}x.stroke()}}
  for(const p of this.parts)this.dot(p.x,p.y,p.r,p.c,p.l/p.m);
 }
}
window.TreeView=TreeView;
})();
