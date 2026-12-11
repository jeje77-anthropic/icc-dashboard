// GET  /api/konten[?status=menunggu|selesai]      daftar konten (hak lihat)
// POST /api/konten {judul,tingkat,teks,kanal[],perKanal?,lampiran?,olehAI?,ajukan?}
// GET  /api/konten/KT-xxxx                         satu konten
// POST /api/konten/KT-xxxx/aksi {aksi: ajukan|ubah|setujui|tolak|revisi|eskalasi, catatan?, teks?}
const K = require('../konten');
const { body, handler, ip, Gagal } = require('../http');
const base = req => 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
exports.daftar = handler(['GET', 'POST'], async (req, res, ctx) => {
  if (req.method === 'GET') return { konten: await K.daftar(req.query || {}) };
  return await K.buat(body(req), { user: ctx.user, ip: ip(req) });
}, { hak: 'lihat' });
exports.satu = handler(['GET'], async req => {
  const k = await K.satu(String(req.query.nomor || '')); if (!k) throw new Gagal(404, 'konten tidak ditemukan');
  return { konten: k };
}, { hak: 'lihat' });
exports.aksi = handler(['POST'], async (req, res, ctx) => {
  const b = body(req);
  return await K.aksi(String(req.query.nomor || ''), String(b.aksi || ''), b, { user: ctx.user, ip: ip(req), base: base(req) });
}, { hak: 'lihat' });
