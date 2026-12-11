// GET /api/tiket/AD-xxxx  -> detail tiket lengkap (riwayat, disposisi, pesan, saran disposisi)
const T = require('../tiket');
const { handler, Gagal } = require('../http');
module.exports = handler(['GET'], async (req, res, ctx) => {
  const t = await T.muat(String(req.query.nomor || ''));
  if (!t || !T.bolehLihat(ctx.user, t)) throw new Gagal(404, 'tiket tidak ditemukan');
  return { tiket: t };
}, { hak: 'lihat' });
