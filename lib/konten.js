// Fase 3: konten info publik dan alur persetujuan (Review & Approval).
// draf → menunggu → (setujui → terbit) | revisi → menunggu lagi | ditolak
// Aturan: penyetuju harus punya hak sesuai tingkat, pembuat tidak boleh menyetujui kontennya sendiri,
// AI tidak pernah menyetujui atau menerbitkan. Saat disetujui, konten dikirim lewat konektor
// (mode simulasi bila kanal belum dihubungkan).
const { q, klien } = require('./pg');
const auth = require('./auth');
const { Gagal } = require('./gagal');
const kon = require('./konektor');
const media = require('./media');

const TINGKAT = {
  KRITIS: { hak: 'setujui_kritis', menit: 10, pengganti: 'Supervisor shift' },
  PENTING: { hak: 'setujui_penting', menit: 30, pengganti: 'Pimpinan CC' },
  INFO: { hak: 'setujui_rutin', menit: 60, pengganti: 'Supervisor / Approver' },
};
const BUAT = ['balas', 'input_kejadian', 'disposisi', 'setujui_rutin', 'setujui_penting', 'setujui_kritis'];
const sekarang = () => new Date().toISOString();
const teks = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const boleh = (u, L) => L.some(h => auth.punya(u, h));
const tingkatDari = s => { s = String(s || '').toUpperCase(); return TINGKAT[s] ? s : /KRISIS/.test(s) ? 'KRITIS' : /RILIS|MEDIA|PENTING|KLARIF/.test(s) ? 'PENTING' : 'INFO'; };
const catat = (k, x, oleh) => k.riwayat.push({ waktu: sekarang(), teks: x, oleh: oleh || 'sistem' });

async function transaksi(fn) {
  const c = await klien();
  try { await c.query('BEGIN'); const r = await fn(c); await c.query('COMMIT'); return r; }
  catch (e) { try { await c.query('ROLLBACK'); } catch (x) { /* abaikan */ } throw e; }
  finally { c.release(); }
}
async function muat(nomor, c, kunci) {
  const { rows } = await (c || { query: q }).query('SELECT data FROM konten WHERE nomor=$1' + (kunci ? ' FOR UPDATE' : ''), [nomor]);
  return rows[0] ? rows[0].data : null;
}
async function simpan(c, k, u, aksi, ket, ip) {
  k.diperbarui = sekarang();
  await c.query(`INSERT INTO konten (nomor,status,tingkat,pembuat_id,data,dibuat,diperbarui) VALUES ($1,$2,$3,$4,$5,$6,$7)
    ON CONFLICT (nomor) DO UPDATE SET status=$2, data=$5, diperbarui=$7`, [k.nomor, k.status, k.tingkat, k.pembuat.id, k, k.dibuat, k.diperbarui]);
  await c.query('INSERT INTO audit (pengguna_id,nama,peran,aksi,objek,ket,ip) VALUES ($1,$2,$3,$4,$5,$6,$7)',
    [u ? u.id : null, u ? u.nama : 'sistem', u ? u.peran : null, 'konten.' + aksi, k.nomor, ket ? String(ket).slice(0, 2000) : null, ip || null]);
}
// tenggat persetujuan dan ke mana naik bila lewat
function tenggat(k) {
  if (k.status !== 'menunggu' || !k.diajukan) return k;
  const T = TINGKAT[k.tingkat], batas = new Date(new Date(k.diajukan).getTime() + T.menit * 60000);
  return { ...k, batas: batas.toISOString(), lewat: Date.now() > batas.getTime(), naikKe: Date.now() > batas.getTime() ? T.pengganti : null };
}

async function buat(b, ctx) {
  const u = ctx.user;
  if (!boleh(u, BUAT)) throw new Gagal(403, 'peran Anda tidak bisa membuat konten');
  const judul = teks(b.judul, 200); if (!judul) throw new Gagal(400, 'judul kosong');
  const isi = teks(b.teks, 4000); if (!isi) throw new Gagal(400, 'teks konten kosong');
  const kanal = [...new Set((Array.isArray(b.kanal) ? b.kanal : []).map(x => String(x).toUpperCase()).filter(x => kon.KELUAR[x]))];
  if (!kanal.length) throw new Gagal(400, 'pilih minimal satu kanal');
  const perKanal = {}; for (const x of kanal) perKanal[x] = teks((b.perKanal || {})[x] || isi, 4000);
  const lampiran = (Array.isArray(b.lampiran) ? b.lampiran : []).map(String).filter(x => /^[0-9a-f]{24}$/.test(x)).slice(0, 4);
  const s = b.sasaran && typeof b.sasaran === 'object' ? b.sasaran : null, km = v => (v == null || v === '' || !Number.isFinite(+v) ? null : Math.max(0, Math.min(2000, Math.round(+v))));
  const sasaran = s ? { ruas: teks(s.ruas, 80), arah: teks(s.arah, 60), kmDari: km(s.kmDari), kmSampai: km(s.kmSampai) } : null;
  return transaksi(async c => {
    const kode = new Date(Date.now() + 7 * 3600e3).toISOString().slice(2, 10).replace(/-/g, '');
    const { rows } = await c.query('INSERT INTO nomor_harian (kode,n) VALUES ($1,1) ON CONFLICT (kode) DO UPDATE SET n = nomor_harian.n + 1 RETURNING n', ['KT' + kode]);
    const k = {
      nomor: `KT-${kode}-${String(rows[0].n).padStart(4, '0')}`, judul, tingkat: tingkatDari(b.tingkat), sumber: teks(b.sumber || 'Dashboard', 120),
      teks: isi, kanal, perKanal, lampiran, sasaran, olehAI: !!b.olehAI, status: b.ajukan === false ? 'draf' : 'menunggu',
      pembuat: { id: u.id, nama: u.nama, peran: u.peran }, penyetuju: null, catatan: null,
      dibuat: sekarang(), diajukan: b.ajukan === false ? null : sekarang(), riwayat: [], kiriman: [],
    };
    catat(k, (k.olehAI ? 'Draf AI disimpan' : 'Konten dibuat') + (k.status === 'menunggu' ? ' dan diajukan untuk persetujuan' : ''), u.nama);
    await simpan(c, k, u, 'buat', k.tingkat + ' · ' + k.judul, ctx.ip);
    return { konten: tenggat(k), __status: 201 };
  });
}

async function aksi(nomor, jenis, b, ctx) {
  const u = ctx.user; b = b || {};
  const hasil = await transaksi(async c => {
    const k = await muat(nomor, c, true); if (!k) throw new Gagal(404, 'konten tidak ditemukan');
    const T = TINGKAT[k.tingkat], milik = k.pembuat.id === u.id;
    const putus = () => {
      if (!auth.punya(u, T.hak)) throw new Gagal(403, `konten ${k.tingkat} hanya boleh diputuskan peran dengan hak ${T.hak.replace('_', ' ')}`);
      if (milik && process.env.ICC_MASUK_LANGSUNG === '0') throw new Gagal(403, 'Anda tidak bisa memutuskan konten yang Anda buat sendiri. Minta penyetuju lain.');
      if (k.status !== 'menunggu') throw new Gagal(409, 'konten tidak sedang menunggu persetujuan');
    };
    if (jenis === 'ajukan') {
      if (!milik && !boleh(u, BUAT)) throw new Gagal(403, 'peran Anda tidak bisa mengajukan konten');
      if (!['draf', 'revisi'].includes(k.status)) throw new Gagal(409, 'konten sudah diajukan');
      k.status = 'menunggu'; k.diajukan = sekarang(); catat(k, 'Diajukan untuk persetujuan', u.nama);
    } else if (jenis === 'ubah') {
      if (!milik && !boleh(u, BUAT)) throw new Gagal(403, 'peran Anda tidak bisa mengubah konten');
      if (!['draf', 'revisi', 'menunggu'].includes(k.status)) throw new Gagal(409, 'konten yang sudah diputuskan tidak bisa diubah');
      if (b.teks) k.teks = teks(b.teks, 4000);
      if (b.perKanal) for (const x of k.kanal) if (b.perKanal[x]) k.perKanal[x] = teks(b.perKanal[x], 4000);
      if (k.status === 'menunggu') k.diajukan = sekarang();
      catat(k, 'Teks diubah', u.nama);
    } else if (jenis === 'setujui') {
      putus(); k.status = 'disetujui'; k.penyetuju = { id: u.id, nama: u.nama, peran: u.peran, waktu: sekarang() };
      catat(k, 'Disetujui oleh ' + u.nama + ' (' + u.peran + ')', u.nama);
    } else if (jenis === 'tolak' || jenis === 'revisi') {
      putus(); const cat = teks(b.catatan, 1000); if (!cat) throw new Gagal(400, 'tulis alasan ' + (jenis === 'tolak' ? 'penolakan' : 'revisi'));
      k.status = jenis === 'tolak' ? 'ditolak' : 'revisi'; k.catatan = cat; k.penyetuju = { id: u.id, nama: u.nama, peran: u.peran, waktu: sekarang() };
      catat(k, (jenis === 'tolak' ? 'Ditolak: ' : 'Diminta revisi: ') + cat, u.nama);
    } else if (jenis === 'eskalasi') {
      if (k.status !== 'menunggu') throw new Gagal(409, 'konten tidak sedang menunggu persetujuan');
      k.eskalasi = { ke: teks(b.ke || T.pengganti, 80), waktu: sekarang(), oleh: u.nama }; catat(k, 'Dinaikkan ke ' + k.eskalasi.ke, u.nama);
    } else throw new Gagal(400, 'aksi tidak dikenal');
    await simpan(c, k, u, jenis, b.catatan || null, ctx.ip);
    return k;
  });
  if (hasil.status === 'disetujui') return { konten: tenggat(await terbit(hasil, ctx)) };
  return { konten: tenggat(hasil) };
}

// Kirim ke semua kanal lewat konektor, di luar transaksi (pengiriman bisa butuh beberapa detik).
async function terbit(k, ctx) {
  const gambar = k.lampiran[0] && ctx.base ? media.tautan(ctx.base, k.lampiran[0]) : null;
  const hasil = [];
  for (const x of k.kanal) {
    const r = await kon.kirim(x, k.perKanal[x] || k.teks, { gambarUrl: gambar, konten: k });
    await q('INSERT INTO kiriman (sumber,ref,kanal,teks,status,ket) VALUES ($1,$2,$3,$4,$5,$6)', ['konten', k.nomor, x, k.perKanal[x] || k.teks, r.status, r.ket]);
    hasil.push({ kanal: x, status: r.status, ket: r.ket, waktu: sekarang() });
  }
  return transaksi(async c => {
    const t = await muat(k.nomor, c, true);
    t.kiriman = hasil; t.status = 'terbit';
    const n = s => hasil.filter(h => h.status === s).length;
    catat(t, `Diterbitkan: ${n('terkirim')} terkirim, ${n('simulasi')} simulasi, ${n('gagal')} gagal`, 'sistem');
    await simpan(c, t, ctx.user, 'terbit', hasil.map(h => h.kanal + ':' + h.status).join(', '), ctx.ip);
    return t;
  });
}

async function daftar(f) {
  const st = String((f || {}).status || '');
  const sql = st === 'menunggu' ? "WHERE status='menunggu'" : st === 'selesai' ? "WHERE status IN ('terbit','ditolak')" : '';
  const { rows } = await q(`SELECT data FROM konten ${sql} ORDER BY diperbarui DESC LIMIT 200`);
  return rows.map(r => tenggat(r.data));
}
async function satu(nomor) { const k = await muat(nomor); return k ? tenggat(k) : null; }

module.exports = { TINGKAT, buat, aksi, daftar, satu, tingkatDari };
