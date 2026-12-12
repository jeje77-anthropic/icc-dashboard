/* Laporan hasil post di bagian bawah Multichannel Publishing: per hari, 7 hari, 30 hari.
   DATA DEMO yang dibuat tetap (seed), tanggalnya mengikuti hari ini. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sec=$('#pbv');if(!sec)return;
const APPN='{{APP}}';
const KN=[['X','X','X'],['IGF','Instagram Feed','IG'],['IGS','Instagram Story','IG'],['FB','Facebook','FB'],['TT','TikTok','TT'],['TH','Threads','TH'],['WA','WhatsApp Channel','WA'],['APP',APPN+' (notifikasi)','']];
const JN=[['ins','Kecelakaan / insiden'],['pkj','Pekerjaan / preservasi'],['lal','Kepadatan & rekayasa lalin'],['lay','Tarif & layanan'],['edu','Edukasi & kampanye']];
/* kekuatan kanal per jenis info (pengali tingkat interaksi), dipakai untuk membuat pola yang masuk akal */
const FIT={ins:{X:1.5,APP:1.6,WA:1.2,IGS:1.1,IGF:.7,FB:.9,TT:.6,TH:.8},pkj:{TT:1.5,WA:1.4,APP:1.3,IGF:1.0,FB:1.1,X:.8,IGS:.9,TH:.7},lal:{X:1.4,APP:1.5,IGS:1.2,WA:1.1,FB:.8,TT:.7,IGF:.6,TH:.8},lay:{IGF:1.3,FB:1.3,WA:1.2,X:.9,TT:1.0,APP:1.1,IGS:.8,TH:.9},edu:{TT:1.6,IGF:1.4,IGS:1.2,FB:1.0,TH:1.0,X:.7,WA:.8,APP:.5}};
const BASE={X:9000,IGF:14000,IGS:11000,FB:8000,TT:22000,TH:3000,WA:16000,APP:26000};
const TT={ins:['Kecelakaan KM 47 Japek arah Cikampek','Kendaraan terbakar di bahu jalan JORR','Truk mogok lajur 1 Cipularang KM 92'],pkj:['Preservasi Palikanci KM 188 malam ini','Pekerjaan rigid Japek KM 35–37','Perbaikan sambungan Semarang–Solo KM 452'],lal:['Contraflow Japek arah Cikampek dibuka','Antrean GT Cikampek Utama','One way arus balik libur panjang'],lay:['Penyesuaian tarif ruas Jakarta–Cikampek','Cara top-up kartu tol','Layanan derek gratis sampai exit tol terdekat'],edu:['Lapor dengan hashtag lokasi #TolRuasKM','Istirahat setiap 4 jam perjalanan','Cek saldo sebelum masuk tol']};
let seed=20261212;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const now=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}));
const HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const POSTS=[];
(function build(){const T=now();for(let d=0;d<30;d++){const n=d===0?Math.max(2,Math.round(T.getHours()/3)):4+Math.floor(rnd()*4);
 for(let i=0;i<n;i++){const jn=JN[Math.floor(rnd()*JN.length)][0],title=TT[jn][Math.floor(rnd()*3)];const h=d===0?Math.floor(rnd()*Math.max(1,T.getHours())):6+Math.floor(rnd()*16),m=Math.floor(rnd()*60);
  const ks=KN.map(k=>k[0]).filter(()=>rnd()<.55);if(!ks.length)ks.push('X');
  ks.forEach(k=>{const fit=FIT[jn][k]||1,age=d===0?Math.max(.25,(T.getHours()-h)/12):1,reach=Math.round(BASE[k]*(.6+rnd()*.8)*Math.min(1,age+.2));const er=(.018+rnd()*.03)*fit;const inter=Math.round(reach*er);const klik=k==='APP'||k==='WA'?Math.round(reach*(.02+rnd()*.03)*fit):Math.round(inter*(.1+rnd()*.2));
   POSTS.push({d,h,m,jn,title,k,reach,inter,klik})})}}})();
const dayLab=d=>{const t=now();t.setDate(t.getDate()-d);return (d===0?'Hari ini · ':d===1?'Kemarin · ':'')+HR[t.getDay()]+', '+t.getDate()+' '+BL[t.getMonth()]+' '+t.getFullYear()};
const nf=n=>n>=1e6?String(Math.round(n/1e5)/10).replace('.',',')+' jt':n>=1e4?String(Math.round(n/100)/10).replace('.',',')+' rb':String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const pc=x=>String(Math.round(x*1000)/10).replace('.',',')+'%';
const kIc=k=>{const c=(KN.find(x=>x[0]===k)||[])[2];return c&&window.ICCik?ICCik(c,'pr-ik'):`<span class="pr-app">A</span>`};
const kNm=k=>(KN.find(x=>x[0]===k)||[,k])[1];
let P='d7',F='';
const PER={d1:[0,0,'Hari ini'],d7:[0,6,'7 hari terakhir'],d30:[0,29,'30 hari terakhir']};
function agg(L){const r=L.reduce((a,p)=>(a.reach+=p.reach,a.inter+=p.inter,a.klik+=p.klik,a),{reach:0,inter:0,klik:0});r.n=L.length;r.er=r.reach?r.inter/r.reach:0;return r}
function render(){let box=$('#pbRep');if(!box){box=document.createElement('div');box.className='s-c pr';box.id='pbRep';sec.appendChild(box)}
 const [a,b,lab]=PER[P],L=POSTS.filter(p=>p.d>=a&&p.d<=b&&(!F||p.k===F)),S=agg(L);
 const byK=KN.map(([k])=>[k,agg(L.filter(p=>p.k===k))]).filter(x=>x[1].n);const mxR=Math.max(1,...byK.map(x=>x[1].reach));
 const days=[];for(let d=a;d<=b;d++){const D=L.filter(p=>p.d===d);if(D.length)days.push([d,D])}
 const grp=P==='d30'?[0,1,2,3,4].map(w=>[w,L.filter(p=>Math.floor(p.d/7)===w)]).filter(x=>x[1].length):null;
 const bars=[];for(let d=b;d>=a;d--){bars.push([d,agg(L.filter(p=>p.d===d)).reach])}const mxB=Math.max(1,...bars.map(x=>x[1]));
 box.innerHTML=`<div class="s-ch"><h3>Laporan hasil post</h3><div class="r">DATA DEMO · ${esc(lab)}</div></div>
 <div class="pr-bar"><div class="pr-seg">${Object.keys(PER).map(k=>`<button type="button" data-p="${k}" class="${k===P?'on':''}">${PER[k][2].replace(' terakhir','')}</button>`).join('')}</div>
 <div class="pr-ks"><button type="button" data-k="" class="${!F?'on':''}">Semua kanal</button>${KN.map(([k,n])=>`<button type="button" data-k="${k}" class="${F===k?'on':''}">${kIc(k)}${esc(n.replace(' (notifikasi)',''))}</button>`).join('')}</div></div>
 <div class="pr-t"><div><span>Post terbit</span><b>${S.n}</b></div><div><span>Jangkauan</span><b>${nf(S.reach)}</b></div><div><span>Interaksi</span><b>${nf(S.inter)}</b></div><div><span>Tingkat interaksi</span><b>${pc(S.er)}</b></div><div><span>Klik ke info / aplikasi</span><b>${nf(S.klik)}</b></div></div>
 ${bars.length>1?`<div class="pr-ch"><div class="pr-cl">Jangkauan per hari</div><div class="pr-bs">${bars.map(([d,v])=>{const t=now();t.setDate(t.getDate()-d);return`<div title="${esc(dayLab(d))} · ${nf(v)}"><i style="height:${Math.max(2,v/mxB*100)}%"></i><span>${bars.length>10?(d%5===0?t.getDate():''):HR[t.getDay()].slice(0,3)}</span></div>`}).join('')}</div></div>`:''}
 <div class="pr-g"><div><h4>Per kanal</h4><table class="s-tbl pr-tb"><tr><th>Kanal</th><th>Post</th><th>Jangkauan</th><th>Interaksi</th><th>Tingkat</th></tr>${byK.sort((x,y)=>y[1].reach-x[1].reach).map(([k,s])=>`<tr><td>${kIc(k)} ${esc(kNm(k))}</td><td>${s.n}</td><td><div class="pr-hb"><i style="width:${s.reach/mxR*100}%"></i><span>${nf(s.reach)}</span></div></td><td>${nf(s.inter)}</td><td>${pc(s.er)}</td></tr>`).join('')}</table></div>
 <div><h4>Kanal paling efektif per jenis info <small>tingkat interaksi</small></h4><table class="s-tbl pr-mx"><tr><th>Jenis info</th>${KN.map(([k])=>`<th title="${esc(kNm(k))}">${kIc(k)}</th>`).join('')}</tr>${JN.map(([j,n])=>{const row=KN.map(([k])=>{const s=agg(L.filter(p=>p.jn===j&&p.k===k));return s.n?s.er:null});const mx=Math.max(0,...row.filter(x=>x!=null));return`<tr><td>${esc(n)}</td>${row.map(v=>v==null?'<td class="na">–</td>':`<td class="${v===mx?'best':''}" style="--a:${mx?v/mx:0}">${pc(v)}</td>`).join('')}</tr>`}).join('')}</table><p class="pr-n">Kotak bergaris tebal = kanal dengan tingkat interaksi tertinggi untuk jenis info itu pada periode ini.</p></div></div>
 <h4 class="pr-h">Daftar post ${P==='d30'?'per minggu':'per hari'}</h4>
 <div class="pr-ls">${(grp||days).map(([x,D])=>{const s=agg(D);const lb=grp?('Minggu ke-'+(x+1)+' · '+dayLab(Math.min(b,x*7+6)).replace(/^(Hari ini|Kemarin) · /,'')+' s.d. '+dayLab(x*7).replace(/^(Hari ini|Kemarin) · /,'')):dayLab(x);
  return`<details ${x===0||(!grp&&days[0]&&days[0][0]===x)?'open':''}><summary><b>${esc(lb)}</b><span>${s.n} post · jangkauan ${nf(s.reach)} · interaksi ${nf(s.inter)} · ${pc(s.er)}</span></summary><table class="s-tbl pr-tb"><tr><th>${grp?'Tanggal':'Jam'}</th><th>Kanal</th><th>Post</th><th>Jenis</th><th>Jangkauan</th><th>Interaksi</th><th>Tingkat</th><th>Klik</th></tr>${D.sort((p,q)=>p.d-q.d||q.h-p.h||q.m-p.m).map(p=>{const t=now();t.setDate(t.getDate()-p.d);return`<tr><td>${grp?t.getDate()+' '+BL[t.getMonth()]+' ':''}${String(p.h).padStart(2,'0')}.${String(p.m).padStart(2,'0')}</td><td>${kIc(p.k)} ${esc(kNm(p.k))}</td><td>${esc(p.title)}</td><td>${esc((JN.find(j=>j[0]===p.jn)||[])[1])}</td><td>${nf(p.reach)}</td><td>${nf(p.inter)}</td><td>${pc(p.inter/p.reach)}</td><td>${nf(p.klik)}</td></tr>`}).join('')}</table></details>`}).join('')||'<p class="pr-n">Belum ada post di periode ini.</p>'}</div>`;
 $$('[data-p]',box).forEach(x=>x.onclick=()=>{P=x.dataset.p;render()});$$('[data-k]',box).forEach(x=>x.onclick=()=>{F=x.dataset.k;render()})}
window.PBreport={posts:POSTS,agg,KN,JN};
const orig=window.PBrender;if(orig&&!orig._pr){const w=function(){const r=orig.apply(this,arguments);render();return r};w._pr=1;window.PBrender=w;if(window.ICCV&&ICCV.pb)ICCV.pb[3]='PBrender'}
render();
})();
