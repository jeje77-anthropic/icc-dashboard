{
/* Fase 3–5 di dashboard: antrean persetujuan dari server, draf agen server, analitik nyata, portal unit.
   Hanya aktif setelah masuk lewat login server (window.ICCuser). Tanpa login, dashboard tetap mode demo. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=(m,c)=>window.ICC&&ICC.toast(m,c);
const api=async(url,o)=>{const r=await fetch(url,o?{method:o.m||'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o.b||{})}:{cache:'no-store'});
 const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok){window.ICCdenied?window.ICCdenied(r.status,d.error):toast(d.error||'Gagal','r');const e=new Error(d.error||r.status);e.status=r.status;throw e}return d};
const on=()=>!!window.ICCuser;
const apCard=()=>$$('.card').find(c=>/Draf AI Menunggu/.test($('.ch h3',c)?.textContent||''));
const KANAL=['X','IG','WA'];

/* ---------- antrean persetujuan bersama ---------- */
let srvBaru=null;
window.ICCapBaru=async(a,x)=>{if(srvBaru){a.dataset.kt=srvBaru;return}const ex=window.ICCapExtra;window.ICCapExtra=null;if(!on())return;
 try{const d=await api('/api/konten',{b:{judul:x.title,tingkat:x.tag,teks:x.text,kanal:ex&&ex.kanal.length?ex.kanal:KANAL,perKanal:ex?ex.perKanal:undefined,sasaran:ex?ex.sasaran:undefined,sumber:String(x.meta||'').replace(/<[^>]*>/g,''),olehAI:true}});
  a.dataset.kt=d.konten.nomor;tandai(a,d.konten);toast('Tersimpan di server · '+d.konten.nomor+' menunggu persetujuan','b')}
 catch(e){a.classList.add('gone');a.style.display='none'}};
function tandai(a,k){const fc=$('.fc',a);if(!fc)return;const me=window.ICCuser,mine=k.pembuat&&me&&k.pembuat.id===me.id&&me.email!=='petugas@icc.local';
 fc.textContent=(mine?'Dibuat oleh Anda · perlu penyetuju lain':'Oleh '+(k.pembuat?k.pembuat.nama:'—'))+(k.lewat?' · lewat batas, naik ke '+k.naikKe:'');fc.classList.toggle('w',!!(mine||k.lewat))}
let dikenal={};
async function sinkron(){if(!on())return;const c=apCard();if(!c)return;
 let L;try{L=(await api('/api/konten?status=menunggu')).konten}catch(e){return}
 $$('.ap:not([data-kt])',c).forEach(a=>{a.classList.add('gone');a.style.display='none'});
 const ada=new Set(L.map(k=>k.nomor));
 $$('.ap[data-kt]',c).forEach(a=>{if(!ada.has(a.dataset.kt)&&a.dataset.izin!=='1'){a.classList.add('gone');a.style.display='none'}});
 for(const k of L.slice().reverse()){let a=$(`.ap[data-kt="${k.nomor}"]`,c);
  if(!a){srvBaru=k.nomor;try{ICC.addAp(k.tingkat,k.tingkat==='KRITIS'?'kr':'in',esc(k.sumber)+' · '+k.nomor,esc(k.judul),k.teks)}finally{srvBaru=null}a=$(`.ap[data-kt="${k.nomor}"]`,c)}
  if(a)tandai(a,k);dikenal[k.nomor]=k}}
/* klik Setujui / Revisi pada konten server: keputusan dicatat di server dulu */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ap[data-kt] .bt');if(!b)return;const a=b.closest('.ap');
 if(a.dataset.izin==='1')return;e.stopImmediatePropagation();e.preventDefault();
 const n=a.dataset.kt,title=$('.tt',a)?.textContent||n;
 if(b.classList.contains('ok')){b.disabled=true;api('/api/konten/'+n+'/aksi',{b:{aksi:'setujui'}}).then(d=>{
   const K=d.konten.kiriman||[],cnt=s=>K.filter(x=>x.status===s).length;a.dataset.izin='1';b.disabled=false;b.click();
   window.RVcatat&&RVcatat('Disetujui',title+' · '+n);
   toast('✓ '+n+' disetujui dan diterbitkan: '+cnt('terkirim')+' terkirim, '+cnt('simulasi')+' simulasi'+(cnt('gagal')?', '+cnt('gagal')+' gagal':''),cnt('gagal')?'y':'g')}).catch(()=>{b.disabled=false})}
 else putus(a,n,title)},true);
function putus(a,n,title){ICC.modal(`<h2>Keputusan untuk ${esc(n)}</h2><p class="mt">${esc(title)}</p><small class="ml2">Alasan (wajib, dikirim ke pembuat)</small><textarea id="kRs" rows="3" placeholder="Contoh: tambahkan kalimat empati, cek lagi jam kejadian"></textarea>
 <div class="mact"><button class="mb" id="kTl">Tolak</button><button class="mb y" id="kRv">Minta revisi</button></div>`,520);
 const go=aksi=>{const c=$('#kRs').value.trim();if(!c){toast('Tulis alasannya dulu','y');return}
  api('/api/konten/'+n+'/aksi',{b:{aksi,catatan:c}}).then(()=>{ICC.closeModal();a.classList.add('gone');a.style.display='none';
   window.RVcatat&&RVcatat(aksi==='tolak'?'Ditolak':'Diminta revisi',title+' · '+n);toast(n+(aksi==='tolak'?' ditolak':' dikembalikan untuk revisi'),'b')}).catch(()=>{})};
 $('#kTl').onclick=()=>go('tolak');$('#kRv').onclick=()=>go('revisi')}

/* ---------- analitik dari data nyata ---------- */
let AN=null,anLoad=false;
const fmt=(v,s)=>v==null?'—':v+(s||'');
window.ICCanalitikHTML=()=>{if(!on())return'';
 if(!AN){if(!anLoad){anLoad=true;api('/api/analitik?hari=30').then(d=>{AN=d;const b=$('#caTabs button[data-m="ad"].on');if(b&&!$('#cav').hidden)b.click()}).catch(()=>{}).finally(()=>{anLoad=false})}
  return'<div class="s-c" style="margin-bottom:14px"><div class="s-ch"><h3>Data nyata dari database</h3></div><p class="pg-note">Memuat…</p></div>'}
 const A=AN.aduan,K=AN.konten,row=(a,b)=>`<tr><td>${esc(a)}</td><td style="text-align:right"><b>${esc(b)}</b></td></tr>`;
 const unit=A.perUnit.length?`<table class="pg-tb"><thead><tr><th>Unit tujuan disposisi</th><th style="text-align:right">Disposisi</th><th style="text-align:right">Sudah lapor</th><th style="text-align:right">Rata-rata lapor</th></tr></thead><tbody>${A.perUnit.map(u=>`<tr><td>${esc(u.unit)}</td><td style="text-align:right">${u.disposisi}</td><td style="text-align:right">${u.laporan}</td><td style="text-align:right">${fmt(u.rataLaporanJam,' jam')}</td></tr>`).join('')}</tbody></table>`:'<p class="pg-note">Belum ada disposisi.</p>';
 return`<div class="s-c" style="margin-bottom:14px"><div class="s-ch"><h3>Data nyata dari database · ${AN.periodeHari} hari terakhir</h3></div>
  <div class="pg-two"><table class="pg-tb"><tbody>${row('Aduan masuk',A.jumlah)}${row('Selesai',A.selesai+' ('+fmt(A.persenSelesai,'%')+')')}${row('Rata-rata respons pertama',fmt(A.rataResponsMenit,' menit'))}${row('Rata-rata sampai selesai',fmt(A.rataSelesaiJam,' jam'))}</tbody></table>
  <table class="pg-tb"><tbody>${row('Konten diajukan',K.jumlah)}${row('Draf dari agen AI',K.dariAI)}${row('Rata-rata waktu persetujuan',fmt(K.rataPersetujuanMenit,' menit'))}${row('Kiriman ke kanal',AN.kiriman.reduce((s,x)=>s+x.n,0))}</tbody></table></div>
  ${unit}<p class="pg-note">Kartu di bawah ini masih contoh (DEMO).</p></div>`};

/* ---------- setelah masuk ---------- */
window.addEventListener('icc-login',e=>{const u=e.detail;if(!u)return;
 setTimeout(sinkron,600);setInterval(sinkron,20000);
 if(u.peran==='Unit / Anak usaha')setTimeout(()=>{window.ICCshow&&ICCshow('ad');toast('Portal unit: aduan yang didisposisikan ke '+(u.unit||'unit Anda'),'b')},700)});
}
