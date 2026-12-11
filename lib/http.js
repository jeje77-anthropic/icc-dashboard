// Bantuan untuk endpoint API: body JSON, login & hak akses, audit, dan format error yang seragam.
const { Gagal } = require('./gagal');
const pg = require('./pg');
const auth = require('./auth');

function body(req) {
  if (req.body == null || req.body === '') return {};
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { throw new Gagal(400, 'body bukan JSON yang valid'); } }
  return req.body;
}
// IP klien untuk rate limit login dan audit. x-vercel-forwarded-for diisi Vercel sendiri dan tetap benar walau ada
// proxy lain di depan Vercel (yang bisa menimpa x-forwarded-for); lalu x-real-ip, x-forwarded-for, alamat soket.
const ip = req => {
  const h = req.headers || {};
  for (const k of ['x-vercel-forwarded-for', 'x-real-ip', 'x-forwarded-for']) { const v = String(h[k] || '').split(',')[0].trim(); if (v) return v.slice(0, 64); }
  return (req.socket && req.socket.remoteAddress) || null;
};

async function audit(req, user, aksi, objek, ket) {
  await pg.q('INSERT INTO audit (pengguna_id, nama, peran, aksi, objek, ket, ip) VALUES ($1,$2,$3,$4,$5,$6,$7)',
    [user ? user.id : null, user ? user.nama : 'sistem', user ? user.peran : null, aksi, objek || null, ket == null ? null : String(ket).slice(0, 2000), ip(req)]);
}

// opt.login (default true): wajib masuk. opt.hak: hak yang wajib dimiliki.
function handler(methods, fn, opt) {
  opt = opt || {};
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!methods.includes(req.method)) { res.setHeader('Allow', methods.join(', ')); return res.status(405).json({ ok: false, error: 'metode tidak didukung' }); }
    // demo:true = backend ini memang belum dipasangi database (deploy demo), bukan server yang sedang error
    if (!pg.siap()) return res.status(503).json({ ok: false, demo: true, error: 'database belum tersambung' });
    try {
      // tolak permintaan tulis dari situs lain (CSRF)
      if (req.method !== 'GET' && req.headers.origin && req.headers.host && new URL(req.headers.origin).host !== req.headers.host) throw new Gagal(403, 'asal permintaan tidak diizinkan');
      const user = await auth.penggunaDari(req);
      if (opt.login !== false && !user) throw new Gagal(401, 'silakan masuk dulu');
      const h = typeof opt.hak === 'function' ? opt.hak(req) : opt.hak;
      if (h && !auth.punya(user, h)) throw new Gagal(403, 'peran Anda tidak punya hak untuk ini');
      const out = await fn(req, res, { user, audit: (aksi, objek, ket) => audit(req, user, aksi, objek, ket) });
      if (!res.writableEnded) { const st = (out && out.__status) || 200; if (out) delete out.__status; res.status(st).json({ ok: true, ...out }); }
    } catch (e) {
      if (e instanceof Gagal) return res.status(e.kode).json({ ok: false, error: e.message });
      console.error(e); return res.status(500).json({ ok: false, error: 'kesalahan server' });
    }
  };
}
module.exports = { body, handler, Gagal, ip };
