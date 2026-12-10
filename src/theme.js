{
/* Calm palette + light/dark switch for the whole dashboard. The dashboard is authored dark and colourful; this remaps its colours
   at runtime (stylesheets, inline styles, SVG attributes, and anything rendered later) to a few meaningful hues:
   red = gangguan/kritis, yellow = utama/perhatian, green = selesai/aman, steel blue = info. Everything else is neutral. */
const RX=/#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
function parse(c){c=c.trim().toLowerCase();if(c==='white')return[255,255,255,1];if(c==='black')return[0,0,0,1];
 if(c[0]==='#'){let h=c.slice(1);if(h.length<=4)h=[...h].map(x=>x+x).join('');const n=i=>parseInt(h.slice(i,i+2),16);return[n(0),n(2),n(4),h.length===8?n(6)/255:1]}
 const m=c.match(/rgba?\(([^)]*)\)/);if(!m)return null;const p=m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);return p.length<3||p.some(isNaN)?null:[p[0],p[1],p[2],p[3]??1]}
function hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]}
function rgb(h,s,l){if(!s){const v=Math.round(l*255);return[v,v,v]}const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return[f(h+1/3),f(h),f(h-1/3)].map(v=>Math.round(v*255))}
const out=(h,s,l,a)=>{const[r,g,b]=rgb(h,Math.max(0,Math.min(1,s)),Math.max(0,Math.min(1,l)));return a<1?`rgba(${r}, ${g}, ${b}, ${+a.toFixed(3)})`:`rgb(${r}, ${g}, ${b})`};
const vivid=(s,l)=>s>.3&&l>.35&&l<.8;
function calm(c){const p=parse(c);if(!p)return c;const[r,g,b,a]=p;let[h,s,l]=hsl(r,g,b);if(s<.3||a===0)return c;const d=h*360;
 if(d<15||d>=340)s=Math.min(s,.62);else if(d<70){h=46/360;s=Math.min(s,.95)}else if(d<170){h=152/360;s=Math.min(s,.42)}else{h=221/360;s=Math.min(s,l<.3?.72:.62)}
 return out(h,s,l,a)}
/* kind: tx = text, bg = surface, bd = line, fl = svg fill/stroke (shape or text unknown), sh = shadow */
/* dark mode: lift the deep navy surfaces toward the brand blue (#24407F) so the page reads blue, not near-black */
function lift(c,k){if(k==='tx'||k==='sh')return c;const p=parse(c);if(!p)return c;const[r,g,b,a]=p;const[h,s,l]=hsl(r,g,b);const d=h*360;
 if(d<200||d>245||l>=.3||s<.25)return c;return out(221/360,Math.min(.6,Math.max(s,.5)),Math.min(.31,.075+l*1.12),a)}
function one(c,k){c=calm(c);if(!LIGHT)return lift(c,k);if(k==='cv')return c;const p=parse(c);if(!p)return c;const[r,g,b,a]=p;const[h,s,l]=hsl(r,g,b);
 if(k==='tx'){if(l<.35)return c;if(vivid(s,l)||(s>.45&&l>=.8))return out(h,Math.min(s,.85),.36,a);return out(h,s*.6,Math.min(.45,Math.max(.1,1-l)),a)}
 if(k==='bg'){if(l>.85&&a<.35)return`rgba(15, 40, 80, ${+(a*.9).toFixed(3)})`;if(vivid(s,l)||l>=.8)return c;const navy=h>.52&&h<.72;if(navy){if(l<.12)return out(h,.22,.935,a);if(l<.25)return out(h,0,1,a);if(l<.36)return out(h,.3,.97,a)}return out(h,!navy&&s>.62&&l>.12?Math.min(s,.75):s*(navy?.28:.3),.985-l*.72,a)}
 if(k==='bd'){if(vivid(s,l))return out(h,s,Math.min(l,.5),a);if(l<.5)return out(h,s*.5,.9-l*.55,a);return c}
 if(k==='fl'){if(vivid(s,l))return c;if(l<.35)return one(c,'bg');if(l>.55)return one(c,'tx');return out(h,s,1-l,a)}
 if(k==='sh'){if(l<.2&&a<1)return`rgba(15, 40, 80, ${+(a*.35).toFixed(3)})`;return c}
 return c}
const mapV=(v,k)=>v.replace(RX,c=>one(c,k));
const KIND=p=>p==='color'||p==='caret-color'||p==='-webkit-text-fill-color'?'tx':/^background/.test(p)?'bg':/^(border|outline|column-rule|text-decoration)/.test(p)&&/color|^border(-top|-bottom|-left|-right)?$|^outline$/.test(p)?'bd':p==='box-shadow'||p==='text-shadow'?'sh':p==='fill'||p==='stroke'||p==='stop-color'?'fl':null;
const isVivid=v=>{const m=(v||'').match(RX);if(!m)return false;return m.some(c=>{const p=parse(c);if(!p||p[3]<.6)return false;const[h,s,l]=hsl(p[0],p[1],p[2]);return vivid(s,l)})};
/* ---- stylesheets ---- */
const VARS={};let saved=null;
function rules(list,f){for(const r of list){if(r.cssRules&&!(r instanceof CSSStyleRule))rules(r.cssRules,f);else if(r.style&&!/(^|[^a-z])lg-/.test(r.selectorText||''))f(r)}}
function sheets(f){for(const s of document.styleSheets){let L;try{L=s.cssRules}catch(e){continue}if(L)rules(L,f)}}
const resolve=v=>{let n=0;while(/var\(/.test(v)&&n++<5)v=v.replace(/var\((--[\w-]+)(?:,\s*([^)]+))?\)/g,(m,a,b)=>VARS[a]||b||m);return v};
function darkenSheets(){
 saved=[];sheets(r=>{for(let i=0;i<r.style.length;i++){const p=r.style[i];if(p.startsWith('--')&&!(p in VARS))VARS[p]=r.style.getPropertyValue(p).trim()}});
 sheets(r=>{const st=r.style,ch=[];const bgV=isVivid(resolve(st.getPropertyValue('background-color')+' '+st.getPropertyValue('background')+' '+st.getPropertyValue('background-image')));
  for(let i=0;i<st.length;i++){const p=st[i],v=st.getPropertyValue(p);if(!v)continue;let k;
   if(p.startsWith('--')){const mm=v.match(RX);if(!mm)continue;const q=parse(mm[0]);if(!q)continue;const[h,s,l]=hsl(q[0],q[1],q[2]);k=!LIGHT?'cv':l<.45&&!vivid(s,l)?'bg':l>.55&&!vivid(s,l)?'tx':'cv';ch.push([p,v,mapV(v,k),st.getPropertyPriority(p)]);continue}
   k=KIND(p);if(!k)continue;if(LIGHT&&k==='tx'&&bgV)continue;
   let nv;if(/var\(/.test(v)){if(k!=='tx'||!LIGHT)continue;const rv=resolve(v);if(/var\(/.test(rv))continue;nv=mapV(rv,k)}else nv=mapV(v,k);
   if(nv!==v)ch.push([p,v,nv,st.getPropertyPriority(p)])}
  for(const sh of ['background','border','border-top','border-bottom','border-left','border-right','outline','box-shadow']){const v=st.getPropertyValue(sh);if(!v||!/var\(/.test(v)||!v.match(RX))continue;const k=sh==='background'?'bg':sh==='box-shadow'?'sh':'bd';const nv=mapV(v,k);if(nv!==v)ch.push([sh,v,nv,st.getPropertyPriority(sh)])}
  ch.forEach(([p,v,nv,pr])=>{st.setProperty(p,nv,pr);saved.push([st,p,v,pr])})});
}
function restoreSheets(){(saved||[]).forEach(([st,p,v,pr])=>st.setProperty(p,v,pr));saved=null}
/* ---- inline styles and svg attributes, including later renders ---- */
const TOUCH=new Set();
function el(e){if(e.nodeType!==1||e.id==='thBtn'||(e.closest&&e.closest('#lgv')))return;const T=e.__thm||(e.__thm={});let did=false;
 const st=e.style;if(st&&st.length){const bgV=isVivid(st.backgroundColor+' '+st.background);
  for(let i=0;i<st.length;i++){const p=st[i],k=KIND(p);if(!k||(LIGHT&&k==='tx'&&bgV))continue;const v=st.getPropertyValue(p);if(T[p]&&T[p][1]===v)continue;if(/var\(/.test(v))continue;const nv=mapV(v,k);if(nv===v)continue;T[p]=[v,nv];st.setProperty(p,nv,st.getPropertyPriority(p));did=true}}
 if(e instanceof SVGElement)for(const a of ['fill','stroke','stop-color']){const v=e.getAttribute(a);if(!v||v==='none'||/var|url/.test(v))continue;if(T['@'+a]&&T['@'+a][1]===v)continue;const k=/^(text|tspan)$/i.test(e.tagName)&&a==='fill'?'tx':'fl';const nv=mapV(v,k);if(nv===v)continue;T['@'+a]=[v,nv];e.setAttribute(a,nv);did=true}
 if(did)TOUCH.add(e)}
const walk=root=>{if(root.nodeType!==1)return;el(root);root.querySelectorAll('[style],[fill],[stroke],[stop-color]').forEach(el)};
const MO=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(walk);else el(m.target)}});
function restoreEls(){MO.disconnect();TOUCH.forEach(e=>{const T=e.__thm;if(!T)return;for(const k in T){const[o,n]=T[k];if(k[0]==='@'){if(e.getAttribute(k.slice(1))===n)e.setAttribute(k.slice(1),o)}else if(e.style.getPropertyValue(k)===n)e.style.setProperty(k,o)}e.__thm=null});TOUCH.clear()}
/* ---- switch ---- */
let LIGHT=false,ON=false;
function run(){darkenSheets();walk(document.body);MO.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style','fill','stroke','stop-color']});ON=true}
function apply(on){if(ON&&on===LIGHT)return;if(ON){restoreEls();restoreSheets()}LIGHT=on;document.documentElement.classList.toggle('icc-light',on);document.documentElement.style.colorScheme=on?'light':'dark';run();
 const b=document.getElementById('thBtn');if(b){b.innerHTML=on?'<span>☾</span>':'<span>☀</span>';b.title=on?'Ganti ke mode gelap':'Ganti ke mode terang'}
 try{localStorage.setItem('icc-theme',on?'light':'dark')}catch(e){}}
window.ICCtheme=v=>apply(v===undefined?!LIGHT:!!v);
const css=document.createElement('style');css.textContent=`.th-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #2a4a75;background:#0d2647;color:#e8eef7;border-radius:10px;padding:7px 12px;font:600 12.5px "Plus Jakarta Sans",sans-serif;cursor:pointer;white-space:nowrap;margin-right:12px}
.th-btn span{font-size:16px;line-height:1}.th-btn{width:38px;height:38px;justify-content:center;padding:0}
.top .ttl span,.top .ttl b,.top .clock b,.top .clock small,.top .sys,.top .askai,.top .usr b,.top .usr span{white-space:nowrap}.icc-light .th-btn{background:#ffffff;border-color:#c9d6e8;color:#14325c}
.icc-light ::-webkit-scrollbar-thumb{background:#c3cfdf}.icc-light ::-webkit-scrollbar-track{background:#eef2f7}`;document.head.appendChild(css);
{const bell=document.querySelector('header .bell')||document.querySelector('.bell');if(bell&&!document.getElementById('thBtn')){const b=document.createElement('button');b.id='thBtn';b.className='th-btn';b.innerHTML='<span>☀</span>';b.title='Ganti ke mode terang';b.onclick=()=>{window.ICCtheme();window.ICC&&ICC.toast(LIGHT?'☀ Mode terang aktif':'☾ Mode gelap aktif','b')};bell.parentNode.insertBefore(b,bell)}}
let st0=false;try{st0=localStorage.getItem('icc-theme')==='light'}catch(e){}apply(st0);
}
