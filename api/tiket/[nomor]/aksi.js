// POST /api/tiket/AD-xxxx/aksi {aksi, ...data}
//   aksi: balas {teks} | disposisi {ke, sifat, batas, catatan, kabari, teks?} | laporan_unit {ke, laporan}
//         eskalasi {ke} | selesai {cara: tuntas|tiket, teks?} | buka_ulang
//   snap {kanal, pelapor, isi, kategori, ruas, utas}: dipakai untuk membuat tiket bila belum ada di server
// Hak: balas/selesai -> balas; disposisi/buka_ulang -> disposisi; eskalasi -> balas atau disposisi;
//      laporan_unit -> disposisi, atau pengguna unit untuk disposisi yang ditujukan ke unitnya.
const T = require('../../../lib/tiket');
const { body, handler, ip } = require('../../../lib/http');
module.exports = handler(['POST'], async (req, res, ctx) => {
  const b = body(req);
  return await T.aksi(String(req.query.nomor || ''), String(b.aksi || ''), b, { user: ctx.user, ip: ip(req) });
}, { hak: 'lihat' });
