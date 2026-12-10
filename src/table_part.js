/* ================= TABLE (aduan) ================= */
const CHN={IG:['Instagram','linear-gradient(135deg,#f58529,#dd2a7b)'],X:['X','#000'],WA:['WhatsApp','#25d366'],f:['Facebook','#1877f2'],TT:['TikTok','#111'],TV:['Aplikasi','#0b2a5c'],'☎':['Call Center','#475569']};
const ST2={p:'Diproses',w:'Menunggu Unit',d:'Selesai',e:'Lewat SLA'};
const AD=[
 {id:'CC-261208-0041',ch:'IG',isi:'Info pekerjaan di KM 35 arah Cikampek?',kat:'Pekerjaan jalan',lok:'Japek KM 35',s:'p',sla:3,t:'14:29'},
 {id:'CC-261208-0040',ch:'X',isi:'Laporan kepadatan di KM 47.',kat:'Kepadatan',lok:'Japek KM 47',s:'w',sla:12,t:'14:20',u:'Unit Operasi Lalu Lintas'},
 {id:'CC-261208-0039',ch:'WA',isi:'Transaksi gagal di GT Bekasi Timur.',kat:'Transaksi',lok:'GT Bekasi Timur',s:'e',sla:18,t:'14:14'},
 {id:'CC-261208-0038',ch:'f',isi:'Antrean panjang di GT Cikatama.',kat:'Antrean gerbang',lok:'GT Cikatama',s:'p',sla:6,t:'14:26'},
 {id:'CC-261208-0037',ch:'TV',isi:'Fasilitas toilet rest area KM 57.',kat:'Rest area',lok:'Rest Area KM 57',s:'d',sla:25,t:'13:40'},
 {id:'CC-261208-0036',ch:'TT',isi:'Kapan contraflow Japek dibuka?',kat:'Info operasional',lok:'Japek',s:'d',sla:9,t:'13:31'},
 {id:'CC-261208-0035',ch:'☎',isi:'Tarif terbaru ruas Cipularang.',kat:'Tarif',lok:'Cipularang',s:'d',sla:4,t:'13:22'},
 {id:'CC-261208-0034',ch:'WA',isi:'Lubang jalan KM 62 arah Jakarta.',kat:'Kerusakan jalan',lok:'Japek KM 62',s:'w',sla:35,t:'13:57',u:'Unit Pemeliharaan Jalan'},
 {id:'CC-261208-0033',ch:'X',isi:'Lampu PJU mati KM 120 Cipali.',kat:'Fasilitas jalan',lok:'Cipali KM 120',s:'w',sla:48,t:'13:44',u:'Unit Pemeliharaan Jalan'},
 {id:'CC-261208-0032',ch:'IG',isi:'Saldo terpotong dua kali di GT Cikunir.',kat:'Transaksi',lok:'GT Cikunir',s:'w',sla:26,t:'14:06',u:'Unit Transaksi & Gerbang Tol'},
 {id:'CC-261208-0031',ch:'☎',isi:'Mobil derek lama datang di KM 71.',kat:'Layanan derek',lok:'Japek KM 71',s:'p',sla:9,t:'14:23'},
 {id:'CC-261208-0030',ch:'f',isi:'Rest area KM 88 kotor, sampah menumpuk.',kat:'Rest area',lok:'Rest Area KM 88',s:'p',sla:11,t:'14:21'},
 {id:'CC-261208-0029',ch:'WA',isi:'Mobil mogok di bahu jalan KM 44 belum ditangani.',kat:'Gangguan',lok:'Japek KM 44',s:'e',sla:21,t:'14:11'},
 {id:'CC-261208-0028',ch:'TT',isi:'Rambu pengalihan di Karawang kurang jelas.',kat:'Rambu',lok:'Karawang',s:'p',sla:7,t:'14:25'},
 {id:'CC-261208-0027',ch:'IG',isi:'Petugas sangat membantu saat ban pecah.',kat:'Apresiasi',lok:'Jagorawi KM 18',s:'d',sla:6,t:'13:10'}];
const TOT={'':342,p:48,w:18,d:276,e:18};
let fS='',fC='',sortBy='t',grp=false;
const tblWrap=$('table',tblCard);
// toolbar
const tb=document.createElement('div');tb.className='ttb';
tb.innerHTML=`<label>Kanal<select id="tCh"><option value="">Semua kanal</option>${Object.entries(CHN).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>
<label>Urutkan<select id="tSo"><option value="t">Terbaru</option><option value="sla">SLA terlama</option><option value="ch">Kanal (A–Z)</option><option value="s">Status</option></select></label>
<label class="tg"><input type="checkbox" id="tGr"> Kelompokkan per media sosial</label><span class="tcnt" id="tCnt"></span>`;
$('.tabs',tblCard).after(tb);
const tabs=$$('.tab',tblCard);
const TW=document.createElement('div');TW.className='tscroll';tblWrap.before(TW);TW.appendChild(tblWrap);
function slaTxt(a){return a.s==='d'?`<span class="sla-ok">✓ ${a.sla} mnt</span>`:a.s==='e'?`<span class="sla-bad">${a.sla} mnt</span>`:a.s==='w'?`${a.sla} mnt`:`${a.sla} mnt`}
function rowHtml(a){const c=CHN[a.ch];return `<tr data-id="${a.id}"><td class="mono" style="font-size:11px">${a.id}</td><td><span class="chi" style="background:${c[1]}">${a.ch}</span></td><td class="ell">${a.isi}${a.s==='w'?`<small class="un">⏳ ${a.u}</small>`:''}</td><td><span class="stt ${a.s}">${ST2[a.s]}</span></td><td>${slaTxt(a)}</td></tr>`}
function renderTable(){let L=AD.filter(a=>(!fS||a.s===fS)&&(!fC||a.ch===fC));
 const so={t:(a,b)=>b.t.localeCompare(a.t),sla:(a,b)=>(b.s==='d'?-1:b.sla)-(a.s==='d'?-1:a.sla),ch:(a,b)=>CHN[a.ch][0].localeCompare(CHN[b.ch][0]),s:(a,b)=>'epwd'.indexOf(a.s)-'epwd'.indexOf(b.s)}[sortBy];L.sort(so);
 let h='<tr><th>ID Aduan</th><th>Kanal</th><th>Isi Singkat</th><th>Status</th><th>SLA</th></tr>';
 if(grp){const g={};L.forEach(a=>(g[a.ch]=g[a.ch]||[]).push(a));for(const [k,arr] of Object.entries(g)){h+=`<tr class="gh"><td colspan="5"><span class="chi" style="background:${CHN[k][1]}">${k}</span> ${CHN[k][0]} <b>${arr.length}</b> aduan · ${arr.filter(a=>a.s!=='d').length} belum selesai</td></tr>`+arr.map(rowHtml).join('')}}
 else h+=L.map(rowHtml).join('');
 if(!L.length)h+='<tr><td colspan="5" style="text-align:center;color:#64748b;padding:22px">Tidak ada aduan untuk filter ini</td></tr>';
 tblWrap.innerHTML=h;$('#tCnt').textContent=`Menampilkan ${L.length} contoh dari ${TOT[fS]} aduan`;
 $$('tr[data-id]',tblWrap).forEach(r=>r.onclick=()=>openAduan(AD.find(a=>a.id===r.dataset.id)));}
function filterTable(c){fS=c;tabs.forEach(t=>t.classList.remove('on'));const m={'':0,p:1,w:2,d:3};if(c in m)tabs[m[c]].classList.add('on');
 let chip=$('.fchip',tblCard);if(c==='e'){if(!chip){chip=document.createElement('span');chip.className='tab on fchip';chip.textContent='Lewat SLA ✕';chip.onclick=e=>{e.stopPropagation();chip.remove();filterTable('')};$('.tabs',tblCard).appendChild(chip)}}else chip&&chip.remove();renderTable();}
tabs.forEach((t,i)=>t.onclick=()=>filterTable(['','p','w','d'][i]));
$('#tCh').onchange=e=>{fC=e.target.value;renderTable()};$('#tSo').onchange=e=>{sortBy=e.target.value;renderTable()};$('#tGr').onchange=e=>{grp=e.target.checked;renderTable()};
function setRowStatus(id,s,label,u){const a=AD.find(x=>x.id===id);if(!a)return;a.s=s;if(u)a.u=u;renderTable();const r=$(`tr[data-id="${id}"]`,tblWrap);if(r)flash(r);}
const UNITS=['Unit Transaksi & Gerbang Tol','Unit Operasi Lalu Lintas','Unit Pemeliharaan Jalan','Unit Pelayanan Rest Area','Unit Layanan Derek & Rescue'];
function escalate(a,after){modal(`<h2>Eskalasi aduan ${a?a.id:''} <span class="aib">✦ Disiapkan AI</span></h2><p class="mt">${a?a.isi+' · '+a.lok:'Eskalasi temuan AI'}</p>
<div class="fg"><label>Eskalasi ke<select id="eU">${(a?UNITS:['Kepala Divisi Corporate Communication','General Manager Operasi','Direksi (laporan krisis)']).map(u=>`<option ${a&&a.u===u?'selected':''}>${u}</option>`).join('')}</select></label>
<label>Prioritas<select id="eP"><option>Tinggi</option><option>Darurat</option><option>Normal</option></select></label>
<label>Target respons<select><option>15 menit</option><option>30 menit</option><option>1 jam</option><option>Hari ini</option></select></label>
<label>Tembusan<select><option>Supervisor shift</option><option>Tidak ada</option><option>Kepala unit</option></select></label></div>
<label class="fw">Catatan eskalasi (draf AI)<textarea id="eN" rows="4">${a?`Mohon tindak lanjut segera: ${a.isi} Lokasi ${a.lok}. Aduan masuk ${a.t} WIB via ${CHN[a.ch][0]}, ${a.s==='e'?'sudah melewati SLA':'SLA berjalan '+a.sla+' menit'}. AI mendeteksi ${a.kat.toLowerCase()==='transaksi'?'11':'3'} laporan serupa dalam 1 jam terakhir. Mohon konfirmasi penanganan agar dapat kami sampaikan ke pelapor.`:'Lonjakan mention negatif +120% dalam 30 menit terkait kecelakaan Japek KM 47 dan 18 aduan melewati SLA. Mohon arahan untuk pernyataan resmi dan percepatan penanganan transaksi di GT Bekasi Timur.'}</textarea></label>
<div class="mact"><button class="mb" id="eRep">📄 Lihat laporan eskalasi</button><button class="mb y" id="eGo">⤴ Kirim eskalasi</button></div>`,640);
 $('#eRep').onclick=()=>{const u=$('#eU').value,p=$('#eP').value,n=$('#eN').value;report(a?'eskalasi':'eskalasiAI',{a,u,p,n})};
 $('#eGo').onclick=()=>{const u=$('#eU').value,p=$('#eP').value;closeModal();if(a){a.log=(a.log||[]).concat([[hm(),'Dieskalasi ke '+u+' · prioritas '+p]]);setRowStatus(a.id,'w','',u);}after&&after(u);toast('⤴ Eskalasi terkirim ke '+u+' · prioritas '+p,'y');};}
function openAduan(a){const c=CHN[a.ch];const L=(a.log||[]);
 const act={p:[['esc','⤴ Eskalasi ke unit'],['reply','Kirim balasan'],['done','✓ Tandai selesai','ok']],e:[['esc','⤴ Eskalasi ke unit'],['reply','Kirim balasan'],['done','✓ Tandai selesai','ok']],w:[['remind','🔔 Ingatkan unit'],['esc','⤴ Eskalasi ke atasan unit'],['done','✓ Konfirmasi selesai dari unit','ok']],d:[['reopen','↺ Buka kembali']]}[a.s];
 const d=drawer('Aduan '+a.id,`<div class="dsec"><span class="stt ${a.s}">${ST2[a.s]}</span><h3>${a.isi}</h3><p class="mt"><span class="chi" style="background:${c[1]};display:inline-grid;width:18px;height:18px;font-size:8px;vertical-align:-4px">${a.ch}</span> ${c[0]} · ${a.lok} · masuk ${a.t} WIB · SLA ${a.sla} mnt</p>
 ${a.s==='w'?`<div class="wu"><b>⏳ Menunggu ${a.u}</b><div class="conf"><i style="width:${Math.min(95,a.sla*2)}%;background:linear-gradient(90deg,#f6c21c,#ef4444)"></i></div><small>${a.sla} menit sejak diteruskan · target 60 menit</small></div>`:''}</div>
 <div class="dsec ai"><b>✦ Analisis AI</b><p>Kategori <b style="display:inline">${a.kat}</b> · prioritas ${a.s==='e'?'tinggi (lewat SLA)':a.s==='w'?'menunggu unit':'normal'}. ${a.kat==='Transaksi'?'11 laporan serupa di lokasi yang sama sejak 12.40 WIB, kemungkinan gangguan perangkat gardu.':'3 laporan serupa dalam 1 jam terakhir.'}</p></div>
 <div class="dsec"><b>Riwayat penanganan</b><ul class="tl"><li><i></i>Masuk via ${c[0]} · diklasifikasi AI<span>${a.t}</span></li><li><i></i>Diverifikasi dengan data operasional<span>${a.t.slice(0,3)}${String(+a.t.slice(3)+1).padStart(2,'0')}</span></li>${a.s==='w'?`<li><i class="o"></i>Diteruskan ke ${a.u}<span>${a.t.slice(0,3)}${String(+a.t.slice(3)+2).padStart(2,'0')}</span></li>`:''}${L.map(([t,x])=>`<li><i class="o"></i>${x}<span>${t}</span></li>`).join('')}${a.s==='d'?'<li><i></i>Selesai · pelapor dikonfirmasi<span>✓</span></li>':''}</ul></div>
 ${a.s!=='d'?`<div class="dsec"><b>Balasan ke pelapor <span class="aib">✦ Draf AI</span></b><textarea rows="4">Halo Kak, terima kasih atas laporannya terkait ${a.kat.toLowerCase()} di ${a.lok}. ${a.s==='w'?'Laporan sudah kami teruskan ke '+a.u+' dan sedang ditangani.':'Laporan sedang kami tindak lanjuti.'} Kami akan kabari kembali perkembangannya.</textarea></div>`:''}
 <div class="dact">${act.map(([k,l,c])=>`<button class="mb ${c||''}" data-a="${k}">${l}</button>`).join('')}<button class="mb y" data-a="rep">📄 Buat laporan</button></div>`);
 $$('.dact button',d).forEach(b=>b.onclick=()=>{const k=b.dataset.a;
  if(k==='done'){a.s='d';a.log=L.concat([[hm(),a.u?'Dikonfirmasi selesai oleh '+a.u:'Ditandai selesai']]);renderTable();drw.classList.remove('on');toast('✓ '+a.id+' selesai · balasan otomatis terkirim ke pelapor')}
  else if(k==='esc'){drw.classList.remove('on');escalate(a)}
  else if(k==='remind'){a.log=L.concat([[hm(),'Pengingat dikirim ke '+a.u]]);toast('🔔 Pengingat terkirim ke '+a.u,'y');openAduan(a)}
  else if(k==='reopen'){a.s='p';renderTable();openAduan(a);toast(a.id+' dibuka kembali','b')}
  else if(k==='reply')toast('Balasan terkirim ke pelapor '+a.id+' via '+c[0]);
  else if(k==='rep')report('aduan',{a});});}
renderTable();
$('.lnk',tblCard).onclick=()=>report('rekap',{});

/* ================= REPORTS ================= */
function report(type,o){const no='LAP/CC/'+(type==='situasi'?'SIT':type.startsWith('esk')?'ESK':type==='rekap'?'REK':'ADU')+'/2612/'+String(Math.floor(Math.random()*900)+100);const tgl='Selasa, 8 Desember 2026 · '+hm()+' WIB';let title,body;const a=o.a;
 if(type==='aduan'){title='Laporan Penanganan Aduan';const c=CHN[a.ch];body=`<table class="rt"><tr><td>ID aduan</td><td>${a.id}</td><td>Kanal</td><td>${c[0]}</td></tr><tr><td>Kategori</td><td>${a.kat}</td><td>Lokasi</td><td>${a.lok}</td></tr><tr><td>Waktu masuk</td><td>${a.t} WIB</td><td>Status</td><td>${ST2[a.s]}${a.u?' · '+a.u:''}</td></tr><tr><td>Waktu respons</td><td>${a.sla} menit</td><td>Target SLA</td><td>≤ 15 menit</td></tr></table>
 <h4>1. Ringkasan</h4><p>Pelapor menyampaikan: “${a.isi}” Aduan diklasifikasi otomatis oleh AI sebagai <b>${a.kat.toLowerCase()}</b> dan diverifikasi dengan data operasional.</p>
 <h4>2. Kronologi</h4><ul><li>${a.t} WIB · aduan masuk via ${c[0]}</li><li>Aduan diverifikasi dengan data operasional dan CCTV</li>${a.u?`<li>Aduan diteruskan ke ${a.u}</li>`:''}${(a.log||[]).map(([t,x])=>`<li>${t} WIB · ${x}</li>`).join('')}</ul>
 <h4>3. Analisis AI</h4><p>${a.kat==='Transaksi'?'Terdeteksi 11 laporan serupa di lokasi yang sama sejak 12.40 WIB. Pola mengarah ke gangguan perangkat pada 2 gardu.':'Terdeteksi 3 laporan serupa dalam 1 jam terakhir. Belum ada indikasi gangguan sistemik.'}</p>
 <h4>4. Tindak lanjut &amp; rekomendasi</h4><ul><li>Konfirmasi penanganan dari unit terkait maksimal 30 menit.</li><li>Kirim balasan perkembangan ke pelapor setiap ada update.</li><li>${a.kat==='Transaksi'?'Terbitkan informasi gangguan gerbang bila berlanjut lebih dari 1 jam.':'Pantau laporan serupa di lokasi yang sama.'}</li></ul>`;}
 else if(type==='situasi'){title='Laporan Situasi Komunikasi Publik';body=`<p class="per">Periode: 8 Desember 2026, 06.00–${hm()} WIB</p><table class="rt k"><tr><td>Total interaksi</td><td><b>12.840</b> (▲18%)</td><td>Aduan masuk</td><td><b>342</b> (▲12%)</td></tr><tr><td>Rata-rata respons</td><td><b>8,5 menit</b></td><td>Penyelesaian</td><td><b>96,2%</b></td></tr><tr><td>Sentimen positif</td><td><b>72,6%</b></td><td>Aduan lewat SLA</td><td><b>18</b></td></tr></table>
 <h4>1. Ringkasan situasi (AI)</h4><p>${sum.textContent}</p>
 <h4>2. Kejadian operasional</h4><ul><li><b>Japek KM 47</b> · kecelakaan, lajur 3–4 ditutup sejak 14.05 WIB · 312 laporan publik</li><li><b>Palimanan–Kanci KM 188</b> · preservasi 21.00–04.00 WIB</li><li><b>Solo–Ngawi KM 520</b> · padat, kecepatan rata-rata 35 km/jam</li></ul>
 <h4>3. Status aduan</h4><table class="rt"><tr><td>Diproses</td><td>48</td><td>Menunggu unit</td><td>18</td></tr><tr><td>Selesai</td><td>276</td><td>Lewat SLA</td><td>18</td></tr></table>
 <h4>4. Rekomendasi AI &amp; status</h4><ul>${recs.map(r=>`<li>${r.childNodes[1]?.textContent||''} · <b>${r.classList.contains('done')?$('.rdone',r).textContent:'belum ditindaklanjuti'}</b></li>`).join('')}</ul>`;}
 else if(type==='rekap'){title='Rekap Aduan per Media Sosial';const g={};AD.forEach(x=>{const k=CHN[x.ch][0];g[k]=g[k]||{n:0,p:0,w:0,d:0,e:0};g[k].n++;g[k][x.s]++});body=`<p class="per">Contoh rekap dari ${AD.length} aduan terbaru</p><table class="rt h"><tr><th>Kanal</th><th>Total</th><th>Diproses</th><th>Menunggu unit</th><th>Lewat SLA</th><th>Selesai</th></tr>${Object.entries(g).map(([k,v])=>`<tr><td>${k}</td><td>${v.n}</td><td>${v.p}</td><td>${v.w}</td><td>${v.e}</td><td>${v.d}</td></tr>`).join('')}</table><h4>Catatan AI</h4><p>WhatsApp dan X menyumbang aduan terbanyak yang belum selesai. Aduan transaksi dominan di WhatsApp. Disarankan menambah template balasan cepat untuk kategori transaksi.</p>`;}
 else {title='Memo Eskalasi';body=`<table class="rt"><tr><td>Kepada</td><td>${o.u}</td><td>Prioritas</td><td>${o.p}</td></tr><tr><td>Dari</td><td>Corporate Communication · Supervisor shift</td><td>Perihal</td><td>${a?'Aduan '+a.id:'Situasi komunikasi publik'}</td></tr></table><h4>Isi eskalasi</h4><p>${o.n.replace(/[<>&]/g,'')}</p><h4>Data pendukung</h4><ul>${a?`<li>Aduan: ${a.isi}</li><li>Lokasi: ${a.lok} · masuk ${a.t} WIB via ${CHN[a.ch][0]}</li>`:`<li>Mention negatif +120% dalam 30 menit</li><li>18 aduan lewat SLA (11 transaksi GT Bekasi Timur)</li>`}<li>Diolah dan diverifikasi oleh AI command center</li></ul>`;}
 modal(`<div class="rep"><div class="rh"><div><b>Corporate Communication Command Center</b><span>${title}</span></div><div class="rn">No. ${no}<br>${tgl}</div></div><div class="rbody">${body}</div>
 <div class="rsig"><div>Disusun oleh<br><b>Asisten AI · ✦</b><small>dibuat otomatis</small></div><div>Diperiksa &amp; disetujui<br><b>Supervisor Shift 2</b><small>Corporate Communication</small></div></div></div>
 <div class="mact"><button class="mb" id="rEd">✎ Edit</button><button class="mb" id="rPdf">⤓ Unduh PDF</button>${type!=='eskalasi'&&type!=='eskalasiAI'?'<button class="mb" id="rEsc">⤴ Eskalasi</button>':''}<button class="mb y" id="rSend">➤ Kirim ke pimpinan</button></div>`,760);
 $('#rEd').onclick=()=>{const b=$('.rbody');const on=b.isContentEditable;b.contentEditable=!on;b.classList.toggle('ed',!on);$('#rEd').textContent=on?'✎ Edit':'✓ Selesai edit';if(!on)b.focus()};
 $('#rPdf').onclick=()=>toast('⤓ PDF '+no+' disiapkan (mockup)','b');
 $('#rSend').onclick=()=>{closeModal();toast('➤ '+title+' '+no+' terkirim ke pimpinan')};
 const re=$('#rEsc');if(re)re.onclick=()=>escalate(type==='aduan'?a:null);}
