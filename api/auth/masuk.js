// POST /api/auth/masuk {email, sandi} -> sesi (cookie HttpOnly). Maks 10 percobaan gagal per 15 menit per email dan per IP.
const pg = require('../../lib/pg');
const auth = require('../../lib/auth');
const { body, handler, Gagal, ip } = require('../../lib/http');
const SANDI_PALSU = auth.hashSandi('sandi-palsu-untuk-menyamakan-waktu');
module.exports = handler(['POST'], async (req, res, ctx) => {
  const b = body(req), email = String(b.email || '').trim().toLowerCase(), sandi = String(b.sandi || '');
  if (!email || !sandi) throw new Gagal(400, 'email dan kata sandi wajib diisi');
  const kunci = ['e:' + email, 'i:' + (ip(req) || '-')];
  const { rows: hit } = await pg.q("SELECT count(*)::int AS n FROM percobaan_masuk WHERE kunci = ANY($1) AND waktu > now() - interval '15 minutes'", [kunci]);
  if (hit[0].n >= 10) throw new Gagal(429, 'terlalu banyak percobaan, coba lagi 15 menit lagi');
  const { rows } = await pg.q('SELECT id, nama, peran, sandi, aktif FROM pengguna WHERE email = $1', [email]);
  const u = rows[0], benar = auth.cocokSandi(sandi, u ? u.sandi : SANDI_PALSU);
  if (!u || !benar || !u.aktif) {
    await pg.q('INSERT INTO percobaan_masuk (kunci) VALUES ($1),($2)', kunci);
    await pg.q("DELETE FROM percobaan_masuk WHERE waktu < now() - interval '1 day'");
    await ctx.audit('auth.masuk_gagal', email, u && benar && !u.aktif ? 'akun nonaktif' : 'email atau sandi salah');
    throw new Gagal(401, u && benar && !u.aktif ? 'akun Anda dinonaktifkan, hubungi admin' : 'email atau kata sandi salah');
  }
  await pg.q('DELETE FROM percobaan_masuk WHERE kunci = $1', [kunci[0]]);
  await auth.buatSesi(res, Number(u.id));
  await pg.q('INSERT INTO audit (pengguna_id,nama,peran,aksi,objek,ip) VALUES ($1,$2,$3,$4,$5,$6)', [u.id, u.nama, u.peran, 'auth.masuk', email, ip(req)]);
  const { rows: p } = await pg.q('SELECT id, email, nama, unit, peran FROM pengguna WHERE id = $1', [u.id]);
  return { pengguna: { ...p[0], id: Number(p[0].id), hak: auth.HAK[p[0].peran] || [] } };
}, { login: false });
