/* ===== Penanganan Krisis: level, SOP berwaktu, rekomendasi AI (kecepatan, narasi, kanal), layer komunikasi. DEMO ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OPS='{{OPS}}',APP='{{APP}}',BRAND='{{BRAND}}',CC='{{CC}}';
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const toast=(m,c)=>window.ICC&&ICC.toast(m,c||'b');
const main=$('.main');if(!main||!window.ICCV)return;
const clk=()=>{const t=($('.clock b')?.textContent||'14:32:00');const[h,m,s]=t.split(':').map(Number);return h*3600+m*60+(s||0)};
const hm=sec=>{sec=((sec%86400)+86400)%86400;return String(Math.floor(sec/3600)).padStart(2,'0')+'.'+String(Math.floor(sec/60)%60).padStart(2,'0')};

const LV={1:{n:'Level 1 · Waspada',c:'b',crit:'Gangguan lokal, tanpa korban, belum ramai di medsos',resp:'Balasan ≤ 15 mnt',who:'Petugas CC',kanal:'Medsos (balasan) · '+APP},
 2:{n:'Level 2 · Siaga',c:'y',crit:'Ada korban luka atau lajur ditutup > 1 jam · mention naik > 3× · mulai diliput media online',resp:'Holding statement ≤ 10 mnt · update tiap 30 mnt',who:'Supervisor CC + Pimpinan CC',kanal:'Semua kanal + rilis media'},
 3:{n:'Level 3 · Krisis',c:'r',crit:'Korban jiwa / banyak kendaraan · viral nasional · menyangkut keselamatan, regulasi, atau reputasi perusahaan',resp:'Holding statement ≤ 10 mnt · siaran pers ≤ 60 mnt · update tiap 30 mnt',who:'Pimpinan CC + Corporate Secretary · juru bicara Direksi',kanal:'Semua kanal + konferensi pers'}};

/* kejadian DEMO */
const EV=[
 {id:'KR-01',t0:clk()-260,judul:'Truk terguling · Surabaya–Gempol KM 31+400 arah Gempol',ruas:'Surabaya–Gempol',km:'KM 31+400',lajur:'Lajur 2–3 tertutup',verif:'Terverifikasi CCTV · Operator '+OPS,
  sinyal:[['Laporan medsos',"7 laporan dari 6 akun dalam 15 mnt",'r'],['Kata kunci','"terguling", "ada yang luka?"','r'],['Sentimen negatif','naik 4,2× dibanding jam sebelumnya','r'],['Media online','2 artikel (portal berita lokal)','y'],['Akun berpengaruh','1 akun info lalu lintas (120 rb pengikut) membagikan','y'],['Korban','belum dikonfirmasi','m']],
  ai:2,lv:null,why:'Ada indikasi korban luka, lajur tertutup, mention naik > 3×, dan sudah diliput media online. Belum ada konfirmasi korban jiwa, jadi belum Level 3.',done:{}},
 {id:'KR-02',t0:clk()-1500,judul:'Kecelakaan · Jakarta–Cikampek KM 47 arah Cikampek',ruas:'Jakarta–Cikampek',km:'KM 47',lajur:'Lajur 3–4 ditutup',verif:'Terverifikasi CCTV · Operator '+OPS+' · 14.05',
  sinyal:[['Laporan medsos','6 laporan dari 6 akun','y'],['Kata kunci','"tabrakan", "derek"','y'],['Sentimen negatif','naik 1,8×','y'],['Media online','belum ada','g'],['Korban','tidak ada (konfirmasi petugas)','g']],
  ai:1,lv:1,lvBy:'Supervisor CC (DEMO)',lvAt:clk()-1380,why:'Tanpa korban, belum diliput media, kenaikan mention di bawah 3×.',done:{hold:clk()-1020,int:clk()-900}}];
let sel=null;
const cur=()=>EV.find(e=>e.id===sel);

/* SOP per level: [kode, langkah, menit sejak T0, pelaksana, kanal/catatan] */
const SOP={1:[['ack','Balas pelapor dengan template "sedang kami cek"',5,'Petugas CC','Medsos'],['hold','Info singkat kondisi lajur',15,'Petugas CC',APP+' · X'],['int','Kabari '+OPS+' & pengelola ruas',15,'Petugas CC','Internal'],['upd','Update sampai lalu lintas normal',60,'Petugas CC','X · '+APP],['close','Info lalu lintas normal & tutup',0,'Petugas CC','Semua kanal yang dipakai']],
 2:[['ack','Balasan "sedang kami cek" ke pelapor',5,'Petugas CC','Medsos'],['hold','Holding statement',10,'Supervisor CC (setuju)','X · IG Story · '+APP+' · WA Channel'],['int','Lapor Pimpinan CC, '+OPS+', pengelola ruas, PJR',10,'Supervisor CC','Internal'],['upd','Update ke-1 (kondisi lajur, pengalihan)',30,'Petugas CC','Semua kanal'],['med','Rilis singkat ke media online',60,'Pimpinan CC','Media'],['upd2','Update berkala tiap 30 mnt',90,'Petugas CC','Semua kanal'],['close','Pernyataan penutup & info normal',0,'Pimpinan CC','Semua kanal'],['rev','Evaluasi pasca-krisis (H+1)',0,'Pimpinan CC','Internal']],
 3:[['ack','Balasan "sedang kami cek" ke pelapor',5,'Petugas CC','Medsos'],['hold','Holding statement',10,'Pimpinan CC (setuju)','Semua kanal'],['int','Lapor Direksi, Corporate Secretary, '+OPS+', kepolisian',10,'Pimpinan CC','Internal'],['upd','Update ke-1',30,'Petugas CC','Semua kanal'],['med','Siaran pers resmi',60,'Corporate Secretary','Media'],['pres','Konferensi pers / doorstop juru bicara',120,'Direksi','Media'],['upd2','Update berkala tiap 30 mnt',90,'Petugas CC','Semua kanal'],['close','Pernyataan penutup',0,'Corporate Secretary','Semua kanal'],['rev','Evaluasi pasca-krisis (H+1)',0,'Pimpinan CC','Internal']]};

/* rekomendasi AI per level */
function rek(e,l){const pk=e.ruas+' '+e.km;
 const nar={1:`Halo, saat ini ada gangguan di Tol ${pk}. ${e.lajur}. Petugas sudah di lokasi. Mohon kurangi kecepatan dan ikuti arahan petugas. Info terkini: ${APP}.`,
  2:`[INFO] Telah terjadi kecelakaan di Tol ${pk}. ${e.lajur}. Petugas dan PJR sudah di lokasi menangani kejadian. Kami mohon pengguna jalan mengurangi kecepatan dan mengikuti arahan petugas. Update berikutnya paling lambat pukul ${hm(e.t0+1800)} WIB. Pantau CCTV di ${APP}.`,
  3:`[PERNYATAAN RESMI] ${BRAND} turut prihatin atas kecelakaan di Tol ${pk}. Petugas, PJR, dan tim medis sudah menangani di lokasi. ${e.lajur}. Kami bekerja sama dengan kepolisian untuk penanganan dan penyelidikan. Informasi berikutnya kami sampaikan paling lambat pukul ${hm(e.t0+1800)} WIB.`}[l];
 const pesan={1:['Kondisi lajur & arahan','Petugas sudah di lokasi'],2:['Empati & keselamatan pengguna','Fakta terverifikasi saja (lokasi, lajur)','Jam update berikutnya'],3:['Empati kepada korban & keluarga','Fakta terverifikasi','Kerja sama dengan kepolisian','Jam update berikutnya']}[l];
 const hindari=['Menyebut penyebab sebelum ada hasil resmi','Jumlah/identitas korban sebelum dikonfirmasi','"Lalu lintas terganggu" tanpa kata empati bila ada korban','Menyalahkan pengemudi'];
 const kanal={1:[['X (balasan & post)','utama','tempat laporan muncul'],[APP+' · notifikasi bertarget','utama','pengguna di sekitar ruas'],['IG Story','opsional','']],
  2:[[APP+' · notifikasi bertarget','1','pengguna yang menuju ruas ini'],['X','2','percakapan publik paling cepat'],['WA Channel','3','pelanggan tetap'],['IG Story','4','jangkauan luas'],['VMS di ruas','5','pengendara di lokasi'],['Media online (rilis)','6','setelah holding statement'],['TikTok','tunda','jangan saat korban belum dikonfirmasi']],
  3:[['Semua kanal resmi serentak','1','satu narasi yang sama'],['Siaran pers & media','2','≤ 60 mnt'],['Juru bicara (doorstop)','3','≤ 120 mnt'],[APP+' & VMS','4','arahan pengalihan'],['Konten hiburan/promosi','hentikan','tunda semua jadwal post']]}[l];
 const dl={1:15,2:10,3:10}[l];
 return {nar,pesan,hindari,kanal,dl}}

/* ---------- section & menu ---------- */
const sec=document.createElement('section');sec.className='slv krv';sec.id='krv';sec.hidden=true;main.appendChild(sec);
window.ICCV.kr=['#krv','penanganan-krisis','Penanganan Krisis','KRrender'];
{const ad=$$('.nv').find(n=>n.textContent.includes('Manajemen Aduan'));if(ad&&!$('#krNav')){const n=document.createElement('div');n.className='nv';n.id='krNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">⚑</span>Penanganan Krisis<span class="bd" id="krBd"></span>';n.onclick=()=>window.ICCshow('kr');ad.parentNode.insertBefore(n,ad)}}
function badge(){const b=$('#krBd');if(b){const n=EV.filter(e=>!e.closed).length;b.textContent=n||'';b.style.display=n?'':'none'}}

let critOpen=false,ktab='aktif';
function render(){const now=clk();
 const top=`<div class="s-top"><span class="s-back" id="krBack">${sel?'← Kembali ke daftar kejadian':'← Command Center'}</span><h1>Penanganan Krisis</h1><span class="s-demo">DEMO DATA</span></div>`;
 if(!sel||!cur()){sel=null;
  sec.innerHTML=top+`<p class="kv-lead">Kejadian besar yang ramai dibicarakan. Satu kejadian = satu komando: level, SOP, dan satu info resmi untuk semua kanal.</p>
  <div class="pv-tabs">${[['aktif','Aktif'],['selesai','Selesai']].map(([k,l])=>`<button type="button" data-kt="${k}" class="${ktab===k?'on':''}">${l} <i>${EV.filter(x=>(k==='selesai')===!!x.closed).length}</i></button>`).join('')}</div>
  ${EV.filter(x=>(ktab==='selesai')===!!x.closed).map(x=>{const xl=x.lv||x.ai,n=window.ADevRows?ADevRows(x.id).length:0;return`<div class="kv-row" data-e="${x.id}"><div class="kv-t"><b>T+${Math.floor((now-x.t0)/60)}</b><span>menit</span></div>
   <div class="kv-m"><b>${esc(x.judul)}</b><p>${esc(x.lajur)} · ${esc(x.verif)}</p><small>${n?n+' aduan tentang kejadian ini · ':''}${x.done.hold?'info resmi sudah terkirim':'info resmi belum terkirim'}</small></div>
   <span class="lv ${LV[xl].c} kv-lv">${x.closed?'Ditutup '+hm(x.closed):x.lv?LV[xl].n:'Usulan AI · '+LV[xl].n}</span><span class="kv-go">›</span></div>`}).join('')||`<div class="s-c pv-e">${ktab==='selesai'?'Belum ada kejadian yang ditutup.':'Tidak ada kejadian aktif.'}</div>`}`;
  $('#krBack').onclick=()=>window.ICCshow('dash');$$('[data-kt]',sec).forEach(b=>b.onclick=()=>{ktab=b.dataset.kt;render()});$$('[data-e]',sec).forEach(x=>x.onclick=()=>{sel=x.dataset.e;render();window.scrollTo(0,0)});return}
 const e=cur(),l=e.lv||e.ai,L=LV[l],R=rek(e,l),el=now-e.t0,AD=window.ADevRows?ADevRows(e.id):[];
 const ST=[['Terdeteksi',1],['Level ditetapkan',!!e.lv],['Info resmi terkirim',!!e.done.hold],['Update berkala',!!(e.done.upd||e.done.upd2)],['Ditutup',!!e.closed]],cu=ST.findIndex(x=>!x[1]);
 sec.innerHTML=top+`
 <div class="s-c kv-hd"><div class="kv-hh"><span>Kejadian <b>${esc(e.id)}</b> · terdeteksi ${hm(e.t0)} (T+${Math.floor(el/60)} mnt)</span><span class="lv ${L.c} kv-lv">${e.closed?'Ditutup '+hm(e.closed):e.lv?L.n:'Usulan AI · '+L.n}</span></div>
  <h2>${esc(e.judul)}</h2>
  <div class="kv-kv"><div><span>Kondisi lajur</span><b>${esc(e.lajur)}</b></div><div><span>Verifikasi</span><b>${esc(e.verif)}</b></div><div><span>Level</span><b>${e.lv?esc(L.n):'Belum ditetapkan'}</b><em>${e.lv?esc(e.lvBy)+' · '+hm(e.lvAt):'Usulan AI: '+esc(LV[e.ai].n)}</em></div></div>
  ${e.closed?`<p class="kv-closed">✓ Kejadian ditutup ${hm(e.closed)} oleh Supervisor CC (DEMO). Semua catatan tetap tersimpan di halaman ini.</p>`:e.done.close?`<div class="kv-closebar"><span>Langkah penutup sudah dicentang.</span><button class="s-btn y" id="krClose">Tutup kejadian</button></div>`:''}
  <ol class="kv-st">${ST.map((x,i)=>`<li class="${x[1]?'ok':''} ${i===cu?'cur':''}"><i>${x[1]?'✓':i+1}</i><span>${x[0]}</span></li>`).join('')}</ol></div>

 <div class="s-c kv-sec"><h3><i>1</i> Sinyal yang terbaca AI</h3>
  <div class="kr-sig kv-sig">${e.sinyal.map(s=>`<div class="${s[2]}"><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join('')}</div>
  <p class="kv-why"><b>Alasan AI:</b> ${esc(e.why)}</p></div>

 <div class="s-c kv-sec"><h3><i>2</i> Tetapkan level <small>keputusan manusia · Supervisor / Pimpinan CC</small></h3>
  <div class="kv-lvb">${[1,2,3].map(i=>`<button class="s-btn ${e.lv===i?'y':''}" data-lv="${i}"><b>${LV[i].n}</b>${i===e.ai?'<small>usulan AI</small>':''}</button>`).join('')}</div>
  <details class="kv-crit" ${critOpen?'open':''}><summary>Lihat kriteria tiap level</summary>${[1,2,3].map(i=>`<div><span class="lv ${LV[i].c}">${LV[i].n}</span><p>${esc(LV[i].crit)}</p><small>${esc(LV[i].resp)} · ${esc(LV[i].who)}</small></div>`).join('')}</details></div>

 <div class="s-c kv-sec"><h3><i>3</i> Jalankan SOP ${esc(L.n)} <small>${esc(L.who)}</small></h3>
  ${e.lv?'':'<p class="kv-note">SOP mulai berjalan setelah level ditetapkan di langkah 2.</p>'}
  ${SOP[l].map(s=>{const due=s[2]?e.t0+s[2]*60:null,ok=e.done[s[0]],late=due&&!ok&&now>due,left=due?due-now:null;
   return`<div class="kr-step kv-step ${ok?'ok':late?'late':''}"><button class="ck" data-st="${s[0]}" ${e.lv?'':'disabled'} title="Tandai selesai">${ok?'✓':''}</button><div><b>${esc(s[1])}</b><span>${esc(s[3])} · ${esc(s[4])}</span></div>
   <em>${ok?'selesai '+hm(ok):due?(late?'lewat '+Math.ceil(-left/60)+' mnt':'paling lambat '+hm(due)+' · sisa '+Math.max(0,Math.floor(left/60))+' mnt'):'setelah kejadian selesai'}</em></div>`}).join('')}</div>

 <div class="s-c kv-sec"><h3><i>4</i> Info resmi <small>disiapkan AI · dikirim setelah disetujui manusia</small></h3>
  <p class="kv-dl">Paling lambat <b>${hm(e.t0+R.dl*60)}</b> (T+${R.dl} mnt) · ${e.done.hold?'<span class="g">sudah terkirim</span>':now>e.t0+R.dl*60?'<span class="r">terlambat '+Math.ceil((now-e.t0-R.dl*60)/60)+' mnt</span>':'<span class="y">sisa '+Math.floor((e.t0+R.dl*60-now)/60)+' mnt</span>'}</p>
  <div class="kv-dr">${esc(R.nar)}</div>
  <div class="kv-kp"><div><small>Pesan kunci</small>${R.pesan.map(x=>`<span class="g">✓ ${esc(x)}</span>`).join('')}</div><div><small>Hindari</small>${R.hindari.map(x=>`<span class="r">✕ ${esc(x)}</span>`).join('')}</div></div>
  <h4 class="kv-h4">Kanal & urutan kirim</h4><table class="kv-tb">${R.kanal.map(k=>`<tr><td><i class="${/tunda|hentikan/.test(k[1])?'r':'b'}">${esc(k[1])}</i></td><td><b>${esc(k[0])}</b></td><td>${esc(k[2])}</td></tr>`).join('')}</table>
  <div class="kv-act"><button class="s-btn y" id="krSend" ${e.lv?'':'disabled'}>Kirim ke Review & Approval</button><button class="s-btn" id="krPb">Buka di Multichannel</button>${e.lv?'':'<span class="kv-note">Tetapkan level dulu.</span>'}</div></div>

 ${AD.length?`<div class="s-c kv-sec"><h3><i>5</i> Aduan tentang kejadian ini <small>${AD.length} aduan</small></h3>${AD.map(o=>`<div class="kv-ad" data-adid="${o.id}"><b>${o.id}</b><span>${esc(o.x)}</span><em class="${o.evSent?'g':'r'}">${o.evSent?'sudah dapat info resmi':'belum dibalas'}</em></div>`).join('')}</div>`:''}

 <div class="s-c kv-sec"><h3><i>${AD.length?6:5}</i> Siapa yang dikabari</h3><div class="kr-ly">
   <div><h4>Internal</h4><ul><li>${l>=3?'Direksi & Corporate Secretary':'Pimpinan CC'}</li><li>Operator ${OPS} · pengelola ruas</li><li>PJR / kepolisian</li>${l>=2?'<li>Unit layanan (derek, ambulans, rescue)</li>':''}</ul></div>
   <div><h4>Media</h4><ul>${l>=2?`<li>Rilis singkat media online ≤ 60 mnt</li><li>Daftar media: portal berita, radio lalu lintas</li>${l>=3?'<li>Siaran pers & konferensi pers</li>':''}`:'<li>Tidak perlu rilis · pantau pemberitaan</li>'}</ul></div>
   <div><h4>Publik</h4><ul><li>Pelapor di medsos (balasan)</li><li>Pengguna di sekitar ruas (${APP}, VMS)</li>${l>=2?'<li>Seluruh pengikut kanal resmi</li>':''}${CC?'<li>Call center '+CC+' (skrip jawaban sama)</li>':''}</ul></div>
  </div></div>`;
 $('.kv-crit',sec).addEventListener('toggle',ev=>{critOpen=ev.target.open});
 const kc=$('#krClose');kc&&(kc.onclick=()=>{e.closed=clk();audit('Kejadian ditutup',e.id+' · '+e.judul);toast('Kejadian '+e.id+' ditutup. Lihat di tab Selesai.','g');ktab='selesai';render();badge()});
 $('#krBack').onclick=()=>{ktab=e.closed?'selesai':'aktif';sel=null;render()};
 $$('[data-adid]',sec).forEach(x=>x.onclick=()=>window.ADopen&&ADopen(x.dataset.adid));
 $$('[data-e]',sec).forEach(x=>x.onclick=()=>{sel=x.dataset.e;render()});
 $$('[data-lv]',sec).forEach(b=>b.onclick=()=>{const v=+b.dataset.lv;e.lv=v;e.lvBy='Supervisor CC (DEMO)';e.lvAt=clk();audit('Penetapan level krisis',e.id+' · '+LV[v].n+(v!==e.ai?' (berbeda dari usulan AI '+LV[e.ai].n+')':'')+' · '+e.lvBy);toast(LV[v].n+' ditetapkan. SOP berjalan.',v===3?'r':'y');render();badge()});
 $$('[data-st]',sec).forEach(b=>b.onclick=()=>{const k=b.dataset.st;if(e.done[k])delete e.done[k];else{e.done[k]=clk();audit('SOP krisis',e.id+' · '+k+' selesai')}render()});
 const s=$('#krSend');if(s)s.onclick=()=>{if(window.ICC&&ICC.addAp)try{ICC.addAp('KRITIS','kr','Penanganan Krisis · '+e.id,'Holding statement · '+e.judul,R.nar)}catch(x){}audit('Draf krisis ke approval',e.id+' · '+LV[l].n);e.done.hold=e.done.hold||0;toast('Draf masuk Review & Approval jalur Krisis','y');window.ICCshow('rv')};
 $('#krPb').onclick=()=>{if(!window.PBfromRuas)return window.ICCshow('pb');const ar=(e.judul.match(/arah ([^·]+)$/)||[])[1]||'',lj=(e.lajur.match(/(\d)\D+(\d)/)||[]),j=e.judul.split(' · ')[0],d=new Date(Date.now()-(clk()-e.t0)*1000),p=n=>String(n).padStart(2,'0');
 window.PBfromRuas({key:e.id,ruas:e.ruas,km:String(e.km).replace(/^KM\s*/,''),s:'Gangguan',jenis:j,arah:ar.trim(),lajur:lj.length?'Lajur '+lj[1]+' dan '+lj[2]:e.lajur,mulai:p(d.getHours())+'.'+p(d.getMinutes()),alt:'kurangi kecepatan · ikuti arahan petugas',from:'Penanganan Krisis'});audit('Info gangguan dari krisis',e.id+' → Multichannel')}}
window.KRrender=render;
setInterval(()=>{if(!sec.hidden)render()},15000);
badge();

/* dari Command Center: eskalasi otomatis membuka usulan level */
document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-krgo]');if(t){sel=t.dataset.krgo||sel;window.ICCshow('kr')}});
window.KR={EV,LV,open:id=>{if(id)sel=id;window.ICCshow('kr')}};
})();
