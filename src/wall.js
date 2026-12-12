/* Peta Command Center sebagai layar display (layar penuh / video wall). DEMO. */
{const box=document.getElementById('mapbox'),card=box&&box.closest('.card');
if(card){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r=card.querySelector('.ch .r'),btn=document.createElement('button');btn.type='button';btn.className='wl-btn';btn.title='Tampilkan peta sebagai layar display';
btn.innerHTML='⛶ Layar penuh';if(r)r.append(btn);
const side=document.createElement('aside');side.className='wl-side';
side.innerHTML='<div class="wl-clock"><b id="wlClk">--:--:--</b><span id="wlDate"></span></div><h4>Aduan masuk · live</h4><div class="wl-list" id="wlList"><p class="wl-empty">Menunggu aduan baru…</p></div><div class="wl-sum" id="wlSum"></div><button type="button" class="wl-exit" id="wlExit">✕ Keluar layar penuh <small>(Esc)</small></button>';
card.append(side);
const L=[];let tick=null;
const ICO={Keluhan:'k-r',Pertanyaan:'k-y',Apresiasi:'k-g'};
const draw=()=>{const el=document.getElementById('wlList');if(!el)return;
 const F=(window.ADdata||[]).filter(r=>r.day===0&&r.st!=='selesai').sort((a,b)=>String(b.jam).localeCompare(String(a.jam))).map(r=>({u:r.u,pf:r.ch,jam:String(r.jam||'').replace('.',':'),ruas:r.ruas,kat:r.kat,x:r.x,type:/\?/.test(r.x)?'Pertanyaan':'Keluhan',ad:r.id}));
 const LL=L.concat(F).slice(0,12);
 el.innerHTML=LL.length?LL.map(o=>`<div class="wl-it ${ICO[o.type]||'k-y'}" data-id="${o.t?o.t.id:''}" data-ad="${o.ad||''}"><i></i><div><div class="wl-h"><b>${esc(o.u)}</b><span>${o.pf} · ${o.jam}</span></div><div class="wl-r">${esc(o.ruas)} · ${esc(o.kat)}</div><p>${esc(o.x)}</p></div></div>`).join(''):'<p class="wl-empty">Menunggu aduan baru…</p>';
 el.querySelectorAll('.wl-it[data-id]').forEach(d=>{if(d.dataset.id)d.onclick=()=>{exit();window.CVopen(d.dataset.id)};else if(d.dataset.ad&&window.ADopen)d.onclick=()=>{exit();window.ICCshow&&ICCshow('ad');setTimeout(()=>ADopen(d.dataset.ad),300)}});
 const k=LL.filter(o=>o.type==='Keluhan').length,q=LL.filter(o=>o.type==='Pertanyaan').length,a=LL.filter(o=>o.type==='Apresiasi').length;
 document.getElementById('wlSum').innerHTML=`<span class="k-r"><b>${k}</b>keluhan</span><span class="k-y"><b>${q}</b>pertanyaan</span><span class="k-g"><b>${a}</b>apresiasi</span>`};
document.addEventListener('lv:new',e=>{const o=Object.assign({},e.detail);o.jam=(document.querySelector('.clock b')?.textContent||'').slice(0,5);L.unshift(o);if(L.length>40)L.pop();draw()});
const clk=()=>{const c=document.querySelector('.clock b'),d=document.querySelector('.clock span, .clock small');const a=document.getElementById('wlClk');if(a&&c)a.textContent=c.textContent;const b=document.getElementById('wlDate');if(b&&d)b.textContent=d.textContent};
const on=()=>card.classList.contains('cc-wall');
const fit=()=>{try{window.dispatchEvent(new Event('resize'))}catch(e){}};
const enter=()=>{if(on())return;card.classList.add('cc-wall');const px=document.getElementById('popx'),pp=document.getElementById('pop');if(px&&pp&&getComputedStyle(pp).display!=='none')px.click();document.documentElement.classList.add('cc-wall-on');btn.innerHTML='✕ Keluar';draw();clk();tick=setInterval(clk,1000);
 try{const q=card.requestFullscreen&&card.requestFullscreen();q&&q.catch&&q.catch(()=>{})}catch(e){}
 setTimeout(fit,60);window.PBaudit&&window.PBaudit('Layar display','Peta Command Center dibuka layar penuh')};
const exit=()=>{if(!on())return;card.classList.remove('cc-wall');document.documentElement.classList.remove('cc-wall-on');btn.innerHTML='⛶ Layar penuh';clearInterval(tick);
 try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}setTimeout(fit,60)};
btn.onclick=()=>on()?exit():enter();
document.getElementById('wlExit').onclick=exit;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&on())exit()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&on())exit()});
window.WLenter=enter;window.WLexit=exit;}}
