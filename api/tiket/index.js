// GET  /api/tiket?status=aktif|selesai&ruas=&unit=&kanal=   -> daftar tiket
// POST /api/tiket {kanal, pelapor, isi, kategori, ruas, utas?, nomor?}  -> buat tiket (nomor dibuat server bila kosong)
const T = require('../../lib/tiket');
const { body, oleh, handler } = require('../../lib/http');
module.exports = handler(['GET', 'POST'], async (req) => {
  if (req.method === 'GET') return { tiket: await T.daftar(req.query || {}) };
  const r = await T.buat(body(req), oleh(req));
  return { ...r, __status: r.baru ? 201 : 200 };
});
