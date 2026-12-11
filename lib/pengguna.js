// Validasi data pengguna.
const auth = require('./auth');
const { Gagal } = require('./gagal');
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
function cekPengguna(b, baru) {
  const o = {};
  if (baru || b.email != null) { o.email = String(b.email || '').trim().toLowerCase(); if (!EMAIL.test(o.email)) throw new Gagal(400, 'email tidak valid'); }
  if (baru || b.nama != null) { o.nama = String(b.nama || '').trim(); if (o.nama.length < 2 || o.nama.length > 80) throw new Gagal(400, 'nama 2–80 karakter'); }
  if (baru || b.unit != null) { o.unit = String(b.unit || '').trim(); if (o.unit.length > 120) throw new Gagal(400, 'unit maks 120 karakter'); }
  if (baru || b.peran != null) { o.peran = String(b.peran || ''); if (!auth.PERAN.includes(o.peran)) throw new Gagal(400, 'peran tidak dikenal'); }
  if (o.peran === 'Unit / Anak usaha' && baru && !o.unit) throw new Gagal(400, 'pengguna unit wajib diisi nama unitnya');
  if (baru || b.sandi != null) { if (!auth.sandiCukup(b.sandi)) throw new Gagal(400, 'kata sandi 10–200 karakter'); }
  if (b.aktif != null) o.aktif = Boolean(b.aktif);
  return o;
}
module.exports = { cekPengguna };
