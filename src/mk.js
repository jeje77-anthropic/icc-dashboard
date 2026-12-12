/* Ukuran komunikasi (arahan mentor) untuk kotak angka di atas peta Command Center:
   sebaran aduan per saluran (termasuk aplikasi & call center), topik keluhan terbanyak, sentimen publik. DATA DEMO. */
(function(){
const APP='{{APP}}';
const CHN={X:'X',IG:'Instagram',FB:'Facebook',TT:'TikTok',TH:'Threads',YT:'YouTube',WA:'WhatsApp',CC:'Call center',APP:APP};
const SOC=['X','IG','FB','TT','TH','YT'];
const COL={X:'#94a3b8',IG:'#d6249f',FB:'#1877f2',TT:'#25f4ee',TH:'#a78bfa',YT:'#ef4444',WA:'#22c55e',CC:'#f59e0b',APP:'#0ea5e9'};
const DAYS={hari:[0],kmrn:[1],m7:[0,1,2,3,4,5,6],bln:null},PREV={hari:[1],kmrn:[2],m7:[7,8,9,10,11,12,13],bln:'prev'};
const VS={hari:'kemarin',kmrn:'2 hari lalu',m7:'7 hari sebelumnya',bln:'bulan lalu'};
const pct=(a,b)=>b?Math.round(a/b*100):0;
function sent(p){const S=window.SLdata,M=window.SLmeta;if(!S||!M)return null;const D=864e5,t=new Date(M.NOW);t.setHours(0,0,0,0);const s0=t.getTime();
 const dOf=ts=>Math.floor((s0+D-1-ts)/D),cur=DAYS[p],prev=PREV[p];
 const A=S.filter(c=>cur?cur.includes(dOf(c.ts)):dOf(c.ts)<30),B=prev==='prev'?S.filter(c=>{const d=dOf(c.ts);return d>=30&&d<60}):S.filter(c=>prev.includes(dOf(c.ts)));
 const r=L=>L.length?{neg:L.filter(c=>c.s==='neg').length/L.length,pos:L.filter(c=>c.s==='pos').length/L.length}:null;
 const a=r(A),b=r(B);return{a,b,vs:VS[p],dPos:a&&b?Math.round((a.pos-b.pos)*100):null}}
window.MKcalc=p=>{if(!window.ADrows)return null;const d=DAYS[p]===undefined?[0]:DAYS[p];const R=ADrows().filter(r=>!d||d.includes(r.day)),n=R.length;
 const bc={};R.forEach(r=>{const k=r.ch||'CC';bc[k]=(bc[k]||0)+1});const ch=Object.entries(bc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({k,nm:CHN[k]||k,v,p:pct(v,n),c:COL[k]||'#64748b'}));
 const bk={};R.forEach(r=>{const k=r.kat||'Lainnya';bk[k]=(bk[k]||0)+1});const kat=Object.entries(bk).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({k,v,p:pct(v,n)}));
 return{n,ch,kat,soc:pct(R.filter(r=>SOC.includes(r.ch)).length,n),app:pct(R.filter(r=>r.ch==='APP').length,n),appNm:APP,sent:sent(p)}};
})();
