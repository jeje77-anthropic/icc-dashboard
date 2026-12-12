{
/* Operasional Jalan Tol: read-only view of operational data from the control room. DEMO DATA. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICC=window.ICC,OPS='{{OPS}}';
const P=(lon,lat)=>[193.3+(lon-100)*29.63,184.2-lat*29.78];
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const rng=k=>{let s=hash(k);return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
const clock=()=>($('.clock b')?.textContent||'14:32').slice(0,5).replace(':','.');
const C={Tomang:[106.8,-6.18],Pluit:[106.79,-6.12],Ulujami:[106.76,-6.24],PondokAren:[106.7,-6.27],Serpong:[106.66,-6.3],Kunciran:[106.66,-6.21],Cinere:[106.78,-6.34],Sentul:[106.85,-6.56],Yasmin:[106.77,-6.57],Cikunir:[106.97,-6.25],Jatiasih:[106.96,-6.3],Setu:[107.03,-6.36],Sadang:[107.43,-6.5],Krapyak:[110.37,-6.98],Banyumanik:[110.42,-7.07],Kartasura:[110.74,-7.56],Klaten:[110.6,-7.7],Prambanan:[110.49,-7.75],Merak:[105.99,-5.93],Serang:[106.15,-6.12],Tangerang:[106.63,-6.18],Jakarta:[106.85,-6.2],Cawang:[106.87,-6.24],Bandara:[106.66,-6.12],Bekasi:[107.0,-6.24],Cikarang:[107.17,-6.29],Karawang:[107.3,-6.33],Cikampek:[107.45,-6.42],Purwakarta:[107.44,-6.55],Padalarang:[107.48,-6.84],Bandung:[107.6,-6.92],Cileunyi:[107.75,-6.94],Bogor:[106.8,-6.6],Ciawi:[106.86,-6.66],Subang:[107.76,-6.5],Palimanan:[108.4,-6.71],Kanci:[108.62,-6.76],Pejagan:[108.85,-6.9],Pemalang:[109.38,-6.9],Batang:[109.72,-6.92],Semarang:[110.42,-6.99],Ungaran:[110.4,-7.14],Salatiga:[110.5,-7.33],Solo:[110.75,-7.55],Sragen:[111.0,-7.43],Ngawi:[111.45,-7.4],Kertosono:[112.1,-7.6],Mojokerto:[112.43,-7.47],Surabaya:[112.75,-7.25],Gempol:[112.68,-7.55],Pandaan:[112.7,-7.65],Malang:[112.63,-7.97],Pasuruan:[112.9,-7.64],Probolinggo:[113.2,-7.75],Denpasar:[115.17,-8.74],NusaDua:[115.22,-8.8],Belawan:[98.69,3.78],Medan:[98.67,3.59],Morawa:[98.8,3.52],Kualanamu:[98.88,3.64],TebingTinggi:[99.16,3.33],Balikpapan:[116.87,-1.24],Samarinda:[117.15,-0.5],Manado:[124.84,1.47],Bitung:[125.19,1.44],Makassar:[119.42,-5.14],Maros:[119.55,-5.07],Kebon:[106.78,-6.19],Pulogebang:[106.95,-6.2]};
/* [id, region, name, cities, status L/P/M, speed, length km, opened, lanes per direction, pavement, last preservation, direction A, direction B] — illustrative */
const RAW=[['belmera','Sumatera','Belawan–Medan–Tj. Morawa (Belmera)',['Belawan','Medan','Morawa'],'L',82,43,1986,2,'Lentur (aspal)',2024,'Tanjung Morawa','Belawan'],
['mktt','Sumatera','Medan–Kualanamu–Tebing Tinggi',['Morawa','Kualanamu','TebingTinggi'],'L',88,62,2017,2,'Kaku (beton)',2025,'Tebing Tinggi','Medan'],
['jakci','Jabodetabek','Jakarta–Cikampek',['Cawang','Bekasi','Cikarang','Karawang','Cikampek'],'M',18,83,1988,4,'Kaku (beton)',2025,'Cikampek','Jakarta'],
['mbz','Jabodetabek','Mohamed Bin Zayed (MBZ)',['Cikunir','Karawang'],'L',72,38,2019,2,'Kaku (beton)',2025,'Karawang Barat','Cikunir'],
['jago','Jabodetabek','Jagorawi',['Cawang','Bogor','Ciawi'],'L',74,59,1978,3,'Lentur (aspal)',2024,'Ciawi','Jakarta'],
['jorr','Jabodetabek','JORR (Seksi E & W2S)',['Tangerang','Kebon','Cawang','Pulogebang','Bekasi'],'P',32,64,1995,3,'Lentur (aspal)',2025,'Bekasi','Tangerang'],
['ctp','Jabodetabek','Cawang–Tomang–Pluit',['Cawang','Tomang','Pluit'],'P',36,24,1987,3,'Lentur (aspal)',2025,'Pluit','Cawang'],
['ulpas','Jabodetabek','Ulujami–Pondok Aren–Serpong',['Ulujami','PondokAren','Serpong'],'L',68,7,2001,3,'Lentur (aspal)',2024,'Serpong','Ulujami'],
['kju','Jabodetabek','Kebon Jeruk–Ulujami',['Kebon','Ulujami'],'P',44,8,2013,3,'Kaku (beton)',2024,'Ulujami','Kebon Jeruk'],
['kunser','Jabodetabek','Kunciran–Serpong',['Kunciran','Serpong'],'L',72,11,2019,2,'Kaku (beton)',2024,'Serpong','Kunciran'],
['kuncen','Jabodetabek','Kunciran–Cengkareng',['Kunciran','Bandara'],'L',76,14,2022,2,'Kaku (beton)',2025,'Cengkareng','Kunciran'],
['sercin','Jabodetabek','Serpong–Cinere',['Serpong','Cinere'],'L',70,10,2021,2,'Kaku (beton)',2024,'Cinere','Serpong'],
['borr','Jabodetabek','Bogor Ring Road',['Sentul','Yasmin'],'L',64,11,2009,2,'Lentur (aspal)',2023,'Yasmin','Sentul'],
['jaktang','Jabodetabek','Jakarta–Tangerang',['Kebon','Tangerang'],'L',66,33,1984,3,'Lentur (aspal)',2023,'Tangerang','Jakarta'],
['sedyatmo','Jabodetabek','Prof. Dr. Ir. Sedyatmo',['Bandara','Kebon'],'L',71,14,1985,3,'Kaku (beton)',2024,'Jakarta','Bandara'],
['cipu','Jawa Barat','Cipularang',['Cikampek','Purwakarta','Padalarang'],'L',82,54,2005,2,'Kaku (beton)',2025,'Padalarang','Cikampek'],
['padal','Jawa Barat','Padaleunyi',['Padalarang','Bandung','Cileunyi'],'P',41,64,1991,3,'Lentur (aspal)',2024,'Cileunyi','Padalarang'],
['japeks','Jawa Barat','Jakarta–Cikampek II Selatan',['Jatiasih','Setu','Sadang'],'L',80,62,2024,2,'Kaku (beton)',2025,'Sadang','Jatiasih'],
['palik','Jawa Barat','Palimanan–Kanci',['Palimanan','Kanci'],'P',45,26,1998,2,'Lentur (aspal)',2025,'Kanci','Palimanan'],
['batsem','Jawa Tengah','Batang–Semarang',['Pemalang','Batang','Semarang'],'L',84,114,2018,2,'Kaku (beton)',2025,'Semarang','Pemalang'],
['smabc','Jawa Tengah','Semarang Seksi A, B, C',['Krapyak','Semarang','Banyumanik'],'P',46,25,1983,2,'Lentur (aspal)',2024,'Banyumanik','Krapyak'],
['semsol','Jawa Tengah','Semarang–Solo',['Semarang','Ungaran','Salatiga','Solo'],'L',77,72,2011,2,'Kaku (beton)',2024,'Solo','Semarang'],
['solong','Jawa Tengah','Solo–Ngawi',['Solo','Sragen','Ngawi'],'L',90,90,2018,2,'Kaku (beton)',2025,'Ngawi','Solo'],
['jogsol','DIY & Jawa Tengah','Solo–Yogyakarta (Kartasura–Prambanan)',['Kartasura','Klaten','Prambanan'],'L',82,42,2024,2,'Kaku (beton)',2025,'Prambanan','Kartasura'],
['ngker','Jawa Timur','Ngawi–Kertosono',['Ngawi','Kertosono'],'L',88,87,2018,2,'Kaku (beton)',2024,'Kertosono','Ngawi'],
['sumo','Jawa Timur','Surabaya–Mojokerto',['Kertosono','Mojokerto','Surabaya'],'L',79,76,2017,2,'Kaku (beton)',2023,'Surabaya','Kertosono'],
['surgem','Jawa Timur','Surabaya–Gempol',['Surabaya','Gempol'],'P',38,49,1986,3,'Lentur (aspal)',2025,'Gempol','Surabaya'],
['gempan','Jawa Timur','Gempol–Pandaan',['Gempol','Pandaan'],'L',74,14,2015,2,'Kaku (beton)',2024,'Pandaan','Gempol'],
['pamal','Jawa Timur','Pandaan–Malang',['Pandaan','Malang'],'L',76,38,2019,2,'Kaku (beton)',2025,'Malang','Gempol'],
['gemprob','Jawa Timur','Gempol–Pasuruan',['Gempol','Pasuruan'],'L',83,34,2017,2,'Kaku (beton)',2024,'Pasuruan','Gempol'],
['bali','Bali','Nusa Dua–Ngurah Rai–Benoa',['Denpasar','NusaDua'],'L',70,10,2013,2,'Kaku (beton)',2025,'Nusa Dua','Ngurah Rai'],
['balsam','Kalimantan','Balikpapan–Samarinda',['Balikpapan','Samarinda'],'L',86,97,2019,2,'Kaku (beton)',2024,'Samarinda','Balikpapan'],
['manbit','Sulawesi','Manado–Bitung',['Manado','Bitung'],'L',84,39,2020,2,'Kaku (beton)',2025,'Bitung','Manado']];
const SC={L:'#27D89A',P:'#FFC928',M:'#FF6473'},SN={L:'Lancar',P:'Padat',M:'Gangguan'},SB={L:['#14532d','#bbf7d0'],P:['#4a3a0a','#fde68a'],M:['#7f1d1d','#fecaca']};
/* events from the control room (illustrative) */
const INC=[{r:'jakci',km:47.15,arah:'A',jenis:'Kecelakaan',ket:'Lajur 3 dan 4 ditutup sementara',lajur:'Lajur 3 dan 4 ditutup sementara',t:'14.05',est:'16.00',alt:'keluar GT Cikarang Barat lalu lewat jalur arteri',st:'Ditangani'}];
const WRK=[{r:'jakci',km:39,arah:'A',jenis:'Pekerjaan preservasi',ket:'1 lajur (lajur 1) ditutup',t:'21.00',est:'04.00',st:'Rencana'},{r:'palik',km:12,arah:'A',jenis:'Pekerjaan preservasi',ket:'Lajur 2 ditutup',t:'09.00',est:'17.00',st:'Berjalan'},{r:'padal',km:130-100,arah:'B',jenis:'Perbaikan sambungan jembatan',ket:'Bahu jalan ditutup',t:'10.00',est:'15.00',st:'Berjalan'}];
const REK=[{r:'jakci',a:48,b:55,jenis:'Contraflow',ket:'Contraflow KM 48–55 arah Cikampek',t:'14.30'}];
const DET=[{r:'jakci',km:47.15,c:'#FF6473',h:'Kendaraan berhenti di lajur',src:'CCTV AI',t:'14.03',em:'2 mnt sebelum laporan petugas',cam:1},
 {r:'jorr',km:12,c:'#FFC928',h:'Kecepatan turun < 20 km/j',src:'Sensor radar',t:'14.21'},
 {r:'cipu',km:42,c:'#FF9F43',h:'Truk melebihi muatan (ODOL)',src:'WIM',t:'14.18'},
 {r:'jakci',km:81,c:'#38bdf8',h:'Antrean gerbang > 300 m',src:'CCTV AI',t:'14.26',cam:1}];
const geom=r=>{const pts=r.c.map(n=>P(...C[n]));const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,L,T:L[L.length-1]}};
const R=RAW.map(a=>{const r={id:a[0],reg:a[1],n:a[2],c:a[3],s:a[4],v:a[5],len:a[6],yr:a[7],lj:a[8],pv:a[9],prs:a[10],A:a[11],B:a[12]};r.g=geom(r);return r});
const RB=Object.fromEntries(R.map(r=>[r.id,r]));
/* point at km along a ruas */
const at=(r,km)=>{const g=r.g,d=Math.max(0,Math.min(1,km/r.len))*g.T;let i=1;while(i<g.L.length-1&&g.L[i]<d)i++;const f=(d-g.L[i-1])/((g.L[i]-g.L[i-1])||1);const a=g.pts[i-1],b=g.pts[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
/* traffic speed at km (illustrative profile) */
function spd(r,km){if(r.id==='jakci'){return km<35?72:km<42?44:km<48?16:km<55?38:76}
 const x=rng(r.id+'sp')();if(r.s==='P'){const m=r.len*(.35+x*.3);return Math.abs(km-m)<r.len*.18?28+x*10:62}return r.v-6+((hash(r.id+Math.floor(km/5))%13))}
const scol=v=>v<30?'#FF6473':v<60?'#FFC928':'#27D89A';
/* assets per ruas */
const AS={};
function assets(r){if(AS[r.id])return AS[r.id];const rn=rng(r.id),n=Math.max(4,Math.round(r.len/7)),A={cam:[],gt:[],ra:[],vms:[],sen:[],wim:[]};
 for(let i=0;i<n;i++){const km=+(r.len*(i+.5)/n+(rn()-.5)*2).toFixed(1);A.cam.push({km:Math.max(.3,Math.min(r.len-.3,km)),on:rn()>.06,ai:i%3===0})}
 if(r.id==='jakci')[46.8,47.2,50.5].forEach(km=>A.cam.push({km,on:true,ai:true}));
 A.cam.sort((a,b)=>a.km-b.km);A.cam.forEach((c,i)=>c.id=r.id+'-c'+i);
 const GTN={jakci:[[3,'GT Cikunir'],[12,'GT Bekasi Barat'],[27,'GT Cikarang Barat'],[47.9,'GT Karawang Timur'],[58,'GT Karawang Barat'],[80,'GT Cikampek']]};
 A.gt=GTN[r.id]?GTN[r.id].map(([km,n])=>({km,n})):[{km:.5,n:'GT '+r.c[0].replace('TebingTinggi','Tebing Tinggi').replace('NusaDua','Nusa Dua')},...(r.len>40?[{km:+(r.len*.5).toFixed(1),n:'GT KM '+Math.round(r.len*.5)}]:[]),{km:r.len-.5,n:'GT '+r.c[r.c.length-1].replace('TebingTinggi','Tebing Tinggi').replace('NusaDua','Nusa Dua')}];
 for(let k=19;k<r.len-5;k+=Math.max(20,Math.round(r.len/4)))A.ra.push({km:k,n:'Rest Area KM '+k});
 const inc=INC.find(x=>x.r===r.id);
 A.vms=r.id==='jakci'?[{km:31.5,arah:'A',m:'ANTREAN KM 42-47\nALTERNATIF: GT CIKARANG BARAT'},{km:44,arah:'A',m:'KECELAKAAN KM 47\nLAJUR 3-4 DITUTUP\nKURANGI KECEPATAN'},{km:60,arah:'B',m:'HATI-HATI\nCONTRAFLOW KM 55-48'}]:[{km:+(r.len*.3).toFixed(1),arah:'A',m:r.s==='P'?'LALU LINTAS PADAT\nJAGA JARAK AMAN':'PATUHI BATAS KECEPATAN\nJAGA JARAK AMAN'},{km:+(r.len*.75).toFixed(1),arah:'B',m:'ISTIRAHAT JIKA LELAH\nREST AREA TERDEKAT'}];
 for(let k=10;k<r.len;k+=25)A.sen.push({km:k,on:true});
 if(['cipu','jakci','japeks','batsem','surgem'].includes(r.id))A.wim.push({km:r.id==='cipu'?42:+(r.len*.6).toFixed(1)});
 return AS[r.id]=A}
const camOn=r=>{const a=assets(r).cam;return[a.filter(c=>c.on).length,a.length]};
const fmtKm=k=>{const w=Math.floor(k),m=Math.round((k-w)*1000);return w+'+'+String(m).padStart(3,'0')};

/* ---------- state ---------- */
const S={mode:'all',rid:null,vb:null,lay:{lalin:1,inc:1,wrk:1,rek:1,cam:0,vms:0,sen:0,wim:0,ra:0,gt:0},q:'',f:'all',tab:'lalin',pop:null,det:1,arah:'A'};
const LAYN=[['lalin','Lalu lintas'],['inc','Kejadian'],['wrk','Pekerjaan'],['rek','Rekayasa lalin'],['cam','CCTV'],['vms','VMS'],['sen','Sensor lalin'],['wim','WIM / ODOL'],['ra','Rest area'],['gt','Gerbang tol']];
let svg,ov,W=1,H=1,built=false;
const cur=()=>S.rid?RB[S.rid]:null;
const u=()=>S.vb[2]/W;
const setVB=()=>{svg.setAttribute('viewBox',S.vb.map(v=>v.toFixed(3)).join(' '));drawOv()};
const size=()=>{const b=svg.getBoundingClientRect();W=b.width||1;H=b.height||1};
function fit(x0,y0,x1,y1,pad=.15,anim=true){size();let w=(x1-x0)*(1+pad*2),h=(y1-y0)*(1+pad*2);const cx=(x0+x1)/2,cy=(y0+y1)/2;if(w/h<W/H)w=h*W/H;else h=w*H/W;const to=[cx-w/2,cy-h/2,w,h];fly(to,anim)}
let flyT=0;function fly(to,anim){if(!anim||!S.vb){S.vb=to;return setVB()}const fr=S.vb.slice(),t0=performance.now(),my=++flyT;const st=n=>{if(my!==flyT)return;const k=Math.min(1,(n-t0)/380),e=1-Math.pow(1-k,3);S.vb=fr.map((v,i)=>v+(to[i]-v)*e);setVB();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
const fitAll=a=>fit(60,40,960,460,.02,a);
const fitRuas=(r,a)=>{const xs=r.g.pts.map(p=>p[0]),ys=r.g.pts.map(p=>p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const m=Math.max(x1-x0,y1-y0,1.2);fit((x0+x1)/2-m/2,(y0+y1)/2-m/2,(x0+x1)/2+m/2,(y0+y1)/2+m/2,.12,a)};
const fitKm=(r,km,a)=>{const p=at(r,km),m=Math.max(1.4,r.g.T*.22);fit(p[0]-m/2,p[1]-m/2,p[0]+m/2,p[1]+m/2,0,a)};
function zoom(f,cx,cy){size();if(!S.vb)return;const v=S.vb;const nw=Math.max(.8,Math.min(1300,v[2]*f)),k=nw/v[2];if(cx==null){cx=v[0]+v[2]/2;cy=v[1]+v[3]/2}S.vb=[cx-(cx-v[0])*k,cy-(cy-v[1])*k,nw,v[3]*k];flyT++;setVB()}

/* ---------- map overlay ---------- */
const pth=pts=>'M'+pts.map(p=>p[0].toFixed(3)+','+p[1].toFixed(3)).join('L');
function drawOv(){if(!ov)return;const U=u(),sel=cur(),L=S.lay,detail=U<.06;let h='';
 // roads
 R.forEach(r=>{const isS=sel&&sel.id===r.id,col=L.lalin?SC[r.s]:'#7d93b3',w=isS?0:(sel?3.2:4.2);if(isS)return;
  h+=`<path d="${pth(r.g.pts)}" stroke="#06162D" stroke-width="${w+3}" fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><path data-r="${r.id}" d="${pth(r.g.pts)}" stroke="${sel?(L.lalin?SC[r.s]:'#7d93b3'):col}" stroke-opacity="${sel?.55:1}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><path data-r="${r.id}" d="${pth(r.g.pts)}" stroke="transparent" stroke-width="16" fill="none" vector-effect="non-scaling-stroke"/>`});
 if(sel){const r=sel,st=Math.max(.25,r.len/220);h+=`<path d="${pth(r.g.pts)}" stroke="#06162D" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  for(let k=0;k<r.len;k+=st){const a=at(r,k),b=at(r,Math.min(r.len,k+st));h+=`<path d="M${a}L${b}" stroke="${L.lalin?scol(spd(r,k+st/2)):'#9fb3cf'}" stroke-width="9" vector-effect="non-scaling-stroke" stroke-linecap="round"/>`}
  h+=`<path data-r="${r.id}" d="${pth(r.g.pts)}" stroke="transparent" stroke-width="18" fill="none" vector-effect="non-scaling-stroke"/>`;
  if(L.rek)REK.filter(x=>x.r===r.id).forEach(x=>{const pts=[];for(let k=x.a;k<=x.b;k+=.5)pts.push(at(r,k));h+=`<path class="o-mk" data-k="rek" data-r2="${r.id}" d="${pth(pts)}" stroke="#FF9F43" stroke-width="4" stroke-dasharray="6 5" fill="none" vector-effect="non-scaling-stroke" transform="translate(${-9*U},${-9*U})"/>`});
  // km ticks
  const pxPerKm=(r.g.T/r.len)/U,steps=[1,2,5,10,20,50,100],step=steps.find(s=>s*pxPerKm>=70)||100;
  for(let k=0;k<=r.len;k+=step){const p=at(r,k);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${3.5*U}" fill="#fff"/><text x="${p[0]+8*U}" y="${p[1]+15*U}" font-size="${10.5*U}" fill="#cfe0f5" font-weight="700" paint-order="stroke" stroke="#0b1a30" stroke-width="${3*U}">KM ${k}</text>`}
  const end=[[0,r.c[0]],[r.len,r.c[r.c.length-1]]];end.forEach(([k,n],i)=>{const p=at(r,k);h+=`<text x="${p[0]+(i?14:-14)*U}" y="${p[1]-14*U}" text-anchor="${i?'start':'end'}" font-size="${15*U}" fill="#fff" font-weight="800" paint-order="stroke" stroke="#0b1a30" stroke-width="${4*U}">${esc(n.replace('TebingTinggi','Tebing Tinggi').replace('NusaDua','Nusa Dua').toUpperCase())}</text>`});}
 // per-ruas assets: selected ruas, or every ruas when zoomed in
 const show=R.filter(r=>sel?r.id===sel.id||detail:detail);
 show.forEach(r=>{const A=assets(r);
  if(L.gt)A.gt.forEach(g=>{const p=at(r,g.km);h+=`<g class="o-mk" data-k="gt" data-r2="${r.id}" data-km="${g.km}"><path d="M${p[0]},${p[1]}l${16*U},${-30*U}" stroke="#a78bfa" stroke-width="${1.4*U}"/><rect x="${p[0]+10*U}" y="${p[1]-42*U}" width="${12*U}" height="${12*U}" rx="${2*U}" fill="#a78bfa"/><text x="${p[0]+26*U}" y="${p[1]-32*U}" font-size="${10.5*U}" fill="#c4b5fd" font-weight="700" paint-order="stroke" stroke="#0b1a30" stroke-width="${3*U}">${esc(g.n)}</text></g>`});
  if(L.ra)A.ra.forEach(g=>{const p=at(r,g.km);h+=`<g class="o-mk" data-k="ra" data-r2="${r.id}" data-km="${g.km}"><path d="M${p[0]},${p[1]}l${-12*U},${28*U}" stroke="#22c55e" stroke-width="${1.4*U}"/><circle cx="${p[0]-14*U}" cy="${p[1]+34*U}" r="${7*U}" fill="#22c55e"/><text x="${p[0]-14*U}" y="${p[1]+37.5*U}" font-size="${9*U}" text-anchor="middle" fill="#06162D" font-weight="800">R</text><text x="${p[0]-3*U}" y="${p[1]+38*U}" font-size="${10*U}" fill="#86efac" paint-order="stroke" stroke="#0b1a30" stroke-width="${3*U}">${esc(g.n)}</text></g>`});
  if(L.vms)A.vms.forEach((g,i)=>{const p=at(r,g.km);h+=`<g class="o-mk" data-k="vms" data-r2="${r.id}" data-i="${i}"><path d="M${p[0]},${p[1]}l${-4*U},${-24*U}" stroke="#f59e0b" stroke-width="${1.4*U}"/><rect x="${p[0]-22*U}" y="${p[1]-40*U}" width="${34*U}" height="${16*U}" rx="${2*U}" fill="#111" stroke="#f59e0b" stroke-width="${1.4*U}"/><text x="${p[0]-5*U}" y="${p[1]-28.5*U}" font-size="${8.5*U}" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-weight="800">VMS</text></g>`});
  if(L.sen)A.sen.forEach(g=>{const p=at(r,g.km);h+=`<rect class="o-mk" data-k="sen" data-r2="${r.id}" data-km="${g.km}" x="${p[0]-5*U}" y="${p[1]+9*U}" width="${10*U}" height="${10*U}" fill="#e879f9" transform="rotate(45 ${p[0]} ${p[1]+14*U})"/>`});
  if(L.wim)A.wim.forEach(g=>{const p=at(r,g.km);h+=`<g class="o-mk" data-k="wim" data-r2="${r.id}" data-km="${g.km}"><rect x="${p[0]+8*U}" y="${p[1]+6*U}" width="${30*U}" height="${14*U}" rx="${3*U}" fill="#FF9F43"/><text x="${p[0]+23*U}" y="${p[1]+16*U}" font-size="${8.5*U}" text-anchor="middle" fill="#06162D" font-weight="800">WIM</text></g>`});
  if(L.cam)A.cam.forEach(c=>{const p=at(r,c.km),on=S.pop&&S.pop.cam===c.id;h+=`<g class="o-mk" data-k="cam" data-cam="${c.id}" data-r2="${r.id}" transform="translate(${p[0]},${p[1]})"><circle r="${(on?10:7)*U}" fill="${on?'#38bdf8':c.on?'#0c2446':'#334155'}" stroke="${c.on?'#38bdf8':'#64748b'}" stroke-width="${2*U}"/><circle r="${2.4*U}" fill="${on?'#fff':c.on?'#38bdf8':'#64748b'}"/></g>`});});
 // events (all ruas)
 if(L.wrk)WRK.forEach((x,i)=>{const r=RB[x.r],p=at(r,x.km),big=sel&&sel.id===r.id;const s=(big?18:12)*U;h+=`<g class="o-mk" data-k="wrk" data-i="${i}"><rect x="${p[0]-s/2+(big?8*U:0)}" y="${p[1]-s/2+(big?20*U:0)}" width="${s}" height="${s}" rx="${3*U}" fill="#FFC928" stroke="#06162D" stroke-width="${1.5*U}"/><text x="${p[0]+(big?8*U:0)}" y="${p[1]+(big?20*U:0)+s*.32}" font-size="${s*.8}" text-anchor="middle" fill="#06162D" font-weight="800">⚒</text></g>`});
 if(L.inc)INC.forEach((x,i)=>{const r=RB[x.r],p=at(r,x.km),big=sel&&sel.id===r.id,R0=(big?11:8)*U;const q=big?[p[0]-20*U,p[1]-28*U]:p;h+=`<g class="o-mk" data-k="inc" data-i="${i}">${big?`<path d="M${p}L${q}" stroke="#ef4444" stroke-width="${2*U}"/>`:''}<circle cx="${q[0]}" cy="${q[1]}" r="${R0*1.9}" fill="#ef4444" opacity=".25"><animate attributeName="r" values="${R0*1.4};${R0*2.3};${R0*1.4}" dur="1.8s" repeatCount="indefinite"/></circle><circle cx="${q[0]}" cy="${q[1]}" r="${R0}" fill="#ef4444"/><text x="${q[0]}" y="${q[1]+R0*.42}" font-size="${R0*1.2}" text-anchor="middle" fill="#fff" font-weight="800">!</text></g>`});
 // city labels in overview
 if(!sel&&!detail)[['Medan',98.67,3.59],['Jakarta',106.85,-6.2],['Bandung',107.6,-6.92],['Semarang',110.42,-6.99],['Surabaya',112.75,-7.25],['Denpasar',115.17,-8.74],['Balikpapan',116.87,-1.24],['Manado',124.84,1.47],['Makassar',119.42,-5.14]].forEach(l=>{const p=P(l[1],l[2]);h+=`<circle cx="${p[0]}" cy="${p[1]}" r="${2.6*U}" fill="#fff"/><text x="${p[0]+5*U}" y="${p[1]-5*U}" font-size="${11*U}" fill="#e8eef7" font-weight="700" paint-order="stroke" stroke="#0b1a30" stroke-width="${3*U}">${l[0]}</text>`});
 if(!sel&&!detail)[['LAUT JAWA',111,-4.6],['SAMUDRA HINDIA',108,-10.3],['SELAT MAKASSAR',118.2,-2.5],['LAUT SULAWESI',122.5,3.3]].forEach(l=>{const p=P(l[1],l[2]);h+=`<text x="${p[0]}" y="${p[1]}" fill="#4f6f99" font-size="${11*U}" font-style="italic" text-anchor="middle">${l[0]}</text>`});
 ov.innerHTML=h;placePop();drawMini()}

/* ---------- minimap ---------- */
function drawMini(){const m=$('#oMini');if(!m)return;const big=S.vb&&S.vb[2]<700;m.hidden=!big;if(!big)return;
 if(!m.firstChild)m.innerHTML=`<svg viewBox="60 40 900 420"><rect x="0" y="0" width="1000" height="500" fill="#0b1a30"/><use href="#oLandG"/>${R.map(r=>`<path d="${pth(r.g.pts)}" stroke="${SC[r.s]}" stroke-width="3" fill="none"/>`).join('')}<rect id="oMiniR" fill="none" stroke="#FFC928" stroke-width="3"/></svg>`;
 const rc=$('#oMiniR',m),v=S.vb,mw=Math.max(v[2],10),mh=Math.max(v[3],7);rc.setAttribute('x',v[0]+v[2]/2-mw/2);rc.setAttribute('y',v[1]+v[3]/2-mh/2);rc.setAttribute('width',mw);rc.setAttribute('height',mh)}

/* ---------- CCTV ---------- */
function camScene(r,c,minsAgo){const v=spd(r,c.km),n=v<30?9:v<60?6:3,inc=INC.find(x=>x.r===r.id&&Math.abs(x.km-c.km)<.8&&minsAgo<=Math.max(0,(+clock().slice(0,2)*60+ +clock().slice(3))-(+x.t.slice(0,2)*60+ +x.t.slice(3))));
 const rn=rng(c.id+'s');let cars='';for(let i=0;i<n;i++){const lane=Math.floor(rn()*4),y=55+rn()*70,sc=.45+(y-45)/90,x=120+(lane-1.5)*(18+ (y-45)*1.05)*sc;const w=14*sc*1.4,hh=9*sc*1.4,col=['#e2e8f0','#94a3b8','#f8fafc','#cbd5e1','#64748b'][i%5];cars+=`<rect x="${x-w/2}" y="${y}" width="${w}" height="${hh}" rx="2" fill="${col}">${minsAgo===0&&v>=30?`<animate attributeName="y" values="${y};${y+12};${y}" dur="${2+rn()*2}s" repeatCount="indefinite"/>`:''}</rect>`}
 const t=minsAgo===0?clock():(()=>{const m=(+clock().slice(0,2)*60+ +clock().slice(3))-minsAgo;return String(Math.floor((m+1440)%1440/60)).padStart(2,'0')+'.'+String((m+1440)%60).padStart(2,'0')})();
 return{svg:`<svg viewBox="0 0 240 135"><rect width="240" height="135" fill="#1e293b"/><rect width="240" height="45" fill="#334155"/><path d="M95 45 L145 45 L240 135 L0 135Z" fill="#475569"/><path d="M118 45 L122 45 L130 135 L110 135Z" fill="#facc15" opacity=".5"/><path d="M106 45 L108 45 L70 135 L64 135Z" fill="#e2e8f0" opacity=".35"/><path d="M132 45 L134 45 L176 135 L170 135Z" fill="#e2e8f0" opacity=".35"/>${cars}${inc?'<rect x="150" y="60" width="18" height="10" rx="2" fill="#f97316" transform="rotate(-25 159 65)"/><circle cx="175" cy="58" r="3" fill="#facc15"><animate attributeName="opacity" values="1;.2;1" dur="1s" repeatCount="indefinite"/></circle><rect x="140" y="80" width="6" height="9" fill="#f97316"/><rect x="150" y="86" width="6" height="9" fill="#f97316"/>':''}${c.on?'':'<rect width="240" height="135" fill="#0b1220e6"/><text x="120" y="72" fill="#94a3b8" font-size="11" text-anchor="middle">Kamera offline</text>'}</svg>`,t,v}}
function openCam(id){const r=R.find(x=>id.startsWith(x.id+'-c'));if(!r)return;const A=assets(r),c=A.cam.find(x=>x.id===id);S.pop={cam:id,r:r.id,mins:S.pop&&S.pop.cam===id?S.pop.mins:0};if(!S.lay.cam){S.lay.cam=1;rLay()}renderPop();drawOv();PBlog('Buka CCTV',r.n+' · KM '+fmtKm(c.km))}
function renderPop(){const p=$('#oPop');if(!S.pop){p.hidden=true;return}const r=RB[S.pop.r],A=assets(r),c=A.cam.find(x=>x.id===S.pop.cam);const near=A.cam.slice().sort((a,b)=>Math.abs(a.km-c.km)-Math.abs(b.km-c.km)).slice(0,3).sort((a,b)=>a.km-b.km);
 const sc=camScene(r,c,S.pop.mins),inc=INC.find(x=>x.r===r.id),incAgo=inc?Math.max(0,(+clock().slice(0,2)*60+ +clock().slice(3))-(+inc.t.slice(0,2)*60+ +inc.t.slice(3))):null;
 p.hidden=false;p.innerHTML=`<h4><span style="color:#38bdf8">◉</span>CCTV KM ${fmtKm(c.km)} · ${esc(r.n)}<span class="x" title="Tutup">×</span></h4>
 <div class="cl">${near.map(n=>`<span data-cam="${n.id}" class="${n.id===c.id?'on':''}">KM ${fmtKm(n.km)}${n.on?'':' ⚠'}</span>`).join('')}</div>
 <div class="o-cam">${sc.svg}<span class="bd ${S.pop.mins?'rec':''}">${S.pop.mins?'REKAMAN':'● LIVE'}</span><span class="ts">${sc.t} WIB</span></div>
 <div class="tl"><span>−120 mnt</span><input type="range" min="0" max="120" value="${120-S.pop.mins}" id="oRng"><span>${S.pop.mins?'−'+S.pop.mins+' mnt':'Live'}</span></div>
 <div class="btns"><button class="o-btn ${S.pop.mins?'':'y'}" data-a="live">● Live</button>${incAgo!=null&&incAgo<=120?`<button class="o-btn" data-a="inc">⏮ Putar saat kejadian (${inc.t})</button>`:'<button class="o-btn" data-a="back">⏮ Mundur 15 mnt</button>'}<button class="o-btn" data-a="fs">⛶ Layar penuh</button></div>
 <div style="font-size:10.5px;color:#8fa6c4;margin-top:6px">Kecepatan ${Math.round(sc.v)} km/j · ${c.ai?'CCTV AI':'CCTV'} · ilustrasi, bukan tayangan asli</div>`;
 $('.x',p).onclick=()=>{S.pop=null;renderPop();drawOv()};
 $$('.cl span',p).forEach(s=>s.onclick=()=>{S.pop={cam:s.dataset.cam,r:r.id,mins:S.pop.mins};renderPop();drawOv()});
 $('#oRng',p).oninput=e=>{S.pop.mins=120-+e.target.value;renderPop()};
 $$('.btns button',p).forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='live')S.pop.mins=0;else if(a==='inc')S.pop.mins=incAgo;else if(a==='back')S.pop.mins=Math.min(120,S.pop.mins+15);else if(a==='fs'){const s2=camScene(r,c,S.pop.mins);ICC.modal(`<h2>CCTV KM ${fmtKm(c.km)} · ${esc(r.n)} <span class="aib">${S.pop.mins?'REKAMAN':'● LIVE'}</span></h2><p class="mt">${s2.t} WIB · arah ${esc(r.A)} · ilustrasi, bukan tayangan asli</p><div class="o-cam" style="margin-top:10px">${s2.svg}</div><div class="mact"><button class="mb" onclick="document.getElementById('ovl').classList.remove('on')">Tutup</button></div>`,900);return}renderPop()});
 placePop()}
function placePop(){const p=$('#oPop');if(!S.pop||p.hidden)return;const r=RB[S.pop.r],c=assets(r).cam.find(x=>x.id===S.pop.cam);if(!c)return;const pt=at(r,c.km),v=S.vb,U=u();const x=(pt[0]-v[0])/U,y=(pt[1]-v[1])/U;const pw=p.offsetWidth||340,ph=p.offsetHeight||330;let left=x-pw/2,top=y+22;if(top+ph>H-8)top=y-ph-22;left=Math.max(8,Math.min(W-pw-8,left));top=Math.max(8,Math.min(H-ph-8,top));p.style.left=left+'px';p.style.top=top+'px'}

/* ---------- panels ---------- */
function rK(){const r=cur();let K;
 if(!r){const cams=R.reduce((a,x)=>{const c=camOn(x);return[a[0]+c[0],a[1]+c[1]]},[0,0]),vms=R.reduce((a,x)=>a+assets(x).vms.length,0),sen=R.reduce((a,x)=>a+assets(x).sen.length,0),avg=Math.round(R.reduce((a,x)=>a+x.v*x.len,0)/R.reduce((a,x)=>a+x.len,0));
  K=[['Ruas dipantau',R.length,`${new Set(R.map(x=>x.reg)).size} wilayah · ${R.reduce((a,x)=>a+x.len,0).toLocaleString('id-ID')} km`],['Gangguan aktif',INC.length+R.filter(x=>x.s==='P').length,`${INC.length} kecelakaan · ${R.filter(x=>x.s==='P').length} padat`,'#FF6473'],['Pekerjaan jalan',WRK.length,`${WRK.filter(x=>x.st==='Berjalan').length} berjalan`,'#FFC928'],['Rekayasa lalin',REK.length,REK.map(x=>x.jenis.toLowerCase()).join(', '),'#FF9F43'],['Perangkat online',Math.round((cams[0]+vms+sen)/(cams[1]+vms+sen)*100)+'%',`CCTV ${cams[0]}/${cams[1]} · VMS ${vms} · sensor ${sen}`,'#27D89A'],['Kecepatan rata-rata',avg+' km/j','tertimbang panjang ruas']]}
 else{const A=assets(r),c=camOn(r),inc=INC.filter(x=>x.r===r.id),w=WRK.filter(x=>x.r===r.id);const minv=Math.min(...Array.from({length:Math.ceil(r.len)},(_,k)=>spd(r,k)));let q=0,run=0;for(let k=0;k<r.len;k++){if(spd(r,k)<30){run++;q=Math.max(q,run)}else run=0}
  K=[['Kecepatan',r.v+' km/j','rata-rata · terendah '+Math.round(minv)+' km/j',scol(r.v)],['Volume',(Math.round((2+hash(r.id)%50)*110)).toLocaleString('id-ID'),'kendaraan/jam'],['Kejadian aktif',inc.length,inc.length?inc.map(x=>x.jenis.toLowerCase()+' KM '+Math.round(x.km)).join(', '):'tidak ada',inc.length?'#FF6473':'#27D89A'],['Pekerjaan',w.length,w.length?w.map(x=>'KM '+x.km+' · '+x.t).join(', '):'tidak ada','#FFC928'],['CCTV ruas',c[0]+'/'+c[1],'online · '+A.vms.length+' VMS','#27D89A'],['Antrean',q?q+' km':'—',q?'kecepatan < 30 km/j':'tidak ada antrean']]}
 $('#oK').innerHTML=K.map(k=>`<div class="s-kp"><small>${k[0]}</small><b${k[3]?` style="color:${k[3]}"`:''}>${esc(String(k[1]))}</b><span>${esc(String(k[2]))}</span></div>`).join('')}
function rList(){const q=S.q.toLowerCase();let g='',h='';
 R.filter(r=>(S.f==='all'||r.s===S.f||(S.f==='wrk'&&WRK.some(w=>w.r===r.id)))&&(!q||(r.n+' '+r.reg).toLowerCase().includes(q))).forEach(r=>{if(r.reg!==g){g=r.reg;h+=`<div class="o-grp">${g.toUpperCase()}</div>`}const ni=INC.filter(x=>x.r===r.id).length;h+=`<div class="o-ru ${S.rid===r.id?'on':''}" data-r="${r.id}"><i style="background:${SC[r.s]}"></i><b>${esc(r.n)}${ni?'<span class="o-bd">● kejadian</span>':''}</b><em>${r.v} km/j</em></div>`});
 $('#oL').innerHTML=h||'<p class="o-ft">Tidak ada ruas yang cocok.</p>';$$('#oL .o-ru').forEach(x=>x.onclick=()=>pick(x.dataset.r))}
function rSel(){const s=$('#oSel');if(!s.options.length){let g='',h='<option value="">Semua ruas</option>';R.forEach(r=>{if(r.reg!==g){h+=(g?'</optgroup>':'')+`<optgroup label="${r.reg}">`;g=r.reg}h+=`<option value="${r.id}">${esc(r.n)}</option>`});s.innerHTML=h+'</optgroup>'}s.value=S.rid||''}
function rLay(){$('#oLay').innerHTML=LAYN.map(([k,n])=>`<span class="o-chip ${S.lay[k]?'on':''}" data-l="${k}">${n}</span>`).join('');$$('#oLay .o-chip').forEach(c=>c.onclick=()=>{S.lay[c.dataset.l]^=1;if(c.dataset.l==='cam'&&!S.lay.cam){S.pop=null;renderPop()}rLay();drawOv();rLg()})}
function rLg(){const L=S.lay;$('#oLg').innerHTML=(L.lalin?'<span><i style="background:#27D89A"></i>Lancar</span><span><i style="background:#FFC928"></i>Padat</span><span><i style="background:#FF6473"></i>Macet</span>':'')+(L.inc?'<span style="color:#ef4444">● Kejadian</span>':'')+(L.wrk?'<span style="color:#FFC928">■ Pekerjaan</span>':'')+(L.rek?'<span style="color:#FF9F43">┅ Rekayasa</span>':'')+(L.cam?'<span style="color:#38bdf8">◉ CCTV</span>':'')+(L.vms?'<span style="color:#fbbf24">▭ VMS</span>':'')+(L.sen?'<span style="color:#e879f9">◆ Sensor</span>':'')+(L.wim?'<span style="color:#FF9F43">▬ WIM</span>':'')+(L.gt?'<span style="color:#a78bfa">■ Gerbang</span>':'')+(L.ra?'<span style="color:#22c55e">● Rest area</span>':'');
 const sel=cur();$('#oHint').textContent=sel?'✋ Geser · zoom · klik ◉ untuk CCTV':(S.vb&&S.vb[2]<60?'✋ Geser · scroll untuk zoom · nyalakan layer CCTV/VMS untuk perangkat':'✋ Geser peta · scroll untuk zoom · klik ruas untuk detail')}
function rDet(){const d=$('#oDet');d.hidden=!!cur();if(d.hidden)return;d.classList.toggle('min',!S.det);d.innerHTML=`<div class="dh"><b>⚡ Deteksi otomatis</b><span>CCTV AI · sensor · WIM ${S.det?'▾':'▸'}</span></div>`+DET.map((x,i)=>`<div class="di" data-i="${i}"><i style="background:${x.c}"></i><div><b>${esc(x.h)}</b><span>${x.src} · ${esc(RB[x.r].n)} KM ${fmtKm(x.km)} · ${x.t}</span>${x.em?`<em>${x.em}</em>`:''}</div></div>`).join('');
 $('.dh',d).onclick=()=>{S.det^=1;rDet()};$$('.di',d).forEach(x=>x.onclick=()=>{const t=DET[+x.dataset.i];pick(t.r,{km:t.km});if(t.cam){const A=assets(RB[t.r]),c=A.cam.slice().sort((a,b)=>Math.abs(a.km-t.km)-Math.abs(b.km-t.km))[0];setTimeout(()=>openCam(c.id),420)}})}
const hasPost=r=>{const inc=INC.find(x=>x.r===r.id);if(!inc||!window.PBids)return false;return window.PBids().includes('RUS-'+r.id.toUpperCase().slice(0,5)+'-'+Math.round(inc.km))};
function rPan(){const r=cur(),p=$('#oPan');if(!r){p.innerHTML='';return}const A=assets(r),inc=INC.filter(x=>x.r===r.id),wk=WRK.filter(x=>x.r===r.id),rk=REK.filter(x=>x.r===r.id),dt=DET.filter(x=>x.r===r.id),st=inc.length?'M':r.s,idx=R.indexOf(r);
 let b='';
 if(S.tab==='lalin'){const n=24;b+=`<div class="o-sub">Kecepatan per segmen<div class="r"><span class="o-chip ${S.arah==='A'?'on':''}" data-arah="A">→ ${esc(r.A)}</span><span class="o-chip ${S.arah==='B'?'on':''}" data-arah="B">← ${esc(r.B)}</span></div></div><div class="o-strip" title="Klik untuk zoom ke segmen">${Array.from({length:n},(_,i)=>{const k=(i+.5)*r.len/n,v=S.arah==='A'?spd(r,k):Math.min(90,spd(r,r.len-k)+25);return`<i data-km="${k.toFixed(1)}" style="background:${scol(v)}" title="KM ${Math.round(k)} · ${Math.round(v)} km/j"></i>`}).join('')}</div><div class="o-km"><span>KM 0</span><span>${Math.round(r.len/4)}</span><span>${Math.round(r.len/2)}</span><span>${Math.round(r.len*3/4)}</span><span>${r.len}</span></div>`;
  b+=`<div class="o-sub">Deteksi otomatis</div><div class="o-act">${dt.map(x=>`<div class="ck" data-km="${x.km}" data-cam="${x.cam?1:''}"><b>${x.t}</b><span>${x.src}: ${esc(x.h.toLowerCase())} KM ${fmtKm(x.km)}</span><span class="o-pill" style="background:#12305a;color:#7dd3fc">lihat</span></div>`).join('')}${inc.map(x=>`<div class="ck" data-km="${x.km}"><b>${x.t}</b><span>Petugas: ${esc(x.jenis.toLowerCase())}, ${esc(x.ket.toLowerCase())}</span><span class="o-pill" style="background:#7f1d1d;color:#fecaca">${x.st}</span></div>`).join('')}${!dt.length&&!inc.length?'<p class="o-ft">Tidak ada deteksi aktif.</p>':''}</div>`;
  b+=`<div class="o-sub">Pesan VMS aktif</div>${A.vms.map(v=>`<div class="o-vms" data-km="${v.km}"><small>VMS KM ${fmtKm(v.km)} · arah ${esc(v.arah==='A'?r.A:r.B)}</small><p>${esc(v.m)}</p></div>`).join('')}`;
  if(inc.length)b+=hasPost(r)?'<div class="o-ok">✓ Sudah ada draf post untuk kejadian ini · samakan isinya dengan VMS</div>':'<div class="o-no">Belum ada post publik · pesan post harus sama dengan VMS</div>'}
 else if(S.tab==='act'){const L=[...inc.map(x=>[x.t,`${x.jenis} KM ${fmtKm(x.km)} arah ${x.arah==='A'?r.A:r.B} · ${x.ket}`,x.st,'#7f1d1d','#fecaca',x.km]),...rk.map(x=>[x.t,x.ket,'Berlaku','#5a2d0c','#fed7aa',x.a]),...wk.map(x=>[x.t,`${x.jenis} KM ${x.km} · ${x.ket} · s.d. ${x.est}`,x.st,'#4a3a0a','#fde68a',x.km]),...dt.map(x=>[x.t,`${x.src}: ${x.h}`,'Deteksi','#12305a','#7dd3fc',x.km])].sort((a,b)=>a[0].localeCompare(b[0]));
  b+=`<div class="o-sub">Aktivitas hari ini</div><div class="o-act">${L.map(x=>`<div class="ck" data-km="${x[5]}"><b>${x[0]}</b><span>${esc(x[1])}</span><span class="o-pill" style="background:${x[3]};color:${x[4]}">${x[2]}</span></div>`).join('')||'<p class="o-ft">Tidak ada aktivitas tercatat hari ini.</p>'}</div><p class="o-note">Data dibaca dari ${OPS}. Tim komunikasi tidak mengubah status di sini.</p>`}
 else if(S.tab==='dev'){const c=camOn(r);b+=`<div class="o-sub">Perangkat di ruas</div>${[['CCTV',c[0]+'/'+c[1]+' online',A.cam.filter(x=>x.ai).length+' dengan AI','cam'],['VMS',A.vms.length+' unit','semua aktif','vms'],['Sensor lalu lintas',A.sen.length+' unit','radar · online','sen'],['WIM (timbangan)',A.wim.length?A.wim.length+' titik':'—',A.wim.length?'KM '+A.wim.map(x=>x.km).join(', '):'belum ada','wim'],['Gerbang tol',A.gt.length,'','gt'],['Rest area',A.ra.length,'','ra']].map(x=>`<div class="o-dev"><span>${x[0]}</span><b>${x[1]}</b><em>${x[2]}</em></div>`).join('')}
  <div class="o-sub">CCTV <div class="r"><span class="o-chip" data-show="cam">tampilkan di peta</span></div></div><div class="o-act">${A.cam.map(x=>`<div class="ck" data-cam2="${x.id}"><b>KM</b><span>${fmtKm(x.km)}${x.ai?' · AI':''}</span><span class="o-pill" style="background:${x.on?'#14532d':'#334155'};color:${x.on?'#bbf7d0':'#cbd5e1'}">${x.on?'online':'offline'}</span></div>`).join('')}</div>`}
 else{b+=`<div class="o-sub">Info teknis ruas <span style="color:#8fa6c4;font-weight:500">(contoh)</span></div><div class="o-tech">${[...(window.JMPGN&&window.JMPGN(r.n)?[['Pengelola',window.JMPGN(r.n)]]:[]),['Panjang',r.len+' km'],['Lajur',`2×${r.lj} lajur`],['Lebar lajur','3,6 m'],['Bahu luar','3,0 m'],['Mulai beroperasi',r.yr],['Preservasi terakhir',r.prs],['Perkerasan',r.pv],['Kecepatan rencana',(r.lj>2?100:120)+' km/j'],['Gerbang tol',A.gt.length+' GT'],['Rest area',A.ra.length+' RA']].map(x=>`<div><small>${x[0]}</small><b>${esc(String(x[1]))}</b></div>`).join('')}</div><p class="o-note">Nilai teknis di mockup ini adalah contoh. Pada versi produksi diambil dari data aset ruas.</p>`}
 const ai=inc[0]||wk[0];
 const cc=ai?(hasPost(r)&&inc[0]?`<div class="o-cc done"><b style="color:#27D89A">✓</b><span>Draf info ${esc(inc[0].jenis.toLowerCase())} KM ${Math.round(inc[0].km)} ada di Multichannel</span><button class="o-btn" id="oPost" style="margin-left:auto">Buka →</button></div>`:`<div class="o-cc"><b style="color:${inc.length?'#FF6473':'#FFC928'}">${inc.length?'!':'⚒'}</b><span>${inc.length?`${esc(inc[0].jenis)} KM ${Math.round(inc[0].km)} belum ada info publik`:`${esc(wk[0].jenis)} KM ${wk[0].km} · siapkan info`}</span><button class="o-btn y" id="oPost" style="margin-left:auto">Buat post →</button></div>`):'';
 p.innerHTML=`<div class="ph"><h3>${esc(r.n)}</h3><span class="o-pill" style="background:${SB[st][0]};color:${SB[st][1]}">${SN[st]}</span><div class="nv2"><span class="o-chip" data-nav="-1" title="Ruas sebelumnya">‹</span><span class="o-chip" data-nav="1" title="Ruas berikutnya">›</span></div></div>
 <div class="o-tabs">${[['lalin','Lalu lintas'],['act','Aktivitas'],['dev','Perangkat'],['tech','Info teknis']].map(t=>`<span data-t="${t[0]}" class="${S.tab===t[0]?'on':''}">${t[1]}</span>`).join('')}</div>${b}${cc}`;
 $$('.o-tabs span',p).forEach(t=>t.onclick=()=>{S.tab=t.dataset.t;rPan()});
 $$('[data-nav]',p).forEach(x=>x.onclick=()=>pick(R[(idx+ +x.dataset.nav+R.length)%R.length].id));
 $$('[data-arah]',p).forEach(x=>x.onclick=()=>{S.arah=x.dataset.arah;rPan()});
 $$('.o-strip i',p).forEach(x=>x.onclick=()=>fitKm(r,+x.dataset.km));
 $$('.o-act .ck[data-km], .o-vms',p).forEach(x=>x.onclick=()=>{fitKm(r,+x.dataset.km);if(x.dataset.cam){const c=A.cam.slice().sort((a,b)=>Math.abs(a.km-x.dataset.km)-Math.abs(b.km-x.dataset.km))[0];setTimeout(()=>openCam(c.id),420)}});
 $$('[data-cam2]',p).forEach(x=>x.onclick=()=>{const c=A.cam.find(y=>y.id===x.dataset.cam2);fitKm(r,c.km);setTimeout(()=>openCam(c.id),420)});
 $$('[data-show]',p).forEach(x=>x.onclick=()=>{S.lay.cam=1;rLay();rLg();drawOv()});
 const pb=$('#oPost',p);if(pb)pb.onclick=()=>{if(hasPost(r)&&inc[0])return window.PBgo('RUS-'+r.id.toUpperCase().slice(0,5)+'-'+Math.round(inc[0].km));if(!window.PBfromRuas)return ICC.toast('Multichannel belum tersedia','r');
  if(inc[0]){const x=inc[0];window.PBfromRuas({key:r.id,ruas:r.n,s:'Gangguan',km:Math.round(x.km),arah:x.arah==='A'?r.A:r.B,lajur:x.lajur,mulai:x.t,est:x.est,alt:x.alt,jenis:x.jenis})}
  else{const x=wk[0];window.PBfromRuas({key:r.id,ruas:r.n,s:'Pekerjaan',km:x.km,arah:x.arah==='A'?r.A:r.B,lajur:x.ket,mulai:x.t,est:x.est,alt:'kurangi kecepatan dan ikuti rambu',jenis:x.jenis})}}}
function rMode(){$$('#oMode span').forEach(s=>s.classList.toggle('on',s.dataset.m===(cur()?'ruas':'all')));$('#oMain').classList.toggle('ruas',!!cur())}
function pick(id,o={}){S.rid=id||null;if(id)S.last=id;S.pop=null;S.tab=o.tab||S.tab||'lalin';if(!id){S.lay.cam=0;S.lay.vms=0;S.lay.sen=0;S.lay.wim=0;S.lay.ra=0;S.lay.gt=0}else{S.lay.cam=1;S.lay.vms=1;S.lay.sen=1;S.lay.gt=1;S.lay.ra=1;S.lay.wim=1}
 rMode();rSel();rList();rK();rDet();rPan();rLay();rLg();renderPop();requestAnimationFrame(()=>{size();const r=cur();if(!r)fitAll(true);else if(o.km!=null)fitKm(r,o.km,true);else fitRuas(r,true)})}

/* ---------- interaction ---------- */
function bind(){svg=$('#oMap');ov=$('#oOv');
 // land: reuse the dashboard map's coastline
 const src=$('#imap'),lg=$('#oLandG');if(src&&!lg.childNodes.length)[...src.children].forEach(n=>{if(n.tagName==='g'&&n.getAttribute('fill')==='#16283f')lg.appendChild(n.cloneNode(true));else if(n.tagName==='path'&&(n.getAttribute('d')||'').length>5000)lg.appendChild(n.cloneNode(true))});
 let dn=null,moved=0;
 svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;dn={x:e.clientX,y:e.clientY,vb:S.vb.slice()};moved=0;svg.setPointerCapture(e.pointerId)});
 svg.addEventListener('pointermove',e=>{if(dn){const dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(Math.abs(dx)+Math.abs(dy)>4){moved=1;svg.classList.add('drag')}if(moved){const U=dn.vb[2]/W;flyT++;S.vb=[dn.vb[0]-dx*U,dn.vb[1]-dy*U,dn.vb[2],dn.vb[3]];setVB();$('#oTip').hidden=true}return}
  const t=e.target.closest('[data-r],.o-mk'),tip=$('#oTip');if(!t){tip.hidden=true;return}const b=svg.getBoundingClientRect();let h='';const k=t.dataset.k;
  if(t.dataset.r&&!k){const r=RB[t.dataset.r];h=`<b>${esc(r.n)}</b>${SN[r.s]} · ${r.v} km/j · ${r.len} km`}
  else if(k==='inc'){const x=INC[+t.dataset.i];h=`<b>${x.jenis} · ${esc(RB[x.r].n)}</b>KM ${fmtKm(x.km)} · sejak ${x.t} · ${esc(x.ket)}`}
  else if(k==='wrk'){const x=WRK[+t.dataset.i];h=`<b>${esc(x.jenis)}</b>${esc(RB[x.r].n)} KM ${x.km} · ${x.t}–${x.est} · ${esc(x.ket)}`}
  else if(k==='cam'){const r=RB[t.dataset.r2],c=assets(r).cam.find(x=>x.id===t.dataset.cam);h=`<b>CCTV KM ${fmtKm(c.km)}</b>${c.on?'online':'offline'}${c.ai?' · AI':''} · klik untuk buka`}
  else if(k==='vms'){const r=RB[t.dataset.r2],v=assets(r).vms[+t.dataset.i];h=`<b>VMS KM ${fmtKm(v.km)}</b>${esc(v.m.replace(/\n/g,' · '))}`}
  else if(k==='rek'){h='<b>Rekayasa lalu lintas</b>'+esc(REK.find(x=>x.r===t.dataset.r2).ket)}
  else if(k==='sen')h=`<b>Sensor lalu lintas</b>KM ${t.dataset.km} · ${Math.round(spd(RB[t.dataset.r2],+t.dataset.km))} km/j`;
  else if(k==='wim')h=`<b>WIM · timbangan otomatis</b>KM ${t.dataset.km} · ODOL hari ini: ${3+hash(t.dataset.r2)%9}`;
  else if(k==='gt'||k==='ra')h=`<b>${esc((t.textContent||'').trim())}</b>KM ${t.dataset.km}`;
  tip.innerHTML=h;tip.hidden=!h;tip.style.left=(e.clientX-b.left)+'px';tip.style.top=(e.clientY-b.top)+'px'});
 svg.addEventListener('pointerleave',()=>{$('#oTip').hidden=true});
 svg.addEventListener('pointerup',e=>{const was=moved;dn=null;svg.classList.remove('drag');if(was)return;const el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest&&el.closest('[data-r],.o-mk');if(!t)return;const k=t.dataset.k;
  if(k==='cam')return openCam(t.dataset.cam);
  if(k==='inc'||k==='wrk'){const x=(k==='inc'?INC:WRK)[+t.dataset.i];return pick(x.r,{km:x.km,tab:'act'})}
  if(k==='vms'){S.tab='lalin';rPan();return}
  const id=t.dataset.r||t.dataset.r2;if(id&&id!==S.rid)pick(id)});
 svg.addEventListener('wheel',e=>{e.preventDefault();const b=svg.getBoundingClientRect(),U=u();zoom(e.deltaY>0?1.18:1/1.18,S.vb[0]+(e.clientX-b.left)*U,S.vb[1]+(e.clientY-b.top)*U);rLg()},{passive:false});
 $$('.o-ctl span').forEach(s=>s.onclick=()=>{const z=s.dataset.z;if(z==='in')zoom(1/1.6);else if(z==='out')zoom(1.6);else if(z==='reset'){const r=cur();r?fitRuas(r,true):fitAll(true)}else{const w=$('#oMw');w.classList.toggle('fs');s.textContent=w.classList.contains('fs')?'✕':'⛶';s.title=w.classList.contains('fs')?'Keluar layar penuh':'Layar penuh';requestAnimationFrame(()=>{const c=[S.vb[0]+S.vb[2]/2,S.vb[1]+S.vb[3]/2],w0=S.vb[2];size();S.vb=[c[0]-w0/2,c[1]-w0*H/W/2,w0,w0*H/W];setVB()})}rLg()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#oMw').classList.contains('fs'))$('.o-ctl [data-z=fs]').click()});
 $('#oMini').onclick=e=>{const b=$('#oMini svg').getBoundingClientRect();const x=60+(e.clientX-b.left)/b.width*900,y=40+(e.clientY-b.top)/b.height*420;flyT++;S.vb=[x-S.vb[2]/2,y-S.vb[3]/2,S.vb[2],S.vb[3]];setVB()};
 $$('#oMode span').forEach(s=>s.onclick=()=>{if(s.dataset.m==='all')pick(null);else pick(S.rid||S.last||'jakci')});
 $('#oSel').onchange=e=>pick(e.target.value||null);
 $('#oQ').oninput=e=>{S.q=e.target.value;rList()};
 $('#oF').innerHTML=[['all','Semua'],['M','Gangguan'],['P','Padat'],['wrk','Pekerjaan']].map(f=>`<span class="o-chip ${S.f===f[0]?'on':''}" data-f="${f[0]}">${f[1]}</span>`).join('');
 $$('#oF .o-chip').forEach(c=>c.onclick=()=>{S.f=c.dataset.f;$$('#oF .o-chip').forEach(x=>x.classList.toggle('on',x===c));rList()});
 $('#oBack').onclick=()=>window.ICCshow('dash');
 $('#oFt').textContent='Daftar ruas resmi operator · kondisi lalu lintas ilustratif · data mengikuti '+OPS;
 window.addEventListener('resize',()=>{if($('#opv').hidden||!S.vb)return;const c=[S.vb[0]+S.vb[2]/2,S.vb[1]+S.vb[3]/2],w0=S.vb[2];size();S.vb=[c[0]-w0/2,c[1]-w0*H/W/2,w0,w0*H/W];setVB()});
 // gentle live refresh while the page is open
 setInterval(()=>{if($('#opv').hidden)return;$('#oSync').textContent='Tersinkron '+OPS+' · '+clock()+' WIB';R.forEach(r=>{if(r.id==='jakci')return;const d=(Math.random()-.5)*4;r.v=Math.max(r.s==='P'?25:55,Math.min(r.s==='P'?48:96,Math.round(r.v+d)))});rK();rList()},6000);
 built=true}
const PBlog=(a,d)=>typeof window.PBaudit==='function'&&window.PBaudit(a,d);
window.OPrender=()=>{if(!built)bind();$('#oSync').textContent='Tersinkron '+OPS+' · '+clock()+' WIB';requestAnimationFrame(()=>{size();if(!S.vb)fitAll(false);pick(S.rid)})};
window.OPopen=(id,km)=>{window.ICCshow('op');setTimeout(()=>pick(id,km!=null?{km}:{}),60)};
/* entry points from the main dashboard */
const MK={jakci:'jakci',jago:'jago',jorr:'jorr',cipu:'cipu',palik:'palik',smgsolo:'semsol',solong:'solong',ngsby:'ngker',bali:'bali',medan:'belmera',kual:'mktt',balsam:'balsam',manbit:'manbit',mlg:'pamal',sbyprob:'gemprob',pant:'batsem',merak:'jaktang'};
window.OPfromMap=k=>window.OPopen(MK[k]||null);
{const h=$('#imap')?.closest('.card')?.querySelector('.ch .r');if(h&&!h.querySelector('.o-open')){const b=document.createElement('span');b.className='o-chip o-open';b.textContent='Buka peta detail →';b.style.marginLeft='8px';b.onclick=()=>window.ICCshow('op');h.appendChild(b)}}
}
