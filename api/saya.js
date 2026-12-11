// GET /api/saya -> pengguna yang sedang masuk beserta hak aksesnya
const auth = require('../lib/auth');
const { handler } = require('../lib/http');
module.exports = handler(['GET'], async (req, res, ctx) => ({ pengguna: auth.publik(ctx.user) }));
