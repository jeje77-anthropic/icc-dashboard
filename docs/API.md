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
| GET | `/api/lacak?nomor=` | Status tiket untuk pelapor, tanpa catatan internal |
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
