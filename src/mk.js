/* Ukuran komunikasi di Command Center (arahan mentor): sebaran aduan per saluran, topik terbanyak, waktu respons, penyelesaian, sentimen. Menggantikan baris KPI lama. DATA DEMO. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=$('.main');if(!main||!window.ADrows)return;
const APP='{{APP}}';
const CHN={X:'X',IG:'Instagram',FB:'Facebook',TT:'TikTok',TH:'Threads',YT:'YouTube',WA:'WhatsApp',CC:'Call center',APP:APP};
const IK={X:'X',IG:'IG',FB:'FB',TT:'TT',TH:'TH',YT:'YT',WA:'WA'};
const SOC=['X','IG','FB','TT','TH','YT'];
const COL={X:'#94a3b8',IG:'#d6249f',FB:'#1877f2',TT:'#25f4ee',TH:'#a78bfa',YT:'#ef4444',WA:'#22c55e',CC:'#f59e0b',APP:'#0ea5e9'};
const PD={hari:[[0],'Hari ini',[1]],m7:[[0,1,2,3,4,5,6],'7 hari',[7,8,9,10,11,12,13]],bln:[null,'Bulan ini',null]};
let P='hari';
const pct=(a,b)=>b?Math.round(a/b*100):0,f1=x=>String(Math.round(x*10)/10).replace('.',',');
const inP=(r,p)=>{const d=PD[p][0];return d?d.includes(r.day):true};
const stOf=r=>String(r.st||'').toLowerCase();
const card=document.createElement('div');card.className='card mk';card.id='mkCard';
const old=main.querySelector(':scope > .kpis');
function place(){const k=main.querySelector(':scope > .kpis');if(k){k.style.display='none';if(card.previousElementSibling!==k)k.after(card)}else if(!card.isConnected)main.appendChild(card)}
function sent(p){const S=window.SLdata,M=window.SLmeta;if(!S||!M)return null;const D=864e5,s0=(()=>{const t=new Date(M.NOW);t.setHours(0,0,0,0);return t.getTime()})();
 const dOf=ts=>Math.floor((s0+D-1-ts)/D);const cur=PD[p][0],prev=PD[p][2];
 const pick=ds=>S.filter(c=>ds?ds.includes(dOf(c.ts)):dOf(c.ts)<30);const A=pick(cur),B=prev?pick(prev):S.filter(c=>{const d=dOf(c.ts);return d>=30&&d<60});
 const r=L=>L.length?{neg:L.filter(c=>c.s==='neg').length/L.length,pos:L.filter(c=>c.s==='pos').length/L.length}:null;return{a:r(A),b:r(B),n:A.length}}
function render(){place();const R=ADrows().filter(r=>inP(r,P)),n=R.length;
 const byCh={};R.forEach(r=>{const k=r.ch||'CC';byCh[k]=(byCh[k]||0)+1});const CHS=Object.entries(byCh).sort((a,b)=>b[1]-a[1]);
 const soc=R.filter(r=>SOC.includes(r.ch)).length,off=R.filter(r=>r.ch==='APP').length;
 const byK={};R.forEach(r=>{const k=r.kat||'Lainnya';byK[k]=(byK[k]||0)+1});const KS=Object.entries(byK).sort((a,b)=>b[1]-a[1]).slice(0,5),kmax=KS.length?KS[0][1]:1;
 const rs=R.filter(r=>+r.resp>0).map(r=>Object.assign({},r,{resp:+r.resp})),avg=rs.length?rs.reduce((a,r)=>a+r.resp,0)/rs.length:0,fast=rs.filter(r=>r.resp<=15).length;
 const AS=window.ADstats?ADstats(P):null,done=AS?AS.selesai:R.filter(r=>stOf(r)==='selesai').length;
 const S=sent(P),dp=S&&S.a&&S.b?Math.round((S.a.pos-S.b.pos)*100):null,dn=S&&S.a&&S.b?Math.round((S.a.neg-S.b.neg)*100):null;
 const ik=k=>IK[k]&&window.ICCik?ICCik(IK[k],'mk-ik'):'';
 card.innerHTML=`<div class="ch"><h3>Ukuran komunikasi</h3><div class="mk-tabs">${Object.entries(PD).map(([k,v])=>`<button type="button" data-p="${k}" class="${k===P?'on':''}">${v[1]}</button>`).join('')}</div></div>
 <div class="mk-g">
  <div class="mk-b mk-ch"><h4>Aduan per saluran <span>${n} aduan</span></h4>
   <div class="mk-bar">${CHS.map(([k,v])=>`<i style="width:${v/n*100}%;background:${COL[k]||'#64748b'}" title="${esc(CHN[k]||k)} · ${v}"></i>`).join('')}</div>
   <div class="mk-ls">${CHS.map(([k,v])=>`<button type="button" data-ch="${esc(k)}"><span class="mk-dot" style="background:${COL[k]||'#64748b'}"></span>${ik(k)}<b>${esc(CHN[k]||k)}</b><em>${pct(v,n)}%</em><small>${v}</small></button>`).join('')||'<p class="mk-e">Belum ada aduan.</p>'}</div>
   <p class="mk-gap">Media sosial <b>${pct(soc,n)}%</b> · ${esc(APP)} <b>${pct(off,n)}%</b></p></div>
  <div class="mk-b mk-tp"><h4>Topik keluhan terbanyak</h4>${KS.map(([k,v])=>`<button type="button" data-kat="${esc(k)}"><span>${esc(k)}</span><i><u style="width:${v/kmax*100}%"></u></i><b>${v}</b><em>${pct(v,n)}%</em></button>`).join('')||'<p class="mk-e">Belum ada aduan.</p>'}</div>
  <div class="mk-b mk-m"><div class="mk-t" data-go="sl"><small>Sentimen positif publik</small><b>${S&&S.a?Math.round(S.a.pos*100):'–'}<span>%</span></b><em class="${dp>0?'up':dp<0?'dn':''}">${dp==null?'':(dp>0?'▲ ':dp<0?'▼ ':'')+Math.abs(dp)+' poin vs '+(P==='hari'?'kemarin':P==='m7'?'7 hari sebelumnya':'bulan lalu')}</em></div>
   <div class="mk-t" data-go="sl"><small>Sentimen negatif publik</small><b>${S&&S.a?Math.round(S.a.neg*100):'–'}<span>%</span></b><em class="${dn<0?'up':dn>0?'dn':''}">${dn==null?'':(dn<0?'▼ ':dn>0?'▲ ':'')+Math.abs(dn)+' poin'}</em></div>
   <div class="mk-t" data-go="ca"><small>Dampak setelah info disebar</small><b class="mk-sm">H+3 · H+7</b><em>Lihat Dampak komunikasi →</em></div></div>
 </div>`;
 $$('[data-p]',card).forEach(b=>b.onclick=()=>{P=b.dataset.p;render()});
 const go=o=>window.ADgo&&ADgo(Object.assign({p:P},o));
 $$('[data-ch]',card).forEach(b=>b.onclick=()=>go({ch:b.dataset.ch,lab:PD[P][1]+' · '+(CHN[b.dataset.ch]||b.dataset.ch)}));
 $$('[data-kat]',card).forEach(b=>b.onclick=()=>go({kat:b.dataset.kat,lab:PD[P][1]+' · '+b.dataset.kat}));
 $$('[data-go]',card).forEach(b=>b.onclick=()=>{const g=b.dataset.go;
  if(g==='resp')go({lab:PD[P][1]+' · waktu respons',note:'Rata-rata dihitung dari aduan yang sudah dibalas'});
  else if(g==='sel')go({st:'selesai',lab:PD[P][1]+' · selesai'});
  else if(g==='sl')window.ICCshow&&ICCshow('sl');
  else if(g==='ca'){window.ICCshow&&ICCshow('ca');setTimeout(()=>{const c=$('#ocDamp');c&&c.scrollIntoView({behavior:'smooth',block:'start'})},300)}})}
render();setInterval(()=>{const v=$('#ccv');if(!document.hidden)render()},6000);
document.addEventListener('lv:new',()=>setTimeout(render,700));
})();
