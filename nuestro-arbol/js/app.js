(function(){
const $=id=>document.getElementById(id),T=CONFIG.texts,cats=CONFIG.categories;
let cfg=null,draft=null,msgs=[],tab='tree',wid=null,sending=false,ready,openId=null;
const prev=new TreeView($('cvC')),main=new TreeView($('cvM'));
const snd=n=>{try{const s=CONFIG.sounds[n];if(s){const a=new Audio(s);a.volume=.5;a.play().catch(()=>{})}}catch(e){}};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2800)};
const modal=(id,on)=>{$(id).classList.toggle('on',!!on);if(id==='giftModal'&&!on)openId=null};
const setBg=c=>{$('custom').style.background=$('main').style.background=cats.find(x=>x.id==='bg').options[c.bg].css};
function show(id){['welcome','custom','main'].forEach(s=>$(s).classList.toggle('on',s===id));prev.stop();main.stop();if(id==='custom')prev.start();if(id==='main')main.start()}
function goMain(){setBg(cfg);main.cfg=cfg;main.gifts=msgs.map(m=>Gifts.toGift(m));show('main')}
/* Cambios en vivo (insertar / modificar / borrar). Idempotente: aplicar dos veces lo mismo no duplica nada. */
function applyMsg(type,m){
 if(type==='delete'){msgs=msgs.filter(x=>x.id!==m.id);main.gifts=main.gifts.filter(g=>g.id!==m.id);if(openId===m.id){openId=null;modal('giftModal',0)};return}
 const i=msgs.findIndex(x=>x.id===m.id);
 if(i<0){msgs.push(m);main.gifts.push(Gifts.toGift(m,$('main').classList.contains('on')))}
 else{msgs[i]=m;const g=main.gifts.find(x=>x.id===m.id);if(g){g.msg=m;Object.assign(g,m.gift)}}}
Store.subscribe(applyMsg);
function goCustom(){draft=Object.assign({tree:0,lights:0,star:0,ornaments:0,bg:0},cfg);prev.cfg=draft;tab='tree';setBg(draft);renderTabs();renderOpts();show('custom')}
function renderTabs(){const b=$('tabs');b.innerHTML='';cats.forEach(c=>{const e=document.createElement('button');e.textContent=c.name;e.className=c.id===tab?'on':'';e.onclick=()=>{tab=c.id;snd('click');renderTabs();renderOpts()};b.append(e)})}
function renderOpts(){
 const c=cats.find(x=>x.id===tab),box=$('opts');box.innerHTML='';
 c.options.forEach((o,i)=>{
  const b=document.createElement('button');b.className='opt'+(draft[tab]===i?' sel':'');let th;
  if(tab==='bg'){th=document.createElement('div');th.style.background=o.css}
  else{th=document.createElement('canvas');const tv=new TreeView(th,{static:true,view:tab==='star'?{zoom:2.6,cy:4.85}:null});tv.cfg=Object.assign({},draft,{[tab]:i});tv.draw(0)}
  th.className='th';const s=document.createElement('span');s.textContent=o.name;b.append(th,s);
  b.onclick=()=>{draft[tab]=i;snd('click');prev.cfg=draft;if(tab==='bg')setBg(draft);box.querySelectorAll('.opt').forEach((e,j)=>e.classList.toggle('sel',j===i))};
  box.append(b)})}
$('save').onclick=async()=>{try{await Store.saveConfig(draft);cfg=Object.assign({},draft);snd('click');goMain()}catch(e){toast(T.error)}};
$('change').onclick=()=>{snd('click');goCustom()};

//MUSICA
const bgm=new Audio('assets/sounds/musica.mp3');bgm.loop=true;bgm.volume=0.1;
$('start').onclick=async()=>{snd('click');bgm.play().catch(()=>{});await ready;cfg?goMain():goCustom()};

//$('start').onclick=async()=>{snd('click');await ready;cfg?goMain():goCustom()};
$('wish').onclick=()=>{snd('click');wid=Gifts.uid();sending=false;$('wTitle').value=$('wText').value='';$('wErr').textContent='';$('send').textContent=T.send;$('send').disabled=true;modal('wishModal',1);setTimeout(()=>$('wText').focus(),250)};
$('wText').oninput=()=>{$('send').disabled=!$('wText').value.trim()};
$('send').onclick=async()=>{
 const text=$('wText').value.trim();if(sending||!text)return;sending=true;$('send').disabled=true;$('wErr').textContent='';
 const m={id:wid,title:$('wTitle').value.trim(),text,date:new Date().toISOString(),gift:Gifts.layout(Math.max(msgs.length,...msgs.map(x=>(x.gift&&x.gift.i!=null?x.gift.i:-1)+1)))};
 let saved;try{saved=await Store.addMessage(m)}catch(e){$('wErr').textContent=T.error;$('send').textContent=T.retry;$('send').disabled=false;sending=false;return}
 applyMsg('insert',saved||m);modal('wishModal',0);snd('send');toast(T.saved);sending=false};
main.onOpen=g=>{openId=g.id;snd('open');$('gTitle').textContent=g.msg.title;$('gTitle').hidden=!g.msg.title;$('gText').textContent=g.msg.text;$('gDate').textContent=Gifts.fmt(g.msg.date);modal('giftModal',1)};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>modal(b.closest('.modal').id,0));
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('pointerdown',e=>{if(e.target===m&&m.id==='giftModal')modal(m.id,0)}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal('giftModal',0)});
async function boot(){
 if(/[?&]reset/.test(location.search)){await Store.reset();history.replaceState(null,'',location.pathname)}
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
 document.querySelectorAll('[data-p]').forEach(e=>e.placeholder=T[e.dataset.p]);document.title=T.title;
 for(let i=0;i<26;i++){const s=document.createElement('i');s.className='sp';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;$('welcome').append(s)}
 const fail=e=>{console.error(e);toast(T.offline)};
 try{cfg=await Store.getConfig()}catch(e){fail(e)}
 try{msgs=await Store.getMessages()}catch(e){fail(e)}
}
ready=boot();
})();
