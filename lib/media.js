// Fase 3: penyimpanan poster dan lampiran kecil (gambar ≤ 2 MB) di Postgres.
// Gambar hanya bisa dibuka petugas yang masuk, atau lewat tautan bertanda tangan yang berlaku 1 jam
// (dipakai Instagram untuk mengambil gambar saat konten diterbitkan).
const crypto = require('crypto');
const { q } = require('./pg');
const { Gagal } = require('./gagal');

const MAKS = 2 * 1024 * 1024;
const JENIS = { 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/jpeg': [0xff, 0xd8, 0xff], 'image/webp': [0x52, 0x49, 0x46, 0x46] };
const rahasia = () => process.env.ICC_MEDIA_SECRET || process.env.ICC_KODE_SETUP || '';

async function simpan(b, user) {
  const jenis = String(b.jenis || '');
  if (!JENIS[jenis]) throw new Gagal(400, 'hanya gambar PNG, JPEG atau WebP');
  const data = Buffer.from(String(b.data || '').replace(/^data:[^,]*,/, ''), 'base64');
  if (!data.length) throw new Gagal(400, 'gambar kosong');
  if (data.length > MAKS) throw new Gagal(413, 'gambar lebih dari 2 MB');
  if (!JENIS[jenis].every((x, i) => data[i] === x)) throw new Gagal(400, 'isi berkas tidak sesuai jenis gambar');
  const id = crypto.randomBytes(12).toString('hex');
  const nama = String(b.nama || 'gambar').replace(/[^\w .-]/g, '').slice(0, 80) || 'gambar';
  await q('INSERT INTO media (id,nama,jenis,ukuran,data,oleh) VALUES ($1,$2,$3,$4,$5,$6)', [id, nama, jenis, data.length, data, user.nama]);
  return { id, nama, jenis, ukuran: data.length };
}

async function ambil(id) {
  if (!/^[0-9a-f]{24}$/.test(String(id))) return null;
  const { rows } = await q('SELECT id,nama,jenis,ukuran,data FROM media WHERE id=$1', [id]);
  return rows[0] || null;
}

const tanda = (id, exp) => crypto.createHmac('sha256', rahasia()).update(id + '.' + exp).digest('hex');
function tautan(base, id) {
  if (!rahasia()) return null;
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return `${base}/api/media/${id}?e=${exp}&s=${tanda(id, exp)}`;
}
function tautanSah(id, exp, s) {
  if (!rahasia() || !/^\d+$/.test(String(exp)) || +exp < Date.now() / 1000) return false;
  const a = Buffer.from(tanda(id, exp)), b = Buffer.from(String(s || ''));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { simpan, ambil, tautan, tautanSah };
