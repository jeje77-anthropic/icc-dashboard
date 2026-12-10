{
/* Studio Post Media Sosial: standardized post templates + per-platform mockups. DEMO. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICC=window.ICC,BRAND='{{BRAND}}',HANDLE='{{HANDLE}}',OPS='{{OPS}}',APP='{{APP}}';
const INI=BRAND.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),HN=HANDLE.replace('@','');
const PII=/@\w{2,}|\b[A-Z][a-z]+ [A-Z]\.|\b08\d{7,}|\b\d{16}\b/;
const RUAS=['Jakarta–Cikampek','Japek Elevated (MBZ)','Jagorawi','Cipularang','Padaleunyi','Palikanci','Cipali','Semarang ABC','Surabaya–Gempol','Dalam Kota Jakarta','JORR','Bali Mandara'];
const TPL={
 lalin:{n:'Info Lalu Lintas',c:'#4EA1FF',i:'🚗',h:'Lalu lintas padat di ruas Jakarta–Cikampek',s:'Volume kendaraan meningkat menjelang akhir pekan. Kecepatan rata-rata 20–30 km/jam.',p:['Padat merayap KM 20–34','Gunakan lajur kiri untuk kecepatan rendah','Pastikan saldo uang elektronik cukup'],cta:`Pantau kondisi terkini di ${APP}`,r:'Jakarta–Cikampek',km:'KM 20–34',a:'Arah Cikampek',g:'#InfoTol #LaluLintas'},
 ganggu:{n:'Gangguan Lalu Lintas',c:'#FF6473',i:'⚠',h:'Kendaraan mogok, lajur 1 ditutup sementara',s:'Petugas sedang melakukan evakuasi. Pengguna jalan diimbau berhati-hati.',p:['Lajur 1 ditutup sementara','Petugas derek sudah di lokasi','Kurangi kecepatan saat mendekati lokasi'],cta:'Ikuti arahan petugas di lapangan',r:'Jagorawi',km:'KM 12',a:'Arah Bogor',g:'#InfoTol #HatiHati'},
 rekayasa:{n:'Rekayasa Lalu Lintas',c:'#FF9F43',i:'⇄',h:'Contraflow diberlakukan di KM 47–61',s:'Diberlakukan untuk mengurai kepadatan. Waktu dapat berubah sesuai kondisi.',p:['Mulai pukul 15.00 WIB, situasional','Contraflow KM 47 s.d. KM 61','Ikuti rambu & arahan petugas'],cta:'Rencanakan perjalanan Anda',r:'Jakarta–Cikampek',km:'KM 47–61',a:'Arah Cikampek',g:'#InfoTol #Contraflow'},
 pml:{n:'Pemeliharaan Jalan',c:'#FFC928',i:'🛠',h:'Perbaikan jalan pada malam hari',s:'Untuk keselamatan dan kenyamanan, dilakukan perbaikan perkerasan jalan.',p:['22.00–05.00 WIB, 9–12 Des 2026','Lajur 2 ditutup bergantian','Kecepatan maks. 40 km/jam di area kerja'],cta:'Mohon maaf atas ketidaknyamanannya',r:'Cipularang',km:'KM 92–96',a:'Arah Jakarta',g:'#InfoTol #Pemeliharaan'},
 maaf:{n:'Permohonan Maaf',c:'#A78BFA',i:'🙏',h:'Mohon maaf atas kendala transaksi di gerbang tol',s:'Kendala pada perangkat pembaca kartu sudah ditangani petugas.',p:['Petugas siaga di gerbang','Transaksi kembali normal','Laporkan kendala melalui kanal resmi'],cta:'Terima kasih atas kesabaran Anda',r:'Jakarta–Cikampek',km:'GT Cikarang Utama',a:'',g:'#InfoTol'},
 klar:{n:'Klarifikasi',c:'#2DD4BF',i:'✓',h:'Klarifikasi: video antrean panjang bukan kejadian hari ini',s:'Berdasarkan pengecekan, video yang beredar merupakan rekaman lama.',p:['Kondisi gerbang saat ini lancar','Video yang beredar rekaman lama','Rujuk informasi dari kanal resmi'],cta:'Cek fakta sebelum membagikan',r:'Palikanci',km:'GT Palimanan',a:'',g:'#CekFakta #InfoTol'},
 apr:{n:'Apresiasi',c:'#27D89A',i:'★',h:'Terima kasih, petugas lapangan!',s:'Apresiasi pengguna jalan untuk respons cepat petugas di lapangan.',p:['Respons petugas kurang dari 10 menit','Evakuasi berjalan aman','Layanan siaga 24 jam'],cta:'Bersama menjaga perjalanan yang aman',r:'Palikanci',km:'',a:'',g:'#TerimaKasih #InfoTol'},
 lay:{n:'Info Layanan',c:'#38BDF8',i:'ℹ',h:'Isi saldo uang elektronik di rest area',s:'Layanan isi ulang tersedia di rest area sepanjang ruas.',p:['Tersedia di rest area terdekat','Cek saldo sebelum masuk gerbang','Gunakan kartu yang sama untuk keluar'],cta:'Perjalanan lancar dimulai dari saldo cukup',r:'Cipali',km:'',a:'',g:'#InfoTol #TipsPerjalanan'}};
const LOCREQ=new Set(['lalin','ganggu','rekayasa','pml']),VERREQ=new Set(['ganggu','rekayasa','klar','maaf']);
/* key: [name, ratio label, w, h, caption max, chip color, chip text] */
const FM={ig_feed:['Instagram Feed','1:1',1080,1080,2200,'#dd2a7b','IG'],ig_car:['Instagram Carousel','4:5',1080,1350,2200,'#dd2a7b','IG'],ig_story:['IG Story / Reels','9:16',1080,1920,0,'#dd2a7b','IG'],x:['X','16:9',1080,608,280,'#000','X'],fb:['Facebook','1.91:1',1080,565,5000,'#1877f2','f'],tt:['TikTok','9:16',1080,1920,2200,'#111','TT'],th:['Threads','4:5',1080,1350,500,'#5b3fd6','@'],wa:['WhatsApp Channel','1:1',1080,1080,1024,'#25d366','WA']};
const chi=k=>`<span class="mi-chi" style="background:${FM[k][5]}">${FM[k][6]}</span>`;
const now=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const tgl=()=>new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
let S={tpl:'rekayasa',ch:new Set(['ig_feed','ig_car','ig_story','x','wa']),tab:'ig_feed',slide:0,cap:{},ed:new Set(),id:null};
let Q=[{id:'P-118',t:'Contraflow KM 47–61 diberlakukan',tpl:'rekayasa',ch:['x','ig_story','wa'],st:'pub',w:'13:05'},{id:'P-119',t:'Perbaikan jalan malam hari KM 92–96',tpl:'pml',ch:['ig_car','x','fb'],st:'sched',w:'Hari ini 20:00'},{id:'P-120',t:'Klarifikasi: video antrean panjang bukan kejadian hari ini',tpl:'klar',ch:['x','ig_feed','th'],st:'appr',w:'Segera setelah disetujui'},{id:'P-121',t:'Terima kasih, petugas lapangan!',tpl:'apr',ch:['ig_feed'],st:'draft',w:'—'},{id:'P-122',t:'Isi saldo uang elektronik di rest area',tpl:'lay',ch:['ig_story','wa'],st:'draft',w:'—'}];
const STN={draft:['Draf','#9fb3cf'],appr:['Menunggu approval','#FFC928'],sched:['Terjadwal','#4EA1FF'],pub:['Terbit','#27D89A']};
let qf='',bound=false;
const val=id=>$('#'+id).value.trim();
const D=()=>{const T=TPL[S.tpl];return{T,h:val('pH'),s:val('pS'),r:val('pR'),km:val('pKm'),a:val('pA'),t:val('pT')||now(),p:val('pP').split('\n').map(x=>x.trim()).filter(Boolean),cta:val('pC'),v:val('pV'),g:val('pG')}};

/* ---------- artwork (rendered in 1080px design space) ---------- */
function art(d,k,slide){const f=FM[k],W=f[2],H=f[3],ty=H<700?'land':H>1500?'tall':H>1200?'port':'sq';const T=d.T;
 const top=`<div class="pa-top"><span class="pa-logo" data-n="1">${INI}</span><div class="pa-br"><b>${esc(BRAND)}</b><small>Info resmi · ${esc(HANDLE)}</small></div><div class="pa-ts" data-n="2">Update <b>${esc(d.t)} WIB</b><small>${tgl()}</small></div></div>`;
 const tag=`<div class="pa-tag" data-n="3"><i>${T.i}</i>${esc(T.n)}</div>`;
 const hd=`<div class="pa-h" data-n="4">${esc(d.h||'Headline rilis')}</div>`;
 const loc=d.r||d.km?`<div class="pa-loc" data-n="5">${d.r?`<span class="pa-sign">TOL ${esc(d.r.toUpperCase())}</span>`:''}${d.km?`<span class="pa-km">${esc(d.km)}</span>`:''}${d.a?`<span class="pa-ar">→ ${esc(d.a)}</span>`:''}</div>`:'';
 const sub=d.s?`<div class="pa-sub">${esc(d.s)}</div>`:'';
 const pts=d.p.length?`<div class="pa-pts" data-n="6">${d.p.slice(0,4).map((x,i)=>`<div class="pa-pt"><i>${i+1}</i><span>${esc(x)}</span></div>`).join('')}</div>`:'';
 const ft=`<div class="pa-ft" data-n="7"><span>${esc(d.cta||'')}</span><span>Info resmi: <b>${esc(HANDLE)}</b> · ${esc(APP)}</span></div>`;
 let body;
 if(k==='ig_car'){const n=slide%3;body=n===0?top+tag+hd+loc+sub+`<div class="pa-swipe">Geser untuk detail →</div>`+ft:n===1?top+`<div class="pa-tag" data-n="3"><i>${T.i}</i>Yang perlu diketahui</div><div class="pa-h sm">${esc(d.h)}</div>`+pts+ft:top+`<div class="pa-tag" data-n="3"><i>${T.i}</i>Saran perjalanan</div><div class="pa-h sm">${esc(d.cta||'Rencanakan perjalanan Anda')}</div>${loc}<div class="pa-pts"><div class="pa-pt"><i>i</i><span>Kondisi terkini di ${esc(APP)} dan ${esc(HANDLE)}</span></div><div class="pa-pt"><i>!</i><span>Ikuti rambu dan arahan petugas di lapangan</span></div></div>`+ft}
 else if(ty==='land')body=top+`<div class="pa-cols"><div>${tag+hd+loc}</div><div>${pts||sub}</div></div>`+ft;
 else body=top+tag+hd+loc+sub+pts+ft;
 return `<div class="pa ${ty}${$('#pGrid')?.checked?' grid':''}" style="--c:${T.c};height:${H}px">${body}${$('#pGrid')?.checked?`<div class="pa-safe ${ty}"></div>`:''}</div>`}
const scaled=(d,k,w,slide=0)=>{const f=FM[k],s=w/f[2];return `<div class="pz" style="width:${w}px;height:${Math.round(f[3]*s)}px"><div style="transform:scale(${s});transform-origin:0 0;width:1080px">${art(d,k,slide)}</div></div>`};
const capHtml=(t,max)=>esc(t.length>max?t.slice(0,max).replace(/\s\S*$/,'')+'…':t).replace(/(#\w+)/g,'<i class="ht">$1</i>').replace(/\n/g,'<br>');

/* ---------- platform chrome ---------- */
function device(d,k){const cap=S.cap[k]||'',W=300,av=`<span class="pm-av">${INI}</span>`;
 if(k==='ig_feed'||k==='ig_car'){const car=k==='ig_car';return `<div class="pm-ph"><div class="pm-bar">9:41<span>▮▮▮ ◔</span></div><div class="pm-igh">${av}<div><b>${HN}</b><small>Tol ${esc(d.r||'')}</small></div><span class="pm-r">⋯</span></div><div class="pm-img">${scaled(d,k,W,S.slide)}${car?`<span class="pm-cnt">${S.slide%3+1}/3</span><span class="pm-nav l" data-s="-1">‹</span><span class="pm-nav r" data-s="1">›</span>`:''}</div><div class="pm-iga"><span>♡</span><span>💬</span><span>➤</span>${car?`<span class="pm-dots">${[0,1,2].map(i=>`<i class="${i===S.slide%3?'on':''}"></i>`).join('')}</span>`:''}<span class="pm-r">⌑</span></div><div class="pm-cap"><b>${HN}</b> ${capHtml(cap,140)} <span class="pm-mu">selengkapnya</span></div><div class="pm-mu pm-t">Baru saja</div></div>`}
 if(k==='ig_story'||k==='tt'){const tt=k==='tt';return `<div class="pm-ph dk"><div class="pm-img">${scaled(d,k,W)}</div>${tt?`<div class="pm-ttr">${av}<span>♥<small>0</small></span><span>💬<small>0</small></span><span>↗<small>Bagikan</small></span></div><div class="pm-ttb"><b>@${HN}</b><p>${capHtml(cap,90)}</p><small>♫ suara asli · ${esc(BRAND)}</small></div>`:`<div class="pm-sth"><div class="pm-pr"><i class="on"></i><i></i><i></i></div><div class="pm-stu">${av}<b>${HN}</b><small>1 mnt</small><span class="pm-r">✕</span></div></div><div class="pm-stl">🔗 Info lengkap</div><div class="pm-stb"><span>Kirim pesan</span>♡ ➤</div>`}</div>`}
 if(k==='x'||k==='th'){const th=k==='th';return `<div class="pm-ph"><div class="pm-bar">9:41<span>▮▮▮ ◔</span></div><div class="pm-x">${av}<div class="pm-xb"><div><b>${esc(BRAND)}</b> <span class="pm-vf">✓</span> <small class="pm-mu">${th?'':HANDLE+' · '}1m</small></div><p>${capHtml(cap,th?500:280)}</p><div class="pm-xi">${scaled(d,k,W-52)}</div><div class="pm-xa"><span>💬</span><span>⇄</span><span>♡</span>${th?'':'<span>📊</span>'}<span>↗</span></div></div></div></div>`}
 if(k==='fb')return `<div class="pm-ph"><div class="pm-bar">9:41<span>▮▮▮ ◔</span></div><div class="pm-igh">${av}<div><b>${esc(BRAND)}</b><small>Baru saja · 🌐</small></div><span class="pm-r">⋯</span></div><div class="pm-fbt">${capHtml(cap,200)}</div><div class="pm-img">${scaled(d,k,W)}</div><div class="pm-fba"><span>👍 Suka</span><span>💬 Komentari</span><span>↗ Bagikan</span></div></div>`;
 return `<div class="pm-ph wa"><div class="pm-wah">‹ ${av}<div><b>${esc(BRAND)}</b><small>Saluran · pengikut</small></div></div><div class="pm-wab"><div class="pm-bub">${scaled(d,k,W-40)}<p>${capHtml(cap,400).replace(/\*([^*]+)\*/g,'<b>$1</b>')}</p><small>${esc(d.t)}</small></div><div class="pm-rx">👍 🙏</div></div></div>`}

/* ---------- caption per channel ---------- */
function caption(d,k){const T=d.T,lc=[d.r?'Tol '+d.r:'',d.km,d.a].filter(Boolean).join(' · ');const pts=d.p.slice(0,4).map(x=>'• '+x).join('\n');
 if(k==='x'){const tail=' '+d.g;let t=`[${T.n.toUpperCase()}] ${d.h}${lc?' · '+lc:''}. ${d.s} (Update ${d.t} WIB)`.replace(/\s+/g,' ');if((t+tail).length>280){t=t.slice(0,280-tail.length-1);t=t.slice(0,t.lastIndexOf(' '))+'…'}return (t+tail).trim()}
 if(k==='wa')return `${T.i} *${T.n.toUpperCase()}*\n*${d.h}*\n${lc?'📍 '+lc+'\n':''}🕒 Update ${d.t} WIB\n\n${d.s}\n\n${pts}\n\n${d.cta}\nInfo resmi: ${HANDLE} · ${APP}`;
 if(k==='th')return `${T.i} ${d.h}\n\n${d.s}${lc?'\n📍 '+lc:''}\n🕒 Update ${d.t} WIB\n\n${d.cta} ${d.g}`;
 if(k==='tt')return `${T.i} ${d.h}${lc?' 📍 '+lc:''}. ${d.cta} ${d.g} #fyp`;
 if(k==='ig_story')return `Stiker tautan: Info lengkap → ${HANDLE}\nTeks layar: ${d.h}`;
 return `${T.i} ${T.n.toUpperCase()} | ${d.h}\n\n${lc?'📍 '+lc+'\n':''}🕒 Update ${d.t} WIB · ${tgl()}\n\n${d.s}\n\n${pts}\n\n${d.cta}\n\nInfo resmi: ${HANDLE} · ${APP}\n${d.g}`}
const alt=d=>`Kartu informasi ${d.T.n.toLowerCase()} ${BRAND}: ${d.h}.${d.r?' Lokasi Tol '+d.r+(d.km?' '+d.km:'')+'.':''} ${d.p.slice(0,4).join('; ')}. Update ${d.t} WIB.`;

/* ---------- checks ---------- */
function checks(d){const all=[d.h,d.s,d.cta,...d.p,...[...S.ch].map(k=>S.cap[k]||'')].join(' ');const C=[];
 C.push([d.h.length>0&&d.h.length<=60,'Headline '+d.h.length+'/60 karakter','Headline '+(d.h.length?d.h.length+' karakter, maks. 60':'kosong')]);
 C.push([d.p.length>=1&&d.p.length<=4&&d.p.every(x=>x.length<=70),'Poin informasi '+d.p.length+' (maks. 4, ≤70 karakter)','Poin informasi harus 1–4 baris, masing-masing ≤70 karakter']);
 if(LOCREQ.has(S.tpl))C.push([!!(d.r&&d.km),'Lokasi lengkap: ruas + KM/gerbang','Template ini wajib mencantumkan ruas dan KM/gerbang']);
 C.push([!!d.t,'Cap waktu update tercantum','Cap waktu update wajib diisi']);
 C.push([!(VERREQ.has(S.tpl)&&d.v==='no'),d.v==='no'?'Sumber belum terverifikasi (diizinkan untuk template ini)':'Fakta operasional dari sumber terverifikasi','Template '+d.T.n+' wajib bersumber data terverifikasi']);
 C.push([!PII.test(all.replace(new RegExp(HANDLE,'g'),'')),'Tidak memuat data pribadi (nama, akun, nomor)','Terdeteksi data pribadi: hapus nama/akun/nomor']);
 const nt=(d.g.match(/#\w+/g)||[]).length;C.push([nt<=5,'Hashtag '+nt+' (maks. 5)','Hashtag terlalu banyak ('+nt+'), maks. 5']);
 C.push([val('pAlt').length>=20,'Alt text tersedia untuk aksesibilitas','Alt text wajib diisi (min. 20 karakter)']);
 [...S.ch].forEach(k=>{const mx=FM[k][4],n=(S.cap[k]||'').length;if(mx)C.push([n<=mx,FM[k][0]+': '+n+'/'+mx+' karakter',FM[k][0]+' melebihi '+mx+' karakter']);});
 C.push([S.ch.size>0,S.ch.size+' kanal · rasio & ukuran sesuai standar','Pilih minimal satu kanal']);
 C.push([true,'Warna, tipografi & tata letak mengikuti template resmi','']);
 $('#pChk').innerHTML='<b>✦ Cek standar post</b>'+C.map(c=>`<div class="${c[0]?'ok':'no'}">${c[0]?'✓ '+c[1]:'✗ '+c[2]}</div>`).join('');
 const ok=C.every(c=>c[0]);$('#pGo').disabled=!ok;return ok}

/* ---------- render ---------- */
function fill(t,keep){const T=TPL[t];S.tpl=t;if(!keep){$('#pH').value=T.h;$('#pS').value=T.s;$('#pR').value=T.r;$('#pKm').value=T.km;$('#pA').value=T.a;$('#pP').value=T.p.join('\n');$('#pC').value=T.cta;$('#pG').value=T.g;$('#pV').value='ops';$('#pT').value=now()}S.ed.clear();S.altEd=false}
function regen(){const d=D();[...S.ch].forEach(k=>{if(!S.ed.has(k))S.cap[k]=caption(d,k)});if(!S.altEd)$('#pAlt').value=alt(d)}
function draw(){const d=D();if(!S.ch.has(S.tab))S.tab=[...S.ch][0]||'';
 $('#pTp').innerHTML=Object.entries(TPL).map(([k,T])=>`<div class="pb-tc ${k===S.tpl?'on':''}" data-t="${k}" style="--c:${T.c}"><i>${T.i}</i><span>${T.n}</span></div>`).join('');
 $('#pCh').innerHTML=Object.keys(FM).map(k=>`<span data-c="${k}" class="${S.ch.has(k)?'on':''}">${chi(k)}${FM[k][0]}<small>${FM[k][1]}</small></span>`).join('');
 $('#pTab').innerHTML=[...S.ch].map(k=>`<span data-c="${k}" class="${k===S.tab?'on':''}">${FM[k][0]}</span>`).join('');
 $('#pHc').textContent=d.h.length+'/60';$('#pHc').style.color=d.h.length>60?'#fca5a5':'';
 if(!S.tab){$('#pDev').innerHTML='<div class="s-empty">Pilih minimal satu kanal terbit.</div>';$('#pSpec').textContent='';$('#pX').value='';checks(d);return}
 const f=FM[S.tab];$('#pSpec').innerHTML=`${chi(S.tab)} ${f[0]} · rasio <b>${f[1]}</b> · ${f[2]}×${Math.round(f[2]*({'1:1':1,'4:5':1.25,'9:16':16/9,'16:9':9/16,'1.91:1':1/1.91}[f[1]]))} px${S.tab==='ig_car'?' · 3 slide':''}`;
 $('#pDev').innerHTML=device(d,S.tab);
 if(document.activeElement!==$('#pX'))$('#pX').value=S.cap[S.tab]||'';cc();checks(d)}
const cc=()=>{const n=$('#pX').value.length,mx=FM[S.tab]?.[4];$('#pCc').textContent=n+(mx?' / '+mx:'')+' karakter';$('#pCc').style.color=mx&&n>mx?'#fca5a5':''};
function kpi(){const c=s=>Q.filter(q=>q.st===s).length;const K=[['Draf',c('draft'),'siap disusun'],['Menunggu approval',c('appr'),'perlu persetujuan'],['Terjadwal',c('sched'),'hari ini'],['Terbit 24 jam',c('pub'),'semua kanal'],['Template resmi',Object.keys(TPL).length,'jenis rilis'],['Format kanal',Object.keys(FM).length,'rasio terstandar']];
 $('#pK').innerHTML=K.map(k=>`<div class="s-kp"><small>${k[0]}</small><b>${k[1]}</b><span class="pb-ks">${k[2]}</span></div>`).join('')}
function queue(){const L=Q.filter(q=>!qf||q.st===qf);
 $('#pQ').innerHTML=`<tr><th>ID</th><th>Judul</th><th>Template</th><th>Kanal</th><th>Jadwal</th><th>Status</th></tr>`+(L.map(q=>`<tr data-id="${q.id}" class="${q.id===S.id?'on':''}"><td>${q.id}</td><td><b>${esc(q.t)}</b></td><td><span class="pb-dot" style="background:${TPL[q.tpl].c}"></span>${TPL[q.tpl].n}</td><td>${q.ch.map(chi).join('')}</td><td>${esc(q.w)}</td><td><span class="pb-st" style="color:${STN[q.st][1]};border-color:${STN[q.st][1]}">${STN[q.st][0]}</span></td></tr>`).join('')||`<tr><td colspan="6" class="s-empty">Tidak ada post dengan status ini.</td></tr>`);
 $$('tr[data-id]',$('#pQ')).forEach(r=>r.onclick=()=>{const q=Q.find(x=>x.id===r.dataset.id);S.id=q.id;S.ch=new Set(q.ch);S.tab=q.ch[0];S.slide=0;fill(q.tpl);if(q.d)Object.entries(q.d).forEach(([k,v])=>$('#'+k).value=v);else $('#pH').value=q.t;regen();draw();queue();$('#pbv .pb-f').scrollIntoView({behavior:'smooth',block:'start'});ICC.toast('Dibuka di editor: '+q.id,'b')})}
function guide(){const sw=[['#0B2A5C','Navy utama'],['#06162D','Navy gelap'],['#FFC928','Kuning aksen'],['#FFFFFF','Putih teks'],['#0F7A3D','Hijau rambu']];
 $('#pGd').innerHTML=`<div class="pb-gs">${sw.map(s=>`<div><i style="background:${s[0]}"></i><b>${s[1]}</b><small>${s[0]}</small></div>`).join('')}</div>
 <div class="pb-gk"><b>Warna kategori</b><div>${Object.values(TPL).map(T=>`<span style="--c:${T.c}"><i></i>${T.n}</span>`).join('')}</div></div>
 <div class="pb-gl"><b>Anatomi post (aktifkan “anatomi &amp; safe area”)</b><ol><li>Logo &amp; identitas akun resmi, kiri atas</li><li>Cap waktu update (WIB + tanggal), kanan atas</li><li>Label kategori, warna sesuai jenis rilis</li><li>Headline Plus Jakarta Sans ExtraBold, maks. 60 karakter</li><li>Lokasi: rambu hijau ruas + KM/gerbang + arah</li><li>Poin informasi bernomor, maks. 4 poin</li><li>Footer: ajakan + kanal resmi</li></ol></div>
 <div class="pb-gl"><b>Aturan</b><ul><li>Margin aman 72 px; Story/Reels kosongkan 250 px atas &amp; 340 px bawah</li><li>Tanpa foto/identitas pelapor, plat nomor atau wajah korban</li><li>Fakta operasional (KM, jam, status lajur) wajib dari ${esc(OPS)} / unit operasi</li><li>Satu pesan utama per post; carousel untuk detail</li><li>Semua post melalui approval sebelum terbit</li></ul></div>`}
function render(){bind();kpi();queue();regen();draw()}
window.PBrender=render;

/* open from other modules: {tpl,h,s,r,km,p,cta,ch} */
window.PBopen=o=>{window.ICCshow('pb');bind();fill(o.tpl&&TPL[o.tpl]?o.tpl:'lalin');S.id=null;if(o.h)$('#pH').value=o.h;if(o.s)$('#pS').value=o.s;if(o.r!=null){const m=RUAS.find(x=>o.r.toLowerCase().includes(x.toLowerCase().split(/[–( ]/)[0]));if(m)$('#pR').value=m}if(o.km!=null)$('#pKm').value=o.km;if(o.p)$('#pP').value=o.p.join('\n');if(o.cta)$('#pC').value=o.cta;if(o.ch&&o.ch.length){S.ch=new Set(o.ch);S.tab=o.ch[0]}S.slide=0;regen();draw();ICC.toast('Draf dibawa ke Studio Post · periksa mockup & cek standar','b')};

function bind(){if(bound)return;bound=true;
 $('#pR').innerHTML=RUAS.map(r=>`<option>${r}</option>`).join('');$('#pV option').textContent=`Laporan ${OPS} (terverifikasi)`;fill(S.tpl);guide();
 $('#pBack').onclick=()=>window.ICCshow('dash');
 $('#pTp').onclick=e=>{const t=e.target.closest('[data-t]');if(!t)return;fill(t.dataset.t);S.slide=0;regen();draw()};
 $('#pCh').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;const k=c.dataset.c;S.ch.has(k)?S.ch.delete(k):S.ch.add(k);if(S.ch.has(k))S.tab=k;regen();draw()};
 $('#pTab').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;S.tab=c.dataset.c;S.slide=0;draw()};
 $('#pDev').onclick=e=>{const n=e.target.closest('[data-s]');if(n){S.slide=(S.slide+3+ +n.dataset.s)%3;draw()}};
 ['pH','pS','pR','pKm','pA','pT','pP','pC','pV','pG'].forEach(id=>$('#'+id).addEventListener('input',()=>{regen();draw()}));
 $('#pGrid').onchange=draw;
 $('#pX').oninput=()=>{S.cap[S.tab]=$('#pX').value;S.ed.add(S.tab);cc();checks(D())};
 $('#pAlt').oninput=()=>{S.altEd=true;checks(D())};
 $('#pCap').onclick=()=>{S.ed.clear();S.altEd=false;regen();draw();ICC.toast('✦ Caption disusun ulang untuk '+S.ch.size+' kanal','b')};
 $('#pReset').onclick=()=>{fill(S.tpl);regen();draw()};
 $('#pNew').onclick=()=>{S.id=null;S.ch=new Set(['ig_feed','x','wa']);S.tab='ig_feed';fill('lalin');regen();draw();queue()};
 $('#pCopy').onclick=()=>{const t=$('#pX').value;navigator.clipboard?.writeText(t).catch(()=>{});ICC.toast('⧉ Caption '+(FM[S.tab]?.[0]||'')+' disalin','b')};
 $('#pDl').onclick=()=>{const d=D();ICC.modal(`<h2>⤓ Paket aset <span class="s-demo">DEMO</span></h2><p class="mt">Berkas yang akan dibuat per kanal saat terhubung ke renderer desain. Di mockup ini belum ada file yang diunduh.</p><table class="s-tbl" style="margin-top:10px"><tr><th>Berkas</th><th>Ukuran</th><th>Kanal</th></tr>${[...S.ch].flatMap(k=>{const f=FM[k],h=Math.round(f[2]*({'1:1':1,'4:5':1.25,'9:16':16/9,'16:9':9/16,'1.91:1':1/1.91}[f[1]]));const base=(S.id||'P-new')+'_'+k;return (k==='ig_car'?[1,2,3].map(i=>[base+'_'+i+'.png',f[2]+'×'+h,f[0]]):[[base+'.png',f[2]+'×'+h,f[0]]]).concat([[base+'_caption.txt',(S.cap[k]||'').length+' karakter',f[0]]])}).map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')}</table><p class="mt" style="margin-top:8px">Alt text: ${esc(val('pAlt'))}</p><div class="mact"><button class="mb" onclick="ICC.closeModal()">Tutup</button></div>`,640)};
 const upsert=st=>{const d=D();const rec={t:d.h,tpl:S.tpl,ch:[...S.ch],st,w:st==='appr'?'Segera setelah disetujui':'—',d:{pH:d.h,pS:d.s,pR:d.r,pKm:d.km,pA:d.a,pP:d.p.join('\n'),pC:d.cta,pG:d.g,pV:d.v}};let q=S.id&&Q.find(x=>x.id===S.id);if(q)Object.assign(q,rec);else{q={id:'P-'+(123+Q.length-5),...rec};Q.unshift(q);S.id=q.id}kpi();queue();return q};
 $('#pSave').onclick=()=>{const q=upsert('draft');ICC.toast('Draf disimpan · '+q.id,'g')};
 $('#pGo').onclick=()=>{const d=D();if(!checks(d))return;const q=upsert('appr');ICC.addAp&&ICC.addAp(VERREQ.has(S.tpl)?'RILIS':'INFO',S.tpl==='klar'?'kr':'in','Post medsos · '+[...S.ch].map(k=>FM[k][0]).join(', '),d.T.n+' · '+d.h,S.cap[[...S.ch][0]]||'');ICC.toast('✓ '+q.id+' dikirim ke Review & Approval ('+S.ch.size+' kanal)','g')};
 $('#pQf').onclick=e=>{const s=e.target.closest('[data-f]');if(!s)return;qf=s.dataset.f;$$('#pQf>span').forEach(x=>x.classList.toggle('on',x===s));queue()};
}
}
