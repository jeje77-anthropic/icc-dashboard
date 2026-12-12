/* Sidebar ala dashboard Satgas: kelompok ringkas, ikon garis, satu baris, menempel saat digulir.
   Teks menu tidak diubah (modul lain mencari menu berdasarkan teksnya). */
(function(){
const side=document.querySelector('.side');if(!side)return;
const P={
 home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
 ai:'M12 3v3M12 18v3M3 12h3M18 12h3M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M6.3 17.7l2.1-2.1M15.6 8.4l2.1-2.1M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
 ops:'M4 21 9 3M20 21 15 3M12 6v2M12 11v2M12 16v2',
 sl:'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 11a1 1 0 1 0 1 1M16 8l5-5',
 mr:'M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-1 1h-2M7 9h7M7 13h7M7 16h4',
 cv:'M4 5h16v11H9l-5 4z',
 ad:'M3 7l9 6 9-6M3 6h18v12H3z',
 kr:'M5 21V4M5 4h11l-2 4 2 4H5',
 rv:'M4 4h16v16H4zM8 12l3 3 5-6',
 pb:'M3 11 21 3l-6 18-3-8z',
 pu:'M12 3 6 20h12zM8.6 14h6.8M10 9h4M4 20h16',
 ca:'M4 20V10M10 20V4M16 20v-7M21 20H3',
 au:'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z',
 pg:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V20h-3v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H4v-3h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1 2-2 .1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V4h3v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1h.1v3h-.1a1.7 1.7 0 0 0-1.5 1z'};
const MAP=[['Command Center','home'],['Agen AI','ai'],['Operasional','ops'],['Social Listening','sl'],['Media &','mr'],['Percakapan Medsos','cv'],['Manajemen Aduan','ad'],['Penanganan Krisis','kr'],['Review','rv'],['Pekerjaan Unit','pu'],['Multichannel','pb'],['Communication Analytics','ca'],['Audit','au'],['Pengaturan','pg']];
const GR=[['Utama',['Command Center','Agen AI']],['Pantau',['Operasional','Social Listening','Media &']],['Layanan',['Percakapan Medsos','Manajemen Aduan','Penanganan Krisis']],['Publikasi',['Pekerjaan Unit','Multichannel','Review']],['Analitik',['Communication Analytics']],['Administrasi',['Pengaturan','Audit']]];
const find=k=>[...side.querySelectorAll('.nv')].find(n=>n.textContent.includes(k));
function icon(n,key){const ic=n.querySelector('.ic');if(!ic||ic.dataset.sv)return;ic.dataset.sv=1;const g=ic.textContent;ic.innerHTML='<i class="sd-g">'+g+'</i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+P[key]+'"/></svg>'}
function lay(){
 const want=MAP.every(([k])=>find(k));if(!want)return false;
 [...side.querySelectorAll('.sgrp')].forEach(g=>g.style.display='none');
 const foot=side.querySelector('.foot');if(foot)foot.style.display='none';
 const used=new Set();let ref=side.firstChild;
 GR.forEach(([t,ks])=>{let h=side.querySelector('.sd-h[data-t="'+t+'"]');if(!h){h=document.createElement('div');h.className='sd-h';h.dataset.t=t;h.textContent=t}side.insertBefore(h,ref);ref=h.nextSibling;
  ks.forEach(k=>{const n=find(k);if(!n)return;used.add(n);side.insertBefore(n,ref);ref=n.nextSibling})});
 MAP.forEach(([k,key])=>{const n=find(k);if(n)icon(n,key)});
 [...side.querySelectorAll('.nv')].forEach(n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3&&c.textContent.trim()){const sp=document.createElement('span');sp.className='sd-t';c.replaceWith(sp);sp.appendChild(c)}})});
 [...side.querySelectorAll('.nv')].forEach(n=>{if(!used.has(n))n.classList.add('sd-x');n.title=n.textContent.replace(/\d+$/,'').replace(/^\S+\s*/,'').trim()});
 side.classList.add('sd');return true}
let tries=0;const t=setInterval(()=>{if(lay()||++tries>40)clearInterval(t)},150);
new MutationObserver(()=>{if(side.classList.contains('sd'))MAP.forEach(([k,key])=>{const n=find(k);if(n)icon(n,key)})}).observe(side,{childList:true});
})();
