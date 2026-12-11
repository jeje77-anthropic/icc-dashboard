// Fase 5: Communication Analytics dari data nyata di database (tiket, konten, pengiriman).
const { q } = require('./pg');

const menit = (a, b) => (new Date(b) - new Date(a)) / 60000;
const rata = L => L.length ? Math.round(L.reduce((x, y) => x + y, 0) / L.length) : null;
const hitung = (L, f) => { const m = {}; for (const x of L) { const k = f(x) || '—'; m[k] = (m[k] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([nama, n]) => ({ nama, n })); };

async function ringkas(f) {
  const hari = Math.min(Math.max(parseInt((f || {}).hari, 10) || 30, 1), 365);
  const dari = new Date(Date.now() - hari * 86400e3).toISOString();
  const [{ rows: tk }, { rows: kt }, { rows: kr }] = await Promise.all([
    q('SELECT data FROM tiket WHERE dibuat >= $1', [dari]),
    q('SELECT data FROM konten WHERE dibuat >= $1', [dari]),
    q('SELECT kanal, status, count(*)::int AS n FROM kiriman WHERE waktu >= $1 GROUP BY kanal, status', [dari]),
  ]);
  const T = tk.map(r => r.data), K = kt.map(r => r.data);
  const respons = T.map(t => { const p = (t.pesan || []).find(m => m.dari === 'petugas'); return p ? menit(t.dibuat, p.waktu) : null; }).filter(x => x != null && x >= 0);
  const tuntas = T.filter(t => t.status === 'selesai' && t.selesai).map(t => menit(t.dibuat, t.selesai) / 60);
  const D = T.flatMap(t => (t.disposisi || []).map(d => ({ ...d, dibuat: t.dibuat })));
  const unit = {};
  for (const d of D) {
    const u = unit[d.ke] = unit[d.ke] || { unit: d.ke, disposisi: 0, laporan: 0, jam: [] };
    u.disposisi++; if (d.waktuLaporan) { u.laporan++; u.jam.push(menit(d.waktu, d.waktuLaporan) / 60); }
  }
  const putus = K.filter(k => k.penyetuju && k.diajukan).map(k => menit(k.diajukan, k.penyetuju.waktu));
  return {
    periodeHari: hari,
    aduan: {
      jumlah: T.length, selesai: T.filter(t => t.status === 'selesai').length, aktif: T.filter(t => t.status !== 'selesai').length,
      persenSelesai: T.length ? Math.round(100 * T.filter(t => t.status === 'selesai').length / T.length) : null,
      rataResponsMenit: rata(respons), rataSelesaiJam: tuntas.length ? Math.round(10 * tuntas.reduce((a, b) => a + b, 0) / tuntas.length) / 10 : null,
      perKanal: hitung(T, t => t.kanal), perKategori: hitung(T, t => t.kategori), perRuas: hitung(T, t => t.ruas).slice(0, 10),
      perUnit: Object.values(unit).map(u => ({ unit: u.unit, disposisi: u.disposisi, laporan: u.laporan, rataLaporanJam: u.jam.length ? Math.round(10 * u.jam.reduce((a, b) => a + b, 0) / u.jam.length) / 10 : null }))
        .sort((a, b) => b.disposisi - a.disposisi),
    },
    konten: {
      jumlah: K.length, perStatus: hitung(K, k => k.status), perTingkat: hitung(K, k => k.tingkat),
      rataPersetujuanMenit: rata(putus), dariAI: K.filter(k => k.olehAI).length,
    },
    kiriman: kr,
  };
}

module.exports = { ringkas };
