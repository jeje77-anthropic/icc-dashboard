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
let STOP=false;const PAUSE=new Set();let pick=null,mode='ag',showRules=false,showHeld=false,showAuto=false;
const stOf=a=>a.id==='mn'?'hm':(STOP||PAUSE.has(a.id))?'ps':a.st;
const STL={w:'bekerja',i:'menunggu',hm:'menunggu',ps:'dijeda'};
const LIVE={w:'● sedang bekerja',i:'menunggu',hm:'menunggu keputusan',ps:'dijeda'};
let RUN=null;
function flow(){const F=$('#gFlow');if(!F)return;
 F.innerHTML=A.map(a=>{const s=stOf(a),cl=(pick===a.id&&mode==='ag'?' pick':'')+(RUN===a.id?' run':'');
  if(a.orc)return`<div class="ga-orc${cl}" data-a="${a.id}"><b>◆ Orchestrator</b><span class="d">${esc(a.d)}</span><span class="ga-st ${s}"><i></i>${STL[s]}</span></div>`;
  const lv=lvOf(a);return`<div class="ga-ag${a.hl?' hl':''}${a.hu?' hu':''}${cl}" data-a="${a.id}"><span class="n">${esc(a.no)}</span><b>${esc(a.nm)}</b><p>${esc(a.d)}</p><span class="ga-lv ${lv[0]}">${esc(lv[1])}</span><span class="ga-st ${s}"><i></i>${STL[s]}</span></div>`}).join('');
 $$('#gFlow [data-a]').forEach(e=>e.onclick=()=>{if(mode==='sc')stopSc();pick=e.dataset.a;showRules=false;flow();panel()});
}
function logHtml(a){return a.log.slice(0,8).map((l,i)=>`<div class="${l[3]?'new':''}"><span>${esc(l[0])}</span><em class="${i===0&&stOf(a)==='w'?'cur':l[1]}">${esc(l[2])}${i===0&&stOf(a)==='w'?' …':''}</em></div>`).join('')}
function panel(){
 const P=$('#gPanel');if(!P)return;
 if(mode==='sc'){P.hidden=false;return scPanel()}
 if(!pick){P.hidden=true;return}P.hidden=false;
 const X='<button class="g3-x" data-b="x" title="Tutup">×</button>';
 if(!byId(pick)){const src=SRC[pick];P.innerHTML=`${X}<h3>${esc(NM(pick))} <span class="ga-live w">${src?'● sumber data':'● penerima informasi'}</span></h3>
  <div class="ga-now"><small>${src?'SEDANG MENGIRIM':'SEDANG MENERIMA'}</small><b>${esc(src?'Data '+src+' mengalir ke Pengumpul':'Informasi yang sudah disetujui')}</b><p>${esc(src?'Setiap data dicatat asal dan jamnya, lalu dicek Penjaga Kualitas Data sebelum dipakai.':'Info terbit di kanal publik. Balasan dan pertanyaan lanjutan dipantau agen Evaluasi lalu diteruskan ke Percakapan Medsos.')}</p></div>
  <div class="ga-lg">${TLOG.filter(l=>l[1]===NM(pick)||l[2]===NM(pick)).map(l=>`<div><span>${esc(l[0])}</span><em>${esc(l[1])} → ${esc(l[2])}: ${esc(l[3])}</em></div>`).join('')||''}</div>${TLOG.some(l=>l[1]===NM(pick)||l[2]===NM(pick))?'':'<p class="ga-h">Menunggu aliran data berikutnya…</p>'}`;
  P.querySelector('[data-b="x"]').onclick=()=>{pick=null;SELN=null;panel()};return}
 const a=byId(pick),s=stOf(a);
 P.innerHTML=`${X}<h3>${esc(a.nm)} <span class="ga-live ${s}">${LIVE[s]}</span></h3><p class="ga-h" style="margin:2px 0 10px">${esc(a.d||'')}</p>
 <div class="ga-now"><small>${s==='ps'?'DIJEDA':s==='w'?'SEDANG DIKERJAKAN':'STATUS'}</small><b>${esc(s==='ps'?'Agen dijeda, tidak memproses data baru':a.now[0])}</b><p>${esc(s==='ps'?'Data yang masuk menunggu sampai agen dijalankan lagi.':a.now[1])}</p>${s==='w'?`<div class="ga-bar"><i style="width:${a.pr}%"></i></div>`:''}</div>
 <div class="ga-lg" id="gLog">${logHtml(a)}</div>
 <div class="ga-io"><div><b>MENERIMA DARI</b>${esc(a.from)}</div><div><b>MENGIRIM KE</b>${esc(a.to)}</div></div>
 ${showRules?`<div class="ga-rules">${a.rules.map(r=>`<div>• ${esc(r)}</div>`).join('')}</div>`:''}
 <div class="ga-ab">${a.id==='mn'?'<button class="s-btn y sm" data-b="rv">Buka Review &amp; Approval →</button>':`<button class="s-btn sm" data-b="ps">${PAUSE.has(a.id)?'▶ Jalankan agen ini':'⏸ Jeda agen ini'}</button>`}
 <button class="s-btn sm" data-b="ru">${showRules?'Tutup aturan':'Lihat aturan pengecekan'}</button>${a.id==='kq'?`<button class="s-btn sm" data-b="hd">${showHeld?'Tutup data ditahan':'Lihat data ditahan'}</button>`:''}${a.id==='orc'?`<button class="s-btn sm" data-b="au">${showAuto?'Tutup pengaturan otonomi':'Pengaturan otonomi'}</button>`:''}</div>
  ${showHeld?'<div class="g3-sec"><b>Data ditahan</b><p class="ga-h">Tidak ditampilkan di dashboard dan tidak dipakai AI sampai dicek petugas.</p><div id="gHeld"></div></div>':''}
  ${showAuto?'<div class="g3-sec"><b>Pengaturan otonomi</b><p class="ga-h">Apa yang boleh dijalankan AI sendiri. Setiap perubahan tercatat di log audit.</p><div id="gAuto"></div></div>':''}`;
  if(showHeld)held();if(showAuto)auto();
 $$('[data-b]',P).forEach(b=>b.onclick=()=>{const k=b.dataset.b;
  if(k==='rv')return window.ICCshow('rv');
  if(k==='ru'){showRules=!showRules;return panel()}
   if(k==='x'){pick=null;SELN=null;return panel()}
   if(k==='hd'){showHeld=!showHeld;return panel()}
   if(k==='au'){showAuto=!showAuto;return panel()}
  if(k==='ps'){if(PAUSE.has(a.id)){PAUSE.delete(a.id);toast('▶ '+a.nm+' berjalan lagi');audit('Agen dijalankan',a.nm)}else{PAUSE.add(a.id);toast('⏸ '+a.nm+' dijeda','o');audit('Agen dijeda',a.nm)}flow();panel()}});
}
/* live simulation */
function tick(){
 if(!$('#agv')||$('#agv').hidden||mode==='sc')return;
 A.forEach(a=>{if(stOf(a)!=='w')return;a.pr+=7+Math.floor(Math.random()*9);if(a.pr>=100)a.pr=12;
  if(a.id===pick||Math.random()<.35){const p=a.pool[a.k];a.k=(a.k+1)%a.pool.length;a.log.forEach(l=>l[3]=0);a.log.unshift([ts(),p[0],p[1],1]);a.log.length=Math.min(a.log.length,20)}});
 const a=byId(pick);if(a&&stOf(a)==='w'){const L=$('#gLog');if(L)L.innerHTML=logHtml(a);const b=$('#gPanel .ga-bar i');if(b)b.style.width=a.pr+'%'}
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
 $$('[data-b]',P).forEach(b=>b.onclick=()=>{const k=b.dataset.b;if(k==='rv'){stopSc();window.ICCshow('rv')}else if(k==='re')startSc();else{stopSc();pick=null;SELN=null;flow();panel()}});
}
function startSc(){clearInterval(tm);mode='sc';si=0;RUN=null;flow();panel();
 tm=setInterval(()=>{const S=SC[sc][1];si++;RUN=si<=S.length?S[si-1][0]:null;if(si>S.length){clearInterval(tm);RUN=null;si=S.length}flow();scPanel()},1300);audit('Putar skenario',SC[sc][0])}
function stopSc(){clearInterval(tm);mode='ag';RUN=null}
/* held data */
const H=[['14.03','2 cuitan menyebut "kecelakaan KM 74 Japek"','KM tidak cocok dengan data TCC (KM 47)','Abaikan','Isi cuitan: "Kecelakaan di KM 74 Japek, macet parah." Data TCC mencatat kejadian di KM 47 arah Cikampek.'],
 ['13.41','Data sensor kecepatan Cikampek–Padalarang','Data terlambat 25 menit dari jadwal','Pakai tetap','Kiriman terakhir 13.16. Kecepatan rata-rata yang tercatat bisa sudah berubah.'],
 ['12.58','Berita portal "tarif tol naik 30% Januari"','Tidak ada sumber resmi tarif','Tandai hoaks','Berita tidak menyebut SK atau pejabat. Data tarif resmi tidak berubah.'],
 ['11.20','Aduan WA dengan nomor kartu lengkap','Data pribadi · disamarkan dulu','Samarkan','Nomor kartu akan ditampilkan sebagai 6032 •••• •••• 1188 sebelum diteruskan ke Manajemen Aduan Publik.']];
const OPEN=new Set();
function held(){
 if(!$('#gHeld'))return;$('#gHeld').innerHTML=H.map((h,i)=>`<div class="ga-hd"><span class="s">${esc(h[0])}</span><span>${esc(h[1])}</span><span class="w">${esc(h[2])}</span><span class="a"><button class="s-btn sm" data-h="v" data-i="${i}">${OPEN.has(h[1])?'Tutup':'Lihat'}</button><button class="s-btn sm" data-h="a" data-i="${i}">${esc(h[3])}</button></span>${OPEN.has(h[1])?`<span class="dt">${esc(h[4])}</span>`:''}</div>`).join('')||'<p class="ga-emp">✓ Tidak ada data yang ditahan.</p>';
 $$('#gHeld [data-h]').forEach(b=>b.onclick=()=>{const h=H[+b.dataset.i];if(b.dataset.h==='v'){OPEN.has(h[1])?OPEN.delete(h[1]):OPEN.add(h[1]);return held()}
  H.splice(+b.dataset.i,1);toast('✓ '+h[3]+': '+h[1]);audit('Data ditahan · '+h[3],h[1]);held()});
}
function auto(){
 if(!$('#gAuto'))return;$('#gAuto').innerHTML=AROW.map(r=>`<div class="ga-au"><div><b>${esc(r[1])}</b><span>${esc(r[2])}</span></div><div class="ga-seg">${['p','t','m'].map(k=>`<i data-r="${r[0]}" data-k="${k}" class="${AUTO[r[0]]===k?'on '+k:''}${r[3].includes(k)?' lock':''}">${k==='p'?'Penuh':k==='t'?'Terbatas':'Manusia'}</i>`).join('')}</div></div>`).join('');
 $$('#gAuto [data-k]').forEach(e=>e.onclick=()=>{const r=AROW.find(x=>x[0]===e.dataset.r),k=e.dataset.k;
  if(r[3].includes(k))return toast('🔒 Dikunci kebijakan: '+(r[0]==='data'?'lapisan data tidak perlu persetujuan satu per satu':'keputusan ini selalu di tangan manusia'),'o');
  if(AUTO[r[0]]===k)return;AUTO[r[0]]=k;toast('Otonomi "'+r[1]+'" → '+LV[k],'b');audit('Ubah otonomi',r[1]+' → '+LV[k]);auto();flow()});
}
let built=false;
function bind(){built=true;$('#gBack').onclick=()=>window.ICCshow('dash');$('#gPlay').onclick=()=>startSc();
 $('#gStop').onclick=()=>{STOP=!STOP;const b=$('#gStop');b.classList.toggle('on',STOP);b.textContent=STOP?'▶ Jalankan lagi semua agen':'■ Hentikan semua agen otomatis';
  toast(STOP?'■ Semua agen otomatis dihentikan. Data baru menunggu.':'▶ Semua agen berjalan lagi',STOP?'o':'g');audit(STOP?'Hentikan semua agen':'Jalankan semua agen','tombol stop');flow();if(mode==='ag')panel()}}
window.AGrender=()=>{if(!built)bind();flow();panel()};
/* ---- Interaksi antar agen: tata surya 3D (DEMO). Orchestrator = matahari, agen = planet, sumber data = bulan ---- */
const AG_IDS=['pg','kq','kl','ps','kn','vf','pn','mn','tb','ev'];
const SRC={s1:'TCC',s2:'Medsos',s3:'Media',s4:'Call center'};
/* orbit: radius, kecepatan (rad/detik), kemiringan, simpul, fase awal, ukuran, warna */
/* susunan teratur: jari-jari orbit naik 100 satuan, planet di tiap orbit berjarak sudut sama, semua sebidang */
const ORB={},RINGS=[];
[[150,['pg','kq','kl'],0],[250,['ps','kn','vf','pn'],Math.PI/4],[350,['mn','tb','ev'],Math.PI/3],[450,['pub'],Math.PI*.85]].forEach(([r,L,off],k)=>{RINGS.push([r,0,0]);
 L.forEach((id,i)=>ORB[id]=[r,.05,0,0,off+i*2*Math.PI/L.length,id==='pub'?20:id==='mn'?17:15,'#6fe3ff'])});
const MOON={s1:[50,.5,0,0],s2:[50,.5,0,Math.PI/2],s3:[50,.5,0,Math.PI],s4:[50,.5,0,Math.PI*1.5]};
const NE=[['s1','pg'],['s2','pg'],['s3','pg'],['s4','pg'],['pg','kq'],['kq','kl'],['kl','ps'],['ps','kn'],['kn','vf'],['vf','pn'],['pn','mn'],['mn','tb'],['tb','pub'],['pub','ev']];
const NF=[['vf','ps'],['ev','ps'],['ev','pg']];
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
const NM=id=>id==='orc'?'Orchestrator':id==='pub'?'Publik':SRC[id]||(byId(id)?byId(id).nm:id);
const pickMsg=(a,b)=>{const L=MSG[a+'>'+b]||(a==='orc'?MSG['orc>']:b==='orc'?MSG['>orc']:null);return L?L[Math.floor(Math.random()*L.length)]:null};
let CXo=0,CV=null,CX=null,GW=0,GH=0,DPR=1,netBuilt=false,lastT=0,T0=0,SIM=0,lastSpawn=0,lastOrc=0;
let yaw=.6,pitch=.62,zoom=1,drag=null,idleUntil=0,HOV=null,SELN=null;
let PK=[],BB=[],TLOG=[],TALK=new Set(),ACT=new Set();const P3={},PS={};
const STARS=[...Array(420)].map(()=>{const u=Math.random()*2-1,t=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u);return[r*Math.cos(t)*1900,u*1900,r*Math.sin(t)*1900,Math.random()*1.3+.3,Math.random()*6]});
const SKY=[...Array(520)].map(()=>{const big=Math.random()<.06;return[Math.random(),Math.random(),big?1.3+Math.random()*.9:.45+Math.random()*.75,Math.random()*7,.6+Math.random()*2.4,big,Math.random()<.18?'#ffe9b0':Math.random()<.3?'#b9dcff':'#ffffff']});
const DUST=[...Array(160)].map(()=>{const a=Math.random()*Math.PI*2,r=120+Math.random()*420;return[a,r,(Math.random()-.5)*60,Math.random()*.6+.2]});
const nodeOff=id=>AG_IDS.includes(id)&&id!=='mn'&&(STOP||PAUSE.has(id));
/* ---- 3D ---- */
function orbitPos(r,inc,node,ang){let x=r*Math.cos(ang),y=0,z=r*Math.sin(ang);const ci=Math.cos(inc),si=Math.sin(inc);[y,z]=[y*ci-z*si,y*si+z*ci];const cn=Math.cos(node),sn=Math.sin(node);return[x*cn-z*sn,y,x*sn+z*cn]}
function place(T){P3.orc=[0,0,0];
 for(const id in ORB){const o=ORB[id];P3[id]=orbitPos(o[0],o[2],o[3],o[4]+T*o[1])}
 for(const id in MOON){const m=MOON[id],c=P3.pg,p=orbitPos(m[0],m[2],0,m[3]+T*m[1]);P3[id]=[c[0]+p[0],c[1]+p[1],c[2]+p[2]]}}
function proj(p){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const x1=p[0]*cy-p[2]*sy,z1=p[0]*sy+p[2]*cy,y2=p[1]*cp-z1*sp,z2=p[1]*sp+z1*cp,D=1150/zoom,Z=z2+D,f=Math.min(GW*.62,GH)*1.62,s=f/Math.max(60,Z);
 return[CXo+x1*s,GH*.5-y2*s,s,z2]}
const SIZE=id=>id==='orc'?40:ORB[id]?ORB[id][5]:6;
const COL=id=>id==='orc'?'#f5c518':ORB[id]?ORB[id][6]:'#9fb4d6';
function ctrl(a,b){const p=P3[a],q=P3[b],m=[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],L=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);
 const r=Math.hypot(m[0],m[2])||1,k=a==='orc'||b==='orc'?.0:.18;return[m[0]+m[0]/r*L*k,m[1]+L*(a==='orc'||b==='orc'?.12:.34),m[2]+m[2]/r*L*k]}
function bz(a,b,t){const p=P3[a],q=P3[b],c=ctrl(a,b),u=1-t;return[0,1,2].map(i=>u*u*p[i]+2*u*t*c[i]+t*t*q[i])}
/* ---- simulasi ---- */
function newData(){const s=['s1','s2','s3','s4'][Math.floor(Math.random()*4)],r=Math.random();
 const route=r<.16?[s,'pg','kq']:r<.3?[s,'pg','kq','kl','ps','kn','vf','ps','kn','vf','pn','mn','tb','pub','ev']:[s,'pg','kq','kl','ps','kn','vf','pn','mn','tb','pub','ev'];
 if(r>.8)route.push('ps');PK.push({route,i:0,t:0,kind:r<.16?'h':'d',wait:0})}
function say(a,b,txt,kind){if(!txt)return;BB=BB.filter(x=>!(x.a===a&&x.b===b));if(BB.length>=2)BB.shift();BB.push({a,b,txt,kind,life:3.2});
 TLOG.unshift([ts(),NM(a),NM(b),txt,kind]);TLOG.length=Math.min(TLOG.length,6);talk()}
function talk(){const g=$('#gTalk');if(!g)return;g.innerHTML=TLOG.map((l,i)=>`<div class="${i===0?'nw':''} ${l[4]||''}"><span>${esc(l[0])}</span><b>${esc(l[1])} → ${esc(l[2])}</b><em>${esc(l[3])}</em></div>`).join('')}
function onEdge(p){const a=p.route[p.i],b=p.route[p.i+1];if(!b)return;
 if(Math.random()<(a==='vf'&&b==='ps'?1:.42))say(a,b,pickMsg(a,b),a==='vf'&&b==='ps'?'x':'')}
const LEN={},EL={};const eLen=(a,b)=>{let L=0,p=bz(a,b,0);for(let i=1;i<=12;i++){const q=bz(a,b,i/12);L+=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);p=q}return L};
function step(dt){for(const k in EL)delete EL[k];
 PK=PK.filter(p=>{if(p.fade){p.fade-=dt;return p.fade>0}
  const a=p.route[p.i],b=p.route[p.i+1];
  if(b===undefined){if(p.kind==='h'){p.fade=.9;say('kq','orc','Ditahan: KM tidak cocok data TCC','x')}return p.kind==='h'}
  if(p.t>=1){if(nodeOff(b)&&p.route[p.i+2]!==undefined){}else if(b==='mn'&&p.wait<1.2){p.wait+=dt}else{p.i++;p.t=0;p.wait=0;onEdge(p)}}
  else{const k=a+'>'+b,L=EL[k]||(EL[k]=eLen(a,b));p.t=Math.min(1,p.t+dt*(p.kind==='o'?300:210)/L)}return true});
 ACT=new Set();PK.forEach(p=>{const a=p.route[p.i],b=p.route[p.i+1];if(b&&!p.fade)ACT.add(a+'>'+b)});
 BB=BB.filter(x=>(x.life-=dt)>0);const tk=new Set();BB.forEach(x=>{tk.add(x.a);tk.add(x.b)});TALK=tk;
 /* nyala konektor naik-turun halus (tidak berkedip) */
 [...NE,...NF].forEach(([a,b])=>{const k=a+'>'+b,on=ACT.has(k)||(TALK.has(a)&&TALK.has(b))?1:0,g=GL[k]||0;GL[k]=g+(on-g)*Math.min(1,dt*(on?6:2.2))});
 AG_IDS.forEach(id=>{const k='orc~'+id,on=ACT.has('orc>'+id)||ACT.has(id+'>orc')||RUN===id?1:0,g=GL[k]||0;GL[k]=g+(on-g)*Math.min(1,dt*(on?6:2.2))})}
const GL={};
/* ---- gambar ---- */
function hexA(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function curve(a,b,col,w,alpha){const c=CX;c.beginPath();for(let i=0;i<=26;i++){const q=proj(bz(a,b,i/26));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.strokeStyle=hexA(col,alpha);c.lineWidth=w;c.stroke()}
function draw(now){const c=CX,T=now/1000;c.setTransform(DPR,0,0,DPR,0,0);
 const bg=c.createRadialGradient(CXo,GH*.5,10,CXo,GH*.5,Math.max(GW,GH)*.8);bg.addColorStop(0,'#071a33');bg.addColorStop(.6,'#030b18');bg.addColorStop(1,'#01040a');c.fillStyle=bg;c.fillRect(0,0,GW,GH);
 /* langit berbintang yang berkelip (bergeser pelan mengikuti putaran) */
 c.globalCompositeOperation='lighter';const ox=((yaw*60)%GW+GW)%GW,oy=(pitch-.6)*40;
 SKY.forEach(t=>{const x=(t[0]*GW+ox)%GW,y=((t[1]*GH+oy)%GH+GH)%GH,k=.5+.5*Math.sin(T*t[4]+t[3]),al=t[5]?.35+.65*k*k:.15+.7*k*k*k;c.globalAlpha=al;c.fillStyle=t[6];
  if(t[5]){c.beginPath();c.arc(x,y,t[2],0,7);c.fill();const L=t[2]*(3+4*k);c.globalAlpha=al*.55;c.fillRect(x-L,y-.35,L*2,.7);c.fillRect(x-.35,y-L,.7,L*2)}else c.fillRect(x,y,t[2],t[2])});
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 c.fillStyle='#9fc7ff';STARS.forEach(s=>{const q=proj(s);if(q[3]<-900)return;c.globalAlpha=(.25+.25*Math.sin(T*1.1+s[4]))*.8;c.fillRect(q[0],q[1],s[3]*.8,s[3]*.8)});c.globalAlpha=1;
 /* bidang grid holografik di bawah sistem */
 c.lineWidth=1;for(let i=-6;i<=6;i++){for(const ax of [0,1]){c.beginPath();for(let j=0;j<=24;j++){const v=-600+j*50,u=i*100,p=ax?[u,-150,v]:[v,-150,u],q=proj(p);j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
   c.strokeStyle=`rgba(80,180,255,${.075*(1-Math.abs(i)/7)})`;c.stroke()}}
 /* gelombang pindai dari inti */
 const sw=(T*.35)%1;c.beginPath();for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,q=proj([Math.cos(a)*sw*520,-150,Math.sin(a)*sw*520]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.strokeStyle=`rgba(110,220,255,${.35*(1-sw)})`;c.lineWidth=1.4;c.stroke();
 /* lintasan orbit */
 RINGS.forEach(([r,inc,node],k)=>{c.beginPath();for(let i=0;i<=140;i++){const q=proj(orbitPos(r,inc,node,i/140*Math.PI*2));i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
  c.strokeStyle='rgba(90,200,255,.22)';c.lineWidth=1;c.stroke();
  const a0=T*(.4-k*.07)+k,q=proj(orbitPos(r,inc,node,a0));c.fillStyle='rgba(140,230,255,.8)';c.fillRect(q[0]-1.5,q[1]-1.5,3,3)});
 /* garis perintah Orchestrator: hanya saat aktif */
 AG_IDS.forEach(id=>{const g=GL['orc~'+id]||0;if(g>.02)curve('orc',id,'#6fe3ff',1.3,.55*g)});
 /* jalur antar planet */
 [...NE,...NF].forEach(([a,b])=>{const on=ACT.has(a+'>'+b),fb=NF.some(e=>e[0]===a&&e[1]===b),tk=TALK.has(a)&&TALK.has(b);
  const g=GL[a+'>'+b]||0;if(!fb&&g<.98)curve(a,b,'#6fbfff',.8,.13*(1-g));
  if(g>.02){c.globalCompositeOperation='lighter';curve(a,b,fb?'#ff6b6b':'#ffcf4a',6,.07*g);curve(a,b,fb?'#ff8a8a':'#ffe08a',1.6,.85*g);c.globalCompositeOperation='source-over'}});
 /* paket data */
 c.globalCompositeOperation='lighter';
 PK.forEach(p=>{const a=p.route[p.i],b=p.route[p.i+1];let t=p.t,aa=a,bb=b;if(!b){aa=p.route[p.i-1]||a;bb=a;t=1}if(!P3[aa]||!P3[bb])return;
  const col=p.kind==='h'?'#ff6b6b':p.kind==='o'?'#6fe3ff':'#ffd75e',al=p.fade?p.fade:1;
  for(let k=9;k>=0;k--){const tt=Math.max(0,t-k*.02),q=proj(bz(aa,bb,tt));c.fillStyle=hexA(col,al*(1-k/10)*.55);c.beginPath();c.arc(q[0],q[1],Math.max(.7,(2.6-k*.22)*q[2]),0,7);c.fill()}});
 c.globalCompositeOperation='source-over';
 const ids=['orc',...AG_IDS,'pub',...Object.keys(SRC)];ids.forEach(id=>PS[id]=proj(P3[id]));
 ids.slice().sort((x,y)=>PS[y][3]-PS[x][3]).forEach(id=>body(id,now));
 /* satu pesan singkat di konektor yang sedang aktif */
 const o=BB[BB.length-1];if(o){const m=proj(bz(o.a,o.b,.5)),al=Math.min(1,o.life/.4,(3.2-o.life)/.25+.2);c.font='600 11px ui-monospace,Menlo,monospace';const tx=o.txt.toUpperCase(),w=Math.min(340,c.measureText(tx).width+20),x=Math.max(w/2+6,Math.min(GW-w/2-6,m[0])),y=m[1]-16;
  c.globalAlpha=al;c.fillStyle='rgba(3,14,30,.78)';c.strokeStyle=o.kind==='x'?'rgba(255,120,120,.85)':'rgba(111,227,255,.7)';c.lineWidth=1;
  c.beginPath();c.moveTo(x-w/2+8,y-11);c.lineTo(x+w/2,y-11);c.lineTo(x+w/2,y+3);c.lineTo(x+w/2-8,y+11);c.lineTo(x-w/2,y+11);c.lineTo(x-w/2,y-3);c.closePath();c.fill();c.stroke();
  c.fillStyle=o.kind==='x'?'#ffb3b3':'#c9f3ff';c.textAlign='center';c.textBaseline='middle';c.fillText(tx,x,y+.5);c.globalAlpha=1}
 /* bingkai HUD */
 c.strokeStyle='rgba(111,227,255,.45)';c.lineWidth=1.5;const L=22,M=12;[[M,M,1,1],[GW-M,M,-1,1],[M,GH-M,1,-1],[GW-M,GH-M,-1,-1]].forEach(([x,y,sx,sy])=>{c.beginPath();c.moveTo(x,y+sy*L);c.lineTo(x,y);c.lineTo(x+sx*L,y);c.stroke()});
 c.font='600 10px ui-monospace,Menlo,monospace';c.fillStyle='rgba(140,210,255,.65)';c.textBaseline='top';c.textAlign='left';c.fillText('AGENT ORBIT // '+(STOP?'HALTED':'LIVE'),26,22);
 c.textAlign='right';c.fillText(ts()+' WIB // DEMO',GW-26,22)}
function rr(x,y,w,h,r){const c=CX;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function body(id,now){const c=CX,T=now/1000,q=PS[id],R=SIZE(id)*q[2]*(SRC[id]?1:1.05),a=byId(id),st=a?stOf(a):'w',off=nodeOff(id),sel=SELN===id,hov=HOV===id,talk=TALK.has(id),run=RUN===id;
 const gold=id==='orc'||id==='mn',col=off?'#6b7a90':gold?'#ffcf4a':SRC[id]?'#9fc7ff':'#6fe3ff',hot=talk||run||sel;
 /* cahaya */
 c.globalCompositeOperation='lighter';const gl=c.createRadialGradient(q[0],q[1],R*.4,q[0],q[1],R*(id==='orc'?3.4:hot?2.8:2));gl.addColorStop(0,hexA(col,id==='orc'?.5:hot?.45:.16));gl.addColorStop(1,hexA(col,0));c.fillStyle=gl;c.beginPath();c.arc(q[0],q[1],R*3.4,0,7);c.fill();
 /* inti bola */
 const g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],R);g.addColorStop(0,hexA(col,id==='orc'?.95:.35));g.addColorStop(.7,hexA(col,id==='orc'?.5:.08));g.addColorStop(1,hexA(col,id==='orc'?.2:.02));c.fillStyle=g;c.beginPath();c.arc(q[0],q[1],R,0,7);c.fill();
 /* rangka bola (garis lintang & bujur berputar) */
 if(!SRC[id]){c.strokeStyle=hexA(col,hot?.95:.7);c.lineWidth=id==='orc'?1.3:1;c.beginPath();c.arc(q[0],q[1],R,0,7);c.stroke();
  c.strokeStyle=hexA(col,hot?.6:.38);c.lineWidth=.8;
  for(let k=0;k<3;k++){const ph=(T*.6+k/3*Math.PI)%Math.PI,rx=Math.abs(Math.cos(ph))*R;c.beginPath();c.ellipse(q[0],q[1],Math.max(.5,rx),R,0,0,7);c.stroke()}
  for(const f of [-.5,0,.5]){c.beginPath();c.ellipse(q[0],q[1]+f*R,R*Math.sqrt(1-f*f),R*.26*Math.sqrt(1-f*f),0,0,7);c.stroke()}}
 else{c.fillStyle=hexA(col,.9);c.beginPath();c.arc(q[0],q[1],Math.max(2,R*.55),0,7);c.fill()}
 if(id==='orc'){c.strokeStyle='rgba(255,215,90,.6)';c.lineWidth=1.1;for(let k=0;k<3;k++){c.beginPath();c.ellipse(q[0],q[1],R*(1.5+k*.32),R*(.36+k*.1),.25+k*.55+T*.15*(k%2?-1:1),0,7);c.setLineDash(k===1?[3,5]:[]);c.stroke()}c.setLineDash([])}
 c.globalCompositeOperation='source-over';
 /* progres kerja: busur tipis */
 if(a&&id!=='orc'&&st==='w'&&!off){const p=Math.max(.05,(a.pr||0)/100);c.strokeStyle='rgba(125,255,176,.85)';c.lineWidth=1.6;c.beginPath();c.arc(q[0],q[1],R+5,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.stroke()}
 if(st==='hm'){c.strokeStyle='rgba(255,207,74,.9)';c.setLineDash([3,4]);c.lineDashOffset=-T*10;c.lineWidth=1.3;c.beginPath();c.arc(q[0],q[1],R+7,0,7);c.stroke();c.setLineDash([])}
 if(sel||hov){const r2=R+11+Math.sin(T*4);c.strokeStyle=sel?'#ffcf4a':'rgba(255,255,255,.75)';c.lineWidth=1.4;for(let k=0;k<4;k++){c.beginPath();c.arc(q[0],q[1],r2,k*Math.PI/2+T*.8,k*Math.PI/2+T*.8+.9);c.stroke()}}
 /* label: nama saja, huruf kapital */
 if(SRC[id]&&!hov&&!sel)return;
 const fs=SRC[id]?9.5:Math.max(10,Math.min(12.5,10*q[2]));c.textAlign='center';c.textBaseline='top';c.font=`600 ${fs}px ui-monospace,Menlo,monospace`;
 c.fillStyle=off?'#7d8aa0':sel||hov?'#ffffff':gold?'#ffe3a0':'#bfe9ff';c.fillText(NM(id).toUpperCase(),q[0],q[1]+R+(id==='orc'?16:9));
 if((sel||hov)&&a){c.font=`500 ${fs-1}px ui-monospace,Menlo,monospace`;c.fillStyle=st==='w'&&!off?'#7dffb0':st==='hm'?'#ffcf4a':'#93a7c6';c.fillText(off?'DIJEDA':st==='w'?'BEKERJA '+Math.min(99,a.pr|0)+'%':st==='hm'?'MENUNGGU KEPUTUSAN':'MENUNGGU',q[0],q[1]+R+(id==='orc'?16:9)+fs+3)}}

function hit(x,y){let best=null,bd=1e9;for(const id in PS){const q=PS[id],R=SIZE(id)*q[2]+8,d=Math.hypot(q[0]-x,q[1]-y);if(d<R&&q[3]<bd){best=id;bd=q[3]}}return best}
function size(){const s=$('#gNetW');if(!s||!CV)return;const r=s.getBoundingClientRect();GW=Math.max(320,r.width);GH=Math.max(320,r.height);DPR=Math.min(2,window.devicePixelRatio||1);CV.width=GW*DPR;CV.height=GH*DPR;CV.style.width=GW+'px';CV.style.height=GH+'px'}
function openPick(id){SELN=id;if(mode==='sc')stopSc();pick=id;showRules=false;showHeld=false;showAuto=false;panel()}
function build(){CV=$('#gNet');if(!CV)return;CX=CV.getContext('2d');netBuilt=true;size();window.addEventListener('resize',size);
 CV.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch,moved:false};CV.setPointerCapture(e.pointerId)});
 CV.addEventListener('pointermove',e=>{const r=CV.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.moved=true;if(drag.moved){yaw=drag.yaw-dx*.006;pitch=Math.max(.06,Math.min(1.3,drag.pitch+dy*.004));idleUntil=performance.now()+5000}}
  else{HOV=hit(x,y);CV.style.cursor=HOV?'pointer':'grab'}});
 CV.addEventListener('pointerup',e=>{const d=drag;drag=null;if(d&&!d.moved){const r=CV.getBoundingClientRect(),id=hit(e.clientX-r.left,e.clientY-r.top);if(id)openPick(id);else{SELN=null;if(mode!=='sc'){pick=null;panel()}}}});
 CV.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.6,Math.min(1.9,zoom*Math.exp(-e.deltaY*.0012)));idleUntil=performance.now()+5000},{passive:false})}
function loop(now){requestAnimationFrame(loop);if(!$('#agv')||$('#agv').hidden||!CV)return;
 if(CV.width<10||Math.abs(CV.clientWidth-GW)>2)size();const dt=Math.min(.05,(now-(lastT||now))/1000);lastT=now;
 if(!drag&&now>idleUntil)yaw+=dt*.02;{const pn=$('#gPanel'),tgt=pn&&!pn.hidden?(GW-410)/2:GW*.5;CXo=CXo?CXo+(tgt-CXo)*Math.min(1,dt*5):tgt}
 if(!STOP)SIM+=dt;place(SIM);
 if(!STOP&&mode!=='sc'&&now-lastSpawn>1000){lastSpawn=now;newData()}
 if(mode==='sc'&&RUN&&now-lastSpawn>650&&AG_IDS.includes(RUN)){lastSpawn=now;PK.push({route:['orc',RUN],i:0,t:0,kind:'o',wait:0})}
 if(!STOP&&mode!=='sc'&&now-lastOrc>850){lastOrc=now;const w=AG_IDS.filter(id=>stOf(byId(id))==='w');if(w.length){const id=w[Math.floor(Math.random()*w.length)],r=Math.random()<.5?['orc',id]:[id,'orc'];PK.push({route:r,i:0,t:0,kind:'o',wait:0});if(Math.random()<.35)say(r[0],r[1],pickMsg(r[0],r[1]),'o')}}
 step(dt);draw(now)}
const _AGr=window.AGrender;window.AGrender=()=>{_AGr();if(!netBuilt){build();requestAnimationFrame(loop)}else size()};

{const cc=$$('.nv').find(n=>n.textContent.includes('Command Center'));if(cc&&!$('#agNav')){const n=document.createElement('div');n.className='nv';n.id='agNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">✦</span>Agen AI';n.onclick=()=>window.ICCshow('ag');cc.after(n)}}
}
