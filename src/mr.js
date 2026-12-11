{
/* =====================================================================
   Media & Reputasi — DEMO DATA. Outlet names are fictional placeholders.
   Replace MediaService with a licensed media-monitoring API later.
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('id-ID');
const pct=(a,b)=>b?Math.round(a/b*1000)/10:0,pctS=v=>String(v).replace('.',',')+'%';
const BRAND='{{BRAND}}',OPS='{{OPS}}',HANDLE='{{HANDLE}}';
const ICC=window.ICC,H=window.SLH;
const NOW=new Date(2026,11,8,14,32).getTime(),HR=36e5,D=864e5;
let seed=8122026;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];

const TONE={pos:['Positif','#27D89A'],neu:['Netral','#FFC928'],neg:['Negatif','#FF6473']};
const TY={on:'Online',ce:'Cetak',tv:'TV',ra:'Radio'};
const OUT=[['Warta Nusantara Online','on',420000],['KabarKota.id','on',260000],['Ekonomi Hari Ini','on',180000],['Portal Mobilitas','on',120000],['Lintas Daerah News','on',150000],['Jurnal Infrastruktur','on',60000],['Harian Pagi Nusantara','ce',90000],['Koran Ekonomi Indonesia','ce',70000],['Nusa TV News','tv',900000],['Kanal 9 Berita','tv',650000],['Radio Jalan Raya FM','ra',110000],['Suara Kota FM','ra',80000]];
const tone=t=>`<span class="s-sent ${t}">${TONE[t][0]}</span>`;
const VP='VP Corporate Communication '+BRAND;

/* ---------- story clusters ---------- */
const CL=[
 {id:'K1',n:'Kecelakaan Tol Japek KM 47',ruas:'Japek',h0:6,h1:0,fr:'Informatif / kritis',a:[
  ['neu','Kecelakaan di Tol Jakarta–Cikampek KM 47, Lajur 3 dan 4 Ditutup','Kecelakaan melibatkan tiga kendaraan terjadi di Tol Jakarta–Cikampek KM 47 arah Cikampek pada Selasa siang. Dua lajur ditutup sementara untuk evakuasi.',1,null],
  ['neg','Antrean Kendaraan Mengular hingga 7 Km Usai Kecelakaan di Tol Japek','Pengendara terjebak antrean panjang setelah kecelakaan di KM 47. Sejumlah pengguna jalan mengaku tertahan lebih dari satu jam.',0,['Antrean 7 km','Data '+OPS+': antrean ± 5 km (KM 47 → KM 42) pukul 14.20']],
  ['neu',BRAND+' Imbau Pengendara Gunakan Rute Alternatif via Cikarang Barat','Operator tol mengimbau pengguna jalan keluar di GT Cikarang Barat dan melanjutkan perjalanan melalui jalur arteri selama penanganan berlangsung.',1,null],
  ['neg','Pengendara Keluhkan Minimnya Informasi Awal Kecelakaan Tol Japek','Sejumlah warganet menilai informasi penutupan lajur terlambat disampaikan sehingga pengendara tidak sempat memilih rute lain.',0,null],
  ['pos','Petugas Evakuasi Korban Kecelakaan Tol Japek dalam 15 Menit','Petugas patroli dan ambulans tiba di lokasi kurang dari 15 menit setelah laporan diterima.',1,null],
  ['neg','Pengamat: Kecelakaan Berulang di Japek Perlu Evaluasi Menyeluruh','Pengamat transportasi menilai titik rawan di koridor Jakarta–Cikampek perlu dievaluasi, termasuk penegakan batas kecepatan dan muatan kendaraan.',0,null]]},
 {id:'K2',n:'Isu kenaikan tarif tol 30%',ruas:'Semua ruas',h0:22,h1:2,fr:'Cek fakta / spekulatif',a:[
  ['neg','Beredar Kabar Tarif Tol Naik 30 Persen Mulai Januari, Benarkah?','Pesan berantai dan video pendek yang menyebut tarif tol naik 30 persen ramai dibagikan di media sosial.',0,['Tarif naik 30% mulai Januari','Belum ada keputusan resmi penyesuaian tarif; perlu konfirmasi Divisi Tarif & regulator']],
  ['neg','Warganet Ramai Soal Isu Kenaikan Tarif Tol, Operator Belum Berkomentar','Isu kenaikan tarif menjadi perbincangan. Hingga berita ini diturunkan, belum ada keterangan resmi dari operator.',0,null],
  ['neu','Pengamat: Isu Tarif Tol Perlu Diklarifikasi Cepat agar Tidak Liar','Pengamat kebijakan publik menyarankan operator dan regulator segera memberikan klarifikasi untuk mencegah misinformasi.',0,null],
  ['neg','Isu Tarif Tol Naik Picu Keresahan Pengemudi Logistik','Asosiasi pengemudi logistik khawatir kenaikan tarif akan menambah biaya distribusi.',0,['Kenaikan 30%','Klaim belum terverifikasi']]]},
 {id:'K3',n:'Gangguan transaksi GT Bekasi Timur',ruas:'Japek',h0:46,h1:10,fr:'Keluhan layanan',a:[
  ['neg','Gardu GT Bekasi Timur Alami Gangguan, Pengguna Keluhkan Saldo Terpotong Dua Kali','Pengguna mengeluhkan transaksi gagal dan saldo terpotong ganda di sejumlah gardu GT Bekasi Timur.',0,null],
  ['neu',BRAND+' Perbaiki Perangkat Transaksi di GT Bekasi Timur','Operator menyatakan tim teknis sedang memperbaiki perangkat pembaca kartu di gardu 3 dan 5.',1,null],
  ['neg','Antrean di GT Bekasi Timur Capai 1 Km Akibat Gangguan Gardu','Antrean kendaraan memanjang pada jam sibuk pagi akibat beberapa gardu tidak berfungsi.',0,['Antrean 1 km','Data '+OPS+': antrean ± 600 m pukul 07.40']]]},
 {id:'K4',n:'Kesiapan libur Natal & Tahun Baru',ruas:'Semua ruas',h0:120,h1:4,fr:'Apresiatif / informatif',a:[
  ['pos',BRAND+' Siapkan Rekayasa Lalu Lintas Jelang Libur Nataru','Operator menyiapkan contraflow, penambahan petugas, dan gardu mobile untuk mengantisipasi lonjakan kendaraan.',1,null],
  ['pos','Rest Area Ditambah Fasilitas Jelang Libur Akhir Tahun','Sejumlah rest area menambah toilet portabel, SPKLU, dan area istirahat pengemudi.',1,null],
  ['neu','Puncak Arus Libur Nataru Diprediksi 23 Desember','Operator memprediksi puncak arus keluar Jakarta terjadi pada 23 Desember dan mengimbau perjalanan lebih awal.',1,null],
  ['pos','Gardu Mobile Disiapkan di Gerbang Tol Utama untuk Kurangi Antrean','Penambahan gardu mobile diharapkan memangkas waktu antre di gerbang utama selama libur panjang.',1,null],
  ['neu','Polisi dan Operator Tol Matangkan Skema One Way Libur Nataru','Skema one way akan diterapkan secara situasional berdasarkan volume kendaraan.',1,null]]},
 {id:'K5',n:'Preservasi Tol Palikanci',ruas:'Palikanci',h0:70,h1:20,fr:'Informatif',a:[
  ['neu','Preservasi Tol Palikanci Berlangsung Malam Hari, Ini Jadwalnya','Pekerjaan preservasi di KM 188 dilakukan pukul 21.00–04.00 WIB dengan penutupan satu lajur.',1,null],
  ['pos','Pekerjaan Malam di Palikanci Dinilai Minim Ganggu Lalu Lintas','Pengguna jalan menilai jadwal malam hari mengurangi dampak kemacetan.',0,null]]},
 {id:'K6',n:'Kemacetan berulang koridor Cikampek',ruas:'Japek',h0:160,h1:30,fr:'Kritis / opini',a:[
  ['neg','Pengamat Transportasi Soroti Kemacetan Berulang di Tol Cikampek','Kemacetan saat akhir pekan dinilai belum tertangani optimal meski tarif terus disesuaikan.',0,null],
  ['neg','Opini: Bayar Tol, Kenapa Masih Macet?','Kolom opini mempertanyakan standar pelayanan minimal jalan tol pada jam sibuk.',0,null],
  ['neu',BRAND+' Paparkan Rencana Penambahan Lajur di Koridor Cikampek','Operator menyampaikan rencana penambahan kapasitas jalan sebagai solusi jangka menengah.',1,null]]},
 {id:'K7',n:'Rest Area KM 57 makin nyaman',ruas:'Japek',h0:130,h1:60,fr:'Apresiatif',a:[
  ['pos','Rest Area KM 57 Kini Lebih Bersih dan Ramah Keluarga','Pengunjung mengapresiasi kebersihan toilet, area bermain anak, dan mushola yang diperluas.',0,null],
  ['pos','Rest Area KM 57 Hadirkan UMKM Lokal','Puluhan pelaku UMKM lokal kini berjualan di rest area dengan skema sewa terjangkau.',1,null]]},
 {id:'K8',n:'Kinerja & transformasi digital',ruas:'Korporat',h0:600,h1:200,fr:'Bisnis / informatif',a:[
  ['pos','Volume Lalu Lintas Tol Naik 6 Persen Sepanjang 2026','Kenaikan volume dinilai mencerminkan pemulihan mobilitas dan aktivitas ekonomi.',1,null],
  ['pos','Transaksi Nontunai Tanpa Henti Mulai Diuji di Ruas Bali Mandara','Uji coba sistem transaksi tanpa henti dilakukan bertahap sebelum diperluas.',1,null],
  ['neu','Operator Tol Bidik Efisiensi Biaya Pemeliharaan lewat Pemantauan Digital','Pemantauan kondisi jalan berbasis sensor diharapkan mempercepat perbaikan.',1,null],
  ['neg','Pengguna Keluhkan Aplikasi Layanan Tol Sering Galat Saat Isi Saldo','Sejumlah pengguna melaporkan kegagalan isi saldo melalui aplikasi resmi.',0,null]]}];
const BG=[
 ['pos','Arus Lalu Lintas Tol {r} Terpantau Lancar Akhir Pekan','Volume kendaraan meningkat namun arus tetap lancar berkat pengaturan petugas.',1],
 ['neu','Pekerjaan Pemeliharaan di Tol {r} Dijadwalkan Pekan Depan','Pengguna jalan diimbau memperhatikan rambu dan mengurangi kecepatan.',1],
 ['neg','Pengguna Keluhkan Jalan Bergelombang di Tol {r}','Beberapa titik dilaporkan bergelombang dan membahayakan pengendara roda empat.',0],
 ['neg','Kemacetan Panjang di Tol {r} Saat Jam Pulang Kerja','Volume kendaraan tinggi membuat kecepatan rata-rata turun di bawah 30 km/jam.',0],
 ['pos','Rest Area di Tol {r} Dipercantik','Renovasi fasilitas dilakukan untuk meningkatkan kenyamanan pengguna.',1],
 ['neu','Truk ODOL Masih Ditemukan di Tol {r}, Operator Gelar Razia Gabungan','Razia gabungan digelar untuk menekan risiko kecelakaan akibat kendaraan kelebihan muatan.',1],
 ['pos','Survei Internal: Kepuasan Pengguna Tol {r} Meningkat','Aspek kebersihan dan kecepatan transaksi mendapat penilaian tertinggi.',1]];
const RU=['Japek', 'Japek II Selatan', 'MBZ', 'Jagorawi', 'JORR', 'Cawang–Tomang–Pluit', 'Jakarta–Tangerang', 'Sedyatmo', 'Ulujami–Serpong', 'Kebon Jeruk–Ulujami', 'Kunciran–Serpong', 'Kunciran–Cengkareng', 'Serpong–Cinere', 'Bogor Ring Road', 'Cipularang', 'Padaleunyi', 'Palikanci', 'Batang–Semarang', 'Semarang ABC', 'Semarang–Solo', 'Solo–Ngawi', 'Ngawi–Kertosono', 'Surabaya–Mojokerto', 'Surabaya–Gempol', 'Gempol–Pasuruan', 'Gempol–Pandaan', 'Pandaan–Malang', 'Solo–Jogja', 'Nusa Dua–Benoa', 'Belmera', 'Kualanamu–Tebing Tinggi', 'Balikpapan–Samarinda', 'Manado–Bitung'];

const A=[];let aid=0;
const mkA=(o,tn,h,lead,off,claim,cl,ruas,ts,fr)=>{const reach=Math.round(o[2]*(.25+rnd()*.9));A.push({id:'MD-'+String(++aid).padStart(4,'0'),o:o[0],t:o[1],ts,h,lead,tone:tn,off:!!off,claim,cl,ruas,reach,fr,src:off?[VP]:[],st:'Baru'})};
CL.forEach(c=>c.a.forEach((x,i)=>{{const o=pick(OUT);const ts=NOW-(c.h1+rnd()*(c.h0-c.h1))*HR;mkA(o,x[0],x[1],x[2],x[3],x[4],c.id,c.ruas,ts,c.fr)}}));
for(let i=0;i<64;i++){const b=pick(BG),r=pick(RU),o=pick(OUT);mkA(o,b[0],b[1].replace('{r}',r),b[2],b[3],null,null,r,NOW-(8+rnd()*29*24)*HR,b[0]==='neg'?'Keluhan layanan':'Informatif')}
A.forEach(a=>{const ex={K1:['Pengamat transportasi','Pengguna jalan','Kepolisian lalu lintas'],K2:['Pengamat kebijakan publik','Warganet','Asosiasi pengemudi logistik'],K3:['Pengguna jalan'],K4:['Kepolisian lalu lintas','Kementerian terkait'],K6:['Pengamat transportasi','Kolumnis'],K8:['Analis pasar']}[a.cl]||['Pengguna jalan'];a.src=[...a.src,...ex.slice(0,1+Math.floor(rnd()*ex.length))];if(a.cl&&rnd()<.25&&!a.off&&a.tone!=='neg')a.off=true,a.src.unshift(VP)});
A.sort((a,b)=>b.ts-a.ts);

/* ---------- AI analysis per article ---------- */
function analyze(a){const c=CL.find(x=>x.id===a.cl);const impact=a.tone==='neg'?(a.reach>300000?'Tinggi':a.reach>120000?'Sedang':'Rendah'):a.tone==='pos'?'Positif':'Rendah';
 const rec=a.claim&&a.cl==='K2'?['Klarifikasi resmi (cek fakta)','Darurat','Jangan membantah/mengonfirmasi sebelum ada data resmi. Setelah verifikasi, kirim klarifikasi ke redaksi dan terbitkan “Cek Fakta” di kanal resmi.']
  :a.claim?['Koreksi data ke redaksi','Tinggi','Sampaikan data '+OPS+' yang terverifikasi kepada redaksi untuk pembaruan berita.']
  :a.tone==='neg'&&!a.off?['Hak jawab / pernyataan resmi','Tinggi','Berita belum memuat pernyataan perusahaan. Kirim hak jawab berisi fakta dan langkah penanganan.']
  :a.tone==='neg'?['Pantau & beri update','Sedang','Pernyataan resmi sudah dikutip. Pantau perkembangan dan siapkan update bila ada data baru.']
  :a.tone==='pos'?['Amplifikasi','Rendah','Bagikan ulang di kanal resmi dan kanal internal sebagai materi positif.']:['Pantau','Rendah','Tidak perlu tindakan khusus.'];
 const why=a.tone==='neg'?(a.off?'Mengangkat keluhan/masalah, tetapi tetap memuat respons perusahaan.':'Menonjolkan keluhan atau kritik tanpa memuat respons perusahaan.'):a.tone==='pos'?'Menonjolkan langkah perbaikan, layanan, atau capaian perusahaan.':'Menyampaikan informasi faktual tanpa penilaian dominan.';
 return{impact,rec,why,sum:[a.lead,c?`Bagian dari klaster “${c.n}” (${A.filter(x=>x.cl===c.id).length} berita).`:`Berita rutin terkait ruas ${a.ruas}.`,a.off?`Pernyataan resmi ${BRAND} dikutip dalam berita.`:`Belum ada pernyataan resmi ${BRAND} dalam berita ini.`]}}
function body(a){const n=a.src.filter(s=>s!==VP);return[a.lead,
 a.cl==='K1'?'Berdasarkan pantauan di lapangan, kendaraan dari arah Jakarta melambat sejak beberapa kilometer sebelum lokasi. Petugas mengatur lalu lintas dan mengarahkan pengendara ke lajur yang masih dibuka.':a.cl==='K2'?'Informasi tersebut belum disertai sumber resmi. Sejumlah warganet mempertanyakan kebenarannya dan meminta penjelasan operator.':a.cl==='K3'?'Pengguna mengaku harus mundur dan berpindah gardu sehingga memperpanjang antrean pada jam sibuk.':a.cl==='K4'?'Langkah tersebut disiapkan bersama kepolisian dan pemangku kepentingan terkait berdasarkan evaluasi arus tahun sebelumnya.':'Kondisi tersebut menjadi perhatian pengguna jalan yang melintas setiap hari.',
 a.off?`"Kami terus memantau kondisi di lapangan dan akan menyampaikan informasi terkini melalui kanal resmi ${HANDLE}," kata ${VP}.`:(n[0]?`"${a.tone==='neg'?'Hal seperti ini seharusnya bisa diantisipasi lebih baik,':'Kami berharap kondisi ini bisa terus dipertahankan,'}" ujar ${n[0].toLowerCase()}.`:'')]}

/* ---------- state & filters ---------- */
const F={days:7,typ:new Set(Object.keys(TY)),tone:'',ruas:'',q:'',cl:'',day:null};let sortK='ts',lim=8;
$('#mTyp').innerHTML=Object.entries(TY).map(([k,v])=>`<span data-t="${k}" class="on">${v}</span>`).join('');
$('#mRuas').innerHTML='<option value="">Semua ruas</option>'+[...RU,'Semua ruas','Korporat'].map(r=>`<option>${r}</option>`).join('');
$$('#mPer>span').forEach(s=>s.onclick=()=>{$$('#mPer>span').forEach(x=>x.classList.toggle('on',x===s));F.days=+s.dataset.d;F.day=null;render()});
$$('#mTyp>span').forEach(s=>s.onclick=()=>{const t=s.dataset.t;if(F.typ.has(t)&&F.typ.size>1){F.typ.delete(t);s.classList.remove('on')}else{F.typ.add(t);s.classList.add('on')}render()});
$('#mTone').onchange=e=>{F.tone=e.target.value;render()};$('#mRuas').onchange=e=>{F.ruas=e.target.value;render()};
let qt;$('#mQ').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{F.q=e.target.value.trim().toLowerCase();render()},250)};
$('#mReset').onclick=()=>{Object.assign(F,{days:7,typ:new Set(Object.keys(TY)),tone:'',ruas:'',q:'',cl:'',day:null});$('#mQ').value='';$('#mTone').value='';$('#mRuas').value='';$$('#mTyp>span').forEach(s=>s.classList.add('on'));$$('#mPer>span').forEach(s=>s.classList.toggle('on',s.dataset.d==='7'));render()};
$$('#mSort>span').forEach(s=>s.onclick=()=>{sortK=s.dataset.s;$$('#mSort>span').forEach(x=>x.classList.toggle('on',x===s));renderList()});
$('#mBack').onclick=()=>window.ICCshow('dash');
const tip=$('#mTip');document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(t&&t.closest('#mrv')){tip.innerHTML=t.dataset.tip;tip.style.display='block';tip.style.left=Math.min(e.clientX+14,innerWidth-270)+'px';tip.style.top=(e.clientY-10-tip.offsetHeight)+'px'}else if(tip)tip.style.display='none'});

const MediaService={/* GET /api/media/articles?from&to&type&tone&ruas&q */
 query:(o=F)=>A.filter(a=>a.ts>=NOW-o.days*D&&o.typ.has(a.t)&&(!o.tone||a.tone===o.tone)&&(!o.ruas||a.ruas===o.ruas)&&(!o.cl||a.cl===o.cl)&&(!o.q||(a.h+' '+a.o+' '+a.ruas+' '+a.src.join(' ')).toLowerCase().includes(o.q))&&(o.day==null||Math.floor((NOW-a.ts)/D)===o.day))};
let R=[];
const cnt=(arr,k)=>arr.reduce((m,x)=>(m[x[k]]=(m[x[k]]||0)+1,m),{});
const idx=arr=>{const t=cnt(arr,'tone'),n=arr.length||1,off=arr.filter(a=>a.off).length;return Math.round(Math.max(0,Math.min(100,50+((t.pos||0)-(t.neg||0))/n*45+off/n*12)))};
const ago=ts=>{const m=Math.round((NOW-ts)/6e4);return m<60?m+' mnt lalu':m<1440?Math.round(m/60)+' jam lalu':new Date(ts).toLocaleDateString('id-ID',{day:'numeric',month:'short'})};

/* ---------- render ---------- */
function render(){R=MediaService.query();lim=8;renderK();renderCl();renderTr();renderGauge();renderList();renderSide();if(!$('#mAiOut').dataset.done)brief(false)}
function renderK(){const t=cnt(R,'tone'),n=R.length||1,prev=MediaService.query({...F,days:F.days*2,day:null}).filter(a=>a.ts<NOW-F.days*D),g=pct(R.length-prev.length,prev.length||1);
 const noRes=R.filter(a=>a.tone==='neg'&&!a.off&&a.st==='Baru').length;
 $('#mK').innerHTML=[['Total pemberitaan',fmt(R.length),`<span class="${g>=0?'up':'dn'}">${g>=0?'▲':'▼'} ${pctS(Math.abs(g))} vs periode lalu</span>`,''],
  ['Tone negatif',pctS(pct(t.neg||0,n)),`${t.neg||0} berita`,'neg'],
  ['Estimasi jangkauan',fmt(R.reduce((a,x)=>a+x.reach,0)/1e6*10)/10+' jt','pembaca / pemirsa / pendengar','']].map(k=>`<div class="s-kp" data-k="${k[3]}"><small>${k[0]}</small><b ${k[3]==='nr'&&k[1]>0?'style="color:#FF6473"':''}>${k[1]}</b><span>${k[2]}</span></div>`).join('');
 $$('#mK .s-kp').forEach(k=>k.onclick=()=>{const v=k.dataset.k;if(TONE[v]){F.tone=v;$('#mTone').value=v;render()}else if(v==='nr'){sortK='neg';$$('#mSort>span').forEach(x=>x.classList.toggle('on',x.dataset.s==='neg'));F.tone='neg';$('#mTone').value='neg';render();$('#mList').scrollIntoView({behavior:'smooth',block:'start'})}})}
function renderCl(){const L=CL.map(c=>{const a=R.filter(x=>x.cl===c.id);return{c,a,t:cnt(a,'tone')}}).filter(x=>x.a.length).sort((x,y)=>Math.max(...y.a.map(a=>a.ts))-Math.max(...x.a.map(a=>a.ts)));
 $('#mCl').innerHTML=L.map(({c,a,t})=>{const n=a.length,neg=t.neg||0;const risk=neg/n>.5&&n>=3?['Perlu perhatian','#FF6473']:neg/n>.3?['Waspada','#fb923c']:t.pos/n>.5?['Positif','#27D89A']:['Stabil','#8fa6c4'];
  return `<div class="m-cl ${F.cl===c.id?'on':''}" data-id="${c.id}"><div class="h"><b>${esc(c.n)}</b><em style="color:${risk[1]}">${risk[0]}</em></div><div class="mt">${n} berita · ${new Set(a.map(x=>x.o)).size} media · terakhir ${ago(Math.max(...a.map(x=>x.ts)))} · ${c.ruas}</div>${H.sbar({pos:t.pos,neu:t.neu,neg:t.neg})}</div>`}).join('')||'<p class="s-empty">Tidak ada klaster pada filter ini</p>';
 $$('#mCl .m-cl').forEach(d=>d.onclick=()=>{F.cl=F.cl===d.dataset.id?'':d.dataset.id;render();if(F.cl)openCluster(CL.find(c=>c.id===F.cl))})}
function renderTr(){const el=$('#mTr'),days=F.days===1?1:F.days,w=H.W(el),h=200,L=36,B=24;const v=Array.from({length:days},()=>({pos:0,neu:0,neg:0}));
 MediaService.query({...F,day:null}).forEach(a=>{const i=days-1-Math.floor((NOW-a.ts)/D);if(i>=0)v[i][a.tone]++});const mx=Math.max(1,...v.map(x=>x.pos+x.neu+x.neg));const bw=(w-L-8)/days;let g='';
 for(let k=0;k<=3;k++){const y=8+(h-B-8)*(1-k/3);g+=`<line x1="${L}" x2="${w}" y1="${y}" y2="${y}" stroke="#16365e"/><text x="${L-6}" y="${y+4}" font-size="10" fill="#8fa6c4" text-anchor="end">${Math.round(mx*k/3)}</text>`}
 v.forEach((x,i)=>{const day=days-1-i,d=new Date(NOW-day*D),lab=d.getDate()+'/'+(d.getMonth()+1);let y=h-B;const sel=F.day===day;
  ['neg','neu','pos'].forEach(t=>{const bh=(h-B-8)*x[t]/mx;if(bh>0){y-=bh;g+=`<rect x="${L+i*bw+bw*.15}" y="${y}" width="${bw*.7}" height="${bh}" fill="${TONE[t][1]}" opacity="${F.day==null||sel?1:.35}" rx="2" pointer-events="none"/>`}});
  g+=`<rect class="hit" data-d="${day}" x="${L+i*bw}" y="8" width="${bw}" height="${h-B-8}" fill="${sel?'#FFC92822':'transparent'}" style="cursor:pointer" data-tip="${esc(`<b>${lab}</b><br>Positif ${x.pos} · Netral ${x.neu} · Negatif ${x.neg}<br><i style=color:#FFC928>klik untuk saring</i>`)}"/>`;
  if(days<=10||i%Math.ceil(days/10)===0||i===days-1)g+=`<text x="${L+i*bw+bw/2}" y="${h-8}" font-size="10" fill="#8fa6c4" text-anchor="middle">${days===1?'24 jam':lab}</text>`});
 el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" height="${h}">${g}</svg>`;
 $$('rect.hit',el).forEach(r=>r.onclick=()=>{const d=+r.dataset.d;F.day=F.day===d?null:d;render()});
 $('#mDayChip').innerHTML=F.day!=null?`<span class="s-chip">📅 ${new Date(NOW-F.day*D).toLocaleDateString('id-ID',{day:'numeric',month:'short'})} <b id="mDX">×</b></span>`:'';if($('#mDX'))$('#mDX').onclick=()=>{F.day=null;render()}}
function renderGauge(){const s=idx(R),prevA=MediaService.query({...F,days:F.days*2,day:null}).filter(a=>a.ts<NOW-F.days*D),p=idx(prevA),d=s-p;const ang=Math.PI*(1-s/100),r=70,cx=100,cy=92;
 const col=s>=65?'#27D89A':s>=45?'#FFC928':'#FF6473';const off=R.filter(a=>a.off).length;
 $('#mGauge').innerHTML=`<div style="display:flex;gap:14px;align-items:center"><svg viewBox="0 0 200 110" width="200" height="110"><path d="M30 92 A70 70 0 0 1 170 92" stroke="#1a355c" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M30 92 A70 70 0 0 1 ${cx+r*Math.cos(ang)} ${cy-r*Math.sin(ang)}" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/><text x="100" y="86" text-anchor="middle" font-size="30" font-weight="800" fill="#fff">${s}</text><text x="100" y="104" text-anchor="middle" font-size="11" fill="#8fa6c4">${s>=65?'Baik':s>=45?'Waspada':'Rawan'}</text></svg>
 <div style="font-size:12.5px;line-height:1.55"><b class="${d>=0?'up':'dn'}" style="font-size:15px">${d>=0?'▲':'▼'} ${Math.abs(d)} poin</b><br><span style="color:#8fa6c4">vs periode sebelumnya (${p})</span><br>Pernyataan resmi dikutip di <b>${pctS(pct(off,R.length||1))}</b> berita</div></div>
 <p class="s-note">Dihitung dari tone berita dan porsi berita yang memuat pernyataan resmi. Bahan pendukung, bukan ukuran resmi.</p>`}
function renderList(){let L=[...R];if(sortK==='reach')L.sort((a,b)=>b.reach-a.reach);else if(sortK==='neg')L.sort((a,b)=>({neg:0,neu:1,pos:2}[a.tone]-{neg:0,neu:1,pos:2}[b.tone])||b.ts-a.ts);
 $('#mCnt').innerHTML=`${L.length} berita${F.cl?' · klaster: '+esc(CL.find(c=>c.id===F.cl).n)+' <b class="s-chip" id="mClX" style="cursor:pointer">× hapus</b>':''}`;if($('#mClX'))$('#mClX').onclick=()=>{F.cl='';render()};
 const STC={Baru:'#8fa6c4','Hak jawab dikirim':'#c4b5fd','Ditangani':'#27D89A','Dikirim ke pimpinan':'#20A9EE','Diamplifikasi':'#27D89A'};
 $('#mList').innerHTML=L.slice(0,lim).map(a=>`<div class="m-art t-${a.tone}" data-id="${a.id}"><div class="h"><span class="m-ty">${TY[a.t]}</span><b>${esc(a.o)}</b><span class="mt">· ${ago(a.ts)} · jangkauan ± ${fmt(a.reach/1000)} rb</span>${tone(a.tone)}${a.claim?'<span class="s-flag u">perlu cek fakta</span>':''}${!a.off&&a.tone==='neg'?'<span class="s-flag h">tanpa pernyataan resmi</span>':''}<em style="color:${STC[a.st]||'#FFC928'}">${a.st}</em></div>
  <div class="tt">${esc(a.h)}</div><p>${esc(a.lead)}</p><div class="ft"><span class="m-ru">🛣 ${esc(a.ruas)}</span><span class="mt">Narasumber: ${a.src.map(esc).join(', ')}</span><span class="acts"><button class="s-btn sm y" data-a="sum">✦ Ringkas AI</button><button class="s-btn sm" data-a="open">Analisis lengkap</button></span></div><div class="m-sum"></div></div>`).join('')||'<p class="s-empty">Tidak ada berita untuk filter ini</p>';
 $('#mMore').innerHTML=L.length>lim?`<button class="s-btn sm" id="mM">Tampilkan 8 lagi (${L.length-lim} tersisa)</button>`:'';if($('#mM'))$('#mM').onclick=()=>{lim+=8;renderList()};
 $$('#mList .m-art').forEach(el=>{const a=A.find(x=>x.id===el.dataset.id);el.querySelector('.tt').onclick=()=>openArt(a);el.querySelector('[data-a=open]').onclick=()=>openArt(a);
  el.querySelector('[data-a=sum]').onclick=()=>{const box=el.querySelector('.m-sum');if(box.innerHTML){box.innerHTML='';return}const z=analyze(a);box.innerHTML=`<div class="m-sumin"><b>✦ Ringkasan AI</b><ul></ul><div class="kv"><span>Tone</span><span>${TONE[a.tone][0]}: ${z.why}</span><span>Dampak reputasi</span><span>${z.impact}</span><span>Rekomendasi</span><span>${z.rec[0]} · prioritas ${z.rec[1]}</span></div></div>`;
   const ul=box.querySelector('ul');let i=0;const nx=()=>{if(i>=z.sum.length)return;const li=document.createElement('li');ul.appendChild(li);typeTo(li,z.sum[i++],nx)};nx()}})}
function typeTo(el,t,done){let i=0;const st=()=>{i+=Math.max(2,Math.round(t.length/30));el.textContent=t.slice(0,i);if(i<t.length)setTimeout(st,14);else done&&done()};st()}
function renderSide(){const ru=cnt(R,'ruas');H.hbars($('#mRu'),Object.entries(ru).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>{const n=R.filter(a=>a.ruas===k&&a.tone==='neg').length;return{l:esc(k),v,k,c:n/v>.5?'#FF6473':n/v>.25?'#fb923c':'#20A9EE',d:pctS(pct(n,v))+' negatif'}}),{click:x=>{F.ruas=x.k;$('#mRuas').value=x.k;render()}});
 H.stack($('#mTy'),Object.entries(TY).filter(([k])=>R.some(a=>a.t===k)).map(([k,v])=>{const q=cnt(R.filter(a=>a.t===k),'tone');return{l:v,parts:['pos','neu','neg'].map(t=>({n:TONE[t][0],v:q[t]||0,c:TONE[t][1]}))}}),{L:60});
 const oc={};R.forEach(a=>{(oc[a.o]=oc[a.o]||{n:0,neg:0,r:0,t:a.t});oc[a.o].n++;oc[a.o].r+=a.reach;if(a.tone==='neg')oc[a.o].neg++});
 $('#mOut').innerHTML='<tr><th>Media</th><th>Berita</th><th>% neg</th></tr>'+Object.entries(oc).sort((a,b)=>b[1].n-a[1].n).slice(0,6).map(([k,v])=>`<tr class="ck" data-o="${esc(k)}"><td>${esc(k)} <span style="color:#8fa6c4;font-size:10.5px">${TY[v.t]}</span></td><td>${v.n}</td><td style="color:${v.neg/v.n>.4?'#FF6473':'inherit'}">${Math.round(v.neg/v.n*100)}%</td></tr>`).join('');
 $$('#mOut tr.ck').forEach(tr=>tr.onclick=()=>{F.q=tr.dataset.o.toLowerCase();$('#mQ').value=tr.dataset.o;render()});
 const sc={};R.forEach(a=>a.src.forEach(s=>sc[s]=(sc[s]||0)+1));H.hbars($('#mSrc'),Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>({l:esc(k),v,c:k===VP?'#FFC928':'#20A9EE',d:k===VP?'juru bicara resmi':''})))}

/* ---------- article drill-down ---------- */
function openArt(a){const z=analyze(a),c=CL.find(x=>x.id===a.cl);const d=ICC.drawer(a.o+' · '+TY[a.t],`<div class="dsec"><span class="mt">${new Date(a.ts).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})} WIB · jangkauan ± ${fmt(a.reach)}</span><h3 style="font-size:17px;line-height:1.35;margin:6px 0">${esc(a.h)}</h3>${tone(a.tone)} <span class="m-ru">🛣 ${esc(a.ruas)}</span>
 <div class="m-body">${body(a).map(p=>`<p>${esc(p)}</p>`).join('')}</div><p class="mt">Tautan sumber: <span style="color:#20A9EE">contoh-media.id/…/${a.id.toLowerCase()}</span> (DEMO DATA · nama media fiktif)</p></div>
 <div class="dsec ai"><b>✦ Ringkasan AI</b><ul style="margin:6px 0 0 16px">${z.sum.map(s=>`<li style="font-size:13px;margin-top:3px">${esc(s)}</li>`).join('')}</ul></div>
 <div class="dsec ai"><b>✦ Analisis berita</b><div class="m-kv"><span>Tone</span><span>${tone(a.tone)} ${z.why}</span><span>Framing</span><span>${esc(a.fr)}</span><span>Narasumber</span><span>${a.src.map(esc).join(', ')} ${a.off?'':'<br><em style="color:#fdba74">Tidak ada pernyataan resmi perusahaan</em>'}</span><span>Dampak reputasi</span><span>${z.impact} (jangkauan ± ${fmt(a.reach/1000)} rb)</span>${c?`<span>Klaster</span><span>${esc(c.n)} · ${A.filter(x=>x.cl===c.id).length} berita</span>`:''}</div></div>
 ${a.claim?`<div class="dsec"><b>Cek akurasi vs data resmi</b><div class="m-fc"><div><small>Disebut media</small><b>${esc(a.claim[0])}</b></div><div><small>Data terverifikasi</small><b>${esc(a.claim[1])}</b></div></div><p class="mt" style="color:#fdba74;margin-top:6px">⚠ Ada perbedaan data. Perusahaan tidak mengonfirmasi fakta operasional tanpa sumber terverifikasi.</p></div>`:''}
 <div class="dsec"><b>Rekomendasi AI: ${z.rec[0]}</b><p style="font-size:13px;margin-top:4px">Prioritas ${z.rec[1]}. ${z.rec[2]}</p><p class="mt">Rekomendasi adalah bahan keputusan, bukan pernyataan resmi.</p></div>
 <div class="dact" style="flex-wrap:wrap">${a.tone==='pos'?'<button class="mb" id="aAmp">↗ Amplifikasi di kanal resmi</button>':'<button class="mb y" id="aHj">✎ Susun hak jawab / klarifikasi</button>'}<button class="mb" id="aClip">➤ Kirim ke pimpinan</button><button class="mb" id="aDone">✓ Tandai ditangani</button></div>`);
 const set=(st,m,c)=>{a.st=st;ICC.toast(m,c||'g');renderList()};
 if($('#aHj',d))$('#aHj',d).onclick=()=>hakJawab(a);if($('#aAmp',d))$('#aAmp',d).onclick=()=>{set('Diamplifikasi','↗ Dijadwalkan untuk diamplifikasi di kanal resmi');ICC.addAp&&ICC.addAp('INFO','in','Amplifikasi media · '+a.o,a.h,'Terima kasih atas pemberitaan positif: '+a.h)};
 $('#aClip',d).onclick=()=>{window.PBaudit&&window.PBaudit('Eskalasi','Media & Reputasi · berita “'+a.h+'” → Pimpinan CC');set('Dikirim ke pimpinan','➤ Berita dikirim ke pimpinan sebagai clipping')};$('#aDone',d).onclick=()=>set('Ditangani','✓ Ditandai ditangani','b')}
function hakJawab(a){const z=analyze(a);const hoax=a.cl==='K2';
 ICC.modal(`<h2>${hoax?'Klarifikasi resmi':'Hak jawab'} · ${esc(a.o)} <span class="aib">✦ Draf AI</span></h2><p class="mt">Untuk berita: “${esc(a.h)}”</p>
 <div class="fg"><label>Bentuk<select><option>${hoax?'Klarifikasi / cek fakta':'Hak jawab ke redaksi'}</option><option>Siaran pers</option><option>Pernyataan singkat untuk wartawan</option></select></label><label>Kirim ke<select><option>Redaksi ${esc(a.o)}</option><option>Semua media dalam klaster</option></select></label></div>
 <label class="fw">Draf<textarea rows="9">${hoax?`Menanggapi informasi yang beredar mengenai kenaikan tarif tol sebesar 30 persen mulai Januari, ${BRAND} menyampaikan bahwa informasi tersebut sedang kami verifikasi kepada pihak berwenang. Hingga saat ini kami belum menerima keputusan resmi terkait penyesuaian tarif.\n\nMasyarakat diimbau merujuk hanya pada kanal resmi ${HANDLE}. Setiap penyesuaian tarif akan diumumkan secara resmi sesuai ketentuan yang berlaku.\n\n${VP}`:`Sehubungan dengan pemberitaan berjudul “${a.h}” yang dimuat ${a.o}, kami menyampaikan hak jawab sebagai berikut:\n\n1. ${a.claim?'Berdasarkan data '+OPS+', '+a.claim[1].replace(/^Data [^:]+: /,'')+'.':'Kami telah menerima laporan tersebut dan petugas telah ditugaskan untuk penanganan.'}\n2. Langkah yang kami lakukan: penanganan di lapangan, pengaturan lalu lintas, dan informasi berkala melalui ${HANDLE}.\n3. Kami memohon maaf atas ketidaknyamanan pengguna jalan dan berterima kasih atas masukan yang disampaikan.\n\nDemikian hak jawab ini kami sampaikan untuk dimuat sesuai ketentuan Undang-Undang Pers.\n\n${VP}`}</textarea></label>
 <div class="m-chk"><b>✦ Cek fakta AI</b><div class="ok">✓ ${a.claim?'Angka merujuk data '+OPS+' terverifikasi':'Tidak memuat angka operasional yang belum terverifikasi'}</div><div class="ok">✓ Tidak mengonfirmasi/membantah klaim tanpa sumber resmi</div><div class="ok">✓ Nada empatik dan faktual</div></div>
 <div class="mact"><button class="mb" id="hjSave">Simpan draf</button><button class="mb y" id="hjGo">Kirim ke approval →</button></div>`,680);
 $('#hjSave').onclick=()=>ICC.toast('Draf disimpan','b');
 $('#hjGo').onclick=()=>{a.st='Hak jawab dikirim';ICC.closeModal();$('.drw').classList.remove('on');ICC.addAp&&ICC.addAp(hoax?'KRITIS':'MEDIA',hoax?'kr':'in',(hoax?'Klarifikasi':'Hak jawab')+' · '+a.o,a.h,$('#ovl textarea')?.value||a.h);ICC.toast('Draf '+(hoax?'klarifikasi':'hak jawab')+' dikirim ke antrean approval','p');render()}}
function openCluster(c){const a=A.filter(x=>x.cl===c.id).sort((x,y)=>x.ts-y.ts),t=cnt(a,'tone'),off=a.filter(x=>x.off).length;
 ICC.drawer('Klaster isu · '+c.n,`<div class="dsec"><div class="s-mini"><div><small>Berita</small><b>${a.length}</b></div><div><small>Media</small><b>${new Set(a.map(x=>x.o)).size}</b></div><div><small>Negatif</small><b style="color:#FF6473">${pctS(pct(t.neg||0,a.length))}</b></div></div><div style="margin-top:8px">${H.sbar({pos:t.pos,neu:t.neu,neg:t.neg})}</div></div>
 <div class="dsec ai"><b>✦ Analisis AI klaster</b><p style="font-size:13px">${esc(c.n)} diberitakan ${a.length} kali oleh ${new Set(a.map(x=>x.o)).size} media dengan framing ${esc(c.fr.toLowerCase())}. Pernyataan resmi dikutip di ${off} dari ${a.length} berita${off/a.length<.5?', sehingga narasi masih didominasi pihak lain':''}.${a.some(x=>x.claim)?' Terdapat angka/klaim yang berbeda dari data resmi dan perlu dikoreksi.':''}</p></div>
 <div class="dsec"><b>Kronologi pemberitaan</b><ul class="mi-tl">${a.map(x=>`<li class="${x.tone==='neg'?'':x.tone==='pos'?'ai':'hu'}"><span>${new Date(x.ts).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</span>${esc(x.o)}: ${esc(x.h)}</li>`).join('')}</ul></div>`)}

/* ---------- AI assistant ---------- */
const CHIPS=['Ringkas berita hari ini','Berita negatif apa saja?','Analisis isu Japek KM 47','Apa yang harus diprioritaskan?','Media mana paling kritis?'];
$('#mChips').innerHTML=CHIPS.map(c=>`<span>${c}</span>`).join('');$$('#mChips span').forEach(s=>s.onclick=()=>{$('#mAsk').value=s.textContent;ask()});
function out(html,title){const o=$('#mAiOut');o.dataset.done=1;o.innerHTML=`<div class="m-q">${title?esc(title):''}</div><div class="m-a"></div>`;const el=o.querySelector('.m-a');el.innerHTML=html;const nodes=[...el.querySelectorAll('p,li')];nodes.forEach(n=>{n.dataset.t=n.innerHTML;n.innerHTML=''});let i=0;const nx=()=>{if(i>=nodes.length)return;const n=nodes[i++];const full=n.dataset.t;let k=0;const st=()=>{k+=Math.max(4,Math.round(full.length/25));n.innerHTML=full.slice(0,k).replace(/<[^>]*$/,'');if(k<full.length)setTimeout(st,12);else{n.innerHTML=full;nx()}};st()};nx()}
function brief(anim=true){const L=MediaService.query({...F,days:1,day:null}),W7=R,t=cnt(L,'tone'),negs=L.filter(a=>a.tone==='neg'),nr=W7.filter(a=>a.tone==='neg'&&!a.off&&a.st==='Baru');
 const cls=CL.map(c=>[c,L.filter(a=>a.cl===c.id)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
 const html=`<p><b>${L.length} berita</b> dalam 24 jam terakhir: ${t.pos||0} positif, ${t.neu||0} netral, <b style="color:#FF6473">${t.neg||0} negatif</b>. Indeks reputasi media periode aktif: <b>${idx(R)}</b>.</p><ul>${cls.slice(0,3).map(([c,a])=>`<li><b>${esc(c.n)}</b> (${a.length} berita): ${c.id==='K1'?'pemberitaan fokus pada antrean dan kecepatan informasi; satu media menyebut antrean 7 km, berbeda dari data '+OPS+'.':c.id==='K2'?'klaim tarif naik 30% belum terverifikasi dan menyebar; perlu klarifikasi setelah konfirmasi resmi.':c.id==='K3'?'keluhan transaksi gagal; operator sudah menyampaikan perbaikan.':c.id==='K4'?'pemberitaan positif soal kesiapan libur akhir tahun.':'pemberitaan relatif stabil.'}</li>`).join('')}</ul><p>${nr.length?`<b>${nr.length} berita negatif belum memuat pernyataan resmi</b>. Disarankan menyiapkan hak jawab atau klarifikasi.`:'Semua berita negatif sudah memuat pernyataan resmi.'}</p>`;
 if(anim)out(html,'Ringkasan pemberitaan hari ini');else{$('#mAiOut').innerHTML=`<div class="m-q">Ringkasan pemberitaan hari ini</div><div class="m-a">${html}</div>`;$('#mAiOut').dataset.done=1}}
function ask(){const q=$('#mAsk').value.trim();if(!q)return;const s=q.toLowerCase();const neg=R.filter(a=>a.tone==='neg').sort((a,b)=>b.reach-a.reach);
 if(/ringkas|hari ini|briefing/.test(s))return brief(true);
 let h;
 if(/negatif|kritik|buruk/.test(s))h=`<p>Ada <b>${neg.length} berita negatif</b> pada periode ini. Lima dengan jangkauan terbesar:</p><ul>${neg.slice(0,5).map(a=>`<li><b>${esc(a.o)}</b>: ${esc(a.h)}${a.off?'':' <em style="color:#fdba74">(tanpa pernyataan resmi)</em>'}</li>`).join('')}</ul>`;
 else if(/japek|km 47|kecelakaan/.test(s)){const a=A.filter(x=>x.cl==='K1');const t=cnt(a,'tone');h=`<p><b>Kecelakaan Tol Japek KM 47</b> diberitakan ${a.length} kali (${t.neg||0} negatif, ${t.neu||0} netral, ${t.pos||0} positif).</p><ul><li>Narasi utama: antrean panjang, penutupan lajur 3–4, dan rute alternatif via Cikarang Barat.</li><li>Kritik: informasi awal dinilai terlambat.</li><li>Positif: evakuasi cepat oleh petugas.</li><li>Akurasi: satu media menyebut antrean 7 km, sementara data ${OPS} ± 5 km. Rekomendasi: kirim koreksi data ke redaksi.</li></ul>`}
 else if(/tarif|hoaks|30/.test(s)){const a=A.filter(x=>x.cl==='K2');h=`<p><b>Isu kenaikan tarif 30%</b>: ${a.length} berita, mayoritas negatif dan belum ada pernyataan resmi.</p><ul><li>Status: klaim publik, <b>belum terverifikasi</b>.</li><li>Risiko: misinformasi menyebar dari media sosial ke media arus utama.</li><li>Rekomendasi: verifikasi ke Divisi Tarif & regulator, lalu terbitkan klarifikasi dan kirim ke redaksi yang memuat isu ini.</li></ul>`}
 else if(/priorit|harus|rekomendasi|tindak/.test(s)){const nr=R.filter(a=>a.tone==='neg'&&!a.off&&a.st==='Baru').sort((a,b)=>b.reach-a.reach);h=`<p>Prioritas tindakan media:</p><ul><li><b>Darurat</b>: klarifikasi isu tarif 30% setelah verifikasi resmi.</li><li><b>Tinggi</b>: hak jawab untuk ${nr.length} berita negatif tanpa pernyataan resmi, mulai dari “${esc(nr[0]?.h||'-')}”.</li><li><b>Tinggi</b>: koreksi data antrean Japek KM 47 ke redaksi.</li><li><b>Peluang</b>: amplifikasi berita positif kesiapan Nataru.</li></ul>`}
 else if(/media|outlet|kritis/.test(s)){const oc={};R.forEach(a=>{oc[a.o]=oc[a.o]||[0,0];oc[a.o][0]++;if(a.tone==='neg')oc[a.o][1]++});const top=Object.entries(oc).filter(x=>x[1][0]>=2).sort((a,b)=>b[1][1]/b[1][0]-a[1][1]/a[1][0]).slice(0,4);h=`<p>Media dengan porsi berita negatif tertinggi (min. 2 berita):</p><ul>${top.map(([k,v])=>`<li><b>${esc(k)}</b>: ${v[1]} dari ${v[0]} berita negatif (${Math.round(v[1]/v[0]*100)}%)</li>`).join('')}</ul><p>Saran: jalin komunikasi dengan redaksi tersebut dan pastikan mereka menerima rilis resmi lebih awal.</p>`}
 else{const hits=R.filter(a=>(a.h+' '+a.ruas+' '+a.o).toLowerCase().includes(s.split(' ').filter(w=>w.length>3)[0]||'~~'));h=hits.length?`<p>Ditemukan ${hits.length} berita terkait “${esc(q)}”:</p><ul>${hits.slice(0,5).map(a=>`<li>${tone(a.tone)} <b>${esc(a.o)}</b>: ${esc(a.h)}</li>`).join('')}</ul>`:`<p>Belum ada berita yang cocok dengan “${esc(q)}”. Coba tanyakan: berita negatif, isu Japek, isu tarif, prioritas, atau media paling kritis.</p>`}
 out(h,q)}
$('#mAskB').onclick=ask;$('#mAsk').onkeydown=e=>{if(e.key==='Enter')ask()};$('#mAiR').onclick=()=>brief(true);

/* ---------- clipping report ---------- */
$('#mClip').onclick=()=>{const t=cnt(R,'tone'),n=R.length||1,no='LAP/CC/MED/2612/'+String(200+Math.floor(rnd()*600));const cls=CL.map(c=>[c,R.filter(a=>a.cl===c.id)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
 ICC.modal(`<div class="rep"><div class="rh"><div><b>{{ORG}}</b><span>Clipping &amp; Analisis Media</span></div><div class="rn">No. ${no}<br>Selasa, 8 Desember 2026</div></div><div class="rbody">
 <p class="per">Periode: ${F.days===1?'24 jam':F.days+' hari'} hingga 8 Des 2026 · ${R.length} berita · DEMO DATA (nama media fiktif)</p>
 <h4>1. Ringkasan</h4><p>Indeks reputasi media ${idx(R)}. Tone: positif ${pctS(pct(t.pos||0,n))}, netral ${pctS(pct(t.neu||0,n))}, negatif ${pctS(pct(t.neg||0,n))}. Estimasi jangkauan ${fmt(R.reduce((a,x)=>a+x.reach,0))}.</p>
 <h4>2. Isu utama</h4><table class="rt h"><tr><th>Klaster</th><th>Berita</th><th>Negatif</th><th>Rekomendasi</th></tr>${cls.map(([c,a])=>`<tr><td>${esc(c.n)}</td><td>${a.length}</td><td>${a.filter(x=>x.tone==='neg').length}</td><td>${c.id==='K2'?'Klarifikasi setelah verifikasi':a.filter(x=>x.tone==='neg').length>a.length/2?'Hak jawab / update':'Pantau / amplifikasi'}</td></tr>`).join('')}</table>
 <h4>3. Berita negatif dengan jangkauan terbesar</h4><ul>${R.filter(a=>a.tone==='neg').sort((a,b)=>b.reach-a.reach).slice(0,5).map(a=>`<li>${esc(a.o)}: ${esc(a.h)}${a.off?'':' (tanpa pernyataan resmi)'}</li>`).join('')}</ul>
 <h4>4. Berita positif</h4><ul>${R.filter(a=>a.tone==='pos').sort((a,b)=>b.reach-a.reach).slice(0,4).map(a=>`<li>${esc(a.o)}: ${esc(a.h)}</li>`).join('')}</ul>
 <h4>5. Rekomendasi</h4><ul><li>Klarifikasi isu tarif setelah konfirmasi resmi.</li><li>Kirim hak jawab untuk berita negatif tanpa pernyataan resmi.</li><li>Koreksi data yang berbeda dari data ${OPS}.</li><li>Amplifikasi berita positif di kanal resmi.</li></ul>
 <p class="per">Analisis AI adalah bahan pendukung keputusan, bukan pernyataan resmi perusahaan.</p></div>
 <div class="rsig"><div>Disusun oleh<br><b>Asisten AI · ✦</b><small>dibuat otomatis</small></div><div>Diperiksa &amp; disetujui<br><b>Supervisor Corp Comm</b><small>Corporate Communication</small></div></div></div>
 <div class="mact"><button class="mb" id="cpCsv">⧉ Salin daftar berita (Excel)</button><button class="mb y" id="cpGo">➤ Kirim ke pimpinan</button></div>`,780);
 $('#cpCsv').onclick=()=>{const tx=['tanggal\tmedia\tjenis\tjudul\ttone\truas\tjangkauan\tpernyataan resmi'].concat(R.map(a=>[new Date(a.ts).toISOString().slice(0,16),a.o,TY[a.t],a.h,TONE[a.tone][0],a.ruas,a.reach,a.off?'ya':'tidak'].join('\t'))).join('\n');navigator.clipboard.writeText(tx).then(()=>ICC.toast('⧉ Daftar berita disalin, tempel ke Excel')).catch(()=>ICC.toast('Clipboard tidak tersedia di pratinjau ini','y'))};
 $('#cpGo').onclick=()=>{window.PBaudit&&window.PBaudit('Kirim ke pimpinan','Media & Reputasi · clipping '+no);ICC.closeModal();ICC.toast('➤ '+no+' terkirim ke pimpinan')}};

/* ---------- simulated new article ---------- */
const NEWA=[['Nusa TV News','tv','neu','Lajur 3 Tol Japek KM 47 Kembali Dibuka, Arus Berangsur Normal','Petugas membuka kembali lajur 3 setelah evakuasi kendaraan selesai.',1,'K1','Japek'],['KabarKota.id','on','neg','Isu Tarif Tol Naik Terus Bergulir, Warganet Tagih Penjelasan','Desakan agar operator memberi penjelasan terus muncul di kolom komentar.',0,'K2','Semua ruas']];let ni=0;
setInterval(()=>{if($('#mrv').hidden||ni>=NEWA.length)return;const n=NEWA[ni++];const o=OUT.find(x=>x[0]===n[0]);mkA(o,n[2],n[3],n[4],n[5],null,n[6],n[7],NOW,CL.find(c=>c.id===n[6]).fr);const a=A.pop();a.fresh=true;A.unshift(a);$('#mIngT').textContent='Berita baru: '+n[0]+' · “'+n[3].slice(0,46)+'…” · DEMO';ICC.toast('📰 Berita baru dari '+n[0],'b');render()},25000);

window.MRrender=render;
}
