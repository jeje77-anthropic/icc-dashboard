// GET /api/analitik[?hari=30]  ringkasan dari data nyata (tiket, konten, kiriman)
const A = require('../analitik');
const { handler } = require('../http');
module.exports = handler(['GET'], async req => A.ringkas(req.query || {}), { hak: 'lihat' });
