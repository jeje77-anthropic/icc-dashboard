// Database utama (Postgres / Neon). Skema dibuat otomatis saat pertama dipakai.
const { Pool } = require('pg');

const URL_ = process.env.POSTGRES_URL || process.env.DATABASE_URL;
let pool = null, siapSkema = null;

function siap() { return Boolean(URL_); }
function getPool() {
  if (!pool) {
    const lokal = /localhost|127\.0\.0\.1|\/var\/run/.test(URL_);
    let cs = URL_;
    if (!lokal) { const u = new URL(URL_); u.searchParams.delete('sslmode'); u.searchParams.delete('channel_binding'); cs = u.toString(); }
    pool = new Pool({ connectionString: cs, max: 3, idleTimeoutMillis: 10000, ssl: lokal ? false : { rejectUnauthorized: true } });
  }
  return pool;
}

const SKEMA = `
CREATE TABLE IF NOT EXISTS pengguna (
  id          BIGSERIAL PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  nama        TEXT NOT NULL,
  unit        TEXT NOT NULL DEFAULT '',
  peran       TEXT NOT NULL,
  sandi       TEXT NOT NULL,
  aktif       BOOLEAN NOT NULL DEFAULT TRUE,
  dibuat      TIMESTAMPTZ NOT NULL DEFAULT now(),
  masuk_akhir TIMESTAMPTZ
);
CREATE TABLE IF NOT EXISTS sesi (
  token_hash  TEXT PRIMARY KEY,
  pengguna_id BIGINT NOT NULL REFERENCES pengguna(id) ON DELETE CASCADE,
  kedaluwarsa TIMESTAMPTZ NOT NULL,
  dibuat      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS tiket (
  nomor       TEXT PRIMARY KEY,
  kanal       TEXT NOT NULL,
  ruas        TEXT NOT NULL DEFAULT '—',
  status      TEXT NOT NULL,
  tahap       SMALLINT NOT NULL DEFAULT 0,
  data        JSONB NOT NULL,
  dibuat      TIMESTAMPTZ NOT NULL DEFAULT now(),
  diperbarui  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tiket_diperbarui ON tiket (diperbarui DESC);
CREATE TABLE IF NOT EXISTS nomor_harian (kode TEXT PRIMARY KEY, n INT NOT NULL);
CREATE TABLE IF NOT EXISTS audit (
  id          BIGSERIAL PRIMARY KEY,
  waktu       TIMESTAMPTZ NOT NULL DEFAULT now(),
  pengguna_id BIGINT,
  nama        TEXT,
  peran       TEXT,
  aksi        TEXT NOT NULL,
  objek       TEXT,
  ket         TEXT,
  ip          TEXT
);
CREATE INDEX IF NOT EXISTS audit_waktu ON audit (waktu DESC);
CREATE TABLE IF NOT EXISTS percobaan_masuk (kunci TEXT NOT NULL, waktu TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS percobaan_masuk_k ON percobaan_masuk (kunci, waktu);
CREATE TABLE IF NOT EXISTS kabar (
  id     BIGSERIAL PRIMARY KEY,
  waktu  TIMESTAMPTZ NOT NULL DEFAULT now(),
  nomor  TEXT NOT NULL,
  kanal  TEXT NOT NULL,
  ke     TEXT,
  teks   TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'simulasi'
);
-- Fase 3: konten dan persetujuan
CREATE TABLE IF NOT EXISTS konten (
  nomor       TEXT PRIMARY KEY,
  status      TEXT NOT NULL,
  tingkat     TEXT NOT NULL,
  pembuat_id  BIGINT,
  data        JSONB NOT NULL,
  dibuat      TIMESTAMPTZ NOT NULL DEFAULT now(),
  diperbarui  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS konten_diperbarui ON konten (diperbarui DESC);
CREATE TABLE IF NOT EXISTS media (
  id      TEXT PRIMARY KEY,
  nama    TEXT NOT NULL,
  jenis   TEXT NOT NULL,
  ukuran  INT NOT NULL,
  data    BYTEA NOT NULL,
  oleh    TEXT,
  dibuat  TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Fase 4: konektor kanal dan catatan pengiriman
CREATE TABLE IF NOT EXISTS konektor (
  kanal       TEXT PRIMARY KEY,
  mode        TEXT NOT NULL DEFAULT 'simulasi',
  diubah_oleh TEXT,
  diubah      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS kiriman (
  id      BIGSERIAL PRIMARY KEY,
  waktu   TIMESTAMPTZ NOT NULL DEFAULT now(),
  sumber  TEXT NOT NULL,
  ref     TEXT NOT NULL,
  kanal   TEXT NOT NULL,
  teks    TEXT NOT NULL,
  status  TEXT NOT NULL,
  ket     TEXT
);
CREATE INDEX IF NOT EXISTS kiriman_ref ON kiriman (ref);
-- Fase 5: jejak kerja agen AI di server
CREATE TABLE IF NOT EXISTS jejak_agen (
  id        BIGSERIAL PRIMARY KEY,
  waktu     TIMESTAMPTZ NOT NULL DEFAULT now(),
  jenis     TEXT NOT NULL,
  oleh      TEXT,
  model     TEXT NOT NULL,
  input     JSONB NOT NULL,
  hasil     JSONB NOT NULL,
  ms        INT
);
-- catatan audit tidak boleh diubah atau dihapus
CREATE OR REPLACE FUNCTION audit_tolak_ubah() RETURNS trigger AS $$ BEGIN RAISE EXCEPTION 'audit tidak boleh diubah'; END $$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS audit_kunci ON audit;
CREATE TRIGGER audit_kunci BEFORE UPDATE OR DELETE ON audit FOR EACH ROW EXECUTE FUNCTION audit_tolak_ubah();
`;

async function q(text, params) {
  if (!siapSkema) siapSkema = siapkan().catch(e => { siapSkema = null; throw e; });
  await siapSkema;
  return getPool().query(text, params);
}

async function klien() {
  if (!siapSkema) siapSkema = siapkan().catch(e => { siapSkema = null; throw e; });
  await siapSkema;
  return getPool().connect();
}

async function siapkan() {
  await getPool().query(SKEMA);
  await pindahDariRedis();
}

// Pindahkan tiket dan audit lama dari Redis (Fase 1) sekali saja.
async function pindahDariRedis() {
  const { rows } = await getPool().query('SELECT count(*)::int AS n FROM tiket');
  if (rows[0].n > 0) return;
  let redis;
  try { ({ redis } = require('./db')); if (!require('./db').siap()) return; } catch (e) { return; }
  try {
    const [tk, au] = await redis([['HGETALL', 'icc:tk'], ['LRANGE', 'icc:audit', 0, 1999]]);
    for (let i = 0; tk && i < tk.length; i += 2) {
      const t = JSON.parse(tk[i + 1]);
      await getPool().query('INSERT INTO tiket (nomor,kanal,ruas,status,tahap,data,dibuat,diperbarui) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING',
        [t.nomor, t.kanal, t.ruas || '—', t.status, t.tahap || 0, t, t.dibuat || new Date().toISOString(), t.diperbarui || new Date().toISOString()]);
    }
    for (const j of (au || []).slice().reverse()) {
      const a = JSON.parse(j);
      await getPool().query('INSERT INTO audit (waktu,nama,aksi,objek,ket) VALUES ($1,$2,$3,$4,$5)', [a.waktu, a.oleh || 'sistem', a.aksi, a.nomor || null, a.ket || null]);
    }
  } catch (e) { console.error('pindah dari redis gagal', e.message); }
}

module.exports = { siap, q, klien, getPool };
