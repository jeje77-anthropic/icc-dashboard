/* Dampak komunikasi (masukan mentor): sentimen sebelum vs sesudah info disebar, H-1 s.d. H+7, skor berbobot. DATA DEMO. Ada di Communication Analytics. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sec=$('#cav');if(!sec)return;
const APP='{{APP}}';
const BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const today=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}));today.setHours(0,0,0,0);
const dt=o=>{const d=new Date(today.getTime()+o*864e5);return d.getDate()+' '+BL[d.getMonth()]};
/* tiap kejadian: hari info disebar (H0, relatif hari ini), jumlah percakapan per hari H-1..H+7, porsi negatif & positif per hari, info yang disebar */
const EV=[
 {id:'E1',nm:'Kecelakaan beruntun Japek KM 47',jen:'Kecelakaan',h0:-7,kel:100,info:50,kan:'X, IG Story, '+APP,
  n:[40,100,72,48,30,22,18,15,14],neg:[.62,.78,.61,.44,.33,.27,.24,.22,.21],pos:[.08,.05,.10,.17,.24,.29,.31,.33,.33]},
 {id:'E2',nm:'Preservasi Jagorawi KM 12–18 (3 malam)',jen:'Preservasi',h0:-8,kel:64,info:24,kan:'TikTok, media lokal, IG Feed',
  n:[30,64,58,41,33,26,22,20,19],neg:[.48,.66,.52,.38,.29,.24,.22,.21,.20],pos:[.12,.08,.13,.20,.26,.30,.32,.33,.34]},
 {id:'E3',nm:'Gangguan transaksi gerbang Cikunir',jen:'Transaksi',h0:-6,kel:88,info:12,kan:'X saja',
  n:[25,88,80,66,51,40,33,29,27],neg:[.55,.81,.77,.70,.61,.55,.50,.47,.45],pos:[.07,.04,.05,.07,.10,.12,.14,.15,.16]}];
/* skor dampak berbobot: 50% penurunan porsi negatif, 30% kenaikan porsi positif, 20% penurunan volume (H0 → H+3, H+5, H+7) */
const W={neg:.5,pos:.3,vol:.2};
const score=(e,k)=>{const a=1,b=1+k;const dn=(e.neg[a]-e.neg[b])/e.neg[a],up=(e.pos[b]-e.pos[a])/Math.max(.05,1-e.pos[a]),dv=(e.n[a]-e.n[b])/e.n[a];
 return Math.round(100*(W.neg*Math.max(0,dn)+W.pos*Math.max(0,up)+W.vol*Math.max(0,dv)))};
const lab=s=>s>=50?['Efektif','ok']:s>=30?['Cukup','w']:['Perlu evaluasi','x'];
let sel='E1';
const card=document.createElement('div');card.className='s-c ocd';card.id='ocDamp';sec.appendChild(card);
function chart(e){const Wd=640,Ht=200,pl=34,pb=26,pt=12,X=i=>pl+i*(Wd-pl-12)/8,Y=v=>pt+(1-v)*(Ht-pt-pb);
 const ln=(arr,c)=>`<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${arr.map((v,i)=>X(i)+','+Y(v)).join(' ')}"/>`+arr.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${c}"><title>${Math.round(v*100)}%</title></circle>`).join('');
 const mx=Math.max(...e.n);const bars=e.n.map((v,i)=>`<rect x="${X(i)-9}" y="${Y(v/mx*.6)}" width="18" height="${Ht-pb-Y(v/mx*.6)}" fill="rgba(143,176,216,.22)"><title>${v} percakapan</title></rect>`).join('');
 const grid=[0,.25,.5,.75,1].map(v=>`<line x1="${pl}" x2="${Wd-12}" y1="${Y(v)}" y2="${Y(v)}" stroke="rgba(143,176,216,.15)"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end">${v*100}%</text>`).join('');
 const xl=e.n.map((_,i)=>`<text x="${X(i)}" y="${Ht-8}" text-anchor="middle">${i===0?'H-1':i===1?'H0':'H+'+(i-1)}</text>`).join('');
 return`<svg viewBox="0 0 ${Wd} ${Ht}" class="oc-svg">${grid}${bars}<line x1="${X(1)}" x2="${X(1)}" y1="${pt}" y2="${Ht-pb}" stroke="#f6c21c" stroke-dasharray="4 3"/><text x="${X(1)+5}" y="${pt+10}" class="oc-h0">info disebar</text>${ln(e.neg,'#ef4444')}${ln(e.pos,'#22c55e')}${xl}</svg>`}
function render(){const e=EV.find(x=>x.id===sel);
 card.innerHTML=`<div class="s-ch"><h3>Dampak komunikasi</h3><div class="r">Sentimen sebelum vs sesudah info disebar · H-1 s.d. H+7 · DEMO</div></div>
 <div class="oc-g"><div><table class="s-tbl oc-tb"><tr><th>Kejadian</th><th>Info disebar</th><th>Skor H+3</th><th>Skor H+7</th></tr>${EV.map(x=>{const s3=score(x,3),s7=score(x,7),L=lab(s7);
  return`<tr data-e="${x.id}" class="${x.id===sel?'on':''}"><td><b>${esc(x.nm)}</b><small>${esc(x.jen)} · ${dt(x.h0)} · ${x.kel} keluhan di H0</small></td><td>${x.info} info<small>${esc(x.kan)}</small></td><td>${s3}</td><td><span class="oc-l ${L[1]}">${s7} · ${L[0]}</span></td></tr>`}).join('')}</table>
  <p class="oc-w">Skor 0–100 = 50% turunnya porsi negatif + 30% naiknya porsi positif + 20% turunnya jumlah percakapan, dihitung dari H0 (hari info disebar).</p></div>
 <div><div class="oc-tt"><b>${esc(e.nm)}</b><span><i class="n"></i>Negatif <i class="p"></i>Positif <i class="v"></i>Jumlah percakapan</span></div>${chart(e)}
 <div class="oc-st"><div><small>Negatif H0 → H+3 → H+7</small><b>${Math.round(e.neg[1]*100)}% → ${Math.round(e.neg[4]*100)}% → ${Math.round(e.neg[8]*100)}%</b></div><div><small>Positif H0 → H+7</small><b>${Math.round(e.pos[1]*100)}% → ${Math.round(e.pos[8]*100)}%</b></div><div><small>Percakapan H0 → H+7</small><b>${e.n[1]} → ${e.n[8]}</b></div></div></div></div>`;
 $$('tr[data-e]',card).forEach(r=>r.onclick=()=>{sel=r.dataset.e;render()})}
render();
})();
