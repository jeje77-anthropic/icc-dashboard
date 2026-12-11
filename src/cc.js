/* Command Center = pusat informasi gambaran besar: peta + live feed di atas, AI di bawah.
   Kartu yang sudah punya menu sendiri disembunyikan (persetujuan, performa, sentimen, topik, tahapan). */
{const m=document.querySelector('.main');if(m){
 const q=s=>m.querySelector(':scope>'+s),ai=q('.aibox'),kp=q('.kpis'),st=q('.stages'),gr=m.querySelectorAll(':scope>.grid'),g1=gr[0],g2=gr[1];
 if(g2)[...g2.children].forEach(c=>{const t=(c.querySelector('h3')||{}).textContent||'';c.classList.add(/Notifikasi/.test(t)?'cc-alerts':'cc-gone')});
 if(st)st.classList.add('cc-gone');
 if(g1&&kp&&g2&&ai){g1.after(kp);kp.after(g2);g2.after(ai);ai.classList.add('cc-ai')}}}

/* official ruas only: drop map roads that are not in the operator's ruas list */
{const m=document.getElementById('imap');if(m)m.querySelectorAll('.rd[data-k="cipali"],.rd[data-k="mks"]').forEach(g=>g.remove())}
