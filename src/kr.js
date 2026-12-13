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
let sel='KR-01';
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
function badge(){const b=$('#krBd');if(b){const n=EV.filter(e=>!e.lv||!e.closed).length;b.textContent=n||'';b.style.display=n?'':'none'}}

function render(){const e=cur(),l=e.lv||e.ai,L=LV[l],R=rek(e,l),now=clk(),el=now-e.t0;
 sec.innerHTML=`<div class="s-top"><span class="s-back" id="krBack">← Command Center</span><h1>Penanganan Krisis</h1><span class="s-demo">DEMO DATA</span></div>
 <div class="kr-g">
 <div class="s-c kr-list"><h3>Kejadian aktif</h3>${EV.map(x=>{const xl=x.lv||x.ai;return`<div class="kr-it ${x.id===sel?'on':''}" data-e="${x.id}"><div class="h"><span class="lv ${LV[xl].c}">${x.lv?LV[xl].n:'Usulan AI · '+LV[xl].n}</span><span>T+${Math.floor((now-x.t0)/60)} mnt</span></div><b>${esc(x.judul)}</b><p>${esc(x.verif)}</p></div>`}).join('')}
  <div class="kr-lvdef"><h4>Kriteria level</h4>${[1,2,3].map(i=>`<div><span class="lv ${LV[i].c}">${LV[i].n}</span><p>${esc(LV[i].crit)}</p><small>${esc(LV[i].resp)} · ${esc(LV[i].who)}</small></div>`).join('')}</div></div>
 <div class="kr-main">
  <div class="s-c"><div class="kr-hd"><div><h2>${esc(e.judul)}</h2><p>${esc(e.lajur)} · ${esc(e.verif)} · terdeteksi ${hm(e.t0)} (T+${Math.floor(el/60)} mnt)</p></div>
   <div class="kr-lvbox ${L.c}"><small>${e.lv?'Level ditetapkan':'Usulan level oleh AI'}</small><b>${L.n}</b>${e.lv?`<span>${esc(e.lvBy)} · ${hm(e.lvAt)}</span>`:''}</div></div>
   <div class="kr-sig">${e.sinyal.map(s=>`<div class="${s[2]}"><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join('')}</div>
   <p class="kr-why"><b>Alasan AI:</b> ${esc(e.why)}</p>
   <div class="kr-set"><span>Tetapkan level (keputusan manusia · Supervisor/Pimpinan CC):</span>${[1,2,3].map(i=>`<button class="s-btn ${e.lv===i?'on':''} ${i===e.ai&&!e.lv?'y':''}" data-lv="${i}">${LV[i].n}${i===e.ai?' · usulan AI':''}</button>`).join('')}</div></div>

  <div class="kr-2">
  <div class="s-c"><h3>SOP ${esc(L.n)} <span class="kr-sub">${esc(L.who)}</span></h3>
   ${SOP[l].map(s=>{const due=s[2]?e.t0+s[2]*60:null,ok=e.done[s[0]],late=due&&!ok&&now>due,left=due?due-now:null;
    return`<div class="kr-step ${ok?'ok':late?'late':''}"><button class="ck" data-st="${s[0]}" ${e.lv?'':'disabled'} title="Tandai selesai">${ok?'✓':''}</button><div><b>${esc(s[1])}</b><span>${esc(s[3])} · ${esc(s[4])}</span></div>
    <em>${ok?'selesai '+hm(ok):due?(late?'lewat '+Math.ceil(-left/60)+' mnt':'≤ '+hm(due)+' · sisa '+Math.max(0,Math.floor(left/60))+' mnt'):'setelah kejadian selesai'}</em></div>`}).join('')}
   ${e.lv?'':'<p class="kr-note">SOP berjalan setelah level ditetapkan manusia. Sebelum itu AI hanya menyiapkan.</p>'}</div>

  <div class="s-c"><h3>Rekomendasi AI <span class="kr-sub">disiapkan AI · dikirim setelah disetujui manusia</span></h3>
   ${(()=>{const L=window.ADevRows?ADevRows(e.id):[];return L.length?`<div class="kr-r kr-ad"><h4>🔗 Aduan tentang kejadian ini · ${L.length}</h4>${L.map(o=>`<p data-adid="${o.id}"><b>${o.id}</b> ${o.x.length>60?o.x.slice(0,58)+'…':o.x} <span class="${o.evSent?'g':'r'}">${o.evSent?'sudah dapat info resmi':'belum dibalas'}</span></p>`).join('')}</div>`:''})()}
   <div class="kr-r"><h4>⏱ Kecepatan</h4><p>Holding statement paling lambat <b>T+${R.dl} mnt (${hm(e.t0+R.dl*60)})</b> · ${e.done.hold?'<span class="g">sudah terkirim</span>':now>e.t0+R.dl*60?'<span class="r">terlambat '+Math.ceil((now-e.t0-R.dl*60)/60)+' mnt</span>':'<span class="y">sisa '+Math.floor((e.t0+R.dl*60-now)/60)+' mnt</span>'}</p></div>
   <div class="kr-r"><h4>✎ Narasi (draf holding statement)</h4><div class="kr-dr">${esc(R.nar)}</div>
    <div class="kr-kp"><div><small>Pesan kunci</small>${R.pesan.map(x=>`<span class="g">✓ ${esc(x)}</span>`).join('')}</div><div><small>Hindari</small>${R.hindari.map(x=>`<span class="r">✕ ${esc(x)}</span>`).join('')}</div></div></div>
   <div class="kr-r"><h4>➤ Kanal & urutan</h4><table>${R.kanal.map(k=>`<tr><td><i class="${/tunda|hentikan/.test(k[1])?'r':'b'}">${esc(k[1])}</i></td><td><b>${esc(k[0])}</b></td><td>${esc(k[2])}</td></tr>`).join('')}</table></div>
   <div class="kr-act"><button class="s-btn y" id="krSend" ${e.lv?'':'disabled'}>Kirim ke Review & Approval · jalur Krisis</button><button class="s-btn" id="krPb">Buka di Multichannel</button></div></div>
  </div>

  <div class="s-c"><h3>Layer komunikasi</h3><div class="kr-ly">
   <div><h4>Internal</h4><ul><li>${l>=3?'Direksi & Corporate Secretary':'Pimpinan CC'}</li><li>Operator ${OPS} · pengelola ruas</li><li>PJR / kepolisian</li>${l>=2?'<li>Unit layanan (derek, ambulans, rescue)</li>':''}</ul></div>
   <div><h4>Media</h4><ul>${l>=2?`<li>Rilis singkat media online ≤ 60 mnt</li><li>Daftar media: portal berita, radio lalu lintas</li>${l>=3?'<li>Siaran pers & konferensi pers</li>':''}`:'<li>Tidak perlu rilis · pantau pemberitaan</li>'}</ul></div>
   <div><h4>Publik</h4><ul><li>Pelapor di medsos (balasan)</li><li>Pengguna di sekitar ruas (${APP}, VMS)</li>${l>=2?'<li>Seluruh pengikut kanal resmi</li>':''}${CC?'<li>Call center '+CC+' (skrip jawaban sama)</li>':''}</ul></div>
  </div></div>
 </div></div>`;
 $('#krBack').onclick=()=>window.ICCshow('dash');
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
