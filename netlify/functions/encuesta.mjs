// Encuesta ciudadana — Netlify Functions + Netlify Blobs — Vibras Positivas HM
// GET  /api/encuesta            -> { p1:[...], p2:[...] }
// POST /api/encuesta {p,o,id}   -> registra o cambia el voto de ese celular y devuelve el conteo
export const config = { path: '/api/encuesta' };

const OPCIONES = { p1: 3, p2: 4 };
const vacio = () => Object.fromEntries(Object.entries(OPCIONES).map(([k, n]) => [k, Array(n).fill(0)]));
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function abrir() {
  // Se abre en cada petición (el token de Blobs vence)
  const { getStore } = await import('@netlify/blobs');
  return getStore({ name: 'encuesta-recortar-estado', consistency: 'strong' });
}
async function conteo(s) {
  const c = (await s.get('conteo', { type: 'json' })) || {};
  const base = vacio();
  for (const k of Object.keys(base)) if (Array.isArray(c[k])) base[k] = base[k].map((_, i) => Math.max(0, +c[k][i] || 0));
  return base;
}

export default async (req) => {
  try {
    const s = await abrir();
    if (req.method === 'GET') return json(await conteo(s));
    if (req.method !== 'POST') return json({ error: 'método' }, 405);
    const { p, o, id } = await req.json().catch(() => ({}));
    if (!(p in OPCIONES) || !Number.isInteger(o) || o < 0 || o >= OPCIONES[p] || !/^[\w-]{6,64}$/.test(String(id || ''))) return json({ error: 'datos' }, 400);
    const claveVoto = 'v/' + id;
    const votos = (await s.get(claveVoto, { type: 'json' })) || {};
    const c = await conteo(s);
    if (votos[p] === o) return json(c);
    if (Number.isInteger(votos[p]) && c[p][votos[p]] > 0) c[p][votos[p]]--;
    c[p][o]++;
    votos[p] = o;
    await s.setJSON(claveVoto, votos);
    await s.setJSON('conteo', c);
    return json(c);
  } catch (e) {
    return json({ error: 'servidor' }, 500);
  }
};
