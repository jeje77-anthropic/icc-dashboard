/* Masuk sebagai Pusat atau Anak usaha (tanpa kata sandi).
   Anak usaha hanya melihat disposisi yang ditujukan ke unitnya, dengan tampilan yang sama. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PUB=['Unit Operasi Ruas','Unit Layanan Transaksi','Unit Layanan Digital','Unit Hukum & Klaim','Anak usaha · Operator Jalan Tol (Command Center, CCTV & layanan lalu lintas)','Anak usaha · Pemeliharaan Jalan','Anak usaha · Pengelola Rest Area','Anak usaha · Layanan Derek & Ambulans'];
let GC=null;
const groups=()=>{if(GC)return GC;if(typeof window.JMDISP!=='function')return GC=[['Anak usaha & unit',PUB]];
 const S=new Set(),rs=['Japek · KM 47','JORR · KM 21','Cipularang · KM 88','Surabaya–Gempol · KM 31','Semarang–Solo · KM 432','Bali Mandara','Palikanci','Jagorawi','Belmera','Balikpapan–Samarinda','Manado–Bitung','Pandaan–Malang','Solo–Ngawi','Ngawi–Kertosono','Kunciran–Cengkareng','—'],ks=['PJU','Perangkat CCTV / ITS','Fasilitas rest area','Layanan derek','Transaksi / saldo','Kondisi jalan','Aplikasi','Layanan petugas'];
 rs.forEach(ru=>ks.forEach(k=>{try{(JMDISP({ruas:ru,kat:k,x:''}).groups||[]).forEach(([,it])=>it.forEach(u=>S.add(u)))}catch(e){}}));
 const ORD=[['Anak usaha','Anak usaha pendukung'],['Regional','Regional'],['Pengelola ruas','Anak usaha pengelola ruas'],['Kantor pusat','Kantor pusat']];
 const G=ORD.map(([k,l])=>[l,[...S].filter(u=>u.startsWith(k+' · ')).sort()]).filter(g=>g[1].length);
 G.push(['Unit internal',PUB.filter(u=>!/^Anak usaha/.test(u))]);return GC=G};
const nm=u=>String(u||'').replace(/^(Anak usaha|Pengelola ruas|Regional|Kantor pusat|Unit internal) · /,'');
const ROLE='icc-role';
const getRole=()=>{try{return sessionStorage.getItem(ROLE)||'pusat'}catch(e){return 'pusat'}};
const setRole=v=>{try{sessionStorage.setItem(ROLE,v)}catch(e){}};

/* ---------- pilihan peran di halaman masuk ---------- */
function loginPick(){const go=$('#lgGo');if(!go||$('#lgRole'))return;
 const w=document.createElement('div');w.id='lgRole';w.className='lg-role';
 w.innerHTML=`<div class="lg-rl">Masuk sebagai</div>
 <div class="lg-rt"><button type="button" data-r="pusat" class="on"><b>Pusat</b><span>Corporate Communication</span></button><button type="button" data-r="unit"><b>Anak usaha / unit</b><span>Menerima disposisi</span></button></div>
 <select id="lgUnit" hidden>${groups().map(([g,it])=>`<optgroup label="${esc(g)}">${it.map(u=>`<option value="${esc(u)}">${esc(nm(u))}</option>`).join('')}</optgroup>`).join('')}</select>`;
 go.parentNode.insertBefore(w,go);
 ['lgEm','lgPw'].forEach(id=>{const i=document.getElementById(id);if(!i)return;const l=document.querySelector('label[for="'+id+'"]');l&&l.classList.add('lg-hide');const f=i.closest('.lg-f');f&&f.classList.add('lg-hide')});
 ['.lg-row','.lg-or','#lgSso'].forEach(q=>{const e=document.querySelector('#lgv '+q);e&&e.classList.add('lg-hide')});
 [...document.querySelectorAll('#lgv p,#lgv div')].forEach(e=>{if(e.children.length===0&&/^Gunakan email kantor/.test(e.textContent.trim()))e.textContent='Pilih peran Anda, lalu masuk.'});
 const nt=document.getElementById('lgNote');if(nt)nt.innerHTML='Mockup DEMO: tidak perlu email atau kata sandi.<br>Akses hanya untuk pegawai yang berwenang.';
 const btn=$$('[data-r]',w),sel=$('#lgUnit',w);
 const lab=()=>{const u=$('[data-r].on',w).dataset.r==='unit';sel.hidden=!u;go.lastChild&&go.lastChild.nodeType===3?go.lastChild.textContent=u?'Masuk ke portal unit':'Masuk ke Command Center':0};
 btn.forEach(b=>b.onclick=()=>{btn.forEach(x=>x.classList.toggle('on',x===b));lab()});
 go.addEventListener('click',()=>{const u=$('[data-r].on',w).dataset.r==='unit';setRole(u?sel.value:'pusat')},true);
 const f=go.closest('form');f&&f.addEventListener('submit',()=>{const u=$('[data-r].on',w).dataset.r==='unit';setRole(u?sel.value:'pusat')},true)}
loginPick();setTimeout(loginPick,300);

/* ---------- portal unit ---------- */
const main=$('.main');if(!main)return;
const sec=document.createElement('section');sec.className='slv unv';sec.id='unv';sec.hidden=true;main.appendChild(sec);
window.ICCV=window.ICCV||{};window.ICCV.un=['#unv','portal-unit','Disposisi Masuk','UNrender'];
let U=null,tab='op',sel=null;
const mine=()=>{const A=window.ADunit?ADunit.rows():[];const out=[];A.forEach(r=>(r.disp||[]).forEach((d,j)=>{if(d.to===U)out.push({r,d,j})}));return out.sort((a,b)=>(b.d.at||0)-(a.d.at||0))};
const stOf=d=>d.st==='selesai'?['Laporan terkirim','g']:d.ack?['Sedang ditangani','y']:['Belum diterima','r'];
function render(){if(!U)return;if(tab==='pk')return renderPk();const L=mine(),op=L.filter(x=>x.d.st!=='selesai'),dn=L.filter(x=>x.d.st==='selesai'),S=tab==='op'?op:dn;
 const cur=sel&&L.find(x=>x.r.id===sel.id&&x.j===sel.j);
 sec.innerHTML=`<div class="s-top"><h1>Disposisi Masuk</h1><span class="s-demo">DEMO DATA</span><span class="un-who">${esc(nm(U))}</span></div>
 <div class="un-g"><div class="s-c un-l"><div class="un-tabs"><button type="button" data-t="op" class="${tab==='op'?'on':''}">Perlu ditindaklanjuti <i>${op.length}</i></button><button type="button" data-t="dn" class="${tab==='dn'?'on':''}">Selesai <i>${dn.length}</i></button><button type="button" data-t="pk" class="${tab==='pk'?'on':''}">Info pekerjaan <i>${(window.PKUlist?PKUlist(U):[]).length}</i></button></div>
 ${S.length?S.map(x=>{const s=stOf(x.d);return`<div class="un-it ${cur&&cur.r.id===x.r.id&&cur.j===x.j?'on':''}" data-id="${esc(x.r.id)}" data-j="${x.j}"><div class="un-ih"><b>${esc(ADunit.tk(x.r))}</b><span class="ap ${s[1]}">${s[0]}</span></div><p>${esc(x.r.first||x.r.x)}</p><div class="un-im"><span>${esc(x.r.kat)} · ${esc(x.r.ruas)}</span>${x.d.st!=='selesai'&&window.ADtenggat?`<em>${esc(ADtenggat(x.d))}</em>`:''}</div></div>`}).join(''):`<p class="un-e">${tab==='op'?'Tidak ada disposisi yang perlu ditindaklanjuti.':'Belum ada disposisi yang selesai.'}</p>`}</div>
 <div class="s-c un-d">${cur?det(cur):'<p class="un-e">Pilih disposisi di kiri untuk melihat isi dan membalas ke Corporate Communication Pusat.</p>'}</div></div>`;
 $$('[data-t]',sec).forEach(b=>b.onclick=()=>{tab=b.dataset.t;sel=null;render()});
 $$('.un-it',sec).forEach(e=>e.onclick=()=>{sel={id:e.dataset.id,j:+e.dataset.j};render()});
 if(cur)bindDet(cur);badge(op.length)}
function det(x){const r=x.r,d=x.d,s=stOf(d);
 return`<div class="un-dh"><div><b>${esc(ADunit.tk(r))}</b> <span class="ap ${s[1]}">${s[0]}</span></div>${d.st!=='selesai'&&window.ADtenggat?`<em>${esc(ADtenggat(d))}</em>`:''}</div>
 <div class="un-q"><span>Isi aduan (data pribadi pelapor disembunyikan)</span><p>${esc(r.first||r.x)}</p><small>${esc(r.kat)} · ${esc(r.ruas)} · masuk ${esc(r.jam||'')}</small></div>
 <h4>Percakapan dengan Corporate Communication Pusat</h4>
 <div class="un-th">${(d.th||[]).map(m=>`<div class="un-m ${m.dr}"><span>${m.dr==='unit'?esc(nm(U)):m.dr==='icc'?'Corporate Communication Pusat':'Sistem'} · ${esc(m.t)}</span><p>${esc(m.x)}</p>${m.f?`<div class="un-f">📎 BUKTI PENYELESAIAN.JPG</div>`:''}</div>`).join('')}</div>
 ${d.st==='selesai'?`<p class="un-ok">✓ Laporan penyelesaian sudah terkirim ${esc(d.repAt||'')}. Corporate Communication Pusat akan mengabari pelapor.</p>`:`
 ${d.ack?'':`<div class="un-a"><input id="unPtg" placeholder="Nama petugas lapangan (opsional)"><button type="button" class="s-btn" id="unAck">Terima disposisi</button></div>`}
 <div class="un-a"><input id="unMsg" placeholder="Kirim progres, mis. tim sudah di lokasi…"><button type="button" class="s-btn" id="unSend">Kirim progres</button></div>
 <div class="un-rep"><label for="unRep">Laporan penyelesaian</label><textarea id="unRep" rows="3" placeholder="Tuliskan hasil penanganan, mis. lampu PJU sudah diganti dan menyala normal."></textarea>
 <label class="un-ph"><input type="checkbox" id="unPh" checked> Lampirkan foto bukti · BUKTI PENYELESAIAN.JPG</label>
 <button type="button" class="s-btn pri" id="unRepS">Kirim laporan penyelesaian</button></div>`}`}
function bindDet(x){const r=x.r,j=x.j;
 const a=$('#unAck');a&&(a.onclick=()=>{ADunit.act(r,j,'ack',($('#unPtg').value||'').trim(),nm(U));ICC.toast('Disposisi diterima');render()});
 const s=$('#unSend');s&&(s.onclick=()=>{const v=$('#unMsg').value.trim();if(!v)return ICC.toast('Tulis progres dulu','o');ADunit.act(r,j,'msg',v,nm(U));render()});
 const p=$('#unRepS');p&&(p.onclick=()=>{const v=$('#unRep').value.trim();if(!v)return ICC.toast('Isi laporan penyelesaian dulu','o');if(!$('#unPh').checked)return ICC.toast('Lampirkan foto bukti dulu','o');ADunit.act(r,j,'rep',v,nm(U));ICC.toast('Laporan penyelesaian terkirim ke Corporate Communication Pusat','g');tab='dn';render()})}
function badge(n){const b=$('#unBd');if(b){b.textContent=n||'';b.style.display=n?'':'none'}}

/* ---------- kirim info pekerjaan / gangguan ke Pusat (nota dinas) ---------- */
let pkSel=null;
const PKST=s=>/terbit/i.test(s)?'g':/Disetujui|Diverifikasi/.test(s)?'y':/verifikasi/i.test(s)?'p':'r';
function renderPk(){const L=window.PKUlist?PKUlist(U):[],cur=pkSel&&L.find(e=>e.id===pkSel),op=mine().filter(x=>x.d.st!=='selesai').length,dn=mine().length-op;
 sec.innerHTML=`<div class="s-top"><h1>Info Pekerjaan</h1><span class="s-demo">DEMO DATA</span><span class="un-who">${esc(nm(U))}</span></div>
 <div class="un-g"><div class="s-c un-l"><div class="un-tabs"><button type="button" data-t="op">Perlu ditindaklanjuti <i>${op}</i></button><button type="button" data-t="dn">Selesai <i>${dn}</i></button><button type="button" data-t="pk" class="on">Info pekerjaan <i>${L.length}</i></button></div>
 <button type="button" class="s-btn pri un-new" id="pkNew">＋ Kirim nota pekerjaan baru</button>
 ${L.length?L.map(e=>`<div class="un-it ${cur&&cur.id===e.id?'on':''}" data-pk="${esc(e.id)}"><div class="un-ih"><b>${esc(e.id)}</b><span class="ap ${PKST(e.stt)}">${esc(e.stt)}</span></div><p>${esc(e.pk)} · ${esc(e.ruas)} KM ${esc(e.km)}</p><div class="un-im"><span>${esc(e.nd||'')}</span></div></div>`).join(''):'<p class="un-e">Belum ada nota yang dikirim.</p>'}</div>
 <div class="s-c un-d">${cur?pkDet(cur):pkForm()}</div></div>`;
 $$('[data-t]',sec).forEach(b=>b.onclick=()=>{tab=b.dataset.t;sel=null;render()});
 $$('[data-pk]',sec).forEach(b=>b.onclick=()=>{pkSel=b.dataset.pk;render()});
 $('#pkNew').onclick=()=>{pkSel=null;render()};
 const g=$('#pkSend');g&&(g.onclick=pkSend);badge(op)}
const RU=['Jakarta–Cikampek','Jagorawi','JORR (Seksi E & W2S)','Cawang–Tomang–Pluit','Jakarta–Tangerang','Kunciran–Cengkareng','Kunciran–Serpong','Prof. Dr. Ir. Sedyatmo','Cipularang','Padaleunyi','Palimanan–Kanci','Semarang Seksi A, B, C','Surabaya–Gempol','Bali Mandara'];
function pkForm(){const d=new Date(Date.now()+864e5),p=n=>String(n).padStart(2,'0'),dt=(x,h)=>`${x.getFullYear()}-${p(x.getMonth()+1)}-${p(x.getDate())}T${p(h)}:00`,d2=new Date(d.getTime()+864e5);
 return`<div class="un-dh"><div><b>Nota pekerjaan / gangguan baru</b></div><em>dikirim ke Corporate Communication Pusat</em></div>
 <p class="un-hint">Isi rencana pekerjaan atau gangguan di ruas Anda. Pusat memeriksa, meminta verifikasi ${esc(window.ICC_OPS||'pusat kendali')}, lalu menyiapkan info publik di semua kanal.</p>
 <div class="pk-f">
 <label>Nomor nota dinas<input id="pkNd" value="ND-${p(d.getDate())}${p(d.getMonth()+1)}/UNIT/${d.getFullYear()}"></label>
 <label>Jenis<select id="pkCat"><option value="pres">Pekerjaan jalan / preservasi</option><option value="ins">Gangguan mendadak (jalur cepat)</option><option value="rek">Rekayasa lalu lintas</option></select></label>
 <label class="w2">Jenis pekerjaan<input id="pkPk" value="Pemeliharaan perkerasan (overlay)"></label>
 <label>Ruas tol<select id="pkRu">${RU.map(r=>`<option>${esc(r)}</option>`).join('')}</select></label>
 <label>Lokasi KM<input id="pkKm" value="52+400 s.d. 52+800"></label>
 <label>Arah<input id="pkAr" value="Cikampek"></label>
 <label>Lajur<span class="pk-ln"><select id="pkCl"><option>1</option><option selected>2</option><option>3</option></select> ditutup dari <select id="pkNl"><option>2</option><option>3</option><option selected>4</option></select></span></label>
 <label>Mulai<input id="pkMu" type="datetime-local" value="${dt(d,22)}"></label>
 <label>Selesai<input id="pkSe" type="datetime-local" value="${dt(d2,5)}"></label>
 <label class="w2">Catatan untuk Pusat<textarea id="pkNt" rows="2">Pekerjaan malam hari. Rambu dan petugas pengatur lalu lintas disiapkan di KM 51.</textarea></label>
 </div><button type="button" class="s-btn pri" id="pkSend">Kirim nota ke Pusat</button>`}
function pkSend(){const v=id=>($('#'+id).value||'').trim();if(!v('pkKm')||!v('pkPk'))return ICC.toast('Isi jenis pekerjaan dan lokasi KM dulu','o');
 const id=PKUsend({nd:v('pkNd'),cat:v('pkCat'),pk:v('pkPk'),ruas:v('pkRu'),km:v('pkKm'),arah:v('pkAr'),cl:v('pkCl'),nl:v('pkNl'),mu:v('pkMu'),se:v('pkSe'),note:v('pkNt')},U,nm(U));
 ICC.toast('📨 Nota '+id+' terkirim ke Corporate Communication Pusat','g');pkSel=id;render()}
function pkDet(e){return`<div class="un-dh"><div><b>${esc(e.id)}</b> <span class="ap ${PKST(e.stt)}">${esc(e.stt)}</span></div><em>${esc(e.nd||'')}</em></div>
 <div class="un-q"><span>Isi nota</span><p>${esc(e.pk)} · ${esc(e.ruas)} KM ${esc(e.km)} arah ${esc(e.arah)}</p><small>Lajur ${esc(e.cl)} dari ${esc(e.nl)} ditutup · ${esc((e.mu||'').replace('T',' '))} s.d. ${esc((e.se||'').replace('T',' '))}</small></div>
 <h4>Riwayat dengan Corporate Communication Pusat</h4>
 <div class="un-th">${(e.th||[]).map(m=>`<div class="un-m ${m.dr}"><span>${m.dr==='unit'?esc(nm(U)):m.dr==='icc'?'Corporate Communication Pusat':'Sistem'} · ${esc(m.t)}</span><p>${esc(m.x)}</p></div>`).join('')}</div>`}
window.UNrender=render;

function enterUnit(u){U=u;window.ICC_UNIT=u;document.documentElement.classList.add('unit-mode');
 const side=$('.side');if(side&&!$('#unNav')){const h=document.createElement('div');h.className='sd-h un-h';h.textContent='Portal unit';const n=document.createElement('div');n.className='nv on';n.id='unNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">✉</span><span class="sd-t">Disposisi Masuk</span><span class="bd" id="unBd"></span>';n.onclick=()=>window.ICCshow('un');side.insertBefore(n,side.firstChild);side.insertBefore(h,n)}
 const usr=$('.top .usr');if(usr){usr.innerHTML=`<div class="av">${esc(nm(u).replace(/^PT\s+/,'').slice(0,2).toUpperCase())}</div><div><b>${esc(nm(u))}</b><span>Portal anak usaha · unit</span></div>`}
 if(!$('#unOut')){const b=document.createElement('button');b.type='button';b.id='unOut';b.className='un-out';b.textContent='Keluar';b.onclick=()=>{try{sessionStorage.removeItem(ROLE);sessionStorage.removeItem('icc-in')}catch(e){}location.hash='';location.reload()};const t=$('.top');t&&t.appendChild(b)}
 const show=window.ICCshow;if(show&&!show._un){const w=function(v){return show.call(this,'un')};w._un=1;window.ICCshow=w}
 window.ICCshow('un');render();setInterval(()=>{if(!sec.hidden&&!sec.contains(document.activeElement))render()},4000)}

/* masuk: tunggu halaman login tertutup */
const tryEnter=()=>{const lg=$('#lgv');const open=lg&&lg.style.display!=='none'&&document.documentElement.classList.contains('lg-lock');if(open)return false;const r=getRole();if(r&&r!=='pusat'){if(!window.ADunit)return false;enterUnit(r)}return true};
let n=0;const t=setInterval(()=>{if(tryEnter()||++n>600)clearInterval(t)},250);
})();
