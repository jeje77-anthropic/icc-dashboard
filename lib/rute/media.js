// POST /api/media {nama, jenis: image/png|image/jpeg|image/webp, data: base64}  (≤ 2 MB)
// GET  /api/media/<id>   untuk petugas yang masuk, atau lewat tautan bertanda tangan (?e=&s=)
const M = require('../media');
const auth = require('../auth');
const pg = require('../pg');
const { body, handler, Gagal } = require('../http');
exports.unggah = handler(['POST'], async (req, res, ctx) => {
  if (!['balas', 'input_kejadian', 'disposisi', 'setujui_rutin'].some(h => auth.punya(ctx.user, h))) throw new Gagal(403, 'peran Anda tidak bisa mengunggah gambar');
  return { media: await M.simpan(body(req), ctx.user), __status: 201 };
}, { hak: 'lihat' });
exports.ambil = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'metode tidak didukung' });
  if (!pg.siap()) return res.status(503).json({ ok: false, error: 'database belum tersambung' });
  try {
    const id = String(req.query.id || ''), qy = req.query || {};
    const sah = M.tautanSah(id, qy.e, qy.s) || !!(await auth.penggunaDari(req));
    if (!sah) return res.status(401).json({ ok: false, error: 'silakan masuk dulu' });
    const m = await M.ambil(id); if (!m) return res.status(404).json({ ok: false, error: 'gambar tidak ditemukan' });
    res.setHeader('Content-Type', m.jenis); res.setHeader('Cache-Control', 'private, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Security-Policy', "default-src 'none'");
    res.status(200); return res.end(m.data);
  } catch (e) { console.error(e); return res.status(500).json({ ok: false, error: 'kesalahan server' }); }
};
