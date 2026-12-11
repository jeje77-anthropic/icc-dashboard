{
const hist=(f,...a)=>{try{history[f](...a);return true}catch(e){return false}};
const hstate=()=>{try{return history.state}catch(e){return null}};
/* Communication Analytics: evaluation after an event is SELESAI (last step of the activity diagram). DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const toast=(m,c)=>window.ICC&&window.ICC.toast(m,c);
const LV={k:'KRITIS',p:'PENTING',i:'INFO'};
const EV=[
 {id:'EVT-0412',t:'Kecelakaan Japek KM 47 arah Cikampek',lv:'k',tgl:'Selasa, 8 Des · 14.05–16.40',tg:15,
  st:[['Validasi',2],['Draf',1],['Fact-check',3],['Review',6],['Terbit',2]],
  m:{cepat:['14 mnt','target 15 mnt',1],benar:['1 ditolak','0 ralat · 2 data ditahan',1],sampai:['8/9 kanal','1 gagal (Waze) → dialihkan manual',0],respons:['38% → 19%','sentimen negatif turun setelah update ke-2 · 26 pertanyaan lanjutan',1],aduan:['15/18','tepat SLA · 1 dibuka ulang',0]},
  why:['Review paling lama (6 mnt, target 3 mnt): pemberi persetujuan sedang rapat dan belum ada pengganti.','Fact-check menolak 1 draf karena tertulis KM 74 (data TCC: KM 47). Draf diperbaiki sebelum terbit.','Kanal Waze gagal kirim karena token kedaluwarsa; petugas mengirim manual 4 menit kemudian.','3 aduan lewat SLA soal saldo terpotong, menunggu jawaban unit transaksi.'],
  sg:[['Tetapkan pengganti persetujuan','Bila 10 menit tidak direspons, persetujuan KRITIS otomatis naik ke pejabat cadangan.'],['Template kecelakaan lajur tertutup','Kolom wajib: KM, arah, lajur, perkiraan normal (boleh "menyusul"), kalimat empati.'],['Cek koneksi kanal sebelum jam sibuk','Uji kirim otomatis ke semua kanal tiap pagi pukul 06.00.']]},
 {id:'EVT-0411',t:'Genangan air Cipularang KM 88 arah Jakarta',lv:'p',tgl:'Selasa, 8 Des · 13.20–14.35',tg:30,
  st:[['Validasi',4],['Draf',2],['Fact-check',2],['Review',5],['Terbit',2]],
  m:{cepat:['15 mnt','target 30 mnt',1],benar:['0 ditolak','0 ralat',1],sampai:['9/9 kanal','0 gagal',1],respons:['21% → 12%','turun setelah info rute alternatif',1],aduan:['6/6','tepat SLA',1]},
  why:['Semua tahap sesuai target. Data genangan dari CCTV dan patroli cocok sejak awal.'],sg:[]},
 {id:'EVT-0410',t:'Gangguan transaksi GT Bekasi Timur',lv:'p',tgl:'Selasa, 8 Des · 13.05–15.50',tg:30,
  st:[['Validasi',18],['Draf',3],['Fact-check',2],['Review',7],['Terbit',2]],
  m:{cepat:['32 mnt','target 30 mnt',0],benar:['0 ditolak','0 ralat',1],sampai:['6/6 kanal','0 gagal',1],respons:['44% → 30%','negatif tinggi sebelum info terbit',0],aduan:['14/18','tepat SLA · 2 dibuka ulang',0]},
  why:['Validasi lama (18 mnt): penyebab gangguan baru dipastikan oleh Unit Transaksi.','Aduan saldo sudah ramai sebelum info resmi terbit.'],
  sg:[['Info awal tanpa menunggu penyebab','Terbitkan dulu "sedang ditangani" begitu gangguan terkonfirmasi, penyebab menyusul.']]},
 {id:'EVT-0409',t:'Klarifikasi berita tarif naik 30%',lv:'p',tgl:'Selasa, 8 Des · 12.58–13.46',tg:60,
  st:[['Validasi',20],['Draf',4],['Fact-check',6],['Review',15],['Terbit',3]],
  m:{cepat:['48 mnt','target 60 mnt',1],benar:['0 ditolak','0 ralat · 1 berita ditahan (tanpa sumber resmi)',1],sampai:['6/6 kanal','0 gagal',1],respons:['52% → 31%','negatif turun 1 jam setelah klarifikasi',1],aduan:['7/7','tepat SLA',1]},
  why:['Validasi paling lama (20 mnt): menunggu konfirmasi resmi dari unit tarif.','Berita portal ditahan Penjaga Kualitas Data karena tidak ada sumber resmi, jadi tidak ikut tersebar ulang.'],
  sg:[['Kontak siaga unit tarif','Satu nomor siaga untuk konfirmasi isu tarif di luar jam kerja.'],['Template klarifikasi tarif','Struktur: fakta resmi, sumber, tanggal berlaku, kanal resmi untuk cek.']]},
 {id:'EVT-0405',t:'Contraflow KM 47–65 libur panjang',lv:'i',tgl:'Selasa, 8 Des · 05.52–09.10',tg:10,
  st:[['Validasi',1],['Draf',1],['Fact-check',1],['Review',0],['Terbit',1]],
  m:{cepat:['4 mnt','target 10 mnt · jalur template',1],benar:['0 ditolak','0 ralat',1],sampai:['9/9 kanal','0 gagal',1],respons:['9% → 7%','stabil',1],aduan:['4/4','tepat SLA',1]},
  why:['Semua tahap sesuai target. Memakai template yang sudah disetujui, sehingga tidak perlu review satu per satu.'],sg:[]},
 {id:'EVT-0401',t:'Kendaraan terbakar Japek KM 19 arah Jakarta',lv:'k',tgl:'Senin, 7 Des · 18.42–20.05',tg:15,
  st:[['Validasi',3],['Draf',1],['Fact-check',2],['Review',4],['Terbit',2]],
  m:{cepat:['12 mnt','target 15 mnt',1],benar:['0 ditolak','0 ralat · 3 video ditahan (lokasi tidak jelas)',1],sampai:['9/9 kanal','0 gagal',1],respons:['35% → 18%','turun setelah info lajur dibuka',1],aduan:['5/5','tepat SLA',1]},
  why:['Pengganti persetujuan tersedia (Supervisor shift malam), Review hanya 4 menit.'],sg:[]},
 {id:'EVT-0398',t:'Pemeliharaan Jagorawi KM 12',lv:'i',tgl:'Senin, 7 Des · 21.00–05.30',tg:30,
  st:[['Validasi',25],['Draf',3],['Fact-check',4],['Review',6],['Terbit',3]],
  m:{cepat:['41 mnt','target 30 mnt',0],benar:['0 ditolak','1 ralat (jam selesai salah)',0],sampai:['7/7 kanal','0 gagal',1],respons:['14% → 16%','naik setelah ralat',0],aduan:['9/11','tepat SLA',0]},
  why:['Validasi paling lama (25 mnt): jadwal resmi dari unit pemeliharaan baru diterima malam hari.','Jam selesai di draf memakai jadwal lama, sehingga perlu ralat setelah terbit.'],
  sg:[['Jadwal pemeliharaan dikirim H-1','Unit pemeliharaan mengirim jadwal final paling lambat pukul 15.00 sehari sebelumnya.'],['Cek versi jadwal di Fact-check','Fact-check mencocokkan jam dengan jadwal versi terbaru, bukan versi pertama.']]}
];
const AK=[['Info lalu lintas',64,'4 mnt','12 mnt',98,0,'Corporate Communication'],['Transaksi / saldo',46,'18 mnt','2 j 40 mnt',71,3,'Unit Transaksi'],['Antrean gerbang',38,'6 mnt','35 mnt',92,0,'Pengelola Gerbang'],['Fasilitas rest area',29,'9 mnt','5 j 10 mnt',79,2,'Anak usaha · Pengelola Rest Area'],['Aplikasi',21,'14 mnt','6 j',81,1,'Tim Aplikasi'],['Kerusakan jalan / klaim',17,'11 mnt','2 hari',65,1,'Unit Hukum & Klaim'],['Penerangan jalan',12,'8 mnt','1 hari',92,0,'Unit Pemeliharaan']];
const AU=[['Unit Transaksi',31,'3 j 10 mnt',9],['Anak usaha · Pengelola Rest Area',22,'4 j 30 mnt',5],['Unit Hukum & Klaim',15,'1 hari 6 j',6],['Tim Aplikasi',14,'5 j',2],['Unit Pemeliharaan',12,'20 j',1]];
const AH=[['Rest area KM 57 Japek','9 aduan toilet / air mati dalam 7 hari','Fasilitas rest area'],['GT Bekasi Timur','14 aduan saldo terpotong ganda','Transaksi / saldo'],['Jagorawi KM 20–25','4 klaim ban pecah karena lubang','Kerusakan jalan / klaim']];
const ASG=[['Jawaban siap pakai untuk saldo terpotong','Langkah cek riwayat dan nomor tiket, supaya respons pertama tidak menunggu unit transaksi.'],['Batas tanggapan disposisi klaim 1 × 24 jam','Lewat batas otomatis diingatkan, lalu naik ke pimpinan unit.'],['Laporan rutin titik berulang ke pengelola','Rest area KM 57 dan GT Bekasi Timur dikirim tiap Senin ke unit terkait.']];
const TL={
'EVT-0412':[
 ['14.03','Sumber','CCTV KM 47 · TCC','Deteksi otomatis: kendaraan berhenti di lajur 3 arah Cikampek.','sinyal awal','i'],
 ['14.04','Sumber','Petugas patroli · radio ke TCC','Laporan lapangan: tabrakan 2 kendaraan, lajur 3–4 ditutup, petugas di lokasi.','dikonfirmasi','i'],
 ['14.05','Input','Petugas TCC','Input kejadian: Japek KM 47+200 arah Cikampek, lajur 3–4, mulai 14.03, urgensi tinggi. Event ID dibuat.','DRAFT','i'],
 ['14.05','Sumber','Medsos (X, IG)','6 cuitan "macet KM 47" masuk. 2 cuitan menyebut "KM 74, 3 korban".','2 ditahan','w'],
 ['14.06','Validasi','Data Monitoring Agent','Kolom wajib lengkap. Dicocokkan dengan CCTV dan laporan patroli: sama. 3 laporan digabung jadi 1 kejadian.','cocok','ok'],
 ['14.07','Validasi','Information Quality Agent','KM 47 ada di ruas Japek ✓ · jam logis ✓ · lajur ditutup 2 dari 4 ✓. Jumlah korban tidak ada di data resmi → tidak boleh ditulis.','TERVALIDASI · KRITIS','ok'],
 ['14.08','Draf','Content Generation Agent','Draf untuk 9 kanal dari data event saja: X, IG, Threads, TikTok, FB, WhatsApp, aplikasi, Maps, Waze.','9 draf','i'],
 ['14.09','Cek','Fact-checking Agent','Draf IG tertulis "KM 74" (data event: KM 47).','DITOLAK → draf ulang','x'],
 ['14.11','Cek','Fact-checking + Penantang','Semua draf cocok dengan data event. Penantang: tambahkan kalimat empati, hindari "lalu lintas terganggu".','SIAP REVIEW','ok'],
 ['14.11','Review','Supervisor CC','Draf masuk antrean KRITIS. Supervisor sedang rapat, belum ada pengganti.','menunggu 6 mnt','w'],
 ['14.17','Review','Supervisor CC','Draf dibaca berdampingan dengan data asli, lalu disetujui.','DISETUJUI','ok'],
 ['14.19','Terbit','Publishing Agent','8 kanal terkirim otomatis lewat API. Waze gagal (token kedaluwarsa).','TERBIT · 8/9','w'],
 ['14.23','Terbit','Petugas CC','Info Waze dikirim manual dan ditandai sudah terbit.','9/9','ok'],
 ['14.20–15.30','Penanganan','Percakapan Medsos & MAP','26 pertanyaan lanjutan dijawab. 18 aduan terkait (saldo terpotong di GT Bekasi Timur) didisposisi ke Unit Transaksi.','15/18 tepat SLA','w'],
 ['15.10','Update','TCC → Update & Monitoring Agent','Lajur 4 dibuka. Event versi v2, konten UPDATE melewati cek yang sama, terbit 15.16.','v2 terbit','ok'],
 ['16.35','Update','TCC → Update & Monitoring Agent','Kendaraan dievakuasi, semua lajur normal. Event v3 "lalu lintas normal" terbit 16.40.','SELESAI','ok']],
'EVT-0411':[
 ['13.20','Sumber','CCTV KM 88 · TCC','Genangan terdeteksi di lajur 1–2 arah Jakarta setelah hujan deras.','sinyal awal','i'],
 ['13.22','Sumber','Petugas patroli','Konfirmasi: genangan ±20 cm, lajur 1–2 ditutup, kendaraan diarahkan ke lajur 3.','dikonfirmasi','i'],
 ['13.24','Validasi','Information Quality Agent','KM, arah, lajur cocok dengan CCTV dan patroli.','TERVALIDASI · PENTING','ok'],
 ['13.26','Draf','Content Generation Agent','Draf 9 kanal dengan saran rute alternatif.','9 draf','i'],
 ['13.28','Cek','Fact-checking Agent','Semua draf cocok dengan data event.','SIAP REVIEW','ok'],
 ['13.33','Review','Supervisor CC','Disetujui.','DISETUJUI','ok'],
 ['13.35','Terbit','Publishing Agent','Terbit di 9 kanal.','TERBIT','ok'],
 ['14.35','Update','TCC','Genangan surut, semua lajur dibuka. Info normal terbit.','SELESAI','ok']],
'EVT-0410':[
 ['13.05','Sumber','Medsos & call center','Aduan saldo terpotong ganda di GT Bekasi Timur mulai masuk (9 aduan dalam 10 menit).','sinyal awal','w'],
 ['13.07','Sumber','Unit Transaksi','Konfirmasi ada gangguan pembaca kartu di 3 gardu.','dikonfirmasi','i'],
 ['13.25','Validasi','Unit Transaksi → Information Quality Agent','Penyebab dipastikan: pembaruan sistem gardu. Gardu yang terdampak dan langkah pengembalian saldo jelas.','TERVALIDASI · PENTING','w'],
 ['13.28','Draf','Content Generation Agent','Draf permohonan maaf + cara klaim pengembalian saldo.','6 draf','i'],
 ['13.30','Cek','Fact-checking + Penantang','Cocok. Penantang: jangan janjikan saldo kembali "hari ini" bila belum pasti.','SIAP REVIEW','ok'],
 ['13.37','Review','Supervisor CC','Disetujui.','DISETUJUI','ok'],
 ['13.37','Terbit','Publishing Agent','Terbit di 6 kanal.','TERBIT','ok'],
 ['13.40–15.50','Penanganan','Percakapan Medsos & MAP','18 aduan saldo didisposisi ke Unit Transaksi. 2 dibuka ulang karena saldo belum kembali.','14/18 tepat SLA','w'],
 ['15.50','Update','Unit Transaksi','Semua gardu normal. Info pemulihan terbit.','SELESAI','ok']],
'EVT-0409':[
 ['12.58','Sumber','Media online','Berita portal: "tarif tol naik 30% mulai Januari". 40 cuitan ikut menyebar.','ditahan','w'],
 ['12.59','Validasi','Information Quality Agent','Tidak ada sumber resmi tarif. Berita tidak ditampilkan sebagai fakta, isu diteruskan ke petugas.','perlu konfirmasi','w'],
 ['13.19','Validasi','Unit tarif','Konfirmasi resmi: tidak ada kenaikan 30%. Penyesuaian tarif mengikuti keputusan pemerintah.','TERVALIDASI','ok'],
 ['13.23','Draf','Content Generation Agent','Draf klarifikasi: fakta resmi, sumber, kanal resmi untuk cek.','6 draf','i'],
 ['13.29','Cek','Fact-checking + Penantang','Fakta cocok. Penantang: hindari kata "hoaks" di judul.','SIAP REVIEW','ok'],
 ['13.44','Review','Pimpinan CC','Disetujui setelah dibaca bersama unit tarif.','DISETUJUI','ok'],
 ['13.46','Terbit','Publishing Agent','Klarifikasi terbit di 6 kanal.','TERBIT','ok']],
'EVT-0405':[
 ['05.52','Sumber','TCC · perintah resmi','Contraflow KM 47–65 dibuka 06.00.','resmi','i'],
 ['05.53','Validasi','Information Quality Agent','KM, jam, arah lengkap. Jenis: rutin, memakai template yang sudah disetujui.','TERVALIDASI · INFO','ok'],
 ['05.54','Cek','Fact-checking Agent','Draf dari template cocok dengan perintah TCC. Tidak perlu review satu per satu.','lolos','ok'],
 ['05.56','Terbit','Publishing Agent','Terbit di 9 kanal. Sampel diaudit Supervisor setelahnya.','TERBIT','ok'],
 ['09.10','Update','TCC','Contraflow ditutup, info "kembali normal" terbit dari template.','SELESAI','ok']],
'EVT-0401':[
 ['18.42','Sumber','Petugas patroli','Kendaraan terbakar di bahu jalan KM 19 arah Jakarta, lajur 1 ditutup.','sinyal awal','i'],
 ['18.43','Sumber','Medsos (X, TikTok)','12 video masuk. 3 video tanpa lokasi jelas.','3 ditahan','w'],
 ['18.45','Validasi','Information Quality Agent','KM dan lajur cocok dengan laporan patroli dan CCTV KM 19.','TERVALIDASI · KRITIS','ok'],
 ['18.46','Draf','Content Generation Agent','Draf 9 kanal tanpa menyebut penyebab kebakaran (belum resmi).','9 draf','i'],
 ['18.48','Cek','Fact-checking + Penantang','Cocok. Penantang: tambahkan imbauan tidak berhenti untuk merekam.','SIAP REVIEW','ok'],
 ['18.52','Review','Supervisor shift malam','Pengganti persetujuan langsung merespons.','DISETUJUI','ok'],
 ['18.54','Terbit','Publishing Agent','Terbit di 9 kanal.','TERBIT','ok'],
 ['20.05','Update','TCC','Kendaraan dievakuasi, lajur 1 dibuka. Info normal terbit.','SELESAI','ok']],
'EVT-0398':[
 ['21.00','Sumber','Unit pemeliharaan','Jadwal pemeliharaan malam ini baru dikirim (jadwal final).','terlambat','w'],
 ['21.25','Validasi','Information Quality Agent','Lokasi dan lajur lengkap. Jam selesai masih memakai jadwal versi lama.','TERVALIDASI','w'],
 ['21.32','Cek','Fact-checking Agent','Dicocokkan dengan jadwal versi pertama, bukan versi terbaru.','lolos (keliru)','x'],
 ['21.41','Terbit','Publishing Agent','Terbit di 7 kanal dengan jam selesai 04.00.','TERBIT','i'],
 ['22.10','Penanganan','Petugas CC','Ralat: jam selesai 05.30 sesuai jadwal terbaru.','1 ralat','x'],
 ['05.30','Update','Unit pemeliharaan','Pekerjaan selesai, info normal terbit.','SELESAI','ok']]};
const DEC={};let mode='ev',sel=null,built=false;
const ok=v=>v?'<span class="st ca-ok">✓ sesuai target</span>':'<span class="st ca-no">✕ perlu perhatian</span>';
const total=e=>e.st.reduce((a,s)=>a+s[1],0);
function evOne(e){const T=total(e),mx=Math.max(...e.st.map(s=>s[1]));
 const M=[['⏱ Seberapa cepat?','cepat'],['✓ Seberapa benar?','benar'],['📣 Seberapa sampai?','sampai'],['💬 Respons publik','respons'],['🧾 Aduan terlayani','aduan']];
 return`<div class="ca-x"><div class="ca-bar">${e.st.filter(s=>s[1]).map(s=>`<span class="${s[1]===mx&&T>e.tg*.5?'slow':''}" style="flex:${s[1]}">${s[0]} · ${s[1]} mnt</span>`).join('')}</div>
 <div class="ca-bl"><span>Laporan masuk</span><span>Total input → terbit: <b class="${T<=e.tg?'ca-ok':'ca-no'}">${T} mnt</b> (target ${e.tg} mnt untuk ${LV[e.lv]})</span><span>Terbit</span></div>
 <div class="ca-sec"><h4 class="ca-h4">Kronologi · dari laporan masuk sampai selesai</h4><p class="ca-note" style="margin:0 0 6px">Ditarik otomatis dari Audit Log dengan Event ID yang sama. Contoh DEMO.</p><table class="ca-tb ca-tl"><thead><tr><th>JAM</th><th>TAHAP</th><th>SUMBER / PELAKU</th><th>APA YANG TERJADI</th><th>HASIL</th></tr></thead><tbody>${(TL[e.id]||[]).map(r=>`<tr class="tl-${r[5]}"><td><b>${esc(r[0])}</b></td><td><span class="ca-stg">${esc(r[1])}</span></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td><span class="ca-res ${r[5]}">${esc(r[4])}</span></td></tr>`).join('')}</tbody></table></div>
 <h4 class="ca-h4">Ukuran kinerja</h4><div class="ca-m">${M.map(([h,k])=>{const v=e.m[k];return`<div class="ca-mc"><h4>${h}</h4><div class="v">${esc(v[0])}</div><p>${esc(v[1])}</p>${ok(v[2])}</div>`}).join('')}</div>
 <div class="ca-two ca-sec"><div class="s-c"><div class="s-ch"><h3>Analisis AI · penyebab</h3></div><ul class="ca-why">${e.why.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>
 <div class="s-c"><div class="s-ch"><h3>Saran perbaikan</h3></div>${e.sg.length?e.sg.map((s,i)=>{const k=e.id+':'+i,d=DEC[k];return`<div class="ca-sg"><b>${esc(s[0])}</b><p>${esc(s[1])}</p><div class="bt">${d?`<span class="dn ${d==='y'?'ca-ok':'ca-no'}">${d==='y'?'✓ Diterima · berlaku untuk kejadian berikutnya':'✕ Ditolak'}</span>`:`<button class="s-btn sm y" data-d="y" data-k="${k}">Terima</button><button class="s-btn sm" data-d="n" data-k="${k}">Tolak</button>`}</div></div>`}).join(''):'<p class="ca-note">Tidak ada saran. Semua tahap sesuai target.</p>'}<p class="ca-note">AI menyarankan, Supervisor memutuskan. Saran yang diterima menjadi aturan atau template di Agen AI dan Review &amp; Approval.</p></div></div></div>`}
function evView(){return`<p class="ca-note" style="margin:0 0 10px">Semua kejadian yang sudah selesai, terbaru di atas. Klik kejadian untuk membuka kronologinya.</p>${EV.map(x=>{const t=total(x),o=x.id===sel;return`<div class="s-c ca-row${o?' on':''}"><button class="ca-rh" data-e="${x.id}"><span class="ca-lv ${x.lv}">${LV[x.lv]}</span><b>${esc(x.t)}</b><small>${x.id} · ${esc(x.tgl)}</small><span class="ca-sp"></span><span class="rs ${t<=x.tg?'ca-ok':'ca-no'}">${t} / ${x.tg} mnt</span><span class="ca-cv">${o?'▴ Tutup':'▾ Kronologi'}</span></button>${o?evOne(x):''}</div>`}).join('')}`}
function wkView(){
 const acc=Object.entries(DEC).filter(([k,d])=>d==='y'&&!k.startsWith('ADU')).map(([k])=>{const[id,i]=k.split(':');const e=EV.find(x=>x.id===id);return[e,e.sg[+i]]});
 return`<div class="s-c"><div class="s-ch"><h3>Minggu ini · 2–8 Desember 2026</h3></div><table class="ca-tb"><thead><tr><th>KEJADIAN</th><th>TINGKAT</th><th>INPUT → TERBIT</th><th>TAHAP TERLAMA</th><th>DITOLAK / RALAT</th><th>KANAL</th><th>NEGATIF</th><th>ADUAN TEPAT SLA</th></tr></thead><tbody>${EV.map(e=>{const T=total(e),sl=e.st.reduce((a,s)=>s[1]>a[1]?s:a);return`<tr class="ln" data-e="${e.id}"><td><b>${esc(e.t)}</b><br><small style="color:var(--sm)">${e.id}</small></td><td><span class="ca-lv ${e.lv}">${LV[e.lv]}</span></td><td class="${T<=e.tg?'ca-ok':'ca-no'}"><b>${T}</b> / ${e.tg} mnt</td><td>${sl[0]} · ${sl[1]} mnt</td><td>${esc(e.m.benar[0])} · ${esc(e.m.benar[1].split(' · ')[0])}</td><td>${esc(e.m.sampai[0])}</td><td>${esc(e.m.respons[0])}</td><td>${esc(e.m.aduan[0])}</td></tr>`}).join('')}</tbody></table><p class="ca-note">Klik baris untuk membuka analisis kejadian.</p></div>
 <div class="ca-two"><div class="s-c"><div class="s-ch"><h3>Pola minggu ini · AI</h3></div><ul class="ca-pt"><li>3 dari 7 kejadian lambat di tahap <b>Validasi</b> karena sumber resmi (unit tarif, unit transaksi, unit pemeliharaan) terlambat memberi data.</li><li>Tahap <b>Review</b> lambat saat pemberi persetujuan sedang rapat; belum ada pengganti.</li><li>Kejadian yang memakai <b>template</b> (contraflow) paling cepat dan tanpa ralat.</li><li>1 ralat terjadi karena draf memakai jadwal versi lama.</li></ul></div>
 <div class="s-c"><div class="s-ch"><h3>Saran yang diterima minggu ini</h3></div>${acc.length?acc.map(([e,s])=>`<div class="ca-sg"><b>${esc(s[0])}</b><p>${esc(s[1])} · dari ${e.id}</p></div>`).join(''):'<p class="ca-note">Belum ada. Terima saran di tab Per kejadian.</p>'}</div></div>`}
function adView(){const sg=ASG.map((s,i)=>{const k='ADU:'+i,d=DEC[k];return`<div class="ca-sg"><b>${esc(s[0])}</b><p>${esc(s[1])}</p><div class="bt">${d?`<span class="dn ${d==='y'?'ca-ok':'ca-no'}">${d==='y'?'✓ Diterima':'✕ Ditolak'}</span>`:`<button class="s-btn sm y" data-d="y" data-k="${k}">Terima</button><button class="s-btn sm" data-d="n" data-k="${k}">Tolak</button>`}</div></div>`}).join('');
 return`${window.ICCanalitikHTML?window.ICCanalitikHTML():''}<div class="s-c"><div class="s-ch"><h3>Aduan selesai minggu ini · per kategori</h3></div><p class="ca-note" style="margin:0 0 6px">Aduan dinilai polanya, bukan satu per satu. Sumber: Manajemen Aduan Publik dan Percakapan Medsos.</p><table class="ca-tb"><thead><tr><th>KATEGORI</th><th>ADUAN</th><th>RESPONS PERTAMA</th><th>SAMPAI SELESAI</th><th>TEPAT SLA</th><th>DIBUKA ULANG</th><th>UNIT UTAMA</th></tr></thead><tbody>${AK.map(a=>`<tr><td><b>${esc(a[0])}</b></td><td>${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td><td class="${a[4]>=85?'ca-ok':'ca-no'}"><b>${a[4]}%</b></td><td class="${a[5]?'ca-no':''}">${a[5]}</td><td>${esc(a[6])}</td></tr>`).join('')}</tbody></table><p class="ca-note">Target tepat SLA 85%. Merah = di bawah target.</p></div>
 <div class="ca-two"><div class="s-c"><div class="s-ch"><h3>Disposisi ke unit &amp; anak usaha</h3></div><table class="ca-tb"><thead><tr><th>UNIT</th><th>DITERIMA</th><th>RATA-RATA TANGGAPAN</th><th>LEWAT BATAS</th></tr></thead><tbody>${AU.map(u=>`<tr><td>${esc(u[0])}</td><td>${u[1]}</td><td>${u[2]}</td><td class="${u[3]>3?'ca-no':''}"><b>${u[3]}</b></td></tr>`).join('')}</tbody></table></div>
 <div class="s-c"><div class="s-ch"><h3>Titik yang dikeluhkan berulang</h3></div>${AH.map(h=>`<div class="ca-sg"><b>${esc(h[0])}</b><p>${esc(h[1])} · ${esc(h[2])}</p></div>`).join('')}</div></div>
 <div class="ca-two"><div class="s-c"><div class="s-ch"><h3>Pola aduan · AI</h3></div><ul class="ca-pt"><li><b>Transaksi / saldo</b> paling sering lewat SLA (71%): petugas menunggu jawaban unit transaksi sebelum membalas.</li><li><b>Klaim kerusakan jalan</b> paling lama selesai (rata-rata 2 hari) karena butuh berkas dan survei lapangan.</li><li><b>Info lalu lintas</b> hampir semua tepat SLA karena jawabannya ada di data TCC.</li><li>3 titik dikeluhkan berulang; sumber masalahnya di lapangan, bukan di cara membalas.</li></ul></div>
 <div class="s-c"><div class="s-ch"><h3>Saran perbaikan</h3></div>${sg}<p class="ca-note">AI menyarankan, Supervisor memutuskan.</p></div></div>`}
function render(){if(!built)bind();$('#caBack').textContent=sel||mode!=='ev'?'← Semua kejadian':'← Command Center';$$('#caTabs button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));const B=$('#caBody');B.innerHTML=mode==='ev'?evView():mode==='ad'?adView():wkView();
 $$('[data-e]',B).forEach(b=>b.onclick=()=>{const id=b.dataset.e;const was=sel;sel=mode==='ev'&&sel===id?null:id;mode='ev';hist(sel&&!was?'pushState':'replaceState',{ca:sel},'');render();const r=sel&&$('[data-e="'+sel+'"]',B);if(r)r.scrollIntoView({block:'start'})});
 $$('[data-d]',B).forEach(b=>b.onclick=()=>{const k=b.dataset.k,[id,i]=k.split(':'),s=id==='ADU'?ASG[+i]:EV.find(x=>x.id===id).sg[+i];DEC[k]=b.dataset.d;audit(b.dataset.d==='y'?'Saran analytics diterima':'Saran analytics ditolak',id+' · '+s[0]);toast(b.dataset.d==='y'?'✓ Saran diterima · berlaku untuk kejadian berikutnya':'Saran ditolak',b.dataset.d==='y'?'g':'b');render()})}
function bind(){built=true;$('#caBack').onclick=()=>{if(sel||mode!=='ev'){sel=null;mode='ev';hist('replaceState',{ca:null},'');render();window.scrollTo(0,0)}else window.ICCshow('dash')};
 window.addEventListener('popstate',e=>{if($('#cav').hidden)return;const st=e.state&&e.state.ca;if(st!==sel){sel=st||null;mode='ev';render();window.scrollTo(0,0)}});
 $$('#caTabs button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;render()});
 $('#caDl').onclick=()=>{const id=mode==='ev'?sel:mode==='ad'?'aduan':'mingguan';audit('Unduh laporan analytics',id);toast('Laporan '+id+' disiapkan (simulasi)','b')}}
window.CArender=render;
/* Insight & Rekomendasi is folded into this page */
$$('.nv').forEach(n=>{if(/Insight/.test(n.textContent))n.style.display='none'});
}
{/* Command Center: the Performa Komunikasi card opens Communication Analytics */
const c=[...document.querySelectorAll('.card')].find(x=>/Performa Komunikasi/.test(x.querySelector('h3')?.textContent||''));
if(c)c.querySelectorAll('.lnk').forEach(l=>l.onclick=()=>window.ICCshow('ca'));
/* Command Center KPI tiles: each one opens the section that owns that work */
{const GO={'Total Interaksi Publik':['sl','Social Listening & Sentimen'],'Aduan Masuk':['ad','Manajemen Aduan Publik'],'Rata-rata Respons':['cv','Percakapan Medsos'],
 'Tingkat Penyelesaian':['ca:ad','Communication Analytics · Aduan'],'Sentimen Positif':['mr','Media & Reputasi']};
 document.querySelectorAll('.card.kpi').forEach(k=>{const l=(k.querySelector('.l')||{}).textContent||'',g=GO[l.trim()];if(!g)return;
  k.classList.add('kpi-go');k.title='Buka '+g[1];if(!k.querySelector('.kpi-ar')){const a=document.createElement('span');a.className='kpi-ar';a.textContent='→';k.appendChild(a)}
  k.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();const[v,t]=g[0].split(':');window.ICCshow(v);
   if(t)setTimeout(()=>{const b=document.querySelector('#caTabs button[data-m="'+t+'"]');if(b)b.click()},30)},true)})}
}
