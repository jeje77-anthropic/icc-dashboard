// GET   /api/konektor               status semua kanal (hak lihat)
// PATCH /api/konektor?kanal=X {mode: simulasi|terhubung}   hanya Admin Sistem
const kon = require('../konektor');
const auth = require('../auth');
const { body, handler, Gagal } = require('../http');
module.exports = handler(['GET', 'PATCH'], async (req, res, ctx) => {
  if (req.method === 'GET') return await kon.daftar();
  if (!auth.punya(ctx.user, 'kelola_pengguna')) throw new Gagal(403, 'hanya Admin Sistem yang bisa menghubungkan kanal');
  const kanal = String(req.query.kanal || '').toUpperCase(), mode = String(body(req).mode || '');
  const r = await kon.ubah(kanal, mode, ctx.user);
  await ctx.audit('konektor.ubah', kanal, 'mode → ' + mode);
  return r;
}, { hak: 'lihat' });
