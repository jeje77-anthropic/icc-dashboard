// Satu pintu untuk semua alamat /api/* (vercel.json mengarahkan ke sini), supaya muat batas 12 fungsi
// pada paket Hobby. Setiap rute tetap ditangani berkas sendiri di lib/rute/.
const r = {
  auth: require('../lib/rute/auth'),
  pengguna: require('../lib/rute/pengguna'),
  tiketDaftar: require('../lib/rute/tiket-daftar'),
  tiketSatu: require('../lib/rute/tiket-satu'),
  tiketAksi: require('../lib/rute/tiket-aksi'),
  audit: require('../lib/rute/audit'),
  lacak: require('../lib/rute/lacak'),
  referensi: require('../lib/rute/referensi'),
  riwayat: require('../lib/rute/riwayat'),
  status: require('../lib/rute/status'),
  konten: require('../lib/rute/konten'),
  media: require('../lib/rute/media'),
  konektor: require('../lib/rute/konektor'),
  agen: require('../lib/rute/agen'),
  analitik: require('../lib/rute/analitik'),
  masuk: require('../lib/rute/masuk'),
};
const NOMOR = '([A-Z]{2}-[0-9A-Z-]{3,24})';
const RUTE = [
  [/^auth\/([a-z]+)$/, r.auth, ['aksi']],
  [/^pengguna$/, r.pengguna],
  [/^tiket$/, r.tiketDaftar],
  [new RegExp('^tiket/' + NOMOR + '$', 'i'), r.tiketSatu, ['nomor']],
  [new RegExp('^tiket/' + NOMOR + '/aksi$', 'i'), r.tiketAksi, ['nomor']],
  [/^audit$/, r.audit],
  [/^lacak$/, r.lacak],
  [/^referensi$/, r.referensi],
  [/^riwayat$/, r.riwayat],
  [/^status$/, r.status],
  [/^konten$/, r.konten.daftar],
  [new RegExp('^konten/' + NOMOR + '$', 'i'), r.konten.satu, ['nomor']],
  [new RegExp('^konten/' + NOMOR + '/aksi$', 'i'), r.konten.aksi, ['nomor']],
  [/^media$/, r.media.unggah],
  [/^media\/([0-9a-f]{24})$/, r.media.ambil, ['id']],
  [/^konektor$/, r.konektor],
  [/^agen\/draf$/, r.agen.draf],
  [/^agen\/jejak$/, r.agen.jejak],
  [/^agen\/status$/, r.agen.status],
  [/^analitik$/, r.analitik],
  [/^masuk\/([a-z]+)$/, r.masuk, ['sumber'], true],
];

// body mentah, dibutuhkan untuk memeriksa tanda tangan webhook
function bacaMentah(req) {
  const cadangan = () => { const b = req.body; return Buffer.isBuffer(b) ? b : typeof b === 'string' ? Buffer.from(b) : b && typeof b === 'object' ? Buffer.from(JSON.stringify(b)) : Buffer.alloc(0); };
  if (Buffer.isBuffer(req.rawBody)) return Promise.resolve(req.rawBody);
  if (req.readableEnded || req.complete) return Promise.resolve(cadangan());
  return new Promise(ok => {
    const c = []; let beres = false;
    const akhir = b => { if (!beres) { beres = true; clearTimeout(t); ok(b); } };
    const t = setTimeout(() => akhir(c.length ? Buffer.concat(c) : cadangan()), 3000);
    req.on('data', x => c.push(x)); req.on('end', () => akhir(Buffer.concat(c))); req.on('error', () => akhir(cadangan()));
  });
}

module.exports = async (req, res) => {
  const u = new URL(req.url, 'http://x');
  const jalur = String((req.query && req.query.__p) || u.pathname.replace(/^\/api\/?/, '')).replace(/^\/+|\/+$/g, '');
  req.query = { ...Object.fromEntries(u.searchParams), ...(req.query || {}) };
  delete req.query.__p;
  for (const [pola, fn, nama, mentah] of RUTE) {
    const m = jalur.match(pola); if (!m) continue;
    (nama || []).forEach((n, i) => { req.query[n] = decodeURIComponent(m[i + 1]); });
    if (req.query.nomor) req.query.nomor = req.query.nomor.toUpperCase();
    return mentah ? fn(req, res, await bacaMentah(req)) : fn(req, res);
  }
  res.setHeader('Cache-Control', 'no-store');
  return res.status(404).json({ ok: false, error: 'alamat API tidak dikenal' });
};
