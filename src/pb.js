{
/* Multichannel Publishing: one source -> T2 decision-ready gate -> per-channel standard outputs -> human review -> publish (simulated). DEMO. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CC='{{CC}}',ICC=window.ICC,BRAND='{{BRAND}}',HANDLE='{{HANDLE}}',OPS='{{OPS}}',APP='{{APP}}';
const INI=BRAND.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),HN=HANDLE.replace('@','');
const PII=/@\w{2,}|\b[A-Z][a-z]+ [A-Z]\.|\b08\d{7,}|\b\d{16}\b/;
const UK='belum diketahui',FF="'Plus Jakarta Sans',Arial,sans-serif";
const RUAS=['Jakarta–Cikampek', 'Jakarta–Cikampek II Selatan', 'Mohamed Bin Zayed (MBZ)', 'Jagorawi', 'JORR (Seksi E & W2S)', 'Cawang–Tomang–Pluit', 'Jakarta–Tangerang', 'Prof. Dr. Ir. Sedyatmo', 'Ulujami–Pondok Aren–Serpong', 'Kebon Jeruk–Ulujami', 'Kunciran–Serpong', 'Kunciran–Cengkareng', 'Serpong–Cinere', 'Bogor Ring Road', 'Cipularang', 'Padaleunyi', 'Palimanan–Kanci', 'Batang–Semarang', 'Semarang Seksi A, B, C', 'Semarang–Solo', 'Solo–Ngawi', 'Ngawi–Kertosono', 'Surabaya–Mojokerto', 'Surabaya–Gempol', 'Gempol–Pasuruan', 'Gempol–Pandaan', 'Pandaan–Malang', 'Solo–Yogyakarta (Kartasura–Prambanan)', 'Nusa Dua–Ngurah Rai–Benoa', 'Belawan–Medan–Tj. Morawa (Belmera)', 'Medan–Kualanamu–Tebing Tinggi', 'Balikpapan–Samarinda', 'Manado–Bitung'];
const RS={'Jakarta–Cikampek':'Japek','Jakarta–Cikampek II Selatan':'Japek II Selatan','Jakarta–Tangerang':'Janger','Cawang–Tomang–Pluit':'Dalkot','Surabaya–Gempol':'Surgem','Palimanan–Kanci':'Palikanci','Mohamed Bin Zayed (MBZ)':'MBZ','Nusa Dua–Ngurah Rai–Benoa':'Bali Mandara','Belawan–Medan–Tj. Morawa (Belmera)':'Belmera','Balikpapan–Samarinda':'Balsam','Manado–Bitung':'Mabit'};
const SRC=[[`${OPS} · pusat kendali`,1],['Pemeliharaan / kontraktor',1],['Patroli / petugas lapangan',1],['Siaran pers resmi',1],['Laporan pengguna (belum terverifikasi)',0],['Nota dinas anak usaha · menunggu verifikasi '+OPS,0],['Nota dinas anak usaha · diverifikasi '+OPS,1]];
const CAT={pres:{n:'Pekerjaan jalan / preservasi',c:'#FFC928',tag:'INFO PEKERJAAN JALAN',op:1,pk:'Jenis pekerjaan'},ins:{n:'Insiden / gangguan',c:'#FF6473',tag:'INFO GANGGUAN LALU LINTAS',op:1,pk:'Jenis kejadian'},rek:{n:'Rekayasa lalu lintas',c:'#FF9F43',tag:'INFO REKAYASA LALU LINTAS',op:1,pk:'Bentuk rekayasa'},lay:{n:'Info layanan',c:'#38BDF8',tag:'INFO LAYANAN',op:0,pk:'Pokok pesan'},klar:{n:'Klarifikasi',c:'#2DD4BF',tag:'KLARIFIKASI',op:0,pk:'Pokok klarifikasi'},maaf:{n:'Permohonan maaf',c:'#A78BFA',tag:'PERMOHONAN MAAF',op:0,pk:'Pokok pesan'},apr:{n:'Apresiasi',c:'#27D89A',tag:'TERIMA KASIH',op:0,pk:'Pokok pesan'}};
/* channel: name, chip, color, format note, caption max, caption title */
const CH={ig_story:['Instagram Story','IG','#dd2a7b','3 frame 9:16 · polling · stiker tautan',0,'Teks per frame'],ig_feed:['Instagram Feed','IG','#dd2a7b','poster 1:1 · caption lengkap',2200,'Caption'],x:['X','X','#000','≤ 280 karakter · fakta inti + tautan',280,'Post'],th:['Threads','@','#5b3fd6','utas · pembaruan berantai',500,'Post pembuka utas'],fb:['Facebook','f','#1877f2','post + gambar + tautan detail',5000,'Post'],tt:['TikTok','TT','#111','video vertikal 15 dtk · 3 scene',2200,'Caption video'],app:[APP,'AP','#1d6fd1','notifikasi bertarget + kartu beranda + halaman detail',160,'Teks notifikasi'],wa:['WhatsApp','WA','#25d366','pesan siap dibagikan',1024,'Pesan'],maps:['Google Maps & Waze','⌖','#34a853','feed terstruktur → peringatan di rute',0,'Feed CIFS (contoh)'],dms:['DMS / VMS','▦','#444','papan di jalan · 3 baris ≤ 20 karakter',0,'Pesan VMS']};
const chi=k=>`<span class="mi-chi" style="background:${CH[k][2]}">${CH[k][1]}</span>`;
const NOTE={ig_story:'Satu pesan per frame, teks besar. Polling mengukur rencana perjalanan.',tt:'Storyboard, bukan video jadi.',app:'Notifikasi hanya ke pengguna yang rute atau lokasinya dekat ruas kejadian. Kartu beranda hilang sendiri saat info lalu lintas normal terbit. Butuh API dari tim aplikasi; sebelum itu berjalan simulasi.',maps:'Dikirim sebagai data penutupan lajur lewat program kemitraan Waze for Cities; Google Maps ikut membaca data yang sama. Saat ini masih simulasi.',dms:'Memakai data yang sama dengan kanal digital.',th:'Pembaruan dibalas di utas yang sama.',fb:'Balas komentar dengan tautan yang sama.'};
const pad=n=>String(n).padStart(2,'0'),hm=d=>d?pad(d.getHours())+'.'+pad(d.getMinutes()):'—',loc=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const pd=s=>s?new Date(s):null,HR=['Min','Sen','Sel','Rab','Kam','Jum','Sab'],BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
const fd=s=>{const d=pd(s);return d?`${HR[d.getDay()]} ${d.getDate()} ${BL[d.getMonth()]} ${hm(d)}`:''};
const ago=m=>new Date(Date.now()-m*60000),at=(dd,h,m=0)=>{const d=new Date();d.setDate(d.getDate()+dd);d.setHours(h,m,0,0);return d};
const upNow=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
let E=[
 {id:'JPK-1209',cat:'pres',st:'Rencana',ruas:'Jakarta–Cikampek',km:'39+000',arah:'Cikampek',nl:'4',cl:'2',mu:loc(at(1,22)),se:loc(at(2,5)),pk:'Rekonstruksi perkerasan',es:'+10–15 mnt pukul 22.00–24.00',sa:'Berangkat sebelum 22.00 · Alternatif Jalan Layang MBZ (gol. I)',src:0,up:'',t0:ago(55),t1:ago(32)},
 {id:'JGR-1211',cat:'pres',st:'Rencana',ruas:'Jakarta–Tangerang',km:'26+400 s.d. 26+500',arah:'Jakarta',nl:'3',cl:'2',mu:loc(at(3,22)),se:loc(at(6,6)),pk:'Rekonstruksi rigid',es:'',sa:'',src:1,up:'',t0:ago(150),t1:ago(95)},
 {id:'JPK-1210',cat:'pres',st:'Rencana',ruas:'Jakarta–Cikampek',km:'52+905',arah:'Jakarta',nl:'4',cl:'',mu:'',se:'',pk:'Overlay perkerasan',es:'',sa:'',src:1,up:'',t0:ago(30),t1:ago(12)},
 {id:'JGW-0812',cat:'ins',st:'Berjalan',ruas:'Jagorawi',km:'12+200',arah:'Bogor',nl:'3',cl:'1',mu:loc(ago(25)),se:'',pk:'Kendaraan mogok, evakuasi oleh petugas',es:'',sa:'Kurangi kecepatan · Ikuti arahan petugas',src:2,up:'',t0:ago(25),t1:ago(18)},
 {id:'JPK-1208',cat:'rek',st:'Berjalan',ruas:'Jakarta–Cikampek',km:'47+000 s.d. 61+000',arah:'Cikampek',nl:'4',cl:'',mu:loc(at(0,15)),se:loc(at(0,21)),pk:'Contraflow situasional',es:'',sa:'Ikuti rambu & arahan petugas',src:0,up:'',t0:ago(200),t1:ago(185),t2:ago(176),t3:ago(168)}];
E.forEach((e,i)=>{e.up=e.up||pad(e.t1.getHours())+':'+pad(e.t1.getMinutes());e.ver=1});
const O={},LOG=[];window.PBlog=LOG;
const log=(a,d)=>LOG.unshift({t:new Date(),a,d});window.PBaudit=log;
let S={eid:'JPK-1209',ch:'ig_story',fr:0},bound=false;
const cur=()=>E.find(e=>e.id===S.eid);
const chans=e=>Object.keys(CH).filter(k=>CAT[e.cat].op||!['maps','dms'].includes(k));
const oc=(e,k)=>((O[e.id]=O[e.id]||{})[k]=O[e.id][k]||{cap:'',ed:false,rev:false,pub:null});

/* ---------- text helpers ---------- */
const short=e=>RS[e.ruas]||e.ruas,km1=e=>(e.km||'').split(' ')[0],kmN=e=>((e.km||'').match(/\d+/)||[''])[0];
const lajur=e=>!e.cl?'':/^\d/.test(e.cl)?`Lajur ${e.cl} dari ${e.nl} ditutup`:`${e.cl.charAt(0).toUpperCase()+e.cl.slice(1)} ditutup`;
const jadwal=e=>e.mu&&e.se?`${fd(e.mu)} – ${fd(e.se)} WIB`:e.mu?`Mulai ${fd(e.mu)} WIB`:'';
const HRL=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const kapan=e=>{const d=pd(e.mu);if(!d)return '';const n=new Date();n.setHours(0,0,0,0);const x=new Date(d);x.setHours(0,0,0,0);const dd=Math.round((x-n)/864e5);const w=dd===0?'hari ini':dd===1?'besok':dd===-1?'kemarin':HRL[d.getDay()];const h=d.getHours();return w+(h>=18?' malam':h<10?' pagi':'')};
const srcN=e=>SRC[e.src][0],ver=e=>!!SRC[e.src][1],lc=s=>s?s.charAt(0).toLowerCase()+s.slice(1):s;
const sar=e=>(e.sa||'').split(/\s*·\s*/).filter(Boolean);
/* ---------- T2 gate ---------- */
function gate(e){const C=CAT[e.cat],G=[];const f=(g,l,v,req,miss)=>G.push({g,l,v,ok:!!v,req,miss});
 if(C.op){f('FAKTA WAJIB','Lokasi (KM)',e.km&&'KM '+e.km,1);f('FAKTA WAJIB','Arah',e.arah,1);f('FAKTA WAJIB','Lajur',lajur(e),e.cat!=='rek','tidak ada penutupan lajur');f('FAKTA WAJIB','Jadwal',e.cat==='ins'?(e.mu&&'Mulai '+fd(e.mu)+(e.se?' – '+fd(e.se):' · selesai: '+UK)):(e.mu&&e.se&&jadwal(e)),1);f('FAKTA WAJIB','Status',e.st,1);f('FAKTA WAJIB',C.pk,e.pk,1);
  f('TAMBAHAN','Estimasi dampak',e.es,0,UK);f('TAMBAHAN','Saran',e.sa,0,'belum ada')}
 else{f('PESAN WAJIB',C.pk,e.pk,1);f('PESAN WAJIB','Lokasi',e.km?'Tol '+e.ruas+' KM '+e.km:e.ruas&&'Tol '+e.ruas,0,'tidak dicantumkan');f('PESAN WAJIB','Pesan / tindak lanjut',e.sa,0,'—')}
 f('KREDIBILITAS','Sumber resmi',ver(e)&&srcN(e),1);f('KREDIBILITAS','Jam update',e.up&&e.up.replace(':','.')+' WIB',1);G.push({g:'KREDIBILITAS',l:'Tautan detail',v:`${APP} › Traffic Info`,ok:true,req:0});
 const req=G.filter(x=>x.req),pass=req.every(x=>x.ok);return{G,pass,pct:Math.round(G.filter(x=>x.ok).length/G.length*100),miss:req.filter(x=>!x.ok).map(x=>x.l)}}
/* ---------- captions ---------- */
function caption(e,k){const C=CAT[e.cat],up=e.up.replace(':','.'),es=e.es||UK;
 if(!C.op){const L=e.km?`Tol ${e.ruas} KM ${e.km}`:e.ruas?`Tol ${e.ruas}`:'';const b=`${e.pk}.${e.sa?' '+e.sa+(/[.!?]$/.test(e.sa)?'':'.'):''}`;
  return {x:fit(`[${C.tag}] ${b}${L?' ('+L+')':''} Diperbarui ${up} WIB.`,`Info: ${APP}`,280),th:`${b}${L?'\n📍 '+L:''}\n\nDiperbarui ${up} WIB · info resmi ${BRAND}`,fb:`${C.tag}\n\n${b}${L?'\n📍 '+L:''}\n\nInfo resmi ${BRAND} · ${APP}\nDiperbarui ${up} WIB`,ig_feed:`${C.tag} | ${e.pk}\n\n${e.sa||''}${L?'\n📍 '+L:''}\n🕒 Diperbarui ${up} WIB\n\nInfo resmi: ${HANDLE} · ${APP}\n#InfoTol`,ig_story:`Frame 1 · ${C.tag}: ${e.pk}\nFrame 2 · ${e.sa||'—'}\nFrame 3 · Stiker tautan: info lengkap di ${APP}`,tt:`${e.pk}. Info resmi ${BRAND}, detail di ${APP}. #InfoTol`,app:`${e.pk}`.slice(0,158),wa:`*${C.tag} · ${BRAND.toUpperCase()}*\n${b}${L?'\n📍 '+L:''}\n_Diperbarui ${up} WIB_`}[k]||''}
 const base=`Tol ${short(e)} arah ${e.arah} KM ${e.km}`,lj=lajur(e),jd=jadwal(e);
 switch(k){
 case 'x':return fit(`${C.tag} · ${base}: ${lj?lc(lj)+' ':''}${jd}.`.replace(' .','.'),[`Diperbarui ${up} WIB.`,`Detail & CCTV: ${APP} › Traffic Info.`,`Estimasi: ${es}.`,`Status: ${e.st}.`],280);
 case 'th':return `${(kapan(e)||'Segera').replace(/^./,c=>c.toUpperCase())} ada ${lc(e.pk)} di Tol ${e.ruas} arah ${e.arah} KM ${e.km}. ${lj?lj+' ':''}${jd}.${e.sa?' Saran: '+lc(e.sa)+'.':''}\n\nStatus: ${e.st} · estimasi ${es}. Pembaruan berikutnya kami sampaikan di utas ini. Diperbarui ${up} WIB.`;
 case 'fb':return `${C.tag} — Tol ${e.ruas} KM ${e.km} arah ${e.arah}\n\n• ${C.pk}: ${e.pk}\n• Lajur: ${lj||'tidak ada penutupan lajur'}\n• Jadwal: ${jd}\n• Status: ${e.st}\n• Estimasi: ${es}\n• Saran: ${e.sa||'belum ada saran'}\n\nPantau CCTV & rute alternatif langsung di aplikasi ${APP} › Traffic Info\nDiperbarui ${up} WIB · sumber resmi ${BRAND}`;
 case 'ig_feed':return `🚧 ${C.tag} | ${e.pk}\n\n📍 Tol ${e.ruas} · KM ${e.km} · arah ${e.arah}\n${lj?'⛔ '+lj+'\n':''}🕒 ${jd}\n📌 Status: ${e.st} · Estimasi: ${es}\n${e.sa?'💡 '+e.sa+'\n':''}\nPantau CCTV & rute alternatif langsung di aplikasi ${APP} (tautan di bio)\nDiperbarui ${up} WIB\n\n#InfoTol #${short(e).replace(/\W/g,'')}`;
 case 'ig_story':return `Frame 1 · Peringatan: Melintas Tol ${short(e)} ${kapan(e)}? KM ${e.km} arah ${e.arah}. ${lj}. ${jd}.\nFrame 2 · Dampak: ${lj||'tanpa penutupan lajur'}. Estimasi ${es}. Polling: “Kapan Anda melintas?”\nFrame 3 · Tindakan: ${sar(e).join('; ')||'belum ada saran'}. Stiker tautan: CCTV & detail di ${APP}. Diperbarui ${up} WIB.`;
 case 'tt':return `Lewat Tol ${short(e)} ${kapan(e)}? KM ${e.km} arah ${e.arah}, ${lc(lj)||lc(e.pk)}. ${jd}. Detail & CCTV di ${APP}. #InfoTol #${short(e).replace(/\W/g,'')}`;
 case 'app':return fit(`Rute Anda melewati ${lc(e.pk)} di KM ${km1(e)} arah ${e.arah}: ${lc(lj)||e.st.toLowerCase()} mulai ${hm(pd(e.mu))}.`,[e.sa?sar(e)[0]+'.':''],160);
 case 'wa':return `*INFO RESMI ${BRAND.toUpperCase()}*\n*${e.pk} · Tol ${e.ruas}*\n📍 KM ${e.km} · arah ${e.arah}\n${lj?'⛔ '+lj+'\n':''}🕒 ${jd}\nStatus: ${e.st} · Estimasi: ${es}\n${e.sa?'Saran: '+e.sa+'\n':''}Pantau CCTV & rute alternatif langsung di aplikasi ${APP} › Traffic Info\n_Diperbarui ${up} WIB · sumber resmi_`;
 case 'maps':{const lanes=/^\d/.test(e.cl)?e.cl.split(/\D+/).filter(Boolean).map(n=>({order:+n,type:'LANE',status:'CLOSED'})):[];const iso=s=>s?s+':00+07:00':null;return JSON.stringify({incidents:[{id:e.id+'-01',type:'HAZARD',subtype:lanes.length?'HAZARD_ON_ROAD_LANE_CLOSED':'HAZARD_ON_ROAD',location:{street:'Tol '+e.ruas,direction:'ONE_DIRECTION',polyline:`<koordinat KM ${e.km} arah ${e.arah}>`},starttime:iso(e.mu),endtime:iso(e.se),lanes,description:`${e.pk} · info resmi ${BRAND}`,source:{reference:BRAND,name:'feed resmi (konsep)'}}]},null,2)}
 case 'dms':return dms(e).join('\n')}}
function fit(core,extra,max){if(typeof extra==='string')extra=[extra];let t=core;for(const x of extra){if(x&&(t+' '+x).length<=max)t+=' '+x}if(t.length>max)t=t.slice(0,max-1).replace(/\s\S*$/,'')+'…';return t}
function dms(e){const C=CAT[e.cat];const l1=e.cat==='ins'?'GANGGUAN KM '+kmN(e):e.cat==='rek'?'CONTRAFLOW KM '+kmN(e):'PERBAIKAN KM '+kmN(e);const l2=/^\d/.test(e.cl)?'LAJUR '+e.cl+' DITUTUP':e.cl?(e.cl+' ditutup').toUpperCase():'ARAH '+(e.arah||'').toUpperCase();const l3=e.mu&&e.se?hm(pd(e.mu))+'-'+hm(pd(e.se))+' WIB':'HATI-HATI';return [l1,l2,l3]}
/* ---------- checks per channel (auto fact-check) ---------- */
function checks(e,k){const o=oc(e,k),t=o.cap||'',C=CAT[e.cat],R=[];const mx=CH[k][4];
 if(C.op){const need=k==='dms'?[['KM',kmN(e)]]:[['KM',km1(e)],['arah',e.arah]];if(e.mu&&!['maps','dms'].includes(k))need.push(['jam mulai',hm(pd(e.mu))]);if(k==='maps'&&e.mu)need.push(['jam mulai',e.mu]);const bad=need.filter(([,v])=>v&&!t.includes(v));R.push([!bad.length,'Fakta cocok dengan sumber (KM, arah, jam)','Fakta tidak cocok/hilang: '+bad.map(x=>x[0]).join(', ')])}
 else R.push([t.includes((e.pk||'').slice(0,18)),'Pokok pesan cocok dengan sumber','Pokok pesan berbeda dari sumber']);
 if(!['maps','dms'].includes(k))R.push([!PII.test(t.replace(new RegExp(HANDLE,'g'),'')),'Tanpa data pribadi','Terdeteksi data pribadi (nama/akun/nomor)']);
 if(mx)R.push([t.length<=mx,`${t.length}/${mx} karakter`,`Melebihi ${mx} karakter (${t.length})`]);
 if(k==='dms'){const L=t.split('\n');R.push([L.length<=3&&L.every(l=>l.length<=20),'3 baris · ≤ 20 karakter per baris','Pesan VMS maks. 3 baris, ≤ 20 karakter per baris'])}
 if(['x','fb','ig_feed','wa','th'].includes(k))R.push([/Diperbarui \d/.test(t),'Jam pembaruan tercantum','Jam pembaruan wajib tercantum']);
 if(['x','fb','ig_feed','wa'].includes(k)&&C.op)R.push([t.includes(APP),'Tautan detail '+APP+' tercantum','Tautan detail ke '+APP+' wajib tercantum']);
 return R}
const okCh=(e,k)=>checks(e,k).every(c=>c[0]);

/* ---------- SVG artwork ---------- */
const tx=(x,y,t,s=28,f='#fff',w=600,a='start')=>`<text x="${x}" y="${Math.round(y)}" font-size="${s}" fill="${f}" font-weight="${w}" text-anchor="${a}" font-family="${FF}">${esc(t)}</text>`;
const wrap=(t,m)=>{const a=[];let l='';for(const w of String(t||'').split(/\s+/)){if(l&&(l+' '+w).length>m){a.push(l);l=w}else l+=(l?' ':'')+w}if(l)a.push(l);return a};
const ml=(x,y,t,m,s,f,w,max=3,a='start')=>{let L=wrap(t,m);if(L.length>max){L=L.slice(0,max);L[max-1]=L[max-1].replace(/\s*\S*$/,'')+'…'}return{s:L.map((l,i)=>tx(x,y+i*s*1.18,l,s,f,w,a)).join(''),h:L.length*s*1.18}};
const svg=(W,H,b,l)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(l)}">${b}</svg>`;
const bg=(W,H,c)=>`<rect width="${W}" height="${H}" fill="#0B2A5C"/><path d="M${W*.66} 0H${W}V${H}H${W*.32}Z" fill="#06162D" opacity=".5"/><path d="M${W*.92} -60L${W*.56} ${H+60}" stroke="#fff" stroke-width="7" stroke-dasharray="44 38" opacity=".12"/><rect y="${H-16}" width="${W}" height="16" fill="${c}"/>`;
const head=(W,e,y=48,s=1)=>`${(window.ICC_LOGOS&&ICC_LOGOS.wordDark)?`<image href="${ICC_LOGOS.wordDark}" x="${55*s}" y="${y-4*s}" width="${270*s}" height="${70*s}" preserveAspectRatio="xMinYMid meet"/>${tx(55*s,y+86*s,'INFO RESMI · '+HANDLE,18*s,'#c4d8ed',500)}`:`<rect x="${55*s}" y="${y}" width="${72*s}" height="${72*s}" rx="${18*s}" fill="#FFC928"/>${tx(91*s,y+47*s,INI,32*s,'#0B2A5C',800,'middle')}${tx(145*s,y+30*s,BRAND.toUpperCase(),25*s,'#fff',800)}${tx(145*s,y+58*s,'INFO RESMI · '+HANDLE,18*s,'#c4d8ed',500)}`}<rect x="${W-55*s-280*s}" y="${y+10*s}" width="${280*s}" height="${52*s}" rx="${26*s}" fill="#FFC928"/>${tx(W-55*s-140*s,y+44*s,'Diperbarui '+e.up.replace(':','.')+' WIB',21*s,'#0B2A5C',800,'middle')}`;
const tag=(x,y,c,t,s=1)=>`<rect x="${x}" y="${y}" width="${(t.length*15.5+52)*s}" height="${50*s}" rx="${25*s}" fill="${c}"/>${tx(x+26*s,y+34*s,t,22*s,'#06162D',800)}`;
const row=(x,y,l,v,m=40,s=30)=>{const r=ml(x,y+34,v,m,s,'#0B2A5C',800,2);return{s:tx(x,y,l,19,'#667b92',700)+r.s,h:r.h+40}};
function artFeed(e,W=1080,H=1080){const C=CAT[e.cat];let b=bg(W,H,C.c)+head(W,e)+tag(55,160,C.c,C.tag),y=280;
 if(!C.op){const a=ml(55,y,e.pk,24,62,'#fff',800,4);b+=a.s;y+=a.h+30;b+=`<rect x="55" y="${y}" width="970" height="${H-y-190}" rx="26" fill="#fff"/>`+ml(90,y+64,e.sa||'—',46,34,'#0B2A5C',700,6).s+(e.ruas?tx(90,H-215,'📍 Tol '+e.ruas+(e.km?' KM '+e.km:''),26,'#1656ad',700):'')}
 else{const a=ml(55,y,e.pk+' · Tol '+e.ruas,30,50,'#fff',800,2);b+=a.s;y+=a.h+40;b+=tx(55,y+40,'KM '+e.km,kmFit('KM '+e.km,88,960),'#FFC928',900);y+=70;b+=tx(55,y+40,'ARAH '+(e.arah||'').toUpperCase(),30,'#fff',700);y+=80;
  b+=`<rect x="55" y="${y}" width="970" height="${H-y-170}" rx="26" fill="#fff"/>`;let yy=y+48;for(const[l,v]of[['LAJUR',lajur(e)||'Tidak ada penutupan lajur'],['JADWAL',jadwal(e)||UK],['STATUS · ESTIMASI',e.st+' · '+(e.es||'estimasi '+UK)]]){const r=row(90,yy,l,v,52,29);b+=r.s;yy+=r.h+8}}
 b+=tx(55,H-100,'Detail & CCTV: '+APP+' › Traffic Info',28,'#FFC928',800)+tx(55,H-58,'Sumber: '+srcN(e)+' · contoh tampilan',18,'#c4d8ed',500);return svg(W,H,b,'Poster '+C.n)}
function artLand(e){const W=1080,H=608,C=CAT[e.cat];let b=bg(W,H,C.c)+head(W,e,34,.85)+tag(55,120,C.c,C.tag,.85);
 if(!C.op){b+=ml(55,230,e.pk,36,46,'#fff',800,3).s+ml(55,420,e.sa||'',60,26,'#d6e2f3',600,3).s}
 else{b+=ml(55,222,e.pk+' · Tol '+short(e),44,40,'#fff',800,1).s+tx(55,290,'KM '+e.km+'  ·  arah '+e.arah,kmFit('KM '+e.km+'  ·  arah '+e.arah,44,960),'#FFC928',900);
  b+=`<rect x="55" y="320" width="970" height="190" rx="22" fill="#fff"/>`;const c1=row(85,362,'LAJUR',lajur(e)||'Tidak ada penutupan',30,26),c2=row(85,362+c1.h,'STATUS',e.st,30,26),c3=row(560,362,'JADWAL',jadwal(e),30,26),c4=row(560,362+c3.h,'ESTIMASI',e.es||UK,30,26);b+=c1.s+c2.s+c3.s+c4.s}
 b+=tx(55,560,'Detail & CCTV: '+APP+' › Traffic Info',24,'#FFC928',800)+tx(W-55,560,'contoh tampilan',16,'#c4d8ed',500,'end');return svg(W,H,b,'Kartu '+C.n)}
function artStory(e,f){const W=1080,H=1920,C=CAT[e.cat];let b=bg(W,H,C.c)+head(W,e,262);const y0=400;
 if(!C.op){b+=tag(55,y0,C.c,C.tag);if(f===0)b+=ml(55,y0+170,e.pk,18,88,'#fff',900,6).s;else if(f===1)b+=`<rect x="55" y="${y0+110}" width="970" height="760" rx="32" fill="#fff"/>`+ml(95,y0+200,e.sa||e.pk,34,48,'#0B2A5C',800,9).s;else b+=ml(55,y0+170,'Info lengkap & pembaruan',20,80,'#fff',900,3).s+`<rect x="190" y="1300" width="700" height="96" rx="48" fill="#fff"/>`+tx(540,1362,'↗ Detail di '+APP,38,'#0B2A5C',800,'middle');return svg(W,H,b,'Story frame '+(f+1))}
 if(f===0){b+=tag(55,y0,C.c,C.tag);const q=ml(55,y0+150,`Melintas Tol ${short(e)} ${kapan(e)}?`,17,86,'#fff',900,3);b+=q.s;let y=y0+150+q.h+30;b+=`<rect x="55" y="${y}" width="970" height="${1560-y}" rx="34" fill="#fff"/>`;y+=110;b+=tx(95,y,'KM '+e.km,kmFit('KM '+e.km,104,880),'#1656ad',900);y+=78;b+=tx(95,y,'Arah '+e.arah,44,'#0B2A5C',800);y+=70;if(lajur(e)){b+=tx(95,y,lajur(e),40,'#D93A48',800);y+=66}b+=ml(95,y,jadwal(e)||UK,34,38,'#0B2A5C',700,3).s;b+=tx(95,1520,'Diperbarui '+e.up.replace(':','.')+' WIB · sumber resmi',26,'#667b92',600)+tx(1025,1640,'Ketuk ›',34,'#FFC928',800,'end')}
 else if(f===1){b+=tx(55,y0+60,'Dampak di lokasi',70,'#fff',900)+tx(55,y0+130,'Arah '+e.arah+' ↑   (lajur 1 = paling kiri)',30,'#c4d8ed',600);const n=+e.nl||3,cl=/^\d/.test(e.cl)?e.cl.split(/\D+/).map(Number):[],w=(970-(n-1)*16)/n;for(let i=0;i<n;i++){const x=55+i*(w+16),c=cl.includes(i+1);b+=`<rect x="${x}" y="${y0+190}" width="${w}" height="440" rx="18" fill="${c?'#D93A48':'#1f4a80'}" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>`+tx(x+w/2,y0+260,String(i+1),56,'#fff',900,'middle')+tx(x+w/2,y0+580,c?'TUTUP':'buka',c?36:30,'#fff',c?900:600,'middle')}
  if(!cl.length&&e.cl)b+=tx(55,y0+680,(e.cl+' ditutup'),34,'#FF9AA4',800);b+=ml(55,y0+740,'Estimasi '+(e.es||UK),34,40,'#fff',800,2).s;const t=hm(pd(e.mu));b+=`<rect x="125" y="1260" width="830" height="250" rx="30" fill="#fff"/>`+tx(540,1325,'KAPAN ANDA MELINTAS?',34,'#0B2A5C',900,'middle')+`<rect x="165" y="1370" width="360" height="96" rx="22" fill="#eef3fa"/><rect x="555" y="1370" width="360" height="96" rx="22" fill="#eef3fa"/>`+tx(345,1430,'Sebelum '+t,32,'#1656ad',800,'middle')+tx(735,1430,'Setelah '+t,32,'#1656ad',800,'middle')}
 else{b+=tx(55,y0+60,'Saran sebelum berangkat',62,'#fff',900);const L=[...sar(e),'Ikuti rambu & arahan petugas'].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);let y=y0+170;L.forEach((s,i)=>{b+=`<circle cx="100" cy="${y+10}" r="34" fill="${C.c}"/>`+tx(100,y+24,String(i+1),36,'#06162D',900,'middle');const r=ml(160,y+22,s,30,40,'#fff',700,3);b+=r.s;y+=Math.max(110,r.h+50)});
  b+=`<rect x="140" y="1300" width="800" height="100" rx="50" fill="#fff"/>`+tx(540,1365,'↗ CCTV & detail di '+APP,36,'#0B2A5C',800,'middle')+tx(540,1470,'Diperbarui '+e.up.replace(':','.')+' WIB · cek lagi sebelum berangkat',26,'#c4d8ed',600,'middle')}
 return svg(W,H,b,'Story frame '+(f+1))}
/* ukuran huruf KM menyesuaikan lebar poster supaya tidak terpotong */
const kmFit=(t,mx,w)=>Math.max(30,Math.min(mx,Math.floor(w/(String(t).length*0.62))));
function artTT(e,f){const W=1080,H=1920,C=CAT[e.cat];const L=!C.op?[[C.tag,e.pk],[e.sa||e.pk,''],['INFO RESMI',HANDLE]][f]:[[`LEWAT ${short(e).toUpperCase()}`,(kapan(e)||'').toUpperCase()+'?'],['KM '+km1(e),lajur(e)?lajur(e).replace(/ dari \d+/,''):e.pk],['DETAIL & CCTV','DI '+APP.toUpperCase()]][f];
 let b=`<rect width="${W}" height="${H}" fill="#06162D"/><path d="M200 1920L470 0H610L880 1920Z" fill="#1b3150"/><path d="M540 0V1920" stroke="#fff" stroke-width="10" stroke-dasharray="70 60" opacity=".35"/>`;
 const a=ml(540,760,L[0],14,96,'#06162D',900,3,'middle');b+=`<rect x="90" y="${670}" width="900" height="${a.h+60}" rx="20" fill="${C.c}"/>`+a.s;if(L[1]){const c=ml(540,760+a.h+110,L[1],22,64,'#fff',800,3,'middle');b+=c.s}
 if(f===1&&C.op)b+=ml(540,1300,jadwal(e),30,44,'#FFC928',800,2,'middle').s;b+=tx(540,1560,'@'+HN+' · info resmi · contoh',30,'#c4d8ed',600,'middle');return svg(W,H,b,'TikTok scene '+(f+1))}
function artDms(e){const L=(oc(e,'dms').cap||dms(e).join('\n')).split('\n').slice(0,3);let b=`<rect width="1080" height="320" rx="18" fill="#05090b"/><rect x="16" y="16" width="1048" height="288" rx="10" fill="#0d1416" stroke="#3a474d" stroke-width="4"/>`;L.forEach((l,i)=>b+=tx(540,100+i*84,l.toUpperCase(),56,i===2?'#7CF08F':'#FFD43B',800,'middle').replace(FF,"'Courier New',monospace"));return svg(1080,320,b,'Pesan VMS')}
/* Gaya korporat (poster kampanye/apresiasi): latar terang, judul serif di tengah, pita kuning, area foto, strip kontak di bawah. */
const SER="Georgia,'Times New Roman',serif";
const txs=(x,y,t,s,f,w,a='middle')=>`<text x="${x}" y="${Math.round(y)}" font-size="${s}" fill="${f}" font-weight="${w}" text-anchor="${a}" font-family="${SER}">${esc(t)}</text>`;
const LG=()=>window.ICC_LOGOS||null;let KID=0;
function korTop(W,s=1,o=0){const L=LG();let b='';
 if(L&&L.mitra)b+=`<image href="${L.mitra}" x="${48*s}" y="${44*s+o}" width="${230*s}" height="${58*s}" preserveAspectRatio="xMinYMid meet"/>`;
 if(L&&L.word)b+=`<image href="${L.word}" x="${W-48*s-247*s}" y="${40*s+o}" width="${247*s}" height="${64*s}" preserveAspectRatio="xMaxYMid meet"/>`;
 else if(L&&L.brand)b+=`<image href="${L.brand}" x="${W-48*s-64*s}" y="${40*s+o}" width="${64*s}" height="${64*s}"/>`+tx(W-48*s-76*s,82*s+o,BRAND.replace(/\s+/g,'').toUpperCase(),30*s,'#0B2A5C',900,'end');
 else b+=`<circle cx="${W-48*s-32*s}" cy="${72*s+o}" r="${32*s}" fill="#0B2A5C"/>`+tx(W-48*s-32*s,84*s+o,INI,28*s,'#FFC928',900,'middle')+tx(W-48*s-76*s,82*s+o,BRAND.toUpperCase(),28*s,'#0B2A5C',900,'end');
 return b}
const korBg=(W,H,u)=>`<defs><linearGradient id="kg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eef4fb"/><stop offset="1" stop-color="#dbe7f5"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#kg${u})"/><circle cx="${W*.12}" cy="${H*.62}" r="${W*.28}" fill="#cfe0f3" opacity=".45"/><circle cx="${W*.9}" cy="${H*.48}" r="${W*.22}" fill="#fff3c4" opacity=".55"/>`;
const pill=(cx,y,t,s=30)=>{const w=t.length*s*.52+70;return`<rect x="${cx-w/2}" y="${y}" width="${w}" height="${s*1.75}" rx="${s*.875}" fill="#FFC928"/>`+tx(cx,y+s*1.2,t,s,'#0B2A5C',800,'middle')};
function korPhoto(e,x,y,w,h,u){if(e.foto)return`<clipPath id="kp${u}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34"/></clipPath><image href="${e.foto}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#kp${u})"/>`;
 return`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="34" fill="#ffffff" opacity=".7" stroke="#9db4d3" stroke-width="3" stroke-dasharray="14 12"/>`+tx(x+w/2,y+h/2-10,'📷',70,'#9db4d3',400,'middle')+tx(x+w/2,y+h/2+50,'Area foto · unggah foto petugas / lapangan',28,'#6a7f99',600,'middle')}
function korFoot(W,H,s=1,o=0){const h=96*s,y=H-h-o;const cc=CC?'Call Center '+CC:'Call Center 24 jam';
 return`<rect x="0" y="${y}" width="${W}" height="${h}" fill="#ffffff"/><rect x="0" y="${y}" width="${W}" height="${6*s}" fill="#FFC928"/>`+tx(48*s,y+60*s,cc,28*s,'#0B2A5C',800)+tx(W/2,y+60*s,APP,28*s,'#1656ad',800,'middle')+tx(W-48*s,y+60*s,HANDLE,26*s,'#0B2A5C',700,'end')}
function korHead(e){const C=CAT[e.cat];if(!C.op)return[e.pk||C.tag,e.sa?'':'',C.tag];return[e.pk+' Tol '+short(e),'KM '+e.km+(e.arah?' · arah '+e.arah:''),jadwal(e)||C.tag]}
function artKor(e,k,f){const C=CAT[e.cat],u=++KID;
 if(k==='ig_feed'){const W=1080,H=1350;const[h1,h2,p]=korHead(e);let b=korBg(W,H,u)+korTop(W);const L=wrap(h1,24).slice(0,3);L.forEach((l,i)=>b+=txs(W/2,215+i*68,l,58,'#0B2A5C',700));let y=215+L.length*68;
  if(h2)b+=tx(W/2,y+14,h2,34,'#1656ad',700,'middle');y+=h2?44:0;b+=pill(W/2,y+8,p.length>44?p.slice(0,43)+'…':p,28);y+=80;
  b+=korPhoto(e,90,y,W-180,H-y-150,u)+korFoot(W,H);return svg(W,H,b,'Poster korporat '+C.n)}
 const W=1080,H=1920,O=190,FO=150;let b=korBg(W,H,u)+`<defs><linearGradient id="ks${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B2A5C" stop-opacity=".55"/><stop offset="1" stop-color="#0B2A5C" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="200" fill="url(#ks${u})"/>`+korTop(W,1.2,O);
 if(f===0){const[h1,h2,p]=korHead(e);const L=wrap(h1,20).slice(0,4);L.forEach((l,i)=>b+=txs(W/2,330+O+i*84,l,72,'#0B2A5C',700));let y=330+O+L.length*84;
  if(h2)b+=tx(W/2,y+20,h2,42,'#1656ad',700,'middle');y+=h2?60:0;b+=pill(W/2,y+10,p.length>40?p.slice(0,39)+'…':p,34);y+=110;b+=korPhoto(e,80,y,W-160,H-y-160-FO-110,u)+korFoot(W,H,1.2,FO);return svg(W,H,b,'Story korporat 1')}
 if(f===1){b+=txs(W/2,330+O,C.op?'Yang perlu Anda ketahui':'Selengkapnya',66,'#0B2A5C',700);b+=`<rect x="80" y="${400+O}" width="${W-160}" height="960" rx="40" fill="#ffffff"/>`;let y=480+O;
  const R=C.op?[['LOKASI','Tol '+e.ruas+' · KM '+e.km+(e.arah?' arah '+e.arah:'')],['LAJUR',lajur(e)||'Tidak ada penutupan lajur'],['JADWAL',jadwal(e)||UK],['STATUS',e.st+' · '+(e.es||'estimasi '+UK)]]:[['PESAN',e.sa||e.pk],['INFO',C.tag]];
  R.forEach(([l,v])=>{b+=tx(130,y,l,26,'#6a7f99',800);const m=ml(130,y+52,v,30,40,'#0B2A5C',800,3);b+=m.s;y+=m.h+90});
  b+=tx(W/2,1320+O,'Diperbarui '+e.up.replace(':','.')+' WIB · sumber resmi',26,'#6a7f99',600,'middle')+korFoot(W,H,1.2,FO);return svg(W,H,b,'Story korporat 2')}
 b+=txs(W/2,360+O,'Terima kasih atas',70,'#0B2A5C',700)+txs(W/2,446+O,'kepercayaan Anda',70,'#0B2A5C',700);let y=560+O;const L=[...sar(e),'Ikuti rambu & arahan petugas'].filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
 L.forEach((t,i)=>{b+=`<rect x="110" y="${y}" width="${W-220}" height="150" rx="30" fill="#ffffff"/><circle cx="185" cy="${y+75}" r="38" fill="#FFC928"/>`+tx(185,y+90,String(i+1),38,'#0B2A5C',900,'middle')+ml(250,y+68,t,32,34,'#0B2A5C',700,2).s;y+=180});
 b+=pill(W/2,1330+O-60,'↗ Info lengkap di '+APP,36)+korFoot(W,H,1.2,FO);return svg(W,H,b,'Story korporat 3')}
function art(e,k,f=0){if(S.sty==='kor'&&(k==='ig_feed'||k==='ig_story'))return artKor(e,k,f);if(k==='ig_story')return artStory(e,f);if(k==='tt')return artTT(e,f);if(['x','th','fb'].includes(k))return artLand(e);if(k==='dms')return artDms(e);if(k==='ig_feed'||k==='wa')return artFeed(e);return ''}
const frames=k=>k==='ig_story'||k==='tt'||k==='app'?3:k==='maps'?2:1;
/* sasaran notifikasi aplikasi: ruas dan arah kejadian, 15 KM sebelum lokasi */
const sasaran=e=>{const n=+kmN(e);return{ruas:e.ruas,arah:e.arah,kmDari:n?Math.max(0,n-15):null,kmSampai:n||null}};
const sasT=e=>{const s=sasaran(e);return `Tol ${short(e)} arah ${e.arah||'—'}${s.kmSampai?` · KM ${s.kmDari}–${s.kmSampai}`:''}`};
const FRN={ig_story:['1 · Peringatan','2 · Dampak','3 · Tindakan'],tt:['Scene 1','Scene 2','Scene 3'],app:['Notifikasi bertarget','Kartu beranda','Halaman detail'],maps:['Saat bernavigasi','Detail kejadian']};

/* ---------- device chrome ---------- */
const capH=(t,n)=>esc(t.length>n?t.slice(0,n).replace(/\s\S*$/,'')+'…':t).replace(/(#\w+)/g,'<i class="ht">$1</i>').replace(/\n/g,'<br>').replace(/\*([^*\n]+)\*/g,'<b>$1</b>').replace(/_([^_\n]+)_/g,'<i>$1</i>');
const av=(window.ICC_LOGOS&&ICC_LOGOS.brand)?`<span class="pm-av pm-avi"><img src="${ICC_LOGOS.brand}" alt=""></span>`:`<span class="pm-av">${INI}</span>`,bar=`<div class="pm-bar">${hm(new Date())}<span>5G ▮▮▮</span></div>`;
function device(e,k){const o=oc(e,k),cap=o.cap,f=S.fr,img=`<div class="pm-img pb-svgw">${art(e,k,f)}</div>`;
 if(k==='ig_story')return `<div class="pm-ph dk">${img}<div class="pm-sth"><div class="pm-pr">${[0,1,2].map(i=>`<i class="${i<=f?'on':''}"></i>`).join('')}</div><div class="pm-stu">${av}<b>${HN}</b><small>resmi · ${f===2?'baru saja':'2 mnt'}</small><span class="pm-r">✕</span></div></div><div class="pm-tap l" data-f="-1"></div><div class="pm-tap r" data-f="1"></div><div class="pm-stb"><span>Kirim pesan</span>♡ ➤</div></div>`;
 if(k==='tt')return `<div class="pm-ph dk">${img}<div class="pm-ttr">${av}<span>♥<small>0</small></span><span>💬<small>0</small></span><span>↗<small>Bagikan</small></span></div><div class="pm-ttb"><b>@${HN}</b><p>${capH(cap,90)}</p><small>♫ suara asli · ${esc(BRAND)}</small></div></div>`;
 if(k==='ig_feed')return `<div class="pm-ph">${bar}<div class="pm-igh">${av}<div><b>${HN}</b><small>Tol ${esc(e.ruas)}</small></div><span class="pm-r">⋯</span></div>${img}<div class="pm-iga"><span>♡</span><span>💬</span><span>➤</span><span class="pm-r">⌑</span></div><div class="pm-cap"><b>${HN}</b> ${capH(cap,150)} <span class="pm-mu">selengkapnya</span></div><div class="pm-mu pm-t">Baru saja</div></div>`;
 if(k==='x')return `<div class="pm-ph">${bar}<div class="pm-x">${av}<div class="pm-xb"><div><b>${esc(BRAND)}</b> <span class="pm-vf">✓</span> <small class="pm-mu">${HANDLE} · 1m</small></div><p>${capH(cap,280)}</p><div class="pm-xi pb-svgw">${art(e,k)}</div><div class="pm-xa"><span>💬</span><span>⇄</span><span>♡</span><span>📊</span><span>↗</span></div></div></div></div>`;
 if(k==='th'){const p=o.pub&&o.pub.ver!==e.ver;return `<div class="pm-ph">${bar}<div class="pm-x">${av}<div class="pm-xb"><div><b>${HN}</b> <small class="pm-mu">${o.pub?hm(o.pub.t):'draf'}</small></div><p>${capH(cap,500)}</p><div class="pm-xi pb-svgw">${art(e,k)}</div></div></div><div class="pm-x pm-reply">${av}<div class="pm-xb"><div><b>${HN}</b> <small class="pm-mu">berikutnya</small></div><p class="pm-mu">${p?'<b>PEMBARUAN</b> akan dibalas di utas ini setelah review.':'Pembaruan status berikutnya dibalas di utas ini.'}</p></div></div></div>`}
 if(k==='fb')return `<div class="pm-ph">${bar}<div class="pm-igh">${av}<div><b>${esc(BRAND)}</b><small>Baru saja · Publik</small></div><span class="pm-r">⋯</span></div><div class="pm-fbt">${capH(cap,220)}</div><div class="pb-svgw">${art(e,k)}</div><div class="pm-lnk"><small>${esc(APP.toUpperCase())}</small><b>Detail pekerjaan & CCTV${e.km?' KM '+esc(km1(e)):''}</b></div><div class="pm-fba"><span>👍 Suka</span><span>💬 Komentari</span><span>↗ Bagikan</span></div></div>`;
 if(k==='wa')return `<div class="pm-ph wa"><div class="pm-wah">‹ ${av}<div><b>${esc(BRAND)}</b><small>Saluran resmi · diteruskan ke grup</small></div></div><div class="pm-wab"><div class="pm-bub"><div class="pb-svgw">${art(e,k)}</div><p>${capH(cap,600)}</p><small>${hm(new Date())}</small></div><div class="pm-rx">👍 🙏</div><div class="pm-bub me"><p>Kalau begitu berangkat lebih awal saja, sebelum lajurnya ditutup.</p><small>contoh balasan · ${hm(new Date())} ✓✓</small></div></div></div>`;
 if(k==='app'){if(f===0)return `<div class="pm-ph dk pm-lock"><div class="pm-lt"><small>${HR[new Date().getDay()]}, ${new Date().getDate()} ${BL[new Date().getMonth()]}</small><b>${hm(new Date())}</b></div><div class="pm-ntf"><div><span class="pm-ai">AP</span><b>${esc(APP.toUpperCase())}</b><small>sekarang</small></div><b>${esc(CAT[e.cat].op?`${CAT[e.cat].tag.replace('INFO ','Info ').replace(/\B[A-Z]+/g,m=>m.toLowerCase())} · Tol ${short(e)}`:CAT[e.cat].tag)}</b><p>${esc(cap)}</p></div>${o.pub&&o.pub.ver!==e.ver?`<div class="pm-ntf"><div><span class="pm-ai">AP</span><b>${esc(APP.toUpperCase())}</b><small>baru</small></div><b>Pembaruan: status ${esc(e.st.toLowerCase())}</b></div>`:''}<div class="pm-sas">🎯 Hanya dikirim ke pengguna dengan rute atau lokasi di ${esc(sasT(e))}</div></div>`;
  if(f===1)return `<div class="pm-ph">${bar}<div class="pm-home"><small>Selamat datang</small><b>Mau ke mana hari ini?</b><div class="pm-srch">Cari tujuan atau gerbang tol</div></div><div class="pm-hc"><div class="pm-hb">● INFO LALU LINTAS · ${esc(e.st.toUpperCase())}</div><b>${esc(e.pk)} · Tol ${esc(short(e))}${e.km?' KM '+esc(kmN(e)):''}</b><p>${esc((e.arah?'Arah '+e.arah+'. ':'')+(lajur(e)||'')+(jadwal(e)?' '+jadwal(e)+'.':''))}</p><div class="pm-btns"><span>CCTV</span><span>Rute alternatif</span></div></div><div class="pm-hg">${['Saldo','Tarif','Rest area','Bantuan'].map(x=>`<span>${x}</span>`).join('')}</div><div class="pm-sas l">Kartu tampil selama kejadian berlangsung dan hilang sendiri saat info lalu lintas normal terbit.</div></div>`;
  const stp=['Rencana','Berjalan','Selesai'],si=stp.indexOf(e.st);return `<div class="pm-ph">${bar}<div class="pm-apph">‹ Traffic Info</div><div class="pm-appb"><b>Tol ${esc(e.ruas)}</b><div><span class="pm-tg r">RESMI</span><span class="pm-tg">${esc(e.st.toUpperCase())}</span></div><h4>${esc(e.pk)}</h4>${[['Lokasi',e.km?'KM '+e.km+' · arah '+e.arah:'—'],['Lajur',lajur(e)||'—'],['Jadwal',jadwal(e)||UK],['Estimasi',e.es||UK],['Saran',e.sa||'belum ada saran'],['Diperbarui',e.up.replace(':','.')+' WIB']].map(([a,v])=>`<div class="pm-kv"><span>${a}</span><b>${esc(v)}</b></div>`).join('')}<div class="pm-step">${stp.map((s,i)=>`<span class="${i<=si?'on':''}">${s}</span>`).join('')}</div><div class="pm-btns"><span>CCTV${e.km?' KM '+esc(kmN(e)):''}</span><span>Ingatkan</span><span>Bagikan</span></div></div></div>`}
 if(k==='maps'){if(f===0)return `<div class="pm-ph pm-map">${bar}<div class="pm-nav1">↑ Tetap di Tol ${esc(e.ruas)}<small>4,2 km</small></div><div class="pm-road"><i></i><span class="pm-pin">!</span></div><div class="pm-alert"><b>${esc(CAT[e.cat].op?(e.cat==='ins'?'Gangguan di depan':'Pekerjaan jalan di depan'):'Info')}</b><span>${esc(lajur(e)||e.pk)}${e.mu?' · '+hm(pd(e.mu))+(e.se?'–'+hm(pd(e.se)):''):''}</span><small>Sumber: ${esc(BRAND)} (feed resmi, konsep)</small></div><div class="pm-eta"><b>18 mnt</b> (7 km) · rute tercepat, sudah memperhitungkan kejadian</div></div>`;
  return `<div class="pm-ph">${bar}<div class="pm-appb"><h4>${esc(lajur(e)?'Penutupan lajur':e.pk)}</h4><b>Tol ${esc(e.ruas)} · arah ${esc(e.arah)}</b>${[['Lokasi','KM '+e.km+(/^\d/.test(e.cl)?' · lajur '+e.cl+' dari '+e.nl:'')],['Waktu',jadwal(e)||UK],['Dilaporkan',BRAND+' (feed resmi)'],['Diperbarui',e.up.replace(':','.')]].map(([a,v])=>`<div class="pm-kv"><span>${a}</span><b>${esc(v)}</b></div>`).join('')}<div class="pm-btns"><span>Rute lain</span><span>Masih ada? Ya · Tidak</span></div><small class="pm-mu">Konfirmasi pengguna menjadi umpan balik ke dashboard.</small></div></div>`}
 if(k==='dms')return `<div class="pm-dms"><div class="pb-svgw">${art(e,k)}</div><div class="pm-pole"></div><small>Simulasi papan VMS · Tol ${esc(e.ruas)} sebelum KM ${esc(kmN(e))}</small></div>`;return ''}

/* ---------- state transitions ---------- */
/* Fase 5: agen di server memeriksa draf (dan menulis ulang bila AI aktif); hasilnya tercatat di jejak agen */
const KSRV={x:'X',th:'TH',fb:'FB',ig_feed:'IG',wa:'WA',web:'WEB',app:'APP',vms:'VMS',tt:'TT'};
async function agenSrv(e){const ks=chans(e).filter(k=>KSRV[k]);if(!ks.length)return;
 const periksa={};ks.forEach(k=>{periksa[KSRV[k]]=oc(e,k).cap||''});
 try{const r=await fetch('/api/agen/draf',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kejadian:{jenis:e.pk||CAT[e.cat].n,ruas:e.ruas,km:e.km,arah:e.arah,lajur:e.cl,jam:e.mu,selesai:e.se,estimasi:e.es,saran:e.sa,pendukung:[jadwal(e),'Diperbarui '+String(e.up||'').replace(':','.'),'lajur '+e.nl,e.st]},kanal:[...new Set(ks.map(k=>KSRV[k]))],periksa})});
  const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok){ICC.toast('Agen server: '+(d.error||'tidak bisa dihubungi'),'y');return}
  let ganti=0;ks.forEach(k=>{const v=(d.verifikasi||[]).find(x=>x.kanal===KSRV[k]);const o=oc(e,k);if(v&&v.sumber==='ai'&&!o.ed){o.cap=d.draf[KSRV[k]];ganti++}});
  const gagal=(d.verifikasi||[]).filter(v=>!v.lolos),pen=[...new Set(Object.values(d.penantang||{}).flat())];
  log('Agen server memeriksa draf',e.id+' · '+(d.model==='template'?'verifikasi + penantang':'AI '+d.model+' · '+ganti+' kanal ditulis ulang')+' · jejak #'+d.jejak);
  ICC.toast(gagal.length?'⚠ Verifikasi server: '+gagal.map(v=>v.kanal+': '+v.masalah.join(', ')).join(' · '):'✓ Verifikasi server: semua angka di draf cocok dengan data'+(pen.length?' · Penantang: '+pen.join(' '):''),gagal.length?'y':'g');
  if(ganti)light()}catch(x){}}
function gen(e,force){chans(e).forEach(k=>{const o=oc(e,k);if(force||!o.ed)o.cap=caption(e,k)})}
function changed(e){e.ver++;const pub=Object.values(O[e.id]||{}).some(o=>o.pub);if(e.t2){e.t2=null;Object.values(O[e.id]||{}).forEach(o=>{o.rev=false});log('Fakta berubah',e.id+' · gerbang T2 perlu diulang'+(pub?', kanal yang sudah terbit perlu pembaruan':''))}gen(e)}
function publish(e,k){const o=oc(e,k);if(!e.t2||!o.rev||!okCh(e,k))return false;const now=new Date();{o.pub={st:k==='maps'?'Terkirim ke Waze & Google Maps (simulasi)':'Terbit (simulasi)',t:now,ver:e.ver};if(!e.t3)e.t3=now;if(e.unit)pkuPub(e,k)}log(k==='maps'?'Terkirim ke Waze & Google Maps (simulasi)':'Terbit (simulasi)',e.id+' · '+CH[k][0]);return true}
/* ---------- metrics ---------- */
function M(e){const g=gate(e),cs=chans(e),P=cs.map(k=>oc(e,k).pub).filter(p=>p&&!p.hold),drafted=cs.filter(k=>oc(e,k).cap);
 return{g,pct:g.pct,lat:e.t3&&e.t1?Math.round((e.t3-e.t1)/6e4):null,cons:P.length?Math.round(P.filter(p=>p.ver===e.ver).length/P.length*100):null,acc:drafted.length?Math.round(drafted.filter(k=>checks(e,k)[0][0]).length/drafted.length*100):null,lead:e.t3&&e.mu?Math.round((pd(e.mu)-e.t3)/36e5):null,pub:P.length,n:cs.length}}
const dmin=(a,b)=>a&&b?Math.max(0,Math.round((b-a)/6e4))+' mnt':'—';

/* ---------- render ---------- */
function rForm(e){const C=CAT[e.cat];$('#pE').innerHTML=E.map(x=>`<option value="${x.id}" ${x.id===e.id?'selected':''}>${x.unit?'📨 ':''}${x.id} · ${esc(x.pk||CAT[x.cat].n).slice(0,34)}</option>`).join('');
 const set=(id,v)=>{const el=$('#'+id);if(document.activeElement!==el)el.value=v};set('pJn',e.cat);set('pSt',e.st);set('pRu',e.ruas);set('pKm',e.km);set('pAr',e.arah);set('pNl',e.nl);set('pCl',e.cl);set('pMu',e.mu);set('pSe',e.se);set('pPk',e.pk);set('pEs',e.es);set('pSa',e.sa);set('pSr',e.src);set('pUp',e.up);
 const LB={km:C.op?'Lokasi KM':'Lokasi KM (opsional)',arah:'Arah',lajur:'Lajur ditutup',mulai:'Mulai',selesai:e.cat==='ins'?'Selesai (bila diketahui)':'Selesai',pokok:C.pk,saran:C.op?'Saran tindakan':'Pesan / tindak lanjut'};$$('#pbv .pl').forEach(s=>s.textContent=LB[s.dataset.l]);
 $$('#pAr,#pNl,#pCl,#pMu,#pSe,#pEs').forEach(x=>x.closest('label').style.display=C.op?'':'none');
 $('#pSrcN').innerHTML=`Sumber: ${esc(srcN(e))} ${ver(e)?'<span class="ok">✓ terverifikasi</span>':'<span class="no">belum terverifikasi</span>'}${e.from?`<span class="pb-from">dari ${esc(e.from)}</span>`:''}${e.unit?`<span class="pb-from">📨 ${esc(e.nd||'Nota dinas')} · ${esc(e.unitN||e.unit)}</span>`:''}`}
function rGate(e){const m=M(e),g=m.g;let h='',last='';g.G.forEach(x=>{if(x.g!==last){h+=`${last?'</div>':''}<div class="pb-gg"><small>${x.g}</small>`;last=x.g}h+=`<div class="${x.ok?'ok':x.req?'no':'na'}"><i>${x.ok?'✓':x.req?'✗':'–'}</i><span>${esc(x.l)}</span><b>${esc(x.ok?x.v:x.req?'wajib diisi':x.miss)}</b></div>`});$('#pGate').innerHTML=h+'</div>';
 $('#pBar').style.width=m.pct+'%';$('#pBar').style.background=g.pass?'#27D89A':'#FFC928';
 $('#pGateS').innerHTML=e.t2?`<span class="pb-pill ok">✓ Lengkap · ${hm(e.t2)}</span>`:g.pass?`<span class="pb-pill y">Siap · ${m.pct}%</span>`:`<span class="pb-pill no">Ditahan · ${g.miss.length} belum diisi</span>`;
 $('#pPass').disabled=!g.pass||!!e.t2;$('#pPass').textContent=e.t2?'✓ Post sudah dibuat':'✓ Lengkap, buat semua post';
 const T=[['T0','Lapangan',e.t0],['T1','Masuk pusat',e.t1],['T2','Lengkap',e.t2],['T3','Terbit',e.t3],['T4','Dipakai pengguna',null]];
 $('#pSw').innerHTML=T.map((t,i)=>`<div class="pb-t ${t[2]||(i===4&&e.t3)?'on':''}"><b>${t[0]}</b><span>${t[1]}</span><em>${i===4?(e.t3?'diukur':'—'):t[2]?hm(t[2]):'—'}</em></div>${i<4?`<div class="pb-d">Δ ${i<3?dmin(T[i][2],T[i+1][2]):'adopsi'}</div>`:''}`).join('')}
function rFlow(e){const m=M(e),st=[['1','Sumber resmi','',ver(e)],['2','Info lengkap','',!!e.t2],['3','Draf AI per kanal','',!!e.t2&&chans(e).some(k=>oc(e,k).cap)],['4',`Terbit ${m.pub}/${m.n} kanal`,'',m.pub>0],['5','Waktu tercatat','',!!e.t3]];
 $('#pFlow').innerHTML=st.map(s=>`<div class="${s[3]?'on':''}"><i>${s[3]?'✓':s[0]}</i><b>${s[1]}</b><small>${s[2]}</small></div>`).join('<span>→</span>');
 const K=[['Kelengkapan',m.pct+'%','isi standar'],['Waktu ke terbit',m.lat!=null?m.lat+' mnt':'—','dari data masuk'],['Konsisten',m.cons!=null?m.cons+'%':'—','antarkanal'],['Akurasi fakta',m.acc!=null?m.acc+'%':'—','target 100%'],['Terbit lebih awal',m.lead!=null?(m.lead>=0?m.lead+' jam':'sudah berjalan'):'—','sebelum mulai'],['Kanal terbit',m.pub+'/'+m.n,'simulasi']];
 $('#pK').innerHTML=K.map(k=>`<div class="s-kp"><small>${k[0]}</small><b>${k[1]}</b><span>${k[2]}</span></div>`).join('')}
function stOf(e,k){const o=oc(e,k);if(o.pub)return o.pub.hold?['Tertahan','w']:o.pub.ver!==e.ver?['Perlu pembaruan','no']:['Terbit '+hm(o.pub.t),'ok'];if(!e.t2)return['Belum lengkap',''];if(o.rev)return['Dicek ✓','y'];return['Draf','']}
function rOut(e){const cs=chans(e);if(!cs.includes(S.ch))S.ch=cs[0];const k=S.ch,o=oc(e,k);if(S.fr>=frames(k))S.fr=0;
 $('#pMap').innerHTML=cs.map(c=>{const s=stOf(e,c);const th=c==='app'?`<div class="pb-ico">🔔</div>`:c==='maps'?`<div class="pb-ico">🧭</div>`:`<div class="pb-thm">${art(e,c,0)}</div>`;return `<div class="pb-mc ${c===k?'on':''}" data-c="${c}">${th}<div><b>${chi(c)}${CH[c][0]}</b><small>${CH[c][3]}</small><span class="pb-pill ${s[1]}">${s[0]}</span></div></div>`}).join('');
 $('#pSpec').innerHTML=`${chi(k)} ${CH[k][0]} · ${CH[k][3]}`;$('#pDev').innerHTML=device(e,k);
 {const ig=k==='ig_feed'||k==='ig_story',T=$('#pSty');if(T)T.innerHTML=ig?`<span>Gaya poster</span><button data-sty="ops" class="${S.sty!=='kor'?'on':''}">Operasional</button><button data-sty="kor" class="${S.sty==='kor'?'on':''}">Korporat</button>${S.sty==='kor'?`<label class="pb-up">${e.foto?'Ganti foto':'＋ Unggah foto'}<input type="file" accept="image/*" id="pFoto" hidden></label>${e.foto?'<button data-sty="nofoto">Hapus foto</button>':''}`:''}`:''}
 $('#pFr').innerHTML=frames(k)>1?FRN[k].map((n,i)=>`<span data-i="${i}" class="${i===S.fr?'on':''}">${n}</span>`).join(''):'';
 $('#pCapT').textContent=CH[k][5];const ta=$('#pX');if(document.activeElement!==ta)ta.value=o.cap;ta.readOnly=k==='maps';ta.classList.toggle('mono',k==='maps'||k==='dms');
 $('#pCc').textContent=CH[k][4]?o.cap.length+' / '+CH[k][4]+' karakter':'';
 const C=checks(e,k);$('#pChk').innerHTML='<b>✦ Cek otomatis</b>'+C.map(c=>`<div class="${c[0]?'ok':'no'}">${c[0]?'✓ '+c[1]:'✗ '+c[2]}</div>`).join('');
 $('#pRev').checked=o.rev;$('#pRev').disabled=!e.t2||!C.every(c=>c[0]);
 const s=stOf(e,k);$('#pPub').disabled=!e.t2||!o.rev||!C.every(c=>c[0])||(o.pub&&o.pub.ver===e.ver);$('#pPub').textContent=o.pub&&o.pub.ver!==e.ver?'Terbitkan pembaruan':k==='maps'?'Kirim ke Waze & Google Maps':'Terbitkan';
 $('#pPng').disabled=['app','maps'].includes(k);$('#pAp').disabled=!e.t2;
 $('#pNote').innerHTML=(!e.t2?'<b>Lengkapi info dulu</b> untuk bisa cek & terbit. ':'')+(o.ed?'Caption diedit: cek ulang. ':'')+(NOTE[k]||'')}
function rCs(e){$('#pCs').innerHTML='<tr><th>Kanal</th><th>Cek otomatis</th><th>Dicek manusia</th><th>Status</th></tr>'+chans(e).map(k=>{const o=oc(e,k),C=checks(e,k),bad=C.filter(c=>!c[0]).length,s=stOf(e,k);return `<tr data-c="${k}"><td>${chi(k)}${CH[k][0]}</td><td>${bad?`<span class="no">✗ ${bad}</span>`:'<span class="ok">✓</span>'}</td><td>${o.rev?'<span class="ok">✓</span>':'—'}</td><td><span class="pb-pill ${s[1]}">${s[0]}</span></td></tr>`}).join('');
 $('#pAll').disabled=!e.t2||!chans(e).some(k=>oc(e,k).rev&&okCh(e,k)&&!(oc(e,k).pub&&oc(e,k).pub.ver===e.ver))}
function rQ(){$('#pQ').innerHTML='<tr><th>Informasi</th><th>Lokasi</th><th>Kelengkapan</th><th>Terbit</th></tr>'+E.map(e=>{const m=M(e);return `<tr data-id="${e.id}" class="${e.id===S.eid?'on':''}"><td><span class="pb-dot" style="background:${CAT[e.cat].c}"></span><b>${esc(e.pk||CAT[e.cat].n)}</b></td><td>${esc(e.ruas)}${e.km?' · KM '+esc(e.km):''}</td><td>${e.t2?'<span class="ok">✓ lengkap</span>':m.g.pass?'<span class="y">siap</span>':`<span class="no">kurang: ${esc(m.g.miss.join(', ').toLowerCase())}</span>`}</td><td>${m.pub}/${m.n} kanal</td></tr>`}).join('')}
function rGuide(){const sw=[['#0B2A5C','Navy utama'],['#06162D','Navy gelap'],['#FFC928','Kuning aksen'],['#FFFFFF','Kartu fakta'],['#D93A48','Lajur tutup']];
 $('#pGd').innerHTML=`<div class="pb-gl"><b>Setiap post wajib memuat</b><ol><li>Label resmi + jam update</li><li>KM, arah, lajur, jadwal, status</li><li>Estimasi (atau “belum diketahui”)</li><li>Saran untuk pengguna</li><li>Tautan detail ke ${esc(APP)}</li></ol></div>
 <details class="st-more"><summary>Format per kanal</summary><div class="pb-gl"><ul><li>Story: 3 frame + polling</li><li>X: ≤ 280 karakter</li><li>Threads: satu utas, diperbarui</li><li>Facebook: post + tautan</li><li>TikTok: video 15 detik</li><li>${esc(APP)} &amp; WhatsApp: notifikasi + detail</li><li>Maps/Waze: feed lajur ditutup</li><li>DMS: 3 baris pendek</li></ul></div></details>
 <div class="pb-gs">${sw.map(s=>`<div><i style="background:${s[0]}"></i><b>${s[1]}</b></div>`).join('')}</div><div class="pb-gk"><div>${Object.values(CAT).map(T=>`<span style="--c:${T.c}"><i></i>${T.n}</span>`).join('')}</div></div>`}
function render(){bind();const e=cur();gen(e);rForm(e);rGate(e);rFlow(e);rOut(e);rCs(e);rQ()}
const light=()=>{const e=cur();rGate(e);rFlow(e);rOut(e);rCs(e);rQ();$('#pE').options[$('#pE').selectedIndex].text=e.id+' · '+(e.pk||CAT[e.cat].n).slice(0,34)};
window.PBrender=render;

/* save a generated file: artifact viewer -> downloads capability; plain file -> anchor */
let DLP=null;const dlNS=()=>DLP||(DLP=(window.claude&&typeof window.claude.use==='function')?Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),4000))]).catch(()=>null):Promise.resolve(null));
async function saveFile(name,blob){const ns=await dlNS();if(ns){try{await ns.save({filename:name,data:blob});ICC.toast('⤓ '+name+' disimpan','b');return true}catch(x){const c=x&&x.code;ICC.toast(c==='declined'?'Unduhan dibatalkan':c==='rate_limited'?'Tunggu sebentar lalu coba lagi':'Unduhan tidak tersedia di tampilan ini','r');return false}}
 if(window.claude){ICC.toast('Unduhan tidak tersedia di tampilan ini','r');return false}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);ICC.toast('⤓ '+name+' dibuat','b');return true}
/* ---------- PNG export ---------- */
function png(){const e=cur(),k=S.ch,s=art(e,k,S.fr);if(!s)return;const W=+s.match(/width="(\d+)"/)[1],H=+s.match(/height="(\d+)"/)[1];const u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml;charset=utf-8'}));const im=new Image();
 im.onload=()=>{try{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0);c.toBlob(b=>{if(!b)return ICC.toast('Gagal membuat PNG','r');saveFile(`${e.id}_${k}${frames(k)>1?'_'+(S.fr+1):''}.png`,b).then(ok=>ok&&log('Unduh visual',e.id+' · '+CH[k][0]))},'image/png')}catch(x){ICC.toast('Unduhan diblokir oleh lingkungan pratinjau','r')}URL.revokeObjectURL(u)};im.onerror=()=>{URL.revokeObjectURL(u);ICC.toast('Gagal membuat PNG','r')};im.src=u}

/* ---------- open from other modules: {tpl,h,s,r,km,cta,ch} ---------- */
const toPrev=()=>setTimeout(()=>{const d=$('#pDev');d&&d.scrollIntoView({behavior:'smooth',block:'center'})},120);
const ruasOpt=n=>{if(n&&!RUAS.includes(n)){RUAS.push(n);$('#pRu').innerHTML='<option value="">—</option>'+RUAS.map(r=>`<option>${r}</option>`).join('')}};
/* from the map: operational facts from the control room = verified source */
window.PBfromRuas=o=>{window.ICCshow('pb');bind();const rn=String(o.ruas||'').replace(/ arah .*/,'');ruasOpt(rn);
 const id='RUS-'+String(o.key||rn).toUpperCase().slice(0,5)+'-'+o.km;let e=E.find(x=>x.id===id);
 if(!e){const tm=t=>{const m=String(t||'').match(/(\d{1,2})[.:](\d{2})/);return m?[+m[1],+m[2]]:null};const a=tm(o.mulai),b=tm(o.est);
  let dS=a?at(0,a[0],a[1]):null,dE=b?at(0,b[0],b[1]):null;if(dS&&dE&&dE<=dS)dE=at(1,b[0],b[1]);
  const cat={Gangguan:'ins',Pekerjaan:'pres',Padat:'rek',Lancar:'lay'}[o.s]||'ins',norm=cat==='lay';
  const cl=(String(o.lajur).match(/[Ll]ajur (\d+(?: dan \d+)?)/)||[])[1]||'';
  e={id,cat,st:o.s==='Pekerjaan'?'Rencana':norm?'Selesai':'Berjalan',ruas:rn,km:String(o.km),arah:norm?'':o.arah,nl:'4',cl,mu:dS?loc(dS):'',se:dE?loc(dE):'',
   pk:norm?'Arus lalu lintas normal kembali':o.jenis,es:o.s==='Padat'?'Kecepatan rata-rata ± 30 km/jam':'',sa:norm?'Terima kasih atas kesabaran pengguna jalan':o.alt?o.alt.charAt(0).toUpperCase()+o.alt.slice(1):'',
   src:0,up:upNow(),t0:o.s==='Pekerjaan'?ago(300):dS&&dS<new Date()?dS:ago(15),t1:ago(3),ver:1,from:o.from||'Peta operasional'};
  E.unshift(e);log('Info ruas dari peta',e.id+' · Tol '+rn+' KM '+o.km)}
 S.eid=e.id;S.ch='x';S.fr=0;render();toPrev();ICC.toast('Info ruas Tol '+rn+' dibuka di Multichannel · cek preview lalu terbitkan','b');return e.id};

/* ---------- nota pekerjaan dari anak usaha (portal unit) -> Multichannel ---------- */
const PKK='icc-pku';
const pkuSave=()=>{try{localStorage.setItem(PKK,JSON.stringify(E.filter(e=>e.unit).map(e=>{const o={};['id','cat','st','ruas','km','arah','nl','cl','mu','se','pk','es','sa','src','up','unit','unitN','nd','cat2','stt','th','seen','note','ver','raw','via','v1','clashOk','asked','tm'].forEach(k=>o[k]=e[k]);o.t0=+e.t0;o.t1=+e.t1;return o})))}catch(x){}};
const pkuLoad=()=>{let A=[];try{A=JSON.parse(localStorage.getItem(PKK)||'[]')}catch(x){}
 A.forEach(o=>{if(['WhatsApp','Email','Portal unit'].includes(o.via))delete o.via;const f=E.find(e=>e.id===o.id);if(f){Object.assign(f,o,{t0:new Date(o.t0),t1:new Date(o.t1)});return}E.unshift(Object.assign(o,{t0:new Date(o.t0),t1:new Date(o.t1),ver:o.ver||1}))})};
/* contoh nota masuk (DEMO) */
const puUnit=(re,fb)=>{let L=[];try{['Japek · KM 47','Cipularang · KM 88','JORR · KM 21'].forEach(ru=>['Penerangan jalan / PJU','Jalan rusak / berlubang','Info lalu lintas'].forEach(k=>(JMDISP({ruas:ru,kat:k,x:''}).groups||[]).forEach(([,it])=>it.forEach(u=>L.push(u)))))}catch(x){}return L.find(u=>re.test(u))||L.find(u=>/^(Anak usaha|Pengelola ruas) · /.test(u))||fb};
const unN=u=>String(u).replace(/^(Anak usaha|Pengelola ruas|Regional|Kantor pusat) · /,'');
const pkSeed=()=>{const U1=puUnit(/^Anak usaha · .*(Maintenance|Pemeliharaan)/,'Anak usaha · Pemeliharaan Jalan'),U2=puUnit(/^Pengelola ruas · /,'Anak usaha · Pemeliharaan Jalan');const d1=at(1,22),d1e=at(2,5),d4=at(4,23),d4e=at(5,4),d6=at(6,21),d6e=at(7,4);
 return[
 {id:'PU-DEMO-1',cat:'pres',st:'Rencana',ruas:'Jakarta–Cikampek',km:'39',arah:'Cikampek',nl:'',cl:'1',mu:loc(d1),se:'',pk:'Pemeliharaan sambungan siar muai',es:'',sa:'',src:5,unit:U1,unitN:unN(U1),nd:'',via:'{{WORK}}',raw:'Selamat pagi, info besok malam ada pemeliharaan sambungan siar muai di Japek arah Cikampek sekitar KM 39, tutup 1 lajur ya, mulai jam 10 malam sampai subuh. Terima kasih.',stt:'Menunggu pemeriksaan Pusat',seen:0,tm:45},
 {id:'PU-DEMO-2',cat:'pres',st:'Rencana',ruas:'Jakarta–Cikampek',km:'41+000 s.d. 41+100',arah:'Cikampek',nl:'4',cl:'1',mu:loc(at(1,23)),se:loc(at(2,3)),pk:'Penambalan lubang lajur 1',es:'',sa:'',src:5,unit:U1,unitN:unN(U1),nd:'ND-0412/PML/XII/2026',via:'{{WORK}}',raw:'Nota dinas ND-0412/PML/XII/2026: penambalan lubang lajur 1 KM 41+000 s.d. 41+100 arah Cikampek, mulai 23.00 sampai 03.00.',stt:'Menunggu pemeriksaan Pusat',seen:0,tm:420},
 {id:'PU-DEMO-3',cat:'pres',st:'Rencana',ruas:'Cipularang',km:'91+200 s.d. 91+350',arah:'Bandung',nl:'3',cl:'1',mu:loc(d6),se:loc(d6e),pk:'Perbaikan expansion joint',es:'+5–10 mnt pukul 21.00–23.00',sa:'Kurangi kecepatan · Ikuti rambu & arahan petugas',src:6,unit:U1,unitN:unN(U1),nd:'ND-0388/RUAS/XII/2026',via:'{{TKT}}',raw:'Dengan hormat, kami sampaikan rencana perbaikan expansion joint Cipularang KM 91+200 s.d. 91+350 arah Bandung, lajur 1 dari 3 ditutup.',stt:'Diverifikasi '+OPS,seen:1,tm:1300}
 ].map(o=>Object.assign(o,{up:upNow(),t0:ago(o.tm),t1:ago(o.tm),ver:1,th:[{t:'',dr:'unit',x:o.raw}]}))};
pkSeed().forEach(o=>{if(!E.find(e=>e.id===o.id))E.push(o)});
/* data preservasi lama: asalnya nota anak usaha, masuk lewat Pekerjaan Unit */
[['JPK-1209','ND-0371/PML/XII/2026','{{WORK}}','Dengan hormat, kami sampaikan rencana rekonstruksi perkerasan Jakarta–Cikampek KM 39+000 arah Cikampek, lajur 2 dari 4 ditutup, mulai besok pukul 22.00 sampai lusa pukul 05.00 WIB.','Diverifikasi '+OPS,6],
 ['JGR-1211','ND-0379/RUAS/XII/2026','{{TKT}}','Rencana preservasi Jakarta–Tangerang KM 26+400 s.d. 26+500 arah Jakarta, lajur 2 dari 3 ditutup. Jadwal terlampir.','Diverifikasi '+OPS,6],
 ['JPK-1210','ND-0384/PML/XII/2026','{{WORK}}','Info, minggu ini ada overlay di Japek KM 52+905 arah Jakarta. Jadwal menyusul ya.','Menunggu pemeriksaan Pusat',1]
].forEach(([id,nd,via,raw,stt,src])=>{const e=E.find(x=>x.id===id);if(e&&!e.unit){const u=puUnit(/^Anak usaha · .*(Maintenance|Pemeliharaan)/,'Anak usaha · Pemeliharaan Jalan');Object.assign(e,{unit:u,unitN:unN(u),nd,via,raw,stt,src,seen:1,tm:e.tm||1200})}});
pkuLoad();
setTimeout(()=>{if(typeof JMDISP!=='function')return;const U1=puUnit(/^Anak usaha · .*(Maintenance|Pemeliharaan)/,''),U2=puUnit(/^Pengelola ruas · /,'');
 [['PU-DEMO-1',U1],['PU-DEMO-2',U1],['PU-DEMO-3',U1],['JPK-1209',U1],['JGR-1211',U1],['JPK-1210',U1]].forEach(([id,u])=>{const e=E.find(x=>x.id===id);if(e&&u&&!e._fx){e.unit=u;e.unitN=unN(u);e._fx=1}})},0);
window.addEventListener('storage',ev=>{if(ev.key===PKK){pkuLoad();try{if(!$('#pbv').hidden)render()}catch(x){}}});
const wib=()=>new Date().toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'}).replace(':','.');const pkTh=(e,dr,x)=>{(e.th=e.th||[]).push({t:wib(),dr,x})};
window.PKUsend=(o,unit,unitN)=>{const n=E.filter(e=>e.unit).length+1,id='ND-'+String(100+n);
 const e={id,cat:o.cat||'pres',st:o.cat==='ins'?'Berjalan':'Rencana',ruas:o.ruas||'',km:o.km||'',arah:o.arah||'',nl:o.nl||'',cl:o.cl||'',mu:o.mu||'',se:o.se||'',pk:o.pk||'',es:'',sa:o.sa||'',src:5,up:upNow(),t0:new Date(),t1:new Date(),ver:1,unit,unitN:unitN||unit,nd:o.nd||'',note:o.note||'',stt:'Menunggu pemeriksaan Pusat',seen:0,th:[]};
 pkTh(e,'unit','Nota dinas '+(e.nd||id)+' dikirim: '+(e.pk||CAT[e.cat].n)+' di '+e.ruas+' KM '+e.km+'.'+(e.note?' Catatan: '+e.note:''));
 E.unshift(e);pkuSave();log('Nota dinas masuk',id+' · '+(unitN||unit));return id};
function pkuStrip(){const v=$('#pbv .pb-v');if(!v)return;let w=$('#pkuIn');if(!w){w=document.createElement('div');w.id='pkuIn';w.className='s-c pku-in';v.parentNode.insertBefore(w,v)}
 const A=E.filter(e=>e.unit&&e.stt!=='Info diterbitkan');w.hidden=!A.length;if(!A.length)return;
 w.innerHTML=`<div class="pku-h"><b>📨 Nota pekerjaan dari anak usaha</b><span>${A.length} perlu diproses</span></div>`+A.map(e=>`<div class="pku-r ${e.id===S.eid?'on':''}"><span class="pku-id">${esc(e.id)}</span><span class="pku-x"><b>${esc(e.pk||CAT[e.cat].n)} · ${esc(e.ruas)} KM ${esc(e.km)}</b><em>${esc(e.unitN||e.unit)} · ${esc(e.nd||'')} · ${esc(e.stt)}</em></span>${e.seen?'':'<i class="pku-nw">Baru</i>'}<button type="button" class="s-btn sm ${e.id===S.eid?'':'y'}" data-pku="${esc(e.id)}">${e.id===S.eid?'Sedang dibuka':'Periksa'}</button></div>`).join('');
 $$('[data-pku]',w).forEach(b=>b.onclick=()=>window.PKUopen(b.dataset.pku))}
window.PKUall=()=>E.filter(e=>e.unit);
window.PKUget=id=>E.find(e=>e.id===id&&e.unit);
window.PBev=id=>E.find(e=>e.id===id);
window.PKUseen=id=>{const e=window.PKUget(id);if(!e||e.seen)return;e.seen=1;if(e.stt==='Menunggu pemeriksaan Pusat'){e.stt='Sedang diperiksa Pusat';pkTh(e,'icc','Nota diterima Corporate Communication Pusat dan sedang diperiksa.')}pkuSave()};
window.PKUverify=id=>{const e=window.PKUget(id);if(e)pkuAsk(e,gate(e))};
window.PKUmsg=(id,x,fix)=>{const e=window.PKUget(id);if(!e)return;pkTh(e,'icc',x);e.asked=1;e.stt='Menunggu jawaban unit';log('Pertanyaan ke unit',e.id);pkuSave();
 setTimeout(()=>{if(fix)Object.assign(e,fix);pkTh(e,'unit',fix&&fix._x||'Siap, data sudah kami lengkapi.');delete e._x;e.stt=e.src===6?'Diverifikasi '+OPS:'Sedang diperiksa Pusat';e.up=upNow();pkuSave();try{changed(e)}catch(x){}ICC.toast('💬 '+(e.unitN||'Unit')+' menjawab pertanyaan '+e.id,'g');window.PUrender&&PUrender()},6000)};
window.PKUclashOk=id=>{const e=window.PKUget(id);if(!e)return;e.clashOk=1;pkTh(e,'icc','Jadwal yang berdekatan sudah dikoordinasikan dengan unit.');log('Bentrok dikoordinasikan',e.id);pkuSave()};
window.PKUtoPB=id=>{const e=window.PKUget(id);if(!e)return;if(!e.v1){e.v1=Date.now();e.stt='Disiapkan di Multichannel';pkTh(e,'icc','Info publik sedang disiapkan di Multichannel.');log('Nota → Multichannel',e.id);pkuSave()}window.ICCshow('pb');bind();S.eid=id;S.ch='ig_story';S.fr=0;render();toPrev()};
window.PKUgate=id=>{const e=window.PKUget(id);return e?gate(e):null};
window.PKUlist=unit=>E.filter(e=>e.unit===unit);
window.PKUnew=()=>E.filter(e=>e.unit&&!e.seen);
window.PKUopen=id=>{const e=E.find(x=>x.id===id);if(!e)return;e.seen=1;if(e.stt==='Menunggu pemeriksaan Pusat'){e.stt='Sedang diperiksa Pusat';pkTh(e,'icc','Nota diterima Corporate Communication Pusat dan sedang diperiksa.')}pkuSave();window.ICCshow('pb');bind();S.eid=id;render()};
function pkuAsk(e,g){const mm=g.miss.filter(x=>!/Sumber/.test(x)),miss=mm.length?mm.join(', '):'';e.stt='Menunggu verifikasi '+OPS;
 pkTh(e,'icc','Mohon '+OPS+' memverifikasi lokasi dan lajur'+(miss?', serta melengkapi: '+miss:'')+'.');log('Minta verifikasi',e.id+' → '+OPS+(miss?' · kosong: '+miss:''));pkuSave();
 ICC.toast('↩ Permintaan verifikasi dikirim ke '+OPS+(miss?' · '+miss:''),'y');
 setTimeout(()=>{e.src=6;if(!e.es)e.es=e.cat==='ins'?'Antrean ±2 km, tambahan waktu ±20 mnt':'+10–15 mnt saat pekerjaan berlangsung';if(!e.sa)e.sa=e.cat==='ins'?'Kurangi kecepatan · Ikuti arahan petugas':'Kurangi kecepatan · Ikuti rambu & arahan petugas';e.up=upNow();e.stt='Diverifikasi '+OPS;
  pkTh(e,'sis',OPS+' memverifikasi lokasi dan lajur lewat CCTV, lalu menambahkan estimasi dampak.');log('Diverifikasi',e.id+' · '+OPS);pkuSave();changed(e);
  ICC.toast('✓ '+OPS+' memverifikasi '+e.id+' · estimasi dampak ditambahkan','g');window.PUrender&&PUrender();try{if(!$('#pbv').hidden&&cur()===e)render()}catch(x){}},6000)}
function pkuPub(e,k){if(e.stt==='Info diterbitkan'){pkuSave();return}e.stt='Info diterbitkan';pkTh(e,'icc','Info publik sudah diterbitkan di kanal resmi. Terima kasih atas notanya.');log('Nota → info terbit',e.id);pkuSave();setTimeout(()=>{try{pkuStrip()}catch(x){}},50)}
/* persetujuan di Review & Approval -> kanal yang disetujui siap terbit di Multichannel */
window.PBapproved=(title,codes)=>{const id=String(title||'').split(' · ')[0],e=E.find(x=>x.id===id);if(!e||!e.t2)return 0;
 const MAP={WAZE:['maps'],MAPS:['maps'],GOOGLEMAPS:['maps'],GMAPS:['maps'],X:['x'],TH:['th'],FB:['fb'],IG:['ig_feed','ig_story'],INSTAGRAM:['ig_feed','ig_story'],WA:['wa'],WHATSAPP:['wa'],WEB:['web'],APP:['app'],VMS:['dms'],TT:['tt'],TIKTOK:['tt'],THREADS:['th'],FACEBOOK:['fb']};
 const ks=new Set();(codes||[]).forEach(c=>{const u=String(c).toUpperCase().replace(/[^A-Z]/g,'');Object.keys(MAP).forEach(m=>{if(u===m||u.startsWith(m))MAP[m].forEach(k=>ks.add(k))})});
 if(!ks.size)chans(e).forEach(k=>ks.add(k));let n=0;chans(e).forEach(k=>{if(ks.has(k)&&okCh(e,k)){oc(e,k).rev=true;n++}});
 log('Disetujui di Review & Approval',e.id+' · '+n+' kanal siap terbit');if(e.unit){e.stt='Disetujui, siap terbit';pkuSave()}try{if(!$('#pbv').hidden)render()}catch(x){}return n};
/* pusat: tanda nota baru di menu Multichannel */
{const told=new Set();setInterval(()=>{if(window.ICC_UNIT)return;try{pkuLoad()}catch(x){}const N=E.filter(e=>e.unit&&!e.seen);
 const nv=document.getElementById('puNav');if(nv){let b=nv.querySelector('.bd.pku');if(!b){b=document.createElement('span');b.className='bd pku';nv.appendChild(b)}b.textContent=N.length||'';b.style.display=N.length?'':'none'}
 N.forEach(e=>{if(told.has(e.id))return;told.add(e.id);if(document.documentElement.classList.contains('lg-lock'))return;ICC.toast('📨 Nota pekerjaan baru dari '+(e.unitN||e.unit)+' masuk ke Pekerjaan Unit: '+(e.pk||'')+' · '+e.ruas,'y')})},3000)}
window.PBids=()=>E.map(e=>e.id);
window.PBgo=id=>{window.ICCshow('pb');bind();if(E.find(x=>x.id===id))S.eid=id;render();toPrev()};
/* link the approval card back to its preview */
function apLink(e){const a=document.querySelector('.ap');if(!a||a.querySelector('.pb-apv'))return;const b=document.createElement('button');b.className='bt pb-apv';b.textContent='👁 Preview';b.title='Lihat preview semua kanal';
 b.onclick=x=>{x.stopPropagation();window.PBgo(e.id)};const rv=a.querySelector('.bt.rv');rv?rv.before(b):a.appendChild(b);
 const ok=a.querySelector('.bt.ok');ok&&ok.addEventListener('click',()=>{e.apv=new Date();log('Disetujui di Review & Approval',e.id)})}
window.PBopen=o=>{window.ICCshow('pb');bind();const cat={maaf:'maaf',klar:'klar',apr:'apr'}[o.tpl]||'lay';const r=RUAS.find(x=>(o.r||'').toLowerCase().includes(x.toLowerCase().split(/[–( ]/)[0]))||'';
 const e={id:'DRF-'+String(E.length+1).padStart(3,'0'),cat,st:'Berjalan',ruas:r,km:((o.km||'').match(/\d+(?:\+\d+)?/)||[''])[0],arah:'',nl:'3',cl:'',mu:'',se:'',pk:o.h||'',es:'',sa:o.cta||'',src:4,up:upNow(),t0:new Date(),t1:new Date(),ver:1,from:o.from||'Rilis medsos'};E.unshift(e);S.eid=e.id;S.ch=(o.ch||[]).find(k=>CH[k])||'ig_feed';S.fr=0;log('Draf dari '+e.from,e.id+' · sumber: laporan pengguna');render();toPrev();ICC.toast('Draf dibuat di Multichannel · pilih sumber resmi agar bisa terbit','b');return e.id};

function bind(){if(bound)return;bound=true;
 $('#pJn').innerHTML=Object.entries(CAT).map(([k,c])=>`<option value="${k}">${c.n}</option>`).join('');$('#pRu').innerHTML='<option value="">—</option>'+RUAS.map(r=>`<option>${r}</option>`).join('');$('#pSr').innerHTML=SRC.map((s,i)=>`<option value="${i}">${esc(s[0])}</option>`).join('');rGuide();
 const e0=E.find(e=>e.id==='JPK-1208');gen(e0);['x','ig_story','wa','app','th'].forEach((k,i)=>{const o=oc(e0,k);o.rev=true;o.pub={st:'Terbit (simulasi)',t:new Date(e0.t3.getTime()+i*60000),ver:1}});log('Terbit (simulasi)',e0.id+' · 5 kanal serempak');
 $('#pBack').onclick=()=>window.ICCshow('dash');
 $('#pE').onchange=()=>{S.eid=$('#pE').value;S.fr=0;render()};
 const F={pJn:'cat',pSt:'st',pRu:'ruas',pKm:'km',pAr:'arah',pNl:'nl',pCl:'cl',pMu:'mu',pSe:'se',pPk:'pk',pEs:'es',pSa:'sa',pSr:'src',pUp:'up'};
 Object.entries(F).forEach(([id,f])=>$('#'+id).addEventListener(id==='pSr'||id==='pJn'||id==='pSt'||id==='pRu'||id==='pNl'?'change':'input',()=>{const e=cur();e[f]=f==='src'?+$('#'+id).value:$('#'+id).value.trim();changed(e);if(f==='cat'){rForm(e)}light()}));
 $('#pPass').onclick=()=>{const e=cur();if(!gate(e).pass||e.t2)return;e.t2=new Date();gen(e);log('Lolos gerbang T2',e.id+' · AI menyusun '+chans(e).length+' kanal');ICC.toast('✓ '+e.id+' lolos T2 · draf '+chans(e).length+' kanal disusun','g');light();if(window.ICCuser)agenSrv(e)};
 $('#pAsk').onclick=()=>{const e=cur(),g=gate(e);if(e.unit){pkuAsk(e,g);return}log('Minta klarifikasi',e.id+(g.miss.length?' · kosong: '+g.miss.join(', '):''));ICC.toast('↩ Permintaan klarifikasi dikirim ke '+srcN(e)+(g.miss.length?' · '+g.miss.join(', '):''),'y')};
 $('#pMap').onclick=ev=>{const c=ev.target.closest('[data-c]');if(!c)return;S.ch=c.dataset.c;S.fr=0;rOut(cur())};
 $('#pCs').onclick=ev=>{const c=ev.target.closest('tr[data-c]');if(!c)return;S.ch=c.dataset.c;S.fr=0;rOut(cur());$('#pMap').scrollIntoView({behavior:'smooth',block:'center'})};
 $('#pSty').onclick=ev=>{const t=ev.target.closest('[data-sty]');if(!t)return;const v=t.dataset.sty;if(v==='nofoto'){delete cur().foto}else{S.sty=v;S.fr=0;log('Gaya poster: '+(v==='kor'?'Korporat':'Operasional'),cur().id)}rOut(cur())};
 $('#pSty').onchange=ev=>{const f=ev.target.files&&ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{cur().foto=r.result;log('Foto poster diunggah',cur().id+' · '+f.name);rOut(cur())};r.readAsDataURL(f)};
 $('#pFr').onclick=ev=>{const s=ev.target.closest('[data-i]');if(!s)return;S.fr=+s.dataset.i;rOut(cur())};
 $('#pDev').onclick=ev=>{const t=ev.target.closest('[data-f]');if(!t)return;S.fr=Math.min(frames(S.ch)-1,Math.max(0,S.fr+ +t.dataset.f));rOut(cur())};
 $('#pX').oninput=()=>{const e=cur(),o=oc(e,S.ch);o.cap=$('#pX').value;o.ed=true;o.rev=false;rOut(e);rCs(e)};
 $('#pRev').onchange=()=>{const e=cur(),o=oc(e,S.ch);o.rev=$('#pRev').checked;log(o.rev?'Review manusia':'Review dicabut',e.id+' · '+CH[S.ch][0]);rOut(e);rCs(e)};
 $('#pPub').onclick=()=>{const e=cur();if(publish(e,S.ch)){ICC.toast(S.ch==='maps'?'✓ Info penutupan lajur terkirim ke Waze & Google Maps (simulasi)':'✓ '+CH[S.ch][0]+' terbit (simulasi)','g');light()}};
 $('#pAll').onclick=()=>{const e=cur();const n=chans(e).filter(k=>{const o=oc(e,k);return o.rev&&!(o.pub&&o.pub.ver===e.ver)&&publish(e,k)}).length;ICC.toast('⇉ '+n+' kanal terbit serempak (simulasi)','g');light()};
 $('#pCopy').onclick=()=>{navigator.clipboard?.writeText($('#pX').value).catch(()=>{});ICC.toast('⧉ '+CH[S.ch][5]+' '+CH[S.ch][0]+' disalin','b')};
 $('#pPng').onclick=png;
 $('#pAp').onclick=()=>{const e=cur(),cs=chans(e).filter(k=>okCh(e,k));{const M={x:'X',th:'TH',fb:'FB',ig_feed:'IG',wa:'WA',web:'WEB',app:'APP',dms:'VMS',tt:'TT',maps:'WAZE'},pk={};cs.forEach(k=>{if(M[k]&&!pk[M[k]])pk[M[k]]=oc(e,k).cap||''});window.ICCapExtra={kanal:Object.keys(pk),perKanal:pk,sasaran:cs.includes('app')?sasaran(e):null}}ICC.addAp&&ICC.addAp(CAT[e.cat].op?'INFO':'RILIS',e.cat==='klar'?'kr':'in','Multichannel · '+cs.length+' kanal · lolos T2 '+hm(e.t2),e.id+' · '+(e.pk||CAT[e.cat].n),oc(e,'x').cap||'');apLink(e);log('Diajukan ke approval',e.id+' · '+cs.length+' kanal');ICC.toast('✓ '+e.id+' diajukan ke Review & Approval','g')};
 $('#pQ').onclick=ev=>{const r=ev.target.closest('tr[data-id]');if(!r)return;S.eid=r.dataset.id;S.fr=0;render();$('#pbv .pb-f').scrollIntoView({behavior:'smooth',block:'start'})};
 $('#pNew').onclick=()=>{const e={id:'ENT-'+String(E.length+1).padStart(3,'0'),cat:'pres',st:'Rencana',ruas:'',km:'',arah:'',nl:'4',cl:'',mu:'',se:'',pk:'',es:'',sa:'',src:0,up:upNow(),t0:new Date(),t1:new Date(),ver:1};E.unshift(e);S.eid=e.id;log('Entri baru',e.id);render()};
}

/* ================= Standar Informasi page ================= */
function STrender(){
 $('#stTags').innerHTML=[['DATA RESMI','#27D89A','terverifikasi'],['HIPOTESIS','#FFC928','perlu diuji'],['RANCANGAN','#4EA1FF','usulan'],['DEMO','#A78BFA','contoh']].map(t=>`<span style="--c:${t[1]}"><b>${t[0]}</b>${t[2]}</span>`).join('');
 $('#stP').innerHTML=[['1','Satu sumber','data resmi dari pusat'],['2','Satu cek','lengkap sebelum terbit'],['3','Satu AI','menyusun tiap kanal'],['4','Semua kanal','yang dipakai pengguna'],['5','Satu dashboard','waktu tiap tahap']].map(p=>`<div><i>${p[0]}</i><b>${p[1]}</b><small>${p[2]}</small></div>`).join('');
 $('#stQ').innerHTML=`<div class="st-q">${[['Lengkap','lokasi, arah, lajur, jadwal, status',''],['Tepat waktu','cukup awal untuk ubah rencana',''],['Konsisten','sama di semua kanal',''],['Kredibel','resmi, ada sumber & jam update',''],['Ada di kanal pengguna','IG, X, Maps, WA, dll.','']].map((q,i)=>`<div><i>${i+1}</i><b>${q[0]}</b><span>${q[1]}</span><small>${q[2]}</small></div>`).join('')}</div><p class="pb-rule">Berhasil = pengguna bisa memutuskan, bukan sekadar “sudah diunggah”.</p>`;
 $('#stG').innerHTML=[['WAJIB','KM · arah · lajur · jadwal · status','Kosong = post ditahan','no'],['JIKA ADA DATA','Estimasi waktu / antrean','Kosong = “belum diketahui”','y'],['JIKA ADA','Saran: lebih awal, geser jam, rute lain','','y'],['SELALU','Label resmi · jam update · tautan '+APP,'','ok']].map(g=>`<div class="st-g ${g[3]}"><small>${g[0]}</small><b>${esc(g[1])}</b><span>${esc(g[2])}</span></div>`).join('');
 $('#stT').innerHTML=`<div class="st-chain">${[['T0','Di lapangan',''],['T1','Masuk pusat',OPS],['T2','Lengkap',''],['T3','Terbit',''],['T4','Dipakai pengguna','']].map((t,i)=>`<div><b>${t[0]}</b><span>${esc(t[1])}</span><small>${esc(t[2])}</small></div>${i<4?`<em>Δ ${['lapangan','persetujuan','distribusi','adopsi'][i]}</em>`:''}`).join('')}</div>
  <table class="s-tbl pb-q" style="margin-top:12px"><tr><th>Informasi</th><th>T1 → T2</th><th>T2 → T3</th><th>Tertahan di</th></tr>${E.map(e=>{const g=gate(e);const hb=!e.t2?(g.pass?'<span class="y">persetujuan</span>':'<span class="no">data belum lengkap</span>'):!e.t3?'<span class="y">belum terbit</span>':'<span class="ok">✓ selesai</span>';return `<tr><td><b>${esc(e.pk||e.id)}</b></td><td>${dmin(e.t1,e.t2)}</td><td>${dmin(e.t2,e.t3)}</td><td>${hb}</td></tr>`}).join('')}</table>`;
 $('#stK').innerHTML=`<div class="st-k">${[['Data dari pusat','AI tidak membuat fakta'],['Cek fakta otomatis','dicocokkan dengan sumber'],['Disetujui manusia','sebelum terbit'],['Tercatat','siapa, kapan, apa'],['Diperbarui serentak','saat status berubah']].map((k,i)=>`<div><i>${i+1}</i><b>${k[0]}</b><span>${k[1]}</span></div>`).join('')}</div>`;
 const ms=E.map(M),avg=a=>{a=a.filter(x=>x!=null);return a.length?Math.round(a.reduce((s,x)=>s+x,0)/a.length):null};const lat=avg(ms.map(m=>m.lat)),acc=avg(ms.map(m=>m.acc)),con=avg(ms.map(m=>m.cons)),cmp=avg(ms.map(m=>m.pct)),ld=avg(ms.map(m=>m.lead));
 $('#stKpi').innerHTML=`<div class="st-kpi one"><div>${[['Waktu ke terbit','',lat!=null?lat+' mnt':'—'],['Kelengkapan','',cmp+'%'],['Konsisten antarkanal','',con!=null?con+'%':'—'],['Akurasi fakta','target 100%',acc!=null?acc+'%':'—'],['Terbit lebih awal','sebelum mulai',ld!=null?ld+' jam':'—'],['Pengguna memutuskan tepat','uji A/B','belum diukur'],['Pertanyaan berulang','call center','belum diukur'],['Klik ke '+APP,'','belum diukur']].map(r=>`<p><b>${esc(r[0])}</b><span>${esc(r[1])}</span><em>${r[2]}</em></p>`).join('')}</div></div>`;
 const R=[OPS,'Media Center / Corcom','TI','CX','Pemeliharaan','Operasi ruas'];
 $('#stR').innerHTML=`<tr><th>Tahap / aktivitas</th>${R.map(r=>`<th>${esc(r)}</th>`).join('')}<th>SLA</th></tr>`+[['T0 · Rencana & status pekerjaan di lapangan','I – – – A/R C'],['T1 · Data masuk satu sumber','A/R – C – C –'],['T2 · Gerbang isi & persetujuan','R A – C C –'],['T3 · Distribusi ke kanal','C A/R R – – –'],['Pemeliharaan sistem & akses API','C C A/R – – –'],['Umpan balik keluhan → operasi ruas','I C – A/R C R'],['Evaluasi KPI arus informasi','R R C A C I']].map(r=>`<tr><td>${r[0]}</td>${r[1].split(' ').map(v=>`<td class="st-r ${v.includes('A')?'a':v.includes('R')?'r':''}">${v}</td>`).join('')}<td>dari baseline</td></tr>`).join('');
 $('#stRm').innerHTML=`<div class="st-rm">${[['FASE 1','1 ruas · pekerjaan jalan',['Semua post disetujui manusia']],['FASE 2','2 ruas · + insiden',['Persetujuan untuk kategori sensitif']],['FASE 3','Semua ruas · Maps/Waze',['Terhubung call center']]].map((f,i)=>`<div class="${i===0?'on':''}"><small>${f[0]}</small><b>${f[1]}</b><ul>${f[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><div class="st-gate"><b>Naik fase jika</b>${[['✓','akurasi 100%'],['✓','lebih cepat dari sebelumnya'],['✓','isi selalu lengkap'],['✓','tidak ada info salah yang viral']].map(x=>`<span><i>${x[0]}</i>${x[1]}</span>`).join('')}</div>`;
 const isE=l=>/eskal|pimpinan|dinaikkan/i.test(l.a+' '+l.d),LV=STrender.f==='e'?LOG.filter(isE):LOG;
 $('#stLf').innerHTML=[['','Semua'],['e','Eskalasi · '+LOG.filter(isE).length]].map(([k,v])=>`<span class="s-chip ${(STrender.f||'')===k?'on':''}" data-f="${k}" style="cursor:pointer;margin-right:4px">${v}</span>`).join('');
 $$('#stLf [data-f]').forEach(x=>x.onclick=()=>{STrender.f=x.dataset.f;STrender()});
 $('#stLc').textContent=' '+LV.length+' aktivitas';$('#stL').innerHTML='<tr><th>Jam</th><th>Aksi</th><th>Detail</th></tr>'+(LV.map(l=>`<tr><td>${hm(l.t)}</td><td>${esc(l.a)}</td><td>${esc(l.d)}</td></tr>`).join('')||'<tr><td colspan="3" class="s-empty">Belum ada aktivitas.</td></tr>');
 if(!STrender.b){STrender.b=1;$('#stBack').onclick=()=>window.ICCshow('dash');$('#stCsv').onclick=()=>{const csv='Jam,Aksi,Detail\n'+LOG.map(l=>[hm(l.t),l.a,l.d].map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');saveFile('audit_trail_multichannel.csv',new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}))}}}
window.STrender=()=>{if(!bound){bound=false;bind()}STrender()};
/* one place to create posts: dashboard CTA and the old "AI Content Studio" menu lead here */
{const cta=document.querySelector('.cta');if(cta){cta.onclick=()=>{window.ICCshow('pb');bind();$('#pNew').click();toPrev()}}
 const nv=[...document.querySelectorAll('.nv')].find(n=>n.textContent.includes('AI Content Studio'));nv&&nv.remove();
 const sd=document.getElementById('pStd');sd&&(sd.onclick=()=>window.ICCshow('std'))}
}
