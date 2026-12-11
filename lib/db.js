// Akses database (Upstash Redis lewat REST API).
const URL_ = process.env.KV_REST_API_URL, TOKEN = process.env.KV_REST_API_TOKEN;

function siap() { return Boolean(URL_ && TOKEN); }

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  const out = await r.json();
  out.forEach(x => { if (x && x.error) throw new Error(x.error); });
  return out.map(x => x.result);
}

const toObj = a => { const o = {}; for (let i = 0; a && i < a.length; i += 2) o[a[i]] = a[i + 1]; return o; };

module.exports = { siap, redis, toObj };
