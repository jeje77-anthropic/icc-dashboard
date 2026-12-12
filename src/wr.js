/* ===== War room: angka di atas peta, pilihan periode, jumlah laporan per ruas, pekerjaan berlangsung. DEMO ===== */
(function(){
const box=document.getElementById('mapbox'),svg=document.getElementById('imap');if(!box||!svg)return;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NS='http://www.w3.org/2000/svg';
const RU={merak:'Tangerang–Merak',jakci:'Jakarta–Cikampek',jago:'Jagorawi',jorr:'JORR',cipu:'Cipularang',palik:'Palikanci',pant:'Pejagan–Pemalang',smgsolo:'Semarang–Solo',solong:'Solo–Ngawi',ngsby:'Ngawi–Kertosono',sbyprob:'Surabaya–Gempol',mlg:'Pandaan–Malang',bali:'Bali Mandara',medan:'Belmera',kual:'Medan–Kualanamu',balsam:'Balikpapan–Samarinda',manbit:'Manado–Bitung'};
/* jumlah laporan per ruas per periode (DEMO). "hari" ditambah otomatis setiap ada laporan live */
const C={
 hari:{jakci:16,jorr:9,jago:5,cipu:4,palik:6,pant:3,smgsolo:4,solong:2,ngsby:3,sbyprob:7,merak:4,mlg:2,bali:1,medan:2,kual:1,balsam:1,manbit:0},
 kmrn:{jakci:22,jorr:12,jago:7,cipu:6,palik:4,pant:5,smgsolo:3,solong:3,ngsby:2,sbyprob:5,merak:6,mlg:3,bali:2,medan:3,kual:1,balsam:2,manbit:1},
 m7:{jakci:131,jorr:78,jago:44,cipu:39,palik:41,pant:27,smgsolo:30,solong:18,ngsby:21,sbyprob:46,merak:37,mlg:16,bali:11,medan:19,kual:8,balsam:12,manbit:5},
 bln:{jakci:162,jorr:97,jago:55,cipu:47,palik:52,pant:33,smgsolo:38,solong:22,ngsby:26,sbyprob:58,merak:45,mlg:20,bali:14,medan:23,kual:10,balsam:15,manbit:6}};
const K={hari:{resp:'8,5',sel:'92,4%'},kmrn:{resp:'9,8',sel:'97,1%'},m7:{resp:'10,4',sel:'96,4%'},bln:{resp:'11,2',sel:'96,2%'}};
const WORK=[
 {rd:'palik',f:.55,ruas:'Palikanci',km:'KM 188',x:'Preservasi rigid · lajur 1 ditutup',jam:'21.00–04.00',st:'berlangsung'},
 {rd:'jakci',f:.3,ruas:'Jakarta–Cikampek',km:'KM 35–37',x:'Preservasi · lajur 2 ditutup',jam:'21.00–04.00',st:'berlangsung'},
 {rd:'smgsolo',f:.4,ruas:'Semarang–Solo',km:'KM 452',x:'Perbaikan sambungan siar muai',jam:'09.00–15.00',st:'berlangsung'},
 {rd:'jorr',f:.6,ruas:'JORR',km:'KM 27',x:'Pembersihan saluran · bahu jalan',jam:'22.00–03.00',st:'nanti malam'}];
let P='hari';
const BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function tgl(){const t=(document.querySelector('.clock small')||{}).textContent||'';const m=t.match(/(\d{1,2})\s+(\w{3})\s+(\d{4})/);return m?{d:+m[1],b:m[2],y:m[3]}:{d:8,b:'Des',y:'2026'}}
function jam(){return((document.querySelector('.clock b')||{}).textContent||'').slice(0,5).replace(':','.')}
function rng(){const t=tgl(),H=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
 const dt=new Date(+t.y,BL.indexOf(t.b),t.d),day=x=>{const d=new Date(dt);d.setDate(d.getDate()-x);return d};
 const f=d=>H[d.getDay()]+' '+d.getDate()+' '+BL[d.getMonth()]+' '+d.getFullYear();
 if(P==='hari')return f(dt)+' · 00.00–'+jam()+' WIB';
 if(P==='kmrn')return f(day(1))+' · 00.00–23.59 WIB';
 if(P==='m7'){const a=day(6);return a.getDate()+' '+BL[a.getMonth()]+' – '+dt.getDate()+' '+BL[dt.getMonth()]+' '+t.y+' · 7 hari'}
 return '1 – '+dt.getDate()+' '+BL[dt.getMonth()]+' '+t.y+' · bulan ini'}
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
function belumOld(){let n=0;(window.CVdata||[]).forEach(t=>{if(t.st!=='selesai'&&!(t.msgs||[]).some(m=>m.w==='us'))n++});(window.ADdata||[]).forEach(o=>{if(o.st==='belum')n++});return n}
function insiden(){const S=(window.CC2&&CC2.SEG)||[];return S.filter(s=>s.st==='ambang'||s.st==='cek').length}

/* ---------- HUD di atas peta ---------- */
const hud=document.createElement('div');hud.className='wr-hud';
const mapw=box.closest('.mapw')||box.parentElement;mapw.insertBefore(hud,mapw.firstChild);
const row=document.createElement('div');row.className='wr-row';box.parentElement.insertBefore(row,box);row.appendChild(box);
const sd=document.createElement('aside');sd.className='wr-sd';row.appendChild(sd);
const hint=box.querySelector('.mhint');if(hint)hint.style.display='none';
const LAB={hari:'Hari ini',kmrn:'Kemarin',m7:'7 hari',bln:'Bulan ini'};
const ST=()=>window.ADstats?ADstats(P):null;
const f1=x=>x==null?'–':String(Math.round(x*10)/10).replace('.',',');
function mkTiles(){const M=window.MKcalc?MKcalc(P):null,pl=LAB[P].toLowerCase();if(!M)return'';const t=M.kat.slice(0,3),s=M.sent&&M.sent.a,d=M.sent&&M.sent.dPos;
 return`<div class="go wr-mc" data-go="kanal" title="Lihat aduan per saluran"><span>Aduan per saluran <em>${pl}</em></span><div class="wr-mb">${M.ch.map(c=>`<i style="width:${c.p}%;background:${c.c}" title="${esc(c.nm)} ${c.p}%"></i>`).join('')}</div><div class="wr-ml">${M.ch.slice(0,3).map(c=>`<span><i style="background:${c.c}"></i>${esc(c.nm)} <b>${c.p}%</b></span>`).join('')}</div><small class="wr-ms">Medsos ${M.soc}% · ${esc(M.appNm)} ${M.app}%</small></div>
  <div class="go wr-mt" data-go="topik" title="Buka aduan topik teratas"><span>Topik terbanyak <em>${pl}</em></span>${t.length?`<b class="wr-mtb">${t[0].p}%<small> · </small>${esc(t[0].k)}</b><div class="wr-ml">${t.slice(1).map(x=>`<span>${esc(x.k)} <b>${x.p}%</b></span>`).join('')}</div>`:'<b>–</b>'}</div>
  <div class="go" data-go="sen" title="Buka Social Listening"><span>Sentimen positif <em>${pl}</em></span><b>${s?Math.round(s.pos*100):'–'}<small>%</small></b>${d==null?'':`<small class="wr-md ${d>0?'up':d<0?'dn':''}">${d>0?'▲':d<0?'▼':''} ${Math.abs(d)} poin vs ${esc(M.sent.vs)}</small>`}</div>`}
function hudDraw(){box.querySelectorAll(':scope > .wr-k').forEach(x=>x.remove());const c=C[P],k=K[P],pl=LAB[P].toLowerCase(),S=ST();
 hud.innerHTML=`<div class="wr-top"><div class="wr-seg">${Object.keys(LAB).map(x=>`<button type="button" data-p="${x}" class="${x===P?'on':''}">${LAB[x]}</button>`).join('')}</div>
 <div class="wr-rng"><b>Data: ${esc(rng())}</b><span>diperbarui ${esc(((document.querySelector('.clock b')||{}).textContent||'').slice(0,8))}</span></div></div>
 <div class="wr-k">
  <div class="go" data-go="masuk" title="Buka daftar aduan ${pl}"><span>Laporan masuk <em>${pl}</em></span><b>${S?S.masuk:sum(c)}</b></div>
  <div class="go" data-go="sel" title="Buka aduan yang sudah selesai"><span>Selesai <em>${pl}</em></span><b>${S?(S.pct==null?'–':f1(S.pct)+'%'):k.sel}${S?`<small> ${S.selesai}/${S.masuk}</small>`:''}</b></div>
  <div class="now r go" data-go="ad" title="Buka aduan yang belum ditangani"><span>Belum ditangani <em class="n">sekarang</em></span><b>${S?S.belum:belumOld()}</b></div>
  ${mkTiles()}
 </div>`;
 hud.querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{e.stopPropagation();P=b.dataset.p;hudDraw();bub();prDraw()});
 const go=(sel,fn)=>{const el=hud.querySelector('[data-go="'+sel+'"]');if(el)el.onclick=e=>{e.stopPropagation();if(window.WLexit)WLexit();fn()}};
 go('masuk',()=>window.ADgo&&ADgo({p:P,lab:'Laporan masuk · '+LAB[P]}));
 go('resp',()=>{const S=ST();window.ADgo&&ADgo({p:P,lab:'Rata-rata respons · '+LAB[P],note:S&&S.resp!=null?'rata-rata '+f1(S.resp)+' mnt dari '+S.nResp+' aduan yang sudah dibalas':'belum ada aduan yang dibalas'})});
 go('sel',()=>window.ADgo&&ADgo({p:P,st:'selesai',lab:'Selesai · '+LAB[P]}));
 go('ad',()=>window.ADgo&&ADgo({p:'bln',st:'belum',lab:'Belum ditangani · sekarang'}));

 go('kanal',()=>{const M=window.MKcalc&&MKcalc(P);if(!M)return;ICC.modal('<h2>Aduan per saluran · '+esc(LAB[P])+' · '+M.n+' aduan</h2><div class="wr-chm">'+M.ch.map(c=>'<button type="button" data-ch="'+esc(c.k)+'"><i style="background:'+c.c+'"></i><b>'+esc(c.nm)+'</b><u><s style="width:'+c.p+'%;background:'+c.c+'"></s></u><em>'+c.p+'%</em><small>'+c.v+' aduan</small></button>').join('')+'</div><p class="wr-chs">Media sosial '+M.soc+'% · '+esc(M.appNm)+' '+M.app+'%</p>');
  document.querySelectorAll('.wr-chm [data-ch]').forEach(b=>b.onclick=()=>{const k=b.dataset.ch,c=M.ch.find(x=>x.k===k);window.ICC&&ICC.closeModal&&ICC.closeModal();window.ADgo&&ADgo({p:P,ch:k,lab:LAB[P]+' · '+(c?c.nm:k)})})});
 go('topik',()=>{const M=window.MKcalc&&MKcalc(P);if(M&&M.kat[0])window.ADgo&&ADgo({p:P,kat:M.kat[0].k,lab:LAB[P]+' · '+M.kat[0].k})});
 go('sen',()=>window.ICCshow&&ICCshow('sl'));
 go('wk',()=>{const W=WORK.filter(w=>w.st==='berlangsung');ICC.modal('<h2>Pekerjaan berlangsung · '+W.length+'</h2><div class="wr-wkm">'+W.map(w=>'<div><b>'+esc(w.ruas)+' · '+esc(w.km)+'</b><span>'+esc(w.x)+'</span><em>'+esc(w.jam)+' · berlangsung</em></div>').join('')+'</div>')});
 const pr=hud.querySelector('[data-go="pre"]');if(pr)pr.onclick=e=>{e.stopPropagation();if(window.WLexit)WLexit();const el=document.getElementById('cc2Pre');el&&el.scrollIntoView({behavior:'smooth'})};
 ['pointerdown','mousedown','wheel','touchstart'].forEach(ev=>hud.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
 /* kotak angka ditaruh di dalam peta (melayang di atas peta) */
 const kk=hud.querySelector('.wr-k');if(kk){kk.classList.add('wr-ov');box.appendChild(kk);['pointerdown','mousedown','wheel','touchstart','dblclick'].forEach(ev=>kk.addEventListener(ev,e=>e.stopPropagation(),{passive:true}))}}

/* ---------- jumlah laporan per ruas di peta ---------- */
const G=document.createElementNS(NS,'g');G.setAttribute('class','wr-g');svg.appendChild(G);
const pathOf=rd=>svg.querySelector('.rd[data-k="'+rd+'"] path.vis');
G.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.wr-b');if(!g)return;e.stopPropagation();if(window.WLexit)WLexit();window.ADgo&&ADgo({p:P,rd:g.dataset.rd,lab:'Ruas '+RU[g.dataset.rd]+' · '+LAB[P]})});
function bub(){const S=ST(),c=S?Object.fromEntries(Object.keys(RU).map(k=>[k,S.perRuas[k]||0])):C[P],mx=Math.max(...Object.values(c),1);G.innerHTML='';
 Object.keys(RU).forEach(rd=>{const p=pathOf(rd);if(!p)return;const n=c[rd]||0;if(!n)return;const q=p.getPointAtLength(p.getTotalLength()*.5);
  const g=document.createElementNS(NS,'g');g.setAttribute('class','wr-b '+(n/mx>.55?'h':n/mx>.25?'m':'l'));g.dataset.x=q.x;g.dataset.y=q.y;
  g.dataset.rd=rd;g.innerHTML=`<title>${esc(RU[rd])} · ${n} laporan · klik untuk membuka daftar · ${LAB[P].toLowerCase()} (${esc(rng())})</title><circle></circle><text>${n}</text>`;G.appendChild(g)});
 WORK.forEach(w=>{const p=pathOf(w.rd);if(!p)return;const q=p.getPointAtLength(p.getTotalLength()*w.f);const g=document.createElementNS(NS,'g');g.setAttribute('class','wr-w'+(w.st==='berlangsung'?'':' nx'));g.dataset.x=q.x;g.dataset.y=q.y;
  g.innerHTML=`<title>${esc(w.ruas)} ${esc(w.km)} · ${esc(w.x)} · ${esc(w.jam)} · ${esc(w.st)}</title><rect></rect><text>⚒</text>`;G.appendChild(g)});
 scale(true)}
let lastK=0;
function scale(force){const m=svg.getScreenCTM(),k=m&&m.a?m.a:1;if(!force&&Math.abs(k-lastK)<1e-4)return;lastK=k;
 const OFF=[[14,-14],[14,14],[-14,-14],[-14,14],[30,0],[-30,0],[0,-30],[0,30],[28,-24],[-28,24],[28,24],[-28,-24]],done=[];
 [...G.querySelectorAll('.wr-b')].sort((A,B)=>+B.querySelector('text').textContent-+A.querySelector('text').textContent).forEach(g=>{const x=+g.dataset.x,y=+g.dataset.y,r=11/k,c=g.querySelector('circle'),t=g.querySelector('text');
  let cx=x+14/k,cy=y-14/k;for(const o of OFF){const X=x+o[0]/k,Y=y+o[1]/k;if(done.every(d=>Math.hypot(d[0]-X,d[1]-Y)>2.15*r)){cx=X;cy=Y;break}}done.push([cx,cy]);
  c.setAttribute('cx',cx);c.setAttribute('cy',cy);c.setAttribute('r',r);c.setAttribute('stroke-width',1.5/k);t.setAttribute('x',cx);t.setAttribute('y',cy+4/k);t.setAttribute('font-size',11/k)});
 G.querySelectorAll('.wr-w').forEach(g=>{const x=+g.dataset.x,y=+g.dataset.y,s=16/k,r=g.querySelector('rect'),t=g.querySelector('text');
  r.setAttribute('x',x-s/2);r.setAttribute('y',y-s/2);r.setAttribute('width',s);r.setAttribute('height',s);r.setAttribute('rx',3/k);r.setAttribute('stroke-width',1.5/k);t.setAttribute('x',x);t.setAttribute('y',y+4/k);t.setAttribute('font-size',11/k)})}
(function loop(){scale();requestAnimationFrame(loop)})();

/* ---------- daftar pekerjaan berlangsung ---------- */
const pr=document.createElement('div');pr.className='wr-pr';sd.appendChild(pr);
const wk=document.createElement('div');wk.className='wr-wk';sd.appendChild(wk);
function prDraw(){const S=ST();if(!S){pr.innerHTML='';return}const L=Object.entries(S.perRuas).sort((a,b)=>b[1]-a[1]).slice(0,5);
 pr.innerHTML=`<h5>Ruas prioritas <span>${esc(LAB[P].toLowerCase())}</span></h5>`+(L.length?L.map(([k,n])=>{const lv=n>=4?['Tinggi','h']:n>=2?['Sedang','m']:['Rendah','l'];return`<div class="wr-pi" data-rd="${k}" title="Buka aduan ruas ini"><div><b>${esc(RU[k])}</b><span>${n} aduan</span></div><em class="${lv[1]}">${lv[0]}</em></div>`}).join(''):'<p class="wr-e">Belum ada aduan di periode ini.</p>');
 pr.querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>{if(window.WLexit)WLexit();window.ADgo&&ADgo({p:P,rd:x.dataset.rd,lab:'Ruas '+RU[x.dataset.rd]+' · '+LAB[P]})})}
function wkDraw(){wk.innerHTML=`<h5>Pekerjaan <span>sekarang</span></h5>`+WORK.map(w=>`<div class="${w.st==='berlangsung'?'':'nx'}"><b>${esc(w.ruas)} · ${esc(w.km)}</b><span>${esc(w.x)}</span><i>${esc(w.jam)} · ${esc(w.st)}</i></div>`).join('');
 ['pointerdown','mousedown','wheel','touchstart'].forEach(ev=>wk.addEventListener(ev,e=>e.stopPropagation(),{passive:true}))}

/* ---------- laporan live menambah angka "hari ini" ---------- */
document.addEventListener('lv:new',e=>{const d=e.detail||{};if(d.rd&&C.hari[d.rd]!=null){C.hari[d.rd]++;if(P==='hari'){bub();const g=[...G.querySelectorAll('.wr-b')].find(x=>x.querySelector('title').textContent.startsWith(RU[d.rd]));if(g){g.classList.add('up');setTimeout(()=>g.classList.remove('up'),1600)}}}hudDraw()});
hudDraw();bub();wkDraw();const bdg=()=>{const S=window.ADstats&&ADstats('bln');const n=[...document.querySelectorAll('.side .nv')].find(x=>x.textContent.includes('Manajemen Aduan'));const b=n&&n.querySelector('.bd');if(S&&b){b.textContent=S.proses;n.title='Manajemen Aduan Publik · '+S.proses+' aduan masih diproses ('+S.belum+' belum ditangani)'}};bdg();setInterval(()=>{hudDraw();bub();bdg();prDraw()},5000);prDraw();document.addEventListener("lv:new",()=>setTimeout(()=>{hudDraw();bub()},600));
window.WR={C,setP:p=>{P=p;hudDraw();bub()}};
})();
