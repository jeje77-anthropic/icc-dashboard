// GET /api/audit?n=100 -> jejak aksi terbaru (siapa, apa, kapan)
// GET /api/audit?jenis=kabar -> kabar ke pelapor yang tercatat (simulasi, belum terkirim ke kanal sungguhan)
const T = require('../lib/tiket');
const { handler } = require('../lib/http');
module.exports = handler(['GET'], async (req) => {
  const q = req.query || {};
  return q.jenis === 'kabar' ? { kabar: await T.outbox(q.n) } : { audit: await T.audit(q.n) };
});
