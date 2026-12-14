{
/* Review & Approval: one queue, grouped by risk tier. Mirrors the approval items every section already sends here (ICC.addAp). DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock=()=>($('.clock b')?.textContent||'14:32').slice(0,5).replace(':','.');
const card=()=>$$('.card').find(c=>/Draf AI Menunggu/.test($('.ch h3',c)?.textContent||''));
const audit=(a,d)=>window.PBaudit&&window.PBaudit(a,d);
const DONE=[],ESC=new Set(),CHS={};
const CHN={WAZE:'Waze & Google Maps',FB:'Facebook',WEB:'Website',VMS:'Papan VMS',Wz:'Waze',WZ:'Waze',GM:'Google Maps',TV:'TV/Media',IG:'Instagram',X:'X',WA:'WhatsApp',f:'Facebook',TT:'TikTok','📰':'Media',TH:'Threads','@':'Threads',YT:'YouTube',APP:'Aplikasi'};
const chOf=a=>[...new Set($$('.chs .chi',a).map(c=>c.dataset.ik||c.title||c.textContent.trim()).filter(Boolean))];
const chSt=(tt,c)=>(CHS[tt]||{})[c]||'ok';
const src=m=>/Multichannel/i.test(m)?'Multichannel':/hak jawab|klarifikasi|media/i.test(m)?'Media & Reputasi':/rekomendasi|pengalihan/i.test(m)?'Rekomendasi AI':'Command Center';
const items=()=>{const c=card();return c?$$('.ap',c).filter(a=>!a.classList.contains('gone')):[]};
const metaOf=a=>{const h=$('.h',a);return [...h.childNodes].filter(n=>!(n.nodeType===1&&(n.classList.contains('tag')||n.classList.contains('aib')))).map(n=>n.textContent).join('').trim()};
const tierOf=a=>/KRITIS|KRISIS/i.test($('.tag',a)?.textContent||'')||/kecelakaan|korban|krisis/i.test($('.tt',a)?.textContent||'')?'k':'s';
/* challenger (Penantang) note: a rule of thumb per content type, never blocks */
const pen=(tt,meta)=>/kecelakaan|korban/i.test(tt)?['w','△ Penantang: tambahkan kalimat empati, hindari "lalu lintas terganggu" bila ada korban']:/tarif|hoaks|klarifikasi|hak jawab/i.test(tt+' '+meta)?['w','△ Penantang: hindari kata "hoaks" di judul, bisa memancing debat']:['ok','✓ Penantang: aman'];
/* approver piket (DEMO): 3 shift per hari */
const PIKET=[[6,14,'Rina S.'],[14,22,'Dimas A.'],[22,30,'Lestari W.']];
const piket=()=>{const h=new Date().getHours(),hh=h<6?h+24:h,x=PIKET.find(p=>hh>=p[0]&&hh<p[1]),nx=PIKET[(PIKET.indexOf(x)+1)%3],f=n=>String(n%24).padStart(2,'0')+'.00';return{n:x[2],jam:f(x[0])+'–'+f(x[1]),nx:nx[2],nxj:f(nx[0])}};
const TIERS={k:['Krisis','jalur cepat · cukup 1 klik approver piket · lewat 10 menit otomatis naik ke cadangan (Pimpinan CC)'],s:['Sensitif','jalur lengkap · satu penyetuju di Corporate Communication']};
/* batas H-12 jam untuk info terencana dari Multichannel */
const HR=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
const h12=tt=>null;const h12_off=tt=>{const id=String(tt).split(' · ')[0],e=window.PBev&&PBev(id);if(!e||!e.mu||!/pres|ker|kerja|rek/.test(e.cat||'pres'))return null;const mu=new Date(e.mu);if(isNaN(mu))return null;const dl=new Date(mu.getTime()-12*36e5),now=Date.now(),left=dl-now,p=n=>String(n).padStart(2,'0');
 return{dl:`${HR[dl.getDay()]} ${dl.getDate()}/${dl.getMonth()+1} ${p(dl.getHours())}.${p(dl.getMinutes())}`,mu:`${HR[mu.getDay()]} ${mu.getDate()}/${mu.getMonth()+1} ${p(mu.getHours())}.${p(mu.getMinutes())}`,late:left<0,h:Math.floor(Math.abs(left)/36e5),m:Math.floor(Math.abs(left)%36e5/6e4)}};
const RULES=[['Pemeliharaan terjadwal','Template: lokasi, KM, jam, lajur, saran rute. Syarat: jadwal resmi dari unit pemeliharaan.',1],
 ['Contraflow & one way','Template: ruas, KM, jam buka-tutup. Syarat: perintah resmi dari TCC dan kepolisian.',1],
 ['Ganjil-genap','Template: ruas, jam berlaku. Syarat: jadwal resmi.',1],
 ['Info cuaca & jalan licin','Template: ruas, KM, saran berkendara. Syarat: peringatan resmi cuaca dan laporan petugas.',0]];
const SAMPLE=[['06.00','Contraflow KM 47–65 dibuka','template contraflow','sesuai perintah TCC'],['06.00','Ganjil-genap Japek berlaku','template ganjil-genap','sesuai jadwal'],['05.30','Pemeliharaan Jagorawi KM 12 selesai','template pemeliharaan','sesuai jadwal unit']];
let showS=false;
function row(a,i){const tg=$('.tag',a),meta=metaOf(a),fc=$('.fc',a),btns=$$('.ft button',a),tt=$('.tt',a)?.textContent||'';
 const fcC=fc?(fc.classList.contains('w')?'w':/✕|tidak sesuai|beda/i.test(fc.textContent)?'x':'ok'):'',p=fcC==='x'?null:pen(tt,meta),k=tierOf(a);
 return`<div class="rv-it" data-i="${i}"><span class="tg"><span class="rv-tag ${tg?esc(tg.className.replace('tag','').trim()):''}">${esc(tg?tg.textContent:'')}</span><em>${esc(src(meta+' '+tt))}</em></span>
  <span class="bd"><b data-t="1">${esc(tt)}</b>${(()=>{const d=h12(tt);return d?`<span class="rv-h12 ${d.late?'late':d.h<3?'near':''}">⏰ Batas setuju H-12: <b>${esc(d.dl)}</b> (pekerjaan mulai ${esc(d.mu)}) · ${d.late?'lewat '+d.h+' jam '+d.m+' mnt':'sisa '+d.h+' jam '+d.m+' mnt'}</span>`:''})()}<p>${esc(meta)} · ${esc($('.pv',a)?.textContent||'')}</p>${chOf(a).length?`<span class="rv-ch">${chOf(a).map(c=>{const st=chSt(tt,c);return`<button type="button" class="rv-cb ${st}" data-ch="${esc(c)}" title="Klik untuk ${st==='ok'?'kembalikan kanal ini untuk revisi':'setujui kanal ini'}">${st==='ok'?'✓':'✕'} ${esc(CHN[c]||c)}${st==='ok'?'':' · revisi'}</button>`}).join('')}</span>`:''}</span>
  <span class="fc"><span class="${fcC}">${fcC==='x'?'✕':'✓'} Verifikasi: ${esc(fc?fc.textContent.replace(/^[✓✕⚠]\s*/,'').replace(/^Cek fakta AI:\s*/i,''):'sesuai')}</span>${p?`<span class="pn ${p[0]}">${esc(p[1])}</span>`:''}</span>
  <span class="ac">${btns.map((b,j)=>`<button class="s-btn sm ${b.classList.contains('ok')?'y':''}" data-b="${j}">${k==='k'&&b.classList.contains('ok')?'Setujui (piket · 1 klik)':esc(b.textContent)}</button>`).join('')}${k==='k'&&fcC!=='x'?`<button class="s-btn sm rv-up" data-up="1">${ESC.has(tt)?'✓ Dinaikkan':'Naik ke pimpinan'}</button>`:''}</span></div>`}
function render(){
 const L=items();$('#rCnt').textContent=L.length?L.length+' konten':'';const P=piket();
 const grp=k=>L.map((a,i)=>[a,i]).filter(([a])=>tierOf(a)===k);
 $('#rList').innerHTML=`<div class="rv-piket"><span>👤 Approver piket sekarang</span><b>${esc(P.n)} · Supervisor CC</b><em>shift ${esc(P.jam)} · berikutnya ${esc(P.nx)} mulai ${esc(P.nxj)} · cadangan: Pimpinan CC</em></div>`+['k','s'].map(k=>{const G=grp(k);return`<div class="rv-tier ${k}"><b>${TIERS[k][0]}</b><span>${TIERS[k][1]}</span></div>`+(G.map(([a,i])=>row(a,i)).join('')||'<p class="rv-emp">Tidak ada.</p>')}).join('')+
  `<div class="rv-tier r"><b>Rutin</b><span>tidak perlu persetujuan satu per satu · berjalan dengan aturan di kanan</span></div>
  <div class="rv-auto">Contraflow KM 47–65 dibuka 06.00 · ganjil-genap Japek · pemeliharaan Jagorawi KM 12. Semua lewat template yang disetujui · <u id="rSmp">${showS?'tutup sampel':'lihat sampel untuk diaudit →'}</u></div>
  ${showS?`<div class="rv-smp">${SAMPLE.map((s,j)=>`<div><span>${esc(s[0])}</span><b>${esc(s[1])}</b><em>${esc(s[2])} · ${esc(s[3])}</em><button class="s-btn sm" data-sm="${j}">${s[4]?'✓ Diaudit':'Tandai sudah diaudit'}</button></div>`).join('')}</div>`:''}`;
 $$('#rList .rv-it').forEach(el=>{const a=L[+el.dataset.i],btns=$$('.ft button',a),title=$('.tt',a)?.textContent||'';
  $('[data-t]',el).onclick=()=>$('.tt',a).click();
  const up=$('[data-up]',el);if(up)up.onclick=()=>{if(ESC.has(title))return;ESC.add(title);audit('Eskalasi','Review & Approval · '+title+' → Pimpinan CC');window.ICC&&ICC.toast('⤴ Dinaikkan ke Pimpinan CC: '+title,'p');render()};
  $$('[data-b]',el).forEach(b=>b.onclick=()=>{const o=btns[+b.dataset.b];if(!o)return;const ok=o.classList.contains('ok');
   const rev=chOf(a).filter(c=>chSt(title,c)!=='ok'),okc=chOf(a).filter(c=>chSt(title,c)==='ok');
   if(ok&&rev.length&&!okc.length){window.ICC&&ICC.toast('Semua kanal ditandai revisi. Konten dikembalikan ke penyusun.','w');audit('Revisi per kanal',title+' · '+rev.map(c=>CHN[c]||c).join(', '));DONE.unshift([clock(),'Revisi',title+' · semua kanal']);return}
   o.click();if(ok)window.PBapproved&&PBapproved(title,okc);if(ok&&!a.dataset.kt){const pk=tierOf(a)==='k'?' · oleh approver piket '+piket().n:'',hd=h12(title),hn=hd?(hd.late?' · lewat batas H-12':' · sebelum batas H-12'):'';const n=pk+hn+(rev.length?' · terbit di '+okc.map(c=>CHN[c]||c).join(', ')+' · revisi: '+rev.map(c=>CHN[c]||c).join(', '):'');DONE.unshift([clock(),rev.length?'Disetujui sebagian':'Disetujui',title+n]);audit(rev.length?'Disetujui per kanal':'Disetujui',title+n);rev.length&&window.ICC&&ICC.toast('Terbit di '+okc.length+' kanal · '+rev.length+' kanal kembali ke penyusun untuk revisi','w')}setTimeout(render,500)});
  $$('[data-ch]',el).forEach(b=>b.onclick=()=>{const c=b.dataset.ch;CHS[title]=CHS[title]||{};CHS[title][c]=chSt(title,c)==='ok'?'rev':'ok';audit('Persetujuan kanal',title+' · '+(CHN[c]||c)+': '+(CHS[title][c]==='ok'?'disetujui':'revisi'));render()});});
 const sm=$('#rSmp');if(sm)sm.onclick=()=>{showS=!showS;render()};
 $$('#rList [data-sm]').forEach(b=>b.onclick=()=>{const s=SAMPLE[+b.dataset.sm];if(s[4])return;s[4]=1;audit('Audit sampel',s[1]);render()});
 $('#rDone').innerHTML=DONE.map(d=>`<div class="rv-dn"><span>${esc(d[0])}</span><span><span class="rv-tag ok">${esc(d[1])}</span></span><span>${esc(d[2])}</span></div>`).join('')||'<p class="rv-emp">Belum ada keputusan di sesi ini.</p>';
 $('#rRules').innerHTML=RULES.map((r,j)=>`<div class="rv-rl"><div><b>${esc(r[0])}</b><p>${esc(r[1])}</p>${r[2]?'':'<p class="nt">Belum disetujui. Masih lewat persetujuan biasa.</p>'}</div>${r[2]?`<span class="rv-tag ok">Aktif</span>`:`<button class="s-btn sm y" data-rl="${j}">Setujui aturan</button>`}</div>`).join('');
 $$('#rRules [data-rl]').forEach(b=>b.onclick=()=>{const r=RULES[+b.dataset.rl];r[2]=1;audit('Aturan disetujui',r[0]);window.ICC&&ICC.toast('✓ Aturan "'+r[0]+'" aktif','g');render()});
}
let built=false;
window.RVcatat=(st,t)=>{DONE.unshift([clock(),st,t]);if(!$('#rvv')||!$('#rvv').hidden)try{render()}catch(e){}};
const rvBadge=()=>{const n=$$('.nv').find(x=>x.textContent.includes('Review')),bd=n&&$('.bd',n);if(bd)bd.textContent=items().length};
setInterval(rvBadge,1500);rvBadge();
window.RVrender=()=>{if(!built){built=true;$('#rBack').onclick=()=>window.ICCshow('dash')}render()};
{const c=card(),l=c&&$('.ch .lnk',c);if(l){l.style.cursor='pointer';l.onclick=e=>{e.stopPropagation();window.ICCshow('rv')}}}
}
