/* Topik harian (masukan mentor): proporsi percakapan per topik dan per kanal untuk satu tanggal. Ada di Social Listening. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sec=$('#slv');if(!sec||!window.SLdata)return;
const M=window.SLmeta,D=864e5,HR=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const COL=['#3b82f6','#f6c21c','#ef4444','#22c55e','#a855f7','#06b6d4','#f97316','#ec4899','#84cc16','#94a3b8','#64748b'];
const KC=Object.keys(M.CAT),cc=k=>COL[KC.indexOf(k)%COL.length];
const PK={ig:'IG',x:'X',th:'TH',tt:'TT',fb:'FB',yt:'YT'};
const ik=p=>window.ICCik?ICCik(PK[p]||p,'th-ik'):'';
const start=()=>{const t=new Date(M.NOW);t.setHours(0,0,0,0);return t.getTime()};
const dayOf=ts=>Math.floor((start()+D-1-ts)/D);
let DAY=0;
const card=document.createElement('div');card.className='s-c thd';card.id='thDay';
const top=$('.s-top',sec);(top&&top.nextElementSibling?top.parentNode.insertBefore(card,top.nextElementSibling):sec.appendChild(card));
const pct=(a,b)=>b?Math.round(a/b*100):0;
function render(){const L=SLdata.filter(c=>dayOf(c.ts)===DAY),n=L.length;
 const t=new Date(start()-DAY*D),lab=(DAY===0?'Hari ini · ':DAY===1?'Kemarin · ':'')+HR[t.getDay()]+', '+t.getDate()+' '+BL[t.getMonth()]+' '+t.getFullYear();
 const by={};L.forEach(c=>{(by[c.cat]=by[c.cat]||[]).push(c)});const T=Object.entries(by).sort((a,b)=>b[1].length-a[1].length);
 const pls=Object.keys(M.PL).map(p=>[p,L.filter(c=>c.p===p)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
 const chips=[];for(let i=0;i<7;i++){const d=new Date(start()-i*D);chips.push(`<button type="button" data-d="${i}" class="${i===DAY?'on':''}">${i===0?'Hari ini':i===1?'Kemarin':HR[d.getDay()].slice(0,3)+' '+d.getDate()}</button>`)}
 card.innerHTML=`<div class="s-ch"><h3>Topik harian</h3><div class="r">${esc(lab)} · ${n} percakapan</div></div>
 <div class="th-days">${chips.join('')}</div>
 ${n?`<div class="th-bar">${T.map(([k,a])=>`<i style="width:${a.length/n*100}%;background:${cc(k)}" title="${esc(M.CAT[k])} · ${a.length} (${pct(a.length,n)}%)"></i>`).join('')}</div>
 <div class="th-g"><div><h4>Per topik <small>urut terbanyak</small></h4><table class="s-tbl th-tb"><tr><th>Topik</th><th>Jumlah</th><th>Porsi</th><th>Sentimen</th><th>Kanal terbanyak</th></tr>${T.map(([k,a])=>{const s={neg:0,neu:0,pos:0};a.forEach(c=>s[c.s]=(s[c.s]||0)+1);const pc={};a.forEach(c=>pc[c.p]=(pc[c.p]||0)+1);const tp=Object.entries(pc).sort((x,y)=>y[1]-x[1])[0];
  return`<tr data-cat="${k}" title="Tampilkan percakapan topik ini"><td><span class="th-dot" style="background:${cc(k)}"></span>${esc(M.CAT[k])}</td><td>${a.length}</td><td>${pct(a.length,n)}%</td><td><div class="th-sm"><i class="neg" style="width:${s.neg/a.length*100}%"></i><i class="neu" style="width:${s.neu/a.length*100}%"></i><i class="pos" style="width:${s.pos/a.length*100}%"></i></div><small>${pct(s.neg,a.length)}% negatif</small></td><td>${tp?ik(tp[0])+' '+esc(M.PL[tp[0]].n)+' · '+pct(tp[1],a.length)+'%':'–'}</td></tr>`}).join('')}</table></div>
 <div><h4>Per kanal <small>porsi topik di tiap kanal</small></h4>${pls.map(([p,a])=>{const b={};a.forEach(c=>b[c.cat]=(b[c.cat]||0)+1);const S=Object.entries(b).sort((x,y)=>y[1]-x[1]);
  return`<div class="th-pl"><div class="th-pn">${ik(p)} <b>${esc(M.PL[p].n)}</b><span>${a.length} · ${pct(a.length,n)}%</span></div><div class="th-bar sm">${S.map(([k,v])=>`<i style="width:${v/a.length*100}%;background:${cc(k)}" title="${esc(M.CAT[k])} · ${v}"></i>`).join('')}</div><div class="th-top">${S.slice(0,2).map(([k,v])=>`<span><span class="th-dot" style="background:${cc(k)}"></span>${esc(M.CAT[k])} ${pct(v,a.length)}%</span>`).join('')}</div></div>`}).join('')}</div></div>`:'<p class="th-e">Belum ada percakapan pada tanggal ini.</p>'}`;
 $$('[data-d]',card).forEach(b=>b.onclick=()=>{DAY=+b.dataset.d;render()});
 $$('tr[data-cat]',card).forEach(r=>r.onclick=()=>{const s=$('#sCat');if(s&&[...s.options].some(o=>o.value===r.dataset.cat)){s.value=r.dataset.cat;s.dispatchEvent(new Event('change',{bubbles:true}));const tb=$('#sTabs');tb&&tb.scrollIntoView({behavior:'smooth',block:'start'})}})}
const orig=window.SLrender;if(orig&&!orig._th){const w=function(){const r=orig.apply(this,arguments);render();return r};w._th=1;window.SLrender=w}
render();setInterval(()=>{if(!sec.hidden)render()},15000);
})();
