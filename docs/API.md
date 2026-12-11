# Backend ICC · API tiket aduan

Backend berjalan sebagai Vercel Functions (Node.js) di folder `api/`, dengan logika di `lib/` dan database Upstash Redis (`icc-riwayat`, Singapura).
Semua respons berbentuk JSON: `{ "ok": true, ... }` atau `{ "ok": false, "error": "..." }`.
Header opsional `x-petugas: <nama>` dipakai untuk mencatat siapa yang melakukan aksi.

## Tahap tiket

`Diterima → Ditanggapi → Didisposisi → Laporan unit → Selesai`

Tahap dihitung server dari isi tiket:

| Tahap | Kondisi |
|---|---|
| Diterima | tiket dibuat |
| Ditanggapi | sudah ada balasan petugas |
| Didisposisi | ada disposisi ke unit / anak usaha |
| Laporan unit | semua disposisi sudah mengirim laporan penyelesaian |
| Selesai | tiket ditutup |

## Endpoint

| Metode | Alamat | Kegunaan |
|---|---|---|
| GET | `/api/status` | Cek backend dan database |
| GET | `/api/tiket?status=aktif\|selesai&ruas=&unit=&kanal=` | Daftar tiket |
| POST | `/api/tiket` | Buat tiket. Body: `kanal` (X, IG, FB, TT, TH, YT, WA, CC, APP), `pelapor`, `isi`, `kategori`, `ruas`, `utas?`, `nomor?`. Nomor dibuat server (`AD-YYMMDD-0001`) bila kosong |
| GET | `/api/tiket/{nomor}` | Detail tiket: pesan, disposisi, riwayat, saran disposisi |
| POST | `/api/tiket/{nomor}/aksi` | Aksi pada tiket (lihat di bawah) |
| GET | `/api/lacak?nomor=&kode=` | Status tiket untuk pelapor, tanpa catatan internal. Wajib `kode` = 6 karakter `kodeLacak` dari detail tiket (diberikan petugas ke pelapor) |
| GET | `/api/referensi` | Ruas resmi, ruas konstruksi, anak usaha pendukung, aturan disposisi |
| GET | `/api/referensi?ruas=&kategori=` | Saran tujuan disposisi |
| GET | `/api/audit?n=100` | Jejak aksi (siapa, apa, kapan) |
| GET | `/api/audit?jenis=kabar` | Kabar ke pelapor yang tercatat (simulasi) |
| GET/POST/DELETE | `/api/riwayat` | Sinkron tampilan dashboard antarpetugas |

## Aksi tiket (`POST /api/tiket/{nomor}/aksi`)

| `aksi` | Data | Aturan server |
|---|---|---|
| `balas` | `teks` | Tidak boleh memuat data pribadi; X maks 280 karakter |
| `disposisi` | `ke`, `sifat`, `batas`, `catatan`, `kabari` (default true), `teks?` | Tidak boleh dobel ke unit yang sama. Bila `kabari`, kabar "aduan dicatat nomor … diteruskan ke …" ikut dicatat |
| `laporan_unit` | `ke`, `laporan`, `unit?` | Harus ada disposisi ke unit itu yang masih menunggu. Bila semua unit sudah melapor, respons berisi `drafKabarSelesai` |
| `eskalasi` | `ke`: Pimpinan CC / Corporate Secretary / Direksi | |
| `selesai` | `cara`: `tuntas` atau `tiket`, `teks?` | `tiket` hanya boleh bila semua unit sudah melapor |
| `buka_ulang` | | Hanya untuk tiket yang sudah selesai |

Tiket yang sudah selesai menolak aksi lain (409). Bila tiket belum ada di server, sertakan `snap` (`kanal, pelapor, isi, kategori, ruas, utas`) supaya server membuatnya dulu.

## Contoh

```bash
curl -X POST https://<alamat>/api/tiket -H 'content-type: application/json' \
  -d '{"kanal":"X","pelapor":"@contoh","isi":"Antrean GT panjang","kategori":"Antrean gerbang","ruas":"Japek · GT Cikampek Utama"}'

curl -X POST https://<alamat>/api/tiket/AD-261211-0001/aksi -H 'content-type: application/json' -H 'x-petugas: Sari' \
  -d '{"aksi":"disposisi","ke":"Regional · PT Jasamarga Transjawa Tol"}'
```

## Batasan saat ini

- Kabar ke pelapor **dicatat, belum dikirim** ke X/IG/WA sungguhan (status `simulasi`).
- **Belum ada login.** Siapa pun yang tahu alamatnya bisa memanggil API. Batasi lewat Vercel Deployment Protection atau tambahkan login sebelum dipakai dengan data asli.
- Data contoh (DEMO).

## Fase 2: login, peran & hak akses (Postgres)

Pengguna yang sedang masuk ikut dikirim di `/api/auth/status`. Semua endpoint di bawah memakai sesi cookie `icc_sesi` (HttpOnly, Secure, 12 jam). Endpoint tiket, audit, riwayat dan pengguna wajib masuk.

| Endpoint | Siapa | Keterangan |
|---|---|---|
| `GET /api/auth/status` | publik | `perluSetup` (belum ada pengguna) dan pengguna yang sedang masuk |
| `POST /api/auth/setup` | publik, sekali | `{kode, nama, email, sandi}`. `kode` harus sama dengan variabel `ICC_KODE_SETUP` di Vercel. Membuat Admin Sistem pertama |
| `POST /api/auth/masuk` | publik | `{email, sandi}`. Maks 10 percobaan gagal per 15 menit per email dan per IP |
| `POST /api/auth/keluar` | semua | hapus sesi |
| `GET/POST /api/pengguna` | `kelola_pengguna` | daftar / tambah pengguna |
| `PATCH /api/pengguna?id={id}` | `kelola_pengguna` | `{nama, unit, peran, aktif, sandi}`. Ganti peran, nonaktif atau reset sandi mengeluarkan sesi orang itu. Admin aktif terakhir tidak bisa diturunkan |

Hak per aksi tiket: `balas`/`selesai` → hak balas; `disposisi`/`buka_ulang` → hak disposisi; `eskalasi` → balas atau disposisi;
`laporan_unit` → hak disposisi, atau pengguna peran Unit untuk disposisi yang ditujukan ke unitnya. Pengguna Unit hanya melihat tiket untuk unitnya.
`/api/audit` butuh `lihat_audit`. Hapus riwayat demo hanya Admin Sistem.

Data: tabel `pengguna`, `sesi` (hanya hash token), `tiket` (JSONB), `nomor_harian`, `audit` (tidak bisa diubah/dihapus, dikunci trigger), `kabar`, `percobaan_masuk`.
Kata sandi disimpan sebagai hash scrypt. Tiket dan audit lama dari Redis dipindahkan otomatis sekali saat tabel tiket masih kosong.

## Fase 3–5: konten, konektor, agen AI, analitik

Semua alamat `/api/*` dilayani satu fungsi (`api/index.js`) supaya muat batas 12 fungsi Vercel Hobby. Kode tiap rute ada di `lib/rute/`.

### Konten & persetujuan (Fase 3)
| Metode | Alamat | Hak | Keterangan |
|---|---|---|---|
| GET | `/api/konten?status=menunggu\|selesai` | lihat | Daftar konten. Konten menunggu membawa `batas`, `lewat`, `naikKe`. |
| POST | `/api/konten` | membuat konten | `{judul, tingkat: KRITIS\|PENTING\|INFO, teks, kanal:[X,IG,WA,...], perKanal?, lampiran?:[idMedia], olehAI?, ajukan?}` → nomor `KT-YYMMDD-0001`. |
| GET | `/api/konten/{nomor}` | lihat | Satu konten beserta riwayat dan hasil kiriman. |
| POST | `/api/konten/{nomor}/aksi` | lihat + aturan di bawah | `aksi`: `ajukan`, `ubah {teks}`, `setujui`, `tolak {catatan}`, `revisi {catatan}`, `eskalasi {ke?}`. |
| POST | `/api/media` | membuat konten | `{nama, jenis: image/png\|jpeg\|webp, data: base64}`, maksimal 2 MB, isi berkas dicek. |
| GET | `/api/media/{id}` | masuk, atau tautan bertanda tangan | Tautan bertanda tangan berlaku 1 jam (dipakai Instagram saat terbit). |

Aturan persetujuan:
- KRITIS butuh hak `setujui_kritis` (batas 10 menit, lalu naik ke Supervisor shift); PENTING `setujui_penting` (30 menit → Pimpinan CC); INFO `setujui_rutin` (60 menit → Supervisor / Approver).
- **Pembuat tidak boleh memutuskan konten buatannya sendiri.** AI tidak pernah menyetujui.
- `setujui` langsung menerbitkan lewat konektor. Kanal yang belum dihubungkan tercatat `simulasi`.

### Konektor (Fase 4)
| Metode | Alamat | Hak | Keterangan |
|---|---|---|---|
| GET | `/api/konektor` | lihat | Status kanal keluar dan webhook masuk, termasuk nama kunci yang belum diisi. |
| PATCH | `/api/konektor?kanal=X` | Admin Sistem | `{mode: simulasi\|terhubung}`. `terhubung` ditolak bila kunci belum lengkap. |
| GET/POST | `/api/masuk/meta` | tanda tangan Meta | Verifikasi langganan (`META_VERIFY_TOKEN`) dan komentar FB/IG serta pesan WhatsApp → tiket (`META_APP_SECRET`). |
| POST | `/api/masuk/umum` | tanda tangan HMAC | Header `x-icc-signature: sha256=<HMAC-SHA256(body, ICC_WEBHOOK_SECRET)>`, body `{kanal, pelapor, isi, ruas?, kategori?}` → tiket. |

Kunci akses akun Anda diisi di **Vercel → Settings → Environment Variables** (jangan dikirim lewat chat), lalu Admin Sistem menekan **Hubungkan** di Pengaturan → Kanal & sumber data.

| Kanal | Variabel |
|---|---|
| X | `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_SECRET` (OAuth 1.0a, izin Read and Write) |
| Facebook Page | `META_PAGE_ID`, `META_PAGE_TOKEN` |
| Instagram | `IG_USER_ID`, `META_PAGE_TOKEN` (akun Bisnis; wajib gambar) |
| Threads | `THREADS_USER_ID`, `THREADS_TOKEN` |
| WhatsApp | `WA_PHONE_ID`, `WA_TOKEN` (untuk membalas pelapor) |
| Aplikasi pelanggan (Travoy) | `APP_API_URL`, `APP_API_KEY` (dari tim aplikasi) |
| Webhook | `ICC_WEBHOOK_SECRET`; Meta: `META_APP_SECRET`, `META_VERIFY_TOKEN` |
| Versi Graph API | `META_API_VERSION` (bawaan `v23.0`) |

### Agen AI & analitik (Fase 5)
| Metode | Alamat | Hak | Keterangan |
|---|---|---|---|
| POST | `/api/agen/draf` | membalas / input kejadian / disposisi | `{kejadian:{jenis, ruas, km, arah, lajur, jam, selesai, estimasi, saran, korban, pendukung[]}, kanal[], periksa?:{kanal:teks}}` → draf per kanal, hasil verifikasi, catatan penantang. Tidak pernah menerbitkan. |
| GET | `/api/agen/jejak?n=30` | lihat_audit | Jejak kerja agen (input, hasil, model, durasi). |
| GET | `/api/agen/status` | lihat | AI aktif atau memakai template. |
| GET | `/api/analitik?hari=30` | lihat | Aduan (jumlah, selesai, respons pertama, waktu selesai, per kanal/kategori/ruas/unit), konten (status, tingkat, waktu persetujuan), kiriman. |

AI memakai Vercel AI Gateway (`AI_GATEWAY_MODEL`, mis. ID model dari daftar model AI Gateway; autentikasi OIDC Vercel otomatis atau `AI_GATEWAY_API_KEY`). Setiap angka di draf AI harus ada di data kejadian; draf yang gagal diganti draf dashboard/template.

### Format kiriman ke aplikasi pelanggan (Travoy)
Usulan kontrak untuk tim aplikasi. Saat konten disetujui dan kanal `APP` terhubung, server mengirim:

```
POST {APP_API_URL}
Authorization: Bearer {APP_API_KEY}
{
  "id": "KT-261211-0001",
  "jenis": "info_lalu_lintas",
  "judul": "Kecelakaan Japek KM 47",
  "notifikasi": "Rute Anda melewati ... (≤ 160 karakter)",
  "kartuBeranda": { "judul": "...", "teks": "...", "tampilSampai": "ditutup" },
  "detail": { "teks": "..." },
  "sasaran": { "ruas": "Jakarta–Cikampek", "arah": "Cikampek", "kmDari": 32, "kmSampai": 47 }
}
```
Balasan yang diharapkan: `{"id": "<id di aplikasi>"}`. Notifikasi hanya untuk pengguna yang rute atau lokasinya di `sasaran`. Kartu beranda tampil sampai info lalu lintas normal diterbitkan.


## Masuk langsung
Secara bawaan halaman login hanya berisi satu tombol **Masuk** (akun bersama `Petugas ICC`, peran Admin Sistem). Untuk kembali ke login email + kata sandi per petugas, tambahkan env `ICC_MASUK_LANGSUNG=0` di Vercel lalu redeploy.
