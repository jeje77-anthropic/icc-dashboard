// GET  /api/pengguna -> daftar pengguna
// POST /api/pengguna {email, nama, unit, peran, sandi} -> tambah pengguna (sandi awal dibuat admin, sampaikan langsung ke orangnya)
const pg = require('../../lib/pg');
const auth = require('../../lib/auth');
const { body, handler, Gagal } = require('../../lib/http');
const { cekPengguna } = require('../../lib/pengguna');
module.exports = handler(['GET', 'POST'], async (req, res, ctx) => {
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
}, { hak: 'kelola_pengguna' });
