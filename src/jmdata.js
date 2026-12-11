/* Internal build only: official ruas and operator data (window.JMDATA is injected by the internal build) */
{const D=window.JMDATA;if(D){
 const by=n=>(D.ops.find(o=>o.n===n)||{}).p;
 /* map keys -> operator lines */
 const MAP={merak:[['Jakarta–Tangerang',by('Tol Jakarta - Tangerang')],['Tangerang–Merak','PT Marga Mandala Sakti']],
  jakci:[['Jakarta–Cikampek',by('Tol Jakarta - Cikampek')]],jago:[['Jagorawi',by('Tol Jagorawi')]],jorr:[['JORR',by('Tol JORR E')]],
  cipu:[['Cipularang & Padaleunyi',by('Tol Cipularang')]],palik:[['Palimanan–Kanci',by('Tol Palimanan - Kanci')]],
  pant:[['Batang–Semarang',by('Tol Batang-Semarang')]],smgsolo:[['Semarang–Solo',by('Tol Semarang - Solo')]],
  solong:[['Solo–Ngawi',by('Tol Solo - Ngawi')]],ngsby:[['Ngawi–Kertosono',by('Tol Ngawi - Kertosono')],['Surabaya–Mojokerto',by('Tol Surabaya - Mojokerto')]],
  sbyprob:[['Surabaya–Gempol',by('Tol Surabaya - Gempol')],['Gempol–Pasuruan',by('Tol Gempol - Pasuruan')]],
  mlg:[['Gempol–Pandaan',by('Tol Gempol - Pandaan')],['Pandaan–Malang',by('Tol Pandaan - Malang')]],
  bali:[['Nusa Dua–Ngurah Rai–Benoa',by('Tol Nusa Dua-Ngurah Rai-Benoa')]],medan:[['Belmera',by('Tol Belawan-Medan-Tj. Morawa (Belmera)')]],
  kual:[['Medan–Kualanamu–Tebing Tinggi',by('Tol Medan - Kualanamu - Tebing Tinggi')]],balsam:[['Balikpapan–Samarinda',by('Tol Balikpapan - Samarinda')]],
  manbit:[['Manado–Bitung',by('Tol Manado - Bitung')]]};
 /* complaint ruas label prefix -> operator */
 const PFX=[['Japek',by('Tol Jakarta - Cikampek')],['Jagorawi',by('Tol Jagorawi')],['JORR',by('Tol JORR E')],['Cipularang',by('Tol Cipularang')],
  ['Palikanci',by('Tol Palimanan - Kanci')],['Batang–Semarang',by('Tol Batang-Semarang')],['Semarang–Solo',by('Tol Semarang - Solo')],
  ['Ngawi–Kertosono',by('Tol Ngawi - Kertosono')],['Belmera',by('Tol Belawan-Medan-Tj. Morawa (Belmera)')],
  ['Balikpapan–Samarinda',by('Tol Balikpapan - Samarinda')],['Tangerang–Merak','PT Marga Mandala Sakti']];
 window.JMPENGELOLA=r=>{r=r||'';const h=PFX.find(([k])=>r.startsWith(k));return h&&h[1]?'Pengelola ruas · '+h[1]:null};
 window.JMMAP=MAP;const RDN={"merak": "Jakarta–Tangerang–Merak", "jakci": "Jakarta–Cikampek", "jago": "Jagorawi", "jorr": "JORR arah Pondok Indah", "cipu": "Cipularang–Padaleunyi", "cipali": "Cikopo–Palimanan", "palik": "Palimanan–Kanci", "pant": "Kanci–Pejagan–Batang–Semarang", "smgsolo": "Semarang–Solo", "solong": "Solo–Ngawi", "ngsby": "Ngawi–Kertosono–Surabaya", "sbyprob": "Surabaya–Gempol–Probolinggo", "mlg": "Pandaan–Malang", "bali": "Bali Mandara", "medan": "Belawan–Medan–Tebing Tinggi", "kual": "Medan–Kualanamu", "balsam": "Balikpapan–Samarinda", "manbit": "Manado–Bitung", "mks": "Makassar"};
 /* add operator lines to the ruas popup on the map */
 const pc=document.getElementById('popc');
 if(pc){const add=()=>{if(pc.querySelector('.jm-pg'))return;const t=(pc.querySelector('b')||{}).textContent||'';
   const k=Object.keys(RDN).find(x=>RDN[x]===t.replace(/^Tol /,''));
   const L=k&&MAP[k];const d=document.createElement('div');d.className='jm-pg';
   d.innerHTML=L?L.map(([s,p])=>`<span>${s}</span><b>${p||'—'}</b>`).join(''):'<span>Pengelola</span><b>'+D.nf+'</b>';
   const m=pc.querySelector('.m');m?m.after(d):pc.appendChild(d)};
  new MutationObserver(add).observe(pc,{childList:true});add()}
}}
