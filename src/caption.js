{
/* Studio Rilis Medsos: generate captions per channel from a feed post, complaint or report. DEMO. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICC=window.ICC,BRAND='{{BRAND}}',HANDLE='{{HANDLE}}',OPS='{{OPS}}',APP='{{APP}}';
const CH={x:['X','#000','X',280],ig:['Instagram','#dd2a7b','IG',2200],fb:['Facebook','#1877f2','f',5000],tt:['TikTok','#111','TT',2200],th:['Threads','#5b3fd6','@',500],wa:['WhatsApp Channel','#25d366','WA',1024],app:[APP,'#1d6fd1','AP',120]};
const chi=k=>`<span class="mi-chi" style="background:${CH[k][1]}">${CH[k][2]}</span>`;
const JN={info:['Informasi resmi','[INFO]','📢'],upd:['Update tindak lanjut','[UPDATE]','🔧'],maaf:['Permohonan maaf & penanganan','[UPDATE]','🙏'],klar:['Klarifikasi','[KLARIFIKASI]','✅'],apr:['Apresiasi & terima kasih','','💛'],lap:['Ringkasan laporan','[RANGKUMAN]','📊']};
const TOPIC=[[/transaksi|kartu|saldo|e-toll|gardu/i,'kendala transaksi di gerbang tol'],[/antre|antrean/i,'antrean di gerbang tol'],[/kecelakaan/i,'penanganan kejadian kecelakaan'],[/macet|padat|kepadatan/i,'kepadatan lalu lintas'],[/lubang|rusak|bergelombang|jalan/i,'kondisi permukaan jalan'],[/rest area|toilet|mushola|spklu/i,'fasilitas rest area'],[/preservasi|pekerjaan|perbaikan/i,'pekerjaan pemeliharaan jalan'],[/derek|mogok|patroli|petugas/i,'layanan bantuan petugas di jalan'],[/lajur|dibuka|ditutup/i,'status lajur'],[/tarif/i,'informasi tarif']];
const topic=t=>(TOPIC.find(([r])=>r.test(t))||[0,'layanan jalan tol'])[1];
const lokOf=t=>(t.match(/Rest Area KM \d+|GT [A-Z][\w]+(?: [A-Z][\w]+)?|(?:Tol |ruas )?(?:Japek|Jagorawi|Cipularang|Cipali|Palikanci|JORR|Jakarta[–-]Cikampek)(?: KM \d+)?|KM \d+/)||[''])[0];
const PII=/@\w{2,}|\b[A-Z][a-z]+ [A-Z]\.|\b08\d{7,}|\b\d{16}\b/;
const UNVER=/naik 30|dipastikan|pasti (selesai|dibuka)|hoaks/i;

/* ctx: {from, kind, text, lok, title, summary, onSent} → draft entry in Multichannel (one place to compose & preview) */
function studio(ctx){const kind=ctx.kind||'info';const tp=topic(ctx.text||ctx.title||'');const lok=ctx.lok||lokOf(ctx.text||'');
 const cut=t=>{t=String(t||'');if(t.length<=60)return t;t=t.slice(0,58);return t.slice(0,t.lastIndexOf(' '))+'…'};
 const tpl=kind==='apresiasi'?'apr':kind==='keluhan'?'maaf':'lay';
 const h=kind==='apresiasi'?'Terima kasih atas apresiasi Anda':kind==='keluhan'?'Mohon maaf atas '+tp:kind==='laporan'?cut((ctx.summary||ctx.title||'').split(/\. /)[0]):'Info terkini: '+tp;
 const cta=kind==='apresiasi'?'Kami akan terus menjaga kualitas layanan.':kind==='laporan'?'Tindak lanjut akan kami sampaikan melalui kanal resmi.':kind==='pertanyaan'?'Pembaruan kondisi akan kami sampaikan berkala.':'Laporan sudah diteruskan ke unit terkait dan sedang ditindaklanjuti.';
 const km=(lok.match(/KM \d+(?:\+\d+)?/)||[''])[0];
 ICC.closeModal&&ICC.closeModal();$('.drw')&&$('.drw').classList.remove('on');
 if(!window.PBopen)return ICC.toast('Multichannel belum tersedia','r');
 window.PBopen({tpl,h,r:lok,km,cta,from:String(ctx.from||'Rilis medsos').split(' · ')[0],ch:kind==='apresiasi'?['ig_feed']:['x']});ctx.onSent&&ctx.onSent()}
ICC.caption=studio;

/* ---------- attach buttons where releases make sense ---------- */
const btn=(cls,label)=>{const b=document.createElement('button');b.className=cls+' cs-btn';b.textContent=label;return b};
function hook(){
 // live feed: inside the expanded AI reply box
 $$('.feed .fi .fx').forEach(x=>{if(x.querySelector('.cs-btn'))return;const f=x.closest('.fi'),row=x.querySelector('div');if(!row)return;const b=btn('bt','📣 Rilis medsos');b.style.cssText='background:#2a1e5c;border-color:#5b3fd6;color:#e9e4ff';row.appendChild(b);
  b.onclick=e=>{e.stopPropagation();const lab=f.querySelector('.lab')?.textContent||'';const t=f.querySelector('p')?.textContent||'';studio({from:'Live Social Feed · '+lab,kind:/Apresiasi/.test(lab)?'apresiasi':/Pertanyaan/.test(lab)?'pertanyaan':/Keluhan|Aduan/.test(lab)?'keluhan':'info',text:t,onSent:()=>{if(!f.querySelector('.cs-tag'))f.querySelector('.h')?.insertAdjacentHTML('beforeend','<span class="lab cs-tag" style="margin-left:6px;background:#2a1e5c;color:#c4b5fd">📣 Draf di Multichannel</span>')}})}});
 // complaint drawer
 const dt=$('#dtitle')?.textContent||'',da=$('.drw.on .dact');if(da&&/^Aduan /.test(dt)&&!da.querySelector('.cs-btn')){const b=btn('mb','📣 Rilis ke medsos');da.insertBefore(b,da.lastElementChild);
  b.onclick=()=>{const body=$('.drw .dsec');const isi=body?.querySelector('h3')?.textContent||'';const meta=(body?.querySelector('.mt')?.textContent||'').split('·');studio({from:dt,kind:'keluhan',text:isi,lok:(meta[1]||'').trim()})}}
 // any report sheet in the modal
 const rep=$('#ovl.on .rep');const ma=rep&&rep.parentElement.querySelector('.mact');if(ma&&!ma.querySelector('.cs-btn')){const b=btn('mb','📣 Buat post medsos');ma.insertBefore(b,ma.lastElementChild);
  b.onclick=()=>{const t=rep.querySelector('.rh span')?.textContent||'Laporan';const p=[...rep.querySelectorAll('.rbody p')].map(x=>x.textContent).find(x=>x.length>60&&!/^Periode|^Sumber|DEMO/.test(x))||t;studio({from:t,kind:'laporan',title:t,summary:p.split('. ').slice(0,2).join('. ').replace(/\.$/,''),text:''})}}
}
new MutationObserver(()=>{clearTimeout(window.__csT);window.__csT=setTimeout(hook,30)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
hook();
}
