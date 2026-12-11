// Kesalahan yang boleh ditampilkan ke pengguna, dengan kode HTTP-nya.
class Gagal extends Error { constructor(kode, pesan) { super(pesan); this.kode = kode; } }
module.exports = { Gagal };
