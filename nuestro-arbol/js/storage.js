/* ALMACENAMIENTO. Misma API de siempre (getConfig, saveConfig, getMessages, addMessage, deleteMessage, reset),
   más Store.subscribe(cb) para cambios en vivo y Store.mode ('supabase' | 'local').
   Modo Supabase: solo si hay URL+clave (funciona con http(s) y con doble clic en file://). Si no, usa localStorage (modo prueba). */
(function(){
const K='arbol_deseos_v1',KC='arbol_cache_v1',CFG=window.SUPABASE_CONFIG||{};
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
const save=d=>localStorage.setItem(K,JSON.stringify(d)); /* puede lanzar error: la app lo muestra */
const cache=(k,v)=>{try{const c=JSON.parse(localStorage.getItem(KC))||{};if(v===undefined)return c[k];c[k]=v;localStorage.setItem(KC,JSON.stringify(c))}catch(e){}};
const useSB=!!(CFG.url&&CFG.key&&/^(https?|file):$/.test(location.protocol)&&window.supabase);
const FIELDS=['tree','lights','star','ornaments','bg'];
const toMsg=r=>({id:r.id,title:r.title||'',text:r.text,date:r.created_at,gift:r.gift});

/* ---------- Modo local (prueba) ---------- */
const local={
 async getConfig(){return load().config||null},
 async saveConfig(c){const d=load();d.config=c;save(d)},
 async getMessages(){return load().messages||[]},
 async addMessage(m){const d=load();d.messages=d.messages||[];if(!d.messages.some(x=>x.id===m.id)){d.messages.push(m);save(d)}return m},
 async deleteMessage(id){const d=load();d.messages=(d.messages||[]).filter(x=>x.id!==id);save(d)},
 async reset(){localStorage.removeItem(K)},
 subscribe(){return()=>{}}
};
if(!useSB){window.Store=Object.assign({mode:'local'},local);return}

/* ---------- Modo Supabase ---------- */
const sb=supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true}});
let uidP=null,chan=null,status='',listeners=[],known=null;
const emit=(t,m)=>listeners.forEach(f=>{try{f(t,m)}catch(e){console.error(e)}});
/* Sesión anónima persistente: se crea una vez y se reutiliza en ese navegador. */
function uid(){return uidP||(uidP=(async()=>{
 let {data:{session}}=await sb.auth.getSession();
 if(!session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}
 return session.user.id})().catch(e=>{uidP=null;throw e}))}
async function fetchAll(){
 await uid();
 const {data,error}=await sb.from('messages').select('id,title,text,created_at,gift').order('created_at',{ascending:true});
 if(error)throw error;const l=data.map(toMsg);cache('messages',l);return l}
/* Compara con lo último conocido y emite insert/update/delete (sirve de respaldo si Realtime falla). */
async function sync(){
 const l=await fetchAll(),old=known||new Map(),now=new Map(l.map(m=>[m.id,m]));
 old.forEach((m,id)=>{if(!now.has(id))emit('delete',{id})});
 now.forEach((m,id)=>{const o=old.get(id);if(!o)emit('insert',m);else if(JSON.stringify(o)!==JSON.stringify(m))emit('update',m)});
 known=now}
function startRealtime(){
 if(chan)return;
 chan=sb.channel('messages-feed').on('postgres_changes',{event:'*',schema:'public',table:'messages'},p=>{
  if(p.eventType==='DELETE'){known&&known.delete(p.old.id);emit('delete',{id:p.old.id})}
  else{const m=toMsg(p.new);const had=known&&known.has(m.id);known&&known.set(m.id,m);emit(had?'update':'insert',m)}
 }).subscribe(s=>{status=s;if(s==='SUBSCRIBED')sync().catch(()=>{})});
 /* Respaldo: si Realtime no está conectado, consulta cada 15 s; además al volver a la pestaña. */
 setInterval(()=>{if(status!=='SUBSCRIBED')sync().catch(()=>{})},15000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync().catch(()=>{})});
 window.addEventListener('online',()=>sync().catch(()=>{}))}

window.Store={
 mode:'supabase',
 async getConfig(){
  try{const id=await uid();const {data,error}=await sb.from('tree_config').select(FIELDS.join(',')).eq('user_id',id).maybeSingle();
   if(error)throw error;cache('config',data||null);return data||null}
  catch(e){const c=cache('config');if(c!==undefined)return c;throw e}},
 async saveConfig(c){
  const id=await uid();const row={user_id:id};FIELDS.forEach(k=>row[k]=c[k]|0);
  const {error}=await sb.from('tree_config').upsert(row,{onConflict:'user_id'});if(error)throw error;cache('config',c)},
 async getMessages(){
  try{const l=await fetchAll();known=new Map(l.map(m=>[m.id,m]));startRealtime();return l}
  catch(e){startRealtime();const c=cache('messages');if(c)return c;throw e}},
 /* El id lo genera la app una sola vez por mensaje: reintentar nunca duplica. */
 async addMessage(m){
  const id=await uid();
  const {data,error}=await sb.from('messages').insert({id:m.id,user_id:id,title:m.title||null,text:m.text,gift:m.gift}).select('id,title,text,created_at,gift').single();
  if(error){
   if(error.code==='23505'){ /* ya se había guardado en un intento anterior */
    const r=await sb.from('messages').select('id,title,text,created_at,gift').eq('id',m.id).maybeSingle();
    if(r.data){known&&known.set(m.id,toMsg(r.data));return toMsg(r.data)}}
   throw error}
  const s=toMsg(data);known&&known.set(s.id,s);return s},
 async deleteMessage(id){await uid();const {error}=await sb.from('messages').delete().eq('id',id);if(error)throw error},
 /* ?reset solo limpia la copia local: nunca borra datos online. */
 async reset(){localStorage.removeItem(K);localStorage.removeItem(KC)},
 subscribe(f){listeners.push(f);return()=>{listeners=listeners.filter(x=>x!==f)}}
};})();
