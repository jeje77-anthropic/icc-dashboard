// Fase 4: konektor kanal. Semua kanal mulai dalam mode SIMULASI (tidak ada yang terkirim ke luar).
// Kanal baru bisa diubah ke TERHUBUNG oleh Admin Sistem, dan hanya bila kunci akses kanal itu sudah
// diisi pemilik akun di Vercel (Settings → Environment Variables). Kunci tidak pernah disimpan di database.
const crypto = require('crypto');
const { q } = require('./pg');
const { Gagal } = require('./gagal');

const META_VER = () => process.env.META_API_VERSION || 'v23.0';
const KELUAR = {
  X: { nama: 'X', env: ['X_API_KEY', 'X_API_SECRET', 'X_ACCESS_TOKEN', 'X_ACCESS_SECRET'], catatan: 'Akun X Anda (OAuth 1.0a, izin Read and Write). Maksimal 280 karakter.' },
  FB: { nama: 'Facebook Page', env: ['META_PAGE_ID', 'META_PAGE_TOKEN'], catatan: 'Halaman Facebook Anda. Token halaman dengan izin pages_manage_posts.' },
  IG: { nama: 'Instagram', env: ['IG_USER_ID', 'META_PAGE_TOKEN'], catatan: 'Akun Instagram Bisnis yang terhubung ke Halaman Facebook. Wajib ada gambar.' },
  TH: { nama: 'Threads', env: ['THREADS_USER_ID', 'THREADS_TOKEN'], catatan: 'Akun Threads Anda. Maksimal 500 karakter.' },
  WA: { nama: 'WhatsApp', env: ['WA_PHONE_ID', 'WA_TOKEN'], catatan: 'Hanya untuk membalas pelapor. Siaran massal wajib template yang disetujui Meta.' },
  TT: { nama: 'TikTok', env: [], catatan: 'Butuh aplikasi TikTok yang lolos audit. Belum didukung.' },
  WEB: { nama: 'Website', env: [], catatan: 'Belum tersambung ke CMS website.' },
  APP: { nama: 'Aplikasi pelanggan', env: ['APP_API_URL', 'APP_API_KEY'], catatan: 'Notifikasi bertarget, kartu beranda, dan halaman detail. Butuh API dari tim aplikasi (format di docs/API.md).' },
  VMS: { nama: 'VMS jalan tol', env: [], catatan: 'Belum tersambung ke sistem VMS.' },
};
const MASUK = {
  umum: { nama: 'Webhook umum (TCC, call center, sistem lain)', env: ['ICC_WEBHOOK_SECRET'], catatan: 'POST /api/masuk/umum dengan tanda tangan HMAC-SHA256.' },
  meta: { nama: 'Webhook Meta (komentar FB/IG, pesan WhatsApp)', env: ['META_APP_SECRET', 'META_VERIFY_TOKEN'], catatan: 'Alamat callback: /api/masuk/meta.' },
};
const ADAPTER = { X: kirimX, FB: kirimFB, IG: kirimIG, TH: kirimTH, APP: kirimAPP };
const lengkap = env => env.length > 0 && env.every(k => !!process.env[k]);

async function modeSemua() {
  const { rows } = await q('SELECT kanal, mode, diubah_oleh, diubah FROM konektor');
  return Object.fromEntries(rows.map(r => [r.kanal, r]));
}

async function daftar() {
  const M = await modeSemua();
  const baris = (kanal, k, arah) => ({
    kanal, nama: k.nama, arah, catatan: k.catatan,
    kunciLengkap: lengkap(k.env), kunciKurang: k.env.filter(e => !process.env[e]),
    bisaTerhubung: arah === 'masuk' ? lengkap(k.env) : !!ADAPTER[kanal] && lengkap(k.env),
    mode: arah === 'masuk' ? (lengkap(k.env) ? 'terhubung' : 'belum') : ((M[kanal] && M[kanal].mode) || 'simulasi'),
    diubahOleh: M[kanal] ? M[kanal].diubah_oleh : null, diubah: M[kanal] ? M[kanal].diubah : null,
  });
  return {
    keluar: Object.entries(KELUAR).map(([k, v]) => baris(k, v, 'keluar')),
    masuk: Object.entries(MASUK).map(([k, v]) => baris(k, v, 'masuk')),
  };
}

async function ubah(kanal, mode, user) {
  const k = KELUAR[kanal]; if (!k) throw new Gagal(400, 'kanal tidak dikenal');
  if (!['simulasi', 'terhubung'].includes(mode)) throw new Gagal(400, 'mode harus simulasi atau terhubung');
  if (mode === 'terhubung' && !ADAPTER[kanal]) throw new Gagal(409, k.nama + ' belum bisa dihubungkan: ' + k.catatan);
  if (mode === 'terhubung' && !lengkap(k.env)) throw new Gagal(409, 'Kunci akses ' + k.nama + ' belum lengkap di Vercel: ' + k.env.filter(e => !process.env[e]).join(', '));
  await q(`INSERT INTO konektor (kanal, mode, diubah_oleh, diubah) VALUES ($1,$2,$3,now())
    ON CONFLICT (kanal) DO UPDATE SET mode=$2, diubah_oleh=$3, diubah=now()`, [kanal, mode, user.nama]);
  return { kanal, mode };
}

// Kirim satu teks ke satu kanal. Tidak pernah melempar error: hasilnya selalu dicatat.
async function kirim(kanal, teks, opt) {
  opt = opt || {};
  const k = KELUAR[kanal]; if (!k) return { status: 'gagal', ket: 'kanal tidak dikenal' };
  const M = await modeSemua();
  if (!M[kanal] || M[kanal].mode !== 'terhubung') return { status: 'simulasi', ket: 'mode simulasi: tidak dikirim ke luar' };
  if (!ADAPTER[kanal] || !lengkap(k.env)) return { status: 'gagal', ket: 'kunci akses belum lengkap' };
  try { const ref = await ADAPTER[kanal](teks, opt); return { status: 'terkirim', ket: ref ? 'id ' + ref : 'terkirim' }; }
  catch (e) { return { status: 'gagal', ket: String(e.message || e).slice(0, 300) }; }
}

/* ---------- adapter ---------- */
async function ambil(url, init) {
  const r = await fetch(url, { ...init, signal: AbortSignal.timeout(12000) });
  const t = await r.text(); let j = {}; try { j = JSON.parse(t); } catch (e) { /* bukan JSON */ }
  if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + ((j.error && (j.error.message || j.error)) || j.detail || j.title || t).toString().slice(0, 200));
  return j;
}
const pct = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

// X API v2, OAuth 1.0a (kunci akun tidak kedaluwarsa). Body JSON tidak ikut ditandatangani.
async function kirimX(teks) {
  if ([...teks].length > 280) throw new Error('teks melebihi 280 karakter untuk X');
  const url = 'https://api.x.com/2/tweets', E = process.env;
  const o = { oauth_consumer_key: E.X_API_KEY, oauth_nonce: crypto.randomBytes(16).toString('hex'), oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)), oauth_token: E.X_ACCESS_TOKEN, oauth_version: '1.0' };
  const dasar = 'POST&' + pct(url) + '&' + pct(Object.keys(o).sort().map(k => pct(k) + '=' + pct(o[k])).join('&'));
  o.oauth_signature = crypto.createHmac('sha1', pct(E.X_API_SECRET) + '&' + pct(E.X_ACCESS_SECRET)).update(dasar).digest('base64');
  const auth = 'OAuth ' + Object.keys(o).sort().map(k => pct(k) + '="' + pct(o[k]) + '"').join(', ');
  const j = await ambil(url, { method: 'POST', headers: { Authorization: auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ text: teks }) });
  return j.data && j.data.id;
}
async function kirimFB(teks) {
  const E = process.env, b = new URLSearchParams({ message: teks, access_token: E.META_PAGE_TOKEN });
  const j = await ambil(`https://graph.facebook.com/${META_VER()}/${encodeURIComponent(E.META_PAGE_ID)}/feed`, { method: 'POST', body: b });
  return j.id;
}
async function kirimIG(teks, opt) {
  if (!opt.gambarUrl) throw new Error('Instagram wajib memakai gambar: unggah poster dulu');
  const E = process.env, base = `https://graph.facebook.com/${META_VER()}/${encodeURIComponent(E.IG_USER_ID)}`;
  const c = await ambil(base + '/media', { method: 'POST', body: new URLSearchParams({ image_url: opt.gambarUrl, caption: teks, access_token: E.META_PAGE_TOKEN }) });
  const j = await ambil(base + '/media_publish', { method: 'POST', body: new URLSearchParams({ creation_id: c.id, access_token: E.META_PAGE_TOKEN }) });
  return j.id;
}
async function kirimTH(teks) {
  if ([...teks].length > 500) throw new Error('teks melebihi 500 karakter untuk Threads');
  const E = process.env, base = `https://graph.threads.net/v1.0/${encodeURIComponent(E.THREADS_USER_ID)}`;
  const c = await ambil(base + '/threads', { method: 'POST', body: new URLSearchParams({ media_type: 'TEXT', text: teks, access_token: E.THREADS_TOKEN }) });
  const j = await ambil(base + '/threads_publish', { method: 'POST', body: new URLSearchParams({ creation_id: c.id, access_token: E.THREADS_TOKEN }) });
  return j.id;
}

// Aplikasi pelanggan: satu permintaan berisi notifikasi bertarget, kartu beranda, dan halaman detail.
async function kirimAPP(teks, opt) {
  const E = process.env, k = opt.konten || {};
  if ([...teks].length > 160) throw new Error('teks notifikasi aplikasi melebihi 160 karakter');
  const j = await ambil(E.APP_API_URL, { method: 'POST', headers: { Authorization: 'Bearer ' + E.APP_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: k.nomor || null, jenis: 'info_lalu_lintas', judul: k.judul || '', notifikasi: teks,
      kartuBeranda: { judul: k.judul || '', teks: k.teks || teks, tampilSampai: 'ditutup' }, detail: { teks: k.teks || teks },
      sasaran: k.sasaran || null }) });
  return j.id || j.ref || null;
}

/* ---------- tanda tangan webhook masuk ---------- */
function cocokHmac(rahasia, mentah, tanda, awalan) {
  if (!rahasia || !mentah || !tanda) return false;
  const harap = Buffer.from((awalan || '') + crypto.createHmac('sha256', rahasia).update(mentah).digest('hex'));
  const dapat = Buffer.from(String(tanda));
  return harap.length === dapat.length && crypto.timingSafeEqual(harap, dapat);
}

module.exports = { KELUAR, MASUK, daftar, ubah, kirim, cocokHmac };
