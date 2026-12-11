// POST /api/agen/draf {kejadian:{jenis,ruas,km,arah,lajur,jam,dampak,saran,korban}, kanal:[]}
//      -> draf per kanal + hasil verifikasi + catatan penantang. Tidak pernah menerbitkan.
// GET  /api/agen/jejak[?n=30]   jejak kerja agen (hak lihat_audit)
// GET  /api/agen/status        AI aktif atau memakai template
const A = require('../agen');
const auth = require('../auth');
const { body, handler, Gagal } = require('../http');
exports.draf = handler(['POST'], async (req, res, ctx) => {
  if (!['balas', 'input_kejadian', 'disposisi'].some(h => auth.punya(ctx.user, h))) throw new Gagal(403, 'peran Anda tidak bisa meminta draf');
  const r = await A.draf(body(req), ctx, req);
  await ctx.audit('agen.draf', 'jejak ' + r.jejak, r.model);
  return r;
}, { hak: 'lihat' });
exports.jejak = handler(['GET'], async req => ({ jejak: await A.jejak((req.query || {}).n) }), { hak: 'lihat_audit' });
exports.status = handler(['GET'], async () => A.status(), { hak: 'lihat' });
