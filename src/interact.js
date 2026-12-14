{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const now=()=>{const d=new Date(2026,11,8,14,32,8+Math.floor((Date.now()-T0)/1000));return d};
const T0=Date.now();
const hm=()=>{const d=now();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};

/* ---------- shared UI ---------- */
const ui=document.createElement('div');
ui.innerHTML=`<div class="ovl" id="ovl"><div class="mbox" id="mbox"><button class="mx" id="mx">×</button><div id="mbody"></div></div></div>
<div class="drw" id="drw"><div class="dh"><b id="dtitle"></b><button class="mx" id="dx">×</button></div><div class="db" id="dbody"></div></div>
<div class="tst" id="tst"></div><div class="tip" id="tip"></div>`;
document.body.appendChild(ui);
const ovl=$('#ovl'),mbody=$('#mbody'),drw=$('#drw'),dbody=$('#dbody'),tip=$('#tip');
function toast(m,c='g'){const t=document.createElement('div');t.className='ti '+c;t.innerHTML=m;$('#tst').appendChild(t);setTimeout(()=>t.classList.add('out'),2600);setTimeout(()=>t.remove(),3000);}
function modal(html,w=560){mbody.innerHTML=html;$('#mbox').style.width=w+'px';ovl.classList.add('on');return mbody;}
function closeModal(){ovl.classList.remove('on');}
ovl.addEventListener('click',e=>{if(e.target===ovl)closeModal()});$('#mx').onclick=closeModal;
function drawer(title,html){$('#dtitle').textContent=title;dbody.innerHTML=html;drw.classList.add('on');return dbody;}
$('#dx').onclick=()=>drw.classList.remove('on');
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();drw.classList.remove('on');$$('.dd').forEach(d=>d.remove());}});
async function typeInto(el,text,sp=12){el.textContent='';el.classList.add('typing');for(let i=0;i<text.length;i+=2){el.textContent=text.slice(0,i+2);await sleep(sp);}el.classList.remove('typing');}
function flash(el){if(!el)return;el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}
function dd(anchor,html){$$('.dd').forEach(d=>d.remove());const d=document.createElement('div');d.className='dd';d.innerHTML=html;document.body.appendChild(d);const r=anchor.getBoundingClientRect();d.style.top=(r.bottom+window.scrollY+8)+'px';d.style.left=Math.min(r.right+window.scrollX-d.offsetWidth,document.body.clientWidth-d.offsetWidth-10)+'px';setTimeout(()=>document.addEventListener('click',function h(ev){if(!d.contains(ev.target)){d.remove();document.removeEventListener('click',h)}}),0);return d;}

/* ---------- clock ---------- */
const clk=$('.clock b');setInterval(()=>{const d=now();clk.textContent=[d.getHours(),d.getMinutes(),d.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':')+' WIB'},1000);

/* ---------- element refs ---------- */
const cards={};$$('.card').forEach(c=>{const h=$('h3',c);if(h)cards[h.textContent.trim().split(' (')[0].split(' (')[0]]=c;});
const C=k=>Object.entries(cards).find(([n])=>n.startsWith(k))?.[1];
const apCard=C('Draf AI'),tblCard=C('Aduan'),feedCard=C('Live Social'),mapCard=C('Peta'),notifCard=C('Notifikasi'),topCard=C('Topik'),aiBox=$('.aibox');
let pending=6;
function setPending(n){pending=n;const l=$('.ch .lnk',apCard);if(l)l.textContent=n+' draf →';const b=$$('.nv').find(x=>x.textContent.includes('Review'))?.querySelector('.bd');if(b)b.textContent=n;const s=$('.stg.hum .x span');if(s)s.textContent=n+' menunggu';}

/* ================= RINGKASAN AI ================= */
const sum=$('.aisum',aiBox),sub=$('.aih small',aiBox);
// header controls
const ctl=document.createElement('div');ctl.className='aictl';
ctl.innerHTML=`<button class="ab" id="aiRef">↻ Perbarui</button><button class="ab" id="aiDet">Detail</button><button class="ab" id="aiEsc">⤴ Eskalasi</button><button class="ab y" id="aiRep">📄 Buat laporan</button>`;
$('.aih',aiBox).appendChild(ctl);
// ask row
const ask=document.createElement('div');ask.className='aiask';
ask.innerHTML=`<div class="aiin"><span>✦</span><input id="aiQ" placeholder="Tanya AI tentang situasi saat ini…" autocomplete="off"><button id="aiGo">Tanya</button></div>
<div class="aichips"><span>Ruas mana paling kritis?</span><span>Kenapa sentimen negatif naik?</span><span>Apa yang harus diprioritaskan?</span></div>
<div class="aians" id="aiAns"></div>`;
$('.legend-ai',aiBox).before(ask);
const SUMS=[
 null,
 'Situasi mulai terkendali: kecelakaan Japek KM 47 dalam penanganan, lajur 3 dalam proses dibuka. Mention negatif turun 34% sejak 14:30. Masih ada 18 aduan lewat SLA, terbanyak soal transaksi gagal di GT Bekasi Timur. Sentimen positif stabil di 72,6%.',
 'Perhatian utama bergeser ke kepadatan JORR arah Pondok Indah jelang jam pulang kantor (94 laporan, naik 40%). Kecelakaan KM 47 masih menjadi topik nomor satu. Disarankan menerbitkan info rute alternatif dalam 15 menit ke depan.'];
let sumIdx=0;
function wireEm(){const ems=$$('em',sum);ems.forEach(e=>e.classList.add('lk'));
 if(ems[0])ems[0].onclick=()=>{flash(mapCard);setTimeout(()=>window.mapOpen&&window.mapOpen('jakci',true),500)};
 if(ems[1])ems[1].onclick=()=>{filterTable('e');flash(tblCard)};}
wireEm();
$('#aiRef').onclick=async()=>{const b=$('#aiRef');b.disabled=true;b.textContent='Menganalisis…';sum.innerHTML='<span class="shim">AI sedang membaca 12.840 interaksi, data operasional &amp; media…</span>';await sleep(1300);
 sumIdx=(sumIdx%2)+1;const t=SUMS[sumIdx];await typeInto(sum,t,10);
 sum.innerHTML=t.replace(/(kecelakaan Japek KM 47|kecelakaan KM 47)/,'<em>$1</em>').replace(/(18 aduan)/,'<em>$1</em>');wireEm();
 sub.textContent='Dibuat otomatis oleh AI dari 12.840 interaksi, data operasional & media · '+hm()+' WIB';b.disabled=false;b.textContent='↻ Perbarui';toast('✦ Ringkasan AI diperbarui','p');};
$('#aiDet').onclick=()=>modal(`<h2>✦ Analisis AI · Detail</h2><p class="mt">Sumber: 12.840 interaksi publik, 6 laporan operasional, 214 artikel media · ${hm()} WIB</p>
<div class="mgrid">
<div class="mstat"><small>Mention negatif (30 mnt)</small><b style="color:#f87171">+120%</b><span>dipicu kecelakaan KM 47</span></div>
<div class="mstat"><small>Aduan lewat SLA</small><b style="color:#fbbf24">18</b><span>11 transaksi · 5 kepadatan · 2 lainnya</span></div>
<div class="mstat"><small>Sentimen positif</small><b style="color:#4ade80">72,6%</b><span>stabil vs kemarin</span></div></div>
<h4>Temuan utama</h4><ol class="ml"><li><b>Kecelakaan Japek KM 47</b> menyumbang 38% percakapan negatif. Pengguna paling banyak menanyakan estimasi waktu dan rute alternatif.</li><li><b>GT Bekasi Timur</b>: pola aduan kartu gagal berulang sejak 12:40. Kemungkinan gangguan perangkat di 2 gardu.</li><li><b>Apresiasi</b> naik untuk info preservasi yang diumumkan lebih awal. Pola ini layak dipertahankan.</li></ol>
<h4>Tingkat keyakinan AI</h4><div class="conf"><i style="width:86%"></i></div><p class="mt">86% · diverifikasi silang dengan data pusat kendali lalu lintas dan CCTV</p>
<div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Tutup</button><button class="mb" id="mEsc">⤴ Eskalasi ke pimpinan</button><button class="mb y" id="mExp">📄 Buat laporan</button></div>`,640)&&($('#mExp').onclick=()=>report('situasi',{}))&&($('#mEsc').onclick=()=>escalate(null));
$('#aiEsc').onclick=()=>escalate(null);$('#aiRep').onclick=()=>report('situasi',{});
// Ask AI inline
const ANS=[
 [/kritis|ruas|paling/i,'Ruas paling kritis saat ini: <b>Jakarta–Cikampek KM 47</b> (kecelakaan, lajur 3–4 ditutup, 312 laporan). Berikutnya <b>JORR arah Pondok Indah</b> (padat, 94 laporan) dan <b>Solo–Ngawi KM 520</b> (padat).'],
 [/sentimen|negatif|kenapa/i,'Sentimen negatif naik karena <b>kecelakaan KM 47</b> (38% mention negatif) dan <b>transaksi gagal di GT Bekasi Timur</b> (21%). Keluhan terbanyak soal tidak adanya info estimasi waktu penanganan.'],
 [/prioritas|harus|lakukan/i,'Prioritas 15 menit ke depan: <b>1)</b> terbitkan update KM 47 (draf siap), <b>2)</b> eskalasi 18 aduan lewat SLA ke unit transaksi, <b>3)</b> siapkan info rute alternatif Japek. Ketiganya ada di Rekomendasi AI.'],
 [/aduan|sla/i,'Ada <b>18 aduan lewat SLA</b>: 11 transaksi (GT Bekasi Timur), 5 kepadatan, 2 lainnya. Rata-rata keterlambatan 6 menit di atas target.'],
 [/.*/,'Berdasarkan data saat ini, situasi didominasi kecelakaan Japek KM 47 dan aduan transaksi di GT Bekasi Timur. Coba tanyakan ruas tertentu, aduan, atau prioritas tindakan.']];
async function askAI(q){if(!q.trim())return;const box=$('#aiAns');box.classList.add('on');box.innerHTML=`<div class="qq">${q.replace(/[<>&]/g,'')}</div><div class="aa"><span class="shim">AI sedang menyusun jawaban…</span></div>`;await sleep(900);
 const a=ANS.find(([r])=>r.test(q))[1];const el=$('.aa',box);const plain=a.replace(/<[^>]+>/g,'');await typeInto(el,plain,9);el.innerHTML=a+' <button class="ab sm" id="aiClr">Tutup</button>';$('#aiClr').onclick=()=>{box.classList.remove('on');box.innerHTML=''};}
$('#aiGo').onclick=()=>{askAI($('#aiQ').value);$('#aiQ').value=''};
$('#aiQ').addEventListener('keydown',e=>{if(e.key==='Enter'){askAI(e.target.value);e.target.value=''}});
$$('.aichips span').forEach(s=>s.onclick=()=>askAI(s.textContent));
// Recommendations
const recs=$$('.rec',aiBox);
function recDone(r,label){r.classList.add('done');const b=$('button',r);b.outerHTML=`<span class="rdone">✓ ${label}</span>`;}
const CH={X:'[UPDATE] 14.05 WIB terjadi kecelakaan di Tol Japek KM 47 arah Cikampek. Lajur 3 & 4 ditutup, lalu lintas dialihkan ke lajur 1–2. Kurangi kecepatan & ikuti arahan petugas. #InfoTol',
 Instagram:'⚠️ INFO LALU LINTAS\n\nTol Japek KM 47 arah Cikampek\n🕑 Sejak 14.05 WIB\n🚧 Lajur 3 & 4 ditutup karena kecelakaan\n\nPengguna jalan diimbau mengurangi kecepatan dan mengikuti arahan petugas. Info terkini akan kami perbarui.',
 WhatsApp:'*Info Lalu Lintas 14.05 WIB*\nKecelakaan di Tol Japek KM 47 arah Cikampek. Lajur 3–4 ditutup. Mohon kurangi kecepatan dan ikuti arahan petugas di lokasi.',
 'Aplikasi':'Kecelakaan KM 47 arah Cikampek · lajur 3–4 ditutup · sejak 14.05 WIB',Waze:'Kecelakaan · lajur 3–4 ditutup · KM 47 arah Cikampek'};
function reviewDraft(onOk){const tabs=Object.keys(CH);modal(`<h2>Review draf · Kecelakaan Japek KM 47 <span class="aib">✦ Draf AI</span></h2>
<div class="mtabs">${tabs.map((t,i)=>`<span class="${i?'':'on'}" data-t="${t}">${t}</span>`).join('')}</div>
<div class="m2"><div><small class="ml2">Draf konten</small><textarea id="dtx" rows="8">${CH.X}</textarea></div>
<div><small class="ml2">Cek fakta AI vs data sumber</small><ul class="fcl"><li>✓ Lokasi: Japek KM 47</li><li>✓ Arah: Cikampek</li><li>✓ Waktu: 14.05 WIB</li><li>✓ Lajur ditutup: 3 & 4</li><li>✓ Sumber: CCTV + patroli</li></ul><div class="fcok">6/6 fakta sesuai sumber</div></div></div>
<div class="mact"><button class="mb" id="dRev">↺ Minta revisi</button><button class="mb ok" id="dOk">✓ Setujui &amp; terbitkan ke 9 kanal</button></div>`,760);
 $$('.mtabs span').forEach(s=>s.onclick=()=>{$$('.mtabs span').forEach(x=>x.classList.remove('on'));s.classList.add('on');$('#dtx').value=CH[s.dataset.t]});
 $('#dRev').onclick=()=>{closeModal();toast('↺ Catatan revisi dikirim. AI menyusun ulang draf…','y')};
 $('#dOk').onclick=async()=>{const b=$('#dOk');b.textContent='Menerbitkan…';await sleep(900);closeModal();onOk&&onOk();toast('✓ Update KM 47 terbit di 9 kanal · '+hm()+' WIB');};}
recs[0]&&($('button',recs[0]).onclick=()=>reviewDraft(()=>{recDone(recs[0],'Terbit '+hm());removeAp(0)}));
recs[1]&&($('button',recs[1]).onclick=()=>{modal(`<h2>Eskalasi aduan lewat SLA <span class="aib">✦ Disiapkan AI</span></h2><p class="mt">18 aduan terpilih otomatis oleh AI berdasarkan kategori &amp; lokasi</p>
<div class="esl"><label><input type="checkbox" checked> 11 aduan · Transaksi gagal GT Bekasi Timur</label><label><input type="checkbox" checked> 5 aduan · Kepadatan Japek KM 40–47</label><label><input type="checkbox" checked> 2 aduan · Lainnya</label></div>
<small class="ml2">Unit tujuan</small><select id="eUnit"><option>Unit Transaksi &amp; Gerbang Tol</option><option>Unit Operasional Lalu Lintas</option><option>Unit Pelayanan Rest Area</option></select>
<small class="ml2">Catatan untuk unit (draf AI)</small><textarea rows="4">Mohon tindak lanjut 11 aduan transaksi gagal di GT Bekasi Timur sejak 12.40 WIB. Pola menunjukkan kemungkinan gangguan perangkat di gardu 3 dan 5. Pelapor menunggu konfirmasi; target respons 15 menit.</textarea>
<div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Batal</button><button class="mb y" id="eGo">➤ Kirim eskalasi</button></div>`,600);
 $('#eGo').onclick=()=>{const u=$('#eUnit').value;closeModal();recDone(recs[1],'Dieskalasi');setRowStatus('CC-261208-0039','w','','Unit Transaksi & Gerbang Tol');setRowStatus('CC-261208-0029','w','','Unit Layanan Derek & Rescue');readNotif(1);toast('➤ 18 aduan dieskalasi ke '+u);};});
function newDraft(title,ctx,onSend){modal(`<h2>${title} <span class="aib">✦ AI</span></h2><p class="mt">${ctx}</p>
<small class="ml2">Draf (bisa diedit)</small><textarea id="ndx" rows="7"></textarea>
<small class="ml2">Kanal tujuan</small><div class="chk">${['X','Instagram','WhatsApp','Facebook','TikTok','Aplikasi Tol','Waze'].map((c,i)=>`<label><input type="checkbox" ${i<5?'checked':''}> ${c}</label>`).join('')}</div>
<div class="mact"><button class="mb" id="ndR">↻ Buat ulang</button><button class="mb y" id="ndS">Kirim ke approval →</button></div>`,640);
 const gen=async()=>{const t=$('#ndx');t.placeholder='AI sedang menulis…';await sleep(600);await typeInto(t,ctx.includes('pengalihan')?'[INFO PENGALIHAN] Imbas kecelakaan di Tol Japek KM 47 arah Cikampek, pengguna jalan disarankan keluar di GT Cikarang Barat dan melalui jalan arteri Cikarang–Karawang, lalu masuk kembali di GT Karawang Barat. Estimasi tambahan waktu ±20 menit. Ikuti arahan petugas di lapangan.':onSend.text,8)};
 gen();$('#ndR').onclick=gen;$('#ndS').onclick=()=>{const v=$('#ndx').value;closeModal();onSend.go(v);};}
recs[2]&&($('button',recs[2]).onclick=()=>newDraft('Draf info pengalihan arus Japek','AI menyusun info pengalihan berdasarkan kejadian KM 47 dan rute alternatif terdekat',{go:v=>{recDone(recs[2],'Draf dikirim');addAp('KRITIS','kr','Info Operasional · Pengalihan','Pengalihan arus Japek arah Cikampek',v);toast('Draf dikirim ke antrean approval','p')}}));

/* ================= APPROVAL QUEUE ================= */
function removeAp(i){const a=$$('.ap',apCard)[i];if(!a)return;a.classList.add('gone');setTimeout(()=>a.remove(),400);setPending(Math.max(0,pending-1));}
function wireAp(a){const ok=$('.bt.ok',a),rv=$('.bt.rv',a);
 if(ok)ok.onclick=()=>{const n=$$('.chs .chi',a).length;a.classList.add('gone');setTimeout(()=>a.remove(),400);setPending(Math.max(0,pending-1));toast('✓ Disetujui · terbit ke '+n+' kanal · '+hm()+' WIB');};
 if(rv)rv.onclick=()=>{modal(`<h2>Minta revisi</h2><p class="mt">${$('.tt',a).textContent}</p><small class="ml2">Catatan untuk AI</small><textarea id="rvn" rows="3">Tambahkan estimasi waktu penanganan dan rute alternatif.</textarea><div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Batal</button><button class="mb y" id="rvGo">Kirim ke AI</button></div>`,480);
  $('#rvGo').onclick=async()=>{closeModal();const f=$('.fc',a);f.className='fc w';f.textContent='↻ AI merevisi…';await sleep(1800);f.className='fc';f.textContent='✓ Draf diperbarui AI';flash(a);toast('✦ Draf direvisi AI sesuai catatan','p')};};
 $('.tt',a).style.cursor='pointer';$('.tt',a).onclick=()=>{if($('.tt',a).textContent.includes('KM 47')&&$('.tag.kr',a))reviewDraft(()=>{a.classList.add('gone');setTimeout(()=>a.remove(),400);setPending(pending-1)});else toast('Membuka draf: '+$('.tt',a).textContent,'b')};}
$$('.ap',apCard).forEach(wireAp);
// third card (rejected) — add fix button
const ap3=$$('.ap',apCard)[2];if(ap3){const ft=$('.ft',ap3);const b=document.createElement('span');b.style.cssText='margin-left:auto;display:flex;gap:5px';b.innerHTML='<button class="bt rv">Lihat temuan</button>';ft.appendChild(b);
 $('button',b).onclick=()=>modal(`<h2>Temuan cek fakta AI</h2><p class="mt">Preservasi KM 35–37</p><ul class="fcl"><li class="x">✕ Jam pekerjaan di draf: 20.00–03.00 · Sumber: 21.00–04.00</li><li>✓ Lokasi KM 35–37</li><li>✓ Lajur ditutup: 1</li></ul><div class="mact"><button class="mb y" id="fx">✦ Perbaiki otomatis dengan AI</button></div>`,480)&&($('#fx').onclick=async()=>{closeModal();const f=$('.fc',ap3);f.className='fc w';f.textContent='↻ AI memperbaiki…';await sleep(1500);f.className='fc';f.textContent='✓ Cek fakta AI: sesuai';b.innerHTML='<button class="bt rv">Revisi</button><button class="bt ok">Setujui</button>';wireAp(ap3);toast('✦ Jam pekerjaan dikoreksi sesuai sumber','p')});}
function apChips(){const ex=window.ICCapExtra,k=ex&&ex.kanal&&ex.kanal.length?ex.kanal:['X','IG','WA'];const B={X:'#000',IG:'#dd2a7b',WA:'#25d366',TH:'#5b3fd6',FB:'#1877f2',WEB:'#0b5bd3',APP:'#1d6fd1',VMS:'#333',TT:'#111',WAZE:'#33ccff'};const T={FB:'f',WAZE:'Wz',WEB:'Web'};return k.map(c=>`<span class="chi" data-ik="${c}" style="background:${B[c]||'#555'}">${T[c]||c}</span>`).join('')}
function addAp(tag,tc,meta,title,text){const a=document.createElement('div');a.className='ap new';a.innerHTML=`<div class="h"><span class="tag ${tc}">${tag}</span>${meta}<span style="margin-left:auto" class="aib">✦ Draf AI</span></div><div class="tt">${title}</div><div class="pv">“${text.slice(0,110).replace(/[<>&]/g,'')}…”</div><div class="ft"><div class="chs">${apChips()}</div><span class="fc">✓ Cek fakta AI: sesuai</span><span style="margin-left:auto;display:flex;gap:5px"><button class="bt rv">Revisi</button><button class="bt ok">Setujui</button></span></div>`;
 const first=$('.ap',apCard);first?first.before(a):apCard.appendChild(a);wireAp(a);setPending(pending+1);flash(a);window.ICCapBaru&&window.ICCapBaru(a,{tag,meta,title,text});}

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
 {id:'CC-261208-0033',ch:'X',isi:'Lampu PJU mati KM 20 Japek II Selatan.',kat:'Fasilitas jalan',lok:'Japek II Selatan KM 20',s:'w',sla:48,t:'13:44',u:'Unit Pemeliharaan Jalan'},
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
 $('#eGo').onclick=()=>{const u=$('#eU').value,p=$('#eP').value;closeModal();drw.classList.remove('on');if(a){a.log=(a.log||[]).concat([[hm(),'Dieskalasi ke '+u+' · prioritas '+p]]);setRowStatus(a.id,'w','',u);}after&&after(u);toast('⤴ Eskalasi terkirim ke '+u+' · prioritas '+p,'y');};}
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

/* ================= FEED ================= */
const feed=$('.feed',feedCard);
function wireFi(f){f.style.cursor='pointer';f.onclick=e=>{if(e.target.closest('.fx'))return;let x=$('.fx',f);if(x){x.remove();return}const nm=$('.h b',f).textContent;x=document.createElement('div');x.className='fx';
 x.innerHTML=`<small>✦ Saran balasan AI</small><textarea rows="3">Halo ${nm.startsWith('@')?'Kak':nm.split(' ')[0]}, terima kasih sudah menghubungi kami. ${$('.lab',f).textContent==='Apresiasi'?'Senang info kami membantu perjalanan Kakak. Hati-hati di jalan!':'Informasi Kakak sudah kami terima dan sedang kami tindak lanjuti bersama petugas di lapangan.'}</textarea><div><button class="bt ok" data-a="s">Kirim balasan</button><button class="bt rv" data-a="c">Jadikan aduan</button><button class="bt no" data-a="i">Abaikan</button></div>`;
 $('div[style*=flex]',f).appendChild(x);$$('button',x).forEach(b=>b.onclick=()=>{const a=b.dataset.a;x.remove();if(a==='s'){$('.h',f).insertAdjacentHTML('beforeend','<span class="lab a" style="margin-left:6px">Dibalas ✓</span>');toast('Balasan terkirim ke '+nm)}else if(a==='c'){toast('Aduan baru dibuat dari postingan '+nm,'y')}else{f.style.opacity=.45}});};}
$$('.fi',feed).forEach(wireFi);
const POOL=[['WA','#25d366','Andi R.','Keluhan','k','Gerbang tol Cikarang Utama antre panjang, gardu otomatis error.','Aduan Publik'],['X','#000','@nanda***','Pertanyaan','q','Lajur KM 47 sudah dibuka belum min?','Info Operasional'],['IG','#dd2a7b','@rina***','Apresiasi','a','Petugas di KM 47 sigap banget, makasih!','Apresiasi'],['f','#1877f2','Dedi K.','Pertanyaan','q','Rest area KM 62 buka 24 jam kah?','Info Layanan']];
let pi=0;setInterval(()=>{const p=POOL[pi++%POOL.length];const f=document.createElement('div');f.className='fi new';f.innerHTML=`<div class="chi" style="background:${p[1]}">${p[0]}</div><div style="flex:1"><div class="h"><b>${p[2]}</b><span>· baru saja</span><span class="lab ${p[4]}">${p[3]}</span></div><p>${p[5]}</p><div class="ai"><span class="aib">✦ AI</span>Kategori <b>${p[6]}</b> · dipilah otomatis</div></div>`;
 feed.prepend(f);wireFi(f);const all=$$('.fi',feed);if(all.length>6)all.at(-1).remove();const kv=$$('.kpi .v')[0];if(kv){const n=parseInt(kv.firstChild.textContent.replace(/\./g,''))+1;kv.firstChild.textContent=n.toLocaleString('id-ID')}},14000);
$('.lnk',feedCard).onclick=()=>window.ICCshow('sl');

/* ================= SENTIMENT / TREND / TOPICS ================= */
const SMAP={Positif:['a'],Netral:['q','i'],Negatif:['k'],'Tidak':[]};
$$('.lg div').forEach(d=>{d.style.cursor='pointer';d.onclick=()=>{const k=d.textContent.trim().split(/\s/)[0];const on=d.classList.toggle('sel');$$('.lg div').forEach(x=>x!==d&&x.classList.remove('sel'));
 $$('.fi',feed).forEach(f=>{const c=$('.lab',f).className.split(' ')[1];f.style.display=(!on||SMAP[k].includes(c))?'':'none'});
 const h=$('.ch h3 span',feedCard);h.textContent=on?'(filter: '+k+')':'(dipilah AI)';if(on){flash(feedCard);toast('Feed difilter: sentimen '+k,'b')}}});
const TV=[1240,1380,1560,1490,1620,1650,2118],TD=['2 Des','3 Des','4 Des','5 Des','6 Des','7 Des','8 Des'];
$$('svg[viewBox="0 0 300 150"] circle').forEach((c,i)=>{c.style.cursor='pointer';c.addEventListener('mouseenter',e=>{tip.innerHTML=`<b>${TD[i]}</b><br>${TV[i].toLocaleString('id-ID')} percakapan`;tip.style.display='block';const r=c.getBoundingClientRect();tip.style.left=(r.left+window.scrollX)+'px';tip.style.top=(r.top+window.scrollY-48)+'px';c.setAttribute('r',6)});c.addEventListener('mouseleave',()=>{tip.style.display='none';c.setAttribute('r',i===6?4.5:3.5)})});
$$('.tp .row').forEach(r=>{r.style.cursor='pointer';r.onclick=()=>{const t=$('span',r).textContent,p=$('b',r).textContent;modal(`<h2>${t} <span class="mt">· ${p} percakapan</span></h2>
<div class="dsec ai"><b>✦ Ringkasan AI</b><p>Percakapan tentang <b>${t.toLowerCase()}</b> didominasi pertanyaan jadwal dan lokasi. 64% netral, 22% negatif, 14% positif. Puncak terjadi pukul 07.00–09.00 dan 16.00–18.00.</p></div>
<h4>Contoh percakapan</h4><ul class="ml"><li>“Ada info ${t.toLowerCase()} hari ini min?”</li><li>“Tolong diumumkan lebih awal ya soal ${t.toLowerCase()}.”</li><li>“Terima kasih infonya, sangat membantu.”</li></ul>
<div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Tutup</button><button class="mb y" id="tpD">✦ Buat draf klarifikasi</button></div>`,560);
 $('#tpD').onclick=()=>newDraft('Draf klarifikasi · '+t,'AI menyusun klarifikasi publik untuk topik '+t.toLowerCase(),{text:'[INFO] Terkait '+t.toLowerCase()+', kami sampaikan informasi terbaru: jadwal dan lokasi dapat dipantau melalui kanal resmi kami. Pengguna jalan diimbau merencanakan perjalanan dan mengikuti rambu di lapangan. Terima kasih atas perhatiannya.',go:v=>{addAp('INFO','in','Klarifikasi · '+t,'Klarifikasi '+t,v);toast('Draf klarifikasi dikirim ke approval','p')}});}});

/* ================= KPI / PERFORMA ================= */
const KD={'Total Interaksi Publik':[['Media sosial',8420],['WhatsApp',2210],['Aplikasi',1260],['Call center',950]],'Aduan Masuk':[['Transaksi',128],['Kepadatan',96],['Pekerjaan jalan',58],['Rest area',36],['Lainnya',24]],'Rata-rata Respons':[['Media sosial',6.2],['WhatsApp',9.1],['Call center',4.8],['Aplikasi',12.4]],'Tingkat Penyelesaian':[['Transaksi',94],['Kepadatan',98],['Pekerjaan jalan',97],['Rest area',95]],'Sentimen Positif':[['X',64],['Instagram',81],['WhatsApp',74],['TikTok',70]]};
$$('.kpi').forEach(k=>{k.style.cursor='pointer';k.onclick=()=>{const n=$('.l',k).textContent,d=KD[n]||[];const mx=Math.max(...d.map(x=>x[1]));modal(`<h2>${n}</h2><p class="mt">Rincian 7 hari terakhir · klik di luar untuk menutup</p><div class="bars">${d.map(([a,b])=>`<div><span>${a}</span><i><u style="width:${b/mx*100}%"></u></i><b>${b.toLocaleString('id-ID')}</b></div>`).join('')}</div><div class="dsec ai" style="margin-top:14px"><b>✦ Catatan AI</b><p>${n} bergerak sesuai pola mingguan. Perubahan terbesar dipicu kejadian Japek KM 47 hari ini.</p></div>`,520)}});
$$('.pc').forEach(p=>{p.style.cursor='pointer';p.onclick=()=>{const n=$('small',p).textContent,v=$('b',p).textContent;const s=[62,70,68,75,80,78,88];modal(`<h2>${n}</h2><p class="mt">Saat ini <b style="color:#fff">${v}</b> · tren 7 hari</p><div class="spark">${s.map((x,i)=>`<div><i style="height:${x}%"></i><span>${TD[i].split(' ')[0]}</span></div>`).join('')}</div>`,520)}});
$$('.lnk',C('Performa')).forEach(l=>l.onclick=()=>toast('Membuka Communication Analytics…','b'));

/* ================= NOTIF / CTA ================= */
let unread=4;const bellN=$('.bell i');
function readNotif(i){const n=$$('.nt',notifCard)[i];if(!n||n.classList.contains('read'))return;n.classList.add('read');unread--;bellN.textContent=unread;bellN.style.display=unread?'':'none';const b=$('.ch .r span',notifCard);if(b)b.textContent=unread;}
const NACT=[()=>{flash(topCard)},()=>{filterTable('e');flash(tblCard)},()=>{flash(mapCard);setTimeout(()=>window.mapOpen&&window.mapOpen('palik',true),500)},()=>{flash(ap3||apCard)}];
$$('.nt',notifCard).forEach((n,i)=>{n.style.cursor='pointer';n.onclick=()=>{readNotif(i);NACT[i]()}});
$('.cta').onclick=()=>{modal(`<h2>Buat informasi baru</h2><p class="mt">Isi data kejadian, AI akan menyusun draf untuk semua kanal</p>
<div class="fg"><label>Jenis<select id="fJ"><option>Kecelakaan</option><option>Kepadatan</option><option>Pekerjaan jalan</option><option>Genangan / cuaca</option><option>Contraflow</option></select></label>
<label>Ruas<select id="fR"><option>Jakarta–Cikampek</option><option>Jagorawi</option><option>Cipularang</option><option>Palimanan–Kanci</option><option>Semarang–Solo</option><option>Solo–Ngawi</option><option>Bali Mandara</option></select></label>
<label>KM<input id="fK" value="52+200"></label><label>Arah<select id="fA"><option>Cikampek</option><option>Jakarta</option></select></label>
<label>Lajur ditutup<input id="fL" value="1 dari 4"></label><label>Mulai<input id="fM" value="${hm()}"></label></div>
<label class="fw">Keterangan<textarea id="fT" rows="2">Kendaraan mogok di bahu jalan, petugas menuju lokasi.</textarea></label>
<div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Batal</button><button class="mb y" id="fGo">✦ Buat draf dengan AI</button></div>`,640);
 $('#fGo').onclick=async()=>{const j=$('#fJ').value,r=$('#fR').value,k=$('#fK').value,a=$('#fA').value,l=$('#fL').value,m=$('#fM').value,t=$('#fT').value;
  let tx=`[INFO] ${m} WIB ${j.toLowerCase()} di Tol ${r} KM ${k} arah ${a}. Lajur ditutup: ${l}. ${t} Pengguna jalan diimbau mengurangi kecepatan dan mengikuti arahan petugas. #InfoTol`,sub='Disusun AI dari data yang Anda isi';
  if(window.ICCdrafServer){$('#fGo').textContent='✦ Agen menyusun…';const s=await window.ICCdrafServer({jenis:j,ruas:r,km:k,arah:a,lajur:l,jam:m,dampak:t,korban:j==='Kecelakaan'});if(s){tx=s.teks;sub=s.ket}}
  newDraft('Draf info '+j.toLowerCase()+' · '+r+' KM '+k,sub,{text:tx,go:v=>{addAp(j==='Kecelakaan'?'KRITIS':'INFO',j==='Kecelakaan'?'kr':'in','Info Operasional · Baru',`${j} ${r} KM ${k}`,v);toast('Informasi baru masuk antrean approval','p')}});};};

/* ================= HEADER / SIDEBAR / STAGES ================= */
$('.askai').onclick=()=>{const d=drawer('✦ Asisten AI',`<div class="chat" id="chat"><div class="cm ai">Halo! Saya asisten AI command center. Saya bisa merangkum situasi, mencari aduan, atau menyiapkan draf informasi. Mau dibantu apa?</div></div>
<div class="aichips" style="margin:10px 0">${['Ringkas situasi 1 jam terakhir','Ruas mana paling kritis?','Berapa aduan lewat SLA?'].map(x=>`<span>${x}</span>`).join('')}</div>
<div class="aiin"><span>✦</span><input id="cQ" placeholder="Ketik pertanyaan…"><button id="cGo">Kirim</button></div>`);
 const send=async q=>{if(!q.trim())return;const ch=$('#chat');ch.insertAdjacentHTML('beforeend',`<div class="cm me">${q.replace(/[<>&]/g,'')}</div>`);const m=document.createElement('div');m.className='cm ai';m.innerHTML='<span class="shim">mengetik…</span>';ch.appendChild(m);ch.scrollTop=1e5;await sleep(800);
  const a=(/ringkas|situasi/i.test(q)?'1 jam terakhir: 1.204 interaksi baru, 38 terkait kecelakaan Japek KM 47. 18 aduan lewat SLA (mayoritas transaksi GT Bekasi Timur). 3 draf AI menunggu persetujuan Anda.':ANS.find(([r])=>r.test(q))[1].replace(/<[^>]+>/g,''));await typeInto(m,a,8);ch.scrollTop=1e5;};
 $$('.aichips span',d).forEach(s=>s.onclick=()=>send(s.textContent));$('#cGo').onclick=()=>{send($('#cQ').value);$('#cQ').value=''};$('#cQ').onkeydown=e=>{if(e.key==='Enter'){send(e.target.value);e.target.value=''}};};
$('.bell').style.cursor='pointer';$('.bell').onclick=e=>{e.stopPropagation();const d=dd($('.bell'),`<b>Notifikasi</b>${$$('.nt',notifCard).map((n,i)=>`<div class="ddi ${n.classList.contains('read')?'read':''}" data-i="${i}">${$('b',n).innerHTML}<small>${$('div>span',n).textContent}</small></div>`).join('')}<div class="ddf">Tandai semua dibaca</div>`);
 $$('.ddi',d).forEach(x=>x.onclick=()=>{const i=+x.dataset.i;readNotif(i);NACT[i]();d.remove()});$('.ddf',d).onclick=()=>{[0,1,2,3].forEach(readNotif);d.remove();toast('Semua notifikasi ditandai dibaca')};};
$('.usr').style.cursor='pointer';$('.usr').onclick=e=>{e.stopPropagation();const d=dd($('.usr'),`<div class="ddi">👤 Profil saya</div><div class="ddi">⇄ Serah terima shift</div><div class="ddi">⚙ Pengaturan notifikasi</div><div class="ddi">⏻ Keluar</div>`);$$('.ddi',d).forEach(x=>x.onclick=()=>{d.remove();toast(x.textContent.slice(2)+' (mockup)','b')})};
const NAV={'Social Listening':feedCard,'Media':topCard,'Operasional':mapCard,'Manajemen Aduan':tblCard,'Review':apCard,'Communication Analytics':C('Performa'),'Command Center':document.body};
window.ICC={modal,closeModal,drawer,toast,flash,addAp,escalate,report};
window.ICCshow=function(v){const m=$('.main'),sl=$('#slv');if(!sl)return;const on=v==='sl';[...m.children].forEach(c=>{if(c!==sl)c.style.display=on?'none':''});sl.hidden=!on;$$('.nv').forEach(x=>x.classList.toggle('on',on?x.textContent.includes('Social Listening'):x.textContent.includes('Command Center')));if(on){if(location.hash!=='#social-listening')location.hash='social-listening';window.SLrender&&window.SLrender()}else if(location.hash==='#social-listening')location.hash='dashboard';window.scrollTo(0,0)};
window.addEventListener('hashchange',()=>window.ICCshow(location.hash==='#social-listening'?'sl':'dash'));
$$('.nv').forEach(n=>{n.style.cursor='pointer';n.onclick=()=>{const t=n.textContent.replace(/\d+$/,'').trim().replace(/^\S+\s*/,'');if(n.textContent.includes('Social Listening'))return window.ICCshow('sl');if(!$('#slv').hidden)window.ICCshow('dash');$$('.nv').forEach(x=>x.classList.remove('on'));n.classList.add('on');const tgt=Object.entries(NAV).find(([k])=>t.includes(k));
 if(tgt){tgt[1]===document.body?window.scrollTo({top:0,behavior:'smooth'}):flash(tgt[1]);}else toast('Halaman “'+t+'” akan tersedia di tahap berikutnya','b');}});
const SD=['Menarik informasi dari media sosial, WhatsApp, aplikasi, call center, media, dan data operasional.','AI mengelompokkan setiap informasi: info operasional, aduan publik, apresiasi, atau isu media.','AI memverifikasi ke data operasional lalu menyusun draf konten untuk tiap kanal.','AI mencocokkan setiap fakta di draf dengan sumber. Draf yang tidak sesuai dikembalikan.','Petugas meninjau draf AI: setujui, minta revisi, atau tolak.','Konten yang disetujui terbit otomatis ke semua kanal resmi.','Memantau respons publik, SLA, dan menghasilkan insight harian.'];
$$('.stg').forEach((s,i)=>{s.style.cursor='pointer';s.onclick=()=>{$$('.stg').forEach(x=>x.classList.remove('sel'));s.classList.add('sel');tip.innerHTML=`<b>Tahap ${i+1}</b><br>${SD[i]}`;tip.style.display='block';const r=s.getBoundingClientRect();tip.style.left=(r.left+window.scrollX)+'px';tip.style.top=(r.top+window.scrollY-tip.offsetHeight-10)+'px';clearTimeout(s._t);s._t=setTimeout(()=>{tip.style.display='none';s.classList.remove('sel')},3500);if(i===4)flash(apCard);}});
$$('.mleg .btn, .mapw ~ .mleg .btn').forEach(b=>b.onclick=()=>window.mapOpen&&window.mapOpen('jakci',true));
}
