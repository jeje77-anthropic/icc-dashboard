// Logika tiket aduan: nomor tiket, tahap penanganan, disposisi, laporan unit, kabar ke pelapor, audit.
const crypto = require('crypto');
const pg = require('./pg');
const auth = require('./auth');
const { Gagal } = require('./gagal');
const REF = require('./referensi.json');

const KANAL = { X: 'X', IG: 'Instagram', FB: 'Facebook', TT: 'TikTok', TH: 'Threads', YT: 'YouTube', WA: 'WhatsApp', CC: 'Call center', APP: 'Aplikasi' };
const MEDSOS = ['X', 'IG', 'FB', 'TT', 'TH', 'YT'];
const TAHAP = ['Diterima', 'Ditanggapi', 'Didisposisi', 'Laporan unit', 'Selesai'];
const ESKALASI = ['Pimpinan CC', 'Corporate Secretary', 'Direksi'];
// Data pribadi di pesan publik: nomor panjang/NIK, nomor HP (boleh bertanda strip/spasi/+62), email, plat nomor.
// Plat hanya bila kode wilayahnya kode plat Indonesia, supaya "KM 12 B" atau "GT 3" tidak dianggap plat.
// Pola yang sama dipakai di dashboard (index.html, umum/index.html).
const PLAT_WIL = new Set('A AA AB AD AE AG B BA BB BD BE BG BH BK BL BM BN BP D DA DB DC DD DE DG DH DK DL DM DN DR DS DT E EA EB ED F G H K KB KH KT KU L M N P PA PB R S T W Z'.split(' '));
const PRIV = { test: x => {
  x = String(x || '');
  if (/\b\d{9,}\b/.test(x) || /(?:\+62|\b62|\b0)[\s.-]?8\d(?:[\s.-]?\d){6,11}\b/.test(x) || /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.test(x)) return true;
  for (const m of x.matchAll(/\b([A-Z]{1,2})\s?\d{1,4}\s?[A-Z]{1,3}\b/g)) if (PLAT_WIL.has(m[1])) return true;
  return false;
} };


const sekarang = () => new Date().toISOString();
const jam = iso => new Date(iso).toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' }).replace(':', '.');
const tanggalKode = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }).slice(2).replace(/-/g, '');
const teks = (v, max) => { const s = String(v == null ? '' : v).trim(); if (s.length > max) throw new Gagal(400, 'teks terlalu panjang (maks ' + max + ' karakter)'); return s; };
const unitPendek = s => String(s || '').replace(/^(Anak usaha|Regional|Pengelola ruas|Kantor pusat) · /, '');

/* ---------- tahap ---------- */
function tahap(t) {
  if (t.status === 'selesai') return 4;
  const d = t.disposisi || [];
  if (d.length && d.every(x => x.status === 'laporan_masuk')) return 3;
  if (d.length) return 2;
  if ((t.pesan || []).some(m => m.dari === 'petugas')) return 1;
  return 0;
}
const statusLabel = t => t.status === 'selesai' ? 'Selesai' : ['Belum ditangani', 'Sedang ditangani', 'Didisposisi', 'Laporan unit masuk'][tahap(t)];

/* ---------- referensi & saran disposisi ---------- */
function ruasResmi(ruas) {
  const r = String(ruas || '');
  const key = Object.keys(REF.pname).sort((a, b) => b.length - a.length).find(k => r.startsWith(k));
  if (!key) return null;
  return REF.ops.find(o => o.n === REF.pname[key]) || null;
}
function saran(ruas, kategori) {
  const o = ruasResmi(ruas), txt = String(kategori || '');
  const rt = REF.route.find(([re]) => new RegExp(re, 'i').test(txt));
  const ent = rt && REF.ent.find(e => e.k === rt[1]);
  const lab = e => (/^PT/.test(e.n) ? 'Anak usaha · ' : 'Kantor pusat · ') + e.n;
  const regional = o ? 'Regional · ' + o.reg : null;
  const pengelola = o && o.p && o.p !== '—' && o.p !== o.reg ? 'Pengelola ruas · ' + o.p : null;
  const anak = ent ? lab(ent) : null;
  const utama = (rt && rt[3] && anak) || regional || anak || pengelola || 'Unit Operasi Ruas';
  return {
    utama,
    pilihan: [...new Set([utama, regional, pengelola, anak].filter(Boolean))],
    alasan: rt ? rt[2] : null,
    ruas: o ? { nama: o.n, pengelola: o.p, regional: o.reg, kantor: o.kt || null } : null,
  };
}

/* ---------- template kabar ke pelapor ---------- */
const sapa = t => MEDSOS.includes(t.kanal) ? ['Halo Kak', 'Kakak', 'di sini'] : ['Selamat siang Bapak/Ibu', 'Bapak/Ibu', 'lewat ' + KANAL[t.kanal]];
function kabarDisposisi(t, ke) {
  const g = sapa(t);
  return `${g[0]}, aduan ${g[1]} sudah kami catat dengan nomor ${t.nomor} dan kami teruskan ke ${unitPendek(ke)} untuk ditangani. Kami kabari lagi ${g[2]} setelah ada hasil penanganan 🙏`;
}
function kabarSelesai(t) {
  const g = sapa(t), d = (t.disposisi || []).filter(x => x.status === 'laporan_masuk');
  return `${g[0]}, update aduan nomor ${t.nomor}: ${d.map(x => unitPendek(x.ke)).join(' dan ') || 'petugas kami'} sudah menyelesaikan penanganan. ${d.map(x => x.laporan).filter(Boolean).join(' ')} Terima kasih sudah melapor, semoga perjalanan ${g[1]} lancar 🙏`.split(/ +/).join(' ');
}
function cekPesanPublik(t, x) {
  if (!x) throw new Gagal(400, 'pesan masih kosong');
  if (PRIV.test(x)) throw new Gagal(422, 'pesan publik tidak boleh memuat data pribadi (nomor, plat, email)');
  if (t.kanal === 'X' && x.length > 280) throw new Gagal(422, 'pesan melebihi 280 karakter');
}

/* ---------- penyimpanan (Postgres) ---------- */
// Setiap perubahan tiket berjalan dalam satu transaksi: baris tiket dikunci, lalu tiket, audit dan kabar disimpan bersama.
async function transaksi(fn) {
  const c = await pg.klien();
  try { await c.query('BEGIN'); const out = await fn(c); await c.query('COMMIT'); return out; }
  catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
  finally { c.release(); }
}
async function muat(nomor, c, kunci) {
  const sql = 'SELECT data FROM tiket WHERE nomor = $1' + (kunci ? ' FOR UPDATE' : '');
  const { rows } = c ? await c.query(sql, [nomor]) : await pg.q(sql, [nomor]);
  return rows[0] ? rows[0].data : null;
}
async function simpan(c, t, ctx, aksiNama, ket, kirim) {
  if (!t.kodeLacak) t.kodeLacak = kodeBaru(); // tiket lama mendapat kode saat pertama kali diubah
  t.tahap = tahap(t); t.statusLabel = statusLabel(t); t.diperbarui = sekarang();
  await c.query(`INSERT INTO tiket (nomor,kanal,ruas,status,tahap,data,dibuat,diperbarui) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    ON CONFLICT (nomor) DO UPDATE SET status=$4, tahap=$5, data=$6, diperbarui=$8`,
    [t.nomor, t.kanal, t.ruas, t.status, t.tahap, t, t.dibuat, t.diperbarui]);
  const u = ctx.user;
  await c.query('INSERT INTO audit (pengguna_id,nama,peran,aksi,objek,ket,ip) VALUES ($1,$2,$3,$4,$5,$6,$7)',
    [u ? u.id : null, u ? u.nama : 'sistem', u ? u.peran : null, 'tiket.' + aksiNama, t.nomor, ket || null, ctx.ip || null]);
  for (const m of kirim || []) await c.query('INSERT INTO kabar (nomor,kanal,ke,teks) VALUES ($1,$2,$3,$4)', [t.nomor, t.kanal, t.pelapor, m]);
  return t;
}
// kode lacak acak untuk pelapor: nomor tiket berurutan sehingga mudah ditebak, jadi /api/lacak wajib nomor + kode
const HURUF_KODE = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const kodeBaru = () => Array.from({ length: 6 }, () => HURUF_KODE[crypto.randomInt(HURUF_KODE.length)]).join('');
function kodeSah(t, kode) {
  const a = Buffer.from(String(t && t.kodeLacak || '')), b = Buffer.from(String(kode || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));
  return a.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
const catat = (t, x, oleh) => (t.riwayat = t.riwayat || []).push({ waktu: sekarang(), teks: x, oleh: oleh || 'sistem' });

/* ---------- hak akses per aksi ---------- */
const HAK_AKSI = { balas: ['balas'], disposisi: ['disposisi'], buka_ulang: ['disposisi'], eskalasi: ['balas', 'disposisi'], selesai: ['balas'], laporan_unit: ['disposisi'], penilaian: ['balas'] };
const boleh = (u, L) => L.some(h => auth.punya(u, h));
// unit hanya melihat dan melapor untuk disposisi yang ditujukan ke unitnya.
// Nama unit harus SAMA PERSIS (tanpa awalan "Regional · " dsb., huruf besar/kecil dan spasi diabaikan).
// Sebelumnya cukup "mengandung", sehingga unit bernama pendek ("Jasa Marga") ikut melihat tiket unit lain.
const namaUnit = s => unitPendek(s).toLowerCase().replace(/\s+/g, ' ').trim();
const unitCocok = (u, ke) => Boolean(u && u.unit && namaUnit(u.unit) && namaUnit(ke) === namaUnit(u.unit));
function bolehLihat(u, t) {
  if (!auth.punya(u, 'lihat')) return false;
  if (u.peran !== 'Unit / Anak usaha') return true;
  return (t.disposisi || []).some(d => unitCocok(u, d.ke));
}

/* ---------- buat tiket ---------- */
async function buat(input, ctx, c0) {
  const u = ctx.user;
  if (!ctx.sistem && !boleh(u, ['balas', 'input_kejadian', 'disposisi'])) throw new Gagal(403, 'peran Anda tidak bisa membuat tiket');
  const kanal = String(input.kanal || '').toUpperCase();
  if (!KANAL[kanal]) throw new Gagal(400, 'kanal tidak dikenal');
  const isi = teks(input.isi, 2000); if (!isi) throw new Gagal(400, 'isi aduan kosong');
  const jalan = async c => {
    let nomor = input.nomor ? String(input.nomor) : '';
    if (nomor) {
      if (!/^AD-[0-9A-Z-]{3,20}$/.test(nomor)) throw new Gagal(400, 'format nomor tiket tidak valid');
      const ada = await muat(nomor, c); if (ada) return { tiket: ada, baru: false };
    } else {
      const kode = tanggalKode();
      const { rows } = await c.query('INSERT INTO nomor_harian (kode,n) VALUES ($1,1) ON CONFLICT (kode) DO UPDATE SET n = nomor_harian.n + 1 RETURNING n', [kode]);
      nomor = `AD-${kode}-${String(rows[0].n).padStart(4, '0')}`;
    }
    const oleh = u ? u.nama : 'sistem';
    const t = {
      nomor, kanal, pelapor: teks(input.pelapor || 'Anonim', 120), isi,
      kategori: teks(input.kategori || 'Lainnya', 80), ruas: teks(input.ruas || '—', 120),
      kodeLacak: /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(String(input.kodeLacak || '')) ? String(input.kodeLacak) : kodeBaru(),
      utas: input.utas ? teks(input.utas, 40) : null, status: 'aktif', dibuat: sekarang(), petugas: null,
      disposisi: [], eskalasi: null, pesan: [{ dari: 'pelapor', teks: isi, waktu: sekarang() }], riwayat: [],
    };
    t.saran = saran(t.ruas, t.kategori);
    catat(t, 'Aduan masuk dari ' + KANAL[kanal] + ' · tiket ' + nomor + ' dibuat', oleh);
    await simpan(c, t, ctx, 'buat', KANAL[kanal] + ' · ' + t.ruas);
    return { tiket: t, baru: true };
  };
  return c0 ? jalan(c0) : transaksi(jalan);
}

/* ---------- aksi pada tiket ---------- */
async function aksi(nomor, jenis, data, ctx) {
  data = data || {}; const u = ctx.user, oleh = u ? u.nama : 'Petugas';
  if (!HAK_AKSI[jenis]) throw new Gagal(400, 'aksi tidak dikenal');
  return transaksi(async c => {
  let t = await muat(nomor, c, true);
  if (!t && data.snap) { await buat({ ...data.snap, nomor }, ctx, c); t = await muat(nomor, c, true); }
  if (!t) throw new Gagal(404, 'tiket tidak ditemukan');
  const unitLapor = jenis === 'laporan_unit' && auth.punya(u, 'laporan_unit') && t.disposisi.some(d => d.status === 'menunggu' && (data.ke == null || d.ke === data.ke) && unitCocok(u, d.ke));
  if (!boleh(u, HAK_AKSI[jenis]) && !unitLapor) throw new Gagal(403, 'peran Anda tidak punya hak untuk aksi ini');
  if (t.status === 'selesai' && jenis !== 'buka_ulang') throw new Gagal(409, 'tiket sudah selesai');
  const kirim = [];
  if (jenis === 'balas') {
    const x = teks(data.teks, 2000); cekPesanPublik(t, x);
    t.pesan.push({ dari: 'petugas', oleh, teks: x, waktu: sekarang() }); t.petugas = t.petugas || oleh;
    catat(t, 'Dibalas ' + oleh, oleh); kirim.push(x);
  } else if (jenis === 'disposisi') {
    const ke = teks(data.ke, 160); if (!ke) throw new Gagal(400, 'tujuan disposisi kosong');
    if (t.disposisi.some(d => d.ke === ke && d.status === 'menunggu')) throw new Gagal(409, 'sudah didisposisi ke ' + ke);
    t.disposisi.push({ ke, sifat: teks(data.sifat || 'Segera', 30), batas: teks(data.batas || '1 × 24 jam', 30), catatan: teks(data.catatan, 1000), status: 'menunggu', waktu: sekarang() });
    t.petugas = t.petugas || oleh; catat(t, 'Didisposisi ke ' + ke, oleh);
    if (data.kabari !== false) { const x = data.teks ? teks(data.teks, 2000) : kabarDisposisi(t, ke); cekPesanPublik(t, x); t.pesan.push({ dari: 'petugas', oleh, teks: x, waktu: sekarang(), otomatis: true }); catat(t, 'Kabar disposisi dikirim ke pelapor', oleh); kirim.push(x); }
  } else if (jenis === 'laporan_unit') {
    const cocok = x => x.status === 'menunggu' && (boleh(u, ['disposisi']) || unitCocok(u, x.ke));
    const d = t.disposisi.find(x => x.ke === data.ke && cocok(x)) || (data.ke == null && t.disposisi.find(cocok));
    if (!d) throw new Gagal(404, 'tidak ada disposisi yang menunggu laporan untuk unit itu');
    const x = teks(data.laporan, 1000); if (!x) throw new Gagal(400, 'isi laporan kosong');
    d.status = 'laporan_masuk'; d.laporan = x; d.waktuLaporan = sekarang();
    d.olehLaporan = oleh; catat(t, 'Laporan penyelesaian dari ' + d.ke + ': ' + x, oleh);
  } else if (jenis === 'eskalasi') {
    const ke = String(data.ke || ''); if (!ESKALASI.includes(ke)) throw new Gagal(400, 'tujuan eskalasi tidak valid');
    t.eskalasi = { ke, waktu: sekarang(), oleh }; catat(t, 'Dieskalasi ke ' + ke, oleh);
  } else if (jenis === 'selesai') {
    const cara = data.cara === 'tiket' ? 'tiket' : 'tuntas';
    if (cara === 'tiket' && t.disposisi.some(d => d.status !== 'laporan_masuk')) throw new Gagal(409, 'masih ada unit yang belum menyampaikan laporan');
    if (data.teks) { const x = teks(data.teks, 2000); cekPesanPublik(t, x); t.pesan.push({ dari: 'petugas', oleh, teks: x, waktu: sekarang() }); catat(t, 'Kabar penyelesaian dikirim ke pelapor', oleh); kirim.push(x); }
    t.status = 'selesai'; t.caraSelesai = cara; t.selesai = sekarang(); catat(t, 'Tiket selesai · ' + (cara === 'tiket' ? 'lewat laporan unit' : 'tuntas'), oleh);
  } else if (jenis === 'penilaian') {
    if (t.status !== 'selesai') throw new Gagal(409, 'tiket belum selesai');
    const n = Math.max(1, Math.min(5, parseInt(data.nilai, 10) || 0));
    t.penilaian = { nilai: n, komentar: teks(data.komentar, 500), waktu: sekarang() }; catat(t, 'Pelapor memberi penilaian ' + n + '/5', 'pelapor');
  } else if (jenis === 'buka_ulang') {
    if (t.status !== 'selesai') throw new Gagal(409, 'tiket belum selesai');
    t.status = 'aktif'; delete t.selesai; catat(t, 'Tiket dibuka kembali', oleh);
  } else throw new Gagal(400, 'aksi tidak dikenal');
  await simpan(c, t, ctx, jenis, String(data.ke || data.cara || ''), kirim);
  const hasil = { tiket: t };
  if (tahap(t) === 3 && t.status !== 'selesai') hasil.drafKabarSelesai = kabarSelesai(t);
  return hasil;
  });
}

/* ---------- baca ---------- */
async function daftar(f, u) {
  const { rows } = await pg.q('SELECT data FROM tiket ORDER BY diperbarui DESC LIMIT 2000');
  let L = rows.map(r => r.data).filter(t => bolehLihat(u, t));
  if (f.status === 'aktif' || f.status === 'selesai') L = L.filter(t => (t.status === 'selesai') === (f.status === 'selesai'));
  if (f.ruas) L = L.filter(t => t.ruas.startsWith(f.ruas));
  if (f.unit) L = L.filter(t => t.disposisi.some(d => d.ke.includes(f.unit)));
  if (f.kanal) L = L.filter(t => t.kanal === String(f.kanal).toUpperCase());
  return L.map(t => ({ nomor: t.nomor, kanal: t.kanal, pelapor: t.pelapor, kategori: t.kategori, ruas: t.ruas, status: t.statusLabel, tahap: TAHAP[t.tahap], disposisi: t.disposisi.map(d => ({ ke: d.ke, status: d.status })), dibuat: t.dibuat, diperbarui: t.diperbarui }));
}
function lacakPublik(t) {
  // tampilan untuk pelapor: tanpa catatan internal dan tanpa data petugas
  return {
    nomor: t.nomor, status: t.statusLabel, kategori: t.kategori, ruas: t.ruas,
    tahap: TAHAP.map((n, i) => ({ tahap: n, selesai: i <= t.tahap })),
    ditanganiOleh: [...new Set(t.disposisi.map(d => unitPendek(d.ke)))],
    kabar: t.pesan.filter(m => m.dari === 'petugas').map(m => ({ waktu: jam(m.waktu), teks: m.teks })),
    diperbarui: t.diperbarui,
  };
}
async function audit(n) {
  const { rows } = await pg.q('SELECT waktu, nama AS oleh, peran, aksi, objek, ket FROM audit ORDER BY id DESC LIMIT $1', [Math.min(Math.max(+n || 100, 1), 500)]);
  return rows;
}
async function outbox(n) {
  const { rows } = await pg.q('SELECT waktu, nomor, kanal, ke, teks, status FROM kabar ORDER BY id DESC LIMIT $1', [Math.min(Math.max(+n || 100, 1), 500)]);
  return rows;
}

module.exports = { Gagal, kodeSah, bolehLihat, KANAL, TAHAP, ESKALASI, buat, aksi, muat, daftar, lacakPublik, audit, outbox, saran, kabarSelesai, REF };
