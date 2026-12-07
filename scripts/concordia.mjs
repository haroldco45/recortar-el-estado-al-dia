// Robot del canal de La Concordia (@ConcordiaTV) — Recortar el Estado al Día — Vibras Positivas HM
// Trae sus videos y shorts más recientes. Los títulos con "CAPÍTULO N" se marcan solos en el tablero de las 20 medidas.
import { readFile, writeFile } from 'node:fs/promises';

const ARCHIVO = 'data/concordia.json';
const CANAL = 'https://www.youtube.com/@ConcordiaTV';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const TEXTO = x => x?.simpleText || x?.runs?.map(r => r.text).join('') || x?.content || '';

function recorrer(nodo, out) {
  if (!nodo || typeof nodo !== 'object') return;
  if (nodo.videoRenderer?.videoId) {
    const v = nodo.videoRenderer;
    out.push({ id: v.videoId, titulo: TEXTO(v.title), hace: TEXTO(v.publishedTimeText), vistas: TEXTO(v.shortViewCountText), duracion: TEXTO(v.lengthText), tipo: 'video' });
  }
  if (nodo.reelItemRenderer?.videoId) {
    const v = nodo.reelItemRenderer;
    out.push({ id: v.videoId, titulo: TEXTO(v.headline), vistas: TEXTO(v.viewCountText), tipo: 'short' });
  }
  if (nodo.shortsLockupViewModel) {
    const s = nodo.shortsLockupViewModel;
    const id = s.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId || (s.entityId || '').replace(/^shorts-shelf-item-/, '');
    const titulo = s.overlayMetadata?.primaryText?.content || s.accessibilityText || '';
    if (/^[\w-]{11}$/.test(id)) out.push({ id, titulo, vistas: s.overlayMetadata?.secondaryText?.content || '', tipo: 'short' });
  }
  for (const v of Object.values(nodo)) recorrer(v, out);
}

async function pestaña(ruta) {
  const r = await fetch(CANAL + ruta, { headers: { 'user-agent': UA, 'accept-language': 'es-CO,es;q=0.9' }, signal: AbortSignal.timeout(20000) });
  const html = await r.text();
  const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
  if (!m) { console.log('sin ytInitialData en', ruta); return []; }
  const out = []; recorrer(JSON.parse(m[1]), out);
  return out;
}

async function main() {
  let previo = { items: [] };
  try { previo = JSON.parse(await readFile(ARCHIVO, 'utf8')); } catch {}
  const mapa = new Map((previo.items || []).map(v => [v.id, v]));
  const nuevos = [];
  for (const ruta of ['/videos', '/shorts']) {
    try {
      for (const v of await pestaña(ruta)) {
        if (!v.titulo) continue;
        const prev = mapa.get(v.id);
        if (prev) { Object.assign(prev, { vistas: v.vistas || prev.vistas, hace: v.hace || prev.hace }); continue; }
        v.canal = 'La Concordia';
        v.visto = new Date().toISOString();
        mapa.set(v.id, v); nuevos.push(v);
      }
    } catch (e) { console.log('fallo', ruta, e.message); }
  }
  // Los más nuevos primero: lo recién visto por el robot arriba; dentro del canal se respeta el orden de YouTube
  const items = [...mapa.values()].sort((a, b) => new Date(b.visto) - new Date(a.visto)).slice(0, 60);
  await writeFile(ARCHIVO, JSON.stringify({ actualizado: new Date().toISOString(), items }, null, 1));
  console.log('videos de La Concordia:', items.length, 'nuevos:', nuevos.length);
}
main().catch(e => { console.error(e); process.exit(1); });
