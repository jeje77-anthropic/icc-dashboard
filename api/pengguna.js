// GET /api/pengguna (daftar), POST /api/pengguna (tambah), PATCH /api/pengguna?id=123 (ubah). Hanya Admin Sistem (hak kelola_pengguna).
// Admin aktif terakhir tidak bisa dinonaktifkan atau diturunkan. Ganti peran, nonaktif atau reset sandi mengeluarkan sesi orang itu.
const pg = require('../lib/pg');
const auth = require('../lib/auth');
const { body, handler, Gagal } = require('../lib/http');
const { cekPengguna } = require('../lib/pengguna');
async function daftarTambah(req, res, ctx) {
  if (req.method === 'GET') {
    const { rows } = await pg.q('SELECT id, email, nama, unit, peran, aktif, dibuat, masuk_akhir FROM pengguna ORDER BY aktif DESC, nama');
    return { pengguna: rows.map(r => ({ ...r, id: Number(r.id) })) };
  }
  const b = body(req), d = cekPengguna(b, true);
  try {
    const { rows } = await pg.q('INSERT INTO pengguna (email,nama,unit,peran,sandi) VALUES ($1,$2,$3,$4,$5) RETURNING id', [d.email, d.nama, d.unit, d.peran, auth.hashSandi(b.sandi)]);
    await ctx.audit('pengguna.tambah', d.email, d.peran + (d.unit ? ' · ' + d.unit : ''));
    return { id: Number(rows[0].id), __status: 201 };
  } catch (e) { if (e.code === '23505') throw new Gagal(409, 'email sudah terdaftar'); throw e; }
}
async function ubah(req, res, ctx) {
  const id = Number(req.query.id); if (!Number.isInteger(id) || id < 1) throw new Gagal(400, 'id tidak valid');
  const b = body(req); delete b.email;
  const d = cekPengguna(b, false);
  const c = await pg.klien();
  try {
    await c.query('BEGIN'); await c.query('LOCK TABLE pengguna IN SHARE ROW EXCLUSIVE MODE');
    const { rows } = await c.query('SELECT * FROM pengguna WHERE id = $1', [id]);
    const lama = rows[0]; if (!lama) throw new Gagal(404, 'pengguna tidak ditemukan');
    const turunAdmin = lama.peran === 'Admin Sistem' && lama.aktif && ((d.peran && d.peran !== 'Admin Sistem') || d.aktif === false);
    if (turunAdmin) {
      const { rows: n } = await c.query("SELECT count(*)::int AS n FROM pengguna WHERE peran = 'Admin Sistem' AND aktif");
      if (n[0].n <= 1) throw new Gagal(409, 'harus ada minimal satu Admin Sistem yang aktif');
    }
    const set = [], val = [], ket = [];
    for (const k of ['nama', 'unit', 'peran', 'aktif']) if (d[k] !== undefined && d[k] !== lama[k]) { val.push(d[k]); set.push(`${k} = $${val.length}`); ket.push(k + ': ' + lama[k] + ' → ' + d[k]); }
    if (b.sandi != null) { val.push(auth.hashSandi(b.sandi)); set.push(`sandi = $${val.length}`); ket.push('kata sandi direset'); }
    if (!set.length) { await c.query('ROLLBACK'); return { berubah: false }; }
    val.push(id); await c.query(`UPDATE pengguna SET ${set.join(', ')} WHERE id = $${val.length}`, val);
    // ganti peran, nonaktif atau reset sandi: keluarkan sesi lama orang itu
    if (d.peran || d.aktif === false || b.sandi != null) await c.query('DELETE FROM sesi WHERE pengguna_id = $1', [id]);
    await c.query('COMMIT');
    await ctx.audit('pengguna.ubah', lama.email, ket.join('; '));
    return { berubah: true };
  } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
  finally { c.release(); }
}
module.exports = handler(['GET', 'POST', 'PATCH'], (req, res, ctx) => req.method === 'PATCH' ? ubah(req, res, ctx) : daftarTambah(req, res, ctx), { hak: 'kelola_pengguna' });
