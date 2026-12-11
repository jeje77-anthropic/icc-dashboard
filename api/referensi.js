// GET /api/referensi                     -> daftar ruas resmi, ruas konstruksi, anak usaha pendukung, aturan disposisi
// GET /api/referensi?ruas=JORR&kategori=Perangkat%20CCTV -> saran tujuan disposisi
const T = require('../lib/tiket');
const { handler } = require('../lib/http');
module.exports = handler(['GET'], async (req, res) => {
  const q = req.query || {};
  if (q.ruas || q.kategori) return { saran: T.saran(q.ruas, q.kategori) };
  const R = T.REF;
  return { sumber: R.src, ruas: R.ops, konstruksi: R.kon, anakUsaha: R.ent, aturan: R.route.map(([pola, k, alasan, utama]) => ({ pola, ke: k, alasan, utama: !!utama })), kanal: T.KANAL, tahap: T.TAHAP, eskalasi: T.ESKALASI };
}, { login: false });
