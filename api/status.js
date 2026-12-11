// GET /api/status -> cek backend dan database
const { siap, redis } = require('../lib/db');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!siap()) return res.status(503).json({ ok: false, database: 'belum tersambung' });
  try { const t0 = Date.now(); await redis([['PING']]); return res.json({ ok: true, database: 'tersambung', ms: Date.now() - t0 }); }
  catch (e) { return res.status(503).json({ ok: false, database: 'tidak terjangkau' }); }
};
