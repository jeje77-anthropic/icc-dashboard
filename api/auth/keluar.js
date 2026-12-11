// POST /api/auth/keluar -> hapus sesi
const auth = require('../../lib/auth');
const { handler } = require('../../lib/http');
module.exports = handler(['POST'], async (req, res, ctx) => {
  if (ctx.user) await ctx.audit('auth.keluar', ctx.user.email);
  await auth.hapusSesi(req, res);
  return {};
}, { login: false });
