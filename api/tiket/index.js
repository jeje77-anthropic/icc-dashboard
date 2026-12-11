// GET  /api/tiket?status=aktif|selesai&ruas=&unit=&kanal=   -> daftar tiket (pengguna unit hanya melihat tiket untuk unitnya)
// POST /api/tiket {kanal, pelapor, isi, kategori, ruas, utas?, nomor?}  -> buat tiket (nomor dibuat server bila kosong)
const T = require('../../lib/tiket');
const { body, handler, ip } = require('../../lib/http');
module.exports = handler(['GET', 'POST'], async (req, res, ctx) => {
  if (req.method === 'GET') return { tiket: await T.daftar(req.query || {}, ctx.user) };
  const r = await T.buat(body(req), { user: ctx.user, ip: ip(req) });
  return { ...r, __status: r.baru ? 201 : 200 };
}, { hak: 'lihat' });
