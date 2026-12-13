/* ===== Pekerjaan Unit: nota rencana pekerjaan / gangguan dari anak usaha -> diperiksa per isian standar
   -> verifikasi pusat kendali -> info publik di Multichannel. Info disebarkan walau tidak ada aduan. DEMO ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const OPS='{{OPS}}',APP='{{APP}}';
const main=$('.main');if(!main||!window.ICCV)return;
const sec=document.createElement('section');sec.className='slv puv';sec.id='puv';sec.hidden=true;main.appendChild(sec);
window.ICCV.pu=['#puv','pekerjaan-unit','Pekerjaan Unit','PUrender'];
{const pb=$$('.side .nv').find(n=>n.textContent.includes('Multichannel'));if(pb&&!$('#puNav')){const n=document.createElement('div');n.className='nv';n.id='puNav';n.style.cursor='pointer';n.innerHTML='<span class="ic">⛏</span>Pekerjaan Unit';n.onclick=()=>window.ICCshow('pu');pb.parentNode.insertBefore(n,pb)}}

let tab='cek',sel=null;
const HR=['Min','Sen','Sel','Rab','Kam','Jum','Sab'],BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const pd=s=>s?new Date(s):null,p2=n=>String(n).padStart(2,'0');
const fd=s=>{const d=pd(s);return d?`${HR[d.getDay()]} ${d.getDate()} ${BL[d.getMonth()]} ${p2(d.getHours())}.${p2(d.getMinutes())}`:''};
const kmOk=k=>/^\d+\+\d{3}(\s*s\.d\.\s*\d+\+\d{3})?$/.test(String(k||'').trim());
/* 8 isian standar catatan resmi */
function std(e){const r=[],nl=+e.nl,cl=String(e.cl||'').split(/\D+/).filter(Boolean).map(Number);
 r.push(['Lokasi',e.km?(kmOk(e.km)?'ok':'w'):'x',e.km?'KM '+e.km:'—',kmOk(e.km)?'':'Tidak pasti. Standar: KM awal–akhir, mis. KM 39+000 – 39+200']);
 r.push(['Arah',e.arah?'ok':'x',e.arah?'Arah '+e.arah:'—',e.arah?'':'Belum ada arah']);
 r.push(['Ditutup',cl.length&&nl?'ok':cl.length?'w':'x',cl.length?'Lajur '+cl.join(' dan ')+(nl?' dari '+nl:''):'—',cl.length&&nl?'':'Standar: lajur ke berapa dari berapa, mis. Lajur 2 dari 4']);
 const ts=nl&&cl.length?[...Array(nl).keys()].map(i=>i+1).filter(i=>!cl.includes(i)):[];
 r.push(['Tersisa',ts.length?'ok':'x',ts.length?'Lajur '+ts.join(', ')+' tetap dibuka':'—',ts.length?'':'Belum ada. Lajur mana yang tetap dibuka']);
 r.push(['Jadwal',e.mu&&e.se?'ok':e.mu?'w':'x',e.mu?fd(e.mu)+' – '+(e.se?fd(e.se):'?')+' WIB':'—',e.mu&&e.se?'':'Jam selesai belum pasti. Standar: hari, tanggal, jam WIB']);
 r.push(['Dampak',e.es?'ok':'p',e.es||'—',e.es?'':'Menunggu estimasi '+OPS+', mis. +10–15 mnt pada 1–2 jam awal']);
 r.push(['Label','ok','Info resmi · diperbarui otomatis saat versi aktif','']);
 r.push(['Tautan','ok','Detail & CCTV di '+APP+' · dibuat otomatis','']);return r}
const kmN=k=>{const m=String(k||'').match(/^(\d+)/);return m?+m[1]:null};
function clash(e){return []} /* jadwal dikoordinasikan pusat kendali, bukan diperiksa CC */
const verified=e=>e.src===6;
function stage(e){const S=std(e),full=S.every(x=>x[1]==='ok'),cl=clash(e).length&&!e.clashOk;
 return{full,cl,t1:verified(e),t2:full&&verified(e)&&!cl,v1:!!e.v1,t3:e.stt==='Info diterbitkan'}}
function grp(e){const g=stage(e),end=e.se&&pd(e.se)<new Date();if(g.t3)return end?'dn':'pub';if(g.t2)return 'siap';return 'cek'}
const TABS=[['cek','Perlu dicek'],['siap','Siap terbit'],['pub','Terbit'],['dn','Selesai']];
function chip(e){const g=stage(e),S=std(e),miss=S.filter(x=>x[1]!=='ok').length;
 if(g.t3)return['Terbit','g'];if(g.v1)return['Di Multichannel','b'];if(g.cl)return['Bentrok jadwal','r'];if(miss)return['Kurang '+miss+' isian','y'];if(!g.t1)return['Perlu verifikasi','p'];return['Lengkap','g']}

const HRL=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BLL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const hari=s=>{const d=pd(s);return d?`${HRL[d.getDay()]}, ${d.getDate()} ${BLL[d.getMonth()]} ${d.getFullYear()}`:'Tanggal belum pasti'};
const jam=s=>{const d=pd(s);return d?p2(d.getHours())+'.'+p2(d.getMinutes()):'?'};
const STEPS=e=>{const g=stage(e);return[['Nota diterima',1],['Diverifikasi '+OPS,g.t1],['Lengkap & siap',g.t2],['Info terbit',g.t3]]};
function render(){const A=window.PKUall?PKUall():[];
 const top=`<div class="s-top"><span class="s-back" id="puBack">${sel?'← Kembali ke daftar':'← Command Center'}</span><h1>Pekerjaan Unit</h1><span class="s-demo">DEMO DATA</span></div>`;
 if(!A.length){sec.innerHTML=top+'<div class="s-c pv-e">Belum ada nota pekerjaan.</div>';bindTop();return}
 const e=sel&&A.find(x=>x.id===sel);
 if(!e){sel=null;const L=A.filter(x=>grp(x)===tab).sort((a,b)=>(pd(a.mu)||0)-(pd(b.mu)||0));
  const G=[];L.forEach(x=>{const h=hari(x.mu);let g=G.find(y=>y[0]===h);if(!g)G.push(g=[h,[]]);g[1].push(x)});
  sec.innerHTML=top+`<p class="pv-lead">Kabar pekerjaan jalan dari anak usaha (lewat ${'{{WORK}}'} atau ${'{{TKT}}'}). Petugas memeriksa kelengkapannya, lalu infonya dibuat di Multichannel.</p>
  <div class="pv-tabs">${TABS.map(([k,n])=>`<button type="button" data-t="${k}" class="${tab===k?'on':''}">${n} <i>${A.filter(x=>grp(x)===k).length}</i></button>`).join('')}</div>
  ${G.length?G.map(([h,xs])=>`<div class="pv-day"><h2>${esc(h)}</h2>${xs.map(x=>{const c=chip(x);return`<div class="pv-row" data-id="${esc(x.id)}"><div class="pv-time"><b>${esc(jam(x.mu))}</b><span>s.d. ${esc(x.se?jam(x.se):'?')}</span></div>
   <div class="pv-main"><b>${esc(x.pk)}</b><p>${esc(x.ruas)} · KM ${esc(x.km)} · arah ${esc(x.arah||'?')}</p><small>${esc(x.id)} · dari ${esc(x.unitN||x.unit)} · lewat ${esc(x.via||'{{WORK}}')}${x.seen?'':' · <i class="pv-new">Baru</i>'}</small></div>
   <span class="pv-chip ${c[1]}">${c[0]}</span><span class="pv-go">›</span></div>`}).join('')}</div>`).join(''):'<div class="s-c pv-e">Tidak ada nota di tab ini.</div>'}`;
  bindTop();$$('[data-t]',sec).forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});$$('.pv-row',sec).forEach(b=>b.onclick=()=>{sel=b.dataset.id;render();window.scrollTo(0,0)});return}
 window.PKUseen&&PKUseen(e.id);
 const S=std(e),g=stage(e),ok=S.filter(x=>x[1]==='ok').length,c=chip(e),st=STEPS(e),cur=st.findIndex(x=>!x[1]),miss=S.some(x=>['w','x'].includes(x[1]));
 sec.innerHTML=top+`
 <div class="s-c pv-tk"><div class="pv-tkh"><span>Tiket pekerjaan <b>${esc(e.id)}</b></span><span class="pv-chip ${c[1]}">${c[0]}</span></div>
  <h2>${esc(e.pk)}</h2>
  <div class="pv-kv">
   <div><span>Jadwal</span><b>${esc(hari(e.mu))}</b><em>${esc(jam(e.mu))} – ${esc(e.se?jam(e.se):'?')} WIB${e.se&&pd(e.se).getDate()!==pd(e.mu)?.getDate()?' (selesai '+esc(hari(e.se))+')':''}</em></div>
   <div><span>Lokasi</span><b>${esc(e.ruas)} · KM ${esc(e.km)}</b><em>Arah ${esc(e.arah||'belum ada')}</em></div>
   <div><span>Dari</span><b>${esc(e.unitN||e.unit)}</b><em>Lewat ${esc(e.via||'{{WORK}}')}${e.nd?' · '+esc(e.nd):''}</em></div>
  </div>
  <ol class="pv-st">${st.map((x,i)=>`<li class="${x[1]?'ok':''} ${i===cur?'cur':''}"><i>${x[1]?'✓':i+1}</i><span>${esc(x[0])}</span></li>`).join('')}</ol></div>
 <div class="s-c pv-sec"><h3>Pesan asli dari unit</h3><blockquote>“${esc(e.raw||((e.th||[])[0]||{}).x||'')}”</blockquote></div>
 <div class="s-c pv-sec"><h3>Apakah info ini sudah lengkap untuk publik? <span class="pv-cnt ${ok===8?'g':'y'}">${ok} dari 8 lengkap</span></h3>
  <p class="pv-help">Sebelum diumumkan ke pengguna jalan, 8 hal ini harus jelas. AI membaca pesan unit, petugas yang memeriksa.</p>
  <table class="pv-tb"><tbody>${S.map(x=>`<tr class="${x[1]}"><td class="pv-ic">${{ok:'✓',w:'!',x:'✕',p:'⏳'}[x[1]]}</td><th>${esc(x[0])}</th><td><b>${esc(x[2])}</b>${x[3]?`<em>${esc(x[3])}</em>`:''}</td></tr>`).join('')}</tbody></table></div>
 <div class="s-c pv-sec pv-next"><h3>Langkah berikutnya</h3>
  ${miss?`<p class="pv-help">Ada yang belum jelas. Kirim pertanyaan balik ke unit lewat ${esc(e.via||'{{WORK}}')} (disusun AI, dikirim petugas).</p><textarea id="puQ" rows="3">${esc(question(e,S,[]))}</textarea><div class="pv-bt"><button type="button" class="s-btn y" id="puQS" ${e.stt==='Menunggu jawaban unit'?'disabled':''}>${e.stt==='Menunggu jawaban unit'?'Menunggu jawaban unit…':'Kirim pertanyaan ke unit'}</button></div>`:''}
  ${g.t1?`<p class="pv-ok">✓ Sudah diverifikasi ${OPS}.</p>`:`<p class="pv-help">${OPS} perlu memastikan lokasi, lajur, dan dampaknya.</p><div class="pv-bt"><button type="button" class="s-btn ${miss?'':'y'}" id="puVer" ${/Menunggu verifikasi/.test(e.stt||'')?'disabled':''}>${/Menunggu verifikasi/.test(e.stt||'')?'Menunggu '+OPS+'…':'Minta verifikasi '+OPS}</button></div>`}
  ${g.t2?`<p class="pv-ok">✓ Lengkap dan terverifikasi. Infonya dibuat di menu Multichannel.</p>`:''}</div>
 <div class="s-c pv-sec"><h3>Riwayat dengan ${esc(e.unitN||'unit')}</h3><div class="pv-th">${(e.th||[]).map(m=>`<div class="pv-m ${m.dr}"><span>${m.dr==='unit'?esc(e.unitN||'Unit'):m.dr==='icc'?'Corporate Communication':'Sistem'}${m.t?' · '+esc(m.t):''}</span><p>${esc(m.x)}</p></div>`).join('')||'<p class="pv-help">Belum ada.</p>'}</div></div>`;
 bindTop();
 const q=$('#puQS');q&&(q.onclick=()=>{PKUmsg(e.id,$('#puQ').value.trim(),fixOf(e));ICC.toast('↩ Pertanyaan dikirim lewat '+(e.via||'{{WORK}}')+' ke '+(e.unitN||'unit'),'y');render()});
 const v=$('#puVer');v&&(v.onclick=()=>{PKUverify(e.id);render()});
 badge()}
function bindTop(){$('#puBack').onclick=()=>{if(sel){const x=window.PKUget&&PKUget(sel);if(x)tab=grp(x);sel=null;render()}else window.ICCshow('cc')}}
function question(e,S,C){const n=[];let i=1;
 if(S[0][1]!=='ok')n.push(`(${i++}) KM awal–akhir`);if(S[2][1]!=='ok'||S[3][1]!=='ok')n.push(`(${i++}) lajur yang ditutup dan yang tetap dibuka`);if(S[4][1]!=='ok')n.push(`(${i++}) hari dan jam selesai (WIB)`);if(!e.arah)n.push(`(${i++}) arah`);
 let t='Terima kasih infonya. Untuk informasi ke pengguna jalan, mohon konfirmasi: '+n.join(', ')+'.';
 if(C.length&&!e.clashOk)t+=' Mohon juga cek jadwal '+C[0].pk.toLowerCase()+' KM '+C[0].km+' di jam yang sama, apakah bisa digabung atau digeser?';
 return n.length?t:t.replace('mohon konfirmasi: .','mohon konfirmasi jadwal berikut.')}
/* jawaban unit (simulasi): melengkapi isian yang kurang */
function fixOf(e){const f={},k=kmN(e.km)||0,d=pd(e.mu);
 if(!kmOk(e.km))f.km=k+'+000 s.d. '+k+'+200';if(!e.nl)f.nl='4';if(!e.cl)f.cl='2';
 if(!e.se&&d){const x=new Date(d.getTime()+7*36e5);f.se=`${x.getFullYear()}-${p2(x.getMonth()+1)}-${p2(x.getDate())}T${p2(x.getHours())}:00`}
 const ch=clash(e);if(ch.length&&!e.clashOk)f.clashOk=1;
 f._x='Siap. '+(f.km?'Lokasi KM '+f.km+'. ':'')+(f.cl||f.nl?'Lajur '+(f.cl||e.cl)+' dari '+(f.nl||e.nl)+' ditutup. ':'')+(f.se?'Selesai '+fd(f.se)+' WIB. ':'')+(f.clashOk?'Jadwal sudah kami koordinasikan dengan pekerjaan di dekatnya.':'');return f}
function badge(){const b=$('#puNav .bd.pku');}
window.PUrender=render;
window.PUopen=id=>{sel=id;const e=window.PKUget&&PKUget(id);if(e)tab=grp(e);window.ICCshow('pu')};
setInterval(()=>{if(!sec.hidden&&!sec.contains(document.activeElement))render()},4000);
})();
