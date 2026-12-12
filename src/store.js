{/* Riwayat aduan, utas medsos dan disposisi.
   Di Vercel: disimpan di database bersama (/api/riwayat) supaya semua petugas melihat data yang sama.
   Di tempat lain (mis. file lokal): disimpan di browser ini saja (localStorage). DEMO. */
const KEY='icc-history-v1',T=window.CVdata,O=window.ADdata;
if(T&&O){
 const F=['id','st','ct','resp','by','disp','escTo','log','rating','rtDue','kdSent','kode'];
 const adRec=o=>{const r={};F.forEach(k=>{if(o[k]!==undefined)r[k]=o[k]});return r};
 const refresh=()=>{window.CVrefresh&&window.CVrefresh()};
 /* aduan simulasi "live" hanya berlaku hari ini & dibatasi 40 terbaru, supaya angka tidak menumpuk dari kunjungan sebelumnya */
 const day0=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}));d.setHours(0,0,0,0);return Date.now()-(new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}))-d)};
 const stale=v=>v&&v.live&&(!v.born||v.born<day0());
 const prune=()=>{for(let i=T.length-1;i>=0;i--)if(stale(T[i]))T.splice(i,1);const lv=T.filter(t=>t.live).sort((a,b)=>(b.born||0)-(a.born||0));lv.slice(40).forEach(t=>{const k=T.indexOf(t);if(k>-1)T.splice(k,1)})};
 const isWeb=/^https?:$/.test(location.protocol);
 let mode='local',ver=null,busy=false;const sent={cv:{},ad:{}};
 /* ---- local fallback ---- */
 const loadLocal=()=>{try{const d=JSON.parse(localStorage.getItem(KEY)||'null');
   if(d&&Array.isArray(d.cv)){T.length=0;d.cv.forEach(t=>{if(!stale(t))T.push(t)});prune();(d.ad||[]).forEach(s=>{const o=O.find(x=>x.id===s.id);if(o)Object.assign(o,s)})}}catch(e){}};
 let last='';
 const saveLocal=()=>{try{const j=JSON.stringify({cv:T,ad:O.map(adRec)});if(j!==last){localStorage.setItem(KEY,j);last=j}}catch(e){}};
 /* ---- shared database ---- */
 const apply=d=>{let n=0;
  Object.entries(d.cv||{}).forEach(([id,j])=>{if(sent.cv[id]===j)return;const cur=T.find(t=>t.id===id);
   if(cur&&sent.cv[id]!==undefined&&JSON.stringify(cur)!==sent.cv[id])return; /* ada perubahan lokal yang belum terkirim */
   const v=JSON.parse(j);if(stale(v)){sent.cv[id]=j;return}if(cur){Object.keys(cur).forEach(k=>delete cur[k]);Object.assign(cur,v)}else T.unshift(v);sent.cv[id]=j;n++});
  Object.entries(d.ad||{}).forEach(([id,j])=>{if(sent.ad[id]===j)return;const o=O.find(x=>x.id===id);if(!o)return;
   if(sent.ad[id]!==undefined&&JSON.stringify(adRec(o))!==sent.ad[id])return;Object.assign(o,JSON.parse(j));sent.ad[id]=j;n++});
  if(n)prune();return n};
 const snapshot=()=>{T.forEach(t=>sent.cv[t.id]=sent.cv[t.id]??JSON.stringify(t));O.forEach(o=>sent.ad[o.id]=sent.ad[o.id]??JSON.stringify(adRec(o)))};
 const push=async()=>{const body={cv:{},ad:{}};let n=0;
  T.forEach(t=>{const j=JSON.stringify(t);if(j!==sent.cv[t.id]){body.cv[t.id]=j;n++}});
  O.forEach(o=>{const j=JSON.stringify(adRec(o));if(j!==sent.ad[o.id]){body.ad[o.id]=j;n++}});
  if(!n)return;const r=await fetch('/api/riwayat',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  if(!r.ok)throw new Error('simpan gagal '+r.status);const d=await r.json();
  Object.assign(sent.cv,body.cv);Object.assign(sent.ad,body.ad)};
 const pull=async()=>{const r=await fetch('/api/riwayat'+(ver!=null?'?since='+encodeURIComponent(ver):''),{cache:'no-store'});
  if(!r.ok)throw new Error('baca gagal '+r.status);const d=await r.json();if(d.same)return 0;ver=d.ver;return apply(d)};
 const tick=async()=>{if(busy)return;busy=true;try{await push();if(await pull())refresh();dot('ok')}catch(e){dot('err')}busy=false};
 /* status kecil di judul Manajemen Aduan */
 const dot=s=>{const h=document.querySelector('#adList .s-top');if(!h)return;let b=h.querySelector('.db-st');
  if(!b){b=document.createElement('span');b.className='db-st';h.appendChild(b)}
  b.className='db-st '+s;b.textContent=s==='wait'?'● Menunggu login':mode!=='db'?'● Tersimpan di browser ini':s==='err'?'● Database tidak terjangkau · mencoba lagi':'● Tersinkron · semua petugas'};
 const start=async()=>{
  if(isWeb){try{snapshot();const r=await fetch('/api/riwayat',{cache:'no-store'});
    if(r.status===401){dot('wait');window.addEventListener('icc-login',()=>start(),{once:true});return}
    if(r.ok&&/json/.test(r.headers.get('content-type')||'')){const d=await r.json();if(d&&d.ok){mode='db';ver=d.ver;apply(d);refresh();dot('ok');
     setInterval(tick,3000);window.addEventListener('pagehide',()=>{push().catch(()=>{})});return}}}catch(e){}}
  mode='local';loadLocal();refresh();dot('ok');setInterval(saveLocal,1500);window.addEventListener('pagehide',saveLocal)};
 window.ICChistoryMode=()=>mode;
 window.ICChistoryReset=async()=>{if(mode==='db'){try{const r=await fetch('/api/riwayat',{method:'DELETE'});if(!r.ok){const d=await r.json().catch(()=>({}));window.ICCdenied&&window.ICCdenied(r.status,d.error);return}}catch(e){}}
  localStorage.removeItem(KEY);last='';location.reload()};
 start();
}}
