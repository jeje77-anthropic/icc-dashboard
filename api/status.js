// GET /api/status -> cek backend dan database (publik). login:true berarti dashboard web memakai login.
const pg = require('../lib/pg');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!pg.siap()) return res.status(503).json({ ok: false, database: 'belum tersambung' });
  try { const t0 = Date.now(); await pg.q('SELECT 1'); return res.json({ ok: true, database: 'tersambung', login: true, ms: Date.now() - t0 }); }
  catch (e) { console.error(e); return res.status(503).json({ ok: false, database: 'tidak terjangkau' }); }
};
