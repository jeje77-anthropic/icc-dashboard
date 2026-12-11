// Logika tiket aduan: nomor tiket, tahap penanganan, disposisi, laporan unit, kabar ke pelapor, audit.
const { redis, toObj } = require('./db');
const REF = require('./referensi.json');

const K = { tk: 'icc:tk', seq: 'icc:tk:seq:', audit: 'icc:audit', outbox: 'icc:outbox' };
const KANAL = { X: 'X', IG: 'Instagram', FB: 'Facebook', TT: 'TikTok', TH: 'Threads', YT: 'YouTube', WA: 'WhatsApp', CC: 'Call center', APP: 'Aplikasi' };
const MEDSOS = ['X', 'IG', 'FB', 'TT', 'TH', 'YT'];
const TAHAP = ['Diterima', 'Ditanggapi', 'Didisposisi', 'Laporan unit', 'Selesai'];
const ESKALASI = ['Pimpinan CC', 'Corporate Secretary', 'Direksi'];
const PRIV = /\b\d{9,}\b|\b[A-Z]{1,2}\s?\d{1,4}\s?[A-Z]{1,3}\b|@\w+\.(com|co\.id)/;

class Gagal extends Error { constructor(kode, pesan) { super(pesan); this.kode = kode; } }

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

/* ---------- penyimpanan ---------- */
async function muat(nomor) {
  const [j] = await redis([['HGET', K.tk, nomor]]);
  return j ? JSON.parse(j) : null;
}
async function simpan(t, audit, kirim) {
  t.tahap = tahap(t); t.statusLabel = statusLabel(t); t.diperbarui = sekarang();
  const cmds = [['HSET', K.tk, t.nomor, JSON.stringify(t)]];
  if (audit) cmds.push(['LPUSH', K.audit, JSON.stringify({ waktu: t.diperbarui, ...audit, nomor: t.nomor })], ['LTRIM', K.audit, 0, 1999]);
  (kirim || []).forEach(m => cmds.push(['LPUSH', K.outbox, JSON.stringify({ waktu: t.diperbarui, nomor: t.nomor, kanal: t.kanal, ke: t.pelapor, teks: m, status: 'simulasi' })]));
  if ((kirim || []).length) cmds.push(['LTRIM', K.outbox, 0, 999]);
  await redis(cmds);
  return t;
}
const catat = (t, x, oleh) => (t.riwayat = t.riwayat || []).push({ waktu: sekarang(), teks: x, oleh: oleh || 'sistem' });

/* ---------- buat tiket ---------- */
async function buat(input, oleh) {
  const kanal = String(input.kanal || '').toUpperCase();
  if (!KANAL[kanal]) throw new Gagal(400, 'kanal tidak dikenal');
  const isi = teks(input.isi, 2000); if (!isi) throw new Gagal(400, 'isi aduan kosong');
  let nomor = input.nomor ? String(input.nomor) : '';
  if (nomor) {
    if (!/^AD-[0-9A-Z-]{3,20}$/.test(nomor)) throw new Gagal(400, 'format nomor tiket tidak valid');
    const ada = await muat(nomor); if (ada) return { tiket: ada, baru: false };
  } else {
    const kode = tanggalKode();
    const [n] = await redis([['INCR', K.seq + kode], ['EXPIRE', K.seq + kode, 172800]]);
    nomor = `AD-${kode}-${String(n).padStart(4, '0')}`;
  }
  const t = {
    nomor, kanal, pelapor: teks(input.pelapor || 'Anonim', 120), isi,
    kategori: teks(input.kategori || 'Lainnya', 80), ruas: teks(input.ruas || '—', 120),
    utas: input.utas ? teks(input.utas, 40) : null, status: 'aktif', dibuat: sekarang(), petugas: null,
    disposisi: [], eskalasi: null, pesan: [{ dari: 'pelapor', teks: isi, waktu: sekarang() }], riwayat: [],
  };
  t.saran = saran(t.ruas, t.kategori);
  catat(t, 'Aduan masuk dari ' + KANAL[kanal] + ' · tiket ' + nomor + ' dibuat', oleh);
  await simpan(t, { aksi: 'buat', oleh: oleh || 'sistem', ket: KANAL[kanal] + ' · ' + t.ruas });
  return { tiket: t, baru: true };
}

/* ---------- aksi pada tiket ---------- */
async function aksi(nomor, jenis, data, oleh) {
  data = data || {}; oleh = teks(oleh || 'Petugas', 60) || 'Petugas';
  let t = await muat(nomor);
  if (!t && data.snap) t = (await buat({ ...data.snap, nomor }, oleh)).tiket;
  if (!t) throw new Gagal(404, 'tiket tidak ditemukan');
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
    const d = t.disposisi.find(x => x.ke === data.ke && x.status === 'menunggu') || (data.ke == null && t.disposisi.find(x => x.status === 'menunggu'));
    if (!d) throw new Gagal(404, 'tidak ada disposisi yang menunggu laporan untuk unit itu');
    const x = teks(data.laporan, 1000); if (!x) throw new Gagal(400, 'isi laporan kosong');
    d.status = 'laporan_masuk'; d.laporan = x; d.waktuLaporan = sekarang();
    catat(t, 'Laporan penyelesaian dari ' + d.ke + ': ' + x, data.unit || d.ke);
  } else if (jenis === 'eskalasi') {
    const ke = String(data.ke || ''); if (!ESKALASI.includes(ke)) throw new Gagal(400, 'tujuan eskalasi tidak valid');
    t.eskalasi = { ke, waktu: sekarang(), oleh }; catat(t, 'Dieskalasi ke ' + ke, oleh);
  } else if (jenis === 'selesai') {
    const cara = data.cara === 'tiket' ? 'tiket' : 'tuntas';
    if (cara === 'tiket' && t.disposisi.some(d => d.status !== 'laporan_masuk')) throw new Gagal(409, 'masih ada unit yang belum menyampaikan laporan');
    if (data.teks) { const x = teks(data.teks, 2000); cekPesanPublik(t, x); t.pesan.push({ dari: 'petugas', oleh, teks: x, waktu: sekarang() }); catat(t, 'Kabar penyelesaian dikirim ke pelapor', oleh); kirim.push(x); }
    t.status = 'selesai'; t.caraSelesai = cara; t.selesai = sekarang(); catat(t, 'Tiket selesai · ' + (cara === 'tiket' ? 'lewat laporan unit' : 'tuntas'), oleh);
  } else if (jenis === 'buka_ulang') {
    if (t.status !== 'selesai') throw new Gagal(409, 'tiket belum selesai');
    t.status = 'aktif'; delete t.selesai; catat(t, 'Tiket dibuka kembali', oleh);
  } else throw new Gagal(400, 'aksi tidak dikenal');
  await simpan(t, { aksi: jenis, oleh, ket: (data.ke || data.cara || '') + '' }, kirim);
  const hasil = { tiket: t };
  if (tahap(t) === 3 && t.status !== 'selesai') hasil.drafKabarSelesai = kabarSelesai(t);
  return hasil;
}

/* ---------- baca ---------- */
async function daftar(f) {
  const [all] = await redis([['HGETALL', K.tk]]);
  let L = Object.values(toObj(all)).map(j => JSON.parse(j));
  if (f.status === 'aktif' || f.status === 'selesai') L = L.filter(t => (t.status === 'selesai') === (f.status === 'selesai'));
  if (f.ruas) L = L.filter(t => t.ruas.startsWith(f.ruas));
  if (f.unit) L = L.filter(t => t.disposisi.some(d => d.ke.includes(f.unit)));
  if (f.kanal) L = L.filter(t => t.kanal === String(f.kanal).toUpperCase());
  L.sort((a, b) => b.diperbarui.localeCompare(a.diperbarui));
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
  const [L] = await redis([['LRANGE', K.audit, 0, Math.min(Math.max(+n || 100, 1), 500) - 1]]);
  return (L || []).map(j => JSON.parse(j));
}
async function outbox(n) {
  const [L] = await redis([['LRANGE', K.outbox, 0, Math.min(Math.max(+n || 100, 1), 500) - 1]]);
  return (L || []).map(j => JSON.parse(j));
}

module.exports = { Gagal, KANAL, TAHAP, ESKALASI, buat, aksi, muat, daftar, lacakPublik, audit, outbox, saran, kabarSelesai, REF };
