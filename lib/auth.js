// Login, sesi, peran dan hak akses.
const crypto = require('crypto');
const { q } = require('./pg');

const PERAN = ['Admin Sistem', 'Pimpinan CC', 'Supervisor / Approver', 'Petugas CC', 'Petugas TCC', 'Unit / Anak usaha'];
// Hak per peran (sama dengan Pengaturan → Peran & hak akses). Admin Sistem memegang semua hak.
const HAK = {
  'Admin Sistem': ['lihat', 'input_kejadian', 'balas', 'setujui_rutin', 'setujui_penting', 'setujui_kritis', 'disposisi', 'ubah_agen', 'kelola_pengguna', 'lihat_audit'],
  'Pimpinan CC': ['lihat', 'setujui_rutin', 'setujui_penting', 'setujui_kritis', 'disposisi', 'ubah_agen', 'lihat_audit'],
  'Supervisor / Approver': ['lihat', 'balas', 'setujui_rutin', 'setujui_penting', 'setujui_kritis', 'disposisi', 'lihat_audit'],
  'Petugas CC': ['lihat', 'balas', 'disposisi'],
  'Petugas TCC': ['lihat', 'input_kejadian'],
  'Unit / Anak usaha': ['lihat', 'laporan_unit'],
};
const COOKIE = 'icc_sesi', UMUR_JAM = 12;

/* ---------- kata sandi (scrypt) ---------- */
function hashSandi(sandi) {
  const salt = crypto.randomBytes(16);
  const h = crypto.scryptSync(sandi, salt, 64, { N: 16384, r: 8, p: 1 });
  return 'scrypt$16384$' + salt.toString('base64') + '$' + h.toString('base64');
}
function cocokSandi(sandi, simpan) {
  const [alg, n, s, h] = String(simpan || '').split('$');
  if (alg !== 'scrypt') return false;
  const a = crypto.scryptSync(sandi, Buffer.from(s, 'base64'), 64, { N: +n, r: 8, p: 1 }), b = Buffer.from(h, 'base64');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function sandiCukup(s) { return typeof s === 'string' && s.length >= 10 && s.length <= 200; }
function samaAman(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

/* ---------- sesi ---------- */
const hashToken = t => crypto.createHash('sha256').update(t).digest('hex');
function bacaCookie(req) {
  const c = req.headers.cookie || '';
  const m = c.split(/;\s*/).find(x => x.startsWith(COOKIE + '='));
  return m ? decodeURIComponent(m.slice(COOKIE.length + 1)) : null;
}
function setCookie(res, token, umurDetik) {
  res.setHeader('Set-Cookie', `${COOKIE}=${token ? encodeURIComponent(token) : ''}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${umurDetik}`);
}
async function buatSesi(res, penggunaId) {
  const token = crypto.randomBytes(32).toString('base64url');
  await q('INSERT INTO sesi (token_hash, pengguna_id, kedaluwarsa) VALUES ($1,$2, now() + make_interval(hours => $3))', [hashToken(token), penggunaId, UMUR_JAM]);
  await q('UPDATE pengguna SET masuk_akhir = now() WHERE id = $1', [penggunaId]);
  await q('DELETE FROM sesi WHERE kedaluwarsa < now()');
  setCookie(res, token, UMUR_JAM * 3600);
}
async function hapusSesi(req, res) {
  const t = bacaCookie(req);
  if (t) await q('DELETE FROM sesi WHERE token_hash = $1', [hashToken(t)]);
  setCookie(res, '', 0);
}
async function penggunaDari(req) {
  const t = bacaCookie(req);
  if (!t) return null;
  const { rows } = await q(`SELECT p.id, p.email, p.nama, p.unit, p.peran FROM sesi s JOIN pengguna p ON p.id = s.pengguna_id
    WHERE s.token_hash = $1 AND s.kedaluwarsa > now() AND p.aktif`, [hashToken(t)]);
  if (!rows[0]) return null;
  const u = rows[0]; u.id = Number(u.id); u.hak = HAK[u.peran] || [];
  return u;
}
const punya = (u, hak) => Boolean(u && u.hak.includes(hak));
const publik = u => u && { id: u.id, email: u.email, nama: u.nama, unit: u.unit, peran: u.peran, hak: u.hak };

module.exports = { PERAN, HAK, hashSandi, cocokSandi, sandiCukup, samaAman, buatSesi, hapusSesi, penggunaDari, punya, publik };
