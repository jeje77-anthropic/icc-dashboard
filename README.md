# ICC · Corporate Communication Command Center (mockup)

Dashboard mockup with DEMO data.

- `index.html`: main page (neutral version, no company logos)
- `internal/index.html`: internal version with logos (open at `/internal`)
- `flowchart/`: activity flowcharts (PNG/PDF)
- `mockup/`: screenshots for slides
- `src/`: source modules used to build the two pages

Deploy: import this repository in Vercel (no build step; static files).


## Alamat
- `/` dan `/internal`: dashboard dengan nama asli ruas dan anak perusahaan
- `/umum`: versi tanpa nama perusahaan

## Backend
API tiket aduan ada di `api/` dan `lib/` (Vercel Functions + Upstash Redis). Dokumentasi: [docs/API.md](docs/API.md)
