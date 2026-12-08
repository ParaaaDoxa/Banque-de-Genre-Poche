/* Poche · synchro Google Drive (dossier caché appDataFolder, accès limité à Poche).
   Hors ligne d'abord : tout est écrit sur l'appareil, Drive est rattrapé dès que possible.
   Fusion : pour chaque idée ou défi, la version la plus récente (_u) gagne ; les suppressions (_del) aussi. */
(()=>{
const CLIENT_ID='1040691315040-q8a60k0fklu06t7sv3tnd8nrfv7gag3q.apps.googleusercontent.com';
const SCOPE='https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file';
const FSCOPE='https://www.googleapis.com/auth/drive.file',FICHES='Poche-fiches.json',FID='poche-drive-fiches-id',FSUM='poche-drive-fiches-sum',ADIR='Poche-audio',ADID='poche-drive-adir-id',AMAP='poche-drive-audio-vis';
const FILE='poche-data.json',COLS=['ideas','defis'],TK='poche-drive-token',ON='poche-drive-on',LAST='poche-drive-last',AUP='poche-drive-audio',ADEL='poche-drive-audio-del';
const API='https://www.googleapis.com/drive/v3/files',UP='https://www.googleapis.com/upload/drive/v3/files';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
let tokenClient=null,busy=false,again=false,timer=null,state='';

function hasFiles(){try{const t=JSON.parse(ls.get(TK)||'null');return !!(t&&String(t.sc||'').includes(FSCOPE))}catch(e){return false}}
function token(){try{const t=JSON.parse(ls.get(TK)||'null');return t&&t.exp>Date.now()+60e3?t.t:null}catch(e){return null}}
function loadGis(){return new Promise((ok,ko)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return ok();
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>ok();s.onerror=()=>ko(new Error('gis'));document.head.appendChild(s)})}
/* Le module Google est préparé à l'avance : au toucher, la fenêtre doit s'ouvrir tout de suite,
   sinon Chrome la bloque sans rien dire. */
let pending=null;
function prepare(){return loadGis().then(()=>{if(!tokenClient)tokenClient=google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:SCOPE,
  callback:r=>{const p=pending;pending=null;if(r&&r.access_token){ls.set(TK,JSON.stringify({t:r.access_token,exp:Date.now()+(+r.expires_in||3600)*1000,sc:String(r.scope||'')}));ls.set(ON,'1');p&&p.ok()}else p&&p.ko()},
  error_callback:()=>{const p=pending;pending=null;p&&p.ko()}})})}
function login(){ /* synchrone jusqu'à l'ouverture de la fenêtre */
  return new Promise((ok,ko)=>{pending={ok,ko};tokenClient.requestAccessToken({prompt:ls.get(ON)&&hasFiles()?'':'consent'})});
}
async function api(url,opt={}){
  const t=token();if(!t){const e=new Error('auth');e.auth=true;throw e}
  const r=await fetch(url,Object.assign({},opt,{headers:Object.assign({Authorization:'Bearer '+t},opt.headers||{})}));
  if(r.status===401){ls.set(TK,null);const e=new Error('auth');e.auth=true;throw e}
  if(!r.ok)throw new Error('http '+r.status);return r;
}
function merge(local,remote){
  let changed=false;const out=Object.assign({},local);
  for(const id in (remote||{})){const R=remote[id],L=out[id];if(!R||typeof R!=='object')continue;
    if(!L||(+R._u||0)>(+L._u||0)){out[id]=R;changed=true}}
  /* oublie les traces de suppression de plus de 120 jours */
  const old=Date.now()-120*864e5;for(const id in out)if(out[id]._del&&(+out[id]._u||0)<old)delete out[id];
  return {out,changed};
}
async function sync(){
  if(busy){again=true;return}
  if(!ls.get(ON))return show('off');
  if(!navigator.onLine)return show('offline');
  if(!token())return show('auth');
  busy=true;show('busy');
  try{
    const q=encodeURIComponent(`name='${FILE}'`);
    const list=await (await api(`${API}?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime)&orderBy=modifiedTime desc`)).json();
    const f=list.files&&list.files[0];let remote={};
    if(f)remote=await (await api(`${API}/${f.id}?alt=media`)).json().catch(()=>({}));
    const S=window.PocheStore,doc={format:'poche-drive',v:1,saved:Date.now()};
    for(const c of COLS){const loc=S.read(c),m=merge(loc,remote[c]);doc[c]=m.out;
      if(m.changed||Object.keys(m.out).length!==Object.keys(loc).length){S.write(c,m.out,true);S.emit(c)}}
    const body=JSON.stringify(doc);
    if(f)await api(`${UP}/${f.id}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body});
    else{const b='poche'+Date.now(),meta=JSON.stringify({name:FILE,parents:['appDataFolder'],mimeType:'application/json'});
      await api(`${UP}?uploadType=multipart`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},
        body:`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--`})}
    await syncAudio();
    await syncFiches().catch(()=>{});
    ls.set(LAST,String(Date.now()));show('ok');
  }catch(e){show(e.auth?'auth':navigator.onLine?'err':'offline')}
  finally{busy=false;if(again){again=false;soon()}}
}
/* Fiches pour la Banque : copie lisible des idées dans un fichier VISIBLE de Drive (Poche-fiches.json).
   La Banque le lit avec le connecteur Google Drive. Envoi à part : la fusion ci-dessus n'est pas touchée.
   drive.file : Poche ne voit que les fichiers qu'elle a créés elle-même. */
async function syncFiches(){
  if(!hasFiles()||typeof window.PocheBank!=='function')return;
  const m=window.PocheStore.read('ideas'),fiches=[],vis=await syncAudioVisible(m).catch(()=>jget(AMAP)||{});
  for(const id in m){const x=m[id];if(!x||x._del)continue;try{const f=Object.assign({id,updated:+x._u||0},window.PocheBank(x));
    (Array.isArray(x.takes)?x.takes:[]).forEach(t=>{const v=t&&vis[t.id],o=v&&f.takes.find(k=>k.created===t.created&&k.inst===t.inst);if(o){o.file=v.name;o.drivePath=ADIR+'/'+v.name;o.driveId=v.id}});
    fiches.push(f)}catch(e){}}
  fiches.sort((a,b)=>(b.created||0)-(a.created||0));
  const body=JSON.stringify({format:'poche-fiches',v:1,app:'Poche',fiches}),sum=fiches.length+':'+body.length+':'+fiches.reduce((s,f)=>s+f.updated,0)+':'+Object.keys(vis).sort().join(',');
  let fid=ls.get(FID);if(fid&&ls.get(FSUM)===sum)return;
  const full=JSON.stringify(Object.assign({saved:Date.now()},JSON.parse(body)));
  if(fid){const r=await fetch(`${UP}/${fid}?uploadType=media`,{method:'PATCH',headers:{Authorization:'Bearer '+token(),'Content-Type':'application/json'},body:full});
    if(r.status===404){fid=null;ls.set(FID,null)}else if(!r.ok)throw new Error('http '+r.status)}
  if(!fid){const q=encodeURIComponent(`name='${FICHES}' and trashed=false`);
    const l=await (await api(`${API}?q=${q}&fields=files(id)`)).json();fid=l.files&&l.files[0]&&l.files[0].id;
    if(fid)await api(`${UP}/${fid}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:full});
    else{const b='poche'+Date.now(),meta=JSON.stringify({name:FICHES,mimeType:'application/json',description:'Fiches de Poche, lues par la Banque de Genres. Mis à jour automatiquement.'});
      fid=(await (await api(`${UP}?uploadType=multipart&fields=id`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},
        body:`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${full}\r\n--${b}--`})).json()).id}
    ls.set(FID,fid)}
  ls.set(FSUM,sum);
}
/* Prises audio visibles : dossier « Poche-audio » à la racine de Drive, un WAV par prise (lisible par la Banque).
   Envoyé une fois par prise ; une prise effacée dans Poche est retirée du dossier. */
async function audioDir(){
  let id=ls.get(ADID);if(id){const r=await fetch(`${API}/${id}?fields=id,trashed`,{headers:{Authorization:'Bearer '+token()}});if(r.ok&&!(await r.json()).trashed)return id}
  const q=encodeURIComponent(`name='${ADIR}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
  const l=await (await api(`${API}?q=${q}&fields=files(id)`)).json();id=l.files&&l.files[0]&&l.files[0].id;
  if(!id)id=(await (await api(`${API}?fields=id`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:ADIR,mimeType:'application/vnd.google-apps.folder',description:'Prises audio de Poche, lues par la Banque de Genres.'})})).json()).id;
  ls.set(ADID,id);return id}
async function syncAudioVisible(m){
  const T=window.PocheTakeFile;if(!T)return jget(AMAP)||{};
  const vis=jget(AMAP)||{},want={};
  for(const id in m){const x=m[id];if(!x||x._del||!Array.isArray(x.takes))continue;x.takes.forEach((t,i)=>{if(t&&t.id)want[t.id]={x,t,i}})}
  for(const tid in vis)if(!want[tid]){await api(`${API}/${vis[tid].id}`,{method:'DELETE'}).catch(()=>{});delete vis[tid];ls.set(AMAP,JSON.stringify(vis))}
  const todo=Object.keys(want).filter(tid=>!vis[tid]);if(!todo.length)return vis;
  const dir=await audioDir();
  for(const tid of todo){const {x,t,i}=want[tid];let f;try{f=await T(x,t,i)}catch(e){continue}
    show('busy');const b='poche'+Date.now(),meta=JSON.stringify({name:f.name,parents:[dir],mimeType:f.type});
    const body=new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: ${f.type}\r\n\r\n`,f.data,`\r\n--${b}--`]);
    const r=await (await api(`${UP}?uploadType=multipart&fields=id`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})).json();
    vis[tid]={id:r.id,name:f.name};ls.set(AMAP,JSON.stringify(vis))}
  return vis}
/* prises audio : un fichier Drive par prise (take-<id>), envoyé une fois, téléchargé seulement quand on l'écoute */
const jget=k=>{try{return JSON.parse(ls.get(k)||'null')}catch(e){return null}};
async function remoteTakes(){const out={};let pt='';
  do{const r=await (await api(`${API}?spaces=appDataFolder&q=${encodeURIComponent("name contains 'take-'")}&fields=nextPageToken,files(id,name)&pageSize=1000${pt?'&pageToken='+pt:''}`)).json();
    (r.files||[]).forEach(f=>out[f.name.slice(5)]=f.id);pt=r.nextPageToken||''}while(pt);return out}
async function syncAudio(){
  const A=window.PocheAssets;if(!A)return;
  const up=jget(AUP)||{},dels=jget(ADEL)||[],local=await A.ids();
  if(!dels.length&&local.every(id=>up[id]))return;
  const remote=await remoteTakes();
  for(const id of dels.slice()){if(remote[id])await api(`${API}/${remote[id]}`,{method:'DELETE'}).catch(()=>{});
    delete up[id];dels.splice(dels.indexOf(id),1);ls.set(ADEL,JSON.stringify(dels))}
  for(const id of local){if(up[id])continue;
    if(remote[id]){up[id]=remote[id];continue}
    const blob=await A.get(id);if(!blob)continue;show('busy');
    const b='poche'+Date.now(),meta=JSON.stringify({name:'take-'+id,parents:['appDataFolder'],mimeType:blob.type||'application/octet-stream'});
    const body=new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${b}\r\nContent-Type: ${blob.type||'application/octet-stream'}\r\n\r\n`,blob,`\r\n--${b}--`]);
    const r=await (await api(`${UP}?uploadType=multipart&fields=id`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})).json();
    up[id]=r.id;ls.set(AUP,JSON.stringify(up))}
  ls.set(AUP,JSON.stringify(up));
}
async function fetchAudio(id){
  if(!token()||!navigator.onLine)return null;
  const up=jget(AUP)||{};let fid=up[id];
  if(!fid){const r=await (await api(`${API}?spaces=appDataFolder&q=${encodeURIComponent(`name='take-${id}'`)}&fields=files(id)`)).json();fid=r.files&&r.files[0]&&r.files[0].id}
  if(!fid)return null;
  const blob=await (await api(`${API}/${fid}?alt=media`)).blob();up[id]=fid;ls.set(AUP,JSON.stringify(up));return blob;
}
function audioDeleted(id){if(!ls.get(ON))return;const d=jget(ADEL)||[];if(!d.includes(id)){d.push(id);ls.set(ADEL,JSON.stringify(d))}soon()}
function soon(ms=2500){clearTimeout(timer);timer=setTimeout(sync,ms)}
function ago(){const l=+ls.get(LAST);if(!l)return '';const m=Math.round((Date.now()-l)/6e4);return m<1?'à l\'instant':m<60?'il y a '+m+' min':'il y a '+Math.round(m/60)+' h'}
const TXT={off:'☁ Drive : se connecter',auth:'↻ Drive : reconnecter',offline:'◌ Hors ligne',
  busy:'↻ Synchro…',wait:'◌ Préparation de Google…',ready:'☁ Touche encore pour te connecter',err:'✕ Drive : réessayer'};
function show(s){state=s;const b=document.getElementById('bSync');if(!b)return;
  b.textContent=s==='ok'?(hasFiles()?'✓ Drive '+ago():'☁ Drive : autoriser la Banque'):TXT[s]||'';b.setAttribute('aria-busy',s==='busy'||s==='wait');b.classList.toggle('act',['off','auth','err','ready'].includes(s)||(s==='ok'&&!hasFiles()))}
function tap(){
  if(state==='busy'||state==='wait')return;
  if(token()&&state!=='off'&&hasFiles()){sync();return}
  if(!navigator.onLine){show('offline');return}
  if(!tokenClient){show('wait');prepare().then(()=>show('ready')).catch(()=>show('err'));return}
  login().then(sync,()=>show(ls.get(ON)?'auth':'off'));
}
function logout(){const t=token();ls.set(TK,null);ls.set(ON,null);ls.set(LAST,null);ls.set(AUP,null);ls.set(ADEL,null);ls.set(FID,null);ls.set(FSUM,null);ls.set(ADID,null);ls.set(AMAP,null);
  if(t&&window.google&&google.accounts)try{google.accounts.oauth2.revoke(t)}catch(e){}show('off')}

window.PocheSync={sync,tap,logout,fetchAudio,audioDeleted,changed:()=>{if(ls.get(ON))soon()}};
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('bSync');if(b)b.onclick=tap;show(ls.get(ON)?(token()?'ok':'auth'):'off');sync();if(navigator.onLine)prepare().catch(()=>{})});
window.addEventListener('online',()=>{soon(500);prepare().catch(()=>{})});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')soon(500)});
setInterval(()=>{if(state==='ok')show('ok')},60e3);
})();
