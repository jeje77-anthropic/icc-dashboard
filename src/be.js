{/* Penghubung ke backend tiket (/api/tiket). Hanya aktif di Vercel; di tempat lain tidak melakukan apa-apa. */
const web=/^https?:$/.test(location.protocol);let on=false;const Q=[];
const nomorOf=r=>{const t=r.cv||null;if(t&&!t.tick)t.tick='AD-'+String(Date.now()).slice(-6);return (t&&t.tick)||r.tick||r.id};
const snapOf=r=>({kanal:r.ch,pelapor:r.u,isi:r.first||r.x,kategori:r.kat,ruas:r.ruas,utas:r.cv?r.id:null,kodeLacak:window.ADkode?window.ADkode(r):undefined});
const send=async j=>{const res=await fetch(j.url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(j.body)});
 if(res.status>=500||res.status===429)throw new Error('server '+res.status);const d=await res.json().catch(()=>({}));
 if(res.status===401||res.status===403||res.status===422)window.ICCdenied&&window.ICCdenied(res.status,d.error);return d};
const flush=async()=>{while(Q.length){try{await send(Q[0]);Q.shift()}catch(e){return}}};
const add=(url,body)=>{if(!on)return;Q.push({url,body});flush()};
window.BEaksi=(r,aksi,data)=>{if(!on||!r)return;const n=nomorOf(r);add('/api/tiket/'+encodeURIComponent(n)+'/aksi',{aksi,...(data||{}),snap:snapOf(r)})};
window.BEbaru=t=>{if(!on||!t)return;add('/api/tiket',{nomor:t.tick,kanal:t.pf,pelapor:t.u,isi:t.msgs[0].x,kategori:t.kat,ruas:t.ruas,utas:t.id,kodeLacak:(t.kode=t.kode||(window.ADkodeBaru&&ADkodeBaru())||undefined)})};
window.BEthread=(t,aksi,data)=>{if(!on||!t)return;if(!t.tick)t.tick='AD-'+String(Date.now()).slice(-6);
 add('/api/tiket/'+encodeURIComponent(t.tick)+'/aksi',{aksi,...(data||{}),snap:{kanal:t.pf,pelapor:t.u,isi:t.msgs[0].x,kategori:t.kat||'Lainnya',ruas:t.ruas||'—',utas:t.id,kodeLacak:(t.kode=t.kode||(window.ADkodeBaru&&ADkodeBaru())||undefined)}})};
window.BEaktif=()=>on;
if(web)fetch('/api/status',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{on=!!(d&&d.ok)&&!!window.ICCuser;if(d&&d.ok&&!on)window.addEventListener('icc-login',()=>{on=true;setInterval(flush,5000)},{once:true});if(on)setInterval(flush,5000)}).catch(()=>{});
}
