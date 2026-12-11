{/* Simpan riwayat aduan, utas medsos dan disposisi di browser (localStorage) supaya tetap ada setelah halaman dimuat ulang. DEMO. */
const KEY='icc-history-v1',T=window.CVdata,O=window.ADdata;
if(T&&O){
 try{const d=JSON.parse(localStorage.getItem(KEY)||'null');
  if(d&&Array.isArray(d.cv)){T.length=0;d.cv.forEach(t=>T.push(t));
   const num=(a,re)=>a.reduce((m,x)=>{const k=String(x).match(re);return k?Math.max(m,+k[1]):m},0);
   window.CVbump&&window.CVbump(num(T.map(t=>t.id),/MS-0?(\d+)/),num(T.map(t=>t.tick||''),/AD-(\d+)/));
   (d.ad||[]).forEach(s=>{const o=O.find(x=>x.id===s.id);if(o)Object.assign(o,s)})}
 }catch(e){}
 const F=['id','st','ct','resp','by','disp','escTo','log'];let last='';
 const save=()=>{try{const j=JSON.stringify({cv:T,ad:O.map(o=>{const r={};F.forEach(k=>{if(o[k]!==undefined)r[k]=o[k]});return r})});if(j!==last){localStorage.setItem(KEY,j);last=j}}catch(e){}};
 setInterval(save,1500);window.addEventListener('pagehide',save);
 window.ICChistoryReset=()=>{localStorage.removeItem(KEY);last='';location.reload()};
 window.CVrefresh&&window.CVrefresh();
}}
