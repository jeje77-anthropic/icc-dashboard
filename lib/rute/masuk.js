// Webhook masuk: aduan dari sistem lain menjadi tiket.
// POST /api/masuk/umum   header x-icc-signature: sha256=<HMAC-SHA256(body mentah, ICC_WEBHOOK_SECRET)>
//                        body {kanal: CC|WA|X|IG|FB|TT|TH|YT|APP, pelapor, isi, ruas?, kategori?}
// GET  /api/masuk/meta   verifikasi langganan Meta (hub.verify_token = META_VERIFY_TOKEN)
// POST /api/masuk/meta   header X-Hub-Signature-256 (META_APP_SECRET): komentar Halaman FB, komentar IG, pesan WhatsApp
const T = require('../tiket');
const pg = require('../pg');
const kon = require('../konektor');
const { ip } = require('../http');

const tolak = (res, kode, pesan) => res.status(kode).json({ ok: false, error: pesan });
async function buatTiket(x, req) {
  const { tiket } = await T.buat({ kanal: x.kanal, pelapor: x.pelapor, isi: x.isi, ruas: x.ruas, kategori: x.kategori }, { user: null, sistem: true, ip: ip(req) });
  return tiket.nomor;
}

// isi pesan Meta → daftar aduan
function dariMeta(b) {
  const L = [];
  for (const e of (b && b.entry) || []) {
    for (const ch of e.changes || []) {
      const v = ch.value || {};
      if (b.object === 'whatsapp_business_account' && ch.field === 'messages') {
        const nama = (v.contacts && v.contacts[0] && v.contacts[0].profile && v.contacts[0].profile.name) || 'Pengguna WhatsApp';
        for (const m of v.messages || []) if (m.type === 'text' && m.text && m.text.body) L.push({ kanal: 'WA', pelapor: nama, isi: m.text.body });
      } else if (b.object === 'page' && ch.field === 'feed' && v.item === 'comment' && v.verb === 'add' && v.message) {
        L.push({ kanal: 'FB', pelapor: (v.from && v.from.name) || 'Pengguna Facebook', isi: v.message });
      } else if (b.object === 'instagram' && ch.field === 'comments' && v.text) {
        L.push({ kanal: 'IG', pelapor: '@' + ((v.from && v.from.username) || 'pengguna'), isi: v.text });
      }
    }
  }
  return L.slice(0, 50);
}

module.exports = async (req, res, mentah) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!pg.siap()) return tolak(res, 503, 'database belum tersambung');
  const sumber = String(req.query.sumber || '');
  try {
    if (sumber === 'meta' && req.method === 'GET') {
      const qy = req.query || {}, tok = process.env.META_VERIFY_TOKEN;
      if (tok && qy['hub.mode'] === 'subscribe' && qy['hub.verify_token'] === tok) { res.setHeader('Content-Type', 'text/plain'); res.status(200); return res.end(String(qy['hub.challenge'] || '')); }
      return tolak(res, 403, 'verifikasi gagal');
    }
    if (req.method !== 'POST') return tolak(res, 405, 'metode tidak didukung');
    if (sumber === 'umum') {
      if (!process.env.ICC_WEBHOOK_SECRET) return tolak(res, 503, 'webhook umum belum diaktifkan (ICC_WEBHOOK_SECRET belum diisi)');
      if (!kon.cocokHmac(process.env.ICC_WEBHOOK_SECRET, mentah, req.headers['x-icc-signature'], 'sha256=')) return tolak(res, 401, 'tanda tangan tidak cocok');
      const b = JSON.parse(mentah.toString('utf8'));
      const nomor = await buatTiket({ kanal: b.kanal, pelapor: b.pelapor, isi: b.isi, ruas: b.ruas, kategori: b.kategori }, req);
      return res.status(201).json({ ok: true, nomor });
    }
    if (sumber === 'meta') {
      if (!process.env.META_APP_SECRET) return tolak(res, 503, 'webhook Meta belum diaktifkan (META_APP_SECRET belum diisi)');
      if (!kon.cocokHmac(process.env.META_APP_SECRET, mentah, req.headers['x-hub-signature-256'], 'sha256=')) return tolak(res, 401, 'tanda tangan tidak cocok');
      const nomor = [];
      for (const x of dariMeta(JSON.parse(mentah.toString('utf8')))) nomor.push(await buatTiket(x, req));
      return res.status(200).json({ ok: true, nomor });
    }
    return tolak(res, 404, 'sumber tidak dikenal');
  } catch (e) {
    if (e && e.kode) return tolak(res, e.kode, e.message);
    if (e instanceof SyntaxError) return tolak(res, 400, 'body bukan JSON yang valid');
    console.error(e); return tolak(res, 500, 'kesalahan server');
  }
};
