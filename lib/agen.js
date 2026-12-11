// Fase 5: agen AI di server. Menyusun draf per kanal dari data kejadian, lalu memeriksa sendiri hasilnya.
// - Penyusun: AI lewat Vercel AI Gateway bila AI_GATEWAY_MODEL diisi; tanpa itu memakai template.
// - Verifikasi: setiap angka di draf harus ada di data kejadian. Draf AI yang gagal diganti template.
// - Penantang: memberi catatan (tidak memblokir).
// Agen TIDAK pernah menyetujui atau menerbitkan: hasilnya hanya draf untuk petugas.
const { q } = require('./pg');
const { Gagal } = require('./gagal');
const kon = require('./konektor');

const BATAS = { X: 280, TH: 500, IG: 2000, FB: 2000, WA: 1000, WEB: 4000, APP: 180, VMS: 60, TT: 2000 };
const bersih = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n || 120);

function normal(k) {
  k = k || {};
  const ambil = (s, re) => (String(s == null ? '' : s).match(re) || [''])[0];
  const d = { jenis: bersih(k.jenis, 60) || 'Gangguan lalu lintas', ruas: bersih(k.ruas, 80), km: ambil(k.km, /\d{1,3}(?:[+.,]\d{1,3})?/), arah: bersih(k.arah, 60),
    lajur: bersih(k.lajur, 80), jam: ambil(k.jam, /\d{1,2}[.:]\d{2}/).replace(':', '.'), selesai: ambil(k.selesai, /\d{1,2}[.:]\d{2}/).replace(':', '.'),
    estimasi: bersih(k.estimasi, 80), dampak: bersih(k.dampak, 200), saran: bersih(k.saran, 200), korban: !!k.korban,
    pendukung: (Array.isArray(k.pendukung) ? k.pendukung : []).slice(0, 10).map(x => bersih(x, 120)).filter(Boolean) };
  if (!d.ruas) throw new Gagal(400, 'isi ruas tol');
  return d;
}

function template(d) {
  const lok = `Tol ${d.ruas}${d.km ? ' KM ' + d.km : ''}${d.arah ? ' arah ' + d.arah : ''}`;
  const jam = d.jam ? d.jam.replace(':', '.') + ' WIB ' : '';
  const emp = d.korban ? 'Kami turut prihatin atas kejadian ini. ' : '';
  const inti = `${jam}${d.jenis.toLowerCase()} di ${lok}.${d.lajur ? ' Lajur terdampak: ' + d.lajur + '.' : ''}${d.dampak ? ' ' + d.dampak.replace(/\.?$/, '.') : ''}`;
  const saran = d.saran ? ' ' + d.saran.replace(/\.?$/, '.') : ' Pengguna jalan diimbau mengurangi kecepatan dan mengikuti arahan petugas.';
  const potong = (s, n) => [...s].length <= n ? s : [...s].slice(0, n - 1).join('') + '…';
  return {
    X: potong(`[INFO] ${emp}${inti}${saran} #InfoTol`, 280),
    TH: potong(`[INFO] ${emp}${inti}${saran}`, 500),
    IG: `${emp}${inti}${saran}\n\nInfo terkini bisa dipantau di kanal resmi kami.\n#InfoTol #${d.ruas.replace(/[^A-Za-z]/g, '')}`,
    FB: `[INFO] ${emp}${inti}${saran}\n\nTerima kasih atas perhatian dan kesabarannya.`,
    WA: `*Info Lalu Lintas*\n${emp}${inti}${saran}`,
    WEB: `${emp}${inti}${saran} Informasi ini akan diperbarui bila ada perubahan kondisi di lapangan.`,
    APP: potong(`${d.jenis} di ${lok}`, 180),
    VMS: potong(`${d.jenis.toUpperCase()} KM ${d.km || '-'}\n${(d.lajur || 'HATI-HATI').toUpperCase()}`, 60),
    TT: `${emp}${inti}${saran} #InfoTol`,
  };
}

// angka di draf harus berasal dari data kejadian. Dibandingkan per angka utuh, bukan potongan teks:
// "3 korban" tidak boleh lolos hanya karena digit 3 ada di jam "13.45".
const ANGKA = /\d+(?:[.,+]\d+)*/g;
const pecahAngka = s => (String(s == null ? '' : s).replace(/:/g, '.').match(ANGKA) || []).map(n => n.replace(/,/g, '.'));
function angkaFakta(d) {
  const S = new Set();
  for (const n of pecahAngka([d.km, d.jam, d.selesai, d.estimasi, d.ruas, d.arah, d.lajur, d.dampak, d.saran, d.jenis, ...d.pendukung].join(' '))) {
    S.add(n);
    // "47+200" juga boleh ditulis "47" dan "200"; "13.45" juga boleh "13" dan "45"
    for (const p of n.split(/[.+]/)) S.add(p);
  }
  return S;
}
function verifikasi(teks, d, kanal) {
  const fakta = angkaFakta(d);
  const asing = pecahAngka(teks).filter(n => !fakta.has(n));
  const masalah = [];
  if (asing.length) masalah.push('angka tidak ada di data: ' + [...new Set(asing)].join(', '));
  if (d.km && !String(teks).includes(d.km) && kanal !== 'APP') masalah.push('KM ' + d.km + ' tidak disebut');
  if ([...String(teks)].length > (BATAS[kanal] || 4000)) masalah.push('melebihi ' + BATAS[kanal] + ' karakter');
  return masalah;
}

function penantang(teks, d) {
  const c = [];
  if (d.korban && !/prihatin|duka|empati|semoga/i.test(teks)) c.push('Ada korban: tambahkan kalimat empati.');
  if (d.korban && /terganggu/i.test(teks)) c.push('Hindari "lalu lintas terganggu" bila ada korban.');
  if (/hoaks/i.test(teks)) c.push('Hindari kata "hoaks", bisa memancing debat.');
  if (/!{2,}/.test(teks)) c.push('Kurangi tanda seru beruntun.');
  return c;
}

const modelAI = () => process.env.AI_GATEWAY_MODEL || '';
function tokenAI(req) { return (req && req.headers['x-vercel-oidc-token']) || process.env.VERCEL_OIDC_TOKEN || process.env.AI_GATEWAY_API_KEY || ''; }

async function mintaAI(d, kanal, req) {
  const token = tokenAI(req), model = modelAI();
  if (!token || !model) return null;
  const sistem = 'Anda penyusun info lalu lintas jalan tol untuk Corporate Communication. Tulis dalam bahasa Indonesia yang jelas, singkat, sopan. ' +
    'Gunakan HANYA fakta di data kejadian. Jangan menambah angka, jam, KM, jumlah korban, atau penyebab yang tidak ada di data. ' +
    'Balas hanya JSON: objek dengan kunci kode kanal dan nilai teks. Batas karakter per kanal: ' + kanal.map(k => k + '=' + (BATAS[k] || 2000)).join(', ') + '.';
  const r = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
    method: 'POST', signal: AbortSignal.timeout(25000),
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, temperature: 0.2, response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: sistem }, { role: 'user', content: 'Kanal: ' + kanal.join(', ') + '\nData kejadian (JSON): ' + JSON.stringify(d) }] }),
  });
  if (!r.ok) throw new Error('AI Gateway HTTP ' + r.status);
  const j = await r.json();
  const isi = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
  const m = String(isi || '').match(/\{[\s\S]*\}/);
  return m ? JSON.parse(m[0]) : null;
}

async function draf(b, ctx, req) {
  const t0 = Date.now(), d = normal(b.kejadian);
  const kanal = [...new Set((Array.isArray(b.kanal) && b.kanal.length ? b.kanal : ['X', 'IG', 'WA']).map(x => String(x).toUpperCase()).filter(x => kon.KELUAR[x]))];
  if (!kanal.length) throw new Gagal(400, 'pilih minimal satu kanal');
  const tpl = template(d), out = {}, cek = [];
  let ai = null, galatAI = null;
  try { ai = await mintaAI(d, kanal, req); } catch (e) { galatAI = String(e.message || e).slice(0, 200); }
  // periksa: teks yang sudah disusun dashboard; dipakai bila AI tidak aktif atau draf AI tidak lolos
  const periksa = b.periksa && typeof b.periksa === 'object' ? b.periksa : {};
  for (const k of kanal) {
    const calon = ai && typeof ai[k] === 'string' ? bersih(ai[k], 4000) : null;
    const masalahAI = calon ? verifikasi(calon, d, k) : null;
    if (calon && !masalahAI.length) { out[k] = calon; cek.push({ kanal: k, sumber: 'ai', lolos: true, masalah: [] }); continue; }
    const sumber = typeof periksa[k] === 'string' && periksa[k].trim() ? 'dashboard' : 'template';
    out[k] = sumber === 'dashboard' ? String(periksa[k]).slice(0, 4000) : tpl[k];
    const m = verifikasi(out[k], d, k);
    cek.push({ kanal: k, sumber, lolos: m.length === 0, masalah: m, aiDitolak: masalahAI || undefined });
  }
  const pen = Object.fromEntries(kanal.map(k => [k, ['VMS', 'APP'].includes(k) ? [] : penantang(out[k], d)]));
  const model = ai ? modelAI() : 'template';
  const { rows } = await q('INSERT INTO jejak_agen (jenis,oleh,model,input,hasil,ms) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id',
    ['draf', ctx.user.nama, model, { kejadian: d, kanal }, { draf: out, verifikasi: cek, penantang: pen, galatAI }, Date.now() - t0]);
  return { draf: out, model, verifikasi: cek, penantang: pen, jejak: rows[0].id,
    catatan: ai ? null : (galatAI ? 'AI Gateway tidak bisa dihubungi (' + galatAI + '), memakai template.' : 'AI belum diaktifkan (isi AI_GATEWAY_MODEL di Vercel), memakai template.') };
}

async function jejak(n) {
  const { rows } = await q('SELECT id, waktu, jenis, oleh, model, input, hasil, ms FROM jejak_agen ORDER BY id DESC LIMIT $1', [Math.min(+n || 30, 100)]);
  return rows;
}
const status = () => ({ aiAktif: !!modelAI(), model: modelAI() || null });

module.exports = { draf, jejak, status, template, verifikasi };
