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
function clash(e){const A=(window.PKUall?PKUall():[]).concat((window.PBids?[]:[]));return A.filter(o=>o!==e&&o.ruas===e.ruas&&(o.arah||'')===(e.arah||'')&&kmN(o.km)!=null&&kmN(e.km)!=null&&Math.abs(kmN(o.km)-kmN(e.km))<=3&&o.mu&&e.mu&&Math.abs(pd(o.mu)-pd(e.mu))<6*36e5)}
const verified=e=>e.src===6;
function stage(e){const S=std(e),full=S.every(x=>x[1]==='ok'),cl=clash(e).length&&!e.clashOk;
 return{full,cl,t1:verified(e),t2:full&&verified(e)&&!cl,v1:!!e.v1,t3:e.stt==='Info diterbitkan'}}
function grp(e){const g=stage(e),end=e.se&&pd(e.se)<new Date();if(g.t3)return end?'dn':'pub';if(g.t2)return 'siap';return 'cek'}
const TABS=[['cek','Perlu dicek'],['siap','Siap terbit'],['pub','Terbit'],['dn','Selesai']];
function chip(e){const g=stage(e),S=std(e),miss=S.filter(x=>x[1]!=='ok').length;
 if(g.t3)return['Terbit','g'];if(g.v1)return['Di Multichannel','b'];if(g.cl)return['Bentrok jadwal','r'];if(miss)return['Kurang '+miss+' isian','y'];if(!g.t1)return['Perlu verifikasi','p'];return['Lengkap','g']}

function render(){const A=window.PKUall?PKUall():[];if(!A.length){sec.innerHTML='<div class="s-top"><h1>Pekerjaan Unit</h1></div><p>Belum ada nota.</p>';return}
 const L=A.filter(e=>grp(e)===tab).sort((a,b)=>(b.t0||0)-(a.t0||0));
 if(!sel||!A.find(e=>e.id===sel))sel=(L[0]||A[0]).id;const e=A.find(x=>x.id===sel);window.PKUseen&&PKUseen(e.id);
 const S=std(e),g=stage(e),C=clash(e),ok=S.filter(x=>x[1]==='ok').length;
 sec.innerHTML=`<div class="s-top"><span class="s-back" id="puBack">← Command Center</span><h1>Pekerjaan Unit</h1><span class="s-demo">DEMO DATA</span>
 <div class="s-sub">Nota rencana pekerjaan & gangguan dari anak usaha → diperiksa → diubah jadi info publik di Multichannel. Info disebarkan walau belum ada aduan, dan tidak diterbitkan mentah-mentah.</div></div>
 <div class="pu-g">
 <div class="s-c pu-in"><div class="pu-ih"><b>Kotak masuk</b><span>${A.length} nota</span></div>
  <div class="pu-tabs">${TABS.map(([k,n])=>`<button type="button" data-t="${k}" class="${tab===k?'on':''}">${n} <i>${A.filter(x=>grp(x)===k).length}</i></button>`).join('')}</div>
  ${L.length?L.map(x=>{const c=chip(x);return`<div class="pu-it ${x.id===sel?'on':''}" data-id="${esc(x.id)}"><div class="pu-im"><span>${esc(x.unitN||x.unit)} · ${esc(x.via||'Portal unit')}</span><em class="pu-c ${c[1]}">${c[0]}</em></div><b>${esc(x.pk)}</b><p>${esc(x.ruas)} arah ${esc(x.arah||'?')} · KM ${esc(x.km)}${x.mu?' · '+esc(fd(x.mu)):''}</p>${x.seen?'':'<i class="pu-new">Baru</i>'}</div>`}).join(''):'<p class="pu-e">Tidak ada nota di tab ini.</p>'}
 </div>
 <div class="pu-mid">
  <div class="s-c"><div class="pu-hh"><b>Kabar asli dari unit</b><span class="pu-c b">belum diubah</span></div>
   <div class="pu-raw"><small>${esc(e.unitN||e.unit)} · ${esc(e.via||'Portal unit')}${e.nd?' · '+esc(e.nd):''}</small><p>“${esc(e.raw||((e.th||[])[0]||{}).x||'')}”</p></div></div>
  <div class="s-c"><div class="pu-hh"><b>Hasil baca AI · diperiksa per isian standar</b><span>${ok} dari 8 isian lengkap${g.cl?' · 1 bentrok':''}</span></div>
   <div class="pu-bar"><i style="width:${ok/8*100}%"></i></div>
   <div class="pu-std">${S.map(x=>`<div class="pu-sr ${x[1]}"><span>${x[0]}</span><span><b>${esc(x[2])}</b>${x[3]?`<em>${esc(x[3])}</em>`:''}</span><i>${{ok:'✓',w:'!',x:'✕',p:'⏳'}[x[1]]}</i></div>`).join('')}</div>
   ${C.length?`<div class="pu-cl ${e.clashOk?'ok':''}"><b>⇄ Cek data lain</b><p>${C.map(o=>`Berdekatan dengan <b>${esc(o.pk)}</b> KM ${esc(o.km)} arah ${esc(o.arah)}, ${esc(fd(o.mu))} (${esc(o.unitN||o.unit)}).`).join(' ')} Dua penutupan lajur berdekatan di jam yang sama.</p>${e.clashOk?'<span class="pu-c g">✓ sudah dikoordinasikan</span>':'<button type="button" class="s-btn sm" id="puClOk">Tandai sudah dikoordinasikan</button>'}</div>`:''}
  </div>
  ${S.some(x=>['w','x'].includes(x[1]))||C.length&&!e.clashOk?`<div class="s-c pu-ask"><b>Pertanyaan balik ke unit · disusun AI, dikirim petugas</b><textarea id="puQ" rows="4">${esc(question(e,S,C))}</textarea><div class="pu-ab"><button type="button" class="s-btn pri" id="puQS" ${e.stt==='Menunggu jawaban unit'?'disabled':''}>${e.stt==='Menunggu jawaban unit'?'Menunggu jawaban unit…':'Kirim pertanyaan ke unit'}</button></div></div>`:''}
 </div>
 <div class="pu-r">
  <div class="s-c"><div class="pu-hh"><b>Catatan resmi (sumber)</b></div>
   <div class="pu-id">${esc(e.id)} <span class="pu-c ${g.v1?'g':'b'}">${g.v1?'V'+(e.ver||1)+' aktif':'belum ada versi'}</span></div>
   <div class="pu-rec">${S.map(x=>`<div class="${x[1]==='ok'?'':'q'}"><span>${x[0].toUpperCase()}</span><b>${esc(x[1]==='ok'?x[2]:x[0]==='Dampak'?'menunggu '+OPS:x[2]==='—'?'belum ada':x[2])}</b></div>`).join('')}</div>
   <div class="pu-stg">${[['T0','Diterima',true,e.t0],['T1','Verif. '+OPS,g.t1],['T2','Siap & setuju',g.t2],['V1','Versi aktif',g.v1],['T3','Terbit',g.t3]].map(([k,n,d])=>`<div class="${d?'d':''}"><b>${k}</b><span>${n}</span></div>`).join('')}</div>
   <div class="pu-act">${g.t1?'':`<button type="button" class="s-btn" id="puVer" ${/Menunggu verifikasi/.test(e.stt||'')?'disabled':''}>${/Menunggu verifikasi/.test(e.stt||'')?'Menunggu '+OPS+'…':'Minta verifikasi '+OPS}</button>`}
</div>
   <p class="pu-nt">${g.t2?'Nota lengkap dan terverifikasi. Informasinya dibuat di menu Multichannel.':'Nota dianggap lengkap jika 8 isian terisi, diverifikasi '+OPS+', dan tidak bentrok jadwal.'}</p></div>
  <div class="s-c"><div class="pu-hh"><b>Riwayat dengan ${esc(e.unitN||'unit')}</b></div>
   <div class="pu-th">${(e.th||[]).map(m=>`<div class="pu-m ${m.dr}"><span>${m.dr==='unit'?esc(e.unitN||'Unit'):m.dr==='icc'?'Corporate Communication':'Sistem'}${m.t?' · '+esc(m.t):''}</span><p>${esc(m.x)}</p></div>`).join('')}</div></div>
 </div></div>`;
 $('#puBack').onclick=()=>window.ICCshow('cc');
 $$('[data-t]',sec).forEach(b=>b.onclick=()=>{tab=b.dataset.t;sel=null;render()});
 $$('.pu-it',sec).forEach(b=>b.onclick=()=>{sel=b.dataset.id;render()});
 const q=$('#puQS');q&&(q.onclick=()=>{PKUmsg(e.id,$('#puQ').value.trim(),fixOf(e));ICC.toast('↩ Pertanyaan dikirim ke '+(e.unitN||'unit'),'y');render()});
 const v=$('#puVer');v&&(v.onclick=()=>{PKUverify(e.id);render()});
 const c=$('#puClOk');c&&(c.onclick=()=>{PKUclashOk(e.id);render()});
 badge()}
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
