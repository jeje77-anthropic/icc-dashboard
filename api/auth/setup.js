// POST /api/auth/setup {kode, nama, email, sandi} -> buat Admin Sistem pertama. Hanya bisa sekali (saat belum ada pengguna),
// dan kode harus sama dengan variabel ICC_KODE_SETUP yang diisi pemilik proyek di Vercel.
const pg = require('../../lib/pg');
const auth = require('../../lib/auth');
const { body, handler, Gagal } = require('../../lib/http');
const { cekPengguna } = require('../../lib/pengguna');
module.exports = handler(['POST'], async (req, res, ctx) => {
  const b = body(req), kode = process.env.ICC_KODE_SETUP;
  if (!kode || kode.length < 12) throw new Gagal(503, 'kode setup belum diatur di server');
  if (!auth.samaAman(String(b.kode || ''), kode)) { await ctx.audit('auth.setup_gagal', null, 'kode setup salah'); throw new Gagal(403, 'kode setup salah'); }
  const { rows: ada } = await pg.q('SELECT count(*)::int AS n FROM pengguna');
  if (ada[0].n > 0) throw new Gagal(409, 'admin pertama sudah dibuat, silakan masuk');
  const d = cekPengguna({ ...b, peran: 'Admin Sistem' }, true);
  const c = await pg.klien();
  try {
    await c.query('BEGIN'); await c.query('LOCK TABLE pengguna IN EXCLUSIVE MODE');
    const { rows } = await c.query('SELECT count(*)::int AS n FROM pengguna');
    if (rows[0].n > 0) throw new Gagal(409, 'admin pertama sudah dibuat, silakan masuk');
    const r = await c.query('INSERT INTO pengguna (email,nama,unit,peran,sandi) VALUES ($1,$2,$3,$4,$5) RETURNING id', [d.email, d.nama, d.unit, d.peran, auth.hashSandi(b.sandi)]);
    await c.query('COMMIT');
    await auth.buatSesi(res, Number(r.rows[0].id));
    await pg.q('INSERT INTO audit (pengguna_id,nama,peran,aksi,objek) VALUES ($1,$2,$3,$4,$5)', [r.rows[0].id, d.nama, d.peran, 'auth.setup', d.email]);
    return { pengguna: { id: Number(r.rows[0].id), email: d.email, nama: d.nama, unit: d.unit, peran: d.peran, hak: auth.HAK[d.peran] } };
  } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
  finally { c.release(); }
}, { login: false });
