{
/* Percakapan Medsos: every public reply becomes one case thread; follow-ups attach to it. AI drafts, officer sends. DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ME='Sari';const ICC=window.ICC,OPS='{{OPS}}',HANDLE='{{HANDLE}}',MAXPUB=3,CLOSEH=48;
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const clock=()=>($('.clock b')?.textContent||'14:32').slice(0,5).replace(':','.');
const ST={lanjut:['Lanjutan masuk','y'],baru:['Baru','b'],tunggu:['Menunggu pengguna','s'],dm:['Di DM','p'],selesai:['Selesai','g']};
const ORDER=['lanjut','baru','tunggu','dm','selesai'];
const PF={X:['X','b'],IG:['Instagram','p'],FB:['Facebook','b'],TT:['TikTok','s'],TH:['Threads','p'],YT:['YouTube','r']};
let tk=2290;const ticket=()=>'AD-'+String(Date.now()).slice(-6);const nid=()=>'MS-'+Date.now().toString(36).toUpperCase().slice(-6);
/* w: u = user, us = our account, o = other account in the thread */
const T=[
 {id:'MS-0412',pf:'X',u:'@rina_demo',st:'lanjut',own:ME,pub:1,sla:6,hist:'1 kasus · selesai (Okt)',sent:'Netral → sedikit kesal',
  sum:'Pengguna bertanya soal kemacetan di KM 47 dan <b>sudah dijawab</b>. Sekarang ada <b>2 hal baru</b>: keluhan saldo terpotong dua kali dari pengguna yang sama, dan pertanyaan soal korban dari akun lain.',
  msgs:[{w:'u',u:'@rina_demo',t:'13.52',x:'KM 47 arah Cikampek macet total, ada apa ya? Mau lewat jam 4 sore aman ga?'},
   {w:'us',t:'13.58',by:'Sari',ai:1,src:'data '+OPS+' 13.55',x:'Halo Kak Rina, saat ini ada penanganan kendaraan di KM 47 arah Cikampek, lajur 3 dan 4 ditutup sementara. Contraflow berlaku di KM 48–55. Kami sarankan berangkat lebih awal dan pantau info terbaru di akun ini ya 🙏'},
   {w:'u',u:'@rina_demo',t:'14.03',x:'Oke makasih min.'},
   {w:'u',u:'@rina_demo',t:'14.11',x:'Tapi saldo saya kepotong dua kali di gerbang tadi, gimana ya?',nw:1},
   {w:'o',u:'@andre_demo',t:'14.12',x:'Emang ada korbannya min?',nw:1}],
  ask:[{h:'Saldo terpotong dua kali',tg:[['Transaksi','p'],['Butuh data pribadi','r']],p:'Butuh nomor kartu dan waktu transaksi. Data ini tidak boleh diminta di kolom komentar.',a:'Ajak pindah ke DM dan buat tiket di Manajemen Aduan'},
   {h:'“Ada korban?”',tg:[['Pihak lain','s'],['Belum terverifikasi','r']],p:'Data '+OPS+' belum mencatat informasi korban. AI tidak boleh menebak.',a:'Jawab dengan kalimat aman, tanpa angka atau dugaan'}],
  dr:[{to:'@rina_demo',dm:1,x:'Kak Rina, mohon maaf atas ketidaknyamanannya. Supaya bisa kami cek, mohon kirim detail transaksi lewat DM ya (jangan dibagikan di sini). Tiket sudah kami siapkan untuk Kakak 🙏'},
   {to:'@andre_demo',x:'Halo Kak, petugas sedang menangani di lokasi. Info resmi akan kami sampaikan melalui akun ini ya.',warn:'Jangan sebut jumlah korban atau penyebab · belum ada data '+OPS}]},
 {id:'MS-0415',pf:'IG',u:'@budi.s_demo',st:'lanjut',own:ME,pub:1,sla:11,hist:'Belum pernah',sent:'Netral',
  sum:'Pengguna sudah diberi info penutupan lajur di KM 47. Sekarang bertanya <b>sampai kapan contraflow berlaku</b>.',
  msgs:[{w:'u',u:'@budi.s_demo',t:'13.40',x:'Min, Japek arah Cikampek kenapa padat banget?'},
   {w:'us',t:'13.47',by:'Sari',ai:1,src:'data '+OPS+' 13.45',x:'Halo Kak, ada penanganan kendaraan di KM 47 arah Cikampek dan contraflow diberlakukan di KM 48–55. Hati-hati di jalan ya 🙏'},
   {w:'u',u:'@budi.s_demo',t:'14.06',x:'Contraflow-nya sampai jam berapa min?',nw:1}],
  ask:[{h:'Sampai kapan contraflow?',tg:[['Lalu lintas','b'],['Cek data '+OPS,'g']],p:'Data '+OPS+': contraflow masih aktif. Belum ada perkiraan jam selesai dari petugas.',a:'Jawab status saat ini, jangan janjikan jam selesai'}],
  dr:[{to:'@budi.s_demo',x:'Kak Budi, contraflow di KM 48–55 masih berlaku saat ini. Belum ada perkiraan jam selesai dari petugas, nanti kami kabari lagi di akun ini ya 🙏',src:'data '+OPS+' 14.05'}]},
 {id:'MS-0409',pf:'X',u:'@komuter_demo',st:'lanjut',own:'Dimas',pub:3,sla:2,hist:'3 kasus · 1 belum selesai',sent:'Kesal → marah',esc:1,
  sum:'Pengguna sudah 3 kali dibalas di publik soal antrean di gerbang tol, dan <b>emosinya naik</b>. Batas balasan publik sudah tercapai.',
  msgs:[{w:'u',u:'@komuter_demo',t:'12.10',x:'Antrean gerbang tiap pagi parah banget, kapan dibenerin?'},
   {w:'us',t:'12.18',by:'Dimas',x:'Halo Kak, terima kasih masukannya. Sudah kami teruskan ke unit operasional ya.'},
   {w:'u',u:'@komuter_demo',t:'12.40',x:'Diteruskan terus, hasilnya apa?'},
   {w:'us',t:'12.52',by:'Dimas',x:'Mohon maaf Kak, saat ini sedang dievaluasi penambahan petugas di jam sibuk.'},
   {w:'u',u:'@komuter_demo',t:'13.20',x:'Evaluasi dari bulan lalu.'},
   {w:'us',t:'13.31',by:'Dimas',x:'Kami pahami Kak. Masukan Kakak sudah kami catat untuk evaluasi.'},
   {w:'u',u:'@komuter_demo',t:'14.30',x:'Udah 3 kali nanya jawabannya sama terus 😡',nw:1}],
  ask:[{h:'Pengguna kesal karena jawaban berulang',tg:[['Emosi naik','r'],['Batas publik tercapai','y']],p:'Balasan publik ke-4 berisiko jadi debat terbuka. Butuh jawaban yang lebih konkret dari unit terkait.',a:'Ajak pindah ke DM dan naikkan ke atasan'}],
  dr:[{to:'@komuter_demo',dm:1,x:'Kak, mohon maaf jawaban kami belum memuaskan. Boleh kami lanjutkan lewat DM? Kami ingin mencatat detail lokasi dan jamnya supaya bisa diteruskan langsung ke pimpinan unit 🙏'}]},
 {id:'MS-0420',pf:'X',u:'@ojol_demo',st:'baru',own:null,pub:0,sla:18,hist:'Belum pernah',sent:'Netral',
  sum:'Laporan fasilitas: toilet di rest area KM 57 rusak.',
  msgs:[{w:'u',u:'@ojol_demo',t:'14.14',x:'Min, toilet rest area KM 57 arah Jakarta rusak, airnya mati.',nw:1}],
  ask:[{h:'Laporan fasilitas rest area',tg:[['Fasilitas','b']],p:'Cukup dibalas dan diteruskan ke pengelola rest area. Tidak butuh data pribadi.',a:'Balas, lalu buat tiket ke unit pengelola'}],
  dr:[{to:'@ojol_demo',tk:1,x:'Halo Kak, terima kasih laporannya. Sudah kami teruskan ke pengelola rest area KM 57 arah Jakarta untuk segera dicek ya 🙏'}]},
 {id:'MS-0421',pf:'FB',u:'Hendra (demo)',st:'baru',own:null,pub:0,sla:24,hist:'Belum pernah',sent:'Cemas',sens:1,
  sum:'Pengguna menanyakan kabar <b>tarif naik 30%</b>. Isu ini sedang ramai dan belum ada keputusan resmi.',
  msgs:[{w:'u',u:'Hendra (demo)',t:'14.02',x:'Beneran tarif tol naik 30% mulai Januari?',nw:1}],
  ask:[{h:'Isu tarif naik 30%',tg:[['Isu sensitif','r'],['Perlu persetujuan atasan','y']],p:'Belum ada keputusan resmi soal tarif. Jawaban harus sama dengan pernyataan resmi perusahaan.',a:'Gunakan kalimat dari pernyataan resmi, minta persetujuan atasan'}],
  dr:[{to:'Hendra (demo)',x:'Halo Kak, hingga saat ini belum ada keputusan resmi terkait penyesuaian tarif. Setiap perubahan tarif akan diumumkan melalui kanal resmi '+HANDLE+' ya.',warn:'Isu sensitif · pastikan sama dengan pernyataan resmi'}]},
 {id:'MS-0398',pf:'FB',u:'Dewi (demo)',st:'tunggu',own:ME,pub:1,wait:19,hist:'Belum pernah',sent:'Netral',
  sum:'Pertanyaan soal jalur alternatif sudah dijawab. Pengguna belum membalas lagi sejak 19 jam lalu.',
  msgs:[{w:'u',u:'Dewi (demo)',t:'Kemarin 19.10',x:'Ada jalur alternatif kalau Japek padat?'},
   {w:'us',t:'Kemarin 19.22',by:'Sari',ai:1,x:'Halo Kak Dewi, bisa melalui Jalan Tol Layang atau jalur arteri sesuai tujuan. Pantau kondisi terkini di akun ini ya 🙏'},
   {w:'u',u:'Dewi (demo)',t:'Kemarin 19.30',x:'Baik, saya coba lewat tol lain.'}],
  ask:[],sim:'Min, ternyata tol layang juga padat. Ada saran lain?'},
 {id:'MS-0390',pf:'X',u:'@pak_joko_demo',st:'dm',own:ME,pub:2,tick:'AD-2270',hist:'Belum pernah',sent:'Kesal → netral',
  sum:'Keluhan kerusakan kendaraan karena lubang jalan. Sudah <b>pindah ke DM</b> dan tercatat sebagai tiket.',
  msgs:[{w:'u',u:'@pak_joko_demo',t:'10.05',x:'Ban saya pecah kena lubang di KM 23, siapa yang tanggung jawab?'},
   {w:'us',t:'10.14',by:'Sari',x:'Mohon maaf atas kejadiannya Pak. Boleh kami minta detailnya lewat DM agar bisa kami bantu proses?'},
   {w:'u',u:'@pak_joko_demo',t:'10.20',x:'Oke saya DM.'},
   {w:'us',t:'10.31',by:'Sari',dmv:1,x:'[DM] Terima kasih Pak, laporan sudah tercatat dengan tiket AD-2270. Petugas akan menghubungi Bapak.'}],
  ask:[],sim:'Min, sudah 2 hari belum ada yang hubungi saya.'},
 {id:'MS-0380',pf:'IG',u:'@sinta_demo',st:'selesai',own:ME,pub:2,hist:'Belum pernah',sent:'Positif',
  sum:'Pertanyaan jam operasional SPBU rest area sudah dijawab dan ditutup dengan pesan penutup.',
  msgs:[{w:'u',u:'@sinta_demo',t:'Kemarin 08.10',x:'SPBU rest area KM 62 buka 24 jam kan min?'},
   {w:'us',t:'Kemarin 08.16',by:'Sari',ai:1,x:'Halo Kak Sinta, betul SPBU di rest area KM 62 beroperasi 24 jam ya.'},
   {w:'u',u:'@sinta_demo',t:'Kemarin 08.20',x:'Siap makasih 🙏'},
   {w:'us',t:'Kemarin 08.25',by:'Sari',x:'Sama-sama Kak, selamat jalan dan hati-hati di perjalanan 🙏'}],
  ask:[],sim:'Min, kalau rest area KM 57 ada SPBU juga?'}];
T.forEach(t=>(t.dr||[]).forEach(d=>{if(d.dm)d.dmset=1}));
let tab='lanjut',cur='MS-0412',closing=null;
const lg=(t,x,k)=>(t.log=t.log||[]).push({t:clock(),x,k});
const CT={tuntas:['Tuntas','Terjawab atau sudah ditangani'],tiket:['Lewat tiket','Unit sudah tindak lanjut & pengguna dikabari'],nores:['Tanpa respons','Pengguna tidak membalas '+CLOSEH+' jam'],skip:['Tidak perlu','Spam, bukan urusan kita, duplikat']};
const HASIL=['Terjawab','Diteruskan ke unit terkait','Diperbaiki di lapangan','Klaim diproses','Tidak relevan'];
function closeForm(t){const def=t.tick?'tiket':t.st==='tunggu'?'nores':'tuntas';
 return `<div class="c-close" id="cClose"><h4>✓ Tandai selesai <small>status di Manajemen Aduan Publik ikut menjadi Selesai</small></h4>
 <div class="c-ty">${Object.entries(CT).map(([k,v])=>`<div data-ty="${k}" class="${k===def?'on':''}"><b>${v[0]}</b>${esc(v[1])}</div>`).join('')}</div>
 <div class="c-ff"><label>Kategori *<input name="kat" value="${esc(t.kat||'')}"></label><label>Ruas · KM *<input name="ruas" value="${esc(t.ruas||'')}"></label>
 <label>Hasil *<select name="hasil"><option value="">Pilih…</option>${HASIL.map(h=>`<option>${h}</option>`).join('')}</select></label>
 <label>Sentimen akhir *<select name="sent"><option value="">Pilih…</option><option>Positif</option><option>Netral</option><option>Negatif</option></select></label></div>
 <label class="c-ck"><input type="checkbox" name="msg" ${def==='skip'||def==='nores'?'':'checked'}> Kirim pesan penutup ke pengguna</label>
 <p class="c-auto">Tercatat otomatis: waktu respons pertama, waktu selesai, petugas. Jika pengguna membalas lagi ≤ 7 hari, utas dibuka kembali dengan nomor yang sama.</p>
 <div class="c-bt"><button class="s-btn sm y" data-a="closeOk">Simpan · tandai selesai</button><button class="s-btn sm" data-a="closeX">Batal</button></div></div>`}
const get=id=>T.find(t=>t.id===id);
const last=t=>t.msgs.filter(m=>m.u===t.u).slice(-1)[0]||t.msgs[0];
const sortL=a=>a.sort((x,y)=>(x.sla??999)-(y.sla??999));
const badge=()=>{const n=T.filter(t=>t.st==='lanjut').length,nv=$('#cvNav .bd');if(nv){nv.textContent=n;nv.style.display=n?'':'none'}};
function list(){
 $('#cTabs').innerHTML=ORDER.map(s=>`<span data-t="${s}" class="${tab===s?'on':''}">${ST[s][0]}<em>${T.filter(t=>t.st===s).length}</em></span>`).join('');
 const L=sortL(T.filter(t=>t.st===tab));
 $('#cList').innerHTML=L.length?L.map(t=>{const m=last(t),tags=[];
  if(t.st==='lanjut')tags.push(['Lanjutan','y']);if(t.st==='baru')tags.push(['Baru','b']);
  if(t.ask[0]&&t.st!=='tunggu')t.ask[0].tg.slice(0,1).forEach(x=>tags.push(x));
  if(t.esc)tags.push(['Saran naik ke atasan','r']);if(t.st==='tunggu')tags.push(['Saran: kirim pesan penutup','g']);if(t.tick)tags.push(['Tiket '+t.tick,'p']);
  const meta=t.st==='tunggu'?'menunggu '+t.wait+' jam':(t.pub?'balasan publik '+t.pub+'/'+MAXPUB:'belum dibalas');
  return `<div class="c-th ${t.id===cur?'on':''}" data-id="${t.id}"><div class="r1"><b>${esc(t.u)}</b>· ${window.ICCik?ICCik(t.pf,'cpi'):''}${PF[t.pf][0]} · ${meta}</div><p>“${esc(m.x)}”</p><div class="r2">${tags.map(x=>`<span class="cp ${x[1]}">${esc(x[0])}</span>`).join('')}${t.sla!=null&&(t.st==='lanjut'||t.st==='baru')?`<span class="c-sla">⏱ ${t.sla} mnt</span>`:''}</div></div>`}).join(''):'<p class="c-empty">Tidak ada utas di sini.</p>';
 $$('#cTabs span').forEach(s=>s.onclick=()=>{tab=s.dataset.t;const f=sortL(T.filter(t=>t.st===tab))[0];if(f)cur=f.id;render()});
 $$('#cList .c-th').forEach(e=>e.onclick=()=>{cur=e.dataset.id;render()});
}
/* data pribadi di pesan publik: nomor panjang/NIK, nomor HP (boleh bertanda strip/spasi/+62), email, plat nomor.
 Plat hanya bila kode wilayahnya kode plat Indonesia, supaya "KM 12 B" atau "GT 3" tidak dianggap plat. */
const PLAT_WIL=new Set('A AA AB AD AE AG B BA BB BD BE BG BH BK BL BM BN BP D DA DB DC DD DE DG DH DK DL DM DN DR DS DT E EA EB ED F G H K KB KH KT KU L M N P PA PB R S T W Z'.split(' '));
const PRIV={test:x=>{x=String(x||'');if(/\b\d{9,}\b/.test(x)||/(?:\+62|\b62|\b0)[\s.-]?8\d(?:[\s.-]?\d){6,11}\b/.test(x)||/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.test(x))return true;
 for(const m of x.matchAll(/\b([A-Z]{1,2})\s?\d{1,4}\s?[A-Z]{1,3}\b/g))if(PLAT_WIL.has(m[1]))return true;return false}};
function mid(){
 const t=get(cur),el=$('#cMid');if(!t){el.innerHTML='';return}
 const mine=!t.own||t.own===ME,full=t.pub>=MAXPUB;
 let firstNew=t.msgs.findIndex(m=>m.nw);
 el.innerHTML=`<div class="c-case"><b>Kasus #${t.id}</b><span class="cp ${PF[t.pf][1]}">${window.ICCik?ICCik(t.pf,'cpi'):''}${PF[t.pf][0]}</span><span class="cp ${ST[t.st][1]}">${ST[t.st][0]}</span><span class="cp ${full?'r':'s'}">Balasan publik ${t.pub} dari ${MAXPUB}</span>${t.tick?`<span class="cp p">Tiket ${t.tick}</span>`:''}${t.esc2||t.escTo?'<span class="cp r">Dieskalasi'+(t.escTo?' · '+esc(t.escTo):'')+'</span>':''}${(t.disp||[]).length?'<span class="cp p">Didisposisi · '+t.disp.length+' unit</span>':''}
  <span class="c-own">${t.own?(mine?`<span class="c-lock">🔒 Dipegang: ${ME} (Shift pagi)</span>petugas lain hanya bisa melihat`:`<span class="c-lock o">🔒 Dipegang: ${esc(t.own)}</span><button class="s-btn sm" data-a="take">Ambil alih</button>`):`<span>Belum ada petugas</span><button class="s-btn sm y" data-a="take">Ambil utas ini</button>`}</span></div>
 ${t.msgs.map((m,i)=>`${i===firstNew?'<div class="c-sep">Pertanyaan lanjutan masuk ke utas yang sama</div>':''}<div class="c-tw"><div class="av ${m.w==='us'?'us':''}">${m.w==='us'?'OT':esc(m.u.replace(/^@/,'')[0].toUpperCase())}</div><div class="c-bx ${m.w==='us'?'us':''} ${m.dmv?'dm':''} ${m.nw?'new':''}"><div class="hd"><b>${m.w==='us'?esc(HANDLE):esc(m.u)}</b>· ${esc(m.t)}${m.w==='us'&&m.by?' · dikirim oleh '+esc(m.by):''}${m.w==='o'?' <span class="cp s">ikut membalas di utas</span>':''}${m.nw?' <span class="cp y">baru</span>':''}${m.dmv?' <span class="cp p">pesan langsung (DM)</span>':''}</div><p>${esc(m.x)}</p>${m.ai||m.src?`<div class="ft">${m.ai?`<span class="c-ait">✦ draf AI · disetujui ${esc(m.by)}</span>`:''}${m.src?`<span class="cp g">Sumber: ${esc(m.src)}</span>`:''}</div>`:''}</div></div>`).join('')}
 ${t.st==='tunggu'?`<div class="c-info">Menunggu balasan pengguna ${t.wait} jam. Jika tidak ada balasan sampai ${CLOSEH} jam, utas selesai otomatis.</div>`:''}
 ${t.st==='selesai'?`<div class="c-info">Utas sudah selesai. Jika pengguna membalas lagi, utas dibuka kembali dengan nomor kasus yang sama.</div>`:''}
 ${t.st==='dm'?`<div class="c-info">Percakapan dilanjutkan lewat DM dan tercatat di Manajemen Aduan (tiket ${t.tick}).</div>`:''}
 ${(t.dr||[]).map((d,i)=>{const blk=full&&!d.dmset;return `<div class="c-dr" data-i="${i}"><div class="hd">✦ Saran balasan AI untuk ${esc(d.to)} <span class="cp p">perlu klik petugas</span>${d.dmset?'<span class="cp p">ajakan pindah ke DM</span>':''}${d.src?`<span class="cp g">Sumber: ${esc(d.src)}</span>`:''}</div>
  <textarea ${mine?'':'disabled'}>${esc(d.x)}</textarea>
  <div class="bt"><button class="s-btn sm y" data-a="send" ${mine&&!blk?'':'disabled'}>Kirim balasan</button><button class="s-btn sm" data-a="dm">↪ Ajak pindah ke DM</button><button class="s-btn sm" data-a="esc">⚑ Naik ke atasan</button><span class="cnt"></span></div>
  ${d.warn?`<div class="c-warn">⚠ ${esc(d.warn)}</div>`:''}${blk?`<div class="c-warn">Batas ${MAXPUB} balasan publik tercapai. Pilih “Ajak pindah ke DM” atau naikkan ke atasan.</div>`:''}${!mine?`<div class="c-warn">Utas ini dipegang ${esc(t.own)}. Ambil alih dulu untuk membalas.</div>`:''}</div>`}).join('')}
 ${closing===t.id?closeForm(t):''}
 <div class="c-ft">${t.st!=='selesai'&&closing!==t.id?'<button class="s-btn sm y" data-a="closeF">✓ Tandai selesai</button>':''}${t.sim?'<button class="s-btn sm" data-a="sim">▶ Simulasi: pengguna membalas lagi</button>':''}</div>`;
 const isX=t.pf==='X';
 $$('.c-dr',el).forEach(b=>{const ta=$('textarea',b),c=$('.cnt',b),up=()=>{const n=ta.value.length;c.textContent=isX?n+' / 280 karakter':n+' karakter';c.classList.toggle('over',isX&&n>280)};up();ta.oninput=()=>{t.dr[+b.dataset.i].x=ta.value;up()}});
 $$('[data-a]',el).forEach(b=>b.onclick=()=>act(t,b.dataset.a,b.closest('.c-dr')?+b.closest('.c-dr').dataset.i:null));
 $$('.c-ty>div',el).forEach(d=>d.onclick=()=>{$$('.c-ty>div',el).forEach(x=>x.classList.toggle('on',x===d));const c=$('[name="msg"]',el);if(c)c.checked=!['skip','nores'].includes(d.dataset.ty)});
}
function act(t,a,i){
 const d=i!=null?t.dr[i]:null;
 if(a==='take'){t.own=ME;audit('Utas diambil',t.id+' oleh '+ME);ICC.toast('Utas #'+t.id+' sekarang dipegang '+ME);return render()}
 if(a==='dm'){d.x=(d.dmset?d.x:'Halo Kak, supaya bisa kami bantu lebih lanjut, boleh kita lanjutkan lewat DM ya? Mohon tidak membagikan data pribadi di kolom komentar 🙏');d.dmset=1;return render()}
 if(a==='esc'){t.esc2=1;t.escTo=t.escTo||'Pimpinan CC';window.BEthread&&BEthread(t,'eskalasi',{ke:t.escTo});lg(t,'Dinaikkan ke '+t.escTo+' oleh '+ME,'p');audit('Utas dinaikkan ke atasan',t.id);ICC.toast('Utas #'+t.id+' dinaikkan ke atasan untuk diputuskan','b');return render()}
 if(a==='send'){
  if(t.own&&t.own!==ME)return;
  const x=d.x.trim();if(!x)return ICC.toast('Balasan masih kosong','o');
  if(t.pf==='X'&&x.length>280)return ICC.toast('Balasan melebihi 280 karakter','o');
  if(PRIV.test(x))return ICC.toast('Balasan publik tidak boleh memuat data pribadi (nomor, plat, email)','o');
  if(t.pub>=MAXPUB&&!d.dmset)return;
  t.own=ME;t.msgs.forEach(m=>m.nw=0);t.msgs.push({w:'us',t:clock(),by:ME,ai:1,src:d.src,x});t.pub++;t.sla=null;
  if(d.dmset){t.st='dm';t.tick=t.tick||ticket();lg(t,'Pindah ke DM · tiket '+t.tick+' dibuat','y');audit('Pindah ke DM',t.id+' · tiket '+t.tick);ICC.toast('Diajak pindah ke DM · tiket '+t.tick+' dibuat di Manajemen Aduan')}
  else if(d.tk){t.tick=t.tick||ticket();ICC.toast('Balasan terkirim · tiket '+t.tick+' diteruskan ke unit terkait')}
  else ICC.toast('Balasan terkirim ke '+esc(d.to));
  audit('Balasan dikirim',t.id+' → '+d.to);window.BEthread&&BEthread(t,'balas',{teks:x});
  t.dr.splice(i,1);
  if(!t.dr.length){if(t.st!=='dm'){t.st='tunggu';t.wait=0}t.ask=[];t.sum+=' Balasan terakhir sudah dikirim '+clock()+'.'}
  return render()}
 if(a==='closeF'){if(t.own&&t.own!==ME)return ICC.toast('Ambil alih utas dulu untuk menandai selesai','o');closing=t.id;return render()}
 if(a==='closeX'){closing=null;return render()}
 if(a==='closeOk'){const f=$('#cClose'),ty=$('.c-ty .on',f)?.dataset.ty,v=n=>$('[name="'+n+'"]',f).value.trim();
  const miss=[!ty&&'jenis selesai',!v('kat')&&'kategori',!v('ruas')&&'ruas · KM',!v('hasil')&&'hasil',!v('sent')&&'sentimen akhir'].filter(Boolean);
  if(miss.length)return ICC.toast('Lengkapi dulu: '+miss.join(', '),'o');
  t.own=t.own||ME;t.msgs.forEach(m=>m.nw=0);
  if($('[name="msg"]',f).checked)t.msgs.push({w:'us',t:clock(),by:ME,x:'Terima kasih Kak, semoga perjalanannya lancar. Jika ada yang ingin ditanyakan lagi, silakan hubungi kami kembali ya 🙏'});
  t.st='selesai';t.closeType=ty;window.BEthread&&BEthread(t,'selesai',{cara:'tuntas'});t.kat=v('kat');t.ruas=v('ruas');t.hasil=v('hasil');t.sentEnd=v('sent');t.dr=[];t.ask=[];t.sla=null;closing=null;
  lg(t,'Ditandai selesai oleh '+ME+' · '+CT[ty][0].toLowerCase()+' · '+t.hasil,'g');audit('Utas ditutup',t.id+' · '+CT[ty][0]);ICC.toast('Utas #'+t.id+' selesai · status di Manajemen Aduan ikut berubah');tab='selesai';return render()}
 if(a==='sim'){const x=t.sim;t.sim=null;const re=t.st==='selesai';t.msgs.push({w:'u',u:t.u,t:clock(),x,nw:1});t.st='lanjut';t.sla=15;t.own=t.own||ME;
  t.ask=[{h:'Pertanyaan lanjutan',tg:[[re?'Utas dibuka kembali':'Lanjutan','y']],p:'AI membaca riwayat utas sebelum menyarankan jawaban. Fakta lalu lintas diambil dari data '+OPS+'.',a:'Periksa saran balasan, lalu kirim'}];
  t.dr=[{to:t.u,x:t.tick?'Mohon maaf atas keterlambatannya Kak. Tiket '+t.tick+' sudah kami tandai prioritas dan petugas akan menghubungi Kakak hari ini 🙏':'Halo Kak, terima kasih sudah bertanya lagi. Kami cek dulu kondisi terkini dan segera kami kabari di sini ya 🙏'}];
  t.sum+=re?' <b>Utas dibuka kembali</b> karena pengguna membalas lagi.':' Pengguna mengirim <b>pertanyaan lanjutan</b>.';
  lg(t,re?'Pengguna membalas lagi · utas dibuka kembali':'Pertanyaan lanjutan masuk','r');t.closeType=null;audit(re?'Utas dibuka kembali':'Lanjutan masuk',t.id);tab='lanjut';return render()}
}
function right(){
 const t=get(cur),el=$('#cRight');if(!t){el.innerHTML='';return}
 const full=t.pub>=MAXPUB,hasPriv=t.ask.some(q=>q.tg.some(x=>/pribadi/.test(x[0])));
 const R=[['1 utas = 1 kasus','Semua balasan lanjutan menempel di nomor kasus yang sama.',0],['Maksimal '+MAXPUB+' balasan publik','Setelah itu tawarkan pindah ke DM supaya tidak jadi debat terbuka.',full],['Data pribadi selalu lewat DM','Nomor kartu, plat, nomor HP tidak pernah diminta di komentar.',hasPriv],['Satu utas, satu petugas','Utas dikunci agar tidak dibalas dua orang. Ganti shift membawa ringkasan.',t.own&&t.own!==ME],['Tutup dengan sopan','Kirim pesan penutup. Tanpa balasan '+CLOSEH+' jam → selesai otomatis.',t.st==='tunggu'],['AI menyarankan, petugas mengirim','Tidak ada balasan yang terkirim tanpa klik petugas.',0]];
 const DS=(t.disp||[]);
 el.innerHTML=`<div class="s-c"><div class="s-ch"><h3>🎫 Tiket aduan</h3></div><div class="c-kv"><span>No. tiket</span><b>${t.tick?esc(t.tick):'Belum dibuat'}</b><span>Disposisi</span><b>${DS.length?DS.map(d=>esc(d.to)+' · '+(d.st==='selesai'?'<span style="color:#7ee2a8">laporan masuk</span>':'<span style="color:'+(d.due&&d.due<Date.now()?'#ff8a95':'#ffd36b')+'">'+esc(window.ADtenggat?ADtenggat(d):'belum')+'</span>')).join('<br>'):'Belum didisposisi'}</b>${t.escTo?`<span>Eskalasi</span><b>${esc(t.escTo)}</b>`:''}</div><button class="s-btn c-big" id="cToAd">🎫 Buka tiket · disposisi ke unit / anak usaha</button></div>
 <div class="s-c"><div class="s-ch"><h3>✦ Ringkasan utas <small>dibuat AI</small></h3></div><p class="c-sum">${t.sum}</p></div>
 <div class="s-c"><div class="s-ch"><h3>Yang perlu dijawab sekarang</h3></div>${t.ask.length?t.ask.map((q,i)=>`<div class="c-q"><div class="t"><b>${i+1}. ${esc(q.h)}</b>${q.tg.map(x=>`<span class="cp ${x[1]}">${esc(x[0])}</span>`).join('')}</div><p>${esc(q.p)}</p><div class="act">→ ${esc(q.a)}</div></div>`).join(''):'<p class="c-sum">Tidak ada pertanyaan yang menunggu jawaban.</p>'}</div>
 <div class="s-c"><div class="s-ch"><h3>Konteks pengguna</h3></div><div class="c-kv"><span>Kasus sebelumnya</span><b>${esc(t.hist)}</b><span>Sentimen utas</span><b>${esc(t.sent)}</b><span>Tiket terkait</span><b>${t.tick?esc(t.tick):'—'}</b><span>Petugas</span><b>${t.own?esc(t.own):'Belum ada'}</b></div></div>
 <div class="s-c"><div class="s-ch"><h3>Aturan percakapan</h3><div class="r">yang menyala berlaku di utas ini</div></div>${R.map((r,i)=>`<div class="c-rule ${r[2]?'hit':''}"><i>${i+1}</i><div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div></div>`).join('')}</div>`;
 const ta=el.querySelector('#cToAd');if(ta)ta.onclick=()=>window.ADopen&&window.ADopen(t.id);
}
function render(){list();mid();right();badge();window.ADmini&&window.ADmini()}
let built=false;
function bind(){built=true;$('#cBack').onclick=()=>window.ICCshow('dash')}
window.CVrender=()=>{if(!built)bind();render()};
window.CVdata=T;
window.addEventListener('icc-login',e=>{const old=ME;ME=e.detail.nama;T.forEach(t=>{if(t.own===old)t.own=ME});try{if(built)render()}catch(x){}});
let nx=500;window.CVbump=(n,k)=>{nx=Math.max(nx,n||0);tk=Math.max(tk,k||0)};
/* reply / close from the complaint ticket (Manajemen Aduan) - same rules as the composer */
window.CVreply=(id,x)=>{const t=get(id);if(!t)return false;x=String(x||'').trim();
 if(!x){ICC.toast('Balasan masih kosong','o');return false}
 if(t.own&&t.own!==ME){lg(t,'Diambil alih '+ME+' dari '+t.own+' lewat tiket','y');audit('Ambil alih utas',t.id+' dari '+t.own);t.own=ME}
 if(t.pf==='X'&&x.length>280){ICC.toast('Balasan melebihi 280 karakter','o');return false}
 if(PRIV.test(x)){ICC.toast('Balasan publik tidak boleh memuat data pribadi (nomor, plat, email)','o');return false}
 if(t.pub>=MAXPUB){ICC.toast('Sudah '+MAXPUB+' balasan publik · lanjutkan lewat DM di Percakapan Medsos','o');return false}
 t.own=ME;t.msgs.forEach(m=>m.nw=0);t.msgs.push({w:'us',t:clock(),by:ME,x});t.pub++;t.sla=null;if(t.resp==null)t.resp=1;
 t.dr=[];t.ask=[];if(t.st!=='dm'){t.st='tunggu';t.wait=0}t.sum+=' Dibalas dari tiket '+(t.tick||t.id)+' pukul '+clock()+'.';
 lg(t,'Dibalas '+ME+' dari tiket Manajemen Aduan','y');audit('Balasan dikirim',t.id+' → '+t.u+' (dari tiket)');ICC.toast('Balasan terkirim ke '+esc(t.u));window.CVrefresh&&window.CVrefresh();return true};
window.CVnotify=(id,x,what)=>{const t=get(id);if(!t)return false;t.msgs.forEach(m=>m.nw=0);t.msgs.push({w:'us',t:clock(),by:ME,x,auto:1});t.pub++;t.sla=null;t.own=t.own||ME;if(t.resp==null)t.resp=1;
 t.dr=[];t.ask=[];if(t.st!=='dm'&&t.st!=='selesai'){t.st='tunggu';t.wait=0}lg(t,(what||'Kabar status')+' dikirim ke '+t.u,'y');audit(what||'Kabar status',t.id+' → '+t.u);window.CVrefresh&&window.CVrefresh();return true};
window.CVdm=(id,x,what)=>{const t=get(id);if(!t)return false;t.msgs.push({w:'us',t:clock(),by:ME,x,auto:1,dmv:1});lg(t,(what||'Pesan langsung')+' dikirim lewat DM ke '+t.u,'y');audit(what||'Pesan langsung',t.id+' → '+t.u+' (DM)');window.CVrefresh&&window.CVrefresh();return true};
window.CVcloseQ=(id,ty)=>{const t=get(id);if(!t)return false;if(t.own&&t.own!==ME){lg(t,'Diambil alih '+ME+' dari '+t.own+' lewat tiket','y');audit('Ambil alih utas',t.id+' dari '+t.own);t.own=ME}
 t.own=t.own||ME;t.st='selesai';t.closeType=ty||'tuntas';t.sla=null;t.dr=[];t.ask=[];lg(t,'Ditandai selesai dari tiket · '+(ty==='tiket'?'lewat tiket':'tuntas'),'g');audit('Utas ditandai selesai',t.id+' (dari tiket)');window.CVrefresh&&window.CVrefresh();return true};
window.CVfromSL=(c,topic)=>{let t=T.find(x=>x.slId===c.id);
 if(!t){const pf={x:'X',ig:'IG',fb:'FB',tt:'TT',th:'TH',yt:'YT'}[c.p]||'X',neg=c.s==='neg';
  t={id:nid(),slId:c.id,pf,u:c.u,st:'baru',own:null,pub:0,sla:15,hist:'Belum pernah',sent:neg?'Negatif':'Netral',day:0,kat:topic||'Lainnya',ruas:'',
   sum:'Diteruskan dari <b>Social Listening</b>'+(topic?' (topik: '+esc(topic)+')':'')+'. Belum ada balasan.',
   msgs:[{w:'u',u:c.u,t:clock(),x:c.text,nw:1}],
   ask:[{h:neg?'Keluhan dari Social Listening':'Percakapan dari Social Listening',tg:[[topic||'Umum','b']],p:'AI hanya memakai fakta yang sudah terverifikasi data '+OPS+'.',a:neg?'Balas dengan empati, ajak ke DM bila butuh data pribadi':'Balas singkat dan ramah'}],
   dr:[{to:c.u,x:neg?'Halo Kak, mohon maaf atas ketidaknyamanannya. Laporan Kakak sudah kami terima dan kami teruskan ke petugas terkait. Kami kabari lagi di sini ya 🙏':'Halo Kak, terima kasih sudah menyampaikan. Info terkini bisa dipantau di akun ini ya 🙏'}],log:[{t:clock(),x:'Diteruskan dari Social Listening',k:'b'}]};
  T.unshift(t);audit('Utas dibuat dari Social Listening',t.id+' · '+c.id)}
 cur=t.id;tab=t.st;window.ICCshow('cv');ICC.toast('Utas #'+t.id+' dibuka di Percakapan Medsos','b')};window.CVrefresh=()=>{if(!$('#cvv').hidden)render();else badge();window.ADrefresh?window.ADrefresh():window.ADmini&&window.ADmini()};
/* new incoming mention from the live stream on the Command Center map (DEMO) */
window.CVnew=o=>{const neg=o.sent==='neg';
 const t={id:nid(),pf:o.pf,u:o.u,st:'baru',own:null,pub:0,sla:15,hist:'Belum pernah',sent:neg?'Negatif':'Netral',day:0,kat:o.kat,ruas:o.ruas,live:1,born:Date.now(),
  sum:'Masuk langsung dari <b>Command Center · live aduan</b> ('+esc(o.ruas)+'). Belum ada balasan.',
  msgs:[{w:'u',u:o.u,t:clock(),x:o.x,nw:1}],
  ask:[{h:o.type==='Pertanyaan'?'Pertanyaan baru':'Keluhan baru',tg:[[o.kat,'b'],[o.ruas,'b']],p:'AI hanya memakai fakta yang sudah terverifikasi data '+OPS+'.',a:neg?'Balas dengan empati, ajak ke DM bila butuh data pribadi':'Jawab singkat dengan info terkini ruas'}],
  dr:[{to:o.u,x:neg?'Halo Kak, mohon maaf atas ketidaknyamanannya. Laporan Kakak di '+o.ruas+' sudah kami teruskan ke petugas di lapangan. Kami kabari lagi di sini ya 🙏':'Halo Kak, terima kasih pertanyaannya. Kami cek dulu info terkini di '+o.ruas+' dan segera kami kabari di sini ya 🙏'}],
  tick:ticket(),log:[{t:clock(),x:'Masuk dari live aduan Command Center',k:'b'}]};t.log.push({t:clock(),x:'Tiket '+t.tick+' dibuat otomatis di Manajemen Aduan',k:'b'});
 T.unshift(t);window.BEbaru&&BEbaru(t);audit('Aduan baru masuk',t.id+' · '+o.pf+' · '+o.ruas);window.CVrefresh&&window.CVrefresh();return t};
window.CVopen=id=>{if(get(id)){cur=id;tab=get(id).st}window.ICCshow('cv')};
/* menu item, next to Manajemen Aduan */
{const ad=[...document.querySelectorAll('.nv')].find(n=>n.textContent.includes('Manajemen Aduan'));
 if(ad&&!$('#cvNav')){const n=document.createElement('div');n.className='nv';n.id='cvNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">💬</span>Percakapan Medsos<span class="bd"></span>';n.onclick=()=>window.ICCshow('cv');ad.after(n);badge()}}
}
