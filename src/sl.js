{
/* =====================================================================
   Social Listening & Sentiment module — DEMO DATA, frontend simulation.
   Swap SocialDataService methods for real backend endpoints later.
   ===================================================================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('id-ID');
const pct=(a,b)=>b?Math.round(a/b*1000)/10:0;
const pctS=v=>String(v).replace('.',',')+'%';
const gf=g=>g>=300?'×'+String(Math.round((g/100+1)*10)/10).replace('.',','):(g>0?'+':'')+g+'%';
const BRAND='{{BRAND}}',HANDLE='{{HANDLE}}',OPS='{{OPS}}';
const ICC=window.ICC;
const NOW=(()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Jakarta'}));d.setSeconds(0,0);return d.getTime()})(),H=36e5,D=864e5;
let seed=20261208;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];
const wpick=(o)=>{let r=rnd()*Object.values(o).reduce((a,b)=>a+b,0);for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]};

/* ---------- reference data ---------- */
const PL={ig:{n:'Instagram',c:'#E1306C',a:'IG'},x:{n:'X',c:'#E8EEF7',a:'X',f:'#000'},th:{n:'Threads',c:'#A78BFA',a:'@'},tt:{n:'TikTok',c:'#25F4EE',a:'TT',f:'#000'},fb:{n:'Facebook',c:'#1877F2',a:'f'},yt:{n:'YouTube',c:'#FF4E45',a:'YT'}};
const PW={ig:24,x:28,th:8,tt:16,fb:14,yt:10};
const SE={pos:['Positif','#27D89A'],neu:['Netral','#FFC928'],neg:['Negatif','#FF6473'],irr:['Tidak relevan','#64748b']};
const CAT={pres:'Preservasi & pemeliharaan jalan',mac:'Kemacetan lalu lintas',tar:'Tarif & transaksi tol',ra:'Rest area',kes:'Keselamatan jalan',gt:'Layanan gerbang tol',inf:'Pembangunan infrastruktur',cs:'Layanan pelanggan',rep:'Reputasi korporat',apr:'Apresiasi umum',oth:'Lainnya'};
const RUAS=['Japek', 'Japek II Selatan', 'MBZ', 'Jagorawi', 'JORR', 'Cawang–Tomang–Pluit', 'Jakarta–Tangerang', 'Sedyatmo', 'Ulujami–Serpong', 'Kebon Jeruk–Ulujami', 'Kunciran–Serpong', 'Kunciran–Cengkareng', 'Serpong–Cinere', 'Bogor Ring Road', 'Cipularang', 'Padaleunyi', 'Palikanci', 'Batang–Semarang', 'Semarang ABC', 'Semarang–Solo', 'Solo–Ngawi', 'Ngawi–Kertosono', 'Surabaya–Mojokerto', 'Surabaya–Gempol', 'Gempol–Pasuruan', 'Gempol–Pandaan', 'Pandaan–Malang', 'Solo–Jogja', 'Nusa Dua–Benoa', 'Belmera', 'Kualanamu–Tebing Tinggi', 'Balikpapan–Samarinda', 'Manado–Bitung'];
const GTS=['GT Bekasi Timur','GT Cikatama','GT Cikunir','GT Halim','GT Cikampek Utama','GT Kalihurip'];
const RAS=['Rest Area KM 57','Rest Area KM 88','Rest Area KM 62','Rest Area KM 207'];
const ico=p=>`<span class="s-ico" style="background:${PL[p].c};color:${PL[p].f||'#fff'}">${PL[p].a}</span>`;
const sent=s=>`<span class="s-sent ${s}">${SE[s][0]}</span>`;
const conf=c=>`<span class="s-conf"><i><u style="width:${c*100}%"></u></i>${Math.round(c*100)}%</span>`;

/* templates: [cat, sentiment, text, AI reason, emotion, hashtags] */
const T=[
['pres','neg','Perbaikan jalan di {r} KM {k} kok gak selesai-selesai, tiap minggu macet terus.','Keluhan durasi pekerjaan + dampak kemacetan berulang ("gak selesai-selesai", "macet terus").','kecewa',['#infotol']],
['pres','neu','Malam ini ada pekerjaan preservasi di {r} KM {k}? Mau lewat jam 11.','Pertanyaan informasi jadwal, tidak ada ekspresi penilaian.','netral',[]],
['pres','pos','Jalan {r} sekarang mulus banget habis diperbaiki, mantap {H}!','Pujian eksplisit atas hasil pekerjaan ("mulus banget", "mantap").','senang',['#jalanmulus']],
['pres','neg','Lubang di {r} KM {k} arah Jakarta bahaya banget, ban saya pecah.','Laporan kerusakan + kerugian pribadi, nada protes keselamatan.','marah',['#jalanrusak']],
['mac','neg','Udah 2 jam gak gerak di {r} KM {k}, ini kenapa sih?','Frustrasi karena kemacetan panjang dan tidak ada informasi.','marah',['#macet']],
['mac','neu','Kondisi {r} arah Cikampek sekarang padat gak ya?','Pertanyaan kondisi lalu lintas tanpa penilaian.','netral',['#infotol']],
['mac','neg','Weekend lewat {r} selalu macet, bayar tol tapi kayak jalan biasa.','Membandingkan biaya dengan layanan; keluhan nilai layanan.','kecewa',['#tolmacet']],
['mac','pos','Contraflow di {r} sangat membantu, perjalanan lebih cepat 30 menit.','Apresiasi rekayasa lalu lintas dengan manfaat terukur.','senang',[]],
['tar','neg','Saldo e-toll kepotong dua kali di {g}, tolong dicek dong {H}.','Keluhan transaksi ganda yang merugikan pengguna.','kecewa',['#etoll']],
['tar','neu','Tarif terbaru {r} golongan 1 berapa ya sekarang?','Pertanyaan informasi tarif, netral.','netral',['#tariftol']],
['tar','neg','Tarif naik terus tapi pelayanan gak ada perubahan.','Ketidakpuasan atas kenaikan tarif dibanding kualitas layanan.','kecewa',['#tariftol']],
['ra','pos','{a} sekarang bersih, toiletnya wangi, mushola nyaman 👍','Pujian fasilitas spesifik (kebersihan, toilet, mushola).','senang',['#restarea']],
['ra','neg','Toilet di {a} antre panjang dan kotor, tolong ditambah petugas.','Keluhan kebersihan & kapasitas fasilitas.','kecewa',['#restarea']],
['ra','neu','{a} ada SPKLU buat mobil listrik gak?','Pertanyaan fasilitas, tanpa penilaian.','netral',[]],
['kes','neg','Truk ODOL masih bebas lewat di {r}, bahaya buat pengendara lain.','Kekhawatiran keselamatan dan kritik penegakan aturan.','cemas',['#odol']],
['kes','pos','Petugas patroli sigap bantu mobil saya mogok di {r} KM {k}, terima kasih!','Apresiasi layanan bantuan darurat.','terima kasih',[]],
['kes','neu','Hati-hati teman-teman, jalur {r} licin habis hujan.','Peringatan informatif sesama pengguna, netral.','cemas',['#hatihati']],
['gt','neg','Antrean di {g} panjang banget, gardu banyak yang tutup.','Keluhan antrean dan kapasitas gardu.','marah',['#antreantol']],
['gt','pos','Lewat {g} sekarang cepat, gak antre sama sekali.','Pengalaman positif kelancaran gerbang.','senang',[]],
['gt','neu','Kartu e-toll bank apa aja yang bisa dipakai di {g}?','Pertanyaan informasi pembayaran.','netral',['#etoll']],
['inf','pos','Tol baru {r} bikin mudik makin cepat, keren infrastrukturnya.','Apresiasi pembangunan infrastruktur.','senang',['#tolbaru']],
['inf','neu','Kapan ruas tol baru di {r} mulai beroperasi?','Pertanyaan informasi proyek.','netral',[]],
['cs','neg','Call center susah dihubungi, sudah 3x telepon gak diangkat.','Keluhan aksesibilitas layanan pelanggan.','kecewa',['#layanan']],
['cs','pos','Admin {H} fast response, makasih infonya!','Apresiasi kecepatan respons admin.','terima kasih',[]],
['rep','neg','Kok {B} diem aja soal keluhan pengguna? Cuma posting konten promosi.','Kritik terhadap sikap komunikasi korporat.','kecewa',['#tol']],
['rep','pos','Salut sama {B}, infonya selalu update dan jelas.','Penilaian positif terhadap komunikasi korporat.','senang',[]],
['apr','pos','Terima kasih petugas tol yang tetap kerja di malam tahun baru 🙏','Apresiasi umum kepada petugas.','terima kasih',['#terimakasihpetugas']],
['apr','pos','Perjalanan Jakarta–Semarang lancar jaya, mantap tolnya.','Pengalaman perjalanan positif.','senang',['#mudiklancar']],
['oth','irr','Ada yang jual mobil bekas daerah Bekasi? DM ya.','Tidak berkaitan dengan layanan tol (spam/off-topic).','netral',[]],
['oth','irr','Giveaway saldo e-wallet, follow akun kami!','Promosi pihak ketiga, tidak relevan.','netral',['#giveaway']],
['mac','neg','Wah keren banget ya, 3 jam di tol. Pengalaman tak terlupakan 🙃','Kemungkinan SARKASME: kata positif ("keren") dalam konteks kemacetan 3 jam. Perlu review manusia.','sarkas',['#macet'],1],
['tar','neu','Tarif tol segini sih wajar lah, asal jalannya bagus.','Ambigu: menerima tarif dengan syarat kualitas. Keyakinan rendah.','netral',[],1]];

/* issues / events */
const IS=[
 {id:'I1',n:'Kecelakaan Japek KM 47',cat:'kes',start:NOW-6.5*H,cnt:170,mix:{neg:46,neu:44,pos:10},pl:{x:40,ig:22,tt:20,fb:12,th:6},ver:'v',sev:16,ent:'Japek',
  tx:[['neg','Macet parah di Japek KM 47 arah Cikampek, ada kecelakaan ya? Info dong '+'{H}','Keluhan kemacetan + permintaan informasi resmi.','marah'],['neu','Lajur 3–4 ditutup di KM 47 arah Cikampek, hati-hati yang mau lewat.','Informasi sesama pengguna, netral.','cemas'],['neg','Kenapa gak ada info dari awal soal penutupan lajur KM 47?','Kritik kecepatan informasi resmi.','kecewa'],['pos','Petugas cepat banget evakuasi di KM 47, salut!','Apresiasi penanganan petugas.','terima kasih'],['neu','Video kondisi KM 47 sekarang, antrean sampai KM 40.','Dokumentasi kondisi tanpa penilaian.','netral']],
  impact:'Gangguan perjalanan ribuan pengguna; pertanyaan terbanyak soal estimasi waktu dan rute alternatif.',
  rec:{type:'Informasi resmi berkala + rute alternatif',pri:'Tinggi',time:'≤ 15 menit, update tiap 30 menit',coord:'Konfirmasi data kejadian dari '+OPS+' (sudah terverifikasi)',txt:'Terbitkan update berkala di X, IG Story, dan TikTok berisi status lajur, estimasi penanganan, dan rute alternatif via GT Cikarang Barat. Balas 20 pertanyaan dengan engagement tertinggi.'},
  act:{st:'Respons terbit 14:20 · dipantau',before:{neg:58,neu:36,pos:6},after:{neg:39,neu:47,pos:14}}},
 {id:'I3',n:'Klaim viral: tarif tol naik 30% bulan depan',cat:'tar',start:NOW-20*H,cnt:140,mix:{neg:70,neu:26,pos:4},pl:{tt:45,x:28,fb:15,ig:8,th:4},ver:'u',sev:20,ent:'Tarif',
  tx:[['neg','Katanya tarif tol naik 30% bulan depan, makin mahal aja hidup.','Reaksi negatif terhadap klaim kenaikan tarif (belum terverifikasi).','marah'],['neu','Beneran tarif tol naik 30%? Ada sumber resminya?','Pertanyaan verifikasi klaim.','netral'],['neg','Gila, naik 30%?! Bayar mahal tapi tetap macet.','Kemarahan berbasis klaim yang belum terverifikasi.','marah'],['neg','Share video ini: tarif tol naik 30% mulai Januari!','Penyebaran klaim tanpa sumber resmi — potensi misinformasi.','cemas']],
  impact:'Potensi misinformasi menyebar cepat di TikTok; risiko reputasi dan kepercayaan publik terhadap kebijakan tarif.',
  rec:{type:'Klarifikasi resmi (cek fakta)',pri:'Darurat',time:'≤ 30 menit',coord:'Verifikasi ke Divisi Tarif & regulator sebelum klarifikasi',txt:'Jangan mengonfirmasi/membantah sebelum ada data resmi. Setelah verifikasi, terbitkan klarifikasi singkat di TikTok & X dengan visual "Cek Fakta" dan tautan sumber resmi.'},
  act:{st:'Belum ditindaklanjuti'}},
 {id:'I2',n:'Transaksi gagal GT Bekasi Timur',cat:'tar',start:NOW-46*H,cnt:95,mix:{neg:78,neu:18,pos:4},pl:{x:40,ig:25,fb:25,th:10},ver:'p',sev:10,ent:'GT Bekasi Timur',
  tx:[['neg','Kartu e-toll gagal terus di GT Bekasi Timur, antrean jadi panjang.','Keluhan kegagalan transaksi berulang.','marah'],['neg','Saldo kepotong tapi palang gak kebuka di GT Bekasi Timur.','Keluhan kerugian transaksi.','kecewa'],['neu','GT Bekasi Timur lagi gangguan ya? Mending lewat mana?','Pertanyaan kondisi + rute.','netral']],
  impact:'Keluhan berulang 2 hari; berpotensi meluas bila gangguan perangkat tidak segera diatasi.',
  rec:{type:'Respons komentar + koordinasi unit',pri:'Sedang',time:'≤ 1 jam',coord:'Perlu verifikasi Unit Transaksi & Gerbang Tol',txt:'Minta konfirmasi gangguan perangkat gardu 3 & 5. Balas keluhan dengan template empati + kanal refund. Bila gangguan > 1 jam, terbitkan info di X.'},
  act:{st:'Menunggu verifikasi unit'}},
 {id:'I4',n:'Antrean panjang GT Cikatama',cat:'gt',start:NOW-26*H,cnt:60,mix:{neg:66,neu:28,pos:6},pl:{fb:30,x:30,ig:25,tt:15},ver:'p',sev:8,ent:'GT Cikatama',
  tx:[['neg','Antrean GT Cikatama sampai 1 km, gardu cuma buka setengah.','Keluhan kapasitas gardu.','marah'],['neu','GT Cikatama padat gak sore ini?','Pertanyaan kondisi.','netral']],
  impact:'Keluhan meningkat pada jam sibuk sore.',rec:{type:'Respons komentar',pri:'Sedang',time:'≤ 2 jam',coord:'Konfirmasi jumlah gardu operasi ke unit gerbang',txt:'Balas dengan informasi penambahan gardu dan jam padat; pertimbangkan konten tips waktu perjalanan.'},act:{st:'Belum ditindaklanjuti'}},
 {id:'I5',n:'Preservasi Palikanci malam hari',cat:'pres',start:NOW-70*H,cnt:45,mix:{neu:60,neg:25,pos:15},pl:{ig:35,fb:30,x:25,yt:10},ver:'v',sev:3,ent:'Palikanci',
  tx:[['neu','Preservasi Palikanci jam berapa ditutup lajurnya?','Pertanyaan jadwal.','netral'],['pos','Bagus info preservasi diumumkan dari pagi, jadi bisa atur jadwal.','Apresiasi informasi dini.','senang']],
  impact:'Percakapan rutin, didominasi pertanyaan jadwal.',rec:{type:'Pantau tanpa respons publik tambahan',pri:'Rendah',time:'Pantau harian',coord:'Tidak perlu',txt:'Informasi sudah terbit. Cukup sematkan ulang (pin) info jadwal di IG dan X.'},act:{st:'Info sudah terbit · dipantau'}},
 {id:'I6',n:'Apresiasi kebersihan Rest Area KM 57',cat:'ra',start:NOW-5*D,cnt:55,mix:{pos:80,neu:20},pl:{ig:40,tt:30,fb:20,yt:10},ver:'v',sev:1,ent:'Rest Area KM 57',
  tx:[['pos','Rest Area KM 57 bersih banget sekarang, toiletnya wangi!','Pujian fasilitas.','senang'],['pos','Video tour Rest Area KM 57, mushola dan food court nyaman.','Konten positif pengguna.','senang']],
  impact:'Peluang amplifikasi konten positif (UGC).',rec:{type:'Amplifikasi konten positif',pri:'Rendah',time:'Minggu ini',coord:'Tidak perlu',txt:'Repost konten pengguna (dengan izin) dan buat konten "Rest area favorit" untuk menjaga sentimen positif.'},act:{st:'Belum ditindaklanjuti'}}];

/* ---------- dataset generation ---------- */
const DATA=[];let uid=0;window.SLdata=DATA;window.SLmeta={NOW,PL,CAT};
const users=['rkur','dian','budi_s','sari.d','traveler','nanda','rina_p','andi.r','mobilmudik','ojol_bks','arief','mamah.dede','kangdadang','dimas','ayu','jogja.trip','bang_ucok','mbak.rani'];
const mask=u=>'@'+u.slice(0,3)+'***';
function fill(t){return t.replace(/\{r\}/g,()=>pick(RUAS)).replace(/\{k\}/g,()=>Math.floor(rnd()*180+10)).replace(/\{g\}/g,()=>pick(GTS)).replace(/\{a\}/g,()=>pick(RAS)).replace(/\{H\}/g,HANDLE).replace(/\{B\}/g,BRAND)}
function mk(p,ts,cat,s,text,why,emo,tags,issue,flag){const eng=Math.pow(rnd(),2.2);const views=(p==='tt'||p==='yt'||p==='ig'&&rnd()<.4)?Math.round(500+eng*90000):null;
 const typ=rnd()<.08&&['ig','fb','x'].includes(p)?'DM':rnd()<.55?'Komentar':'Mention';
 const c={id:'SL-'+String(++uid).padStart(5,'0'),p,u:mask(pick(users)),ts,cat,s,text,why,emo,tags:tags||[],issue:issue||null,typ,
  likes:Math.round(eng*(p==='tt'?4000:900)),shares:p==='th'?null:Math.round(eng*(p==='tt'?900:120)),comments:Math.round(eng*80),views,
  conf:flag?.55+rnd()*.13:.72+rnd()*.26,inten:s==='neg'?(emo==='marah'?3:2):1,flag:flag?(emo==='sarkas'?'sarkas':'ambigu'):(rnd()<.03?'ambigu':null),
  ver:null,dup:rnd()<.04,hist:[]};
 c.eng=c.likes+(c.shares||0)+c.comments;
 if((s==='neg'||s==='neu')&&c.typ!=='Mention'){c.resp=rnd()<.72;c.rt=Math.round({x:12,ig:18,fb:25,tt:40,yt:60,th:30}[p]*(.5+rnd()))}
 if(c.flag&&!flag)c.conf=.58+rnd()*.1;return c}
for(let d=0;d<30;d++){const n=Math.round(38+rnd()*22+((new Date(NOW-d*D).getDay()%6===0)?18:0));
 for(let i=0;i<n;i++){const t=pick(T);const p=wpick(PW);const ts=NOW-d*D-rnd()*D;if(ts>NOW)continue;
  DATA.push(mk(p,ts,t[0],t[1],fill(t[2]),t[3],t[4],t[5],null,t[6]))}}
IS.forEach(is=>{const span=NOW-is.start;for(let i=0;i<is.cnt;i++){const f=Math.pow(rnd(),is.id==='I6'||is.id==='I5'?1:.45);const ts=is.start+span*f;const s=wpick(is.mix);const opts=is.tx.filter(x=>x[0]===s);const t=opts.length?pick(opts):pick(is.tx);
  const c=mk(wpick(is.pl),ts,is.cat,t[0],fill(t[1]),t[2],t[3],['#'+is.ent.replace(/[^A-Za-z0-9]/g,'').toLowerCase()],is.id);c.ver=is.ver;if(is.id==='I3')c.eng=Math.round(c.eng*2.4);DATA.push(c)}
 for(let i=0;i<Math.round(is.cnt*.06);i++){const ts=is.start-rnd()*6*D;const t=pick(is.tx);const c=mk(wpick(is.pl),ts,is.cat,t[0],fill(t[1]),t[2],t[3],[],is.id);c.ver=is.ver;DATA.push(c)}});
DATA.sort((a,b)=>b.ts-a.ts);
const POSTS=[];['ig','x','th','tt','fb','yt'].forEach(p=>{for(let i=0;i<4;i++){const reach=Math.round((p==='tt'?120000:p==='yt'?40000:p==='th'?9000:60000)*(.3+rnd()));const er={ig:.042,x:.018,th:.025,tt:.061,fb:.021,yt:.034}[p]*(.6+rnd()*.9);const e=Math.round(reach*er);
 POSTS.push({p,ts:NOW-rnd()*7*D,title:pick(['Update lalu lintas Japek KM 47','Info preservasi Palikanci 21.00–04.00','Tips perjalanan akhir pekan','Video: petugas patroli siaga 24 jam','Cek fakta: info tarif tol','Rest area ramah keluarga','Cara isi saldo e-toll','Rekayasa lalu lintas contraflow']),reach:p==='th'?null:reach,e,er:p==='th'?null:er,pos:Math.round(40+rnd()*45)})}});

/* ---------- service layer (replace with real API) ---------- */
const AUDIT=[];
const SocialDataService={
 /* GET /api/social/conversations?from&to&platform&sentiment&category&q */
 query(f){const from=NOW-f.days*D;const q=f.q.toLowerCase();return DATA.filter(c=>c.ts>=from&&f.pl.has(c.p)&&(!f.s||c.s===f.s)&&(!f.cat||c.cat===f.cat)&&(!q||(c.text+' '+c.tags.join(' ')).toLowerCase().includes(q))&&!c.dup)},
 /* POST /api/social/conversations/:id/classification  (human correction) */
 correct(c,patch,reason){const old={s:c.s,cat:c.cat};Object.assign(c,patch);c.hist.push({t:hm(),by:ROLE[role],from:old,to:patch,reason});log('Koreksi klasifikasi',c.id+': '+(patch.s?SE[old.s][0]+' → '+SE[patch.s][0]:'')+(patch.cat?' kategori → '+CAT[patch.cat]:'')+' · '+reason)},
 /* POST /api/social/issues/:id/actions */
 action(is,a){is.act.st=a;log('Tindak lanjut isu',is.n+': '+a)},
 /* POST /api/verification-requests  (to operational units) */
 verify(is,unit){is.ver='p';is.act.st='Menunggu verifikasi '+unit;log('Permintaan verifikasi',is.n+' → '+unit)}};

/* ---------- state ---------- */
const F={days:7,pl:new Set(Object.keys(PL)),s:'',cat:'',q:''};
let tab='ov',role='analis',rows=[],sortK='ts',sortA=false,limit=40,ovPg=0,ovSig='',selIssue=null,ingOn=true,trendGran='d',rptType='harian';
const ROLE={analis:'Analis Corp Comm',spv:'Supervisor',viewer:'Viewer'};
const can=a=>role==='viewer'?false:a==='approve'?role==='spv':true;
function hm(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function log(a,t){AUDIT.unshift({t:hm(),r:ROLE[role],a,x:t});window.PBaudit&&window.PBaudit(a,'Social Listening · '+t)}
const toast=(m,c)=>ICC.toast(m,c);

/* ---------- chart helpers ---------- */
const tip=$('#sTip');
document.addEventListener('mousemove',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(t&&t.closest('#slv')){tip.innerHTML=t.dataset.tip;tip.style.display='block';tip.style.left=Math.min(e.clientX+14,window.innerWidth-270)+'px';tip.style.top=(e.clientY-10-tip.offsetHeight)+'px'}else tip.style.display='none'});
function W(el){return Math.max(260,el.clientWidth)}
function lineChart(el,labels,series,h=220,o={}){const w=W(el),L=44,R=12,T=12,B=26;const mx=Math.max(1,...series.flatMap(s=>s.v))*1.12;const x=i=>L+(labels.length<2?0:i*(w-L-R)/(labels.length-1)),y=v=>T+(h-T-B)*(1-v/mx);
 let g='';for(let k=0;k<=4;k++){const v=mx*k/4;g+=`<line x1="${L}" x2="${w-R}" y1="${y(v)}" y2="${y(v)}" stroke="#16365e"/><text x="${L-6}" y="${y(v)+4}" font-size="10" fill="#8fa6c4" text-anchor="end">${o.pct?Math.round(v)+'%':fmt(v)}</text>`}
 const step=Math.ceil(labels.length/10);labels.forEach((l,i)=>{if(i%step===0||i===labels.length-1)g+=`<text x="${x(i)}" y="${h-8}" font-size="10" fill="#8fa6c4" text-anchor="middle">${l}</text>`});
 series.forEach(s=>{const d=s.v.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');if(s.area)g+=`<path d="${d} L${x(s.v.length-1)} ${y(0)} L${x(0)} ${y(0)}Z" fill="${s.c}" opacity=".12"/>`;g+=`<path d="${d}" fill="none" stroke="${s.c}" stroke-width="${s.w||2.2}" ${s.dash?'stroke-dasharray="5 4"':''}/>`});
 labels.forEach((l,i)=>{const tt=`<b>${l}</b><br>`+series.map(s=>`<span style="color:${s.c==='#E8EEF7'?'#334':s.c}">■</span> ${s.n}: ${o.pct?s.v[i]+'%':fmt(s.v[i])}`).join('<br>');const bw=(w-L-R)/Math.max(1,labels.length-1);if(o.sel===i)g=`<rect x="${x(i)-bw/2}" y="${T}" width="${bw}" height="${h-T-B}" fill="#FFC928" opacity=".13" rx="4"/>`+g;g+=`<rect class="hit" data-i="${i}" x="${x(i)-bw/2}" y="${T}" width="${bw}" height="${h-T-B}" fill="transparent" style="${o.click?'cursor:pointer':''}" data-tip="${esc(tt+(o.click?'<br><i style=color:#FFC928>klik untuk lihat percakapan</i>':''))}"/>`});
 if(o.mark)o.mark.forEach(m=>{g+=`<line x1="${x(m.i)}" x2="${x(m.i)}" y1="${T}" y2="${h-B}" stroke="#FFC928" stroke-dasharray="3 3"/><text x="${x(m.i)+4}" y="${T+10}" font-size="10" fill="#FFC928">${m.t}</text>`});
 if(o.dots)series.forEach(s=>s.v.forEach((v,i)=>{if(labels.length<=31)g+=`<circle cx="${x(i)}" cy="${y(v)}" r="${o.sel===i?4.5:2.6}" fill="${s.c}" pointer-events="none"/>`}));
 el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" height="${h}">${g}</svg>`;if(o.click)$$('rect.hit',el).forEach(r=>r.onclick=()=>o.click(+r.dataset.i))}
function hbars(el,rows,o={}){const mx=Math.max(1,...rows.map(r=>r.v));el.innerHTML=`<div class="s-cause">${rows.map((r,i)=>`<div class="s-cz" data-i="${i}" ${r.tip?`data-tip="${esc(r.tip)}"`:''}><span class="nm">${r.l}</span><span class="vv">${o.f?o.f(r.v):fmt(r.v)}</span><div class="br"><i style="width:${r.v/mx*100}%;background:${r.c||'#20A9EE'}"></i></div>${r.d?`<span class="ds">${r.d}</span>`:''}</div>`).join('')}</div>`;
 if(o.click)$$('.s-cz',el).forEach(d=>d.onclick=()=>o.click(rows[+d.dataset.i]))}
function stack(el,rows,o={}){const w=W(el),rh=o.rh||30,L=o.L||130,h=rows.length*rh+6;let g='';rows.forEach((r,i)=>{const tot=r.parts.reduce((a,p)=>a+p.v,0)||1;let x=L;const y=i*rh+4;
 g+=`<text x="0" y="${y+rh/2+1}" font-size="11.5" fill="#e8eef7">${r.l}</text>`;r.parts.forEach(p=>{const bw=(w-L-50)*p.v/tot;if(bw>0)g+=`<rect x="${x}" y="${y+4}" width="${Math.max(0,bw-1)}" height="${rh-12}" rx="3" fill="${p.c}" data-tip="${esc(`<b>${r.l}</b><br>${p.n}: ${fmt(p.v)} (${pctS(pct(p.v,tot))})`)}"/>`;if(bw>30)g+=`<text x="${x+bw/2}" y="${y+rh/2+1}" font-size="10" fill="#0b1b33" font-weight="700" text-anchor="middle" pointer-events="none">${Math.round(p.v/tot*100)}%</text>`;x+=bw});
 g+=`<text x="${w-4}" y="${y+rh/2+1}" font-size="11" fill="#8fa6c4" text-anchor="end">${fmt(tot)}</text>`});el.innerHTML=`<svg viewBox="0 0 ${w} ${h}" height="${h}">${g}</svg>`;
 if(o.click)$$('rect',el).forEach((r,i)=>r.style.cursor='pointer')}
function donut(el,parts,center,sz=170){const r=sz/2-14,cx=sz/2,cy=sz/2,tot=parts.reduce((a,p)=>a+p.v,0)||1;let a=-Math.PI/2,g='';
 parts.forEach(p=>{if(!p.v)return;const da=p.v/tot*Math.PI*2-.02,a2=a+da;g+=`<path d="M${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)} A${r} ${r} 0 ${da>Math.PI?1:0} 1 ${cx+r*Math.cos(a2)} ${cy+r*Math.sin(a2)}" stroke="${p.c}" stroke-width="22" fill="none" data-tip="${esc(p.n+': '+fmt(p.v)+' ('+pctS(pct(p.v,tot))+')')}" style="cursor:pointer" data-k="${p.k||''}"/>`;a=a2+.02});
 g+=`<text x="${cx}" y="${cy+2}" font-size="24" font-weight="800" fill="#fff" text-anchor="middle">${center[0]}</text><text x="${cx}" y="${cy+20}" font-size="11" fill="#8fa6c4" text-anchor="middle">${center[1]}</text>`;
 el.innerHTML=`<svg viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" style="width:${sz}px">${g}</svg>`}
function heat(el,m,o={}){const w=W(el),L=34,cw=(w-L)/24,ch=20,days=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];const mx=Math.max(1,...m.flat());let g='';
 m.forEach((row,j)=>{g+=`<text x="0" y="${j*(ch+3)+14}" font-size="10.5" fill="#8fa6c4">${days[j]}</text>`;row.forEach((v,i)=>{const t=v/mx;g+=`<rect x="${L+i*cw}" y="${j*(ch+3)}" width="${cw-2}" height="${ch}" rx="3" fill="rgb(${Math.round(22+t*10)},${Math.round(48+t*120)},${Math.round(88+t*150)})" data-tip="${days[j]} ${String(i).padStart(2,'0')}:00 · ${v} interaksi"/>`})});
 for(let i=0;i<24;i+=3)g+=`<text x="${L+i*cw+cw/2}" y="${7*(ch+3)+12}" font-size="10" fill="#8fa6c4" text-anchor="middle">${String(i).padStart(2,'0')}</text>`;el.innerHTML=`<svg viewBox="0 0 ${w} ${7*(ch+3)+16}">${g}</svg>`}
const sbar=(c)=>{const t=(c.pos||0)+(c.neu||0)+(c.neg||0)+(c.irr||0)||1;return `<div class="s-sbar" data-tip="${esc(['pos','neu','neg'].map(k=>SE[k][0]+' '+pctS(pct(c[k]||0,t))).join(' · '))}">${['pos','neu','neg','irr'].map(k=>`<i style="width:${(c[k]||0)/t*100}%;background:${SE[k][1]}"></i>`).join('')}</div>`};
const cnt=(arr,k)=>arr.reduce((m,c)=>(m[c[k]]=(m[c[k]]||0)+1,m),{});

/* ---------- buckets ---------- */
function buckets(arr,days,gran){const n=gran==='h'?24:days;const size=gran==='h'?H:D;const lab=[],idx=[];for(let i=n-1;i>=0;i--){const t=NOW-i*size;const d=new Date(t);lab.push(gran==='h'?String(d.getHours()).padStart(2,'0')+':00':d.getDate()+'/'+(d.getMonth()+1))}
 const at=c=>n-1-Math.floor((NOW-c.ts)/size);return{lab,at,n}}

/* ---------- filters UI ---------- */
$('#sPf').innerHTML=Object.entries(PL).map(([k,v])=>`<span data-p="${k}" class="on">${ico(k)}${v.n}</span>`).join('');
$('#sCat').innerHTML='<option value="">Semua kategori isu</option>'+Object.entries(CAT).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$$('#sPer span').forEach(s=>s.onclick=()=>{$$('#sPer span').forEach(x=>x.classList.remove('on'));s.classList.add('on');F.days=+s.dataset.d;render()});
$$('#sPf>span').forEach(s=>s.onclick=()=>{const p=s.dataset.p;if(!PL[p])return;if(F.pl.has(p)&&F.pl.size>1){F.pl.delete(p);s.classList.remove('on')}else{F.pl.add(p);s.classList.add('on')}render()});
$('#sSen').onchange=e=>{F.s=e.target.value;render()};$('#sCat').onchange=e=>{F.cat=e.target.value;render()};
let qT;$('#sQ').oninput=e=>{clearTimeout(qT);qT=setTimeout(()=>{F.q=e.target.value.trim();render()},250)};
$('#sReset').onclick=()=>{F.days=7;F.pl=new Set(Object.keys(PL));F.s='';F.cat='';F.q='';$('#sQ').value='';$('#sSen').value='';$('#sCat').value='';$$('#sPf>span').forEach(s=>s.classList.add('on'));$$('#sPer span').forEach(s=>s.classList.toggle('on',s.dataset.d==='7'));render()};
function setFilter(k,v){F[k]=v;if(k==='q')$('#sQ').value=v;if(k==='s')$('#sSen').value=v;if(k==='cat')$('#sCat').value=v;render();toast('Filter diterapkan: '+(k==='q'?'“'+v+'”':k==='s'?SE[v][0]:CAT[v]),'b')}
$$('#sTabs span').forEach(s=>s.onclick=()=>{tab=s.dataset.t;$$('#sTabs span').forEach(x=>x.classList.toggle('on',x===s));$$('.s-pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+tab));render()});
$('#sRole').onchange=e=>{role=e.target.value;log('Ganti peran','Peran aktif: '+ROLE[role]);toast('Peran aktif: '+ROLE[role]+(role==='viewer'?' · aksi dinonaktifkan':''),'b');render()};
$('#sIngB').onclick=()=>{ingOn=!ingOn;$('#sIng').classList.toggle('off',!ingOn);$('#sIngB').textContent=ingOn?'Jeda':'Lanjut';$('#sIngT').textContent=ingOn?'Simulasi ingest aktif · data demo, belum terhubung API resmi':'Ingest dijeda'};
$('#sBack').onclick=()=>window.ICCshow&&window.ICCshow('dash');

/* ---------- pipeline (12 steps) ---------- */
const STEPS=[['Akuisisi data','ai','Data percakapan diambil dari sumber resmi (API berizin). Di prototipe ini: DATA DEMO + simulasi ingest.'],['Social listening · A1','ai','Social Listening Agent memfilter percakapan relevan (kata kunci, akun, hashtag) dan membuang duplikat.'],['Klasifikasi · A2','ai','Classification Agent menentukan topik, kategori isu, dan jenis interaksi (mention, komentar, DM).'],['Sentimen · A3','ai','Sentiment Analysis Agent menilai sentimen, emosi, intensitas, alasan, dan skor keyakinan. Kasus ambigu/sarkas ditandai untuk review manusia.'],['Insight · A4','ai','Insight Detection Agent membandingkan dengan baseline historis untuk mendeteksi lonjakan, keluhan berulang, dan isu baru.'],['Rekomendasi · A5','ai','Recommendation Agent menyarankan jenis respons, prioritas, waktu respons, dan kebutuhan koordinasi, disertai bukti percakapan.'],['Penyajian sistem','','Temuan disajikan di dashboard, peringatan dini, dan bukti percakapan.'],['Review manusia','hu','Tim Corporate Communication meninjau temuan dan memutuskan perlu tindak lanjut atau tidak.'],['Verifikasi operasional','op','Untuk isu teknis/operasional, sistem meminta verifikasi ke '+OPS+' atau unit terkait. Fakta operasional tidak dikonfirmasi tanpa sumber terverifikasi.'],['Aksi komunikasi','hu','Balas komentar, klarifikasi, informasi resmi, konten, koordinasi unit, atau pantau saja.'],['Monitoring','','Memantau volume, engagement, dan sentimen setelah aksi komunikasi.'],['Laporan','','Laporan periodik: evolusi isu dan dampak komunikasi.']];
function renderSteps(r){const neg=r.filter(c=>c.s==='neg').length,flag=r.filter(c=>c.flag||c.conf<.7).length,al=issueStats(r).filter(i=>i.risk!=='LOW').length;
 const ver=IS.filter(i=>i.act.st.startsWith('Menunggu verifikasi')).length,acted=IS.filter(i=>!i.act.st.startsWith('Belum')).length,dup=DATA.filter(c=>c.dup&&c.ts>=NOW-F.days*D).length;
 const C=[fmt(r.length+dup)+' masuk',fmt(dup)+' duplikat dibuang',Object.keys(cnt(r,'cat')).length+' kategori',fmt(neg)+' negatif',al+' isu terdeteksi',al+' rekomendasi','5 tab analitik',flag+' perlu review',ver+' menunggu unit',acted+' isu ditindak','dampak dipantau','8 jenis laporan'];
 $('#sSteps').innerHTML=STEPS.map((s,i)=>`<div class="s-st ${s[1]}" data-i="${i}"><div class="n">${i+1}${s[1]==='ai'?' · AI':s[1]==='hu'?' · MANUSIA':s[1]==='op'?' · UNIT':''}</div><div class="t">${s[0]}</div><div class="c">${C[i]}</div></div>`).join('');
 $$('#sSteps .s-st').forEach(s=>s.onclick=()=>{const i=+s.dataset.i;$$('#sSteps .s-st').forEach(x=>x.classList.toggle('sel',x===s));ICC.modal(`<h2>Langkah ${i+1} · ${STEPS[i][0]}</h2><p class="mt" style="font-size:13.5px;line-height:1.55;color:#d5e1f2;margin-top:10px">${STEPS[i][2]}</p><div class="s-mini"><div><small>Status saat ini</small><b>${C[i]}</b></div></div>
 <div class="mact"><button class="mb y" onclick="document.getElementById('ovl').classList.remove('on')">Mengerti</button>${[7].includes(i)?'<button class="mb" id="goRev">Buka antrean review</button>':''}${[4,5,8,9].includes(i)?'<button class="mb" id="goTr">Buka Early Warning</button>':''}${i===11?'<button class="mb" id="goRp">Buka Laporan</button>':''}</div>`,520);
  const go=(t)=>{ICC.closeModal();$(`#sTabs span[data-t="${t}"]`).click()};if($('#goRev'))$('#goRev').onclick=()=>go('se');if($('#goTr'))$('#goTr').onclick=()=>go('tr');if($('#goRp'))$('#goRp').onclick=()=>go('rp')})}

/* ---------- issue stats & risk ---------- */
function issueStats(r){return IS.map(is=>{const all=r.filter(c=>c.issue===is.id);const last=all.filter(c=>c.ts>NOW-D).length,prev=DATA.filter(c=>c.issue===is.id&&c.ts<=NOW-D&&c.ts>NOW-2*D).length;
 const base=Math.max(8,DATA.filter(c=>c.issue===is.id&&c.ts<=NOW-D&&c.ts>NOW-8*D).length/7);const growth=Math.round((last-base)/base*100);const s=cnt(all,'s');const eng=all.reduce((a,c)=>a+c.eng,0);
 const sv=Math.min(30,all.length/6),sg=Math.min(30,Math.max(0,growth)/40),se=Math.min(20,eng/4000),sc=is.sev;const score=Math.round(sv+sg+se+sc);
 const risk=score>=75?'CRITICAL':score>=52?'HIGH':score>=32?'MEDIUM':'LOW';
 return{...is,all,vol:all.length,last,growth,s,eng,score,parts:[['Volume percakapan',sv,30],['Laju pertumbuhan',sg,30],['Engagement',se,20],['Konteks & keparahan',sc,20]],risk,pls:cnt(all,'p'),ts:all.length?Math.max(...all.map(c=>c.ts)):is.start}}).filter(i=>i.vol>0).sort((a,b)=>b.score-a.score)}
const RC={LOW:'#27D89A',MEDIUM:'#FFC928',HIGH:'#fb923c',CRITICAL:'#FF6473'};
const VER={v:['Fakta terverifikasi','v'],u:['Klaim publik — belum terverifikasi','u'],p:['Dalam verifikasi unit','']};

/* =================== TAB A: OVERVIEW =================== */
function renderOv(r){const el=$('#p-ov');const prev=SocialDataService.query({...F,days:F.days*2}).filter(c=>c.ts<NOW-F.days*D);const g=pct(r.length-prev.length,prev.length||1);
 const typ=cnt(r,'typ'),iss=issueStats(r);
 el.innerHTML=`<div class="s-g"><div class="s-c s8 s-negc" id="ngCard"><div class="s-ch"><h3>⚠ Sentimen negatif masuk <small>ruas tol &amp; kinerja perusahaan</small></h3><div class="r"><span class="s-live"><i></i>real-time</span></div></div><div class="s-ngbar"><div class="s-seg" id="ngG"></div><div class="s-seg" id="ngS"></div><span id="ngT"></span></div><div id="ngL"></div><div class="s-more" id="ngMore"></div></div>
 <div class="s-c s4"><div class="s-ch"><h3>Negatif per ruas tol</h3><div class="r">klik untuk saring</div></div><div id="ngRu"></div><div class="s-ch" style="margin:14px 0 8px"><h3>Negatif per aspek kinerja</h3><div class="r">klik untuk saring</div></div><div id="ngKo"></div></div></div>
 <div class="s-k">
 <div class="s-kp" data-k="all"><small>Total interaksi sosial</small><b>${fmt(r.length)}</b><span class="${g>=0?'up':'dn'}">${g>=0?'▲':'▼'} ${pctS(Math.abs(g))} vs periode lalu</span></div>
 <div class="s-kp" data-k="Mention"><small>Mention</small><b>${fmt(typ.Mention||0)}</b><span>menandai/menyebut akun</span></div>
 <div class="s-kp" data-k="Komentar"><small>Komentar</small><b>${fmt(typ.Komentar||0)}</b><span>di konten resmi &amp; publik</span></div>
 <div class="s-kp" data-k="DM"><small>Pesan langsung (DM)</small><b>${fmt(typ.DM||0)}</b><span>hanya IG, FB, X (akses API)</span></div>
 <div class="s-kp" data-k="iss"><small>Isu terdeteksi</small><b>${iss.length}</b><span>${iss.filter(i=>i.risk==='HIGH'||i.risk==='CRITICAL').length} berisiko tinggi</span></div>
 <div class="s-kp" data-k="eng"><small>Total engagement</small><b>${fmt(r.reduce((a,c)=>a+c.eng,0))}</b><span>like + share + komentar</span></div></div>
 <div class="s-g"><div class="s-c s8"><div class="s-ch"><h3>Tren volume interaksi <small>klik titik waktu untuk melihat percakapan</small></h3><div class="r"><div class="s-seg" id="ovM2"><span data-m="p" class="${trendMode==='p'?'on':''}">Per platform</span><span data-m="s" class="${trendMode==='s'?'on':''}">Per sentimen</span></div><div class="s-seg" id="ovG"><span data-g="d" class="${trendGran==='d'&&F.days>1?'on':''}">Harian</span><span data-g="h" class="${trendGran==='h'||F.days===1?'on':''}">Per jam (24 jam)</span></div></div></div><div class="s-chart" id="ovTr"></div><div class="s-legend" id="ovLg"></div><p class="s-note" style="margin-top:4px">Klik legenda untuk menyembunyikan/menampilkan seri · klik titik waktu untuk detail percakapan pada jam/hari tersebut</p></div>
 <div class="s-c s4"><div class="s-ch"><h3>Volume per platform</h3><div class="r">klik untuk filter</div></div><div id="ovPl"></div></div></div>
 <div class="s-g"><div class="s-c s4"><div class="s-ch"><h3>Topik teratas</h3><div class="r">klik untuk filter</div></div><div id="ovTop"></div></div>
 <div class="s-c s4"><div class="s-ch"><h3>Hashtag teratas</h3></div><div class="s-hash" id="ovHash"></div><div class="s-ch" style="margin:16px 0 8px"><h3>Entitas paling dibahas</h3><small style="color:#8fa6c4;font-size:11.5px">ruas · gerbang · rest area</small></div><div class="s-ent" id="ovEnt"></div></div>
 <div class="s-c s4 s-ai"><h3>✦ Ringkasan AI <span class="s-aib">A4 Insight</span></h3><div id="ovAi"></div></div></div>
 <div class="s-c"><div class="s-ch"><h3>Eksplorasi percakapan <small id="ovCnt"></small></h3><div class="r"><span class="s-gov">🔒 Nama akun disamarkan · duplikat tidak dihitung</span></div></div><div style="overflow:auto"><table class="s-tbl" id="ovT"></table></div><div class="s-more" id="ovMore"></div></div>`;
 // trend
 const gran=F.days===1?'h':trendGran;const B=buckets(r,F.days,gran);
 const keys=trendMode==='p'?[...F.pl]:['pos','neu','neg','irr'];const all=keys.map(k=>{const v=Array(B.n).fill(0);r.forEach(c=>{const i=B.at(c);if(i>=0&&i<B.n&&(trendMode==='p'?c.p:c.s)===k)v[i]++});return{k,n:trendMode==='p'?PL[k].n:SE[k][0],c:trendMode==='p'?PL[k].c:SE[k][1],v,area:trendMode==='s'&&k==='neg'}});
 const ser=all.filter(s=>!hideS.has(s.k));const selI=bF&&bF.gran===gran&&bF.days===F.days?bF.i:null;
 lineChart($('#ovTr'),B.lab,ser.length?ser:[{n:'-',c:'#334',v:Array(B.n).fill(0)}],230,{click:i=>openBucket(i,B,gran),sel:selI,dots:1});
 $('#ovLg').innerHTML=all.map(s=>`<span data-k="${s.k}" style="cursor:pointer;${hideS.has(s.k)?'opacity:.35;text-decoration:line-through':''}"><i style="background:${s.c}"></i>${s.n} <b style="color:#8fa6c4;font-weight:600">${fmt(s.v.reduce((a,b)=>a+b,0))}</b></span>`).join('');
 $$('#ovLg span').forEach(sp=>sp.onclick=()=>{const k=sp.dataset.k;hideS.has(k)?hideS.delete(k):hideS.add(k);renderOv(rows)});
 $$('#ovM2 span').forEach(sp=>sp.onclick=()=>{trendMode=sp.dataset.m;hideS.clear();renderOv(rows)});
 renderNeg(r);
 $$('#ovG span').forEach(s=>s.onclick=()=>{trendGran=s.dataset.g;renderOv(rows)});
 const pc=cnt(r,'p');hbars($('#ovPl'),Object.entries(pc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>({l:ico(k)+' '+PL[k].n,v,c:PL[k].c,k,d:pctS(pct(v,r.length))+' dari total'})),{click:x=>{F.pl=new Set([x.k]);$$('#sPf>span').forEach(s=>s.classList.toggle('on',s.dataset.p===x.k));render();toast('Filter platform: '+PL[x.k].n,'b')}});
 const cc=cnt(r,'cat');hbars($('#ovTop'),Object.entries(cc).sort((a,b)=>b[1]-a[1]).slice(0,7).map(([k,v])=>{const sub=r.filter(c=>c.cat===k),n=sub.filter(c=>c.s==='neg').length;return{l:CAT[k],v,k,c:'#20A9EE',d:pctS(pct(n,v))+' negatif'}}),{click:x=>setFilter('cat',x.k)});
 const hc={};r.forEach(c=>c.tags.forEach(t=>hc[t]=(hc[t]||0)+1));$('#ovHash').innerHTML=Object.entries(hc).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([t,v])=>`<span data-q="${esc(t)}">${esc(t)}<b>${v}</b></span>`).join('')||'<span class="s-empty">Tidak ada hashtag</span>';
 $$('#ovHash span[data-q]').forEach(s=>s.onclick=()=>setFilter('q',s.dataset.q));
 const ents=[...RUAS,...GTS,...RAS,'KM 47','Tarif'].map(e=>[e,r.filter(c=>c.text.includes(e)).length]).filter(e=>e[1]).sort((a,b)=>b[1]-a[1]).slice(0,7);
 $('#ovEnt').innerHTML=ents.map(([e,v])=>`<div data-q="${esc(e)}"><small>${GTS.includes(e)?'Gerbang':RAS.includes(e)?'Rest area':RUAS.includes(e)?'Ruas':'Isu'}</small>${esc(e)}<b>${v}</b></div>`).join('');
 $$('#ovEnt div').forEach(d=>d.onclick=()=>setFilter('q',d.dataset.q));
 const top=iss[0];const ng=r.filter(c=>c.s==='neg').length;
 $('#ovAi').innerHTML=r.length?`<p>${fmt(r.length)} percakapan dalam ${F.days===1?'24 jam':F.days+' hari'} terakhir, ${pctS(pct(ng,r.length))} negatif. Platform paling ramai: <b>${PL[Object.entries(pc).sort((a,b)=>b[1]-a[1])[0][0]].n}</b>.</p><ul>${iss.slice(0,3).map(i=>`<li><b>${i.n}</b> · ${i.n_||fmt(i.vol)} percakapan, ${i.growth>0?'naik '+gf(i.growth):'stabil'} · risiko ${i.risk}</li>`).join('')}</ul><div class="s-acts"><button class="s-btn sm y" id="ovGoTr">Lihat early warning →</button></div>`:'<p>Tidak ada data untuk filter ini.</p>';
 if($('#ovGoTr'))$('#ovGoTr').onclick=()=>$('#sTabs span[data-t="tr"]').click();
 $$('.s-kp',el).forEach(k=>k.onclick=()=>{const t=k.dataset.k;if(t==='iss')$('#sTabs span[data-t="tr"]').click();else if(t==='eng'){sortK='eng';sortA=false;renderTable()}else if(['Mention','Komentar','DM'].includes(t)){renderTable(t);$('#ovT').scrollIntoView({behavior:'smooth',block:'center'})}else renderTable()});
 renderTable()}
let typF='',trendMode='p',bF=null;const hideS=new Set();
let ngG='all',ngS='open',ngT=null,ngLim=6,ngPg=0,ngSig='';
/* ---------- trend drill-down ---------- */
function openBucket(i,B,gran){const f=c=>B.at(c)===i;const L=rows.filter(f);const lab=gran==='h'?'Hari ini '+B.lab[i]+'–'+String((+B.lab[i].slice(0,2)+1)%24).padStart(2,'0')+':00':B.lab[i]+'/2026';
 const q=cnt(L,'s'),pc=Object.entries(cnt(L,'p')).sort((a,b)=>b[1]-a[1]),tc=Object.entries(cnt(L,'cat')).sort((a,b)=>b[1]-a[1]),is=Object.entries(cnt(L.filter(c=>c.issue),'issue')).sort((a,b)=>b[1]-a[1]);
 const top=[...L].sort((a,b)=>b.eng-a.eng).slice(0,8);
 const d=ICC.drawer('Interaksi · '+lab,`<div class="dsec"><div class="s-mini"><div><small>Total interaksi</small><b>${fmt(L.length)}</b></div><div><small>Negatif</small><b style="color:#FF6473">${pctS(pct(q.neg||0,L.length||1))}</b></div><div><small>Platform teratas</small><b>${pc[0]?PL[pc[0][0]].n:'-'}</b></div></div><div style="margin-top:10px">${sbar(q)}</div></div>
 <div class="dsec ai"><b>✦ Apa yang terjadi di periode ini? <span class="s-aib">A4</span></b><p>${L.length?`Percakapan didominasi <b style="display:inline">${tc[0]?CAT[tc[0][0]]:'-'}</b>${is[0]?`, terutama terkait <b style="display:inline">${IS.find(x=>x.id===is[0][0]).n}</b> (${is[0][1]} percakapan)`:''}. Sentimen negatif ${pctS(pct(q.neg||0,L.length))}${pc[0]?`, paling banyak di ${PL[pc[0][0]].n}`:''}.`:'Tidak ada percakapan pada periode ini.'}</p></div>
 <div class="dsec"><b>Topik</b>${tc.slice(0,4).map(([k,v])=>`<div class="s-cz" style="margin-top:6px"><span class="nm">${CAT[k]}</span><span class="vv">${v}</span><div class="br"><i style="width:${v/tc[0][1]*100}%;background:#20A9EE"></i></div></div>`).join('')}</div>
 <div class="dsec"><b>Percakapan dengan engagement tertinggi</b><ul class="s-why" style="margin-top:6px">${top.map(c=>`<li data-id="${c.id}"><div class="tx">${ico(c.p)} ${sent(c.s)} “${esc(c.text)}”</div><div class="rs">${c.u} · ${new Date(c.ts).toTimeString().slice(0,5)} · ${fmt(c.eng)} engagement</div></li>`).join('')}</ul></div>
 <div class="dact"><button class="mb" id="bNeg">Hanya yang negatif</button><button class="mb y" id="bTbl">Tampilkan di tabel →</button></div>`);
 $$('.s-why li',d).forEach(li=>li.onclick=()=>openConv(DATA.find(c=>c.id===li.dataset.id)));
 const apply=(neg)=>{bF={i,gran,days:F.days,label:lab+(neg?' · negatif':''),f:c=>f(c)&&(!neg||c.s==='neg')};$('.drw').classList.remove('on');renderOv(rows);setTimeout(()=>$('#ovT').scrollIntoView({behavior:'smooth',block:'start'}),50)};
 $('#bTbl',d).onclick=()=>apply(false);$('#bNeg',d).onclick=()=>apply(true)}

/* ---------- incoming negative sentiment (ruas tol & kinerja perusahaan) ---------- */
const ALLR=[...RUAS,...GTS,...RAS];
function tgt(c){if(c._t)return c._t;const t=c.text;let m=ALLR.find(x=>t.includes(x));if(!m&&/KM \d+/.test(t))m=(c.issue==='I1'?'Japek':'Ruas lain')+'';
 return c._t=m?['ruas',m,GTS.includes(m)?'Gerbang':RAS.includes(m)?'Rest area':'Ruas']:['korp',{tar:'Tarif & transaksi',cs:'Layanan pelanggan',rep:'Komunikasi & reputasi',mac:'Kelancaran layanan tol',inf:'Pembangunan infrastruktur',pres:'Pemeliharaan jalan',kes:'Keselamatan & penegakan',gt:'Layanan gerbang',ra:'Fasilitas rest area',apr:'Lainnya',oth:'Lainnya'}[c.cat]||'Lainnya','Kinerja']}
const NST={Baru:'#FF6473',Dibalas:'#27D89A',Selesai:'#8fa6c4'};
const nst=c=>c.nst||(c.resp?'Dibalas':'Baru');
function renderNeg(r){const N=r.filter(c=>c.s==='neg').sort((a,b)=>b.ts-a.ts);const isOpen=c=>!['Dibalas','Selesai','Ditangani di Percakapan Medsos'].includes(nst(c));
 const g=c=>ngG==='all'||tgt(c)[0]===ngG;const L=N.filter(c=>g(c)&&(ngS==='all'||isOpen(c))&&(!ngT||tgt(c)[1]===ngT));
 const nr=N.filter(c=>tgt(c)[0]==='ruas'),nk=N.filter(c=>tgt(c)[0]==='korp');
 $('#ngG').innerHTML=[['all','Semua',N],['ruas','🛣 Ruas tol',nr],['korp','🏢 Kinerja perusahaan',nk]].map(([k,l,a])=>`<span data-k="${k}" class="${ngG===k?'on':''}">${l} <b>${a.length}</b></span>`).join('');
 $('#ngS').innerHTML=`<span data-k="open" class="${ngS==='open'?'on':''}">Perlu tindakan <b>${N.filter(isOpen).length}</b></span><span data-k="all" class="${ngS==='all'?'on':''}">Semua status</span>`;
 $('#ngT').innerHTML=ngT?`<span class="s-chip">${esc(ngT)} <b id="ngTX">×</b></span>`:'';if($('#ngTX'))$('#ngTX').onclick=()=>{ngT=null;renderNeg(rows)};
 $$('#ngG span').forEach(s=>s.onclick=()=>{ngG=s.dataset.k;ngT=null;ngLim=6;renderNeg(rows)});$$('#ngS span').forEach(s=>s.onclick=()=>{ngS=s.dataset.k;renderNeg(rows)});
 const ago=ts=>{const m=Math.max(1,Math.round((NOW-ts)/6e4));return m<60?m+' mnt lalu':m<1440?Math.round(m/60)+' jam lalu':Math.round(m/1440)+' hari lalu'};
 if(ngSig!==ngG+'|'+ngS+'|'+ngT){ngSig=ngG+'|'+ngS+'|'+ngT;ngPg=0}ngPg=Math.min(ngPg,Math.max(0,Math.ceil(L.length/ngLim)-1));
 const dis=can('act')?'':'disabled';
 $('#ngL').innerHTML=L.slice(ngPg*ngLim,ngPg*ngLim+ngLim).map(c=>{const t=tgt(c),st=nst(c);return `<div class="s-ng ${c.fresh?'fresh':''}" data-id="${c.id}"><div class="h">${ico(c.p)}<span class="s-tg ${t[0]}">${t[0]==='ruas'?'🛣':'🏢'} ${t[2]}: ${esc(t[1])}</span>${c.fresh?'<span class="s-new">BARU</span>':''}<span class="mt2">${c.u} · ${ago(c.ts)} · intensitas ${'●'.repeat(c.inten)}${'○'.repeat(3-c.inten)} · ${fmt(c.eng)} engagement</span><em style="color:${NST[st]||'#FFC928'}">${st}</em></div>
  <p>“${esc(c.text)}”</p><div class="ft"><span class="why">✦ ${esc(c.why)}</span><span class="acts"><button class="s-btn sm y" data-a="cv" ${dis}>💬 Tangani di Percakapan Medsos →</button><button class="s-btn sm" data-a="esc" ${dis}>⤴ Eskalasi</button></span></div></div>`}).join('')||'<p class="s-empty">✓ Tidak ada sentimen negatif yang perlu ditindaklanjuti untuk filter ini</p>';
 $('#ngMore').innerHTML=pgr(L.length,ngPg,ngLim);$$('#ngMore [data-pg]').forEach(x=>x.onclick=()=>{ngPg=+x.dataset.pg;renderNeg(rows)});
 $$('#ngL .s-ng').forEach(el=>{const c=DATA.find(x=>x.id===el.dataset.id);el.querySelector('p').onclick=()=>openConv(c);$$('button',el).forEach(b=>b.onclick=()=>negAct(c,b.dataset.a))});
 const grp=a=>Object.entries(a.reduce((m,c)=>(m[tgt(c)[1]]=(m[tgt(c)[1]]||0)+1,m),{})).sort((x,y)=>y[1]-x[1]);
 const open=a=>a.filter(isOpen).length;
 hbars($('#ngRu'),grp(nr).slice(0,6).map(([k,v])=>({l:esc(k),v,k,c:'#FF6473',d:open(nr.filter(c=>tgt(c)[1]===k))+' perlu tindakan'})),{click:x=>{ngG='ruas';ngT=x.k;renderNeg(rows);$('#ngCard').scrollIntoView({behavior:'smooth',block:'center'})}});
 hbars($('#ngKo'),grp(nk).slice(0,5).map(([k,v])=>({l:esc(k),v,k,c:'#fb923c',d:open(nk.filter(c=>tgt(c)[1]===k))+' perlu tindakan'})),{click:x=>{ngG='korp';ngT=x.k;renderNeg(rows);$('#ngCard').scrollIntoView({behavior:'smooth',block:'center'})}});
 if(!nr.length)$('#ngRu').innerHTML='<p class="s-empty">Tidak ada</p>';if(!nk.length)$('#ngKo').innerHTML='<p class="s-empty">Tidak ada</p>'}
function negAct(c,a){const t=tgt(c);const done=(st,msg,col)=>{c.nst=st;c.fresh=false;if(st==='Dibalas'){c.resp=true;c.rt=c.rt||6}log('Tindak lanjut negatif',c.id+' ('+t[1]+'): '+st);toast(msg,col||'g');renderNeg(rows);renderSteps(rows)};
 if(a==='cv'){c.nst='Ditangani di Percakapan Medsos';c.fresh=false;log('Diteruskan ke Percakapan Medsos',c.id+' ('+t[1]+')');window.CVfromSL&&window.CVfromSL(c,t[1]);return}
 if(a==='rep'){ICC.modal(`<h2>Balas keluhan · ${esc(t[1])} <span class="aib">✦ Draf AI</span></h2><p class="mt">${PL[c.p].n} · ${c.u} · “${esc(c.text)}”</p><textarea id="ngTx" rows="5" style="margin-top:10px">Halo Kak, mohon maaf atas ketidaknyamanannya. ${t[0]==='ruas'?`Laporan Kakak terkait ${t[1]} sudah kami teruskan ke petugas di lapangan untuk ditindaklanjuti. Info terkini dapat dipantau di kanal resmi ${HANDLE}.`:`Masukan Kakak terkait ${t[1].toLowerCase()} kami catat dan teruskan ke unit terkait. Untuk bantuan langsung, silakan hubungi layanan pelanggan kami.`}</textarea><p class="mt">AI tidak menyatakan fakta operasional yang belum terverifikasi ${OPS}.</p><div class="mact"><button class="mb y" id="ngGo">Kirim balasan</button></div>`,560);$('#ngGo').onclick=()=>{ICC.closeModal();done('Dibalas','✓ Balasan terkirim ke '+c.u+' via '+PL[c.p].n)}}
 else if(a==='fwd'){const U=t[0]==='ruas'?[OPS+' (operasional '+t[1]+')','Unit Pemeliharaan Jalan','Unit Transaksi & Gerbang Tol','Unit Layanan Rest Area']:['Divisi Layanan Pelanggan','Divisi Tarif & Regulasi','Unit Transaksi & Gerbang Tol','Kepala Divisi Corp Comm'];
  ICC.modal(`<h2>Teruskan ke unit</h2><p class="mt">${esc(t[1])} · “${esc(c.text)}”</p><div class="fg"><label>Unit tujuan<select id="ngU">${U.map(u=>`<option>${u}</option>`).join('')}</select></label><label>Batas waktu<select><option>1 jam</option><option>Hari ini</option><option>3 hari</option></select></label></div><label class="fw">Catatan<input value="Mohon tindak lanjut dan konfirmasi untuk dasar respons publik."></label><div class="mact"><button class="mb y" id="ngGo">Teruskan</button></div>`,540);
  $('#ngGo').onclick=()=>{const u=$('#ngU').value;ICC.closeModal();done('Diteruskan ke '+u.split(' (')[0],'⤴ Diteruskan ke '+u,'y')}}
 else if(a==='esc'){window.PBaudit&&window.PBaudit('Eskalasi','Social Listening · '+c.id+' ('+t[1]+') → Pimpinan CC');if(!can('approve'))done('Eskalasi menunggu Supervisor','Eskalasi butuh persetujuan Supervisor, permintaan dikirim','y');else done('Dieskalasi ke pimpinan','⤴ Dieskalasi ke Kepala Divisi Corp Comm','y')}
 else done('Selesai','✓ Ditandai selesai','b')}
/* lembar bernomor untuk daftar panjang (10 baris tabel, 6 kartu umpan) */
const OVPER=10;const pgr=(n,pg,per)=>{const P=Math.ceil(n/per);if(P<2)return'';const b=(p,l,on,dis)=>`<button type="button" class="${on?'on':''}" data-pg="${p}" ${dis?'disabled':''}>${l}</button>`;const A=[...new Set([0,P-1,pg-1,pg,pg+1].filter(x=>x>=0&&x<P))].sort((a,b)=>a-b);let h=b(pg-1,'‹',0,pg===0),last=-1;for(const p of A){if(p-last>1)h+='<i>…</i>';h+=b(p,p+1,p===pg);last=p}return`<div class="pgr">${h}${b(pg+1,'›',0,pg>=P-1)}<span>${pg*per+1}–${Math.min(n,(pg+1)*per)} dari ${n.toLocaleString('id-ID')}</span></div>`};
function renderTable(t){if(t!==undefined)typF=t==='all'?'':t;let L=rows.filter(c=>(!typF||c.typ===typF)&&(!bF||bF.f(c)));const k=sortK;L=[...L].sort((a,b)=>{const va=a[k]??-1,vb=b[k]??-1;return (va>vb?1:va<vb?-1:0)*(sortA?1:-1)});
 const sg=[typF,bF&&bF.label,sortK,sortA].join('|');if(sg!==ovSig){ovSig=sg;ovPg=0}ovPg=Math.min(ovPg,Math.max(0,Math.ceil(L.length/OVPER)-1));
 const cols=[['ts','Waktu'],['p','Platform'],['text','Percakapan'],['cat','Kategori'],['s','Sentimen'],['conf','Keyakinan AI'],['eng','Engagement']];
 $('#ovT').innerHTML=`<tr>${cols.map(([c,l])=>`<th data-k="${c}" class="${sortK===c?'on'+(sortA?' asc':''):''}">${l}</th>`).join('')}</tr>`+L.slice(ovPg*OVPER,ovPg*OVPER+OVPER).map(c=>`<tr class="ck" data-id="${c.id}"><td style="white-space:nowrap;color:#8fa6c4">${new Date(c.ts).toLocaleDateString('id-ID',{day:'numeric',month:'short'})} ${new Date(c.ts).toTimeString().slice(0,5)}</td><td>${ico(c.p)} <span style="font-size:11px;color:#8fa6c4">${c.typ}</span></td><td><div class="s-txt">${esc(c.text)}</div><span style="font-size:11px;color:#8fa6c4">${c.u}</span>${c.flag?`<span class="s-flag h">${c.flag==='sarkas'?'kemungkinan sarkas':'ambigu'} · perlu review</span>`:''}${c.ver==='u'?'<span class="s-flag u">klaim belum terverifikasi</span>':''}${c.hist.length?'<span class="s-flag v">dikoreksi manusia</span>':''}</td><td style="font-size:11.5px;color:#c7d5e8">${CAT[c.cat]}</td><td>${sent(c.s)}</td><td>${conf(c.conf)}</td><td style="text-align:right;font-weight:700">${fmt(c.eng)}</td></tr>`).join('')+(L.length?'':'<tr><td colspan="7" class="s-empty">Tidak ada percakapan untuk filter ini</td></tr>');
 $('#ovCnt').innerHTML=`${fmt(L.length)} percakapan${typF?' · '+typF:''}${bF?` · <span class="s-chip">🕒 ${bF.label} <b id="bfX">×</b></span>`:''} · klik baris untuk detail &amp; koreksi`;if($('#bfX'))$('#bfX').onclick=()=>{bF=null;renderOv(rows)};
 $('#ovMore').innerHTML=pgr(L.length,ovPg,OVPER);$$('#ovMore [data-pg]').forEach(x=>x.onclick=()=>{ovPg=+x.dataset.pg;renderTable();$('#ovT').scrollIntoView({behavior:'smooth',block:'nearest'})});
 $$('#ovT th').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(sortK===k)sortA=!sortA;else{sortK=k;sortA=false}renderTable()});
 $$('#ovT tr.ck').forEach(tr=>tr.onclick=()=>openConv(DATA.find(c=>c.id===tr.dataset.id)))}

/* ---------- conversation drill-down + human correction ---------- */
function openConv(c){const d=ICC.drawer('Percakapan '+c.id,`<div class="dsec"><div style="display:flex;gap:8px;align-items:center">${ico(c.p)}<b style="margin:0">${PL[c.p].n} · ${c.typ}</b><span class="mt" style="margin:0">${c.u} · ${new Date(c.ts).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}</span></div>
 <p style="font-size:14.5px;line-height:1.5;margin-top:10px">“${esc(c.text)}”</p>${c.tags.length?`<p class="mt">${c.tags.map(esc).join(' ')}</p>`:''}
 <div class="s-mini"><div><small>Like</small><b>${fmt(c.likes)}</b></div><div><small>Share</small><b>${c.shares==null?'n/a':fmt(c.shares)}</b></div><div><small>Views</small><b>${c.views==null?'n/a':fmt(c.views)}</b></div></div>
 <p class="mt" style="margin-top:8px">Tautan sumber: <span style="color:#20A9EE">https://${c.p==='x'?'x.com':PL[c.p].n.toLowerCase()+'.com'}/…/${c.id.toLowerCase()}</span> (contoh, DEMO DATA)</p></div>
 <div class="dsec ai"><b>✦ Analisis AI · A3 Sentiment Agent</b><p>Sentimen ${sent(c.s)} · keyakinan ${conf(c.conf)}</p><p style="margin-top:6px"><b style="display:inline">Alasan:</b> ${esc(c.why)}</p><p style="margin-top:4px">Emosi: <b style="display:inline">${c.emo}</b> · intensitas ${'●'.repeat(c.inten)}${'○'.repeat(3-c.inten)} · kategori ${CAT[c.cat]}</p>
 ${c.flag||c.conf<.7?'<p style="margin-top:6px;color:#fdba74">⚠ Keyakinan rendah / kemungkinan sarkas atau ambigu. AI tidak memastikan sentimen; perlu review manusia.</p>':''}</div>
 ${c.issue?`<div class="dsec"><b>Terkait isu</b><p>${IS.find(i=>i.id===c.issue).n} · <span class="s-flag ${VER[c.ver||'p'][1]}">${VER[c.ver||'p'][0]}</span></p></div>`:''}
 <div class="dsec"><b>Koreksi klasifikasi (human-in-the-loop)</b>${can('correct')?`<div class="fg" style="margin-top:6px"><label>Sentimen<select id="cS">${Object.entries(SE).map(([k,v])=>`<option value="${k}" ${k===c.s?'selected':''}>${v[0]}</option>`).join('')}</select></label><label>Kategori<select id="cC">${Object.entries(CAT).map(([k,v])=>`<option value="${k}" ${k===c.cat?'selected':''}>${v}</option>`).join('')}</select></label></div><label class="fw">Alasan koreksi<input id="cR" placeholder="mis. kalimat bernada sarkas"></label><div class="dact" style="justify-content:flex-start"><button class="mb" id="cOk">✓ Setujui hasil AI</button><button class="mb y" id="cSave">Simpan koreksi</button></div>`:'<p class="mt">Peran Viewer tidak dapat mengoreksi klasifikasi.</p>'}
 ${c.hist.length?`<ul class="s-hist" style="list-style:none;margin-top:8px">${c.hist.map(h=>`<li><span>${h.t}</span><span>${h.by}: ${h.from.s!==undefined&&h.to.s?SE[h.from.s][0]+' → '+SE[h.to.s][0]:'dikonfirmasi'} · ${esc(h.reason||'')}</span></li>`).join('')}</ul>`:''}</div>
 <div class="dact"><button class="mb y" id="cRep">💬 Tangani di Percakapan Medsos →</button>${c.issue?'<button class="mb" id="cIss">Lihat isu terkait</button>':''}</div>`);
 if($('#cSave'))$('#cSave').onclick=()=>{const s=$('#cS').value,cat=$('#cC').value,r=$('#cR').value||'koreksi manual';const p={};if(s!==c.s)p.s=s;if(cat!==c.cat)p.cat=cat;if(!Object.keys(p).length){toast('Tidak ada perubahan','b');return}SocialDataService.correct(c,p,r);c.conf=1;c.flag=null;toast('✓ Koreksi disimpan & tercatat di audit log');openConv(c);render(true)};
 if($('#cOk'))$('#cOk').onclick=()=>{c.hist.push({t:hm(),by:ROLE[role],from:{},to:{},reason:'hasil AI dikonfirmasi'});c.flag=null;log('Konfirmasi klasifikasi',c.id+' dikonfirmasi sesuai AI');toast('✓ Hasil AI dikonfirmasi');openConv(c);render(true)};
 $('#cRep').onclick=()=>{if(!can('act'))return toast('Peran Viewer tidak dapat membalas','y');$('.drw')&&$('.drw').classList.remove('on');c.nst='Ditangani di Percakapan Medsos';log('Diteruskan ke Percakapan Medsos',c.id);if(window.CVfromSL)return window.CVfromSL(c,null);ICC.modal(`<h2>Balas ${c.u} <span class="aib">✦ Draf AI</span></h2><p class="mt">${PL[c.p].n} · “${esc(c.text)}”</p><textarea rows="4" style="margin-top:10px">Halo Kak, terima kasih sudah menyampaikan. ${c.s==='neg'?'Mohon maaf atas ketidaknyamanannya. Laporan Kakak kami teruskan ke unit terkait untuk ditindaklanjuti.':c.s==='pos'?'Senang perjalanan Kakak nyaman. Hati-hati di jalan!':'Informasi terkini dapat Kakak pantau melalui kanal resmi kami.'}</textarea><p class="mt">Catatan: AI tidak menyatakan fakta operasional yang belum terverifikasi.</p><div class="mact"><button class="mb y" id="rpGo">Kirim balasan</button></div>`,520);$('#rpGo').onclick=()=>{c.resp=true;c.rt=c.rt||5;log('Balas percakapan',c.id+' via '+PL[c.p].n);ICC.closeModal();toast('Balasan terkirim (simulasi)')}};
 if($('#cIss'))$('#cIss').onclick=()=>{selIssue=c.issue;$('.drw').classList.remove('on');$('#sTabs span[data-t="tr"]').click()}}

/* =================== TAB B: SENTIMEN =================== */
function renderSe(r){const el=$('#p-se');const s=cnt(r,'s');const tot=r.length||1;const neg=r.filter(c=>c.s==='neg');
 const review=r.filter(c=>(c.flag||c.conf<.7)&&!c.hist.length).slice(0,6);
 el.innerHTML=`<div class="s-g"><div class="s-c s4"><div class="s-ch"><h3>Distribusi sentimen</h3><div class="r">klik untuk filter</div></div><div style="display:flex;align-items:center;gap:18px"><div id="seD"></div><div class="s-cause" style="flex:1">${Object.entries(SE).map(([k,v])=>`<div class="s-cz" data-s="${k}"><span class="nm"><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${v[1]};margin-right:6px"></i>${v[0]}</span><span class="vv">${pctS(pct(s[k]||0,tot))}</span><span class="ds">${fmt(s[k]||0)} percakapan</span></div>`).join('')}</div></div>
 <p class="s-note">Persentase bukan satu-satunya output. Lihat alasan &amp; contoh di kanan.</p></div>
 <div class="s-c s8"><div class="s-ch"><h3>Tren sentimen</h3><div class="r">% per hari</div></div><div class="s-chart" id="seTr"></div><div class="s-legend">${['pos','neu','neg'].map(k=>`<span><i style="background:${SE[k][1]}"></i>${SE[k][0]}</span>`).join('')}</div></div></div>
 <div class="s-g"><div class="s-c s6"><div class="s-ch"><h3>Sentimen per platform</h3></div><div class="s-chart" id="sePl"></div></div><div class="s-c s6"><div class="s-ch"><h3>Sentimen per kategori isu</h3></div><div class="s-chart" id="seCat"></div></div></div>
 <div class="s-g"><div class="s-c s5"><div class="s-ch"><h3>Penyebab utama percakapan negatif <span class="s-aib">✦ A3</span></h3><div class="r">${fmt(neg.length)} negatif</div></div><div id="seCause"></div></div>
 <div class="s-c s7"><div class="s-ch"><h3>Mengapa AI menilai begini? <small>contoh</small></h3><div class="r"><div class="s-seg" id="seWhyS"><span data-s="neg" class="on">Negatif</span><span data-s="neu">Netral</span><span data-s="pos">Positif</span></div></div></div><ul class="s-why" id="seWhy"></ul></div></div>
 <div class="s-g"><div class="s-c s4"><div class="s-ch"><h3>Isu dengan engagement negatif tertinggi</h3></div><div id="seEng"></div></div>
 <div class="s-c s4"><div class="s-ch"><h3>Negatif paling cepat naik</h3><div class="r">24 jam vs baseline 7 hari</div></div><div id="seUp"></div></div>
 <div class="s-c s4"><div class="s-ch"><h3>Intensitas &amp; keyakinan AI</h3></div><div class="s-chart" id="seConf"></div><div class="s-mini"><div><small>Rata-rata keyakinan</small><b>${Math.round(r.reduce((a,c)=>a+c.conf,0)/tot*100)}%</b></div><div><small>Intensitas tinggi</small><b>${fmt(r.filter(c=>c.inten===3).length)}</b></div><div><small>Perlu review</small><b>${fmt(r.filter(c=>c.flag||c.conf<.7).length)}</b></div></div></div></div>
 <div class="s-c"><div class="s-ch"><h3>Antrean review manusia <small>perlu dicek manusia</small></h3><div class="r">AI tidak memastikan sentimen untuk kasus ini</div></div><table class="s-tbl" id="seRev"></table></div>`;
 donut($('#seD'),Object.entries(SE).map(([k,v])=>({k,n:v[0],v:s[k]||0,c:v[1]})),[pctS(pct(s.neg||0,tot)),'negatif'],160);
 $$('#seD path').forEach(p=>p.onclick=()=>p.dataset.k&&setFilter('s',p.dataset.k));$$('[data-s]',el.querySelector('.s-cause')).forEach(d=>d.onclick=()=>setFilter('s',d.dataset.s));
 const B=buckets(r,Math.max(F.days,7),'d');const ser=['pos','neu','neg'].map(k=>{const a=Array(B.n).fill(0),t=Array(B.n).fill(0);r.forEach(c=>{const i=B.at(c);if(i>=0&&i<B.n){t[i]++;if(c.s===k)a[i]++}});return{n:SE[k][0],c:SE[k][1],v:a.map((v,i)=>t[i]?Math.round(v/t[i]*100):0),area:k==='neg'}});
 lineChart($('#seTr'),B.lab,ser,210,{pct:true,mark:[{i:B.n-1,t:'respons KM 47'}].filter(()=>B.n>2)});
 const sp=(key,lab)=>Object.entries(cnt(r,key)).sort((a,b)=>b[1]-a[1]).map(([k])=>{const sub=r.filter(c=>c[key]===k),q=cnt(sub,'s');return{l:lab(k),parts:['pos','neu','neg','irr'].map(x=>({n:SE[x][0],v:q[x]||0,c:SE[x][1]}))}});
 stack($('#sePl'),sp('p',k=>PL[k].n),{L:90});stack($('#seCat'),sp('cat',k=>CAT[k]).slice(0,8),{L:200});
 // causes: group negative by AI reason cluster
 const cz={};neg.forEach(c=>{const k=c.issue?IS.find(i=>i.id===c.issue).n:CAT[c.cat];(cz[k]=cz[k]||[]).push(c)});
 hbars($('#seCause'),Object.entries(cz).sort((a,b)=>b[1].length-a[1].length).slice(0,6).map(([k,a])=>({l:k,v:a.length,c:'#FF6473',d:'Paling sering: “'+esc(a.sort((x,y)=>y.eng-x.eng)[0].text.slice(0,70))+'…”',arr:a})),{click:x=>{const c=x.arr[0];setFilter('q',c.issue?IS.find(i=>i.id===c.issue).ent:'');}});
 const why=k=>{const seen=new Set();const L=r.filter(c=>c.s===k).sort((a,b)=>b.eng-a.eng).filter(c=>!seen.has(c.text)&&seen.add(c.text)).slice(0,5);$('#seWhy').innerHTML=L.map(c=>`<li data-id="${c.id}"><div class="tx">${ico(c.p)} “${esc(c.text)}”</div><div class="rs">✦ ${esc(c.why)} · keyakinan ${Math.round(c.conf*100)}% · ${fmt(c.eng)} engagement</div></li>`).join('')||'<li class="s-empty">Tidak ada contoh</li>';$$('#seWhy li[data-id]').forEach(li=>li.onclick=()=>openConv(DATA.find(c=>c.id===li.dataset.id)))};why('neg');
 $$('#seWhyS span').forEach(s=>s.onclick=()=>{$$('#seWhyS span').forEach(x=>x.classList.toggle('on',x===s));why(s.dataset.s)});
 const ist=issueStats(r);hbars($('#seEng'),ist.map(i=>({l:i.n,v:i.all.filter(c=>c.s==='neg').reduce((a,c)=>a+c.eng,0),c:'#FF6473',id:i.id})).sort((a,b)=>b.v-a.v).slice(0,5),{click:x=>{selIssue=x.id;$('#sTabs span[data-t="tr"]').click()}});
 hbars($('#seUp'),ist.filter(i=>i.growth>0).map(i=>({l:i.n,v:i.growth,c:'#fb923c',id:i.id,d:fmt(i.last)+' percakapan 24 jam terakhir'})).sort((a,b)=>b.v-a.v).slice(0,5),{f:gf,click:x=>{selIssue=x.id;$('#sTabs span[data-t="tr"]').click()}});
 const hb=[0,0,0,0,0];r.forEach(c=>hb[Math.min(4,Math.floor((c.conf-.5)/.1))]++);const el2=$('#seConf'),w=W(el2),h=120,bw=(w-20)/5;el2.innerHTML=`<svg viewBox="0 0 ${w} ${h}">${hb.map((v,i)=>{const bh=(h-30)*v/Math.max(1,...hb);return `<rect x="${10+i*bw+4}" y="${h-20-bh}" width="${bw-8}" height="${bh}" rx="4" fill="${i<2?'#fb923c':'#20A9EE'}" data-tip="Keyakinan ${50+i*10}–${60+i*10}%: ${fmt(v)} percakapan"/><text x="${10+i*bw+bw/2}" y="${h-6}" font-size="10" fill="#8fa6c4" text-anchor="middle">${50+i*10}%</text>`}).join('')}</svg>`;
 $('#seRev').innerHTML='<tr><th>Platform</th><th>Percakapan</th><th>Tebakan AI</th><th>Keyakinan</th><th>Alasan ditandai</th><th></th></tr>'+review.map(c=>`<tr data-id="${c.id}"><td>${ico(c.p)}</td><td><div class="s-txt" style="max-width:380px">${esc(c.text)}</div></td><td>${sent(c.s)}</td><td>${conf(c.conf)}</td><td style="font-size:11.5px;color:#fdba74">${c.flag==='sarkas'?'Kemungkinan sarkas':c.flag?'Kalimat ambigu':'Keyakinan rendah'}</td><td style="white-space:nowrap"><button class="s-btn sm" data-a="ok" ${can('correct')?'':'disabled'}>Setujui AI</button> <button class="s-btn sm y" data-a="fix" ${can('correct')?'':'disabled'}>Koreksi</button></td></tr>`).join('')+(review.length?'':'<tr><td colspan="6" class="s-empty">✓ Antrean review kosong</td></tr>');
 $$('#seRev tr[data-id]').forEach(tr=>{const c=DATA.find(x=>x.id===tr.dataset.id);$('[data-a=ok]',tr).onclick=()=>{c.hist.push({t:hm(),by:ROLE[role],from:{},to:{},reason:'hasil AI dikonfirmasi'});c.flag=null;c.conf=Math.max(c.conf,.9);log('Konfirmasi klasifikasi',c.id);toast('✓ Dikonfirmasi');render(true)};$('[data-a=fix]',tr).onclick=()=>openConv(c)})}

/* =================== TAB C: PERFORMA KANAL =================== */
let chSort='n',chAsc=false;
function renderCh(r){const el=$('#p-ch');const P=[...F.pl].map(p=>{const a=r.filter(c=>c.p===p),q=cnt(a,'s'),need=a.filter(c=>c.resp!==undefined),rs=need.filter(c=>c.resp),po=POSTS.filter(x=>x.p===p),er=po.every(x=>x.er==null)?null:po.reduce((s,x)=>s+(x.er||0),0)/po.length;
  return{p,n:a.length,m:a.filter(c=>c.typ==='Mention').length,eng:a.reduce((s,c)=>s+c.eng,0),er,rr:need.length?rs.length/need.length:null,rt:rs.length?rs.reduce((s,c)=>s+c.rt,0)/rs.length:null,q,neg:pct(q.neg||0,a.length||1)}});
 P.sort((a,b)=>((a[chSort]??-1)>(b[chSort]??-1)?1:-1)*(chAsc?1:-1));
 const best=[...P].filter(x=>x.er!=null).sort((a,b)=>b.er-a.er)[0];const slow=[...P].filter(x=>x.rt!=null).sort((a,b)=>b.rt-a.rt)[0];
 el.innerHTML=`<div class="s-c"><div class="s-ch"><h3>Perbandingan platform</h3><div class="r">klik kolom untuk urutkan</div></div><table class="s-tbl" id="chT"></table></div>
 <div class="s-g"><div class="s-c s4"><div class="s-ch"><h3>Engagement rate konten resmi</h3></div><div id="chEr"></div></div><div class="s-c s4"><div class="s-ch"><h3>Rata-rata waktu respons</h3><div class="r">menit</div></div><div id="chRt"></div></div>
 <div class="s-c s4 s-ai"><h3>✦ Insight kanal <span class="s-aib">A4</span></h3><ul>${best?`<li><b>${PL[best.p].n}</b> punya engagement rate tertinggi (${pctS(Math.round(best.er*1000)/10)}). Prioritaskan konten video informatif di sini.</li>`:''}${slow?`<li>Respons paling lambat di <b>${PL[slow.p].n}</b> (rata-rata ${Math.round(slow.rt)} menit). Tambahkan template balasan cepat.</li>`:''}<li>Klaim tarif menyebar terutama di <b>TikTok</b>. Klarifikasi perlu format video pendek.</li></ul></div></div>
 <div class="s-g"><div class="s-c s7"><div class="s-ch"><h3>Konten resmi dengan performa terbaik</h3><div class="r">7 hari</div></div><table class="s-tbl" id="chPo"></table></div><div class="s-c s5"><div class="s-ch"><h3>Pola interaksi audiens</h3><div class="r">hari × jam</div></div><div class="s-chart" id="chHeat"></div><p class="s-note">Puncak percakapan: pagi 06–09 dan sore 16–19, plus lonjakan saat kejadian.</p></div></div>`;
 const cols=[['p','Platform'],['n','Interaksi'],['m','Mention'],['eng','Engagement'],['er','Engagement rate'],['rt','Waktu respons'],['rr','Tingkat respons'],['neg','Sentimen']];
 $('#chT').innerHTML=`<tr>${cols.map(([k,l])=>`<th data-k="${k}" class="${chSort===k?'on'+(chAsc?' asc':''):''}">${l}</th>`).join('')}</tr>`+P.map(x=>`<tr class="ck" data-p="${x.p}"><td>${ico(x.p)} <b>${PL[x.p].n}</b></td><td>${fmt(x.n)}</td><td>${fmt(x.m)}</td><td>${fmt(x.eng)}</td><td>${x.er==null?'<span style="color:#64748b">n/a</span>':pctS(Math.round(x.er*1000)/10)}</td><td>${x.rt==null?'<span style="color:#64748b">n/a</span>':Math.round(x.rt)+' mnt'}</td><td>${x.rr==null?'<span style="color:#64748b">n/a</span>':pctS(Math.round(x.rr*1000)/10)}</td><td style="width:170px">${sbar(x.q)}</td></tr>`).join('');
 $$('#chT th').forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(chSort===k)chAsc=!chAsc;else{chSort=k;chAsc=false}renderCh(rows)});
 $$('#chT tr.ck').forEach(tr=>tr.onclick=()=>{F.pl=new Set([tr.dataset.p]);$$('#sPf>span').forEach(s=>s.classList.toggle('on',s.dataset.p===tr.dataset.p));$('#sTabs span[data-t="ov"]').click();toast('Menampilkan percakapan '+PL[tr.dataset.p].n,'b')});
 hbars($('#chEr'),P.filter(x=>x.er!=null).sort((a,b)=>b.er-a.er).map(x=>({l:ico(x.p)+' '+PL[x.p].n,v:Math.round(x.er*1000)/10,c:PL[x.p].c})),{f:v=>pctS(v)});
 hbars($('#chRt'),P.filter(x=>x.rt!=null).sort((a,b)=>a.rt-b.rt).map(x=>({l:ico(x.p)+' '+PL[x.p].n,v:Math.round(x.rt),c:x.rt>30?'#FF6473':x.rt>15?'#FFC928':'#27D89A',d:'tingkat respons '+pctS(Math.round(x.rr*1000)/10)})),{f:v=>v+' mnt'});
 $('#chPo').innerHTML='<tr><th>Kanal</th><th>Konten</th><th>Jangkauan</th><th>Engagement</th><th>ER</th><th>Sentimen balasan</th></tr>'+POSTS.filter(x=>F.pl.has(x.p)).sort((a,b)=>b.e-a.e).slice(0,7).map(x=>`<tr class="ck" data-t="${esc(x.title)}"><td>${ico(x.p)}</td><td>${esc(x.title)}</td><td>${x.reach==null?'n/a':fmt(x.reach)}</td><td>${fmt(x.e)}</td><td>${x.er==null?'n/a':pctS(Math.round(x.er*1000)/10)}</td><td><span style="color:#6ee7b7;font-weight:700">${x.pos}% positif</span></td></tr>`).join('');
 $$('#chPo tr.ck').forEach(tr=>tr.onclick=()=>ICC.modal(`<h2>${tr.dataset.t}</h2><p class="mt">Konten resmi · DEMO DATA</p><div class="dsec ai"><b>✦ Analisis AI</b><p>Konten informatif dengan visual peta dan waktu jelas mendapat engagement 2,1× rata-rata. Balasan didominasi ucapan terima kasih dan pertanyaan lanjutan soal rute.</p></div><div class="mact"><button class="mb y" onclick="document.getElementById('ovl').classList.remove('on')">Tutup</button></div>`,520));
 const m=Array.from({length:7},()=>Array(24).fill(0));r.forEach(c=>{const d=new Date(c.ts);m[(d.getDay()+6)%7][d.getHours()]++});heat($('#chHeat'),m)}

/* =================== TAB D: TRENDING & EARLY WARNING =================== */
function renderTr(r){const el=$('#p-tr');const ist=issueStats(r);if(!selIssue||!ist.find(i=>i.id===selIssue))selIssue=ist[0]?.id;
 // emerging keywords
 const words=w=>w.toLowerCase().replace(/[^a-z0-9\s%]/g,' ').split(/\s+/).filter(x=>x.length>3&&!['yang','kok','dong','tolong','sudah','banget','gak','tapi','jalan','lewat','sekarang','ini','itu','ada','mau','sampai','awal','kenapa','share','video','kondisi','beneran','katanya','bulan','depan','makin','parah','sumber','mending','lagi','arah','info','tol','untuk','dari','terus','juga','sama'].includes(x));
 const kw=(a)=>{const m={};a.forEach(c=>words(c.text).forEach(w=>m[w]=(m[w]||0)+1));return m};const k1=kw(DATA.filter(c=>c.ts>NOW-D&&F.pl.has(c.p))),k0=kw(DATA.filter(c=>c.ts<=NOW-D&&c.ts>NOW-8*D&&F.pl.has(c.p)));
 const em=Object.entries(k1).map(([w,v])=>[w,v,Math.round((v-(k0[w]||0)/7)/Math.max(3,(k0[w]||0)/7)*100)]).filter(x=>x[1]>=6).sort((a,b)=>b[2]-a[2]).slice(0,8);
 el.innerHTML=`<div class="s-g"><div class="s-c s12"><div class="s-ch"><h3>Peringatan dini isu</h3><div class="r">${['CRITICAL','HIGH','MEDIUM','LOW'].map(k=>`<span class="s-risk r-${k}">${k} ${ist.filter(i=>i.risk===k).length}</span>`).join('')}</div></div>
 <div style="display:grid;grid-template-columns:96px 1fr 120px 110px 150px 140px;gap:12px;font-size:11px;color:#8fa6c4;padding:0 13px 6px 17px"><span>Risiko</span><span>Isu</span><span>Percakapan</span><span>Pertumbuhan 24j</span><span>Sentimen</span><span>Status tindak lanjut</span></div>
 <div style="display:flex;flex-direction:column;gap:8px" id="trL">${ist.map(i=>`<div class="s-alert ${i.id===selIssue?'sel':''}" data-id="${i.id}" style="border-left-color:${RC[i.risk]}"><span class="s-risk r-${i.risk}">${i.risk}</span><div class="nm"><b>${i.n}</b><span>${Object.entries(i.pls).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([p])=>PL[p].n).join(', ')} · <span class="s-flag ${VER[i.ver][1]}" style="margin:0">${VER[i.ver][0]}</span></span></div><div class="mt"><b>${fmt(i.vol)}</b><span>${fmt(i.eng)} engagement</span></div><div class="mt"><b class="${i.growth>0?'dn':'up'}">${gf(i.growth)}</b><span>vs baseline 7 hari</span></div><div>${sbar(i.s)}</div><div style="font-size:11.5px;color:#c7d5e8">${i.act.st}</div></div>`).join('')||'<div class="s-empty">Tidak ada isu untuk filter ini</div>'}</div></div></div>
 <div class="s-g" id="trD"></div>
 <div class="s-g"><div class="s-c s6"><div class="s-ch"><h3>Kata kunci yang sedang naik</h3><div class="r">24 jam vs rata-rata 7 hari</div></div><div class="s-kw"><span style="color:#8fa6c4;font-size:11px">Kata kunci</span><span style="color:#8fa6c4;font-size:11px">24 jam</span><span style="color:#8fa6c4;font-size:11px">Naik</span>${em.map(([w,v,g])=>`<span style="cursor:pointer;color:#20A9EE" data-q="${esc(w)}">${esc(w)}</span><span>${v}</span><span class="dn">${gf(g)}</span>`).join('')}</div></div>
 <div class="s-c s6"><div class="s-ch"><h3>Potensi misinformasi &amp; klaim belum terverifikasi</h3></div>${ist.filter(i=>i.ver==='u').map(i=>`<div class="s-rec" style="border-color:#FF6473;background:#2a0f18"><b>⚠ ${i.n}</b><p class="mt" style="color:#fecdd3">${fmt(i.vol)} percakapan · ${Object.keys(i.pls).map(p=>PL[p].n).join(', ')}. Sistem <b>tidak</b> mengonfirmasi atau membantah klaim sebelum ada sumber resmi.</p><div class="s-acts"><button class="s-btn sm y" data-v="${i.id}">Minta verifikasi sumber resmi</button></div></div>`).join('')||'<p class="s-empty">Tidak ada klaim belum terverifikasi</p>'}
 <p class="s-note">Informasi terverifikasi dipisahkan dari klaim publik. Label: <span class="s-flag v">Fakta terverifikasi</span> <span class="s-flag u">Klaim belum terverifikasi</span> <span class="s-flag">Dalam verifikasi</span></p></div></div>`;
 $$('#trL .s-alert').forEach(a=>a.onclick=()=>{selIssue=a.dataset.id;renderTr(rows)});
 $$('[data-q]',el).forEach(s=>s.onclick=()=>{setFilter('q',s.dataset.q);$('#sTabs span[data-t="ov"]').click()});
 $$('[data-v]',el).forEach(b=>b.onclick=()=>verifyDlg(IS.find(i=>i.id===b.dataset.v)));
 const i=ist.find(x=>x.id===selIssue);if(!i)return;
 const B=buckets(i.all,7,'d');const v=Array(B.n).fill(0),ng=Array(B.n).fill(0);DATA.filter(c=>c.issue===i.id&&F.pl.has(c.p)).forEach(c=>{const k=B.at(c);if(k>=0&&k<B.n){v[k]++;if(c.s==='neg')ng[k]++}});const base=Array(B.n).fill(Math.round(v.slice(0,-1).reduce((a,b)=>a+b,0)/Math.max(1,B.n-1)));
 const samples=i.all.sort((a,b)=>b.eng-a.eng).slice(0,4);
 $('#trD').innerHTML=`<div class="s-c s7"><div class="s-ch"><h3>${i.n} <span class="s-risk r-${i.risk}" style="margin-left:6px">${i.risk}</span></h3><div class="r">peringatan ${new Date(i.ts).toLocaleString('id-ID',{dateStyle:'short',timeStyle:'short'})}</div></div>
 <div class="s-chart" id="trC"></div><div class="s-legend"><span><i style="background:#20A9EE"></i>Volume percakapan</span><span><i style="background:#FF6473"></i>Negatif</span><span><i style="background:#8fa6c4"></i>Baseline</span></div>
 <h4 style="font-size:13px;margin:14px 0 8px">Contoh percakapan pendukung</h4><ul class="s-why">${samples.map(c=>`<li data-id="${c.id}"><div class="tx">${ico(c.p)} ${sent(c.s)} “${esc(c.text)}”</div><div class="rs">${c.u} · ${fmt(c.eng)} engagement · keyakinan ${Math.round(c.conf*100)}%</div></li>`).join('')}</ul>
 ${i.act.before?`<h4 style="font-size:13px;margin:14px 0 8px">Dampak setelah aksi komunikasi</h4><div style="display:grid;grid-template-columns:110px 1fr;gap:8px;align-items:center;font-size:12px"><span>Sebelum respons</span>${sbar(i.act.before)}<span>Setelah respons</span>${sbar(i.act.after)}</div><p class="s-note">Negatif turun ${i.act.before.neg-i.act.after.neg} poin setelah update berkala terbit.</p>`:''}</div>
 <div class="s-c s5" style="display:flex;flex-direction:column;gap:12px"><div><div class="s-ch"><h3>Skor risiko ${i.score}/100</h3><div class="r">dihitung AI</div></div><div class="s-score">${i.parts.map(([l,v,mx])=>`<span>${l}</span><i><u style="width:${v/mx*100}%"></u></i><b>${Math.round(v)}/${mx}</b>`).join('')}</div><p class="s-note">Krisis tidak ditentukan dari persentase sentimen saja, tetapi dari volume, laju, engagement, konteks, dan keparahan.</p></div>
 <div><b style="font-size:13px">Potensi dampak</b><p style="font-size:12.8px;color:#d5e1f2;margin-top:4px">${i.impact}</p><p style="margin-top:6px"><span class="s-flag ${VER[i.ver][1]}" style="margin:0">${VER[i.ver][0]}</span></p></div>
 <div class="s-rec"><b style="font-size:13px">✦ Rekomendasi AI <span class="s-aib">A5</span></b><div class="kv"><span>Jenis tindakan</span><span>${i.rec.type}</span><span>Prioritas</span><span>${i.rec.pri}</span><span>Waktu respons</span><span>${i.rec.time}</span><span>Koordinasi</span><span>${i.rec.coord}</span></div><p style="font-size:12.5px;margin-top:8px;color:#e9ecff">${i.rec.txt}</p><p class="s-note">Didukung ${fmt(i.vol)} percakapan. Rekomendasi adalah bahan keputusan, bukan pernyataan resmi.</p></div>
 <div><b style="font-size:13px">Status: ${i.act.st}</b><div class="s-acts"><button class="s-btn y" id="aDraft">✎ Susun respons</button><button class="s-btn" id="aVer">Minta verifikasi unit</button><button class="s-btn" id="aMon">Pantau saja</button><button class="s-btn" id="aEsc">⤴ Eskalasi</button><button class="s-btn" id="aRep">📄 Laporan isu</button></div>${role==='viewer'?'<p class="s-note">Peran Viewer: aksi dinonaktifkan.</p>':''}</div></div>`;
 lineChart($('#trC'),B.lab,[{n:'Volume',c:'#20A9EE',v,area:true},{n:'Negatif',c:'#FF6473',v:ng},{n:'Baseline',c:'#8fa6c4',v:base,dash:1,w:1.5}],200);
 $$('#trD .s-why li').forEach(li=>li.onclick=()=>openConv(DATA.find(c=>c.id===li.dataset.id)));
 const is=IS.find(x=>x.id===i.id);const dis=!can('act');['aDraft','aVer','aMon','aEsc'].forEach(id=>$('#'+id).disabled=dis);
 $('#aDraft').onclick=()=>{ICC.modal(`<h2>Susun respons · ${is.n} <span class="aib">✦ Draf AI</span></h2><div class="fg"><label>Bentuk respons<select id="rT"><option>Balas komentar</option><option>Klarifikasi resmi</option><option>Informasi resmi</option><option>Konten media sosial</option></select></label><label>Kanal<select><option>X + Instagram + TikTok</option><option>Semua kanal</option><option>Hanya balasan komentar</option></select></label></div><label class="fw">Draf<textarea rows="5">${is.ver==='u'?'[CEK FAKTA] Beredar informasi tarif tol naik 30% bulan depan. Informasi tersebut sedang kami verifikasi ke pihak berwenang. Mohon merujuk hanya pada kanal resmi kami. Pembaruan akan kami sampaikan segera.':'[UPDATE] '+is.n+'. '+is.rec.txt.split('.')[0]+'. Informasi terkini akan kami sampaikan berkala.'}</textarea></label>${is.ver!=='v'?'<p class="mt" style="color:#fdba74">⚠ Fakta belum terverifikasi. Draf tidak memuat klaim operasional sebelum ada konfirmasi unit.</p>':''}<div class="mact"><button class="mb y" id="rGo">Kirim ke approval</button></div>`,600);$('#rGo').onclick=()=>{SocialDataService.action(is,'Draf respons menunggu approval');ICC.closeModal();toast('Draf respons dikirim ke approval','p');renderTr(rows)}};
 $('#aVer').onclick=()=>verifyDlg(is);
 $('#aMon').onclick=()=>{SocialDataService.action(is,'Dipantau tanpa respons publik');toast('Isu ditandai: pantau saja','b');renderTr(rows)};
 $('#aEsc').onclick=()=>{if(!can('approve')){log('Permintaan eskalasi',is.n+' menunggu persetujuan supervisor');is.act.st='Eskalasi menunggu persetujuan supervisor';toast('Eskalasi butuh persetujuan Supervisor, permintaan dikirim','y');renderTr(rows);return}SocialDataService.action(is,'Dieskalasi ke pimpinan');toast('⤴ Dieskalasi ke Kepala Divisi Corporate Communication','y');renderTr(rows)};
 $('#aRep').onclick=()=>genReport('isu',i)}
function verifyDlg(is){if(!can('act'))return toast('Peran Viewer tidak dapat meminta verifikasi','y');ICC.modal(`<h2>Minta verifikasi operasional</h2><p class="mt">${is.n} · sistem tidak mengonfirmasi fakta operasional tanpa sumber terverifikasi</p><div class="fg"><label>Unit tujuan<select id="vU"><option>${OPS}</option><option>Unit Transaksi & Gerbang Tol</option><option>Divisi Tarif & Regulasi</option><option>Unit Pemeliharaan Jalan</option></select></label><label>Batas waktu<select><option>30 menit</option><option>1 jam</option><option>Hari ini</option></select></label></div><label class="fw">Pertanyaan verifikasi (draf AI)<textarea rows="3">Mohon konfirmasi fakta terkait “${is.n}”: kondisi aktual, waktu, dan estimasi penanganan, sebagai dasar respons publik.</textarea></label><div class="mact"><button class="mb y" id="vGo">Kirim permintaan</button></div>`,560);
 $('#vGo').onclick=()=>{const u=$('#vU').value;SocialDataService.verify(is,u);ICC.closeModal();toast('Permintaan verifikasi terkirim ke '+u,'y');render(true);
  setTimeout(()=>{if(is.act.st.startsWith('Menunggu verifikasi')){is.ver='v';is.act.st='Terverifikasi oleh '+u+' · siap respons';log('Verifikasi diterima',is.n+' oleh '+u+' (simulasi)');toast('✓ '+u+' mengirim konfirmasi (simulasi)');render(true)}},6000)}}

/* =================== TAB E: LAPORAN =================== */
const RT={harian:['Laporan harian','24 jam',1],mingguan:['Laporan mingguan','7 hari',7],bulanan:['Laporan bulanan','30 hari',30],platform:['Perbandingan platform','7 hari',7],sentimen:['Laporan sentimen','7 hari',7],trending:['Isu trending','7 hari',7],negatif:['Percakapan negatif','7 hari',7],kinerja:['Kinerja komunikasi','30 hari',30]};
const REPS=[];
function renderRp(){const el=$('#p-rp');el.innerHTML=`<div class="s-g"><div class="s-c s8"><div class="s-ch"><h3>Buat laporan</h3><div class="r">pilih jenis laporan</div></div><div class="s-rt">${Object.entries(RT).map(([k,v])=>`<div data-r="${k}" class="${rptType===k?'on':''}"><b>${v[0]}</b><span>${v[1]}</span></div>`).join('')}</div>
 <div class="s-acts" style="margin-top:12px"><button class="s-btn y" id="rpGen">✦ Buat laporan dengan AI</button><span class="s-note" style="margin:0 0 0 6px;align-self:center">Isi laporan mengikuti filter platform &amp; kategori yang aktif</span></div></div>
 <div class="s-c s4 s-ai"><h3>✦ Insight manajemen <span class="s-aib">A4 + A5</span></h3><ul><li>Isu dengan risiko tertinggi: <b>${issueStats(rows)[0]?.n||'-'}</b>.</li><li>Respons berkala KM 47 menurunkan sentimen negatif ${IS[0].act.before.neg-IS[0].act.after.neg} poin.</li><li>Klaim tarif perlu klarifikasi setelah verifikasi resmi.</li><li>Pertahankan pola info preservasi diumumkan sejak pagi (sentimen positif naik).</li></ul></div></div>
 <div class="s-g"><div class="s-c s6"><div class="s-ch"><h3>Status tindak lanjut isu</h3></div><table class="s-tbl">${'<tr><th>Isu</th><th>Rekomendasi</th><th>Status</th></tr>'+IS.map(i=>`<tr><td>${i.n}</td><td style="font-size:11.5px;color:#c7d5e8">${i.rec.type}</td><td style="font-size:11.5px">${i.act.st}</td></tr>`).join('')}</table></div>
 <div class="s-c s6"><div class="s-ch"><h3>Riwayat laporan</h3></div>${REPS.length?`<ul class="s-hist" style="list-style:none">${REPS.map((x,i)=>`<li style="cursor:pointer" data-i="${i}"><span>📄</span><span>${x.t} · ${x.no}</span><span>${x.at}</span></li>`).join('')}</ul>`:'<p class="s-empty">Belum ada laporan dibuat pada sesi ini</p>'}</div></div>`;
 $$('.s-rt div',el).forEach(d=>d.onclick=()=>{rptType=d.dataset.r;$$('.s-rt div',el).forEach(x=>x.classList.toggle('on',x===d))});
 $('#rpGen').onclick=()=>genReport(rptType);$$('.s-hist li[data-i]',el).forEach(li=>li.onclick=()=>showReport(REPS[+li.dataset.i]))}
function genReport(type,issue){const days=issue?7:RT[type][2];const r=SocialDataService.query({...F,days,s:'',q:''});const s=cnt(r,'s'),tot=r.length||1,ist=issueStats(r);const pc=cnt(r,'p');
 const negC={};r.filter(c=>c.s==='neg').forEach(c=>{const k=c.issue?IS.find(i=>i.id===c.issue).n:CAT[c.cat];negC[k]=(negC[k]||0)+1});
 const title=issue?'Laporan Isu: '+issue.n:RT[type][0]+' Social Listening & Sentiment';const no='SL/'+(issue?'ISU':type.slice(0,3).toUpperCase())+'/2612/'+String(100+REPS.length+1);
 const body=`<p class="per">Periode: ${(()=>{const t=new Date(NOW),B=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],f=t.getDate()+' '+B[t.getMonth()]+' '+t.getFullYear();return days===1?f+' (24 jam)':days+' hari hingga '+f})()} · Platform: ${[...F.pl].map(p=>PL[p].n).join(', ')} · <b>DEMO DATA</b></p>
 <h4>1. Ringkasan eksekutif</h4><p>${issue?`Isu “${issue.n}” mencatat ${fmt(issue.vol)} percakapan dengan pertumbuhan ${gf(issue.growth)} dalam 24 jam dan risiko ${issue.risk}. ${issue.impact}`:`Tercatat ${fmt(r.length)} percakapan relevan. Sentimen negatif ${pctS(pct(s.neg||0,tot))}, didorong terutama oleh ${Object.entries(negC).sort((a,b)=>b[1]-a[1])[0]?.[0]||'-'}. ${ist.filter(i=>i.risk==='CRITICAL'||i.risk==='HIGH').length} isu berisiko tinggi memerlukan perhatian.`}</p>
 <h4>2. Total interaksi</h4><table class="rt"><tr><td>Total percakapan</td><td>${fmt(issue?issue.vol:r.length)}</td><td>Total engagement</td><td>${fmt((issue?issue.all:r).reduce((a,c)=>a+c.eng,0))}</td></tr></table>
 <h4>3. Distribusi sentimen</h4><table class="rt">${(()=>{const q=issue?issue.s:s,t=issue?issue.vol:tot;return `<tr><td>Positif</td><td>${pctS(pct(q.pos||0,t))}</td><td>Netral</td><td>${pctS(pct(q.neu||0,t))}</td></tr><tr><td>Negatif</td><td>${pctS(pct(q.neg||0,t))}</td><td>Tidak relevan</td><td>${pctS(pct(q.irr||0,t))}</td></tr>`})()}</table>
 <h4>4. Isu teratas</h4><table class="rt h"><tr><th>Isu</th><th>Percakapan</th><th>Pertumbuhan</th><th>Risiko</th></tr>${ist.slice(0,5).map(i=>`<tr><td>${i.n}</td><td>${fmt(i.vol)}</td><td>${gf(i.growth)}</td><td>${i.risk}</td></tr>`).join('')}</table>
 <h4>5. Penyebab utama sentimen negatif</h4><ul>${Object.entries(negC).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([k,v])=>`<li>${k}: ${fmt(v)} percakapan</li>`).join('')}</ul>
 <h4>6. Performa platform</h4><table class="rt h"><tr><th>Platform</th><th>Interaksi</th><th>% negatif</th></tr>${Object.entries(pc).sort((a,b)=>b[1]-a[1]).map(([p,v])=>`<tr><td>${PL[p].n}</td><td>${fmt(v)}</td><td>${pctS(pct(r.filter(c=>c.p===p&&c.s==='neg').length,v))}</td></tr>`).join('')}</table>
 <h4>7. Risiko yang muncul</h4><ul>${ist.filter(i=>i.risk!=='LOW').map(i=>`<li><b>${i.risk}</b> · ${i.n} (${VER[i.ver][0].toLowerCase()})</li>`).join('')||'<li>Tidak ada</li>'}</ul>
 <h4>8. Insight AI</h4><ul><li>Lonjakan percakapan berkorelasi dengan kejadian operasional; respons cepat menurunkan sentimen negatif.</li><li>Klaim belum terverifikasi menyebar paling cepat di TikTok.</li></ul>
 <h4>9. Rekomendasi tindakan komunikasi</h4><ul>${(issue?[issue]:ist.slice(0,3)).map(i=>`<li>${i.n}: ${i.rec.type} · prioritas ${i.rec.pri} · ${i.rec.time}</li>`).join('')}</ul>
 <h4>10. Status tindak lanjut</h4><ul>${(issue?[issue]:IS).map(i=>`<li>${i.n}: ${i.act.st}</li>`).join('')}</ul>
 <p class="per" style="margin-top:10px">Insight AI adalah bahan pendukung keputusan, bukan pernyataan resmi perusahaan.</p>`;
 const rep={t:title,no,at:hm(),body,r,issue};REPS.unshift(rep);log('Buat laporan',title+' '+no);showReport(rep);if(tab==='rp')renderRp()}
function showReport(rep){ICC.modal(`<div class="rep"><div class="rh"><div><b>${BRAND?'Corporate Communication Command Center':''}</b><span>${rep.t}</span></div><div class="rn">No. ${rep.no}<br>8 Desember 2026 · ${rep.at} WIB</div></div><div class="rbody">${rep.body}</div><div class="rsig"><div>Disusun oleh<br><b>Asisten AI · ✦</b><small>dibuat otomatis</small></div><div>Diperiksa &amp; disetujui<br><b>${ROLE[role]}</b><small>Corporate Communication</small></div></div></div>
 <div class="mact"><button class="mb" id="xPdf">⤓ PDF</button><button class="mb" id="xCsv">⧉ Salin CSV</button><button class="mb" id="xXls">⧉ Salin untuk Excel</button><button class="mb y" id="xSend">➤ Kirim ke pimpinan</button></div><p class="mt" style="text-align:right">Pratinjau ini tidak dapat mengunduh file; data disalin ke clipboard untuk ditempel ke Excel/CSV.</p>`,780);
 const tbl=(sep)=>['id,waktu,platform,jenis,kategori,sentimen,keyakinan,engagement,teks'.split(',').join(sep)].concat((rep.issue?rep.issue.all:rep.r).slice(0,500).map(c=>[c.id,new Date(c.ts).toISOString(),PL[c.p].n,c.typ,CAT[c.cat],SE[c.s][0],Math.round(c.conf*100)+'%',c.eng,'"'+c.text.replace(/"/g,'""')+'"'].join(sep))).join('\n');
 const cp=(t,l)=>{navigator.clipboard.writeText(t).then(()=>toast('⧉ '+l+' disalin ke clipboard')).catch(()=>{ICC.modal(`<h2>${l}</h2><textarea rows="14">${esc(t)}</textarea>`,780)});log('Ekspor laporan',rep.no+' · '+l)};
 $('#xCsv').onclick=()=>cp(tbl(','),'CSV');$('#xXls').onclick=()=>cp(tbl('\t'),'Data Excel (TSV)');
 $('#xPdf').onclick=()=>toast('Ekspor PDF tersedia di versi produksi (pratinjau membatasi unduhan)','b');
 $('#xSend').onclick=()=>{log('Kirim laporan',rep.no+' ke pimpinan');ICC.closeModal();toast('➤ '+rep.no+' terkirim ke pimpinan')}}

/* ---------- audit & API ---------- */
$('#sAudit').onclick=()=>ICC.drawer('Audit log · Social Listening',`<p class="mt">Mencatat koreksi klasifikasi, permintaan verifikasi, tindak lanjut, ekspor, dan perubahan peran.</p><ul class="s-hist" style="list-style:none;margin-top:10px">${AUDIT.map(a=>`<li style="flex-direction:column;gap:2px"><span><b style="display:inline">${a.a}</b> · ${a.r}</span><span style="margin:0;color:#c7d5e8">${esc(a.x)}</span><span style="margin:0">${a.t}</span></li>`).join('')||'<li>Belum ada aktivitas</li>'}</ul>`);
$('#sApi').onclick=()=>ICC.modal(`<h2>Titik integrasi backend &amp; API</h2><p class="mt">Prototipe memakai <b>SocialDataService</b> dengan DATA DEMO. Ganti tiap metode dengan endpoint produksi melalui API resmi berizin.</p>
<table class="rt h" style="margin-top:10px;background:#fff;border-radius:8px"><tr><th>Layanan</th><th>Endpoint rencana</th><th>Sumber</th></tr>
<tr><td>Ingest percakapan</td><td>POST /api/social/ingest</td><td>Instagram Graph API, X API v2, Threads API, TikTok Research/Business API, Facebook Graph API, YouTube Data API v3</td></tr>
<tr><td>Query percakapan</td><td>GET /api/social/conversations</td><td>Database internal</td></tr>
<tr><td>Klasifikasi &amp; sentimen</td><td>POST /api/ai/classify · /api/ai/sentiment</td><td>Agent A2, A3 (LLM)</td></tr>
<tr><td>Insight &amp; risiko</td><td>GET /api/ai/issues</td><td>Agent A4</td></tr>
<tr><td>Rekomendasi</td><td>GET /api/ai/recommendations</td><td>Agent A5</td></tr>
<tr><td>Koreksi manusia</td><td>POST /api/social/conversations/:id/classification</td><td>Audit trail</td></tr>
<tr><td>Verifikasi operasional</td><td>POST /api/verification-requests</td><td>${OPS} / unit terkait</td></tr>
<tr><td>Laporan</td><td>POST /api/reports</td><td>Ekspor PDF/XLSX/CSV di server</td></tr></table>
<p class="mt" style="margin-top:10px">Status saat ini: <b style="color:#FFC928">belum terhubung</b>. Semua angka adalah DEMO DATA.</p>`,760);

/* ---------- ingest simulation ---------- */
const NEW=[['x',null,'neg','Call center '+BRAND+' gak bisa dihubungi dari tadi, kecewa.','Keluhan aksesibilitas layanan pelanggan.','kecewa','cs'],['fb','I1','neg','Sudah 1 jam tertahan di Japek KM 45, petugas di mana?','Frustrasi kemacetan + kritik kehadiran petugas.','marah'],['th',null,'neg','DM ke '+HANDLE+' dari kemarin belum dibalas.','Keluhan kecepatan respons kanal resmi.','kecewa','rep'],['ig','I4','neg','Antrean GT Cikatama makin panjang, gardu tetap setengah buka.','Keluhan kapasitas gardu berulang.','marah'],['x','I1','neu','Lajur 3 di KM 47 sudah dibuka belum ya?','Pertanyaan kondisi terkini.','netral'],['tt','I3','neg','Tarif naik 30% itu hoaks atau beneran sih?','Pertanyaan verifikasi klaim, nada cemas.','cemas'],['ig','I1','pos','Terima kasih update-nya min, sangat membantu.','Apresiasi informasi resmi.','terima kasih'],['fb','I2','neg','GT Bekasi Timur masih error sampai sekarang.','Keluhan gangguan berulang.','kecewa']];
let ni=0;setInterval(()=>{if(!ingOn||$('#slv').hidden)return;const n=NEW[ni++%NEW.length];const is=n[1]&&IS.find(i=>i.id===n[1]);const c=mk(n[0],NOW,is?is.cat:n[6],n[2],n[3],n[4],n[5],[],n[1]);c.ts=NOW;c.ver=is?is.ver:null;c.fresh=true;delete c.resp;DATA.unshift(c);
 if(n[2]==='neg'&&tab==='ov'){const k=$('#ngCard');if(k){k.classList.remove('pulse');void k.offsetWidth;k.classList.add('pulse')}}
 $$('#sSteps .s-st').slice(0,6).forEach((s,i)=>setTimeout(()=>{s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')},i*180));
 $('#sIngT').textContent='Baru masuk: '+PL[n[0]].n+' · “'+n[3].slice(0,38)+'…” · DEMO';setTimeout(()=>render(true),1200)},12000);
const T0=Date.now();

/* ---------- render ---------- */
function render(keep){rows=SocialDataService.query(F);if(!keep){limit=40;ovPg=0}renderSteps(rows);$('#sAlertN').textContent=issueStats(rows).filter(i=>i.risk==='HIGH'||i.risk==='CRITICAL').length;
 ({ov:()=>renderOv(rows),se:()=>renderSe(rows),ch:()=>renderCh(rows),tr:()=>renderTr(rows),rp:()=>renderRp()})[tab]()}
window.SLrender=()=>render();
window.SLH={hbars,stack,donut,sbar,W};
window.SLsearch=q=>setFilter('q',q);
log('Modul dibuka','Social Listening & Sentiment (DEMO DATA)');
}
