// GET /api/tiket/AD-xxxx  -> detail tiket lengkap (riwayat, disposisi, pesan, saran disposisi)
const T = require('../../../lib/tiket');
const { handler, Gagal } = require('../../../lib/http');
module.exports = handler(['GET'], async (req) => {
  const t = await T.muat(String(req.query.nomor || ''));
  if (!t) throw new Gagal(404, 'tiket tidak ditemukan');
  return { tiket: t };
});
