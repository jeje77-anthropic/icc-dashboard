{/* Sesi login (hanya di Vercel, bila server aktif): nama & peran di kepala halaman, tombol Keluar,
   tombol disembunyikan sesuai hak peran, dan pesan bila server menolak aksi. Server tetap yang memutuskan. */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=(m,c)=>window.ICC&&window.ICC.toast&&window.ICC.toast(m,c);
window.addEventListener('icc-login',e=>{const u=e.detail;if(!u)return;window.ICCuser=u;const b=document.body;
 b.classList.add('icc-auth');
 ['balas','disposisi','kelola_pengguna','input_kejadian','laporan_unit','lihat_audit'].forEach(h=>b.classList.toggle('no-'+h.replace('_','-'),!u.hak.includes(h)));
 /* profil di pojok kanan atas jadi milik akun yang masuk */
 const c=document.querySelector('header .usr');if(c){const ini=u.nama.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase();
  c.id='usrChip';c.innerHTML=`<div class="av">${esc(ini)}</div><div><b>${esc(u.nama)}</b><span>${esc(u.peran)}${u.unit?' · '+esc(u.unit):''}</span></div><button type="button" class="usr-out" id="usrOut">Keluar</button>`;
  c.querySelector('#usrOut').onclick=async()=>{try{await fetch('/api/auth/keluar',{method:'POST'})}catch(x){}try{sessionStorage.removeItem('icc-in')}catch(x){}location.reload()}}
});
/* dipanggil be.js / pg.js saat server menolak */
window.ICCdenied=(st,msg)=>{if(st===401){toast('Sesi Anda berakhir. Silakan masuk lagi.','r');setTimeout(()=>location.reload(),1800);return}
 toast('⛔ '+esc(msg||('Ditolak server ('+st+')')),'r')};
}
