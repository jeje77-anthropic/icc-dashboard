// GET /api/lacak?nomor=AD-xxxx -> status tiket untuk pelapor (tanpa catatan internal)
const T = require('../lib/tiket');
const { handler, Gagal } = require('../lib/http');
module.exports = handler(['GET'], async (req, res) => {
  const t = await T.muat(String((req.query || {}).nomor || '').toUpperCase());
  if (!t) throw new Gagal(404, 'nomor tiket tidak ditemukan');
  return { lacak: T.lacakPublik(t) };
}, { login: false });
