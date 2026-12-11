// GET /api/lacak?nomor=AD-xxxx&kode=XXXXXX -> status tiket untuk pelapor (tanpa catatan internal)
// Nomor tiket berurutan dan mudah ditebak, jadi wajib disertai kode lacak 6 karakter yang diberikan petugas ke pelapor
// (kolom kodeLacak di detail tiket). Nomor salah dan kode salah dijawab sama persis supaya tidak bisa ditebak satu per satu.
const T = require('../tiket');
const { handler, Gagal } = require('../http');
module.exports = handler(['GET'], async (req, res) => {
  const q = req.query || {};
  const t = await T.muat(String(q.nomor || '').toUpperCase());
  if (!t || !T.kodeSah(t, q.kode)) throw new Gagal(404, 'nomor tiket atau kode lacak tidak cocok');
  return { lacak: T.lacakPublik(t) };
}, { login: false });
