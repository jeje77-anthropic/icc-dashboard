// GET /api/auth/status -> {perluSetup, pengguna}: dipakai halaman login untuk memilih "buat admin pertama" atau "masuk"
const pg = require('../../lib/pg');
const auth = require('../../lib/auth');
const { handler } = require('../../lib/http');
module.exports = handler(['GET'], async (req, res, ctx) => {
  const { rows } = await pg.q('SELECT count(*)::int AS n FROM pengguna');
  return { perluSetup: rows[0].n === 0, pengguna: auth.publik(ctx.user), peran: auth.PERAN, hakPeran: auth.HAK };
}, { login: false });
