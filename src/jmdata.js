/* Internal build only: official ruas and operator data (window.JMDATA is injected by the internal build) */
{const D=window.JMDATA;if(D){
 const by=n=>(D.ops.find(o=>o.n===n)||{}).p;
 /* map keys -> operator lines */
 const MAP={merak:[['Jakarta–Tangerang',by('Tol Jakarta - Tangerang')]],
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
 const PNAME={'Japek II Selatan':'Tol Jakarta - Cikampek II Selatan','Japek':'Tol Jakarta - Cikampek','MBZ':'Tol Mohamed Bin Zayed (MBZ)','Jagorawi':'Tol Jagorawi','JORR':'Tol JORR E','Cawang–Tomang–Pluit':'Tol Cawang - Tomang - Pluit','Jakarta–Tangerang':'Tol Jakarta - Tangerang','Sedyatmo':'Tol Prof. Dr. Ir. Sedyatmo','Ulujami–Serpong':'Tol Ulujami - Pondok Aren - Serpong','Kebon Jeruk–Ulujami':'Tol Kebon Jeruk - Ulujami','Kunciran–Serpong':'Tol Kunciran - Serpong','Kunciran–Cengkareng':'Tol Kunciran-Cengkareng','Serpong–Cinere':'Tol Serpong - Cinere','Bogor Ring Road':'Tol Bogor Ring Road','Cipularang':'Tol Cipularang','Padaleunyi':'Tol Padaleunyi','Palikanci':'Tol Palimanan - Kanci','Batang–Semarang':'Tol Batang-Semarang','Semarang ABC':'Tol Semarang Seksi A,B,C','Semarang–Solo':'Tol Semarang - Solo','Solo–Ngawi':'Tol Solo - Ngawi','Ngawi–Kertosono':'Tol Ngawi - Kertosono','Surabaya–Mojokerto':'Tol Surabaya - Mojokerto','Surabaya–Gempol':'Tol Surabaya - Gempol','Gempol–Pasuruan':'Tol Gempol - Pasuruan','Gempol–Pandaan':'Tol Gempol - Pandaan','Pandaan–Malang':'Tol Pandaan - Malang','Solo–Jogja':'Tol Solo-Yogyakarta-NYIA Kulon Progo Segmen Kartasura-Prambanan','Nusa Dua–Benoa':'Tol Nusa Dua-Ngurah Rai-Benoa','Belmera':'Tol Belawan-Medan-Tj. Morawa (Belmera)','Kualanamu–Tebing Tinggi':'Tol Medan - Kualanamu - Tebing Tinggi','Balikpapan–Samarinda':'Tol Balikpapan - Samarinda','Manado–Bitung':'Tol Manado - Bitung'};
 const PFX=[['Japek II Selatan',by('Tol Jakarta - Cikampek II Selatan')],['Japek',by('Tol Jakarta - Cikampek')],['MBZ',by('Tol Mohamed Bin Zayed (MBZ)')],['Jagorawi',by('Tol Jagorawi')],['JORR',by('Tol JORR E')],['Cawang–Tomang–Pluit',by('Tol Cawang - Tomang - Pluit')],['Jakarta–Tangerang',by('Tol Jakarta - Tangerang')],['Sedyatmo',by('Tol Prof. Dr. Ir. Sedyatmo')],['Ulujami–Serpong',by('Tol Ulujami - Pondok Aren - Serpong')],['Kebon Jeruk–Ulujami',by('Tol Kebon Jeruk - Ulujami')],['Kunciran–Serpong',by('Tol Kunciran - Serpong')],['Kunciran–Cengkareng',by('Tol Kunciran-Cengkareng')],['Serpong–Cinere',by('Tol Serpong - Cinere')],['Bogor Ring Road',by('Tol Bogor Ring Road')],['Cipularang',by('Tol Cipularang')],['Padaleunyi',by('Tol Padaleunyi')],['Palikanci',by('Tol Palimanan - Kanci')],['Batang–Semarang',by('Tol Batang-Semarang')],['Semarang ABC',by('Tol Semarang Seksi A,B,C')],['Semarang–Solo',by('Tol Semarang - Solo')],['Solo–Ngawi',by('Tol Solo - Ngawi')],['Ngawi–Kertosono',by('Tol Ngawi - Kertosono')],['Surabaya–Mojokerto',by('Tol Surabaya - Mojokerto')],['Surabaya–Gempol',by('Tol Surabaya - Gempol')],['Gempol–Pasuruan',by('Tol Gempol - Pasuruan')],['Gempol–Pandaan',by('Tol Gempol - Pandaan')],['Pandaan–Malang',by('Tol Pandaan - Malang')],['Solo–Jogja',by('Tol Solo-Yogyakarta-NYIA Kulon Progo Segmen Kartasura-Prambanan')],['Nusa Dua–Benoa',by('Tol Nusa Dua-Ngurah Rai-Benoa')],['Belmera',by('Tol Belawan-Medan-Tj. Morawa (Belmera)')],['Kualanamu–Tebing Tinggi',by('Tol Medan - Kualanamu - Tebing Tinggi')],['Balikpapan–Samarinda',by('Tol Balikpapan - Samarinda')],['Manado–Bitung',by('Tol Manado - Bitung')]];

 const opOf=r=>{r=r||'';const h=PFX.find(([k])=>r.startsWith(k));return h?D.ops.find(o=>o.n===PNAME[h[0]])||null:null};
 /* disposition targets for one complaint: operator of the ruas, its regional, the supporting subsidiary for the problem type */
 window.JMDISP=r=>{const o=opOf(r.ruas),txt=(r.kat||'')+' '+(r.x||''),g=[],seen=new Set(),push=(lab,arr)=>{const out=[];arr.forEach(x=>{if(x&&!seen.has(x)){seen.add(x);out.push(x)}});if(out.length)g.push([lab,out])};
  const lab=e=>(/^PT/.test(e.n)?'Anak usaha · ':'Kantor pusat · ')+e.n;
  const rt=D.route.find(([re])=>new RegExp(re,'i').test(txt)),ent=rt&&D.ent.find(e=>e.k===rt[1]);
  const reg=o?'Regional · '+o.reg:null,pg=o&&o.p&&o.p!=='—'&&o.p!==o.reg?'Pengelola ruas · '+o.p:null,an=ent?lab(ent):null;
  const sugg=(rt&&rt[3]&&an)||reg||an||pg;
  push('Disarankan untuk aduan ini',[sugg,reg,pg,an]);
  push('Anak perusahaan pendukung',D.ent.filter(e=>/^PT/.test(e.n)).map(lab));
  push('Regional',[...new Set(D.ops.map(o=>'Regional · '+o.reg))]);
  push('Anak usaha pengelola ruas',Object.values(D.ops.concat(D.kon||[]).map(o=>o.p).filter(p=>p&&p!=='—'&&/^PT/.test(p)&&!/Persero/.test(p)).reduce((m,p)=>{const k=p.replace(/\s*\([^)]*\)\s*$/,'');if(!m[k]||p.length>m[k].length)m[k]=p;return m},{})).sort().map(p=>'Pengelola ruas · '+p));
  push('Kantor pusat',D.ent.filter(e=>!/^PT/.test(e.n)).map(lab));
  return{sugg,groups:g,why:rt?rt[2]:null,office:o&&o.kt?o.kt:null,reg:o?o.reg:null}};
 window.JMPENGELOLA=r=>{r=r||'';const h=PFX.find(([k])=>r.startsWith(k));return h&&h[1]?'Pengelola ruas · '+h[1]:null};
 window.JMMAP=MAP;
 const nz=x=>String(x).toLowerCase().replace(/^tol /,'').replace(/prof\. dr\. ir\. /,'').replace(/[^a-z0-9]/g,'');
 const AL={'JORR (Seksi E & W2S)':'Tol JORR E','Solo–Yogyakarta (Kartasura–Prambanan)':'Tol Solo-Yogyakarta-NYIA Kulon Progo Segmen Kartasura-Prambanan'};
 window.JMPGN=n=>{if(AL[n])n=AL[n];const k=nz(n);const o=D.ops.find(o=>nz(o.n)===k)||D.ops.find(o=>nz(o.n).startsWith(k)||k.startsWith(nz(o.n)));return o&&o.p!=='—'?o.p:null};const RDN={"merak": "Jakarta–Tangerang", "jakci": "Jakarta–Cikampek", "jago": "Jagorawi", "jorr": "JORR (Seksi E & W2S)", "cipu": "Cipularang–Padaleunyi", "palik": "Palimanan–Kanci", "pant": "Batang–Semarang", "smgsolo": "Semarang–Solo", "solong": "Solo–Ngawi", "ngsby": "Ngawi–Kertosono & Surabaya–Mojokerto", "sbyprob": "Surabaya–Gempol & Gempol–Pasuruan", "mlg": "Gempol–Pandaan & Pandaan–Malang", "bali": "Nusa Dua–Ngurah Rai–Benoa", "medan": "Belmera (Belawan–Medan–Tj. Morawa)", "kual": "Medan–Kualanamu–Tebing Tinggi", "balsam": "Balikpapan–Samarinda", "manbit": "Manado–Bitung"};
 /* add operator lines to the ruas popup on the map */
 const pc=document.getElementById('popc');
 if(pc){const add=()=>{if(pc.querySelector('.jm-pg'))return;const t=(pc.querySelector('b')||{}).textContent||'';
   const k=Object.keys(RDN).find(x=>RDN[x]===t.replace(/^Tol /,''));
   const L=k&&MAP[k];const d=document.createElement('div');d.className='jm-pg';
   d.innerHTML=L?L.map(([s,p])=>`<span>${s}</span><b>${p||'—'}</b>`).join(''):'<span>Pengelola</span><b>'+D.nf+'</b>';
   const m=pc.querySelector('.m');m?m.after(d):pc.appendChild(d)};
  new MutationObserver(add).observe(pc,{childList:true});add()}
}}
