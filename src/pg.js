{
/* Pengaturan & Pengguna: users, roles and permissions, approval ladder, channels and data sources. DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const toast=(m,c)=>window.ICC&&window.ICC.toast(m,c);
const ROLES=['Admin Sistem','Pimpinan CC','Supervisor / Approver','Petugas CC','Petugas TCC','Unit / Anak usaha'];
const U=[
 {n:'Admin (demo)',u:'Corporate Communication',r:0,sh:'Kantor',on:1},
 {n:'Kepala CC (demo)',u:'Corporate Communication',r:1,sh:'Kantor',on:1},
 {n:'Sari (demo)',u:'Corporate Communication',r:2,sh:'Pagi',on:1},
 {n:'Rudi (demo)',u:'Corporate Communication',r:2,sh:'Malam',on:1},
 {n:'Dimas (demo)',u:'Corporate Communication',r:3,sh:'Pagi',on:1},
 {n:'Ayu (demo)',u:'Corporate Communication',r:3,sh:'Siang',on:1},
 {n:'Operator TCC 1 (demo)',u:'Traffic Control Center',r:4,sh:'24 jam',on:1},
 {n:'Unit Transaksi (demo)',u:'Unit Transaksi',r:5,sh:'Kantor',on:1},
 {n:'Pengelola Rest Area (demo)',u:'Anak usaha',r:5,sh:'Kantor',on:1},
 {n:'Petugas CC lama (demo)',u:'Corporate Communication',r:3,sh:'Pagi',on:0}];
const PERM=['Lihat dashboard','Input kejadian','Balas medsos & aduan','Setujui info rutin','Setujui PENTING','Setujui KRITIS','Disposisi aduan','Ubah aturan & otonomi agen','Kelola pengguna','Lihat audit log'];
/* role x permission; 2 = locked on, -1 = locked off (kebijakan) */
const M=[
 [2,1,0,0,0,0,0,1,2,2],
 [2,0,0,1,1,2,1,1,0,2],
 [2,0,1,1,1,1,1,0,0,1],
 [2,0,2,0,0,-1,1,-1,-1,0],
 [2,2,0,0,0,-1,0,-1,-1,0],
 [2,0,1,0,0,-1,0,-1,-1,0]];
const LOCK={'5':'Info KRITIS hanya boleh disetujui Supervisor atau Pimpinan CC.','7':'Aturan dan otonomi agen hanya diubah Admin atau Pimpinan CC.','8':'Pengelolaan pengguna khusus Admin Sistem.'};
const AP=[
 {lv:'k',n:'KRITIS',d:'kecelakaan, korban, krisis, penutupan ruas',by:'Pimpinan CC',bk:'Supervisor shift',t:10},
 {lv:'p',n:'PENTING',d:'gangguan transaksi, klarifikasi, tarif, hak jawab',by:'Supervisor / Approver',bk:'Pimpinan CC',t:15},
 {lv:'i',n:'INFO non-template',d:'info operasional yang tidak punya template',by:'Supervisor / Approver',bk:'Supervisor shift',t:20},
 {lv:'i',n:'INFO bertemplate',d:'contraflow, ganjil-genap, pemeliharaan terjadwal',by:'Otomatis (template disetujui)',bk:'—',t:0}];
const KN=[['X','api'],['Instagram','api'],['Facebook','api'],['Threads','demo'],['TikTok','demo'],['WhatsApp','api'],['Aplikasi','api'],['Maps','demo'],['Waze','manual']];
const SD=[['Data operasional TCC (lalu lintas, kejadian)',1],['CCTV ruas tol',1],['Laporan petugas patroli',1],['Call center',1],['Media online (pemantauan berita)',1],['Sensor kecepatan',0]];
const KS={api:['Terhubung API','on'],demo:['Mode DEMO','demo'],manual:['Manual','off']};
let tab='us',built=false,adding=false;
/* ---- Pengguna dari server (bila sudah masuk lewat login Vercel) ---- */
let SU=null,suErr='',pwOpen=0;const srv=()=>!!window.ICCuser;
const api=async(url,o)=>{const r=await fetch(url,o?{method:o.m,headers:{'content-type':'application/json'},body:JSON.stringify(o.b)}:{cache:'no-store'});const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok){window.ICCdenied?window.ICCdenied(r.status,d.error):toast(d.error||'Gagal','r');throw new Error(d.error||r.status)}return d};
let KK=null,kkLoad=false;const loadKK=async()=>{if(kkLoad)return;kkLoad=true;try{KK=await api('/api/konektor')}catch(e){KK={keluar:[],masuk:[],err:String(e.message)}}kkLoad=false;if(tab==='kn')render()};
function knSrv(){if(!KK){loadKK();return'<div class="s-c"><div class="s-ch"><h3>Kanal &amp; sumber data</h3></div><p class="pg-note">Memuat status dari server…</p></div>'}
 const me=window.ICCuser,adm=me.hak.includes('kelola_pengguna');
 const st=k=>k.mode==='terhubung'?'<span class="pg-st on">● Terhubung · kirim sungguhan</span>':'<span class="pg-st off">○ Simulasi · tidak dikirim ke luar</span>';
 const kunci=k=>k.kunciLengkap?'<span class="pg-st on">Lengkap</span>':k.kunciKurang.length?'<span class="pg-st off" title="'+esc(k.kunciKurang.join(', '))+'">Belum: '+esc(k.kunciKurang.join(', '))+'</span>':'<span class="pg-st off">Belum didukung</span>';
 const aksi=k=>!adm?'':k.mode==='terhubung'?`<button class="s-btn sm" data-kk="${esc(k.kanal)}" data-md="simulasi">Kembali ke simulasi</button>`:k.bisaTerhubung?`<button class="s-btn sm y" data-kk="${esc(k.kanal)}" data-md="terhubung">Hubungkan</button>`:'';
 return`<div class="s-c" style="margin-bottom:14px"><div class="s-ch"><h3>Kanal terbit · dari server</h3></div><table class="pg-tb"><thead><tr><th>KANAL</th><th>STATUS</th><th>KUNCI AKSES DI VERCEL</th><th></th></tr></thead><tbody>${KK.keluar.map(k=>`<tr><td><b>${esc(k.nama)}</b><p class="pg-note" style="margin:2px 0 0">${esc(k.catatan)}</p></td><td>${st(k)}</td><td>${kunci(k)}</td><td><div class="pg-ac">${aksi(k)}</div></td></tr>`).join('')}</tbody></table>
 <p class="pg-note">Semua kanal mulai dalam mode simulasi. Untuk memakai akun Anda sendiri, pemilik akun mengisi kunci akses di Vercel → Settings → Environment Variables (jangan lewat chat), lalu Admin Sistem menekan Hubungkan. Konten tetap hanya terbit setelah disetujui manusia.</p></div>
 <div class="s-c"><div class="s-ch"><h3>Aduan masuk otomatis (webhook)</h3></div><table class="pg-tb"><thead><tr><th>SUMBER</th><th>ALAMAT</th><th>STATUS</th></tr></thead><tbody>${KK.masuk.map(k=>`<tr><td><b>${esc(k.nama)}</b></td><td><code>${esc(location.origin)}/api/masuk/${esc(k.kanal)}</code></td><td>${k.kunciLengkap?'<span class="pg-st on">● Aktif</span>':'<span class="pg-st off">Belum: '+esc(k.kunciKurang.join(', '))+'</span>'}</td></tr>`).join('')}</tbody></table>
 <p class="pg-note">Aduan yang masuk lewat webhook langsung menjadi tiket di Manajemen Aduan Publik, tercatat atas nama "sistem".</p></div>`}
const loadSU=async()=>{try{SU=(await api('/api/pengguna')).pengguna;suErr=''}catch(e){SU=[];suErr=String(e.message)}if(tab==='us')render()};
const tgl=v=>v?new Date(v).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'Belum pernah';
function usSrv(){const me=window.ICCuser;
 if(!me.hak.includes('kelola_pengguna'))return`<div class="s-c"><div class="s-ch"><h3>Pengguna</h3></div><p class="pg-note">Anda masuk sebagai <b>${esc(me.nama)}</b> (${esc(me.peran)}). Daftar dan pengelolaan pengguna hanya untuk Admin Sistem.</p></div>`;
 if(SU===null){loadSU();return`<div class="s-c"><div class="s-ch"><h3>Pengguna</h3></div><p class="pg-note">Memuat pengguna dari server…</p></div>`}
 return`<div class="s-c pg-srv"><div class="s-ch"><h3>Pengguna (${SU.length})</h3></div>
 ${adding?`<div class="pg-in"><input id="pgN" placeholder="Nama"><input id="pgE" type="email" placeholder="Email kantor"><input id="pgU" placeholder="Unit (wajib untuk peran Unit)"><select id="pgR">${ROLES.map(r=>`<option>${r}</option>`).join('')}</select><input id="pgP" type="password" placeholder="Kata sandi awal (min. 10)" autocomplete="new-password"><button class="s-btn sm y" id="pgSave">Simpan</button><button class="s-btn sm" id="pgCancel">Batal</button></div>`:`<div class="pg-in"><button class="s-btn sm y" id="pgAdd">+ Tambah pengguna</button></div>`}
 ${suErr?`<p class="pg-note">Gagal memuat: ${esc(suErr)}</p>`:''}
 <table class="pg-tb"><thead><tr><th>NAMA</th><th>UNIT</th><th>PERAN</th><th>MASUK TERAKHIR</th><th>STATUS</th><th></th></tr></thead><tbody>${SU.map(x=>`<tr><td><b>${esc(x.nama)}</b><small>${esc(x.email)}</small></td><td>${esc(x.unit||'—')}</td><td><select data-sr="${x.id}"${x.aktif?'':' disabled'}>${ROLES.map(r=>`<option${r===x.peran?' selected':''}>${r}</option>`).join('')}</select></td><td>${tgl(x.masuk_akhir)}</td><td><span class="pg-st ${x.aktif?'on':'off'}">${x.aktif?'● Aktif':'○ Nonaktif'}</span></td><td><div class="pg-ac"><button class="s-btn sm" data-so="${x.id}">${x.aktif?'Nonaktifkan':'Aktifkan'}</button><button class="s-btn sm" data-sp="${x.id}">Reset sandi</button></div>${pwOpen===x.id?`<div class="pg-pw"><input id="pgPw" type="password" placeholder="Sandi baru (min. 10)" autocomplete="new-password"><button class="s-btn sm y" id="pgPwS">Simpan</button></div>`:''}</td></tr>`).join('')}</tbody></table>
 <p class="pg-note">Data ini tersimpan di server. Ganti peran, nonaktifkan atau reset sandi langsung mengeluarkan sesi orang itu. Sampaikan kata sandi awal langsung ke orangnya, jangan lewat grup. Semua perubahan tercatat di audit.</p></div>`}
function us(){return`<div class="s-c"><div class="s-ch"><h3>Pengguna</h3></div>
 ${adding?`<div class="pg-in"><input id="pgN" placeholder="Nama"><input id="pgU" placeholder="Unit"><select id="pgR">${ROLES.map((r,i)=>`<option value="${i}">${r}</option>`).join('')}</select><select id="pgS"><option>Pagi</option><option>Siang</option><option>Malam</option><option>Kantor</option></select><button class="s-btn sm y" id="pgSave">Simpan</button><button class="s-btn sm" id="pgCancel">Batal</button></div>`:`<div class="pg-in"><button class="s-btn sm y" id="pgAdd">+ Tambah pengguna</button></div>`}
 <table class="pg-tb"><thead><tr><th>NAMA</th><th>UNIT</th><th>PERAN</th><th>SHIFT</th><th>STATUS</th><th></th></tr></thead><tbody>${U.map((x,i)=>`<tr><td><b>${esc(x.n)}</b></td><td>${esc(x.u)}</td><td><select data-r="${i}"${x.on?'':' disabled'}>${ROLES.map((r,j)=>`<option value="${j}"${j===x.r?' selected':''}>${r}</option>`).join('')}</select></td><td>${esc(x.sh)}</td><td><span class="pg-st ${x.on?'on':'off'}">${x.on?'● Aktif':'○ Nonaktif'}</span></td><td><div class="pg-ac"><button class="s-btn sm" data-o="${i}">${x.on?'Nonaktifkan':'Aktifkan'}</button></div></td></tr>`).join('')}</tbody></table>
 <p class="pg-note">Peran menentukan hak akses (lihat tab Peran &amp; hak akses). Pengguna nonaktif tidak bisa masuk, riwayatnya tetap tersimpan di audit.</p></div>`}
function hk(){return`<div class="s-c"><div class="s-ch"><h3>Peran &amp; hak akses</h3></div><table class="pg-tb pg-mx"><thead><tr><th>HAK AKSES</th>${ROLES.map(r=>`<th>${r.toUpperCase()}</th>`).join('')}</tr></thead><tbody>${PERM.map((p,j)=>`<tr><td>${esc(p)}</td>${ROLES.map((r,i)=>{const v=M[i][j],lk=v===2||v===-1;return`<td><span class="pg-ck${v>0?' y':''}${lk?' lk':''}" data-i="${i}" data-j="${j}" title="${lk?esc(LOCK[j]||'Dikunci kebijakan'):'Klik untuk ubah'}">${v>0?'✓':''}</span></td>`}).join('')}</tr>`).join('')}</tbody></table>
 <p class="pg-note">Kotak redup dikunci kebijakan: info KRITIS hanya disetujui Supervisor atau Pimpinan CC, aturan dan otonomi agen hanya diubah Admin atau Pimpinan CC. AI tidak pernah punya hak menyetujui.</p></div>`}
function ap(){return`<div class="s-c"><div class="s-ch"><h3>Jenjang persetujuan &amp; pengganti</h3></div><table class="pg-tb"><thead><tr><th>TINGKAT</th><th>CONTOH</th><th>DISETUJUI OLEH</th><th>PENGGANTI</th><th>BATAS SEBELUM NAIK KE PENGGANTI</th></tr></thead><tbody>${AP.map((a,i)=>a.t?`<tr><td><span class="pg-lv ${a.lv}">${a.n}</span></td><td>${esc(a.d)}</td><td><select data-a="${i}" data-f="by">${['Pimpinan CC','Supervisor / Approver'].map(o=>`<option${o===a.by?' selected':''}>${o}</option>`).join('')}</select></td><td><select data-a="${i}" data-f="bk">${['Supervisor shift','Pimpinan CC','Supervisor / Approver'].map(o=>`<option${o===a.bk?' selected':''}>${o}</option>`).join('')}</select></td><td><select data-a="${i}" data-f="t">${[5,10,15,20,30].map(o=>`<option value="${o}"${o===a.t?' selected':''}>${o} menit</option>`).join('')}</select></td></tr>`:`<tr><td><span class="pg-lv">${a.n}</span></td><td>${esc(a.d)}</td><td>${esc(a.by)}</td><td>—</td><td>Sampel diaudit Supervisor setelah terbit</td></tr>`).join('')}</tbody></table>
 <p class="pg-note">Bila pemberi persetujuan tidak merespons sampai batas waktu, persetujuan otomatis naik ke pengganti. Konten tidak pernah terbit tanpa persetujuan manusia, kecuali info bertemplate yang aturannya sudah disetujui.</p></div>`}
function kn(){return`<div class="pg-two"><div class="s-c"><div class="s-ch"><h3>Kanal terbit</h3></div><table class="pg-tb"><thead><tr><th>KANAL</th><th>CARA KIRIM</th><th></th></tr></thead><tbody>${KN.map((k,i)=>`<tr><td><b>${esc(k[0])}</b></td><td><span class="pg-st ${KS[k[1]][1]}">${KS[k[1]][0]}</span></td><td><div class="pg-ac"><select data-k="${i}">${Object.entries(KS).map(([v,l])=>`<option value="${v}"${v===k[1]?' selected':''}>${l[0]}</option>`).join('')}</select></div></td></tr>`).join('')}</tbody></table><p class="pg-note">Mode DEMO: terbit disimulasikan. Manual: petugas memposting sendiri lalu menandai sudah terbit.</p></div>
 <div class="s-c"><div class="s-ch"><h3>Sumber data</h3></div><table class="pg-tb"><thead><tr><th>SUMBER</th><th>STATUS</th><th></th></tr></thead><tbody>${SD.map((d,i)=>`<tr><td>${esc(d[0])}</td><td><span class="pg-st ${d[1]?'on':'off'}">${d[1]?'● Tersambung':'○ Belum tersambung'}</span></td><td><div class="pg-ac"><button class="s-btn sm" data-s="${i}">${d[1]?'Putuskan':'Sambungkan'}</button></div></td></tr>`).join('')}</tbody></table><p class="pg-note">Data dari sumber yang belum tersambung tidak dipakai agen untuk validasi.</p></div></div>`}
function render(){if(!built)bind();$$('#pgTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));const B=$('#pgBody');B.innerHTML=(tab==='us'&&srv()?usSrv:tab==='kn'&&srv()?knSrv:{us,hk,ap,kn,rs}[tab])();
 if(tab==='kn'&&srv()){$$('[data-kk]',B).forEach(x=>x.onclick=async()=>{try{await api('/api/konektor?kanal='+x.dataset.kk,{m:'PATCH',b:{mode:x.dataset.md}});toast(x.dataset.md==='terhubung'?'✓ Kanal terhubung: konten yang disetujui akan dikirim sungguhan':'Kanal kembali ke simulasi','g')}catch(e){}KK=null;render()});return}
 if(tab==='us'&&srv()){
  $('#pgAdd',B)&&($('#pgAdd',B).onclick=()=>{adding=true;render();$('#pgN').focus()});
  $('#pgCancel',B)&&($('#pgCancel',B).onclick=()=>{adding=false;render()});
  $('#pgSave',B)&&($('#pgSave',B).onclick=async()=>{const b={nama:$('#pgN').value.trim(),email:$('#pgE').value.trim(),unit:$('#pgU').value.trim(),peran:$('#pgR').value,sandi:$('#pgP').value};
   try{await api('/api/pengguna',{m:'POST',b});adding=false;toast('✓ '+esc(b.nama)+' ditambahkan sebagai '+esc(b.peran),'g');SU=null;render()}catch(e){}});
  $$('[data-sr]',B).forEach(x=>x.onchange=async()=>{try{await api('/api/pengguna?id='+x.dataset.sr,{m:'PATCH',b:{peran:x.value}});toast('Peran diubah → '+esc(x.value),'b')}catch(e){}SU=null;render()});
  $$('[data-so]',B).forEach(x=>x.onclick=async()=>{const u=SU.find(v=>v.id===+x.dataset.so);try{await api('/api/pengguna?id='+u.id,{m:'PATCH',b:{aktif:!u.aktif}});toast(esc(u.nama)+(u.aktif?' dinonaktifkan':' diaktifkan'),'b')}catch(e){}SU=null;render()});
  $$('[data-sp]',B).forEach(x=>x.onclick=()=>{pwOpen=pwOpen===+x.dataset.sp?0:+x.dataset.sp;render();$('#pgPw')&&$('#pgPw').focus()});
  $('#pgPwS',B)&&($('#pgPwS',B).onclick=async()=>{try{await api('/api/pengguna?id='+pwOpen,{m:'PATCH',b:{sandi:$('#pgPw').value}});toast('✓ Kata sandi direset. Sampaikan langsung ke orangnya.','g');pwOpen=0;render()}catch(e){}});
  return}
 $('#pgAdd',B)&&($('#pgAdd',B).onclick=()=>{adding=true;render();$('#pgN').focus()});
 $('#pgCancel',B)&&($('#pgCancel',B).onclick=()=>{adding=false;render()});
 $('#pgSave',B)&&($('#pgSave',B).onclick=()=>{const n=$('#pgN').value.trim();if(!n){toast('Isi nama pengguna','y');return}const x={n,u:$('#pgU').value.trim()||'—',r:+$('#pgR').value,sh:$('#pgS').value,on:1};U.unshift(x);adding=false;audit('Pengguna ditambahkan',x.n+' · '+ROLES[x.r]);toast('✓ '+x.n+' ditambahkan sebagai '+ROLES[x.r],'g');render()});
 $$('[data-r]',B).forEach(s=>s.onchange=()=>{const x=U[+s.dataset.r];x.r=+s.value;audit('Peran pengguna diubah',x.n+' → '+ROLES[x.r]);toast('Peran '+x.n+' → '+ROLES[x.r],'b')});
 $$('[data-o]',B).forEach(b=>b.onclick=()=>{const x=U[+b.dataset.o];x.on=x.on?0:1;audit(x.on?'Pengguna diaktifkan':'Pengguna dinonaktifkan',x.n);toast(x.n+(x.on?' diaktifkan':' dinonaktifkan'),'b');render()});
 $$('.pg-ck',B).forEach(c=>c.onclick=()=>{const i=+c.dataset.i,j=+c.dataset.j,v=M[i][j];if(v===2||v===-1){toast('🔒 '+(LOCK[j]||'Dikunci kebijakan'),'y');return}M[i][j]=v?0:1;audit('Hak akses diubah',ROLES[i]+' · '+PERM[j]+(M[i][j]?' diberikan':' dicabut'));render()});
 $$('[data-a]',B).forEach(s=>s.onchange=()=>{const a=AP[+s.dataset.a],f=s.dataset.f;a[f]=f==='t'?+s.value:s.value;audit('Jenjang persetujuan diubah',a.n+' · '+(f==='by'?'disetujui oleh '+a.by:f==='bk'?'pengganti '+a.bk:'batas '+a.t+' menit'));toast('✓ Jenjang '+a.n+' diperbarui','g')});
 $$('[data-k]',B).forEach(s=>s.onchange=()=>{const k=KN[+s.dataset.k];k[1]=s.value;audit('Cara kirim kanal diubah',k[0]+' → '+KS[k[1]][0]);render()});
 $$('[data-s]',B).forEach(b=>b.onclick=()=>{const d=SD[+b.dataset.s];d[1]=d[1]?0:1;audit(d[1]?'Sumber data disambungkan':'Sumber data diputus',d[0]);render()})}
function rs(){const D=window.JMDATA;if(!D)return'';const e=x=>String(x==null?'':x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const card=(t,b)=>`<div class="s-c" style="margin-bottom:14px"><div class="s-ch"><h3>${t}</h3></div>${b}</div>`;
 const tb=(rows)=>`<table class="pg-tb"><thead><tr><th>Ruas</th><th>Pengelola</th><th>Kantor ruas</th><th style="text-align:right">Panjang</th></tr></thead><tbody>${rows.map(o=>`<tr><td>${e(o.n)}</td><td>${e(o.p)}</td><td>${e(o.kt||'—')}</td><td style="text-align:right">${o.km?e(o.km.replace('.',','))+' km':'—'}</td></tr>`).join('')}</tbody></table>`;
 const grp=g=>D.ops.filter(o=>o.g===g);
 const subs=[...new Set([...D.ops,...D.kon].map(o=>o.p).filter(p=>/^PT /.test(p)&&!/Persero/.test(p)))].sort();
 const routes=D.route.map(([re,k,lab,pri])=>{const en=D.ent.find(x=>x.k===k);return`<tr><td>${e(re.split('|').slice(0,4).join(', '))}</td><td>${pri?'<b>'+e(en.n)+'</b>':'Regional pengelola ruas'}</td><td>${pri?'Regional pengelola ruas':e(en.n)}</td></tr>`}).join('');
 return card('Arah disposisi aduan',`<p class="pg-note" style="margin-top:0">Saat aduan dibuka di Manajemen Aduan Publik, tujuan disposisi disarankan otomatis dari <b>ruas</b> dan <b>jenis masalahnya</b>. Contoh: aduan lalu lintas di JORR disarankan ke ${e(D.gn.Metropolitan)} Regional Division. Aduan CCTV disarankan ke ${e(D.ent[0].n)}. Petugas tetap bisa memilih tujuan lain.</p>
  <table class="pg-tb"><thead><tr><th>Jenis masalah (kata kunci)</th><th>Tujuan utama</th><th>Tembusan / tujuan kedua</th></tr></thead><tbody>${routes}<tr><td>Lainnya</td><td>Regional pengelola ruas</td><td>Pengelola ruas (badan usaha)</td></tr></tbody></table>`)
 +card('Regional dan anak usaha pengelola',`<table class="pg-tb"><thead><tr><th>Regional / anak usaha</th><th>Wilayah ruas</th><th style="text-align:right">Ruas</th></tr></thead><tbody>${['Metropolitan','Transjawa','Nusantara'].map(g=>`<tr><td><b>${e(grp(g)[0].reg)}</b></td><td>${e([...new Set(grp(g).map(o=>o.n.replace(/^Tol /,'')))].slice(0,4).join(', '))}…</td><td style="text-align:right">${grp(g).length}</td></tr>`).join('')}</tbody></table>`)
 +card('Anak perusahaan pendukung',`<table class="pg-tb"><thead><tr><th>Anak usaha / unit</th><th>Bidang</th></tr></thead><tbody>${D.ent.map(x=>`<tr><td><b>${e(x.n)}</b></td><td>${e(x.t)}</td></tr>`).join('')}</tbody></table>`)
 +card('Ruas beroperasi · '+e(D.gn.Metropolitan),tb(grp('Metropolitan')))
 +card('Ruas beroperasi · '+e(D.gn.Transjawa),tb(grp('Transjawa')))
 +card('Ruas beroperasi · '+e(D.gn.Nusantara),tb(grp('Nusantara')))
 +card('Ruas dalam tahap konstruksi',`<table class="pg-tb"><thead><tr><th>Ruas</th><th>Pengelola</th></tr></thead><tbody>${D.kon.map(o=>`<tr><td>${e(o.n)}</td><td>${e(o.p)}</td></tr>`).join('')}</tbody></table>`)
 +card(`Badan usaha pengelola ruas (${subs.length})`,`<ul class="pg-subs">${subs.map(p=>`<li>${e(p)}</li>`).join('')}</ul><p class="pg-note">Sumber: ${e(D.src)}; ${e(D.src_ent)}. Panjang "—" berarti tidak disebutkan di situs.</p>`)}
function bind(){built=true;if(window.JMDATA&&!document.querySelector('#pgTabs [data-t="rs"]')){const b=document.createElement('button');b.dataset.t='rs';b.textContent='Ruas & anak usaha';document.getElementById('pgTabs').appendChild(b)}$('#pgBack').onclick=()=>window.ICCshow('dash');$$('#pgTabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;adding=false;render()})}
window.PGrender=render;
}
