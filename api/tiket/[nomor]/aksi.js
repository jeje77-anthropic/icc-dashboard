// POST /api/tiket/AD-xxxx/aksi {aksi, ...data}
//   aksi: balas {teks} | disposisi {ke, sifat, batas, catatan, kabari, teks?} | laporan_unit {ke, laporan, unit?}
//         eskalasi {ke} | selesai {cara: tuntas|tiket, teks?} | buka_ulang
//   snap {kanal, pelapor, isi, kategori, ruas, utas}: dipakai untuk membuat tiket bila belum ada di server
const T = require('../../../lib/tiket');
const { body, oleh, handler } = require('../../../lib/http');
module.exports = handler(['POST'], async (req) => {
  const b = body(req);
  return await T.aksi(String(req.query.nomor || ''), String(b.aksi || ''), b, oleh(req));
});
