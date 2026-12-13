window.ADtenggat=d=>{if(!d||!d.due)return d&&(d.late||d.batas)||'';const now=Date.now(),t=new Date(d.due),hh=String(t.getHours()).padStart(2,'0')+'.'+String(t.getMinutes()).padStart(2,'0');
 const hari=t.toDateString()===new Date().toDateString()?'hari ini':(t.toDateString()===new Date(now+864e5).toDateString()?'besok':t.toLocaleDateString('id-ID',{day:'numeric',month:'short'}));
 const m=Math.round(Math.abs(d.due-now)/6e4),dur=m>=60?Math.floor(m/60)+' j '+(m%60)+' mnt':m+' mnt';
 return d.due<now?'lewat tenggat '+dur+' · seharusnya '+hh+' '+hari:'laporan paling lambat '+hh+' '+hari+' · sisa '+dur};
{
/* Manajemen Aduan Publik: monitor only. Medsos status comes from Percakapan Medsos; disposisi & eskalasi start here. DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICC=window.ICC,ME='Sari';
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const clock=()=>($('.clock b')?.textContent||'14:32').slice(0,5).replace(':','.');
const CH={X:['X','#111','X'],IG:['Instagram','#c13584','IG'],FB:['Facebook','#1877f2','FB'],TT:['TikTok','#000','TT'],TH:['Threads','#7c3aed','@'],YT:['YouTube','#dc2626','YT'],WA:['WhatsApp','#25d366','WA'],CC:['Call center','#555','CC'],APP:['Aplikasi','#0ea5e9','APP']};
const DAYS=(()=>{const HR=['MINGGU','SENIN','SELASA','RABU','KAMIS','JUMAT','SABTU'],Hr=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BL=['JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER'];
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}));
 return [0,1,2,3].map(i=>{const d=new Date(now);d.setDate(d.getDate()-i);const f=HR[d.getDay()]+', '+d.getDate()+' '+BL[d.getMonth()]+' '+d.getFullYear();return [i===0?'Hari ini':i===1?'Kemarin':Hr[d.getDay()],i===0?f+' · HARI INI':f]})})();
const CT={tuntas:'tuntas',tiket:'lewat tiket',nores:'tanpa respons',skip:'tidak perlu'};
const RUAS_OF=['Japek', 'Japek II Selatan', 'MBZ', 'Jagorawi', 'JORR', 'Cawang–Tomang–Pluit', 'Jakarta–Tangerang', 'Sedyatmo', 'Ulujami–Serpong', 'Kebon Jeruk–Ulujami', 'Kunciran–Serpong', 'Kunciran–Cengkareng', 'Serpong–Cinere', 'Bogor Ring Road', 'Cipularang', 'Padaleunyi', 'Palikanci', 'Batang–Semarang', 'Semarang ABC', 'Semarang–Solo', 'Solo–Ngawi', 'Ngawi–Kertosono', 'Surabaya–Mojokerto', 'Surabaya–Gempol', 'Gempol–Pasuruan', 'Gempol–Pandaan', 'Pandaan–Malang', 'Solo–Jogja', 'Nusa Dua–Benoa', 'Belmera', 'Kualanamu–Tebing Tinggi', 'Balikpapan–Samarinda', 'Manado–Bitung'];
const UNITS=['Unit Operasi Ruas','Unit Layanan Transaksi','Unit Layanan Digital','Unit Hukum & Klaim','Anak usaha · Operator Jalan Tol (Command Center, CCTV & layanan lalu lintas)','Anak usaha · Pemeliharaan Jalan','Anak usaha · Pengelola Rest Area','Anak usaha · Layanan Derek & Ambulans'];
const AIU={'Perangkat CCTV / ITS':'Anak usaha · Operator Jalan Tol (Command Center, CCTV & layanan lalu lintas)','Layanan petugas':'Anak usaha · Operator Jalan Tol (Command Center, CCTV & layanan lalu lintas)','Transaksi / saldo':'Unit Layanan Transaksi','Kerusakan jalan / klaim':'Unit Hukum & Klaim','Fasilitas rest area':'Anak usaha · Pengelola Rest Area','Antrean gerbang':'Unit Operasi Ruas','Info lalu lintas':'Unit Operasi Ruas','Aplikasi':'Unit Layanan Digital','Penerangan jalan':'Anak usaha · Pemeliharaan Jalan','Tarif / kebijakan':'Unit Layanan Transaksi'};
const LEVELS=['Pimpinan CC','Corporate Secretary','Direksi'];
/* medsos threads from Percakapan Medsos: add category, ruas, day and first-response minutes */
const META={'MS-0412':['Transaksi / saldo','Japek · KM 47',0,6],'MS-0415':['Info lalu lintas','Japek · KM 48–55',0,7],'MS-0409':['Antrean gerbang','Japek · GT Cikarang',0,8,1],'MS-0420':['Fasilitas rest area','Japek · KM 57 A',0],'MS-0421':['Tarif / kebijakan','Semua ruas',0],'MS-0398':['Info lalu lintas','Japek',1,12],'MS-0390':['Kerusakan jalan / klaim','Jagorawi · KM 23',0,9],'MS-0380':['Fasilitas rest area','Japek · KM 62',1,6]};
const CV=window.CVdata||[];
CV.forEach(t=>{const m=META[t.id];if(!m)return;t.kat=t.kat||m[0];t.ruas=t.ruas||m[1];t.day=m[2];t.resp=m[3];t.over=m[4];
 if(t.id==='MS-0390'){t.disp=[{to:'Unit Hukum & Klaim',st:'belum',late:'lewat 3 jam'},{to:'Anak usaha · Pemeliharaan Jalan',st:'selesai'}];t.log=[{t:'10.31',x:'Pindah ke DM · tiket AD-2270 dibuat',k:'y'},{t:'10.40',x:'Diteruskan ke {{TKT}} · PIC Unit Hukum & Klaim dan Anak usaha · Pemeliharaan Jalan · batas tanggapan 1×24 jam',k:'p'},{t:'13.20',x:'Anak usaha · Pemeliharaan Jalan: lubang KM 23 sudah ditambal ✓',k:'g'}]}
 if(t.id==='MS-0409'){t.escTo='Pimpinan CC';t.log=[{t:'14.31',x:'Dieskalasi ke Pimpinan CC oleh Dimas',k:'p'}]}
 if(t.id==='MS-0380')t.closeType='tuntas';});
/* aduan from other channels (handled at their own desk) */
const O=[
 {"id": "AD-5090S", "ch": "X", "u": "@dimas_demo", "x": "Lajur 2 KM 39 arah Cikampek ada ceceran oli, hati-hati.", "kat": "Kondisi jalan", "ruas": "Japek · KM 39", "day": 0, "jam": "13.48", "st": "selesai", "ct": "tuntas", "resp": 5, "by": "Sari", "log": [{"t": "13.53", "x": "Dibalas Sari → Sedang ditangani", "k": "y"}, {"t": "14.48", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5089S", "ch": "IG", "u": "@lina.demo", "x": "Jam operasional rest area KM 88 Cipularang sampai jam berapa?", "kat": "Fasilitas rest area", "ruas": "Cipularang · KM 88", "day": 0, "jam": "13.30", "st": "selesai", "ct": "tuntas", "resp": 4, "by": "Dimas", "log": [{"t": "13.34", "x": "Dibalas Dimas → Sedang ditangani", "k": "y"}, {"t": "14.30", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5088S", "ch": "WA", "u": "+62 8xx-xxxx-4410", "x": "Saldo terpotong dua kali di GT Cibubur.", "kat": "Transaksi / saldo", "ruas": "Jagorawi · GT Cibubur", "day": 0, "jam": "13.05", "st": "selesai", "ct": "tiket", "resp": 6, "by": "Agen WA · Rudi", "log": [{"t": "13.11", "x": "Dibalas Agen WA · Rudi → Sedang ditangani", "k": "y"}, {"t": "14.05", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}], "anon": 1},
 {"id": "AD-5087S", "ch": "CC", "u": "Penelepon (demo)", "x": "Minta info derek, mobil mogok di bahu jalan KM 22.", "kat": "Layanan derek", "ruas": "JORR · KM 22", "day": 0, "jam": "12.40", "st": "selesai", "ct": "tuntas", "resp": 2, "by": "Call center · Wati", "log": [{"t": "12.42", "x": "Dibalas Call center · Wati → Sedang ditangani", "k": "y"}, {"t": "13.40", "x": "Ditandai selesai · tuntas", "k": "g"}], "anon": 1},
 {"id": "AD-5086S", "ch": "X", "u": "@agus_demo", "x": "Ada pekerjaan jalan di Palikanci malam ini?", "kat": "Info lalu lintas", "ruas": "Palikanci · KM 188", "day": 0, "jam": "12.22", "st": "selesai", "ct": "tuntas", "resp": 3, "by": "Sari", "log": [{"t": "12.25", "x": "Dibalas Sari → Sedang ditangani", "k": "y"}, {"t": "13.22", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5085S", "ch": "FB", "u": "Rina Demo", "x": "Rambu petunjuk arah Semarang tertutup pohon di KM 432.", "kat": "Rambu & marka", "ruas": "Semarang–Solo · KM 432", "day": 0, "jam": "11.58", "st": "selesai", "ct": "tiket", "resp": 9, "by": "Dimas", "log": [{"t": "12.07", "x": "Dibalas Dimas → Sedang ditangani", "k": "y"}, {"t": "12.58", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}]},
 {"id": "AD-5084S", "ch": "TT", "u": "@jalanjalan_demo", "x": "Antrean GT Kalikangkung pagi ini panjang banget.", "kat": "Antrean gerbang", "ruas": "Semarang–Solo · GT Kalikangkung", "day": 0, "jam": "11.10", "st": "selesai", "ct": "tuntas", "resp": 7, "by": "Sari", "log": [{"t": "11.17", "x": "Dibalas Sari → Sedang ditangani", "k": "y"}, {"t": "12.10", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5083S", "ch": "APP", "u": "Pengguna aplikasi (demo)", "x": "CCTV Surabaya–Gempol di aplikasi tidak bisa dibuka.", "kat": "Aplikasi", "ruas": "Surabaya–Gempol", "day": 0, "jam": "10.44", "st": "selesai", "ct": "tiket", "resp": 12, "by": "Tim Aplikasi", "log": [{"t": "10.56", "x": "Dibalas Tim Aplikasi → Sedang ditangani", "k": "y"}, {"t": "11.44", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}]},
 {"id": "AD-5082S", "ch": "X", "u": "@nanda_demo", "x": "Lubang di lajur 1 KM 112 Cipularang arah Jakarta.", "kat": "Kondisi jalan", "ruas": "Cipularang · KM 112", "day": 0, "jam": "10.20", "st": "selesai", "ct": "tiket", "resp": 8, "by": "Dimas", "log": [{"t": "10.28", "x": "Dibalas Dimas → Sedang ditangani", "k": "y"}, {"t": "11.20", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}]},
 {"id": "AD-5081S", "ch": "WA", "u": "+62 8xx-xxxx-7781", "x": "Info tarif tol Jakarta ke Bandung golongan 1?", "kat": "Info tarif", "ruas": "Cipularang", "day": 0, "jam": "09.52", "st": "selesai", "ct": "tuntas", "resp": 3, "by": "Agen WA · Rudi", "log": [{"t": "09.55", "x": "Dibalas Agen WA · Rudi → Sedang ditangani", "k": "y"}, {"t": "10.52", "x": "Ditandai selesai · tuntas", "k": "g"}], "anon": 1},
 {"id": "AD-5080S", "ch": "IG", "u": "@tari.demo", "x": "Terima kasih petugas PJR cepat bantu ban pecah di KM 47.", "kat": "Apresiasi", "ruas": "Japek · KM 47", "day": 0, "jam": "09.31", "st": "selesai", "ct": "tuntas", "resp": 4, "by": "Sari", "log": [{"t": "09.35", "x": "Dibalas Sari → Sedang ditangani", "k": "y"}, {"t": "10.31", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5079S", "ch": "CC", "u": "Penelepon (demo)", "x": "Barang tertinggal di rest area KM 207 Palikanci.", "kat": "Fasilitas rest area", "ruas": "Palikanci · KM 207", "day": 0, "jam": "08.48", "st": "selesai", "ct": "tiket", "resp": 5, "by": "Call center · Wati", "log": [{"t": "08.53", "x": "Dibalas Call center · Wati → Sedang ditangani", "k": "y"}, {"t": "09.48", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}], "anon": 1},
 {"id": "AD-5078S", "ch": "X", "u": "@budi_demo", "x": "Contraflow Japek pagi ini dibuka jam berapa?", "kat": "Info lalu lintas", "ruas": "Japek · KM 47", "day": 0, "jam": "07.55", "st": "selesai", "ct": "tuntas", "resp": 2, "by": "Dimas", "log": [{"t": "07.57", "x": "Dibalas Dimas → Sedang ditangani", "k": "y"}, {"t": "08.55", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {"id": "AD-5077S", "ch": "TH", "u": "@sekar_demo", "x": "PJU di GT Malang mati semalam.", "kat": "Penerangan jalan", "ruas": "Pandaan–Malang · GT Malang", "day": 0, "jam": "07.20", "st": "selesai", "ct": "tiket", "resp": 10, "by": "Sari", "log": [{"t": "07.30", "x": "Dibalas Sari → Sedang ditangani", "k": "y"}, {"t": "08.20", "x": "Ditandai selesai · lewat tiket unit", "k": "g"}]},
 {"id": "AD-5076S", "ch": "WA", "u": "+62 8xx-xxxx-2290", "x": "Genangan air di KM 15 Bali Mandara?", "kat": "Kondisi jalan", "ruas": "Bali Mandara · KM 6", "day": 0, "jam": "06.45", "st": "selesai", "ct": "tuntas", "resp": 6, "by": "Agen WA · Rudi", "log": [{"t": "06.51", "x": "Dibalas Agen WA · Rudi → Sedang ditangani", "k": "y"}, {"t": "07.45", "x": "Ditandai selesai · tuntas", "k": "g"}], "anon": 1},
 {"id": "AD-5075S", "ch": "X", "u": "@raka_demo", "x": "Kendaraan berhenti di bahu jalan KM 31 Surabaya–Gempol.", "kat": "Info lalu lintas", "ruas": "Surabaya–Gempol · KM 31", "day": 0, "jam": "06.10", "st": "selesai", "ct": "tuntas", "resp": 4, "by": "Dimas", "log": [{"t": "06.14", "x": "Dibalas Dimas → Sedang ditangani", "k": "y"}, {"t": "07.10", "x": "Ditandai selesai · tuntas", "k": "g"}]},
 {id:'AD-5104',ch:'CC',u:'Penelepon (demo)',anon:1,x:'CCTV di KM 21 JORR arah Pondok Indah mati, di aplikasi gambarnya hitam sejak pagi.',kat:'Perangkat CCTV / ITS',ruas:'JORR · KM 21',day:0,jam:'14.20',st:'belum',resp:0,by:'—',log:[]},
 {id:'AD-5103',ch:'X',u:'@putri_demo',x:'Petugas MCS di Cawang–Tomang–Pluit kurang ramah waktu saya minta bantuan ban pecah.',kat:'Layanan petugas',ruas:'Cawang–Tomang–Pluit · KM 8',day:0,jam:'14.15',st:'belum',resp:0,by:'—',log:[]},
 {id:'AD-5102',ch:'WA',u:'+62 8xx-xxxx-5530',anon:1,x:'Lampu PJU KM 12 Kunciran–Cengkareng mati, rawan malam hari.',kat:'Penerangan jalan',ruas:'Kunciran–Cengkareng · KM 12',day:0,jam:'14.11',st:'belum',resp:0,by:'—',log:[]},
 {id:'AD-5113',ch:'X',u:'@rina_demo',x:'Macet parah Japek KM 47 arah Cikampek, ada tabrakan ya? Sampai jam berapa?',kat:'Info lalu lintas',ruas:'Japek · KM 47',day:0,jam:'14.12',st:'belum',ev:'KR-02',disp:[],log:[]},
 {id:'AD-5112',ch:'IG',u:'@andre.demo',x:'Lajur kanan KM 47 ditutup, ada apa min?',kat:'Info lalu lintas',ruas:'Japek · KM 47',day:0,jam:'14.15',st:'belum',ev:'KR-02',disp:[],log:[]},
 {id:'AD-5111',ch:'WA',u:'+62 8xx-xxxx-7734',anon:1,x:'Saya tertahan di KM 46 arah Cikampek, ada pengalihan?',kat:'Info lalu lintas',ruas:'Japek · KM 46',day:0,jam:'14.18',st:'belum',ev:'KR-02',disp:[],log:[]},
 {id:'AD-5110',ch:'X',u:'@fajar_demo',x:'Derek sudah otw belum ke KM 47? Antrean panjang.',kat:'Layanan derek',ruas:'Japek · KM 47',day:0,jam:'14.21',st:'belum',ev:'KR-02',disp:[],log:[]},
 {id:'AD-5101',ch:'WA',u:'+62 8xx-xxxx-1182',anon:1,x:'Toilet rest area KM 57 arah Jakarta airnya mati.',kat:'Fasilitas rest area',ruas:'Japek · KM 57 B',day:0,jam:'14.02',st:'sedang',resp:6,by:'Agen WA · Rudi',disp:[{to:'Anak usaha · Pengelola Rest Area',st:'belum',late:'lewat 1 jam'}],log:[{t:'14.08',x:'Dibalas Agen WA · Rudi → Sedang ditangani',k:'y'},{t:'14.10',x:'Diteruskan ke {{TKT}} · PIC Anak usaha · Pengelola Rest Area · batas 3 jam',k:'p'}]},
 {id:'AD-5099',ch:'APP',u:'Pengguna aplikasi (demo)',x:'Riwayat perjalanan tidak muncul setelah update aplikasi.',kat:'Aplikasi',ruas:'—',day:0,jam:'12.05',st:'sedang',resp:15,by:'Tim Aplikasi',log:[{t:'12.20',x:'Dibalas Tim Aplikasi → Sedang ditangani',k:'y'}]},
 {id:'AD-5098',ch:'CC',u:'Penelepon (demo)',anon:1,x:'Kartu tol tidak terbaca di gerbang, saldo masih ada.',kat:'Transaksi / saldo',ruas:'Japek · GT Cikarang Utama',day:0,jam:'11.20',st:'selesai',ct:'tiket',resp:4,by:'Call center · Wati',log:[{t:'11.24',x:'Diterima Call center · Wati → Sedang ditangani',k:'y'},{t:'11.40',x:'Diteruskan ke {{TKT}} · PIC Unit Layanan Transaksi',k:'p'},{t:'13.05',x:'Unit Layanan Transaksi: saldo dikembalikan ✓',k:'g'},{t:'13.10',x:'Ditandai selesai · lewat tiket',k:'g'}]},
 {id:'AD-5097',ch:'TT',u:'@roadtrip_demo',x:'Video antrean panjang di GT Cikampek Utama pagi tadi.',kat:'Antrean gerbang',ruas:'Japek · GT Cikampek Utama',day:0,jam:'09.15',st:'selesai',ct:'tuntas',resp:11,by:'Sari',log:[{t:'09.26',x:'Dibalas Sari → Sedang ditangani',k:'y'},{t:'10.02',x:'Ditandai selesai · tuntas',k:'g'}]},
 {id:'AD-5084',ch:'WA',u:'+62 8xx-xxxx-4410',anon:1,x:'Lampu penerangan jalan mati di KM 30 arah Bogor.',kat:'Penerangan jalan',ruas:'Jagorawi · KM 30',day:1,jam:'20.10',st:'selesai',ct:'tiket',resp:7,by:'Agen WA · Rudi',log:[{t:'20.17',x:'Dibalas Agen WA · Rudi',k:'y'},{t:'20.20',x:'Diteruskan ke {{TKT}} · PIC Anak usaha · Pemeliharaan Jalan',k:'p'},{t:'23.40',x:'Ditandai selesai · lewat tiket',k:'g'}]},
 {id:'AD-5079',ch:'CC',u:'Penelepon (demo)',anon:1,x:'Kaca mobil retak kena batu dari truk di KM 92.',kat:'Kerusakan jalan / klaim',ruas:'Cipularang · KM 92',day:1,jam:'15.40',st:'selesai',ct:'tiket',resp:5,by:'Call center · Wati',log:[{t:'15.45',x:'Diterima Call center · Wati',k:'y'},{t:'16.00',x:'Diteruskan ke {{TKT}} · PIC Unit Hukum & Klaim',k:'p'},{t:'18.30',x:'Ditandai selesai · lewat tiket',k:'g'}]},
 {id:'AD-5076',ch:'IG',u:'@lina_demo',x:'Rest area KM 88 kotor, tempat sampah penuh.',kat:'Fasilitas rest area',ruas:'Cipularang · KM 88',day:1,jam:'10.12',st:'selesai',ct:'tuntas',resp:9,by:'Sari',log:[{t:'10.21',x:'Dibalas Sari',k:'y'},{t:'12.00',x:'Ditandai selesai · tuntas',k:'g'}]},
 {id:'AD-5061',ch:'X',u:'@arief_demo',x:'Info buka tutup jalur di Puncak hari ini?',kat:'Info lalu lintas',ruas:'Jagorawi · Ciawi',day:2,jam:'07.40',st:'selesai',ct:'tuntas',resp:5,by:'Dimas',log:[{t:'07.45',x:'Dibalas Dimas',k:'y'},{t:'08.30',x:'Ditandai selesai · tuntas',k:'g'}]},
 {id:'AD-5058',ch:'FB',u:'Yuni (demo)',x:'Mesin top up di rest area KM 19 rusak.',kat:'Transaksi / saldo',ruas:'Japek · KM 19',day:2,jam:'13.15',st:'selesai',ct:'tiket',resp:10,by:'Dimas',log:[{t:'13.25',x:'Dibalas Dimas',k:'y'},{t:'13.30',x:'Diteruskan ke {{TKT}} · PIC Unit Layanan Transaksi',k:'p'},{t:'17.10',x:'Ditandai selesai · lewat tiket',k:'g'}]},
 {id:'AD-5052',ch:'IG',u:'@bagus_demo',x:'Promo apa ini min? (tautan mencurigakan)',kat:'Lainnya',ruas:'—',day:2,jam:'18.02',st:'selesai',ct:'skip',resp:3,by:'Sari',log:[{t:'18.05',x:'Ditandai selesai · tidak perlu (spam)',k:'g'}]},
 {id:'AD-5040',ch:'X',u:'@wira_demo',x:'Contraflow arah Bandung jam berapa?',kat:'Info lalu lintas',ruas:'Cipularang',day:3,jam:'09.10',st:'selesai',ct:'tuntas',resp:6,by:'Sari',log:[{t:'09.16',x:'Dibalas Sari',k:'y'},{t:'10.00',x:'Ditandai selesai · tuntas',k:'g'}]},
 {id:'AD-5037',ch:'WA',u:'+62 8xx-xxxx-0927',anon:1,x:'Derek lama datang di KM 70.',kat:'Layanan derek',ruas:'Cipularang · KM 70',day:3,jam:'16.25',st:'selesai',ct:'tiket',resp:4,by:'Agen WA · Rudi',log:[{t:'16.29',x:'Dibalas Agen WA · Rudi',k:'y'},{t:'16.35',x:'Diteruskan ke {{TKT}} · PIC Anak usaha · Layanan Derek & Ambulans',k:'p'},{t:'18.00',x:'Ditandai selesai · lewat tiket',k:'g'}]}];
const hm=s=>{const m=String(s||'').match(/(\d{1,2})\.(\d{2})/);return m?+m[1]*60+ +m[2]:0};
const tm=s=>String(s||'').replace(/^Kemarin\s*/,'');
/* one row shape for both sources */
function row(src){
 if(src.msgs){const t=src;t.log=t.log||[];t.disp=t.disp||[];const us=t.msgs.filter(m=>m.w==='us'),fu=t.msgs[0],lu=t.msgs.filter(m=>m.u===t.u).slice(-1)[0]||fu;
  return {id:t.id,cv:t,ch:t.pf,u:t.u,x:lu.x.length<25?fu.x:lu.x,first:fu.x,kat:t.kat,ruas:t.ruas||'—',day:t.day??0,jam:tm(fu.t),
   stRaw:t.st==='selesai'?'selesai':(!us.length?'belum':'sedang'),ct:t.closeType,resp:t.resp,sla:t.sla,over:t.over,by:t.own,disp:t.disp,escTo:t.escTo||(t.esc2?'Pimpinan CC':null),log:t.log,tick:t.tick,
   hist:t.hist==='Belum pernah'?'baru pertama':t.hist,note:t.st==='lanjut'?'Lanjutan · balasan publik '+t.pub+'/3':t.st==='tunggu'?'menunggu balasan pengguna':t.st==='dm'?'Pindah ke DM · tiket '+t.tick:''}}
 const o=src;return {id:o.id,o,kdSent:o.kdSent,ch:o.ch,u:o.u,x:o.x,first:o.x,kat:o.kat,ruas:o.ruas,day:o.day,jam:o.jam,stRaw:o.st,ct:o.ct,resp:o.resp,by:o.by,disp:o.disp||(o.disp=[]),escTo:o.escTo,log:o.log||(o.log=[]),hist:o.anon?'disamarkan':'',note:''}}
function stat(r){
 if(r.stRaw==='selesai')return{g:'dn',k:'selesai',lab:'Selesai',c:'g',sub:CT[r.ct]||'tuntas'};
 if(r.escTo)return{g:'op',k:'disp',lab:'Dieskalasi',c:'p',sub:'ke '+r.escTo};
 if(r.disp.some(d=>d.st!=='selesai'))return{g:'op',k:'disp',lab:'Tiket {{TKT}}',c:'p',sub:r.disp.filter(d=>d.st!=='selesai').map(d=>d.to.replace('Anak usaha · ','Anak usaha · ')).join(', ')};
 if(r.disp.length&&r.disp.every(d=>d.st==='selesai'))return{g:'op',k:'disp',lab:'{{TKT}} selesai',c:'y',sub:'tinggal kabari pelapor lalu tutup tiket'};
 if(r.stRaw==='belum')return{g:'op',k:'belum',lab:'Belum ditangani',c:'r',sub:'belum ada petugas'};
 return{g:'op',k:'sedang',lab:'Sedang ditangani',c:'y',sub:(r.by||'')+(r.cv?.st==='lanjut'?' · ada lanjutan':r.cv?.st==='tunggu'?' · menunggu pengguna':r.cv?.st==='dm'?' · di DM':'')};
}
function waktu(r,s){
 if(s.g==='op'&&r.over)return`<span class="wk" style="color:#ff8a95">⏱ lewat ${r.sla??2} mnt</span>`;
 if(s.g==='op'&&r.sla!=null)return`<span class="wk" style="color:#FFC928">⏱ sisa ${r.sla} mnt</span>`;
 if(r.resp)return`<span class="wk" style="color:#27D89A">✓ ${r.resp} mnt</span>`;
 return s.k==='belum'?'<span class="wk" style="color:#FFC928">⏱ menunggu</span>':'<span class="wk" style="color:#27D89A">✓ dibalas</span>'}
window.ADdata=O;
const all=()=>[...CV.filter(t=>META[t.id]||t.day!=null).map(row),...O.map(row)];
const F={ch:'',kat:'',st:'',ru:'',q:''},OPEN=new Set([0]);
function pass(r){const s=stat(r);if(F.ch&&r.ch!==F.ch)return false;if(F.kat&&r.kat!==F.kat)return false;if(F.ru&&!String(r.ruas).startsWith(F.ru))return false;
 if(F.st&&(F.st==='selesai'?s.k!=='selesai':s.k!==F.st))return false;
 if(F.q){const q=F.q.toLowerCase();if(![r.id,r.u,r.x,r.first,r.kat,r.ruas,tkOf(r),...(r.disp||[]).map(d=>d.trp||'')].join(' ').toLowerCase().includes(q))return false}return true}
const chIc=c=>`<span class="ad-ch"><i style="background:${CH[c][1]}">${CH[c][2]}</i>${c==='CC'?'Call':c==='APP'?'App':c}</span>`;
function trow(r){const s=stat(r);return`<div class="ad-tr" data-id="${r.id}"><span class="tm">${esc(r.jam)}</span>${chIc(r.ch)}<span class="u"><b>${esc(r.u)}</b><span>${esc(r.hist||'')}</span></span><span class="x">${esc(r.x)}${r.note?`<em>${esc(r.note)}</em>`:''}</span><span class="kr"><span class="ap s">${esc(r.kat)}</span><span>${esc(r.ruas)}</span></span><span class="sc"><span class="ap ${s.c}">${s.lab}</span><em>${esc(s.sub)}</em></span>${waktu(r,s)}<span class="go">Detail ›</span></div>`}
const HEAD='<div class="ad-tr h"><span>JAM</span><span>KANAL</span><span>PENGIRIM</span><span>ISI ADUAN</span><span>KATEGORI · RUAS</span><span>STATUS · PENANGANAN</span><span>WAKTU</span><span></span></div>';
const urg=r=>{const s=stat(r);return(r.over?0:s.k==='belum'?1:r.sla!=null?2:s.k==='disp'?3:4)*10000+(r.sla??0)*10-hm(r.jam)/1000};
/* lembar per kelompok (6 aduan) supaya daftar tidak terlalu panjang */
const PER=6,PG={};let pgSig='';
const pgr=(n,pg,per)=>{const P=Math.ceil(n/per);if(P<2)return'';const b=(p,l,on,dis)=>`<button type="button" class="${on?'on':''}" data-pg="${p}" ${dis?'disabled':''}>${l}</button>`;const A=[...new Set([0,P-1,pg-1,pg,pg+1].filter(x=>x>=0&&x<P))].sort((a,b)=>a-b);let h=b(pg-1,'‹',0,pg===0),last=-1;for(const p of A){if(p-last>1)h+='<i>…</i>';h+=b(p,p+1,p===pg);last=p}return`<div class="pgr">${h}${b(pg+1,'›',0,pg>=P-1)}<span>${pg*per+1}–${Math.min(n,(pg+1)*per)} dari ${n.toLocaleString('id-ID')}</span></div>`};
function lembar(k,L){const P=Math.ceil(L.length/PER),p=Math.min(PG[k]||0,Math.max(0,P-1));PG[k]=p;return L.slice(p*PER,p*PER+PER).map(trow).join('')+(P>1?`<div data-pk="${k}">${pgr(L.length,p,PER)}</div>`:'')}
let ORDERED=[];
let REC=[];try{REC=JSON.parse(sessionStorage.getItem('ad-rec')||'[]')}catch(x){}
function recAdd(id){REC=[id,...REC.filter(x=>x!==id)].slice(0,6);try{sessionStorage.setItem('ad-rec',JSON.stringify(REC))}catch(x){}}
const STT=[['','Semua'],['belum','Belum ditangani'],['sedang','Sedang dibalas'],['disp','Di {{TKT}} / eskalasi'],['selesai','Selesai']];
function topBar(rows){const n=k=>rows.filter(r=>{const s=stat(r);return !k||(k==='selesai'?s.k==='selesai':s.k===k)}).length;
 const rc=REC.map(id=>rows.find(r=>r.id===id)).filter(Boolean);
 return`<div class="ad-stt">${STT.map(([k,l])=>`<button type="button" data-stt="${k}" class="${F.st===k?'on':''}">${l} <i>${n(k)}</i></button>`).join('')}</div>
 ${rc.length?`<div class="ad-rec"><b>Terakhir Anda buka</b>${rc.map(r=>{const s=stat(r);return`<button type="button" class="ad-rc" data-rc="${esc(r.id)}"><span>${esc(r.id)}</span><em>${esc(r.x.length>48?r.x.slice(0,46)+'…':r.x)}</em><i class="ap ${s.c}">${esc(s.lab)}</i></button>`}).join('')}</div>`:''}`}
function list(){
 window.ADmini&&window.ADmini();
 const rows=all(),act=F.ch||F.kat||F.st||F.ru||F.q;ORDERED=[];if(JSON.stringify(F)!==pgSig){pgSig=JSON.stringify(F);for(const k in PG)delete PG[k]}
 goBar(rows);
 $('#aDays').innerHTML=DAYS.map((d,i)=>{if(GO&&GO.days&&!GO.days.includes(i))return'';const R=rows.filter(r=>r.day===i&&pass(r)&&(!GO||!GO.rd||rdOf(r.ruas)===GO.rd));if(act&&!R.length)return'';
  const op=R.filter(r=>stat(r).g==='op').sort((a,b)=>urg(a)-urg(b)),dn=R.filter(r=>stat(r).g==='dn').sort((a,b)=>hm(b.jam)-hm(a.jam));
  const open=OPEN.has(i)||act;op.concat(dn).forEach(r=>ORDERED.push({id:r.id,day:i,g:stat(r).g}));
  const cnt=k=>op.filter(r=>stat(r).k===k).length,top=(()=>{const m={};R.forEach(r=>m[r.kat]=(m[r.kat]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,2).map(e=>`<b>${esc(e[0])} (${e[1]})</b>`).join(' · ')})();
  const ctc={};dn.forEach(r=>{const k=CT[r.ct]||'tuntas';ctc[k]=(ctc[k]||0)+1});
  return`<div class="ad-dsep ${i?'':'now'}"><span>${d[1]}</span></div><div class="ad-day"><div class="ad-dh" data-day="${i}"><span class="dt">${d[0]}</span><span class="ap b">${R.length} aduan</span>${open?(top?`<span class="nt">Terbanyak: ${top}</span>`:''):`<span class="ad-hb r">⏳ Belum selesai<b>${op.length}</b></span><span class="ad-hb g">✅ Sudah selesai<b>${dn.length}</b></span>`}<span class="tg">${open?'▾ Tutup':'▸ Buka'}</span></div>
  ${open?`<div class="ad-grp ad-op"><div class="ad-gh"><b>⏳ Belum selesai</b>${cnt('belum')?`<span class="ap r">${cnt('belum')} belum ditangani</span>`:''}${cnt('sedang')?`<span class="ap y">${cnt('sedang')} sedang ditangani</span>`:''}${cnt('disp')?`<span class="ap p">${cnt('disp')} didisposisi / eskalasi</span>`:''}<span class="gc">${op.length} aduan · urut dari yang paling mendesak</span></div>${op.length?HEAD+lembar(i+':op',op):'<p class="ad-emp">Tidak ada aduan yang belum selesai.</p>'}</div>
  <div class="ad-grp ad-dn"><div class="ad-gh"><b>✅ Sudah selesai</b>${Object.entries(ctc).map(([k,n])=>`<span class="ap ${k==='tuntas'?'g':k==='lewat tiket'?'p':'s'}">${n} ${k}</span>`).join('')}<span class="gc">${dn.length} aduan</span></div>${dn.length?HEAD+lembar(i+':dn',dn):'<p class="ad-emp">Belum ada aduan yang selesai.</p>'}</div>`:''}</div>`}).join('')||'<p class="ad-emp">Tidak ada aduan yang cocok dengan filter.</p>';
 $('#aDays').insertAdjacentHTML('afterbegin',topBar(rows));
 $$('#aDays [data-stt]').forEach(b=>b.onclick=()=>{F.st=b.dataset.stt;const x=$('#aSt');if(x)x.value=F.st;list()});
 $$('#aDays [data-rc]').forEach(b=>b.onclick=()=>openDet(b.dataset.rc,true));
 $$('#aDays .ad-dh').forEach(h=>h.onclick=()=>{const i=+h.dataset.day;OPEN.has(i)?OPEN.delete(i):OPEN.add(i);list()});
 $$('#aDays .ad-tr:not(.h)').forEach(e=>e.onclick=()=>openDet(e.dataset.id,true));
 $$('#aDays [data-pk]').forEach(w=>$$('[data-pg]',w).forEach(x=>x.onclick=()=>{PG[w.dataset.pk]=+x.dataset.pg;list();const g=$(`#aDays [data-pk="${w.dataset.pk}"]`);g&&g.closest('.ad-grp').scrollIntoView({behavior:'smooth',block:'nearest'})}));
}
function filters(){
 $('#aCh').innerHTML=[['','Semua kanal'],...Object.entries(CH).map(([k,v])=>[k,v[0]])].map(([k,v])=>`<span class="ad-chip ${F.ch===k?'on':''}" data-c="${k}">${v}</span>`).join('');
 $$('#aCh .ad-chip').forEach(c=>c.onclick=()=>{F.ch=c.dataset.c;filters();list()});
}
function bindF(){const rows=all(),kats=[...new Set(rows.map(r=>r.kat))].sort(),rus=[...new Set([...RUAS_OF,...rows.map(r=>String(r.ruas).split(' · ')[0]).filter(x=>x&&x!=='—'&&x!=='Semua ruas')])];
 $('#aKat').innerHTML='<option value="">Semua kategori</option>'+kats.map(k=>`<option>${esc(k)}</option>`).join('');
 $('#aRu').innerHTML='<option value="">Semua ruas</option>'+rus.map(k=>`<option>${esc(k)}</option>`).join('');
 $('#aKat').onchange=e=>{F.kat=e.target.value;list()};$('#aSt').onchange=e=>{F.st=e.target.value;list()};$('#aRu').onchange=e=>{F.ru=e.target.value;list()};$('#aQ').oninput=e=>{F.q=e.target.value.trim();list()};
 filters()}
/* ---------- detail ---------- */
const find=id=>all().find(r=>r.id===id);
let curId=null;
function timeline(r){const s=stat(r),L=[];
 if(r.cv){const t=r.cv,fu=t.msgs[0],us=t.msgs.find(m=>m.w==='us');L.push({t:tm(fu.t),x:'Aduan masuk dari '+CH[r.ch][0],k:'g'});if(us&&!r.log.some(l=>/^Dibalas/.test(l.x)))L.push({t:tm(us.t),x:'Dibalas '+(us.by||'petugas')+' → Sedang ditangani',k:'y'})}
 else L.push({t:r.jam,x:'Aduan masuk dari '+CH[r.ch][0],k:'g'});
 r.log.forEach(l=>L.push(l));
 if(s.g==='dn'&&!r.log.some(l=>/selesai/i.test(l.x)))L.push({t:'',x:'Ditandai selesai · '+s.sub,k:'g'});
 if(s.g==='op'){r.disp.filter(d=>d.st!=='selesai').forEach(d=>L.push({t:'—',x:d.to+': belum menanggapi'+(d.late?' · '+d.late:''),k:'r',now:1}));
  L.push({t:'nanti',x:r.cv?'Selesai saat dicentang di Percakapan Medsos':'Selesai saat ditutup oleh '+(r.by||'petugas kanal'),off:1})}
 return L.map(l=>`<div class="d ${l.now?'now':''} ${l.off?'off':''}"><i class="${l.k||''}"></i><b>${esc(l.t)}</b><span>${esc(l.x)}</span></div>`).join('')}
const unS=s=>String(s||'').replace(/^(Anak usaha|Regional|Pengelola ruas|Kantor pusat) · /,'');
const tkOf=r=>{if(r.cv&&!r.cv.tick)r.cv.tick='AD-'+String(Date.now()).slice(-6);return (r.cv&&r.cv.tick)||r.tick||r.id};
const gr=r=>r.cv?['Halo Kak','Kakak','di sini']:['Selamat siang Bapak/Ibu','Bapak/Ibu','lewat '+CH[r.ch][0]];
const trpOf=(r,d)=>d.trp||(d.trp='TRP-'+String(r.id).replace(/\D/g,'').slice(-4)+'-'+((r.disp||[]).indexOf(d)+1));
const APPN='{{APP}}';
const OPENU=new Set();
function tkCard(r,d,j,done){const ok=d.st==='selesai',t0=(d.th&&d.th[0]&&d.th[0].t)||r.jam||'';
 const S=[['Diteruskan ke {{TKT}}',t0,1,''],['Diterima PIC '+unS(d.to)+(d.ptg?' · '+d.ptg:''),d.ack||'',!!(d.ack||ok),''],['Perbaikan selesai',d.repAt||'',ok,d.rep?'📄 '+d.rep:''],['Pelanggan dikabari lewat '+(r.ch==='APP'?APPN:CH[r.ch][0]+' & '+APPN),r.kabAt||(done?'✓':''),!!(done||r.kabAt),'']];
 const cur=S.findIndex(x=>!x[2]);
 return`<div class="tk"><div class="tk-top"><span class="tk-no">{{TKT}} · ${esc(trpOf(r,d))}</span><span class="tk-st ${ok?'g':'p'}">${ok?'Selesai':'Sedang dikerjakan'}</span>${!ok&&!done?`<span class="tk-dl" style="color:${d.late?'#ff8a95':'inherit'}">${esc(window.ADtenggat?ADtenggat(d):(d.late||d.batas||''))}</span>`:''}</div>
 <ol class="tk-tl">${S.map((x,i)=>`<li class="${x[2]?'ok':''} ${i===cur?'cur':''}"><i>${x[2]?'✓':i+1}</i><div><b>${esc(x[0])}</b>${x[1]&&x[1]!=='✓'?`<span>${esc(x[1])}</span>`:''}${x[3]?`<p>${esc(x[3])}</p>`:''}</div></li>`).join('')}</ol>
 ${d.bukti&&d.bukti.length?`<div class="tk-bk">${d.bukti.map((f,q)=>`<figure data-fj="${j}" data-fq="${q}">${fotoSVG(f)}<figcaption>Foto dari {{TKT}}</figcaption></figure>`).join('')}<div>${d.bkOk?`<p class="tk-ok">✓ Foto diterima petugas CC ${esc(d.bkOk)}</p>`:done?'':`<button class="s-btn y" data-bkok="${j}">✓ Terima foto</button><button class="s-btn" data-bkno="${j}">✕ Minta foto ulang</button>`}</div></div>`:''}
 ${d.th&&d.th.length?`<details class="ad-uth" data-uk="${esc(r.id+'-'+j)}"${OPENU.has(r.id+'-'+j)?' open':''}><summary>Catatan dari {{TKT}} · ${d.th.length}</summary>${d.th.map(m=>`<div class="ad-um ${m.dr}"><b>${m.dr==='icc'?'Corporate Communication':m.dr==='unit'?esc(unS(d.to))+(d.ptg?' · '+esc(d.ptg):''):'{{TKT}}'}</b><span>${esc(m.t)}</span><p>${esc(m.x)}</p></div>`).join('')}</details>`:''}
 ${!ok&&!done?(repOpen===j?`<div class="ad-repf"><label>Status dari {{TKT}}<textarea id="aRepX" rows="2">${esc(repDef(r))}</textarea></label><label>Foto (opsional)<input type="file" id="aRepF" accept="image/*"></label><div class="ad-bt"><button class="s-btn sm y" id="aRepS" data-j="${j}">Simpan</button><button class="s-btn sm" id="aRepC">Batal</button></div></div>`:`<button class="s-btn sm ad-repb" data-rp="${j}">Catat status manual</button>`):''}</div>`}
const dispMsg=(r,to)=>{const g=gr(r);return`${g[0]}, aduan ${g[1]} sudah kami catat dengan nomor ${tkOf(r)} dan kami teruskan ke ${unS(to)} untuk ditangani. Kami kabari lagi ${g[2]} setelah ada hasil penanganan 🙏`};
const repDef=r=>`Penanganan aduan ${r.kat} di ${r.ruas} sudah selesai dilakukan petugas di lapangan.`;
const closeMsg=r=>{const d=r.disp.filter(x=>x.st==='selesai');const g=gr(r);return`${g[0]}, update aduan nomor ${tkOf(r)}: ${d.map(x=>unS(x.to)).join(' dan ')||'petugas kami'} sudah menyelesaikan penanganan. ${d.map(x=>x.rep).filter(Boolean).join(' ')} Terima kasih sudah melapor, semoga perjalanan ${g[1]} lancar 🙏`.split(/ +/).join(' ')};
const KDA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const kdNew=()=>{const a=new Uint32Array(6);(window.crypto||{}).getRandomValues?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*1e9);return [...a].map(x=>KDA[x%KDA.length]).join('')};
const kdOf=r=>{if(r.kodeLacak)return r.kodeLacak;if(r.cv){if(!r.cv.kode)r.cv.kode=kdNew();return r.cv.kode}const o=r.o||r;if(!o.kode)o.kode=kdNew();return o.kode};
window.ADkode=kdOf;window.ADkodeBaru=kdNew;
const kdMsg=r=>`Kode lacak aduan ${tkOf(r)}: ${kdOf(r)}. Cek status aduan di halaman Lacak Aduan dengan nomor tiket dan kode ini. Kode ini rahasia, jangan dibagikan.`;
const sendKode=(r,quiet)=>{if(r.kdSent)return false;const x=kdMsg(r);if(r.cv&&window.CVdm)window.CVdm(r.id,x,'Kode lacak');else r.log.push({t:clock(),x:'Kode lacak dikirim ke pelapor lewat '+(CH[r.ch]||['kanal'])[0]+' pesan pribadi (simulasi): “'+x+'”',k:'y'});r.kdSent=clock();if(r.cv)r.cv.kdSent=r.kdSent;if(r.o)r.o.kdSent=r.kdSent;audit('Kode lacak',r.id+' → pelapor (DM)');if(!quiet)ICC.toast('Kode lacak terkirim ke pelapor lewat DM');return true};
const evOf=r=>{const id=r.o&&r.o.ev;return id&&window.KR?KR.EV.find(e=>e.id===id):null};
const evRows=e=>O.filter(o=>o.ev===e.id);
const evMsg=e=>`Info resmi: ${e.judul}. ${e.lajur}. Petugas sudah di lokasi dan penanganan sedang berjalan. Pembaruan kami sampaikan di ${APPN} dan X.`;
function evBan(r){const e=evOf(r);if(!e)return'';const rs=evRows(e),left=rs.filter(o=>!o.evSent).length;
 return`<div class="ev-ban"><div><b>🔗 Bagian dari kejadian</b><span>${esc(e.judul)}</span><em>${rs.length} aduan tentang kejadian ini · ${left?left+' belum dapat info resmi':'semua sudah dapat info resmi'}</em></div>
 <div class="ev-bt">${left?`<button class="s-btn y" id="evSend">Kirim info resmi ke ${left} pelapor</button>`:''}<button class="s-btn" id="evGo">Buka Penanganan Krisis</button></div>
 <p class="ev-pv">“${esc(evMsg(e))}”</p></div>`}
window.ADevRows=id=>O.filter(o=>o.ev===id);
const notify=(r,x,what)=>{if(r.cv)return window.CVnotify&&window.CVnotify(r.id,x,what);r.log.push({t:clock(),x:what+' dikirim ke pelapor lewat '+CH[r.ch][0]+' (simulasi): “'+x+'”',k:'y'});return true};
function steps(r){const s=stat(r),rep=r.cv?r.cv.msgs.some(m=>m.w==='us'):r.stRaw!=='belum',dsp=r.disp.length>0,unit=dsp&&r.disp.every(d=>d.st==='selesai'),done=s.g==='dn';
 const S=[['Diterima',1],['Ditanggapi',rep||done],['Tiket {{TKT}}',dsp],['Diterima PIC',dsp&&r.disp.every(d=>d.ack||d.st==='selesai')],['Selesai di {{TKT}}',unit],['Selesai',done]];const cur=S.findIndex(x=>!x[1]);
 return`<div class="ad-stp">${S.map((x,i)=>`<div class="${x[1]?'ok':''} ${i===cur?'cur':''}"><i>${x[1]?'✓':i+1}</i><span>${x[0]}</span></div>`).join('')}</div>`}
let repOpen=-1;
const uDone=r=>r.disp.length>0&&r.disp.every(d=>d.st==='selesai');
function det(){
 const r=find(curId),el=$('#adDet');if(!r)return showList();
 const s=stat(r),pos=ORDERED.filter(o=>{const x=ORDERED.find(z=>z.id===curId);return x&&o.day===x.day&&o.g===x.g}),i=pos.findIndex(o=>o.id===curId);
 const JD=window.JMDISP&&window.JMDISP(r),UL=UNITS,sugg=JD&&JD.sugg?JD.sugg:(AIU[r.kat]||UNITS[0]),done=s.g==='dn';
 const optHtml=JD?JD.groups.map(([gl,it])=>`<optgroup label="${esc(gl)}">${it.map(u=>`<option ${u===sugg?'selected':''}>${esc(u)}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="Unit internal">${UNITS.filter(u=>!/^Anak usaha/.test(u)).map(u=>`<option>${esc(u)}</option>`).join('')}</optgroup>`:UL.map(u=>`<option ${u===sugg?'selected':''}>${esc(u)}</option>`).join('');
 el.innerHTML=`<div class="ad-dtop"><span class="ad-bk" id="aDBack">← Kembali ke laporan</span><span class="ad-cr">Manajemen Aduan Publik › ${DAYS[r.day][0]} › ${done?'Sudah selesai':'Belum selesai'}</span><span class="s-demo">DEMO DATA</span>
 <span class="ad-nv"><span data-n="-1" class="${i>0?'':'off'}">‹ Aduan sebelumnya</span><span>${i+1} dari ${pos.length}</span><span data-n="1" class="${i<pos.length-1?'':'off'}">Aduan berikutnya ›</span></span></div>
 <div class="ad-dg"><div class="s-c">
  ${evBan(r)}<div class="ad-hd"><b>Kasus #${esc(r.id)}</b>${chIc(r.ch)}<span class="ap ${s.c}">${s.lab}</span><span class="ap s">Tiket ${esc(tkOf(r))}</span><span class="ap s ad-kd" title="Kode lacak untuk pelapor (rahasia, dikirim lewat DM)">Kode lacak <b>${esc(kdOf(r))}</b></span>${(r.kdSent||(r.cv&&r.cv.kdSent))?`<span class="ap g">✓ Kode terkirim via DM ${esc(r.kdSent||r.cv.kdSent)}</span>`:`<button type="button" class="ad-kdb" id="aKd">🔒 Kirim kode lacak via DM</button>`}</div>
  ${steps(r)}${rateCard(r)}
  <div class="ad-meta"><div><small>Pengirim</small><b>${esc(r.u)}</b></div><div><small>Kategori</small><b>${esc(r.kat)}</b></div><div><small>Ruas</small><b>${esc(r.ruas)}</b></div><div><small>Petugas</small><b>${esc(r.by||'Belum ada')}</b></div></div>
  <div class="ad-qt">“${esc(r.first)}”${r.x!==r.first?`<br><span style="color:#9fb3cf;font-size:12px">Terbaru: “${esc(r.x)}”</span>`:''}</div>
  <h4 class="ad-h4">Riwayat penanganan <small>${r.cv?'otomatis dari Percakapan Medsos':'dari '+CH[r.ch][0]}</small></h4>
  <div class="ad-tl">${timeline(r)}</div>
  ${r.cv?`<h4 class="ad-h4">Percakapan di ${esc(CH[r.ch][0])} <small>${r.cv.msgs.length} pesan · tersimpan di tiket</small></h4>
  <div class="ad-chat">${r.cv.msgs.map(m=>`<div class="m ${m.w==='us'?'us':''}"><b>${esc(m.w==='us'?(m.by||'Petugas'):m.u||r.u)}</b><span>${esc(tm(m.t))}</span><p>${esc(m.x)}</p></div>`).join('')}</div>
  ${done?'':`<div class="ad-rp"><label>Balas langsung ke ${esc(r.u)} di ${esc(CH[r.ch][0])}<textarea id="aRpX" rows="3">${esc(uDone(r)?closeMsg(r):((r.cv.dr&&r.cv.dr[0]&&r.cv.dr[0].x)||''))}</textarea></label>${uDone(r)?'<p class="ad-ai" style="margin-top:6px">✦ Unit sudah melaporkan penyelesaian. Draf di atas berisi kabar penyelesaian untuk pelapor.</p>':''}
   <div class="ad-rpb"><small id="aRpN"></small>${uDone(r)?'<button class="s-btn sm y" id="aRpF">Kirim kabar penyelesaian & tutup tiket</button>':''}<button class="s-btn sm ${uDone(r)?'':'y'}" id="aRpS">Kirim balasan</button><button class="s-btn sm" id="aCl1">✓ Selesai · tuntas</button><button class="s-btn sm" id="aCl2">✓ Selesai · lewat tiket unit</button></div>
   <p class="ad-why">Balasan, disposisi dan status tersimpan di tiket ini dan ikut tampil di Percakapan Medsos. ${r.cv.pub}/3 balasan publik terpakai.</p></div>`}`:''}
  ${!r.cv&&!done&&uDone(r)?`<div class="ad-rp"><label>Kabar penyelesaian untuk pelapor lewat ${esc(CH[r.ch][0])}<textarea id="aClX" rows="3">${esc(closeMsg(r))}</textarea></label><div class="ad-rpb"><small></small><button class="s-btn sm y" id="aClS">Kirim kabar penyelesaian & tutup tiket</button></div></div>`:''}
  <div class="ad-bt">${r.cv?'<button class="s-btn sm" id="aToCv">💬 Buka di Percakapan Medsos ↗</button><button class="s-btn sm" id="aToPb">📢 Buat info publik</button>':`<span class="ad-why">Ditangani lewat ${CH[r.ch][0]}.</span><button class="s-btn sm" id="aToPb">📢 Buat info publik</button>`}${!done&&r.disp.some(d=>d.st!=='selesai')?'<button class="s-btn sm" id="aRem">🔔 Ingatkan unit</button>':''}</div>
 </div><div>
  <div class="ad-box"><h4>↳ Perbaikan lewat {{TKT}}</h4>
   ${r.disp.map((d,j)=>tkCard(r,d,j,done)).join('')}
   ${done?'<p class="ad-why" style="margin-top:6px">Aduan sudah selesai. Tiket baru tidak diperlukan.</p>':`<div class="ad-ff" style="margin-top:${r.disp.length?10:0}px"><label>PIC / unit (saran AI)<select id="aTo">${optHtml}</select></label><label>Prioritas<span class="ad-seg" id="aSf"><em>Biasa</em><em class="on">Segera</em><em>Sangat segera</em></span></label>
   <label style="display:none">Batas tanggapan<select id="aBt"><option>3 jam</option><option selected>1 × 24 jam</option><option>2 × 24 jam</option><option>3 × 24 jam</option></select></label><label style="display:none">Tembusan<select id="aTb"><option>—</option><option selected>Pimpinan CC</option><option>Corporate Secretary</option></select></label></div>
   <label class="ad-full">Isi tiket (disiapkan AI, diperiksa petugas)<textarea id="aNt">Mohon ditindaklanjuti: ${esc(r.kat.toLowerCase())} di ${esc(r.ruas)}. Kronologi${r.tick?' dan tiket':''} terlampir.</textarea></label>
   <div class="ad-ai">✦ Saran AI: kategori <b>${esc(r.kat)}</b> di <b>${esc(String(r.ruas).split(' · ')[0])}</b> biasanya ditangani <b>${esc(sugg)}</b>.${JD&&JD.why?` Jenis masalah: ${esc(JD.why)}.`:''}${JD&&JD.office?` Kantor ruas: ${esc(JD.office)}.`:''}</div>
   <label class="ad-ck"><input type="checkbox" id="aKb" checked> Kabari pelapor otomatis lewat ${esc(CH[r.ch][0])} bahwa aduannya sudah diteruskan ke tim perbaikan</label><div class="ad-pv" id="aKbPv"></div>
   <div class="ad-bt"><button class="s-btn sm y" id="aDisp">Teruskan ke {{TKT}}</button><p class="ad-why">Simulasi: {{TKT}} mengirim nomor tiket, lalu status perbaikan ±8 dan ±35 detik.</p></div>`}</div>
  <div class="ad-box es"><h4>⚑ Eskalasi ke pimpinan</h4>
   ${r.escTo?`<p class="ad-why" style="color:#cfc4ff;margin-bottom:8px">Sudah dieskalasi ke <b>${esc(r.escTo)}</b>. Menunggu keputusan.</p>`:''}
   ${done?'<p class="ad-why">Aduan sudah selesai.</p>':`<div class="ad-lv" id="aLv">${LEVELS.map((l,j)=>`<span class="${(r.escTo?l===r.escTo:j===0)?'on':''}">${l}</span>`).join('')}</div>
   <p class="ad-why">Disarankan bila: isu bisa viral, ada korban, menyangkut tarif atau kebijakan, unit lewat batas tanggapan, atau pengguna sudah mengadu ≥ 3 kali.</p>
   <div class="ad-bt"><button class="s-btn sm" id="aEsc">⚑ ${r.escTo?'Naikkan lagi':'Eskalasi'}</button></div>`}</div>
 </div></div>`;
 $('#aDBack').onclick=()=>history.state&&history.state.ad?history.back():showList();
 {const kb=$('#aKd');if(kb)kb.onclick=()=>{sendKode(r);det()}}
 $$('.ad-nv [data-n]',el).forEach(b=>b.onclick=()=>{const n=pos[i+ +b.dataset.n];if(n)openDet(n.id,false,true)});
 $('#aToCv')?.addEventListener('click',()=>window.CVopen&&window.CVopen(r.id));
 const rx=$('#aRpX'),rn=$('#aRpN'),cnt=()=>{if(rx&&rn)rn.textContent=r.ch==='X'?rx.value.length+'/280':''};if(rx){rx.oninput=cnt;cnt()}
 $('#aRpF')?.addEventListener('click',()=>{const x=rx.value.trim();if(!x)return ICC.toast('Kabar penyelesaian masih kosong','o');if(window.CVnotify(r.id,x,'Kabar penyelesaian')&&window.CVcloseQ(r.id,'tiket')){window.BEaksi&&BEaksi(r,'selesai',{cara:'tiket',teks:x});ICC.toast('Kabar penyelesaian terkirim · tiket '+esc(tkOf(r))+' selesai','g');det()}});
 $('#aClS')?.addEventListener('click',()=>{const x=$('#aClX').value.trim();if(!x)return ICC.toast('Kabar penyelesaian masih kosong','o');notify(r,x,'Kabar penyelesaian');window.BEaksi&&BEaksi(r,'selesai',{cara:'tiket',teks:x});r.o.st='selesai';r.o.ct='tiket';r.log.push({t:clock(),x:'Ditandai selesai · lewat tiket unit',k:'g'});audit('Tiket selesai',r.id);ICC.toast('Kabar penyelesaian terkirim · tiket '+esc(tkOf(r))+' selesai','g');window.ADmini&&window.ADmini();det()});
 $('#aRpS')?.addEventListener('click',()=>{const x=rx.value.trim();if(window.CVreply&&window.CVreply(r.id,x)){window.BEaksi&&BEaksi(r,'balas',{teks:x});det()}});
 $('#aCl1')?.addEventListener('click',()=>{if(window.CVcloseQ&&window.CVcloseQ(r.id,'tuntas')){window.BEaksi&&BEaksi(r,'selesai',{cara:'tuntas'});ICC.toast('Tiket '+esc(r.tick||r.id)+' ditandai selesai','g');det()}});
 $('#aCl2')?.addEventListener('click',()=>{if(window.CVcloseQ&&window.CVcloseQ(r.id,'tiket')){r.disp.filter(d=>d.st!=='selesai').forEach(d=>{window.BEaksi&&BEaksi(r,'laporan_unit',{ke:d.to,laporan:'Ditutup petugas setelah unit menyelesaikan penanganan.'});d.st='selesai'});window.BEaksi&&BEaksi(r,'selesai',{cara:'tiket'});ICC.toast('Tiket '+esc(r.tick||r.id)+' ditandai selesai · lewat tiket unit','g');det()}});
 $('#aToPb')?.addEventListener('click',()=>{if(!window.PBopen)return;const km=((r.ruas||'').match(/KM\s*[\d+]+/i)||[''])[0];window.PBopen({tpl:/maaf|antre|saldo|transaksi/i.test(r.kat||'')?'maaf':'lalin',h:r.x,r:r.ruas,km,from:'Aduan '+r.id,ch:['x']});window.PBaudit&&PBaudit('Draf info dari aduan',r.id+' · ke Multichannel')});
 $('#aRem')?.addEventListener('click',()=>{const u=r.disp.filter(d=>d.st!=='selesai').map(d=>d.to);r.log.push({t:clock(),x:'Pengingat dikirim ke '+u.join(', '),k:'y'});audit('Pengingat disposisi',r.id);ICC.toast('Pengingat dikirim ke '+esc(u.join(', ')),'b');det()});
 $$('#aSf em').forEach(e=>e.onclick=()=>$$('#aSf em').forEach(x=>x.classList.toggle('on',x===e)));
 $$('#aLv span').forEach(e=>e.onclick=()=>$$('#aLv span').forEach(x=>x.classList.toggle('on',x===e)));
 $('#aDisp')?.addEventListener('click',()=>{const to=$('#aTo').value,sf=$('#aSf .on').textContent,bt=$('#aBt').value;
  if(r.disp.some(d=>d.to===to&&d.st!=='selesai'))return ICC.toast('Tiket {{TKT}} untuk '+esc(to)+' masih berjalan','o');
  const jm=/3 jam/.test(bt)?3:24*(parseInt(bt)||1);r.disp.push({to,st:'belum',batas:'batas '+bt,at:Date.now(),due:Date.now()+jm*3600e3,th:[]});const nd=r.disp[r.disp.length-1],no=trpOf(r,nd);nd.th.push({t:clock(),dr:'icc',x:'Aduan '+tkOf(r)+' diteruskan ke {{TKT}} · nomor tiket '+no+' · '+r.kat+' di '+r.ruas+'. Prioritas '+sf.toLowerCase()+', batas '+bt+'. Rujukan aduan '+tkOf(r)+'.'},{t:clock(),dr:'sis',x:'{{TKT}} meneruskan tiket '+no+' ke PIC '+unS(to)+' (simulasi)'});r.log.push({t:clock(),x:'Tiket {{TKT}} '+no+' dibuat · PIC '+to+' · '+sf.toLowerCase()+' · batas '+bt,k:'p'});
  if(r.cv)r.cv.disp=r.disp;audit('Disposisi',r.id+' → '+to);const kb=$('#aKb')&&$('#aKb').checked;if(kb)notify(r,dispMsg(r,to),'Kabar disposisi');if(kb)sendKode(r,1);window.BEaksi&&BEaksi(r,'disposisi',{ke:to,sifat:sf,batas:bt,catatan:($('#aNt')||{}).value||'',kabari:!!kb,teks:kb?dispMsg(r,to):undefined});recAdd(r.id);ICC.toast('Diteruskan ke {{TKT}} · tiket '+esc(trpOf(r,r.disp[r.disp.length-1]))+' · PIC '+esc(to)+(kb?' · pelapor sudah dikabari':''));window.CVrefresh&&window.CVrefresh();det()});
 const kpv=()=>{const p=$('#aKbPv');if(p)p.textContent=$('#aKb').checked?'“'+dispMsg(r,$('#aTo').value)+'”':''};$('#aTo')?.addEventListener('change',kpv);$('#aKb')?.addEventListener('change',kpv);kpv();
 $$('[data-rp]').forEach(b=>b.onclick=()=>{repOpen=+b.dataset.rp;det()});
 $$('details[data-uk]').forEach(x=>x.addEventListener('toggle',()=>{x.open?OPENU.add(x.dataset.uk):OPENU.delete(x.dataset.uk)}));
 $('#evGo')?.addEventListener('click',()=>{const e=evOf(r);window.KR&&KR.open(e.id)});
 $('#evSend')?.addEventListener('click',()=>{const e=evOf(r),m=evMsg(e);let n=0;evRows(e).filter(o=>!o.evSent).forEach(o=>{const x=find(o.id);o.evSent=clock();o.st='sedang';o.by='Petugas CC · info resmi kejadian';o.resp=o.resp||3;(o.log=o.log||[]).push({t:clock(),x:'Info resmi kejadian '+e.id+' dikirim ke pelapor lewat '+CH[o.ch][0]+' (simulasi): “'+m+'”',k:'y'});n++});audit('Info resmi kejadian',e.id+' → '+n+' pelapor');ICC.toast('Info resmi terkirim ke '+n+' pelapor');window.CVrefresh&&window.CVrefresh();det()});
 $$('[data-bkok]').forEach(b=>b.onclick=()=>{const d=r.disp[+b.dataset.bkok];d.bkOk=clock();(d.th=d.th||[]).push({t:clock(),dr:'icc',x:'Bukti penanganan diperiksa dan diterima.'});r.log.push({t:clock(),x:'Bukti foto dari '+d.to+' diterima',k:'g'});if(r.cv){r.cv.disp=r.disp;r.cv.log=r.log}audit('Bukti diterima',r.id+' ← '+d.to);window.CVrefresh&&window.CVrefresh();det()});
 $$('[data-bkno]').forEach(b=>b.onclick=()=>{const d=r.disp[+b.dataset.bkno];(d.th=d.th||[]).push({t:clock(),dr:'icc',x:'Bukti ditolak: foto belum menunjukkan hasil penanganan dengan jelas. Mohon kirim foto ulang dari lokasi.'});d.st='belum';d.bukti=[];d.rep='';d.ack=d.ack||clock();d.rem=d.rem||clock();d.at=Date.now()-SIM.rem;r.log.push({t:clock(),x:'Bukti dari '+d.to+' ditolak · unit diminta mengirim ulang',k:'r'});if(r.cv){r.cv.disp=r.disp;r.cv.log=r.log}audit('Bukti ditolak',r.id+' ← '+d.to);ICC.toast('Bukti ditolak · unit diminta kirim foto ulang','o');window.CVrefresh&&window.CVrefresh();det()});
 $$('.ad-bk figure').forEach(f=>f.onclick=()=>{const d=r.disp[+f.dataset.fj],x=d.bukti[+f.dataset.fq];const o=document.createElement('div');o.className='ad-zoom';o.innerHTML=`<div>${fotoSVG(x)}<p>${esc(x.ph||'')} · ${esc(x.lok||'')} · ${esc(x.w||'')} WIB · Petugas ${esc(x.oleh||'')} · klik untuk menutup</p></div>`;o.addEventListener('click',()=>o.parentNode.removeChild(o));document.body.appendChild(o)});
$('#aRepC')?.addEventListener('click',()=>{repOpen=-1;det()});
 let repImg=null;$('#aRepF')?.addEventListener('change',e=>{const fl=e.target.files&&e.target.files[0];if(!fl)return;const im=new Image();im.onload=()=>{const k=Math.min(1,640/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);repImg=c.toDataURL('image/jpeg',.7);URL.revokeObjectURL(im.src)};im.src=URL.createObjectURL(fl)});
 $('#aRepS')?.addEventListener('click',()=>{const d=r.disp[+$('#aRepS').dataset.j],x=$('#aRepX').value.trim();if(!x)return ICC.toast('Isi laporan unit dulu','o');d.st='selesai';d.rep=x;d.repAt=clock();if(repImg){d.bukti=[{img:repImg,ph:'sesudah',w:clock(),lok:r.ruas,oleh:unS(d.to)}];(d.th=d.th||[]).push({t:clock(),dr:'unit',x:'Laporan penyelesaian: '+x,f:{img:repImg}})}else (d.th=d.th||[]).push({t:clock(),dr:'unit',x:'Laporan penyelesaian (dicatat petugas CC): '+x});window.BEaksi&&BEaksi(r,'laporan_unit',{ke:d.to,laporan:x});r.log.push({t:clock(),x:'Laporan penyelesaian dari '+d.to+': '+x,k:'g'});if(r.cv)r.cv.disp=r.disp;audit('Laporan unit',r.id+' ← '+d.to);repOpen=-1;ICC.toast('Laporan unit tersimpan · draf balasan penyelesaian sudah disiapkan','g');window.CVrefresh&&window.CVrefresh();det()});
 $('#aEsc')?.addEventListener('click',()=>{const lv=$('#aLv .on').textContent;const tgt=r.cv||r.o;tgt.escTo=lv;r.escTo=lv;window.BEaksi&&BEaksi(r,'eskalasi',{ke:lv});r.log.push({t:clock(),x:'Dieskalasi ke '+lv+' oleh '+ME,k:'p'});
  if(r.cv)r.cv.log=r.log;audit('Eskalasi',r.id+' → '+lv);ICC.toast('Aduan #'+esc(r.id)+' dieskalasi ke '+esc(lv),'b');window.CVrefresh&&window.CVrefresh();det()});
}
function showList(){curId=null;$('#adDet').hidden=true;$('#adList').hidden=false;list()}
function openDet(id,push,replace){curId=id;recAdd(id);if(push)history.pushState({ad:id},'');else if(replace)history.replaceState({ad:id},'');
 $('#adList').hidden=true;$('#adDet').hidden=false;det();window.scrollTo(0,0)}
let built=false;
function bind(){built=true;bindF();$('#aRst')&&($('#aRst').onclick=()=>{if(confirm(window.ICChistoryMode&&window.ICChistoryMode()==='db'?'Hapus semua riwayat aduan, balasan dan disposisi untuk SEMUA petugas?':'Hapus semua riwayat aduan, balasan dan disposisi yang tersimpan di browser ini?'))window.ICChistoryReset&&window.ICChistoryReset()});$('#aBack').onclick=()=>window.ICCshow('dash');
 window.addEventListener('popstate',e=>{if(window.ICCcur()!=='ad')return;const id=e.state&&e.state.ad;if(id&&find(id))openDet(id);else showList()});
 const nv=[...document.querySelectorAll('.nv')].find(n=>n.textContent.includes('Manajemen Aduan'));
 nv&&nv.addEventListener('click',()=>{if(curId){history.pushState({ad:null},'');showList()}})}
/* ---------- angka bersama untuk Command Center (peta & KPI) ---------- */
const RDX=[['ngsby',/ngawi.?kertosono|kertosono/i],['solong',/solo.?ngawi|ngawi/i],['smgsolo',/semarang|salatiga|ungaran|solo/i],['jorr',/jorr|outer ring|pondok indah/i],['jago',/jagorawi|cibubur|bogor/i],['cipu',/cipularang|padaleunyi|purbaleunyi|cileunyi|bandung/i],['palik',/palikanci|cipali|cirebon/i],['pant',/pejagan|pemalang|batang/i],['jakci',/japek|jakarta.?cikampek|cikampek|cikatama|bekasi|cikunir/i],['sbyprob',/surabaya|gempol|sidoarjo|waru/i],['mlg',/pandaan|malang/i],['merak',/merak|tangerang|serang/i],['bali',/bali|mandara|nusa dua/i],['medan',/belmera|belawan/i],['kual',/kualanamu|medan/i],['balsam',/balikpapan|samarinda/i],['manbit',/manado|bitung/i]];
const rdOf=s=>{s=String(s||'');for(const [k,re] of RDX)if(re.test(s))return k;return null};
const PRD={hari:[0],kmrn:[1],m7:[0,1,2,3,4,5,6],bln:null};
const PLAB={hari:'Hari ini',kmrn:'Kemarin',m7:'7 hari terakhir',bln:'Bulan ini'};
window.ADstats=p=>{const d=PRD[p]===undefined?[0]:PRD[p];const A=all(),R=A.filter(r=>!d||d.includes(r.day));const dn=R.filter(r=>stat(r).g==='dn');const rs=R.map(r=>+r.resp).filter(x=>x>0);const ru={};R.forEach(r=>{const k=rdOf(r.ruas);if(k)ru[k]=(ru[k]||0)+1});
 return {masuk:R.length,selesai:dn.length,pct:R.length?dn.length/R.length*100:null,resp:rs.length?rs.reduce((a,b)=>a+b,0)/rs.length:null,nResp:rs.length,belum:A.filter(r=>stat(r).k==='belum').length,proses:A.filter(r=>stat(r).g==='op').length,perRuas:ru}};
window.ADrdOf=rdOf;
let GO=null;
function goBar(rows){let b=$('#aGo');if(!GO){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='aGo';b.className='ad-go';$('#aDays').before(b)}
 const n=rows.filter(r=>(!GO.days||GO.days.includes(r.day))&&pass(r)&&(!GO.rd||rdOf(r.ruas)===GO.rd)).length;
 b.innerHTML=`<span class="ad-go-l">Dari Command Center</span><b>${esc(GO.lab)}</b><span class="ad-go-n">${n} aduan</span>${GO.note?`<span class="ad-go-x">${esc(GO.note)}</span>`:''}<button type="button" id="aGoX">× Tampilkan semua aduan</button>`;
 $('#aGoX').onclick=()=>{GO=null;Object.assign(F,{ch:'',kat:'',st:'',ru:'',q:''});['#aKat','#aSt','#aRu'].forEach(x=>{const e=$(x);if(e)e.value=''});const q=$('#aQ');if(q)q.value='';filters();list()}}
window.ADrows=()=>all();
window.ADgo=o=>{o=o||{};Object.assign(F,{ch:o.ch||'',kat:o.kat||'',st:o.st||'',ru:'',q:''});const p=o.p||'hari';GO={days:PRD[p]===undefined?[0]:PRD[p],rd:o.rd||null,lab:o.lab||PLAB[p],note:o.note||''};
 OPEN.clear();(GO.days||[0,1,2,3]).forEach(i=>OPEN.add(i));window.ICCshow&&window.ICCshow('ad');if(!built)bind();showList();
 const st=$('#aSt');if(st)st.value=F.st;filters();list();const v=$('#adv');v&&v.scrollIntoView({block:'start'})};
window.ADrender=()=>{if(!built)bind();list();const id=history.state&&history.state.ad;if(id&&find(id))openDet(id);else showList()};
window.ADrefresh=()=>{const v=$('#adv');if(v&&!v.hidden&&built){if(!$('#adList').hidden)list();else if(curId)det()}else window.ADmini&&window.ADmini()};
/* Simulasi unit/anak usaha: konfirmasi, pengingat otomatis, lalu laporan penyelesaian (waktu dipercepat untuk demo). */
const PETUGAS=['Andi P.','Rizky H.','Dewi S.','Bagus W.','Nur A.'];const simPetugas=d=>d.ptg||(d.ptg=PETUGAS[Math.floor(Math.random()*PETUGAS.length)]);
const fotoKind=k=>/PJU|Penerangan/i.test(k||'')?'pju':/CCTV|ITS/i.test(k||'')?'cctv':/rest/i.test(k||'')?'rest':/jalan|lubang/i.test(k||'')?'jalan':'umum';
/* Foto bukti ILUSTRASI (DEMO): gambar vektor, bukan foto lapangan sungguhan. */
const fotoSVG=(f)=>{if(f.img)return`<img src="${f.img}" alt="">`;
 return`<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet"><rect width="320" height="200" fill="#16294a"/><rect x="8" y="8" width="304" height="184" rx="10" fill="none" stroke="#3d6296" stroke-width="2" stroke-dasharray="7 6"/>
 <rect x="132" y="38" width="56" height="44" rx="6" fill="none" stroke="#8fb3e6" stroke-width="3"/><circle cx="148" cy="52" r="5" fill="#ffd36b"/><polyline points="136,78 154,62 164,70 174,58 186,78" fill="none" stroke="#8fb3e6" stroke-width="3" stroke-linejoin="round"/>
 <text x="160" y="112" font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle" font-family="sans-serif">BUKTI PENYELESAIAN.JPG</text>
 <text x="160" y="134" font-size="10" fill="#cfe3ff" text-anchor="middle" font-family="sans-serif">${esc(f.lok||'')}</text>
 <text x="160" y="150" font-size="10" fill="#cfe3ff" text-anchor="middle" font-family="sans-serif">${esc(f.w||'')} WIB · Petugas ${esc(f.oleh||'')}</text>
 <text x="160" y="176" font-size="9" fill="#ffd36b" text-anchor="middle" font-family="sans-serif">DEMO · foto dari unit tampil di sini</text></svg>`};
window.ADfotoSVG=fotoSVG;
const KOM={5:['Terima kasih, cepat sekali ditangani 🙏','Mantap, sudah beres. Terima kasih!'],4:['Sudah ditangani, terima kasih. Semoga lebih cepat lagi.','Oke sudah normal, makasih infonya.']};
const rateCard=r=>{if(stat(r).g!=='dn')return'';const t=r.cv||r.o||{},g=t.rating;
 return g?`<div class="ad-rt"><b>Penilaian pelapor</b><span class="st">${'★'.repeat(g.n)}<i>${'★'.repeat(5-g.n)}</i></span><em>${g.n}/5 · ${esc(g.t)}</em><p>“${esc(g.x)}”</p></div>`:`<div class="ad-rt w"><b>Penilaian pelapor</b><em>Menunggu pelapor memberi nilai…</em></div>`};
const rateTick=(r,now)=>{if(stat(r).g!=='dn')return false;const t=r.cv||r.o;if(!t||t.rating)return false;if(!t.rtDue){t.rtDue=(r.disp||[]).some(d=>d.at)?now+10e3:now;return false}if(now<t.rtDue)return false;
 const n=(r.disp||[]).some(d=>d.bkOk)||!(r.disp||[]).length?5:4,k=KOM[n],x=k[(String(r.id).length)%k.length];t.rating={n,x,t:clock()};r.log.push({t:clock(),x:'⭐ Pelapor memberi penilaian '+n+'/5: “'+x+'”',k:'g'});if(r.cv)r.cv.log=r.log;window.BEaksi&&BEaksi(r,'penilaian',{nilai:n,komentar:x});return true};
const SIMREP={'Penerangan jalan / PJU':'Lampu PJU di lokasi sudah diganti dan menyala normal kembali.','Perangkat CCTV / ITS':'Perangkat CCTV sudah diperbaiki dan kembali menayangkan gambar normal.','Fasilitas rest area':'Fasilitas di rest area sudah diperbaiki dan dapat digunakan kembali.','Transaksi / saldo':'Transaksi sudah dicek; selisih saldo dikembalikan ke kartu pelapor dalam 3 hari kerja.','Kondisi jalan':'Kerusakan jalan di lokasi sudah ditambal sementara; perbaikan permanen dijadwalkan.'};
const SIM={ack:8e3,lok:16e3,rem:22e3,rep:35e3};
const seed=(r,d)=>{const t0=r.jam||clock(),by=unS(d.to);d.th=[{t:t0,dr:'icc',x:'Aduan '+tkOf(r)+' diteruskan ke {{TKT}} · nomor tiket '+trpOf(r,d)+' · '+r.kat+' di '+r.ruas+'. Rujukan aduan '+tkOf(r)+'.'},{t:t0,dr:'sis',x:'{{TKT}} meneruskan tiket '+trpOf(r,d)+' ke PIC '+by+' (simulasi)'}];
 const p=simPetugas(d);d.ack=d.ack||t0;d.th.push({t:t0,dr:'unit',x:'Diterima. Tiket '+tkOf(r)+' kami teruskan ke tim lapangan, petugas: '+p});
 if(d.late)d.th.push({t:t0,dr:'sis',x:'⏰ Pengingat otomatis: '+d.late});
 if(d.st==='selesai'){d.rep=d.rep||SIMREP[r.kat]||repDef(r);const w=d.repAt||t0,f={ph:'bukti',w,lok:r.ruas,oleh:p,sn:String(1e5+((r.id||'').length*7919)%9e5)};d.th.push({t:w,dr:'unit',x:'Selesai: '+d.rep,f});d.bukti=d.bukti&&d.bukti.length?d.bukti:[f];d.bkOk=d.bkOk||w}};
const simTick=()=>{const now=Date.now();let ch=false;
 all().forEach(r=>{if(rateTick(r,now))ch=true});
 all().forEach(r=>(r.disp||[]).forEach(d=>{if(!d.th){seed(r,d);ch=true;if(r.cv)r.cv.disp=r.disp}if(!d.at||d.st==='selesai'||d.manual||window.ICC_UNIT===d.to)return;const by=unS(d.to),lg=(x,k)=>{r.log.push({t:clock(),x,k});ch=true};
  const th=(dr,x,f)=>{(d.th=d.th||[]).push({t:clock(),dr,x,...(f?{f}:{})})};
  if(!d.ack&&now-d.at>SIM.ack){d.ack=clock();th('unit','Diterima. Tiket '+tkOf(r)+' kami teruskan ke tim lapangan, petugas: '+simPetugas(d));lg('💬 Balasan '+by+': "Diterima, tiket '+tkOf(r)+' sedang kami tindak lanjuti di lokasi."','y')}
  if(!d.lok&&d.ack&&now-d.at>SIM.lok){d.lok=clock();th('unit','Tim sudah tiba di lokasi dan sedang menangani. Laporan penyelesaian menyusul.');ch=true}
  if(!d.rem&&now-d.at>SIM.rem){d.rem=clock();th('sis','⏰ Pengingat otomatis: '+ADtenggat(d));lg('⏰ Pengingat otomatis dikirim ke '+by+' · '+ADtenggat(d),'p')}
  if(now-d.at>SIM.rep){const x=SIMREP[r.kat]||repDef(r),kd=fotoKind(r.kat),mt={lok:r.ruas,oleh:simPetugas(d),sn:String(Math.floor(Math.random()*9e5+1e5))};th('unit','📄 Laporan penyelesaian: '+x+' Foto bukti terlampir.',{ph:'bukti',w:clock(),...mt});d.st='selesai';d.rep=x;d.repAt=clock();d.sim=1;d.bukti=[{ph:'bukti',w:clock(),...mt}];
   window.BEaksi&&BEaksi(r,'laporan_unit',{ke:d.to,laporan:x});lg('Laporan penyelesaian dari '+d.to+': '+x,'g');audit('Laporan unit',r.id+' ← '+d.to+' (simulasi)');recAdd(r.id);try{ICC.toast('✅ Tiket '+trpOf(r,d)+' selesai di {{TKT}} · '+r.id+' ada di "Terakhir Anda buka" (Manajemen Aduan)','g')}catch(x){}
   ICC.toast('📄 '+esc(by)+' mengirim laporan penyelesaian untuk '+esc(tkOf(r))+' · draf kabar penyelesaian siap','g')}
  if(ch&&r.cv){r.cv.disp=r.disp;r.cv.log=r.log}}));
 if(ch){window.CVrefresh&&window.CVrefresh();window.ADrefresh&&window.ADrefresh()}};
setInterval(simTick,3000);
window.ADunit={rows:()=>all(),tk:tkOf,stat:r=>stat(r),fotoSVG:x=>fotoSVG(x),
 act:(r,j,kind,x,unit)=>{const d=r.disp[j];if(!d)return;d.manual=1;const th=(dr,t,f)=>{(d.th=d.th||[]).push({t:clock(),dr,x:t,...(f?{f}:{})})};const by=unS(d.to);
  if(kind==='ack'){d.ack=clock();th('unit','Diterima. Tiket '+tkOf(r)+' kami tindak lanjuti'+(x?', petugas: '+x:'')+'.');r.log.push({t:clock(),x:'💬 '+by+' menerima disposisi '+tkOf(r),k:'y'})}
  if(kind==='msg'){th('unit',x);r.log.push({t:clock(),x:'💬 Balasan '+by+': "'+x+'"',k:'y'})}
  if(kind==='rep'){const f={ph:'bukti',w:clock(),lok:r.ruas,oleh:unit||by,sn:String(Math.floor(Math.random()*9e5+1e5))};if(!d.ack)d.ack=clock();th('unit','📄 Laporan penyelesaian: '+x+' Foto bukti terlampir.',f);d.st='selesai';d.rep=x;d.repAt=clock();d.bukti=[f];
   window.BEaksi&&BEaksi(r,'laporan_unit',{ke:d.to,laporan:x});r.log.push({t:clock(),x:'Laporan penyelesaian dari '+d.to+': '+x,k:'g'});audit('Laporan unit',r.id+' ← '+d.to)}
  if(r.cv){r.cv.disp=r.disp;r.cv.log=r.log}window.CVrefresh&&window.CVrefresh();window.ADrefresh&&window.ADrefresh()},
 kat:r=>r.kat};
window.ADopen=id=>{window.ICCshow('ad');if(find(id))openDet(id,true)};

/* Command Center card "Aduan & Pertanyaan Terbaru" now reads the same data as this page */
const miniCard=()=>$$('.card').find(c=>/Aduan &|Aduan & Pertanyaan/.test($('.ch h3',c)?.textContent||''));
/* removed from Command Center: complaints live in Manajemen Aduan Publik; the AI drafts card takes the full row */
window.ADmini=()=>{const c=miniCard();if(!c)return;const nx=c.nextElementSibling;c.remove();
 if(nx&&nx.classList.contains('card')){nx.classList.add('cc-wide');nx.style.gridColumn='1 / -1'}};
window.ADminiOld=()=>{const c=miniCard();if(!c)return;let m=$('.ad-mini',c);
 if(!m){[...c.children].forEach(x=>{if(!x.classList.contains('ch'))x.style.display='none'});m=document.createElement('div');m.className='ad-mini';c.appendChild(m);
  const l=$('.ch .lnk',c);if(l){l.textContent='Buka Manajemen Aduan →';l.style.cursor='pointer';l.onclick=e=>{e.stopPropagation();window.ICCshow('ad')}}}
 const R=all().filter(r=>r.day===0),op=R.filter(r=>stat(r).g==='op').sort((a,b)=>urg(a)-urg(b)),dn=R.filter(r=>stat(r).g==='dn');
 m.innerHTML=`<div class="ad-mh"><span class="ad-hb r">⏳ Belum selesai<b>${op.length}</b></span><span class="ad-hb g">✅ Sudah selesai<b>${dn.length}</b></span><span class="nt">hari ini</span></div>`+
  op.slice(0,6).map(r=>{const s=stat(r);return`<div class="ad-mr" data-id="${r.id}"><span class="tm">${esc(r.jam)}</span>${chIc(r.ch)}<span class="x">${esc(r.x)}</span><span class="ad-pl ${s.c}">${s.lab}</span></div>`}).join('')+
  (op.length>6?`<div class="ad-mm">+${op.length-6} aduan lainnya</div>`:'');
 $$('.ad-mr',m).forEach(e=>e.onclick=()=>window.ADopen(e.dataset.id));
 {const all0=all().filter(r=>stat(r).g==='op').length,nb=$$('.nv').find(n=>n.textContent.includes('Manajemen Aduan'));const bd=nb&&$('.bd',nb);if(bd)bd.textContent=all0}};
window.ADmini();
/* Tracking Kasus is merged into this page */
{const tk=$$('.nv').find(n=>n.textContent.includes('Tracking Kasus'));if(tk)tk.style.display='none'}
}
