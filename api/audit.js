// GET /api/audit?n=100 -> jejak aksi terbaru (siapa, peran, apa, kapan) dari tabel audit yang tidak bisa diubah
// GET /api/audit?jenis=kabar -> kabar ke pelapor yang tercatat (simulasi, belum terkirim ke kanal sungguhan)
const T = require('../lib/tiket');
const { handler } = require('../lib/http');
module.exports = handler(['GET'], async (req) => {
  const q = req.query || {};
  return q.jenis === 'kabar' ? { kabar: await T.outbox(q.n) } : { audit: await T.audit(q.n) };
}, { hak: 'lihat_audit' });
