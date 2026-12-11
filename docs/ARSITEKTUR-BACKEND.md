# Rancangan backend ICC · Corporate Communication Command Center

Dokumen ini merancang backend untuk **seluruh** menu dashboard. Bagian yang **sudah berjalan** ditandai ✅, sisanya rancangan.

## 1. Prinsip

1. **AI menyiapkan, manusia memutuskan.** Tidak ada info publik atau balasan yang terkirim tanpa persetujuan petugas sesuai jenjang.
2. **Satu sumber data.** Semua menu membaca dan menulis ke backend yang sama, bukan menyimpan data sendiri-sendiri.
3. **Semua aksi teraudit.** Setiap perubahan mencatat siapa, apa, kapan, dari mana. Catatan audit tidak bisa diubah.
4. **Data pribadi dilindungi** sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi: nomor HP, plat, dan identitas pelapor disamarkan di tampilan dan tidak pernah masuk balasan publik.
5. **Bisa jalan bertahap.** Setiap modul bisa dihidupkan sendiri tanpa menunggu modul lain.

## 2. Arsitektur

```
Sumber data             Lapisan masuk              Inti backend                         Penyimpanan
-----------             -------------              ------------                         -----------
TCC / JMTC, CCTV  ──►  Konektor (jadwal/webhook) ─► Antrean kejadian ─► Layanan modul ─►  Postgres (data utama)
Medsos (X, Meta,       normalisasi + saring          (Queues)          (API /api/*)       Redis (cache, realtime)
TikTok), WhatsApp,     data pribadi                                    Alur persetujuan   Blob (gambar, poster)
call center, media,                                                    (Workflows)        Log audit (append-only)
aplikasi                                                               Agen AI (AI Gateway)
                                                       ▲
Dashboard (petugas, unit, pimpinan) ── login SSO ── API + hak akses per peran
                                                       ▼
Kanal keluar: X, Instagram, Facebook, TikTok, WhatsApp, VMS, website, aplikasi, Waze  (pengiriman lewat antrean, dengan coba ulang)
```

| Lapisan | Teknologi yang diusulkan | Status |
|---|---|---|
| Hosting & API | Vercel Functions (Node.js), folder `api/` | ✅ berjalan |
| Data utama | Postgres (Neon dari Vercel Marketplace) untuk data relasional: pengguna, tiket, konten, persetujuan, audit | rancangan |
| Cache & realtime | Upstash Redis (`icc-riwayat`, Singapura) | ✅ berjalan (tiket + sinkron) |
| Berkas | Vercel Blob (privat) untuk poster, foto, lampiran aduan | rancangan |
| Antrean | Vercel Queues untuk data masuk dan pengiriman ke kanal | rancangan |
| Alur persetujuan | Vercel Workflow (bisa menunggu persetujuan berjam-jam tanpa hilang) | rancangan |
| Jadwal | Vercel Schedules untuk menarik data media, TCC, dan pengingat SLA | rancangan |
| AI | AI Gateway (model bisa diganti tanpa ubah kode, tercatat penggunaannya) | rancangan |
| Login | SSO kantor (OIDC / Microsoft Entra ID) + peran | rancangan |

Catatan: data tiket saat ini disimpan di Redis supaya cepat jalan. Saat login dan banyak modul aktif, data utama dipindah ke Postgres dan Redis dipakai untuk cache dan notifikasi realtime.

## 3. Rancangan per menu

| Menu | Tugas backend | Endpoint utama | Tabel / data | Status |
|---|---|---|---|---|
| **Login** | SSO kantor, sesi, keluar | `/api/auth/login`, `/api/auth/callback`, `/api/auth/keluar`, `/api/saya` | `pengguna`, `sesi` | rancangan |
| **Command Center** | Ringkasan dari semua modul; live aduan dan status ruas realtime | `GET /api/ringkasan`, `GET /api/live` (SSE) | baca dari modul lain | rancangan (live aduan ✅ simulasi) |
| **Agen AI** | Menjalankan agen: klasifikasi, verifikasi data TCC, penyusun draf, penantang, kanal, evaluasi; status kerja tiap agen | `GET /api/agen`, `POST /api/agen/{id}/jeda`, `GET /api/agen/jejak/{event}` | `agen_tugas`, `agen_jejak` | rancangan |
| **Social Listening & Sentimen** | Tarik mention, hitung sentimen dan isu, teruskan ke Percakapan Medsos | `GET /api/listening`, `GET /api/listening/isu`, `POST /api/listening/{id}/teruskan` | `mention`, `isu` | rancangan |
| **Media & Reputasi** | Tarik berita online, klaster isu, skor reputasi | `GET /api/media`, `GET /api/media/klaster` | `berita`, `klaster` | rancangan |
| **Operasional (TCC)** | Terima data kejadian, lajur, antrean, cuaca dari TCC; jadi dasar fakta semua info | `POST /api/tcc/kejadian` (webhook), `GET /api/ruas`, `GET /api/ruas/{id}` | `kejadian`, `status_ruas` | rancangan (daftar ruas resmi ✅ di `/api/referensi`) |
| **Multichannel Publishing** | Simpan draf, validasi kelengkapan, kirim ke kanal setelah disetujui, catat jangkauan | `POST /api/konten`, `PATCH /api/konten/{id}`, `POST /api/konten/{id}/terbit` | `konten`, `konten_kanal`, `pengiriman` | rancangan |
| **Review & Approval** | Jenjang Krisis / Sensitif / Rutin, pengganti, batas waktu, naik otomatis | `GET /api/persetujuan`, `POST /api/persetujuan/{id}/setujui`, `/tolak`, `/revisi` | `persetujuan`, `aturan_jenjang` | rancangan |
| **Percakapan Medsos** | Utas per pengguna, balasan, pindah DM, kunci satu petugas | `GET /api/utas`, `POST /api/utas/{id}/balas`, `/ambil`, `/selesai` | `utas`, `pesan` | sebagian ✅ (lewat tiket) |
| **Manajemen Aduan Publik** | Tiket, tahap, disposisi, laporan unit, eskalasi, kabar ke pelapor, lacak | `/api/tiket`, `/api/tiket/{nomor}`, `/api/tiket/{nomor}/aksi`, `/api/lacak` | `tiket`, `disposisi`, `kabar` | ✅ berjalan |
| **Portal unit / anak usaha** | Unit melihat disposisi untuknya dan mengirim laporan sendiri | `GET /api/unit/disposisi`, `POST /api/unit/disposisi/{id}/laporan` | pakai `disposisi` | rancangan |
| **Communication Analytics** | Hitung waktu tiap tahap, ketepatan, jangkauan, SLA aduan; simpan saran yang diterima | `GET /api/analitik/kejadian`, `/mingguan`, `/aduan`, `POST /api/analitik/saran/{id}` | `metrik_harian`, `saran` | rancangan |
| **Audit & Governance** | Jejak semua aksi, ekspor | `GET /api/audit`, `GET /api/audit/ekspor` | `audit` (append-only) | ✅ berjalan (tiket) |
| **Pengaturan & Pengguna** | Pengguna, peran, hak akses, jenjang persetujuan, kanal, sumber data, ruas & anak usaha | `/api/pengguna`, `/api/peran`, `/api/jenjang`, `/api/kanal`, `/api/referensi` | `pengguna`, `peran`, `hak`, `aturan_jenjang`, `kanal`, `referensi` | sebagian ✅ (`/api/referensi`) |

## 4. Data utama

```
pengguna(id, nama, email, unit, peran_id, aktif)
peran(id, nama) ─< hak(peran_id, kode)                 kode: input_kejadian, balas_medsos, setujui_rutin, setujui_penting, setujui_kritis, disposisi, kelola_pengguna, ubah_aturan_agen, ...
kejadian(id, ruas, km, jenis, tingkat, sumber, status, dibuat)            ← dari TCC
konten(id, kejadian_id, jenis, isi, tingkat, status, pembuat, dibuat)     ─< konten_kanal(konten_id, kanal, isi, status, terkirim, jangkauan)
persetujuan(id, konten_id, jenjang, penyetuju, pengganti, batas, keputusan, waktu)
utas(id, kanal, akun, status, petugas, tiket_nomor) ─< pesan(id, utas_id, dari, isi, waktu)
tiket(nomor, kanal, pelapor_samaran, isi, kategori, ruas, tahap, status, dibuat) ─< disposisi(id, tiket, unit, sifat, batas, status, laporan) 
                                                                              ─< kabar(id, tiket, isi, kanal, status)
mention(id, kanal, akun, isi, sentimen, isu_id) · berita(id, media, judul, url, sentimen, klaster_id)
agen_jejak(id, kejadian_id, agen, input, output, keputusan, waktu)
audit(id, waktu, pengguna, aksi, objek, detail, ip)   — hanya tambah, tidak bisa diubah/dihapus
```

## 5. Peran dan hak akses

Sama dengan halaman **Pengaturan → Peran & hak akses**: Admin Sistem, Pimpinan CC, Supervisor / Approver, Petugas CC, Petugas TCC, Unit / Anak usaha.
Backend memeriksa hak di **setiap** endpoint, bukan hanya menyembunyikan tombol. Aturan yang dikunci:

- Info **KRITIS** hanya boleh disetujui Supervisor atau Pimpinan CC.
- Aturan agen hanya boleh diubah Admin atau Pimpinan CC.
- **AI tidak punya hak menyetujui atau mengirim.**
- Unit / anak usaha hanya melihat disposisi untuk unitnya.

## 6. Alur data utama

1. **Masuk:** TCC, medsos, WA, call center, media → konektor → saring data pribadi → antrean.
2. **Pahami:** agen klasifikasi & routing → cocokkan dengan data TCC (data yang tidak cocok ditahan) → kejadian atau tiket.
3. **Susun:** agen penyusun membuat draf per kanal → agen verifikasi cek angka (KM, jam, lajur) → agen penantang cek nada.
4. **Setujui:** workflow persetujuan sesuai tingkat; lewat batas waktu → naik ke pengganti.
5. **Kirim:** antrean pengiriman ke tiap kanal, coba ulang bila gagal, catat jangkauan.
6. **Layani:** balasan dan tiket aduan → disposisi → laporan unit → kabar penyelesaian.
7. **Nilai:** analytics menghitung waktu dan kualitas tiap kejadian; saran yang diterima menjadi aturan agen berikutnya.
8. **Awasi:** semua langkah masuk audit.

## 7. Integrasi luar

| Kanal / sumber | Jalur resmi | Catatan |
|---|---|---|
| X | X API | Posting dan membaca mention lewat API berbayar |
| Instagram, Facebook, Threads | Meta Graph API / Threads API | Akun Bisnis, aplikasi Meta, perlu lolos App Review |
| TikTok | Content Posting API | Perlu audit aplikasi dari TikTok |
| WhatsApp | WhatsApp Business Platform | Pesan keluar memakai template yang disetujui Meta |
| TCC / JMTC, CCTV, VMS | API internal perusahaan | Perlu akses dari tim IT |
| Call center, aplikasi | API / ekspor CRM internal | Perlu akses dari tim IT |
| Media online | Penyedia media monitoring atau RSS | Pilih sesuai kontrak |

Kunci API disimpan sebagai environment variable di Vercel, tidak pernah di kode atau di browser.

## 8. Keamanan & operasional

- Login SSO kantor; sesi berbatas waktu; Vercel Deployment Protection untuk lingkungan uji.
- Batas jumlah permintaan per pengguna; validasi semua input di server (sudah diterapkan di API tiket).
- Data pribadi disamarkan saat masuk; akses data asli hanya untuk peran tertentu dan tercatat di audit.
- Cadangan database harian; retensi audit minimal sesuai kebijakan perusahaan.
- Pemantauan: log Vercel, notifikasi bila konektor atau pengiriman gagal.

## 9. Tahapan pembangunan

| Fase | Isi | Status |
|---|---|---|
| 1 | Tiket aduan, disposisi, laporan unit, kabar, lacak, audit tiket, referensi ruas & anak usaha, sinkron antarpetugas | ✅ selesai |
| 2 | Login email + kata sandi, peran & hak akses di server, data tiket di Postgres, audit dengan nama petugas | ✅ selesai (SSO kantor menyusul bila akses Entra ID tersedia) |
| 3 | Multichannel Publishing + Review & Approval (workflow), penyimpanan poster, portal unit | ✅ selesai (poster disimpan di Postgres, ≤ 2 MB) |
| 4 | Konektor: TCC, medsos, WhatsApp, call center, media; Percakapan Medsos penuh | ✅ kerangka selesai: X, Facebook, Instagram, Threads siap memakai akun Anda; webhook masuk umum & Meta. Semua mulai dalam mode simulasi |
| 5 | Agen AI di backend (AI Gateway), Communication Analytics dari data nyata | ✅ selesai (AI aktif setelah `AI_GATEWAY_MODEL` diisi; tanpa itu memakai template terverifikasi) |
