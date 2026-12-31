// Guarda as carreiras sincronizadas (Cloudflare Worker com banco D1 ligado em DB).
// O conteúdo chega cifrado pelo jogo com o código do jogador: aqui só há texto ilegível.
const LIM = 1500000, MAX = 24, NOVOS = 15;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Base, X-Meta', 'Access-Control-Expose-Headers': 'X-Rev', 'Access-Control-Max-Age': '86400' };
const resp = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const b64 = s => /^[A-Za-z0-9+/]+={0,2}$/.test(s);
export default {
  async fetch(q, env) {
    if (q.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const m = new URL(q.url).pathname.match(/^\/s\/([0-9a-f]{32})(?:\/([0-9a-z]{6,24}))?$/); if (!m) return resp({ e: 'caminho' }, 404);
    const [, id, k] = m, db = env.DB;
    try {
      if (q.method === 'GET' && !k) { const { results } = await db.prepare('SELECT k, r, m, del, t FROM saves WHERE id = ?').bind(id).all(); return resp({ L: results }); }
      if (q.method === 'GET') { const x = await db.prepare('SELECT r, d FROM saves WHERE id = ? AND k = ? AND del = 0').bind(id, k).first(); return x ? new Response(x.d, { headers: { ...CORS, 'Content-Type': 'text/plain', 'X-Rev': String(x.r), 'Cache-Control': 'no-store' } }) : resp({ e: 'nada' }, 404); }
      if (q.method === 'DELETE' && !k) { await db.prepare('DELETE FROM saves WHERE id = ?').bind(id).run(); return resp({ ok: 1 }); }
      const base = Number(q.headers.get('X-Base')); if (!Number.isInteger(base) || base < 0) return resp({ e: 'base' }, 400);
      if (q.method === 'DELETE') { const r = await db.prepare("UPDATE saves SET del = 1, r = r + 1, d = '', t = ? WHERE id = ? AND k = ? AND r = ?").bind(Date.now(), id, k, base).run(); return r.meta.changes ? resp({ r: base + 1 }) : resp({ e: 'mudou' }, 409); }
      if (q.method !== 'PUT') return resp({ e: 'metodo' }, 405);
      const meta = q.headers.get('X-Meta') || ''; if (+q.headers.get('Content-Length') > LIM) return resp({ e: 'grande' }, 413);
      const d = await q.text(); if (!d || d.length > LIM || meta.length > 1500) return resp({ e: 'grande' }, 413); if (!b64(d) || !b64(meta)) return resp({ e: 'formato' }, 400);
      if (base) { const r = await db.prepare('UPDATE saves SET r = r + 1, m = ?, d = ?, del = 0, t = ? WHERE id = ? AND k = ? AND r = ?').bind(meta, d, Date.now(), id, k, base).run(); return r.meta.changes ? resp({ r: base + 1 }) : resp({ e: 'mudou' }, 409); }
      const { n } = await db.prepare('SELECT COUNT(*) AS n FROM saves WHERE id = ?').bind(id).first(); if (n >= MAX) return resp({ e: 'cheio' }, 413);
      if (!n) {   // código novo: poucos por dia em cada conexão, para ninguém encher o banco
        const dia = new Date().toISOString().slice(0, 10), h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(dia + (q.headers.get('CF-Connecting-IP') || ''))), ip = [...new Uint8Array(h)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
        const [, c] = await db.batch([db.prepare('DELETE FROM novos WHERE dia < ?').bind(dia), db.prepare('INSERT INTO novos (dia, ip, n) VALUES (?, ?, 1) ON CONFLICT (dia, ip) DO UPDATE SET n = n + 1 RETURNING n').bind(dia, ip)]); if (c.results[0].n > NOVOS) return resp({ e: 'espera' }, 429);
      }
      const r = await db.prepare('INSERT INTO saves (id, k, r, m, d, del, t) VALUES (?, ?, 1, ?, ?, 0, ?) ON CONFLICT DO NOTHING').bind(id, k, meta, d, Date.now()).run(); return r.meta.changes ? resp({ r: 1 }) : resp({ e: 'mudou' }, 409);
    } catch (e) { return resp({ e: 'servidor' }, 500); }
  },
};
