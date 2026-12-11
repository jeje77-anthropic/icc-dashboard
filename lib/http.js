// Bantuan untuk endpoint API: CORS satu domain, body JSON, dan format error yang seragam.
const { Gagal } = require('./tiket');
const { siap } = require('./db');

function body(req) {
  if (req.body == null || req.body === '') return {};
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { throw new Gagal(400, 'body bukan JSON yang valid'); } }
  return req.body;
}
function oleh(req) { return String(req.headers['x-petugas'] || '').slice(0, 60) || 'Petugas'; }
function handler(methods, fn) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (!methods.includes(req.method)) { res.setHeader('Allow', methods.join(', ')); return res.status(405).json({ ok: false, error: 'metode tidak didukung' }); }
    if (!siap()) return res.status(503).json({ ok: false, error: 'database belum tersambung' });
    try { const out = await fn(req, res); if (!res.writableEnded) res.status(out && out.__status || 200).json({ ok: true, ...out, __status: undefined }); }
    catch (e) {
      if (e instanceof Gagal) return res.status(e.kode).json({ ok: false, error: e.message });
      console.error(e); return res.status(500).json({ ok: false, error: 'kesalahan server' });
    }
  };
}
module.exports = { body, oleh, handler, Gagal };
