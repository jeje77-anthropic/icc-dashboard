// /api/auth/status (GET), /api/auth/setup, /api/auth/masuk, /api/auth/keluar (POST). Satu fungsi supaya muat di batas paket Vercel.
const pg = require('../pg');
const auth = require('../auth');
const { body, handler, Gagal, ip } = require('../http');
const { cekPengguna } = require('../pengguna');
const crypto = require('crypto');
// Masuk langsung tanpa email/kata sandi: aktif kecuali ICC_MASUK_LANGSUNG=0 di Vercel.
const LANGSUNG = () => process.env.ICC_MASUK_LANGSUNG !== '0';
const AKUN_LANGSUNG = 'petugas@icc.local';
const SANDI_PALSU = auth.hashSandi('sandi-palsu-untuk-menyamakan-waktu');

async function status(req, res, ctx) {
  const { rows } = await pg.q('SELECT count(*)::int AS n FROM pengguna');
  return { langsung: LANGSUNG(), perluSetup: !LANGSUNG() && rows[0].n === 0, pengguna: auth.publik(ctx.user), peran: auth.PERAN, hakPeran: auth.HAK };
}
async function setup(req, res, ctx) {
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
}
async function masuk(req, res, ctx) {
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
}
async function langsung(req, res, ctx) {
  if (!LANGSUNG()) throw new Gagal(403, 'masuk langsung dimatikan, gunakan email dan kata sandi');
  let { rows } = await pg.q('SELECT id FROM pengguna WHERE email = $1', [AKUN_LANGSUNG]);
  if (!rows[0]) {
    await pg.q("INSERT INTO pengguna (email,nama,unit,peran,sandi) VALUES ($1,'Petugas ICC','Corporate Communication','Admin Sistem',$2) ON CONFLICT (email) DO NOTHING",
      [AKUN_LANGSUNG, auth.hashSandi(crypto.randomBytes(24).toString('hex'))]);
    ({ rows } = await pg.q('SELECT id FROM pengguna WHERE email = $1', [AKUN_LANGSUNG]));
  }
  const id = Number(rows[0].id);
  await auth.buatSesi(res, id);
  const { rows: p } = await pg.q('SELECT id, email, nama, unit, peran FROM pengguna WHERE id = $1', [id]);
  await pg.q('INSERT INTO audit (pengguna_id,nama,peran,aksi,objek,ip) VALUES ($1,$2,$3,$4,$5,$6)', [id, p[0].nama, p[0].peran, 'auth.masuk_langsung', AKUN_LANGSUNG, ip(req)]);
  return { pengguna: { ...p[0], id, hak: auth.HAK[p[0].peran] || [] } };
}
async function keluar(req, res, ctx) {
  if (ctx.user) await ctx.audit('auth.keluar', ctx.user.email);
  await auth.hapusSesi(req, res);
  return {};
}
const AKSI = { status: ['GET', status], setup: ['POST', setup], masuk: ['POST', masuk], langsung: ['POST', langsung], keluar: ['POST', keluar] };
module.exports = handler(['GET', 'POST'], async (req, res, ctx) => {
  const a = AKSI[String(req.query.aksi || '')];
  if (!a) throw new Gagal(404, 'tidak ditemukan');
  if (req.method !== a[0]) throw new Gagal(405, 'metode tidak didukung');
  return a[1](req, res, ctx);
}, { login: false });
