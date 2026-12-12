/* ===== Revisi coach: KPI live, deteksi dini (pra-kejadian), verifikasi, otonomi AI, hashtag lokasi ===== */
(function(){
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const OPS='{{OPS}}',APP='{{APP}}';
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const toast=(m,c)=>window.ICC&&ICC.toast(m,c||'b');
const now=()=>{const c=(document.querySelector('.clock b')?.textContent||'').slice(0,5);if(/^\d\d:\d\d$/.test(c))return c.replace(':','.');const d=new Date();return String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')};
const main=$('.main');const grids=main?$$(':scope > .grid',main):[];const kpis=main&&main.querySelector(':scope > .kpis');
if(!main||!kpis||grids.length<2)return;

/* ---------- aturan otonomi (ambang) ---------- */
const RULE={n:5,akun:3,mnt:15,seg:5,esc:10,kw:/korban|terguling|terbakar|kebakaran/i};

/* ---------- data DEMO: segmen KM dari hashtag ---------- */
const TAG=x=>String(x).replace(/#Tol[A-Za-z]+KM\d+/g,m=>'<b class="htg">'+m+'</b>');
const SEG=[
 {id:'sby',ruas:'Surabaya–Gempol',arah:'arah Gempol',a:30,b:35,st:'pantau',cams:[30.8,31.4,33.1],inc:31.4,reps:[
  {u:'@arif_sby',t:'14.18',x:'Macet total arah Sidoarjo, kayaknya ada truk berhenti #TolSurabayaKM31',src:'hashtag',km:31},
  {u:'@nadia.krn',t:'14.20',x:'Ada asap dari truk di bahu jalan, hati-hati yang lewat #TolSurabayaKM32',src:'hashtag',km:32},
  {u:'@arif_sby',t:'14.22',x:'Masih belum gerak sama sekali #TolSurabayaKM31',src:'hashtag',km:31},
  {u:'@bonx.id',t:'14.23',x:'Kecelakaan di KM 31 arah Gempol, lajur kanan ketutup',src:'teks "KM 31"',km:31}]},
 {id:'jpk',ruas:'Jakarta–Cikampek',arah:'arah Cikampek',a:45,b:50,st:'verif',vby:'Operator '+OPS+' (DEMO)',vt:'14.05',vres:'Kecelakaan KM 47 · lajur 3–4 ditutup',cams:[45.6,47.1,48.9],inc:47.1,reps:[
  {u:'@andra_demo',t:'13.52',x:'Ada tabrakan di KM 47 arah Cikampek, macet panjang #TolJapekKM47',src:'hashtag',km:47},
  {u:'@rina_demo',t:'13.55',x:'Lajur kanan ditutup, ada mobil derek #TolJapekKM47',src:'hashtag',km:47},
  {u:'@komuter_demo',t:'13.57',x:'Antre dari KM 45 #TolJapekKM45',src:'hashtag',km:45},
  {u:'@putri_demo',t:'13.58',x:'Kecelakaan KM 47 ya min? sudah 20 menit gak gerak',src:'teks "KM 47"',km:47},
  {u:'@dimas.bks',t:'14.00',x:'Info dong KM 46 arah Cikampek ada apa #TolJapekKM46',src:'hashtag',km:46},
  {u:'@sari.cbt',t:'14.01',x:'Petugas sudah datang di KM 47 #TolJapekKM47',src:'hashtag',km:47}]},
 {id:'cpl',ruas:'Cikopo–Palimanan',arah:'arah Cirebon',a:120,b:125,st:'pantau',cams:[121.2,123.5],reps:[
  {u:'@mudik_demo',t:'13.40',x:'Jalan bergelombang lumayan di #TolCipaliKM122',src:'hashtag',km:122},
  {u:'@trucker.id',t:'14.02',x:'Hati-hati ada lubang lajur 1 #TolCipaliKM121',src:'hashtag',km:121}]}];
const UNK=[
 {u:'@yoga_sda',t:'14.19',x:'Kecelakaan di tol Surabaya ya? macet parah banget',why:'ruas umum, tanpa KM'},
 {u:'@lia.smg',t:'14.11',x:'Jalan rusak di tol arah Semarang, ban saya hampir pecah',why:'tanpa ruas pasti & KM'},
 {u:'@ojol_demo',t:'14.07',x:'Tol dalam kota macet banget ada apa ini',why:'tanpa KM'}];
const SIM=[
 {seg:'sby',ms:6000,r:{u:'@rara_dmn',t:'',x:'Mobil di belakang truk ikut berhenti, antre sampai KM 30 #TolSurabayaKM31',src:'hashtag',km:31}},
 {seg:'sby',ms:15000,r:{u:'@hendra.sby',t:'',x:'Truk terguling di #TolSurabayaKM31, ada yang luka?',src:'hashtag',km:31}}];
let sel='sby';const LOG=[];
const akun=s=>new Set(s.reps.map(r=>r.u)).size;
const over=s=>s.reps.length>=RULE.n&&akun(s)>=RULE.akun;
function addLog(x){LOG.unshift({t:now(),x});audit('⚡ Otomatis oleh AI',x);renderLog()}

/* ---------- KPI live ---------- */
function belum(){let n=0,h=0;const cv=window.CVdata||[],ad=window.ADdata||[];
 cv.forEach(t=>{if(t.st!=='selesai'&&!(t.msgs||[]).some(m=>m.w==='us'))n++;if((t.day??0)===0&&t.st!=='selesai')h++});
 ad.forEach(o=>{if(o.st==='belum')n++});return{n,h:Math.min(h,n)}}
const k0=kpis.children[0],k1=kpis.children[1];
[k0,k1].forEach(k=>{const c=k.cloneNode(false);k.parentNode.replaceChild(c,k)});
const K0=kpis.children[0],K1=kpis.children[1];
K0.classList.add('cc2-k');K1.classList.add('cc2-k');
K0.onclick=()=>window.ADgo?ADgo({p:'bln',st:'belum',lab:'Belum ditangani · sekarang'}):window.ICCshow&&ICCshow('ad');K1.onclick=()=>$('#cc2Pre').scrollIntoView({behavior:'smooth',block:'start'});
const f1=x=>x==null?'–':String(Math.round(x*10)/10).replace('.',',');
function kpiDay(S){if(!S)return;const T=[...kpis.children],kr=T.find(k=>/Rata-rata Respons/i.test(k.textContent)),ks=T.find(k=>/Tingkat Penyelesaian/i.test(k.textContent));
 if(kr){const v=kr.querySelector('.v');if(v)v.innerHTML=f1(S.resp)+'<small>menit</small>';kr.title='Dihitung dari '+S.nResp+' aduan yang sudah dibalas hari ini';if(!kr.dataset.go){kr.dataset.go=1;kr.classList.add('cc2-k');kr.onclick=()=>window.ADgo&&ADgo({p:'hari',lab:'Rata-rata respons · Hari ini',note:'dari '+S.nResp+' aduan yang sudah dibalas'})}}
 if(ks){const v=ks.querySelector('.v');if(v)v.innerHTML=(S.pct==null?'–':f1(S.pct)+'%')+'<small>'+S.selesai+'/'+S.masuk+'</small>';if(!ks.dataset.go){ks.dataset.go=1;ks.classList.add('cc2-k');ks.onclick=()=>window.ADgo&&ADgo({p:'hari',st:'selesai',lab:'Selesai · Hari ini'})}}}
function kpi(){const S=window.ADstats?ADstats('hari'):null,b=S?{n:S.belum,h:S.masuk,p:S.proses}:belum(),need=SEG.filter(s=>s.st==='ambang'||s.st==='cek').length;
 K0.innerHTML=`<div class="kic" style="background:#4a1220;color:#ff8a95">📄</div><div><div class="l">Aduan belum ditangani <em>live</em></div><div class="v">${b.n}<small>aduan</small></div><div class="kx">${S?b.h+' masuk hari ini · '+b.p+' masih diproses':b.h+' masuk hari ini · belum dibalas petugas'}</div></div>`;
 kpiDay(S);K1.innerHTML=`<div class="kic" style="background:${need?'#4a3a0a':'#12386e'};color:${need?'#FFC928':'#7cc0ff'}">⚠</div><div><div class="l">Insiden terdeteksi · perlu verifikasi <em>live</em></div><div class="v">${need}<small>segmen</small></div><div class="kx">${need?'CCTV sudah dibuka · menunggu operator':'laporan medsos ≥ ambang dalam '+RULE.mnt+' mnt'}</div></div>`}
$$('.kpi .l',kpis).forEach(l=>{if(!/hari ini/.test(l.textContent))l.insertAdjacentHTML('beforeend',' <em>hari ini</em>')});

/* ---------- alur & bingkai pra/pasca ---------- */
const flow=document.createElement('div');flow.className='cc2-flow';
flow.innerHTML=[['1','Deteksi medsos','⚡ AI','pre'],['2','Klaster lokasi (segmen KM)','⚡ AI','pre'],['3','CCTV segmen dibuka','⚡ AI','pre'],['4','Verifikasi kejadian','👤 Operator '+OPS,'pre'],['5','Info publik & respons','👤 Petugas CC · draf ⚡ AI','post']]
 .map(s=>`<div class="st ${s[3]}" data-go="${s[3]}"><b>${s[0]}</b><span>${s[1]}<i>${s[2]}</i></span></div>`).join('<em>›</em>');
flow.insertAdjacentHTML('afterbegin','<div class="cc2-fl"><b>PRA-KEJADIAN</b> deteksi &amp; verifikasi <span>→</span> <b class="po">PASCA-KEJADIAN</b> respons</div>');
const labPre=document.createElement('div');labPre.className='cc2-lab';labPre.id='cc2LabPre';labPre.innerHTML='<b>PRA-KEJADIAN</b> · Deteksi dari medsos → CCTV → verifikasi. Peta dan umpan medsos di bawah, lalu panel deteksi dini per segmen KM.';
const labPost=document.createElement('div');labPost.className='cc2-lab po';labPost.id='cc2LabPost';labPost.innerHTML='<b>PASCA-KEJADIAN</b> · Eskalasi, balasan, dan info publik setelah kejadian terverifikasi.';
const pre=document.createElement('div');pre.className='card cc2-pre';pre.id='cc2Pre';
main.appendChild(kpis);
grids[0].after(pre);


/* ---------- panel deteksi dini ---------- */
pre.innerHTML=`<div class="ch"><h3>Deteksi dini per segmen KM <span>(dari hashtag laporan, dikelompokkan AI)</span></h3><div class="r"><span class="cc2-rule">Ambang: ≥${RULE.n} laporan · ≥${RULE.akun} akun · segmen ${RULE.seg} KM · ${RULE.mnt} mnt</span></div></div>
<div class="cc2-g"><div class="cc2-seg" id="cc2Seg"></div><div class="cc2-cam" id="cc2Cam"></div><div class="cc2-rep" id="cc2Rep"></div></div>
<div class="cc2-g2"><div class="cc2-auto"><h4>Otonomi AI · apa yang otomatis, apa yang diputuskan manusia</h4>
 <div class="cc2-ab"><div><h5>⚡ Otomatis oleh AI (tanpa klik)</h5><ul>
  <li>Membaca mention, memetakan lokasi dari hashtag <b>#Tol&lt;Ruas&gt;KM&lt;angka&gt;</b> ke segmen ${RULE.seg} KM</li>
  <li><b>≥${RULE.n} laporan dari ≥${RULE.akun} akun</b> di segmen yang sama dalam ${RULE.mnt} mnt → buat klaster insiden, <b>buka CCTV segmen</b>, notifikasi operator ${OPS} &amp; supervisor CC</li>
  <li><b>≥${RULE.esc} laporan</b> atau kata <i>korban / terguling / terbakar</i> → <b>eskalasi otomatis ke Pimpinan CC</b></li>
  <li>Menyusun draf balasan "sedang kami cek" dan draf info publik</li>
  <li><b>Holding statement jalur cepat:</b> bila tiga sumber cocok (CCTV menandai kendaraan berhenti + ≥${RULE.n} laporan + kejadian tercatat di ${OPS}), AI langsung mengisi template holding statement yang sudah disetujui dan menaruhnya paling atas di Review &amp; Approval. <b>Tetap tidak terbit tanpa 1 klik manusia.</b></li></ul></div>
 <div><h5>👤 Keputusan manusia</h5><ul>
  <li><b>Verifikasi kejadian</b> lewat CCTV · Operator ${OPS} (cadangan: petugas patroli/PJR)</li>
  <li>Mengirim balasan &amp; menyetujui info publik · Petugas/Supervisor CC</li>
  <li>Disposisi ke unit, menutup tiket</li>
  <li>Mengubah ambang otonomi · Admin</li></ul></div></div>
 <div class="cc2-lg"><h5>Aksi otomatis terakhir</h5><div id="cc2Log"></div></div></div>
 <div class="cc2-kamp"><h4>Kampanye lapor dengan hashtag</h4><p>Teks seperti "kecelakaan di tol Surabaya" tidak punya lokasi pasti. Masyarakat diajak melapor dengan format:</p>
 <div class="cc2-fmt">#Tol<i>NamaRuas</i>KM<i>angka</i></div><p class="ex">Contoh: <b class="htg">#TolSurabayaKM31</b> · <b class="htg">#TolJapekKM47</b> · <b class="htg">#TolCipaliKM122</b></p>
 <p>Laporan tanpa hashtag tetap dibaca. Kalau lokasinya tidak pasti, AI menyiapkan balasan yang meminta KM.</p>
 <button class="s-btn" id="cc2Kamp">Lihat skema sosialisasi</button></div></div>`;

function segRow(s){const n=s.reps.length,p=Math.min(100,n/RULE.n*100);
 const lab={pantau:['Di bawah ambang','b'],ambang:['Melewati ambang · CCTV dibuka','y'],cek:['Menunggu petugas lapangan','y'],verif:['Terverifikasi','g'],tidak:['Tidak ditemukan','m']}[s.st];
 return `<div class="sg ${s.id===sel?'on':''}" data-s="${s.id}"><div class="h"><b>${esc(s.ruas)} · KM ${s.a}–${s.b}</b><span class="pl ${lab[1]}">${lab[0]}</span></div>
 <div class="sub">${esc(s.arah)} · ${n} laporan · ${akun(s)} akun</div><div class="bar"><i style="width:${p}%" class="${over(s)?'o':''}"></i><s style="left:100%"></s></div></div>`}
function renderSeg(){$('#cc2Seg').innerHTML=SEG.map(segRow).join('')+`<div class="sg unk ${sel==='unk'?'on':''}" data-s="unk"><div class="h"><b>Lokasi belum pasti</b><span class="pl m">${UNK.length} laporan</span></div><div class="sub">tanpa hashtag/KM · tidak ikut dihitung ke segmen</div></div>`;
 $$('#cc2Seg [data-s]').forEach(e=>e.onclick=()=>{sel=e.dataset.s;renderAll()})}
function steps(s){const d=[['Laporan medsos',1,'⚡'],['Klaster segmen',over(s),'⚡'],['CCTV dibuka',over(s),'⚡'],['Verifikasi',s.st==='verif'||s.st==='tidak','👤'],['Info & respons',s.st==='verif'&&s.info,'👤']];
 let cur=d.findIndex(x=>!x[1]);return '<div class="cc2-st">'+d.map((x,i)=>`<div class="${x[1]?'ok':i===cur?'now':''}"><i>${x[2]}</i>${x[0]}</div>`).join('')+'</div>'}
function renderCam(){const el=$('#cc2Cam');
 if(sel==='unk'){el.innerHTML=`<div class="cc2-empty"><b>Lokasi belum pasti</b><p>Laporan ini tidak memuat ruas/KM yang bisa dipetakan, jadi tidak membuka CCTV. AI menyiapkan draf balasan untuk petugas:</p><div class="cc2-dr">"Halo Kak, terima kasih infonya. Boleh dibantu lokasi KM dan arahnya? Agar cepat kami cek, laporkan dengan format <b class="htg">#Tol&lt;Ruas&gt;KM&lt;angka&gt;</b>, contoh <b class="htg">#TolSurabayaKM31</b> 🙏"</div><button class="s-btn" onclick="window.ICCshow&&ICCshow('cv')">Kirim lewat Percakapan Medsos</button></div>`;return}
 const s=SEG.find(x=>x.id===sel);
 if(!over(s)){el.innerHTML=`${steps(s)}<div class="cc2-empty"><b>CCTV belum dibuka</b><p>Segmen ini baru ${s.reps.length} dari ${RULE.n} laporan (${akun(s)} dari ${RULE.akun} akun). Begitu ambang terlewati, CCTV di KM ${s.a}–${s.b} <b>muncul otomatis di sini</b>. Operator tidak perlu mencari kamera satu per satu.</p></div>`;return}
 const vs={ambang:`<div class="cc2-vs y">⏳ Belum terverifikasi · balasan publik dikunci ke template "sedang kami cek"</div>`,cek:`<div class="cc2-vs y">🚓 Petugas patroli menuju lokasi · ETA ±8 mnt</div>`,
  verif:`<div class="cc2-vs g">✓ Terverifikasi · ${esc(s.vres||'ada kejadian')}<small>oleh ${esc(s.vby)} · ${s.vt}</small></div>`,tidak:`<div class="cc2-vs m">✕ Tidak ditemukan di CCTV · ${esc(s.vby)} · ${s.vt}<small>draf klarifikasi disiapkan, aduan tetap dipantau</small></div>`}[s.st]||'';
 const act=s.st==='verif'?`<button class="s-btn y" data-v="info">Buat info publik & balas</button><button class="s-btn" data-v="cv">Buka percakapan terkait</button>`:s.st==='tidak'?`<button class="s-btn" data-v="reset">Pantau ulang</button>`:
  `<button class="s-btn y" data-v="ok">✓ Terverifikasi: ada kejadian</button><button class="s-btn" data-v="no">✕ Tidak ditemukan</button><button class="s-btn" data-v="pjr" ${s.st==='cek'?'disabled':''}>🚓 Minta cek petugas</button>`;
 el.innerHTML=`${steps(s)}<div class="cc2-cams">${s.cams.map(k=>`<div class="cm"><canvas width="320" height="180" data-km="${k}" data-inc="${s.inc&&Math.abs(k-s.inc)<.05&&s.st!=='tidak'?1:0}"></canvas><span>CCTV KM ${String(k.toFixed(1)).replace('.','+')}00 · ${esc(s.arah)}</span></div>`).join('')}</div>
 ${vs}<div class="cc2-act">${act}</div><p class="cc2-note">Info kecelakaan (korban, kronologi, penutupan lajur) baru boleh diterbitkan setelah terverifikasi. Verifikator: Operator ${OPS} lewat CCTV, cadangan petugas patroli/PJR.</p>`;
 $$('[data-v]',el).forEach(b=>b.onclick=()=>verify(s,b.dataset.v));startCams()}
function verify(s,v){const who='Operator '+OPS+' (DEMO)';
 if(v==='ok'){s.st='verif';s.vby=who;s.vt=now();s.vres=s.id==='sby'?'truk terguling KM 31+400, lajur 2–3 tertutup':'ada kejadian';audit('Verifikasi insiden',s.ruas+' KM '+s.a+'–'+s.b+' · terverifikasi oleh '+who);toast('Insiden terverifikasi. Draf info publik bisa dibuat.','g')}
 if(v==='no'){s.st='tidak';s.vby=who;s.vt=now();audit('Verifikasi insiden',s.ruas+' KM '+s.a+'–'+s.b+' · tidak ditemukan');toast('Ditandai tidak ditemukan','b')}
 if(v==='pjr'){s.st='cek';audit('Minta cek petugas',s.ruas+' KM '+s.a+'–'+s.b);toast('Permintaan cek dikirim ke petugas patroli','b');setTimeout(()=>{if(s.st==='cek'){s.st='verif';s.vby='Petugas patroli (DEMO)';s.vt=now();s.vres='dikonfirmasi petugas di lokasi';renderAll();toast('Petugas patroli mengonfirmasi kejadian','g')}},7000)}
 if(v==='reset'){s.st='ambang'}
 if(v==='info'){s.info=1;window.ICCshow&&ICCshow('pb');toast('Isi info dari data terverifikasi, lalu ajukan ke Review & Approval','b')}
 if(v==='cv'){window.ICCshow&&ICCshow('cv')}
 renderAll()}
function renderRep(){const el=$('#cc2Rep');
 if(sel==='unk'){el.innerHTML='<h5>Laporan tanpa lokasi pasti</h5>'+UNK.map(r=>`<div class="rp"><div class="h"><b>${esc(r.u)}</b><span>${r.t}</span></div><p>${esc(r.x)}</p><span class="src m">${esc(r.why)}</span></div>`).join('');return}
 const s=SEG.find(x=>x.id===sel);
 el.innerHTML=`<h5>Laporan di segmen ini · ${s.reps.length}</h5>`+s.reps.slice().reverse().map(r=>`<div class="rp ${r.nw?'nw':''}"><div class="h"><b>${esc(r.u)}</b><span>${r.t}</span></div><p>${TAG(esc(r.x))}</p><span class="src ${r.src==='hashtag'?'g':'y'}">lokasi dari ${esc(r.src)} → KM ${r.km}</span></div>`).join('')}
function renderLog(){const el=$('#cc2Log');if(!el)return;el.innerHTML=LOG.length?LOG.slice(0,5).map(l=>`<div><span>${l.t}</span>⚡ ${esc(l.x)}</div>`).join(''):'<div class="nil">Belum ada. Aksi otomatis muncul di sini dan di Audit &amp; Governance.</div>'}
function renderAll(){renderSeg();renderCam();renderRep();renderLog();kpi()}

/* ---------- simulasi laporan masuk ---------- */
function tickSim(it){const s=SEG.find(x=>x.id===it.seg),r=Object.assign({},it.r,{t:now(),nw:1});const was=over(s);s.reps.push(r);
 if(!was&&over(s)){s.st='ambang';addLog(s.ruas+' KM '+s.a+'–'+s.b+': '+s.reps.length+' laporan dari '+akun(s)+' akun dalam '+RULE.mnt+' mnt → klaster insiden dibuat, CCTV segmen dibuka, operator '+OPS+' & supervisor CC diberi notifikasi');sel=s.id;toast('⚡ AI: '+s.ruas+' KM '+s.a+'–'+s.b+' melewati ambang. CCTV segmen dibuka otomatis.','y')}
 if(RULE.kw.test(r.x)&&!s.escd){s.escd=1;addLog(s.ruas+' KM '+s.a+'–'+s.b+': laporan menyebut "'+(r.x.match(RULE.kw)||[''])[0]+'" → eskalasi otomatis ke Pimpinan CC');toast('⚡ AI: eskalasi otomatis ke Pimpinan CC','r')}
 if(s.reps.length>=RULE.esc&&!s.escd){s.escd=1;addLog(s.ruas+': ≥'+RULE.esc+' laporan → eskalasi otomatis ke Pimpinan CC')}
 renderAll()}
SIM.forEach(it=>setTimeout(()=>tickSim(it),it.ms));

/* ---------- CCTV ilustrasi ---------- */
let raf=0;const cars={};
function startCams(){if(raf)return;const loop=t=>{raf=0;const cs=$$('#cc2Cam canvas');if(!cs.length)return;if(cs[0].offsetParent)cs.forEach(c=>draw(c,t));raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
function draw(c,t){const g=c.getContext('2d'),W=c.width,H=c.height,inc=c.dataset.inc==='1',k=c.dataset.km;
 g.fillStyle='#1b2430';g.fillRect(0,0,W,H);g.fillStyle='#2c3644';g.beginPath();g.moveTo(W*.42,H*.18);g.lineTo(W*.58,H*.18);g.lineTo(W*.98,H);g.lineTo(W*.02,H);g.closePath();g.fill();
 g.fillStyle='#3d4a3a';g.fillRect(0,0,W,H*.18);
 const lx=f=>[W*(.42+.16*f),W*(.02+.96*f)];g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.2;
 [0.25,0.5,0.75].forEach(f=>{const[a,b]=lx(f);g.setLineDash([6,9]);g.lineDashOffset=-(t/40)%15;g.beginPath();g.moveTo(a,H*.18);g.lineTo(b,H);g.stroke()});g.setLineDash([]);
 const L=cars[k]||(cars[k]=Array.from({length:7},(_,i)=>({ln:i%4,p:Math.random(),v:.0018+Math.random()*.0012})));
 L.forEach(o=>{let v=o.v;if(inc&&o.ln>=1)v*=.12;o.p=(o.p+v)%1;const y=H*.18+(H*.82)*o.p,f=(o.ln+.5)/4,[a,b]=lx(f),x=a+(b-a)*o.p,s=4+o.p*16;
  g.fillStyle=['#d9dde3','#b33a3a','#3a6db3','#e3c14b'][o.ln];g.fillRect(x-s/2,y-s*.6,s,s*.7);g.fillStyle='rgba(255,60,60,.8)';g.fillRect(x-s/2,y+s*.05,s*.25,2);g.fillRect(x+s*.25,y+s*.05,s*.25,2)});
 if(inc){const[a,b]=lx(.62),p=.55,x=a+(b-a)*p,y=H*.18+H*.82*p;g.save();g.translate(x,y);g.rotate(.5);g.fillStyle='#e8e2d0';g.fillRect(-16,-8,32,14);g.restore();
  if(Math.floor(t/400)%2){g.fillStyle='rgba(255,170,0,.9)';g.beginPath();g.arc(x-14,y+6,3,0,7);g.arc(x+14,y-6,3,0,7);g.fill()}
  g.strokeStyle='#ff5a6a';g.lineWidth=2;g.strokeRect(x-28,y-22,56,40);g.fillStyle='#ff5a6a';g.font='bold 10px sans-serif';g.fillText('AI: kendaraan berhenti',x-28,y-26)}
 g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,16);g.fillStyle='#fff';g.font='10px monospace';g.fillText('● LIVE  KM '+k+'  '+((document.querySelector('.clock b')||{}).textContent||'').slice(0,8),6,11);
 g.fillStyle='rgba(255,255,255,.35)';g.fillText('ilustrasi DEMO',W-86,H-6)}

/* ---------- skema sosialisasi ---------- */
$('#cc2Kamp').onclick=()=>ICC.modal(`<h3 style="margin:0 0 4px">Skema sosialisasi: lapor dengan hashtag lokasi</h3><p style="margin:0 0 12px;color:#9fb3d1;font-size:12.5px">Tujuan: setiap laporan di medsos membawa ruas dan KM, supaya bisa langsung dikelompokkan ke segmen dan dicek lewat CCTV.</p>
<div class="cc2-md"><div><h5>Format</h5><p><b class="htg">#Tol&lt;Ruas&gt;KM&lt;angka&gt;</b> · ruas memakai nama singkat yang sudah umum: Japek, Cipali, Jagorawi, Cipularang, Surabaya, JORR.</p><p>Contoh post warga: <i>"Ada truk mogok di lajur kanan, arah Gempol <b class="htg">#TolSurabayaKM31</b>"</i></p><p>Nomor KM dilihat dari patok KM di bahu jalan (tiap 100 m).</p></div>
<div><h5>Kanal sosialisasi</h5><ul><li>Post &amp; Story medsos (X, Instagram, Threads, TikTok): poster cara melapor</li><li>Aplikasi ${APP}: banner + tombol "Lapor dengan KM"</li><li>VMS di ruas: "LAPOR? TULIS #TOL+RUAS+KM"</li><li>Stiker di gerbang tol, rest area, dan patok KM</li><li>Balasan petugas: setiap laporan tanpa KM dibalas dengan ajakan format</li><li>Radio lalu lintas &amp; komunitas pengemudi</li></ul></div>
<div><h5>Tahapan</h5><ol><li><b>Pengenalan</b> (bulan 1): uji coba di 1 ruas pilot, poster &amp; VMS</li><li><b>Perluasan</b> (bulan 2–3): semua ruas, kolaborasi komunitas</li><li><b>Evaluasi</b>: setiap bulan</li></ol></div>
<div><h5>Ukuran keberhasilan</h5><ul><li>% laporan medsos yang memakai hashtag lokasi</li><li>Waktu dari laporan pertama sampai CCTV dicek</li><li>% insiden terdeteksi dari medsos sebelum laporan petugas</li></ul></div></div>
<div style="margin-top:14px;display:flex;gap:8px"><button class="s-btn y" onclick="ICC.closeModal();window.ICCshow&&ICCshow('pb')">Buat post sosialisasi di Multichannel</button><button class="s-btn" onclick="ICC.closeModal()">Tutup</button></div>`,760);

/* ---------- status verifikasi di tiket aduan ---------- */
const ACC=/kecelakaan|tabrak|terguling|terbakar|korban/i;
function vBlock(txt){const m=txt.match(/KM\s*(\d{1,3})/i),km=m?+m[1]:null;const s=km!=null?SEG.find(x=>km>=x.a&&km<x.b&&new RegExp(x.ruas.split('–')[0].slice(0,5),'i').test(txt)||km>=x.a&&km<x.b):null;
 const st=s?s.st:'none';const lab=st==='verif'?['g','✓ Terverifikasi',`${esc(s.vres)} · ${esc(s.vby)} · ${s.vt}`]:st==='tidak'?['m','✕ Tidak ditemukan',`${esc(s.vby)} · ${s.vt}`]:st==='ambang'||st==='cek'?['y','⏳ Sedang dicek','CCTV segmen sudah dibuka di Command Center']:['y','⏳ Belum terverifikasi','belum ada klaster segmen · bisa minta cek CCTV atau petugas'];
 return `<div class="cc2-tv ${lab[0]}"><div><b>Status verifikasi insiden: ${lab[1]}</b><span>${lab[2]}</span></div><div class="cc2-st sm">${['Laporan','CCTV/petugas','Verifikasi '+OPS,'Info publik'].map((x,i)=>`<div class="${st==='verif'?'ok':i<1||(i<2&&(st==='ambang'||st==='cek'))?'ok':''}">${x}</div>`).join('')}</div>
 <p>${st==='verif'?'Info kejadian boleh disampaikan sesuai data terverifikasi.':'Sebelum terverifikasi, balas dengan template "sedang kami cek". Jangan sebut korban, penyebab, atau kronologi.'}</p><button class="s-btn" data-cc2go="1">Buka di deteksi dini</button></div>`}
const adv=$('#adv');if(adv)new MutationObserver(()=>{const dg=$('#adv .ad-dg');if(!dg||dg.dataset.cc2)return;const q=$('#adv .ad-qt'),txt=(q?q.textContent:'');if(!ACC.test(txt))return;dg.dataset.cc2=1;$$('#adv .cc2-tv').forEach(o=>o.parentNode.removeChild(o));dg.insertAdjacentHTML('beforebegin',vBlock(txt));
 const b=$('#adv [data-cc2go]');if(b)b.onclick=()=>{window.ICCshow&&ICCshow('dash');setTimeout(()=>pre.scrollIntoView({behavior:'smooth'}),200)}}).observe(adv,{childList:true,subtree:true});

renderAll();setInterval(kpi,4000);
window.CC2={SEG,RULE,verify,tickSim};
})();
