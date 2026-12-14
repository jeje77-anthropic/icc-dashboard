/* Live aduan di peta Command Center (DEMO). Setiap mention baru soal ruas tol:
   pop-up di peta + masuk Live Social Feed + (keluhan/pertanyaan) utas baru di Percakapan Medsos,
   yang otomatis tampil di Manajemen Aduan Publik sebagai "Belum ditangani". */
{const svg=document.getElementById('imap'),box=document.getElementById('mapbox');
if(svg&&box){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CH={X:['X','#111'],IG:['IG','linear-gradient(135deg,#f5c529,#3767d0)'],FB:['f','#3969d1'],TT:['TT','#111'],TH:['@','#5b4bb7']};
const LAB={Keluhan:'k',Pertanyaan:'q',Apresiasi:'a'};
const POOL=[
 {pf:'X',u:'@andra_demo',rd:'jakci',f:.55,ruas:'Japek · KM 47',kat:'Info lalu lintas',type:'Pertanyaan',sent:'neu',x:'KM 47 arah Cikampek sudah dibuka lagi belum lajurnya? Mau berangkat sekarang. #TolJapekKM47'},
 {pf:'X',u:'@bimo_demo',rd:'jakci',f:.56,ruas:'Japek · KM 47',kat:'Kecelakaan',type:'Keluhan',sent:'neg',x:'Ada kecelakaan di KM 47 arah Cikampek, lajur kanan ketutup, antre panjang #TolJapekKM47'},
 {pf:'IG',u:'@nadia.demo',rd:'jakci',f:.92,ruas:'Japek · GT Cikampek Utama',kat:'Antrean gerbang',type:'Keluhan',sent:'neg',x:'Antrean GT Cikampek Utama panjang banget, gardu yang buka cuma sedikit.'},
 {pf:'TT',u:'@mudik_demo',rd:'palik',f:.5,ruas:'Palikanci · KM 200',kat:'Info lalu lintas',type:'Pertanyaan',sent:'neu',x:'Pekerjaan jalan di Palikanci sampai jam berapa ya? Lajur kanan ditutup.'},
 {pf:'X',u:'@bayu_demo',rd:'jago',f:.6,ruas:'Jagorawi · KM 30',kat:'Penerangan jalan',type:'Keluhan',sent:'neg',x:'Lampu jalan KM 30 arah Bogor mati lagi, gelap banget malam ini.'},
 {pf:'FB',u:'Rahmat (demo)',rd:'cipu',f:.7,ruas:'Cipularang · KM 92',kat:'Kerusakan jalan / klaim',type:'Keluhan',sent:'neg',x:'Ada lubang cukup dalam di KM 92 arah Bandung, hati-hati.'},
 {pf:'IG',u:'@trip.keluarga',rd:'pant',f:.6,ruas:'Batang–Semarang · rest area KM 379',kat:'Fasilitas rest area',type:'Apresiasi',sent:'pos',x:'Rest area KM 379 bersih dan nyaman, terima kasih petugas!'},
 {pf:'X',u:'@ojol_demo',rd:'jorr',f:.5,ruas:'JORR · Pondok Indah',kat:'Info lalu lintas',type:'Keluhan',sent:'neg',x:'JORR arah Pondok Indah padat merayap sejak 30 menit, ada apa?'},
 {pf:'TH',u:'@sinta_demo',rd:'smgsolo',f:.4,ruas:'Semarang–Solo · KM 450',kat:'Transaksi / saldo',type:'Keluhan',sent:'neg',x:'Saldo kartu kepotong dua kali di gerbang Salatiga.'},
 {pf:'TT',u:'@roadtrip_demo2',rd:'ngsby',f:.3,ruas:'Ngawi–Kertosono · KM 600',kat:'Info lalu lintas',type:'Pertanyaan',sent:'neu',x:'Kalau malam di tol Ngawi–Kertosono ada patroli ga ya? Mau lewat jam 1.'},
 {pf:'X',u:'@fajar_demo',rd:'merak',f:.85,ruas:'Jakarta–Tangerang · KM 18',kat:'Kendaraan mogok',type:'Keluhan',sent:'neg',x:'Truk mogok di bahu jalan KM 18 arah Tangerang, belum ada petugas.'},
 {pf:'IG',u:'@lala.demo',rd:'balsam',f:.5,ruas:'Balikpapan–Samarinda',kat:'Fasilitas rest area',type:'Pertanyaan',sent:'neu',x:'Di tol Balsam sudah ada SPBU belum ya di rest area-nya?'},
 {pf:'FB',u:'Dewi (demo)',rd:'medan',f:.4,ruas:'Belmera · GT Tanjung Mulia',kat:'Antrean gerbang',type:'Apresiasi',sent:'pos',x:'Gerbang Tanjung Mulia sekarang cepat, tidak antre lagi. Mantap!'},
 {pf:'X',u:'@rizky_demo',rd:'solong',f:.5,ruas:'Solo–Ngawi · KM 538',kat:'Kerusakan jalan / klaim',type:'Keluhan',sent:'neg',x:'Sambungan jembatan di KM 538 Solo–Ngawi bikin mobil terbanting, tolong dicek.'},
 {pf:'IG',u:'@malang.trip',rd:'mlg',f:.6,ruas:'Pandaan–Malang · GT Singosari',kat:'Antrean gerbang',type:'Pertanyaan',sent:'neu',x:'GT Singosari arah Malang antre, ada gardu tambahan nggak?'},
 {pf:'TT',u:'@pasuruan_demo',rd:'sbyprob',f:.75,ruas:'Gempol–Pasuruan · KM 790',kat:'Penerangan jalan',type:'Keluhan',sent:'neg',x:'PJU di Gempol–Pasuruan KM 790 mati beberapa titik, gelap.'},
 {pf:'FB',u:'Andi (demo)',rd:'kual',f:.5,ruas:'Kualanamu–Tebing Tinggi · KM 40',kat:'Info lalu lintas',type:'Pertanyaan',sent:'neu',x:'Ke Tebing Tinggi lewat tol Kualanamu lancar nggak sore ini?'},
 {pf:'IG',u:'@bali.demo',rd:'bali',f:.5,ruas:'Nusa Dua–Benoa · GT Ngurah Rai',kat:'Transaksi / saldo',type:'Keluhan',sent:'neg',x:'Kartu ditolak di GT Ngurah Rai padahal saldo cukup.'},
 {pf:'X',u:'@bitung_demo',rd:'manbit',f:.5,ruas:'Manado–Bitung · KM 25',kat:'Fasilitas rest area',type:'Pertanyaan',sent:'neu',x:'Tol Manado–Bitung sudah ada rest area belum ya?'},
 {pf:'TH',u:'@surabaya_demo',rd:'ngsby',f:.85,ruas:'Surabaya–Mojokerto · GT Waru',kat:'Antrean gerbang',type:'Apresiasi',sent:'pos',x:'GT Waru pagi ini lancar, petugasnya sigap. Terima kasih!'}];
let i=0,on=true,timer=null,n=0;const MAX=60;
const lay=document.createElement('div');lay.className='lv-lay';box.appendChild(lay);const NS='http://www.w3.org/2000/svg',G=document.createElementNS(NS,'g');G.setAttribute('class','lv-g');svg.appendChild(G);
/* toggle chip in the map header */
const head=box.closest('.card')&&box.closest('.card').querySelector('.ch .r');
const chip=document.createElement('button');chip.className='lv-chip on';chip.type='button';chip.title='Aduan baru dari medsos muncul di peta';
chip.innerHTML='<i></i>Live aduan';if(head)head.prepend(chip);
chip.onclick=()=>{on=!on;chip.classList.toggle('on',on);chip.lastChild.textContent=on?'Live aduan':'Live aduan (jeda)';if(on)plan(1200);else clearTimeout(timer)};
const sp=o=>{const p=svg.querySelector('.rd[data-k="'+o.rd+'"] path.vis');if(!p)return null;return p.getPointAtLength(p.getTotalLength()*o.f)};
const pt=o=>{const p=svg.querySelector('.rd[data-k="'+o.rd+'"] path.vis');if(!p)return null;const L=p.getTotalLength(),q=p.getPointAtLength(L*o.f),m=p.getScreenCTM(),b=box.getBoundingClientRect();
 if(!m)return null;const P=svg.createSVGPoint();P.x=q.x;P.y=q.y;const s=P.matrixTransform(m);return{x:s.x-b.left,y:s.y-b.top,w:b.width,h:b.height}};
const live=[],PG=[];let loop=false;
const place=()=>{const b=box.getBoundingClientRect();
 const m=svg.getScreenCTM(),k=m&&m.a?m.a:1;PG.forEach(g=>{g.core.setAttribute('r',7/k);g.core.setAttribute('stroke-width',2/k);g.ring.setAttribute('r',7/k);g.ring.setAttribute('stroke-width',2/k);g.hit.setAttribute('r',14/k)});
 /* pop-up tidak saling menumpuk: coba 4 posisi di sekitar titik, kalau semua bertabrakan geser di bawah pop-up sebelumnya */
 const used=[],B=lay.getBoundingClientRect();document.querySelectorAll('#pop,#mapbox > .wr-k.wr-ov,#mapbox .mz,#mapbox .zoom,#mapbox [class*="zm"]').forEach(x=>{if(!x.offsetParent||x===lay)return;const a=x.getBoundingClientRect();if(a.width&&a.height)used.push({x:a.left-B.left,y:a.top-B.top,w:a.width,h:a.height})});const hit=(r)=>used.some(u=>r.x<u.x+u.w+6&&r.x+r.w+6>u.x&&r.y<u.y+u.h+6&&r.y+r.h+6>u.y);
 live.forEach(c=>{const p=pt(c.o);if(!p)return;const ew=c.el.offsetWidth||280,eh=c.el.offsetHeight||140,cl=(v,a,z)=>Math.max(a,Math.min(z,v));
  const r0=p.x>p.w*.6,u0=p.y>p.h*.45,cand=[[r0,u0],[r0,!u0],[!r0,u0],[!r0,!u0]].map(([rt,up])=>({rt,x:cl(rt?p.x-14-ew:p.x+14,8,p.w-ew-8),y:cl(up?p.y-eh-12:p.y+12,8,p.h-eh-8),w:ew,h:eh}));
  let r=cand.find(q=>!hit(q));if(!r){let best=null,bd=1e9;for(let y=8;y<=p.h-eh-8;y+=24)for(let x=8;x<=p.w-ew-8;x+=24){const q={rt:false,x,y,w:ew,h:eh};if(hit(q))continue;const d=Math.hypot(x+ew/2-p.x,y+eh/2-p.y);if(d<bd){bd=d;best=q}}r=best||cand[0]}
  used.push(r);c.el.classList.toggle('lv-l',r.rt);c.el.style.left=(r.rt?r.x+ew:r.x)+'px';c.el.style.top=r.y+'px';
  c.el.style.visibility=(p.x<0||p.y<0||p.x>p.w||p.y>p.h)?'hidden':''});
 if(live.length||PG.length)requestAnimationFrame(place);else loop=false};
const run=()=>{if(!loop){loop=true;requestAnimationFrame(place)}};
const feed=o=>{const f=document.querySelector('.fcard .feed');if(!f)return;const d=document.createElement('div');d.className='fi lv-new';d.style.cursor='pointer';
 const c=CH[o.pf]||CH.X;d.innerHTML=`<div class="chi" style="background:${c[1]}">${c[0]}</div><div style="flex:1"><div class="h"><b>${esc(o.u)}</b><span>· baru saja</span><span class="lab ${LAB[o.type]}">${o.type}</span></div><p>${esc(o.x)}</p><div class="ai"><span class="aib">✦ AI</span>${esc(o.ruas)} · ${o.t?'utas <b>#'+o.t.id+'</b> dibuat':'tidak perlu tindak lanjut'}</div></div>`;
 d.onclick=()=>o.t?window.CVopen(o.t.id):window.ICC.toast('Apresiasi · tidak perlu tindak lanjut','g');f.prepend(d);setTimeout(()=>d.classList.remove('lv-new'),2500);
 const all=f.querySelectorAll('.fi');if(all.length>14)all[all.length-1].remove()};
const card=o=>{const old=live.find(c=>c.o===o);if(old){old.el.classList.add('lv-hl');setTimeout(()=>old.el.classList.remove('lv-hl'),600);return}
 const el=document.createElement('div');el.className='lv-pop';const c=CH[o.pf]||CH.X;
 el.innerHTML=`<div class="lv-h"><span class="lv-ch" style="background:${c[1]}">${c[0]}</span><b>${esc(o.u)}</b><span class="lab ${LAB[o.type]}">${o.type}</span><button class="lv-x" title="Tutup">×</button></div>
 <div class="lv-r">📍 ${esc(o.ruas)} · ${esc(o.kat)}</div><p>${esc(o.x)}</p>
 <div class="lv-b">${o.t?`<button data-a="cv">Balas di Percakapan Medsos</button><button data-a="ad">🎫 Tiket ${esc(o.t.tick||o.t.id)} · Disposisi</button>`:'<span>Apresiasi · tidak perlu tindak lanjut</span>'}</div>`;
 /* paling banyak 2 pop-up tampil; yang paling lama ditutup (kecuali sedang disorot mouse) */
 live.filter(r=>!r.dying&&!r.el.matches(':hover')).slice(0,Math.max(0,live.filter(r=>!r.dying).length-1)).forEach(r=>r.kill&&r.kill());
 lay.append(el);const rec={o,el};live.push(rec);run();
 const kill=()=>{if(rec.dying)return;rec.dying=1;el.classList.add('lv-out');setTimeout(()=>{el.remove();const k=live.indexOf(rec);if(k>-1)live.splice(k,1)},400)};
 rec.kill=kill;let tm=setTimeout(kill,9000);el.onmouseenter=()=>clearTimeout(tm);el.onmouseleave=()=>{tm=setTimeout(kill,3000)};
 el.querySelector('.lv-x').onclick=kill;
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{kill();b.dataset.a==='cv'?window.CVopen(o.t.id):window.ADopen(o.t.id)})};
const pop=()=>{if(!on)return;if(n>=MAX){on=false;chip.classList.remove('on');chip.lastChild.textContent='Live aduan (selesai demo)';return}
 const base=POOL[i%POOL.length];i++;n++;const o=Object.assign({},base);if(i>POOL.length)o.u=o.u.replace('demo','demo'+Math.ceil(i/POOL.length));
 const isA=o.type!=='Apresiasi';if(isA&&window.CVnew)o.t=window.CVnew(o);window.ADrefresh&&window.ADrefresh();
 feed(o);try{document.dispatchEvent(new CustomEvent('lv:new',{detail:o}))}catch(e){}
 const q=sp(o);if(!q){plan();return}
 const col=o.sent==='neg'?'r':o.sent==='pos'?'g':'y',g={o};
 const mk=(t,c)=>{const e=document.createElementNS(NS,'circle');e.setAttribute('cx',q.x);e.setAttribute('cy',q.y);e.setAttribute('class',c);return e};
 g.el=document.createElementNS(NS,'g');g.el.setAttribute('class','lv-pg '+col);g.ring=mk(0,'lv-ring');g.core=mk(0,'lv-core');g.hit=mk(0,'lv-hit');
 g.el.append(g.ring,g.core,g.hit);G.append(g.el);PG.push(g);if(PG.length>6){const x=PG.shift();x.el.remove()}
 g.hit.addEventListener('pointerdown',e=>e.stopPropagation());g.hit.addEventListener('mousedown',e=>e.stopPropagation());
 g.hit.addEventListener('click',e=>{e.stopPropagation();card(o)});
 const ttl=document.createElementNS(NS,'title');ttl.textContent=o.u+' · '+o.ruas+' (klik untuk buka)';g.hit.append(ttl);
 setTimeout(()=>{g.el.remove();const j=PG.indexOf(g);if(j>-1)PG.splice(j,1)},45000);
 card(o);run();
 plan()};
const plan=ms=>{clearTimeout(timer);timer=setTimeout(pop,ms??(3000+Math.random()*2000))};
plan(1200);
window.LVpause=()=>{on=false;clearTimeout(timer);chip.classList.remove('on')};}}
