// Database riwayat dashboard (Upstash Redis lewat REST). Dipakai bersama oleh semua petugas.
// GET  /api/riwayat[?since=ver]  -> {ok, ver, cv:{id:json}, ad:{id:json}} atau {ok, same:true}
// POST /api/riwayat {cv:{id:json}, ad:{id:json}} -> {ok, ver}
// DELETE /api/riwayat -> hapus semua riwayat demo
const auth = require('../auth');
const pg = require('../pg');
const URL_ = process.env.KV_REST_API_URL, TOKEN = process.env.KV_REST_API_TOKEN;
const ID = /^[A-Z]{2}-[A-Z0-9-]{1,24}$/, MAX = 400000;
async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  const out = await r.json();
  out.forEach(x => { if (x && x.error) throw new Error(x.error); });
  return out.map(x => x.result);
}
const toObj = a => { const o = {}; for (let i = 0; a && i < a.length; i += 2) o[a[i]] = a[i + 1]; return o; };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(500).json({ ok: false, error: 'database belum tersambung' });
  try {
    // hanya petugas yang sudah masuk; hapus riwayat demo hanya untuk admin
    // Tanpa Postgres tidak ada login, jadi riwayat bersama ditutup. Deploy demo tanpa database bisa membukanya
    // secara sadar dengan ICC_RIWAYAT_TERBUKA=1 (baca/tulis saja, hapus tetap ditolak).
    if (!pg.siap()) {
      if (process.env.ICC_RIWAYAT_TERBUKA !== '1') return res.status(503).json({ ok: false, demo: true, error: 'riwayat bersama butuh login (database belum tersambung)' });
      if (req.method === 'DELETE') return res.status(403).json({ ok: false, error: 'hapus riwayat butuh login Admin Sistem' });
    }
    const u = pg.siap() ? await auth.penggunaDari(req) : null;
    if (pg.siap() && !u) return res.status(401).json({ ok: false, error: 'silakan masuk dulu' });
    if (req.method !== 'GET' && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return res.status(403).json({ ok: false, error: 'asal permintaan tidak diizinkan' });
    if (req.method === 'DELETE' && u && !auth.punya(u, 'kelola_pengguna')) return res.status(403).json({ ok: false, error: 'hanya Admin Sistem yang bisa menghapus riwayat demo' });
    if (req.method === 'GET') {
      const since = req.query && req.query.since;
      const [ver] = await redis([['GET', 'icc:ver']]);
      const v = String(ver || 0);
      if (since !== undefined && since === v) return res.json({ ok: true, same: true, ver: v });
      const [, cv, ad] = await redis([['GET', 'icc:ver'], ['HGETALL', 'icc:cv'], ['HGETALL', 'icc:ad']]);
      return res.json({ ok: true, ver: v, cv: toObj(cv), ad: toObj(ad) });
    }
    if (req.method === 'POST') {
      const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      if (JSON.stringify(b).length > MAX) return res.status(413).json({ ok: false, error: 'data terlalu besar' });
      const cmds = [];
      for (const k of ['cv', 'ad']) {
        const m = b[k] || {}, args = [];
        for (const [id, j] of Object.entries(m)) {
          if (!ID.test(id) || typeof j !== 'string') return res.status(400).json({ ok: false, error: 'id tidak valid' });
          JSON.parse(j); args.push(id, j);
        }
        if (args.length) cmds.push(['HSET', 'icc:' + k, ...args]);
      }
      cmds.push(['INCR', 'icc:ver']);
      const out = await redis(cmds);
      return res.json({ ok: true, ver: String(out[out.length - 1]) });
    }
    if (req.method === 'DELETE') {
      const out = await redis([['DEL', 'icc:cv', 'icc:ad'], ['INCR', 'icc:ver']]);
      return res.json({ ok: true, ver: String(out[1]) });
    }
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ ok: false });
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'database error' });
  }
};
