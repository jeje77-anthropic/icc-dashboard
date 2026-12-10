{
/* Agen AI · Tata Kelola Informasi. Simulated agents on DEMO DATA: AI prepares, people decide. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ts=()=>{const t=($('.clock b')?.textContent||'14:32:09').match(/\d\d:\d\d(:\d\d)?/);return (t?t[0]:'14:32:09').replace(/:/g,'.')};
const toast=(m,c)=>window.ICC&&ICC.toast(m,c||'g');
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,'Agen AI · '+d);
const LV={p:'Otomatis penuh',t:'Terbatas',m:'Manusia memutuskan'};
const A=[
 {id:'pg',no:'1 · DATA MASUK',nm:'Pengumpul',d:'Menarik data dari TCC, medsos, media, call center, aplikasi.',lay:'data',st:'w',
  now:['Menarik data dari semua sumber','Laporan TCC terbaru, cuitan yang menyebut ruas tol, berita media daring, aduan WhatsApp dan call center.'],from:'TCC, media sosial, media massa, WA, call center, aplikasi',to:'Penjaga Kualitas Data',
  rules:['Hanya akun dan sumber yang terdaftar','Setiap data dicatat asal dan jamnya','Data pribadi tidak disimpan di luar sistem'],
  pool:[['i','Laporan TCC #4471 masuk · kecelakaan KM 47 arah Cikampek'],['i','12 cuitan baru menyebut Japek'],['i','Berita portal: "Antrean di Japek arah Cikampek"'],['i','Aduan WA masuk · saldo terpotong dua kali'],['w','Data sensor kecepatan Cikampek–Padalarang terlambat 25 menit'],['i','Komentar IG di post contraflow · 4 pertanyaan baru']]},
 {id:'kq',no:'2 · DATA MASUK',nm:'Penjaga Kualitas Data',d:'Cek duplikat, format KM, jam, sumber. Data tidak cocok ditahan.',lay:'data',st:'w',hl:1,
  now:['Mencocokkan cuitan baru tentang kecelakaan Japek','Membandingkan KM, arah, dan jam di tiap cuitan dengan laporan TCC terbaru (KM 47 arah Cikampek).'],from:'Pengumpul',to:'Klasifikasi & Routing · data ditahan ke petugas',
  rules:['KM, arah, dan jam harus cocok dengan data TCC','Data dari sumber tanpa jejak resmi ditahan','Data ganda digabung','Nomor kartu, plat, dan nomor HP disamarkan'],
  pool:[['ok','✓ @warga_demo "kecelakaan KM 47 arah Cikampek" · cocok dengan TCC · diteruskan'],['x','✕ @kabar_demo "kecelakaan KM 74 Japek" · KM tidak cocok · ditahan'],['x','✕ @akun_demo "KM 74, 3 korban" · KM tidak cocok, korban tanpa sumber · ditahan'],['w','⚠ Aduan WA berisi nomor kartu · disamarkan sebelum diteruskan'],['ok','✓ Cuitan ganda dari akun yang sama · digabung jadi satu'],['ok','✓ @komuter_demo "KM 47 macet total" · cocok dengan TCC · diteruskan']]},
 {id:'kl',no:'3 · DATA MASUK',nm:'Klasifikasi & Routing',d:'Menentukan jenis (rutin/sensitif/krisis), kategori, ruas, unit tujuan.',lay:'data',st:'w',
  now:['Memilah data yang lolos cek','Menentukan tingkat risiko, kategori, ruas, dan unit yang berwenang.'],from:'Penjaga Kualitas Data',to:'Orchestrator · Manajemen Aduan Publik',
  rules:['Ada korban atau penutupan total → krisis','Tarif, hak jawab, isu viral → sensitif','Info terjadwal dengan template → rutin'],
  pool:[['ok','Kecelakaan KM 47 → sensitif · jalur lengkap · Operasi Lalu Lintas'],['ok','Aduan saldo → aduan transaksi · unit Layanan Transaksi'],['w','Isu tarif naik 30% → isu reputasi · ke Media & Reputasi'],['ok','Contraflow KM 47–65 → rutin · template contraflow'],['ok','Toilet rest area KM 57 → aduan fasilitas · unit Rest Area']]},
 {id:'ps',no:'4 · PENYUSUNAN',nm:'Penyusun',d:'Menulis draf sesuai Standar Informasi: apa, di mana, kapan, dampak, saran.',lay:'susun',st:'w',
  now:['Menyusun draf "Kecelakaan Japek KM 47"','Mengisi apa, di mana, kapan, dampak, dan saran hanya dari data yang lolos cek.'],from:'Orchestrator',to:'Kanal',
  rules:['Tidak ada sumber, tidak ditulis','Wajib: apa, di mana (ruas, KM, arah), kapan, dampak, saran','Istilah resmi dan bahasa sederhana'],
  pool:[['i','Apa: kecelakaan · di mana: KM 47 arah Cikampek · kapan: 14.03 WIB'],['ok','Dampak: lajur 3–4 ditutup · dari TCC'],['ok','Saran: gunakan lajur 1–2, kurangi kecepatan'],['w','Perkiraan "normal pukul 15.00" tidak ada sumber · tidak ditulis'],['ok','Draf inti selesai · dikirim ke Kanal']]},
 {id:'kn',no:'5 · PENYUSUNAN',nm:'Kanal',d:'Menyesuaikan pesan inti ke X, IG, FB, TikTok, WA, VMS, web, aplikasi.',lay:'susun',st:'i',
  now:['Menunggu draf inti berikutnya','Draf terakhir sudah disesuaikan ke 5 kanal.'],from:'Penyusun',to:'Verifikasi',
  rules:['Isi tiap kanal harus sama dengan pesan inti','X maksimal 280 karakter','VMS maksimal 4 kata kunci'],
  pool:[['ok','Versi X · 248 karakter'],['ok','Versi VMS · "KECELAKAAN KM47 LAJUR 3-4 TUTUP"'],['ok','Versi WA, IG, web siap'],['i','Menunggu draf inti berikutnya']]},
 {id:'orc',orc:1,nm:'Orchestrator',d:'mengatur urutan, mengirim ulang ke agen sebelumnya bila ada temuan, dan menentukan jalur: rutin (template), sensitif (lengkap), krisis (cepat).',st:'w',
  now:['Mengatur 3 informasi yang sedang berjalan','Kecelakaan KM 47 di tahap persetujuan, klarifikasi tarif di Penantang, contraflow menunggu perintah resmi.'],from:'Klasifikasi & Routing',to:'Agen penyusunan, pemeriksaan, dan distribusi',
  rules:['Temuan Verifikasi → kembali ke Penyusun','Krisis → jalur cepat dan pimpinan','Rutin → template, tanpa persetujuan satu per satu'],
  pool:[['i','Kecelakaan KM 47 · jalur sensitif · ke Penyusun'],['w','Verifikasi menemukan jam tanpa sumber · draf dikembalikan ke Penyusun'],['ok','Draf KM 47 lolos cek · dikirim ke Review & Approval'],['i','Klarifikasi tarif · ke Penantang'],['i','Contraflow · menunggu perintah resmi TCC']]},
 {id:'vf',no:'6 · VERIFIKASI',nm:'Verifikasi',d:'Mencocokkan KM, jam, lajur dengan data TCC. Aturan pasti, bukan tebakan AI.',lay:'data',st:'w',hl:1,
  now:['Mencocokkan draf "Klarifikasi tarif" dengan data resmi','Mengecek setiap angka dan nama di draf ke sumbernya.'],from:'Kanal',to:'Penantang · temuan kembali ke Penyusun',
  rules:['Setiap angka di draf harus ada di sumber','KM, arah, jam, lajur = data TCC','Tarif = SK tarif resmi'],
  pool:[['ok','✓ KM 47, arah Cikampek, lajur 3–4 · sesuai TCC'],['x','✕ "normal pukul 15.00" · tidak ada di data TCC · dihapus'],['ok','✓ Klarifikasi tarif · tidak ada SK tarif baru · sesuai'],['x','✕ Preservasi KM 35–37 · jam 21.00 beda dengan jadwal 22.00 · ditahan'],['ok','✓ Contraflow KM 47–65 · jam 06.00 sesuai perintah TCC']]},
 {id:'pn',no:'7 · REFLEKSI',nm:'Penantang',d:'Membaca draf seperti warganet kritis: bisa dipelintir? kurang empati? janji belum pasti?',lay:'data',st:'i',hl:1,lvx:'Otomatis · tidak memblokir',
  now:['Menunggu draf yang lolos Verifikasi','Catatan terakhir sudah dikirim ke Review & Approval.'],from:'Verifikasi',to:'Review & Approval (catatan untuk manusia)',
  rules:['Bisa dipelintir atau dipotong jadi tangkapan layar?','Kurang empati?','Ada janji yang belum pasti?','Bertentangan dengan post sebelumnya?','Maksimal 3 catatan, tidak bisa memblokir'],
  pool:[['w','△ KM 47 · "lalu lintas terganggu" terdengar dingin bila ada korban · tambahkan empati'],['w','△ Tarif · hindari kata "hoaks" di judul, bisa memancing debat'],['ok','✓ Balasan aduan KM 47 · aman'],['ok','✓ Contraflow · aman']]},
 {id:'mn',no:'8 · KEPUTUSAN',nm:'Manusia',d:'Menyetujui, merevisi, atau menahan. Isu krisis naik ke pimpinan.',st:'hm',hu:1,lvx:'Manusia memutuskan',
  now:['Menunggu keputusan di Review & Approval','Draf yang sudah dicek agen menunggu persetujuan petugas.'],from:'Penantang',to:'Terbit',
  rules:['Info non-rutin selalu disetujui manusia','Krisis: persetujuan pimpinan, batas 10 menit lalu ke pejabat cadangan','Rutin: aturan dan template disetujui sekali'],
  pool:[['i','Kecelakaan KM 47 · menunggu persetujuan'],['i','Klarifikasi tarif · menunggu persetujuan']]},
 {id:'tb',no:'9 · DISTRIBUSI',nm:'Terbit',d:'Terbit serentak atau terjadwal, tercatat di log audit.',lay:'rutin',st:'i',
  now:['Menunggu konten yang disetujui','Konten terbit lewat Multichannel Publishing setelah disetujui.'],from:'Review & Approval',to:'Kanal publik · Evaluasi',
  rules:['Hanya konten yang disetujui atau sesuai template aktif','Setiap terbit tercatat di log audit'],
  pool:[['ok','Ganjil-genap Japek · terbit sesuai template · 06.00'],['i','Menunggu konten yang disetujui']]},
 {id:'ev',no:'10 · EVALUASI',nm:'Evaluasi',d:'Memantau respons publik, menyarankan update, ralat, atau info "sudah normal".',lay:'ev',st:'w',lvx:'Menyarankan',
  now:['Memantau respons post contraflow pagi ini','Membaca komentar dan pertanyaan lanjutan, lalu menyarankan update bila perlu.'],from:'Terbit',to:'Orchestrator · Percakapan Medsos',
  rules:['Saran saja, tidak menerbitkan sendiri','Pertanyaan lanjutan diteruskan ke Percakapan Medsos'],
  pool:[['i','Post contraflow · 4 pertanyaan "sampai jam berapa?"'],['w','Saran: update jam tutup contraflow'],['i','Pertanyaan lanjutan → Percakapan Medsos #MS-0420'],['ok','Sentimen post ganjil-genap stabil']]}
];
const byId=id=>A.find(a=>a.id===id);
A.forEach(a=>{a.log=a.pool.slice(0,4).map((p,i)=>[ts(),p[0],p[1]]).reverse();a.k=4%a.pool.length;a.pr=35+Math.floor(Math.random()*40)});
const AUTO={data:'p',rutin:'t',non:'m',reply:'m'};
const AROW=[['data','Lapisan data','kumpul, cek kualitas, klasifikasi, verifikasi',['m']],['rutin','Info rutin bertemplate','pemeliharaan terjadwal, contraflow, ganjil-genap',[]],['non','Info non-rutin','kecelakaan, tarif, hak jawab, krisis',['p','t']],['reply','Balas komentar dan DM','AI hanya menyiapkan draf, petugas yang mengirim',['p','t']]];
const lvOf=a=>a.id==='mn'?['m',a.lvx]:a.id==='pn'?['p',a.lvx]:a.id==='ev'?['t',a.lvx]:a.lay==='data'?[AUTO.data,LV[AUTO.data]]:a.lay==='rutin'?[AUTO.rutin,LV[AUTO.rutin]+' · template rutin']:['t','Terbatas'];
let STOP=false;const PAUSE=new Set();let pick='kq',mode='ag',showRules=false;
const stOf=a=>a.id==='mn'?'hm':(STOP||PAUSE.has(a.id))?'ps':a.st;
const STL={w:'bekerja',i:'menunggu',hm:'menunggu',ps:'dijeda'};
const LIVE={w:'● sedang bekerja',i:'menunggu',hm:'menunggu keputusan',ps:'dijeda'};
let RUN=null;
function flow(){
 $('#gFlow').innerHTML=A.map(a=>{const s=stOf(a),cl=(pick===a.id&&mode==='ag'?' pick':'')+(RUN===a.id?' run':'');
  if(a.orc)return`<div class="ga-orc${cl}" data-a="${a.id}"><b>◆ Orchestrator</b><span class="d">${esc(a.d)}</span><span class="ga-st ${s}"><i></i>${STL[s]}</span></div>`;
  const lv=lvOf(a);return`<div class="ga-ag${a.hl?' hl':''}${a.hu?' hu':''}${cl}" data-a="${a.id}"><span class="n">${esc(a.no)}</span><b>${esc(a.nm)}</b><p>${esc(a.d)}</p><span class="ga-lv ${lv[0]}">${esc(lv[1])}</span><span class="ga-st ${s}"><i></i>${STL[s]}</span></div>`}).join('');
 $$('#gFlow [data-a]').forEach(e=>e.onclick=()=>{if(mode==='sc')stopSc();pick=e.dataset.a;showRules=false;flow();panel()});
}
function logHtml(a){return a.log.slice(0,8).map((l,i)=>`<div class="${l[3]?'new':''}"><span>${esc(l[0])}</span><em class="${i===0&&stOf(a)==='w'?'cur':l[1]}">${esc(l[2])}${i===0&&stOf(a)==='w'?' …':''}</em></div>`).join('')}
function panel(){
 if(mode==='sc')return scPanel();
 const a=byId(pick),s=stOf(a),P=$('#gPanel');
 P.innerHTML=`<h3>${esc(a.nm)} <span class="ga-live ${s}">${LIVE[s]}</span></h3><p class="ga-h" style="margin:2px 0 10px">Klik agen lain di alur untuk melihat pekerjaannya.</p>
 <div class="ga-now"><small>${s==='ps'?'DIJEDA':s==='w'?'SEDANG DIKERJAKAN':'STATUS'}</small><b>${esc(s==='ps'?'Agen dijeda, tidak memproses data baru':a.now[0])}</b><p>${esc(s==='ps'?'Data yang masuk menunggu sampai agen dijalankan lagi.':a.now[1])}</p>${s==='w'?`<div class="ga-bar"><i style="width:${a.pr}%"></i></div>`:''}</div>
 <div class="ga-lg" id="gLog">${logHtml(a)}</div>
 <div class="ga-io"><div><b>MENERIMA DARI</b>${esc(a.from)}</div><div><b>MENGIRIM KE</b>${esc(a.to)}</div></div>
 ${showRules?`<div class="ga-rules">${a.rules.map(r=>`<div>• ${esc(r)}</div>`).join('')}</div>`:''}
 <div class="ga-ab">${a.id==='mn'?'<button class="s-btn y sm" data-b="rv">Buka Review &amp; Approval →</button>':`<button class="s-btn sm" data-b="ps">${PAUSE.has(a.id)?'▶ Jalankan agen ini':'⏸ Jeda agen ini'}</button>`}
 <button class="s-btn sm" data-b="ru">${showRules?'Tutup aturan':'Lihat aturan pengecekan'}</button>${a.id==='kq'?'<button class="s-btn sm" data-b="hd">Lihat data ditahan</button>':''}</div>`;
 $$('[data-b]',P).forEach(b=>b.onclick=()=>{const k=b.dataset.b;
  if(k==='rv')return window.ICCshow('rv');
  if(k==='ru'){showRules=!showRules;return panel()}
  if(k==='hd')return $('#gHeldC').scrollIntoView({behavior:'smooth',block:'center'});
  if(k==='ps'){if(PAUSE.has(a.id)){PAUSE.delete(a.id);toast('▶ '+a.nm+' berjalan lagi');audit('Agen dijalankan',a.nm)}else{PAUSE.add(a.id);toast('⏸ '+a.nm+' dijeda','o');audit('Agen dijeda',a.nm)}flow();panel()}});
}
/* live simulation */
function tick(){
 if(!$('#agv')||$('#agv').hidden||mode==='sc')return;
 A.forEach(a=>{if(stOf(a)!=='w')return;a.pr+=7+Math.floor(Math.random()*9);if(a.pr>=100)a.pr=12;
  if(a.id===pick||Math.random()<.35){const p=a.pool[a.k];a.k=(a.k+1)%a.pool.length;a.log.forEach(l=>l[3]=0);a.log.unshift([ts(),p[0],p[1],1]);a.log.length=Math.min(a.log.length,20)}});
 const a=byId(pick);if(stOf(a)==='w'){const L=$('#gLog');if(L)L.innerHTML=logHtml(a);const b=$('#gPanel .ga-bar i');if(b)b.style.width=a.pr+'%'}
}
setInterval(tick,2600);
/* scenarios */
const SC={
 km:['Kecelakaan Japek KM 47',[['pg','14.03.10','Laporan TCC: kecelakaan KM 47 arah Cikampek, lajur 3–4 ditutup.','ok'],['kq','14.03.11','Sumber resmi TCC ✓ · 2 cuitan "KM 74" ditahan karena tidak cocok.','ok'],['kl','14.03.12','Jenis: sensitif · jalur lengkap · unit Operasi Lalu Lintas.','ok'],['ps','14.03.30','Draf inti: apa, di mana, kapan, dampak, saran.','ok'],['kn','14.03.31','Versi X, IG, WA, web, VMS.','ok'],['vf','14.03.32','KM, arah, lajur sesuai ✓ · "normal pukul 15.00" tanpa sumber → dihapus.','w'],['pn','14.03.33','△ "lalu lintas terganggu" terdengar dingin bila ada korban → tambahkan empati.','w'],['mn','14.04','Masuk antrean Review & Approval · jalur sensitif.','m'],['tb','—','Terbit lewat Multichannel setelah disetujui.',''],['ev','—','Memantau pertanyaan lanjutan · aduan saldo diteruskan ke Percakapan Medsos.','']]],
 tr:['Hoaks tarif naik 30%',[['pg','12.58','Berita portal: "tarif tol naik 30% mulai Januari" · 40 cuitan ikut menyebar.','ok'],['kq','12.58','Tidak ada sumber resmi tarif → berita ditahan, tidak ditampilkan sebagai fakta.','w'],['kl','12.59','Jenis: sensitif · isu reputasi · ke Media & Reputasi.','ok'],['ps','13.05','Draf klarifikasi: belum ada penyesuaian tarif, cek tarif resmi di kanal resmi.','ok'],['kn','13.06','Versi X, IG, FB, web.','ok'],['vf','13.06','Tidak ada SK tarif baru ✓ · sesuai data tarif resmi.','ok'],['pn','13.07','△ Hindari kata "hoaks" di judul, bisa memancing debat.','w'],['mn','13.08','Masuk antrean Review & Approval · jalur sensitif.','m'],['tb','—','Terbit setelah disetujui · hak jawab ke media yang memuat.',''],['ev','—','Memantau sentimen sesudah klarifikasi.','']]],
 cf:['Contraflow libur panjang',[['pg','05.52','Perintah resmi TCC: contraflow KM 47–65 dibuka 06.00.','ok'],['kq','05.52','Sumber resmi ✓ · jam dan KM lengkap.','ok'],['kl','05.52','Jenis: rutin · template contraflow (aktif).','ok'],['ps','05.53','Draf dari template: ruas, KM, jam buka.','ok'],['kn','05.53','Versi X, IG, WA, VMS.','ok'],['vf','05.53','KM 47–65 dan jam 06.00 sesuai perintah TCC ✓','ok'],['pn','05.53','✓ Aman.','ok'],['mn','05.53','Tidak perlu persetujuan satu per satu · aturan contraflow sudah disetujui.','m'],['tb','05.58','Terbit otomatis · tercatat di log audit · masuk sampel audit harian.','ok'],['ev','06.20','4 pertanyaan "sampai jam berapa?" · saran update jam tutup.','w']]]
};
let sc='km',si=0,tm=null;
function scPanel(){
 const S=SC[sc],P=$('#gPanel');
 P.innerHTML=`<h3>Putar skenario <span class="ga-live w">${si<S[1].length?'● berjalan':'selesai'}</span></h3><p class="ga-h" style="margin:2px 0 6px">Jejak kerja agen untuk satu informasi, langkah demi langkah.</p>
 <div class="ga-sc">${Object.entries(SC).map(([k,v])=>`<span data-s="${k}" class="${k===sc?'on':''}">${esc(v[0])}</span>`).join('')}</div>
 <div class="ga-tl">${S[1].map((r,i)=>{const a=byId(r[0]),on=i<si,cur=i===si-1&&si<=S[1].length;return`<div class="d"><i class="${on?(cur&&si<S[1].length?'cur':(r[3]||'ok')):''}"></i>${i<S[1].length-1?'<s></s>':''}</div><div class="t${on?'':' off'}"><b>${esc(a.nm)}</b><em>${esc(r[1])}</em><span>${esc(r[2])}</span></div>`}).join('')}</div>
 <div class="ga-ab">${si>=S[1].length?(sc==='cf'?'':'<button class="s-btn y sm" data-b="rv">Buka di Review &amp; Approval →</button>')+'<button class="s-btn sm" data-b="re">↻ Putar ulang</button>':''}<button class="s-btn sm" data-b="x">✕ Tutup skenario</button></div>`;
 $$('[data-s]',P).forEach(e=>e.onclick=()=>{sc=e.dataset.s;startSc()});
 $$('[data-b]',P).forEach(b=>b.onclick=()=>{const k=b.dataset.b;if(k==='rv'){stopSc();window.ICCshow('rv')}else if(k==='re')startSc();else{stopSc();flow();panel()}});
}
function startSc(){clearInterval(tm);mode='sc';si=0;RUN=null;flow();scPanel();
 tm=setInterval(()=>{const S=SC[sc][1];si++;RUN=si<=S.length?S[si-1][0]:null;if(si>S.length){clearInterval(tm);RUN=null;si=S.length}flow();scPanel()},1300);audit('Putar skenario',SC[sc][0])}
function stopSc(){clearInterval(tm);mode='ag';RUN=null}
/* held data */
const H=[['14.03','2 cuitan menyebut "kecelakaan KM 74 Japek"','KM tidak cocok dengan data TCC (KM 47)','Abaikan','Isi cuitan: "Kecelakaan di KM 74 Japek, macet parah." Data TCC mencatat kejadian di KM 47 arah Cikampek.'],
 ['13.41','Data sensor kecepatan Cikampek–Padalarang','Data terlambat 25 menit dari jadwal','Pakai tetap','Kiriman terakhir 13.16. Kecepatan rata-rata yang tercatat bisa sudah berubah.'],
 ['12.58','Berita portal "tarif tol naik 30% Januari"','Tidak ada sumber resmi tarif','Tandai hoaks','Berita tidak menyebut SK atau pejabat. Data tarif resmi tidak berubah.'],
 ['11.20','Aduan WA dengan nomor kartu lengkap','Data pribadi · disamarkan dulu','Samarkan','Nomor kartu akan ditampilkan sebagai 6032 •••• •••• 1188 sebelum diteruskan ke Manajemen Aduan Publik.']];
const OPEN=new Set();
function held(){
 $('#gHeld').innerHTML=H.map((h,i)=>`<div class="ga-hd"><span class="s">${esc(h[0])}</span><span>${esc(h[1])}</span><span class="w">${esc(h[2])}</span><span class="a"><button class="s-btn sm" data-h="v" data-i="${i}">${OPEN.has(h[1])?'Tutup':'Lihat'}</button><button class="s-btn sm" data-h="a" data-i="${i}">${esc(h[3])}</button></span>${OPEN.has(h[1])?`<span class="dt">${esc(h[4])}</span>`:''}</div>`).join('')||'<p class="ga-emp">✓ Tidak ada data yang ditahan.</p>';
 $$('#gHeld [data-h]').forEach(b=>b.onclick=()=>{const h=H[+b.dataset.i];if(b.dataset.h==='v'){OPEN.has(h[1])?OPEN.delete(h[1]):OPEN.add(h[1]);return held()}
  H.splice(+b.dataset.i,1);toast('✓ '+h[3]+': '+h[1]);audit('Data ditahan · '+h[3],h[1]);held()});
}
function auto(){
 $('#gAuto').innerHTML=AROW.map(r=>`<div class="ga-au"><div><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div><div class="ga-seg">${['p','t','m'].map(k=>`<i data-r="${r[0]}" data-k="${k}" class="${AUTO[r[0]]===k?'on '+k:''}${r[3].includes(k)?' lock':''}">${k==='p'?'Penuh':k==='t'?'Terbatas':'Manusia'}</i>`).join('')}</div></div>`).join('');
 $$('#gAuto [data-k]').forEach(e=>e.onclick=()=>{const r=AROW.find(x=>x[0]===e.dataset.r),k=e.dataset.k;
  if(r[3].includes(k))return toast('🔒 Dikunci kebijakan: '+(r[0]==='data'?'lapisan data tidak perlu persetujuan satu per satu':'keputusan ini selalu di tangan manusia'),'o');
  if(AUTO[r[0]]===k)return;AUTO[r[0]]=k;toast('Otonomi "'+r[1]+'" → '+LV[k],'b');audit('Ubah otonomi',r[1]+' → '+LV[k]);auto();flow()});
}
let built=false;
function bind(){built=true;$('#gBack').onclick=()=>window.ICCshow('dash');$('#gPlay').onclick=()=>startSc();
 $('#gStop').onclick=()=>{STOP=!STOP;const b=$('#gStop');b.classList.toggle('on',STOP);b.textContent=STOP?'▶ Jalankan lagi semua agen':'■ Hentikan semua agen otomatis';
  toast(STOP?'■ Semua agen otomatis dihentikan. Data baru menunggu.':'▶ Semua agen berjalan lagi',STOP?'o':'g');audit(STOP?'Hentikan semua agen':'Jalankan semua agen','tombol stop');flow();if(mode==='ag')panel()}}
window.AGrender=()=>{if(!built)bind();flow();panel();held();auto()};
/* ---- Interaksi antar agen: holographic filament graph on canvas (DEMO) ---- */
const VW=1110,VH=340;
const BP={s1:[78,58,'TCC'],s2:[150,132,'Medsos'],s3:[64,206,'Media'],s4:[150,292,'Call center'],
 pg:[278,176],kq:[392,74],kl:[536,46],ps:[742,92],kn:[868,40],vf:[1000,150],pn:[926,262],mn:[770,292],tb:[614,300],pub:[468,284,'Publik'],ev:[346,262],orc:[596,174]};
const NP={};for(const k in BP)NP[k]=BP[k].slice();
const PH={};Object.keys(BP).forEach((k,i)=>PH[k]=i*1.7);
const NE=[['s1','pg'],['s2','pg'],['s3','pg'],['s4','pg'],['pg','kq'],['kq','kl'],['kl','ps'],['ps','kn'],['kn','vf'],['vf','pn'],['pn','mn'],['mn','tb'],['tb','pub'],['pub','ev']];
const NF=[['vf','ps','kirim ulang',.32],['ev','ps','update / ralat',-.22],['ev','pg','pantau respons',.35]];
const AG_IDS=['pg','kq','kl','ps','kn','vf','pn','mn','tb','ev'];
const eKey=(a,b)=>a+'>'+b;
const EDGE={},DRAW=[];
function bend(a,b,k){const[x1,y1]=NP[a],[x2,y2]=NP[b],mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1;return[mx-dy/L*L*k,my+dx/L*L*k]}
NE.forEach(([a,b],i)=>{const e={a,b,k:a[0]==='s'?.08:(i%2?.16:-.16)};e.c=bend(a,b,e.k);EDGE[eKey(a,b)]=e;DRAW.push(e)});
NF.forEach(([a,b,l,k])=>{const e={a,b,k,l,fb:1};e.c=bend(a,b,k);EDGE[eKey(a,b)]=e;DRAW.push(e)});
AG_IDS.forEach((id,i)=>{const e={a:'orc',b:id,k:i%2?.22:-.22,sp:1};e.c=bend('orc',id,e.k);EDGE[eKey('orc',id)]=e;DRAW.push(e);EDGE[eKey(id,'orc')]={a:id,b:'orc',k:-e.k,sp:1,rev:e}});
function drift(T){for(const k in BP){const a=k==='orc'?2:k[0]==='s'?2.5:6;NP[k][0]=BP[k][0]+Math.sin(T*.45+PH[k])*a;NP[k][1]=BP[k][1]+Math.cos(T*.38+PH[k]*1.3)*a*.8}
 for(const key in EDGE){const e=EDGE[key];e.c=bend(e.a,e.b,e.k)}}
function ePt(e,t){const[x1,y1]=NP[e.a],[x2,y2]=NP[e.b],[cx,cy]=e.c,u=1-t;return[u*u*x1+2*u*t*cx+t*t*x2,u*u*y1+2*u*t*cy+t*t*y2]}
function eLen(e){let L=0,p=ePt(e,0);for(let i=1;i<=20;i++){const q=ePt(e,i/20);L+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q}return L}
Object.values(EDGE).forEach(e=>{if(!e.c)e.c=bend(e.a,e.b,e.k);e.len=eLen(e)});
const MAIN=['pg','kq','kl','ps','kn','vf','pn','mn','tb','pub','ev'];
const MSG={'pg>kq':['6 laporan baru KM 47, tolong cek','Data sensor Cipularang masuk','Aduan WA baru, ada nomor kartu'],
 'kq>kl':['KM, jam, sumber valid ✓','Duplikat digabung, teruskan','Nomor kartu sudah disamarkan'],
 'kl>ps':['Jenis krisis · ruas Japek','Rutin · pakai template contraflow','Sensitif · kategori tarif'],
 'ps>kn':['Draf inti siap','Draf v2 sudah direvisi','Draf update "lajur 4 dibuka"'],
 'kn>vf':['Versi 9 kanal, mohon dicek','Teks VMS 38 karakter','Caption IG + story siap'],
 'vf>ps':['KM tertulis 74, harus 47. Ulangi','Jam tidak cocok TCC, revisi'],
 'vf>pn':['Fakta cocok data TCC ✓','KM, jam, lajur sesuai ✓'],
 'pn>mn':['△ Tambah kalimat empati','✓ Aman, tidak ada catatan','△ Hindari janji "normal 1 jam"'],
 'mn>tb':['Disetujui Supervisor','Disetujui, terbit sekarang'],
 'tb>pub':['Terbit di 8 kanal','Terjadwal 06.00 · 9 kanal'],
 'pub>ev':['Balasan publik masuk','Pertanyaan lanjutan masuk'],
 'ev>ps':['Banyak tanya jam normal, siapkan update','Info sudah usang, siapkan ralat'],
 'ev>pg':['Pantau sentimen 30 menit lagi','Pantau mention KM 47'],
 'orc>':['Prioritaskan kejadian KM 47','Pakai jalur cepat (krisis)','Cek ulang sebelum diteruskan','Tahan dulu, tunggu data TCC'],
 '>orc':['Selesai, diteruskan','Butuh data TCC terbaru','Ada temuan, minta kirim ulang','Antrean 3 item']};
const NM=id=>id==='orc'?'Orchestrator':id==='pub'?'Publik':byId(id)?byId(id).nm:id;
let BB=[],TALK=new Set(),TLOG=[],ACT=new Set(),HOV=null;
const pickMsg=(a,b)=>{const L=MSG[a+'>'+b]||(a==='orc'?MSG['orc>']:b==='orc'?MSG['>orc']:null);return L?L[Math.floor(Math.random()*L.length)]:null};
function bubble(a,b,txt,x,y,kind){const w=Math.min(300,txt.length*6.3+22);x=Math.max(w/2+4,Math.min(VW-4-w/2,x));
 const hit=yy=>(SELN&&CARD&&x+w/2>CARD.x-6&&x-w/2<CARD.x+CARD.w+6&&yy>CARD.y-16&&yy<CARD.y+CARD.h+16)||BB.some(o=>Math.abs(o.y-yy)<26&&Math.abs(o.x-x)<(o.w+w)/2+6)||[...AG_IDS,'orc'].some(k=>Math.abs(NP[k][1]-yy)<(k==='orc'?44:34)&&Math.abs(NP[k][0]-x)<w/2+(k==='orc'?30:20))||yy<14||yy>VH-14;
 const y0=y;for(let n=1;n<6&&hit(y);n++)y=y0+(n%2?1:-1)*Math.ceil(n/2)*24;if(hit(y))return;
 BB.push({life:2.4,a,b,x,y,w,txt,kind:kind||''});
 TLOG.unshift([ts(),NM(a),NM(b),txt,kind||'']);TLOG.length=Math.min(TLOG.length,6);talkLog()}
function talkLog(){const L=$('#gTalk');if(!L)return;L.innerHTML=TLOG.map((t,i)=>`<div class="${i===0?'new':''} ${t[4]}"><span>${esc(t[0])}</span><b>${esc(t[1])} → ${esc(t[2])}</b><em>${esc(t[3])}</em></div>`).join('')||'<div><em>Menunggu komunikasi antar agen…</em></div>'}
function onEdge(p){const a=p.route[p.i],b=p.route[p.i+1];if(!b||a[0]==='s')return;
 if(BB.length>=3||BB.some(x=>x.a===a&&x.b===b))return;if(p.kind==='o'&&Math.random()>.45)return;
 const txt=p.kind==='h'&&a==='pg'?'Cuitan "KM 74" masuk, tolong cek':pickMsg(a,b);if(!txt)return;
 const e=EDGE[eKey(a,b)],m=ePt(e,.5);bubble(a,b,txt,m[0],m[1]+(m[1]<120?30:m[1]>250?-30:-22),a==='vf'&&b==='ps'?'x':p.kind==='o'?'o':'')}
let netBuilt=false,PK=[],lastSpawn=0,lastOrc=0,lastT=0,CV=null,CX=null,GS=1,DPR=1;
const nodeOff=id=>id!=='mn'&&AG_IDS.includes(id)&&(STOP||PAUSE.has(id));
const DUST=Array.from({length:90},()=>({x:Math.random()*VW,y:Math.random()*VH,s:1+Math.random()*2.6,v:4+Math.random()*10,ph:Math.random()*6.3,b:Math.random()<.75}));
function netSize(){if(!CV)return;const w=CV.parentElement.clientWidth||1000;DPR=Math.min(1.5,window.devicePixelRatio||1);GS=w/VW;
 CV.style.width=w+'px';CV.style.height=(VH*GS)+'px';CV.width=Math.round(w*DPR);CV.height=Math.round(VH*GS*DPR)}
function hitNode(ev){const r=CV.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*VW,y=(ev.clientY-r.top)/r.height*VH;
 if(SELN&&CARD&&x>CARD.x&&x<CARD.x+CARD.w&&y>CARD.y&&y<CARD.y+CARD.h)return '#card';
 for(const id of [...AG_IDS,'orc']){const[nx,ny]=NP[id];if(Math.hypot(nx-x,ny-y)<(id==='orc'?34:26))return id}
 for(const id of ['s1','s2','s3','s4','pub']){const[nx,ny]=NP[id],w=id==='pub'?80:96;if(Math.abs(nx-x)<w/2&&Math.abs(ny-y)<15)return id}return null}
let SELN=null,CARD=null,SELT=0;
const SRC={s1:['TCC','Data resmi operasional',['14.31 · Status lajur KM 47: lajur 3–4 ditutup','14.29 · CCTV KM 47: antrean 2,1 km','14.27 · Patroli tiba di lokasi']],
 s2:['Medsos','Mention dan pertanyaan publik',['14.32 · @rkur***: pekerjaan KM 35 masih ada?','14.30 · @dian***: terima kasih info Japek','14.28 · Cuitan "KM 74" (ditahan)']],
 s3:['Media','Berita media daring',['14.20 · Portal: kecelakaan di Japek arah Cikampek','13.55 · Klarifikasi tarif dimuat ulang','12.58 · "Tarif naik 30%" (ditahan, hoaks)']],
 s4:['Call center','Aduan telepon, WhatsApp, aplikasi',['14.14 · Toilet rest area KM 57 rusak','14.02 · Transaksi gagal GT Bekasi Timur','13.52 · Saldo terpotong dua kali']],
 pub:['Publik','Respons setelah info terbit',['14.31 · "Lajur 4 kapan dibuka?"','14.30 · "Terima kasih infonya"','14.26 · "Saldo saya kepotong, gimana?"']]};
function netBuild(){netBuilt=true;CV=$('#gNet');CX=CV.getContext('2d');netSize();window.addEventListener('resize',netSize);
 CV.addEventListener('mousemove',e=>{HOV=hitNode(e);CV.style.cursor=HOV&&HOV!=='#card'?'pointer':'default'});
 CV.addEventListener('mouseleave',()=>HOV=null);
 CV.addEventListener('click',e=>{const id=hitNode(e);if(id==='#card')return;if(!id){SELN=null;return}SELN=SELN===id?null:id;SELT=performance.now();if(!AG_IDS.includes(id)&&id!=='orc')return;if(mode==='sc')stopSc();pick=id;showRules=false;flow();panel()})}
function netCls(){const W=$('#gNetW');if(W)W.classList.toggle('stop',STOP)}
function spawn(route,kind){const pk={route,i:0,t:0,kind,wait:0,fade:0};PK.push(pk);onEdge(pk)}
function newData(){const src='s'+(1+Math.floor(Math.random()*4)),r=Math.random();let path=[src,...MAIN];
 if(r<.18)path=[src,'pg','kq'];
 else if(r<.32)path=[src,'pg','kq','kl','ps','kn','vf','ps','kn','vf','pn','mn','tb','pub','ev'];
 else if(r<.42)path=[...path,'ps'];
 spawn(path,r<.18?'h':'d')}
const GOLD='255,206,120',BLUE='90,180,255',RED='255,96,110',GREEN='70,225,160';
function curve(e,off){const[x1,y1]=NP[e.a],[x2,y2]=NP[e.b];CX.beginPath();CX.moveTo(x1,y1);CX.quadraticCurveTo(e.c[0]+off,e.c[1]-off*.6,x2,y2)}
function rrect(x,y,w,h,r){CX.beginPath();CX.moveTo(x+r,y);CX.arcTo(x+w,y,x+w,y+h,r);CX.arcTo(x+w,y+h,x,y+h,r);CX.arcTo(x,y+h,x,y,r);CX.arcTo(x,y,x+w,y,r);CX.closePath()}
function draw(now){
 const T=now/1000,c=CX;c.setTransform(GS*DPR,0,0,GS*DPR,0,0);c.shadowBlur=0;c.globalCompositeOperation='source-over';
 const bg=c.createLinearGradient(0,0,0,VH);bg.addColorStop(0,'#030812');bg.addColorStop(1,'#06132b');c.fillStyle=bg;c.fillRect(0,0,VW,VH);
 drift(T);const[ox,oy]=NP.orc;
 /* HUD: dotted grid, orbit rings with ticks, radar sweep, corner brackets */
 c.fillStyle='rgba(90,160,255,.07)';for(let gx=20;gx<VW;gx+=28)for(let gy=14;gy<VH;gy+=28)c.fillRect(gx,gy,1.2,1.2);
 c.save();c.translate(ox,oy);
 [[78,.9,[2,10]],[132,-.5,[40,14,6,14]],[205,.25,[90,30]],[300,-.12,[3,12]]].forEach(([r,sp,dash],i)=>{c.save();c.rotate(T*sp*.35);c.setLineDash(dash);c.strokeStyle=`rgba(${i%2?'255,206,120':'90,180,255'},${i===3?.10:.20})`;c.lineWidth=i===1?1.6:1;c.beginPath();c.ellipse(0,0,r,r*.62,0,0,6.3);c.stroke();c.restore()});
 c.setLineDash([]);c.save();c.rotate(-T*.2);for(let k=0;k<48;k++){const a=k/48*6.283,r1=96,r2=k%4?100:106;c.strokeStyle='rgba(120,190,255,.28)';c.lineWidth=1;c.beginPath();c.moveTo(Math.cos(a)*r1,Math.sin(a)*r1*.62);c.lineTo(Math.cos(a)*r2,Math.sin(a)*r2*.62);c.stroke()}c.restore();
 const sw=T*.8%6.283,sg=c.createRadialGradient(0,0,0,0,0,260);sg.addColorStop(0,'rgba(90,180,255,.16)');sg.addColorStop(1,'rgba(90,180,255,0)');
 c.scale(1,.62);c.fillStyle=sg;c.beginPath();c.moveTo(0,0);c.arc(0,0,260,sw,sw+.55);c.closePath();c.fill();c.restore();
 c.strokeStyle='rgba(120,190,255,.45)';c.lineWidth=1.4;[[8,8,1,1],[VW-8,8,-1,1],[8,VH-8,1,-1],[VW-8,VH-8,-1,-1]].forEach(([x,y,dx,dy])=>{c.beginPath();c.moveTo(x,y+dy*18);c.lineTo(x,y);c.lineTo(x+dx*18,y);c.stroke()});
 c.font='700 9.5px ui-monospace, Menlo, monospace';c.fillStyle='rgba(140,200,255,.55)';c.textAlign='left';c.fillText('AGENT MESH · DEMO',18,VH-14);
 c.textAlign='right';c.fillText((STOP?'STATUS: DIHENTIKAN':'STATUS: AKTIF')+' · '+ts(),VW-18,VH-14);
 /* light beam onto the Orchestrator */
 c.globalCompositeOperation='lighter';
 const bm=c.createLinearGradient(ox,0,ox,oy+60);bm.addColorStop(0,'rgba(60,150,230,.0)');bm.addColorStop(.35,'rgba(60,150,230,.10)');bm.addColorStop(1,'rgba(60,150,230,.20)');
 c.fillStyle=bm;c.beginPath();c.moveTo(ox-40,-10);c.lineTo(ox+40,-10);c.lineTo(ox+150,VH);c.lineTo(ox-150,VH);c.closePath();c.fill();
 /* drifting light dust */
 DUST.forEach(d=>{d.y-=d.v*0.016;if(d.y<-5){d.y=VH+5;d.x=Math.random()*VW}const tw=.35+.65*Math.abs(Math.sin(T*1.3+d.ph));
  c.fillStyle=d.b?`rgba(${BLUE},${(.55*tw).toFixed(2)})`:`rgba(${GOLD},${(.5*tw).toFixed(2)})`;c.fillRect(d.x,d.y,d.s,d.s);c.globalAlpha=.25;c.fillRect(d.x-d.s,d.y-d.s,d.s*3,d.s*3);c.globalAlpha=1});
 /* filaments */
 DRAW.forEach(e=>{const on=ACT.has(eKey(e.a,e.b))||ACT.has(eKey(e.b,e.a))||(SELN&&(e.a===SELN||e.b===SELN)&&!e.sp)||(SELN==='orc'&&e.sp);const col=e.sp?BLUE:e.fb?(on&&e.a==='vf'?RED:GOLD):GOLD;
  const n=e.sp?1:on?3:2;if(on){curve(e,0);c.strokeStyle=`rgba(${col},.10)`;c.lineWidth=9;c.stroke();c.strokeStyle=`rgba(${col},.22)`;c.lineWidth=4;c.stroke()}
  for(let k=0;k<n;k++){const off=(k-(n-1)/2)*3.2+Math.sin(T*1.6+k*2+e.len)*1.2;curve(e,off);
   if(e.fb&&!on)c.setLineDash([3,6]);else c.setLineDash([]);
   c.strokeStyle=`rgba(${col},${on?(k===1?.95:.55):(e.sp?.10:e.fb?.22:.20)})`;c.lineWidth=on?(k===1?1.8:1):.8;c.shadowColor=`rgb(${col})`;c.stroke()}
  c.setLineDash([]);
  if(on){/* travelling sparkles along an active filament */for(let k=0;k<3;k++){const t=((T*0.9+k/3)%1),q=ePt(e,t);c.fillStyle=`rgba(${col},.9)`;c.beginPath();c.arc(q[0],q[1],1.4,0,6.3);c.fill()}}
 });
 /* feedback labels */
 c.font='600 11px Plus Jakarta Sans, system-ui, sans-serif';c.textAlign='center';
 NF.forEach(([a,b,l])=>{const m=ePt(EDGE[eKey(a,b)],b==='pg'?.78:.5),w=l.length*5.6+12;rrect(m[0]-w/2,m[1]-9,w,17,8.5);c.fillStyle='rgba(3,8,18,.85)';c.fill();c.fillStyle='rgba(224,186,100,.9)';c.fillText(l,m[0],m[1]+3.5)});
 /* packets as comets */
 PK.forEach(p=>{const a=p.route[p.i],b=p.route[p.i+1],e=b&&EDGE[eKey(a,b)];if(!e)return;const col=p.kind==='h'?RED:p.kind==='o'?BLUE:GOLD;const al=p.fade?Math.max(0,p.fade/.9):1;
  for(let k=9;k>=0;k--){const t=Math.max(0,Math.min(1,p.t-k*.018)),q=ePt(e,t);c.fillStyle=`rgba(${col},${(al*(1-k/10)*.9).toFixed(2)})`;c.shadowColor=`rgb(${col})`;c.beginPath();c.arc(q[0],q[1],k?2.6-k*.18:p.kind==='o'?3.2:4.2,0,6.3);c.fill()}
  const q=ePt(e,Math.min(1,p.t));c.fillStyle=`rgba(${col},${(al*.22).toFixed(2)})`;c.beginPath();c.arc(q[0],q[1],10,0,6.3);c.fill();c.fillStyle=`rgba(255,255,255,${al.toFixed(2)})`;c.beginPath();c.arc(q[0],q[1],1.6,0,6.3);c.fill()});
 c.globalCompositeOperation='source-over';
 /* source and public pills */
 ['s1','s2','s3','s4','pub'].forEach(k=>{const[x,y,l]=NP[k],w=k==='pub'?80:96;rrect(x-w/2,y-14,w,28,14);c.fillStyle='rgba(8,22,48,.85)';c.fill();
  c.strokeStyle=k==='pub'?`rgba(${GOLD},.8)`:`rgba(${BLUE},.6)`;c.lineWidth=1.2;c.shadowColor=k==='pub'?`rgb(${GOLD})`:`rgb(${BLUE})`;c.stroke();
  c.fillStyle=k==='pub'?'#ffe3a6':'#cfe6ff';c.font='700 12px Plus Jakarta Sans, system-ui, sans-serif';c.fillText(l,x,y+4.5)});
 /* agent orbs */
 AG_IDS.concat('orc').forEach(id=>{const a=byId(id),s=stOf(a),[x,y]=NP[id],R=id==='orc'?30:21,talk=TALK.has(id),sel=pick===id&&mode==='ag',run=RUN===id;
  const col=s==='ps'?RED:s==='hm'?GOLD:talk||run?GOLD:s==='w'?GREEN:BLUE;const pulse=s==='w'||talk||run?.5+.5*Math.sin(T*3+x):0;
  c.globalCompositeOperation='lighter';
  const halo=c.createRadialGradient(x,y,R*.2,x,y,R*(talk||run?2.6:2.1));halo.addColorStop(0,`rgba(${col},${(.35+.2*pulse).toFixed(2)})`);halo.addColorStop(1,`rgba(${col},0)`);
  c.fillStyle=halo;c.beginPath();c.arc(x,y,R*2.6,0,6.3);c.fill();c.globalCompositeOperation='source-over';
  const core=c.createRadialGradient(x-R*.3,y-R*.3,1,x,y,R);core.addColorStop(0,id==='orc'?'#2a4f8a':'#173563');core.addColorStop(1,'#081a38');
  c.fillStyle=core;c.beginPath();c.arc(x,y,R,0,6.3);c.fill();
  c.strokeStyle=`rgba(${col},${(.75+.25*pulse).toFixed(2)})`;c.lineWidth=talk||run||sel?2.6:1.6;c.shadowColor=`rgb(${col})`;
  if(talk||run){c.save();c.strokeStyle=`rgba(${col},.25)`;c.lineWidth=8;c.beginPath();c.arc(x,y,R+2,0,6.3);c.stroke();c.restore()}if(s==='hm')c.setLineDash([4,3]);c.beginPath();c.arc(x,y,R,0,6.3);c.stroke();c.setLineDash([]);
  if(sel||HOV===id){c.strokeStyle=`rgba(${BLUE},.9)`;c.lineWidth=1.4;c.shadowColor=`rgb(${BLUE})`;c.beginPath();c.arc(x,y,R+6,0,6.3);c.stroke()}
  if(id==='orc'){/* rotating rings */for(let k=0;k<2;k++){c.save();c.translate(x,y);c.rotate(T*(k?-.6:.9));c.strokeStyle=`rgba(${GOLD},.55)`;c.lineWidth=1;c.setLineDash([10,7]);c.beginPath();c.ellipse(0,0,R+13+k*7,(R+13+k*7)*.42,0,0,6.3);c.stroke();c.restore()}c.setLineDash([])}
  c.textAlign='center';
  if(id==='orc'){c.fillStyle='#ffd776';c.shadowColor='#ffcf6e';c.font='800 20px system-ui';c.fillText('◆',x,y+7)}else{c.fillStyle='#f2f6ff';c.font='800 14px Plus Jakarta Sans, system-ui, sans-serif';c.fillText(a.no.split(' ')[0],x,y+5)}
  c.fillStyle=talk?'#ffe3a6':'#c7d6ec';c.font='600 12px Plus Jakarta Sans, system-ui, sans-serif';const LP={pg:[0,-R-11,'center'],kq:[0,-R-11,'center'],kl:[R+9,4,'left'],kn:[R+9,4,'left'],tb:[-R-9,4,'right'],mn:[0,-R-11,'center'],orc:[0,R+44,'center']}[id]||[0,R+19,'center'];c.textAlign=LP[2];c.fillText(id==='orc'?'Orchestrator':a.nm,x+LP[0],y+LP[1]);c.textAlign='center'});
 /* live progress ring around every working agent */
 AG_IDS.concat('orc').forEach(id=>{const a=byId(id),s=stOf(a);if(s!=='w')return;a.prd=a.prd??a.pr;if(a.pr<a.prd-30)a.prd=a.pr;else a.prd+=(a.pr-a.prd)*.06;
  const[x,y]=NP[id],R=(id==='orc'?30:21)+5;c.strokeStyle='rgba(70,225,160,.18)';c.lineWidth=2.4;c.beginPath();c.arc(x,y,R,0,6.283);c.stroke();
  c.strokeStyle='rgba(120,240,190,.95)';c.beginPath();c.arc(x,y,R,-1.5708,-1.5708+6.283*Math.min(1,a.prd/100));c.stroke()});
 /* message bubbles */
 BB.forEach(b=>{const al=Math.min(1,b.life/.5),col=b.kind==='x'?RED:b.kind==='o'?BLUE:GOLD;c.globalAlpha=al;rrect(b.x-b.w/2,b.y-13,b.w,25,12.5);c.fillStyle='rgba(4,12,30,.92)';c.fill();
  c.strokeStyle=`rgba(${col},.25)`;c.lineWidth=6;c.stroke();c.strokeStyle=`rgb(${col})`;c.lineWidth=1.3;c.stroke();
  c.fillStyle=b.kind==='x'?'#ffc8cd':b.kind==='o'?'#dcecff':'#fff1cc';c.font='700 11.5px Plus Jakarta Sans, system-ui, sans-serif';c.fillText(b.txt,b.x,b.y+4);c.globalAlpha=1});
 /* HUD card for the clicked element */
 CARD=null;if(SELN){const id=SELN,isA=AG_IDS.includes(id)||id==='orc',a=isA?byId(id):null,[nx,ny]=NP[id],W=300,H=isA?166:128,ap=Math.min(1,(now-SELT)/220);
  let x=nx>VW/2?nx-W-40:nx+40,y=Math.max(10,Math.min(VH-H-10,ny-H/2));CARD={x,y,w:W,h:H};
  c.globalAlpha=ap;c.strokeStyle='rgba(255,206,120,.55)';c.lineWidth=1;c.setLineDash([3,4]);c.beginPath();c.moveTo(nx,ny);c.lineTo(nx>VW/2?x+W:x,y+22);c.stroke();c.setLineDash([]);
  rrect(x,y,W,H,12);c.fillStyle='rgba(3,10,26,.94)';c.fill();c.strokeStyle='rgba(255,206,120,.22)';c.lineWidth=7;c.stroke();c.strokeStyle='rgba(255,206,120,.9)';c.lineWidth=1.3;c.stroke();
  c.textAlign='left';const wrap=(t,mw,max)=>{const out=[];let ln='';for(const w of String(t).split(' ')){const tt=ln?ln+' '+w:w;if(c.measureText(tt).width>mw&&ln){out.push(ln);ln=w}else ln=tt}out.push(ln);if(out.length>max){out.length=max;out[max-1]=out[max-1].replace(/\s*\S*$/,'')+'…'}return out};
  if(isA){const s=stOf(a),stc=s==='ps'?'#ff9aa3':s==='hm'?'#ffd776':s==='w'?'#7ff0c0':'#9fb3cf';
   c.font='800 13.5px Plus Jakarta Sans, system-ui, sans-serif';c.fillStyle='#ffe3a6';c.fillText(id==='orc'?'◆ Orchestrator':a.nm,x+14,y+24);
   c.font='700 10.5px ui-monospace, Menlo, monospace';c.fillStyle=stc;c.textAlign='right';c.fillText(({w:'● BEKERJA',i:'MENUNGGU',hm:'MENUNGGU KEPUTUSAN',ps:'DIJEDA'})[s],x+W-14,y+24);c.textAlign='left';
   c.font='600 11.5px Plus Jakarta Sans, system-ui, sans-serif';c.fillStyle='#e6eefb';wrap(s==='ps'?'Agen dijeda, data baru menunggu':a.now[0],W-28,2).forEach((l,i)=>c.fillText(l,x+14,y+46+i*15));
   const pr=s==='w'?(a.prd??a.pr):s==='ps'?0:100,by=y+80;rrect(x+14,by,W-70,7,3.5);c.fillStyle='rgba(120,150,190,.2)';c.fill();
   if(pr>0){rrect(x+14,by,(W-70)*pr/100,7,3.5);const gg=c.createLinearGradient(x+14,0,x+W-56,0);gg.addColorStop(0,'#46e1a0');gg.addColorStop(1,'#ffce78');c.fillStyle=s==='w'?gg:'rgba(255,206,120,.6)';c.fill()}
   c.font='700 11px ui-monospace, Menlo, monospace';c.fillStyle='#ffe3a6';c.textAlign='right';c.fillText(s==='w'?Math.round(pr)+'%':s==='ps'?'—':'siap',x+W-14,by+7);c.textAlign='left';
   c.font='500 10.5px Plus Jakarta Sans, system-ui, sans-serif';(a.log||[]).slice(0,3).forEach((l,i)=>{c.fillStyle=i?'rgba(190,206,230,.65)':'#cfe0f5';c.fillText((l[0]+' · '+wrap(l[2],W-80,1)[0]),x+14,y+108+i*15)});
   c.fillStyle='rgba(140,200,255,.7)';c.font='600 10px Plus Jakarta Sans, system-ui, sans-serif';c.fillText(wrap((a.from||'')+' → '+(a.to||''),W-28,1)[0],x+14,y+H-10)}
  else{const d=SRC[id];c.font='800 13.5px Plus Jakarta Sans, system-ui, sans-serif';c.fillStyle='#ffe3a6';c.fillText(d[0],x+14,y+24);
   c.font='700 10.5px ui-monospace, Menlo, monospace';c.fillStyle='#7ff0c0';c.textAlign='right';c.fillText(id==='pub'?'● MENERIMA':'● MENGALIR',x+W-14,y+24);c.textAlign='left';
   c.font='600 11px Plus Jakarta Sans, system-ui, sans-serif';c.fillStyle='#9fb3cf';c.fillText(d[1],x+14,y+43);
   const sh=(T*1.2)%1;rrect(x+14,y+52,W-28,4,2);c.fillStyle='rgba(120,150,190,.2)';c.fill();rrect(x+14+(W-28)*Math.max(0,sh-.25),y+52,(W-28)*.25,4,2);c.fillStyle='rgba(255,206,120,.85)';c.fill();
   c.font='500 11px Plus Jakarta Sans, system-ui, sans-serif';d[2].forEach((l,i)=>{c.fillStyle=i?'rgba(200,215,235,.7)':'#e6eefb';c.fillText(wrap(l,W-28,1)[0],x+14,y+76+i*17)})}
  c.globalAlpha=1;c.textAlign='center'}
}
function netStep(now){
 const dt=Math.min(.05,(now-(lastT||now))/1000);lastT=now;
 if(!$('#agv')||$('#agv').hidden||!CV){requestAnimationFrame(netStep);return}
 if(CV.width<10)netSize();
 if(!STOP&&mode!=='sc'&&now-lastSpawn>950){lastSpawn=now;newData()}
 if(mode==='sc'&&RUN&&now-lastSpawn>650&&AG_IDS.includes(RUN)){lastSpawn=now;spawn(['orc',RUN],'o')}
 if(!STOP&&mode!=='sc'&&now-lastOrc>800){lastOrc=now;const w=AG_IDS.filter(id=>stOf(byId(id))==='w');if(w.length){const id=w[Math.floor(Math.random()*w.length)];spawn(Math.random()<.5?['orc',id]:[id,'orc'],'o')}}
 netCls();
 PK=PK.filter(p=>{
  if(p.fade){p.fade-=dt;return p.fade>0}
  const a=p.route[p.i],b=p.route[p.i+1];
  if(b===undefined){if(p.kind==='h'){p.fade=.9;p.i--;p.t=1;if(BB.length<3)bubble('kq','orc','Ditahan: KM tidak cocok data TCC',NP.kq[0],NP.kq[1]+40,'x');return true}return false}
  const e=EDGE[eKey(a,b)];if(!e)return false;
  if(p.t>=1){if(nodeOff(b)&&p.route[p.i+2]!==undefined){}else if(b==='mn'&&p.wait<1.1){p.wait+=dt}else{p.i++;p.t=0;p.wait=0;onEdge(p)}}
  else p.t=Math.min(1,p.t+dt*(p.kind==='o'?260:190)/e.len);
  return true});
 ACT=new Set();PK.forEach(p=>{const a=p.route[p.i],b=p.route[p.i+1];if(b&&!p.fade)ACT.add(a+'>'+b)});
 BB=BB.filter(x=>(x.life-=dt)>0);const tk=new Set();BB.forEach(x=>{tk.add(x.a);tk.add(x.b)});TALK=tk;
 draw(now);requestAnimationFrame(netStep);
}
const _AGr=window.AGrender;window.AGrender=()=>{_AGr();if(!netBuilt){netBuild();requestAnimationFrame(netStep)}else netSize()};
{const cc=$$('.nv').find(n=>n.textContent.includes('Command Center'));if(cc&&!$('#agNav')){const n=document.createElement('div');n.className='nv';n.id='agNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">✦</span>Agen AI';n.onclick=()=>window.ICCshow('ag');cc.after(n)}}
}
