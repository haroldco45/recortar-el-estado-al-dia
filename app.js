/* Recortar el Estado al Día — Vibras Positivas HM */
'use strict';
const URL_APP = 'https://recortar-el-estado-al-dia.netlify.app/';
// Los datos del robot se leen directo de GitHub (sus commits no gastan créditos de Netlify); si falla, copia local
const RAW = 'https://raw.githubusercontent.com/haroldco45/recortar-el-estado-al-dia/main/';
const TZ = 'America/Bogota';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idioma ---------- */
const T = {
  es: {
    nav_dir:'12 directrices',
    di_t:'Las 12 directrices del recorte', di_i:'El 26 de diciembre el presidente firmó un memorando para bajar 40 % el costo de la burocracia. Aquí seguimos cada orden: qué dice, qué falta para cumplirla y cómo va.',
    di_reloj:'Tiempo que queda para expedir los decretos', di_dias:'días', di_horas:'horas', di_min:'min', di_seg:'seg', di_reloj_pie:'Las facultades duran seis meses y vencen en junio de 2027. El contador cuenta hasta el 24 de junio, seis meses después de la sanción de la ley; es un cálculo de esta app.', di_vencido:'Las facultades ya vencieron.',
    est_anunciada:'Anunciada', est_decreto:'Con decreto', est_demandada:'Demandada',
    di_n:'Directriz {n}', di_ley:'Lo que ya dice la ley', di_falta:'Qué falta para cumplirla', di_noticias:'Últimas noticias', di_aviso_dec:'El robot vio una noticia que habla de un decreto. El estado cambia cuando se verifique.', di_aviso_dem:'El robot vio una noticia que habla de una demanda. El estado cambia cuando se verifique.',
    di_regla:'Anunciada: está la orden. Con decreto: ya salió la norma. Cumplida: se comprobó con cifras oficiales. Demandada: hay una demanda admitida. Los estados los cambia una persona después de verificar, no el robot.',
    cr_t:'¿Y las 20 medidas de La Concordia?', cr_i:'Estas son las que La Concordia ya publicó, comparadas con el memorando del Gobierno.', cr_puede:'Podría entrar', cr_no:'Por fuera',
    nav_hoy:'Hoy', nav_medidas:'Las 20 medidas', nav_recorte:'Arme su recorte', nav_encuesta:'Encuesta', nav_verdad:'Verdad o mito', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Seguimiento ciudadano · 12 directrices · 20 medidas',
    hero_titulo:'¿Se puede recortar el Estado para no subir los impuestos?',
    hero_sub:'La Concordia propone 20 medidas para no necesitar una reforma tributaria. El Gobierno ordenó bajar 40 % el costo de la burocracia y promete ahorrar $24 billones. Aquí seguimos las dos listas, punto por punto, para ver si se cumplen.',
    cont_t:'Si el recorte prometido ya estuviera andando, desde que abrió esta app el país habría ahorrado',
    cont_pie:'Al ritmo de $24 billones al año que prometió el Gobierno (unos ${n} por segundo). Es una ilustración, no un ahorro real todavía.',
    hero_pie:'Fotos reales del Capitolio Nacional y de Bogotá.',
    hoy_t:'Hoy', hoy_i:'Lo último sobre el recorte del Estado, la Ley de Rescate y las medidas de La Concordia. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: recorte, UNP, Contraloría, UTL…', buscar:'Buscar',
    me_t:'Las 20 medidas, una por una',
    me_intro:'{c} Cada ficha dice cuánto ahorraría la medida según La Concordia, qué se necesita para hacerla realidad y si alguien la está moviendo.',
    me_nota:'Las metas de ahorro son las que publica La Concordia en cada capítulo, no cálculos de esta app. El robot revisa su canal cada 30 minutos y marca aquí los capítulos nuevos.',
    prog:'{n} de 20 medidas con ficha', cap:'Capítulo {n} del editorial', orden:'Medida {n} de 20', meta:'Meta de ahorro', meta_post:'El texto del post dice',
    como:'¿Qué se necesita?', tipo_gobierno:'Decisión del Gobierno', tipo_ley:'Ley del Congreso', tipo_constitucion:'Reforma constitucional',
    est_curso:'En curso', est_sin:'Sin avances', est_incumplida:'Sin cumplir', est_cumplida:'Cumplida',
    pend:'Por publicar', pend_txt:'La Concordia todavía no la ha publicado o falta registrarla aquí.',
    detect:'Nuevo en el canal', detect_txt:'El robot vio este capítulo en el canal de La Concordia. Su ficha se agrega al verificarlo.', ver_video:'Ver el video',
    co_t:'Lo último de La Concordia', co_vacio:'El robot todavía no trae los videos del canal. Mientras tanto, véalos directo:',
    redes:'Siga a La Concordia', yt:'YouTube', ig:'Instagram', tk:'TikTok',
    re_t:'Arme su recorte', re_i:'Marque las medidas que usted aplicaría y vea cuánto suman frente a lo que prometió el Gobierno y frente al ajuste que piden los expertos.',
    re_conc:'Medidas de La Concordia', re_gob:'Recorte que propone el Gobierno',
    r_total:'suma su recorte', r_gob:'del recorte de $24 billones que prometió el Gobierno', r_exp:'del ajuste de unos $80 billones que, según expertos, necesita el país', r_smmlv:'salarios mínimos de 2026',
    calc_fuente:'Metas de La Concordia: portadas de cada capítulo. Gobierno: La Silla Vacía y Valora Analitik (3 dic. 2026). Ajuste de 4 puntos del PIB: El Colombiano. Salario mínimo 2026: $1.750.905. Las cifras vienen de fuentes distintas y pueden traslaparse: es una guía, no una cuenta oficial.',
    en_t:'Encuesta: ¿usted qué dice?', en_i:'Vote y vea al instante cómo va. Un voto por celular; puede cambiarlo cuando quiera.',
    en_nota:'Encuesta ciudadana informal, no es una medición estadística. La app no guarda su nombre ni sus datos.',
    p1:'¿Prefiere que el Estado se recorte antes de subir los impuestos?',
    p1_ops:['Sí, primero el recorte','Las dos cosas a la vez','No, el Estado no se debe recortar'],
    p2:'¿Cuál de estas medidas aplicaría primero?',
    p2_ops:['Recortar el Congreso a la mitad','Recorte a fondo en la UNP','Fusionar Contraloría y Procuraduría','Recortar nómina y contratos de prestación de servicios'],
    votos:'{n} votos', voto1:'1 voto', sin_votos:'Sea el primero en votar', enc_local:'Su voto quedó en este celular; el conteo general se ve en la app publicada.',
    enc_comp:'Compartir mi voto', enc_txt:'Yo voté: «{o}». ¿Y usted? Vote aquí:',
    vm_t:'Verdad o mito', vm_i:'Lo que se dice sobre recortar el Estado, revisado con su fuente.',
    v_verdad:'Verdad', v_medias:'A medias', v_ojo:'Ojo', v_yano:'Ya no', v_mito:'Mito',
    pr_t:'Lo que prometió el Gobierno', pr_i:'Promesas y decisiones sobre el recorte del Estado, quién las hizo y cómo van.',
    ha_t:'¿Qué hacemos para que sea efectivo?', ha_i:'Estar de acuerdo en los comentarios no basta. Estos son caminos legales y concretos.',
    li_t:'Cómo llegamos hasta aquí',
    qu_t:'¿Quién responde?', qu_i:'Las entidades que deciden si el Estado se recorta. A todas les llega la petición de abajo.',
    vi_t:'Más videos reales', vi_i:'Reportajes, entrevistas y debates sobre el recorte del Estado. El robot busca videos nuevos cada 30 minutos.',
    pg_t:'Lo que queremos saber',
    pe_t:'Derecho de petición: muéstrennos el recorte',
    pe_i:'Llene sus datos y envíe una sola petición a todas las entidades a la vez. Deben responder en 15 días hábiles, o 10 si se piden documentos (artículo 23 de la Constitución y Ley 1755 de 2015). Si una entidad no es la competente, debe pasarla a la que sí.',
    pe_nombre:'Nombre completo', pe_cc:'Cédula', pe_ciudad:'Ciudad', pe_correo:'Su correo para la respuesta', pe_tel:'Celular (opcional)', pe_soy:'Usted es',
    soy_ciud:'Ciudadano(a) contribuyente', soy_vee:'Veedor(a) ciudadano(a)', soy_com:'Comerciante o empresario(a)', soy_est:'Estudiante', soy_per:'Periodista o comunicador(a)',
    pe_dest:'Se envía a', pe_enviar:'Enviar a todas las entidades', pe_gmail:'Abrir en Gmail', pe_copiar:'Copiar texto',
    pe_nota:'La app no guarda sus datos: el correo sale desde su propia cuenta. Revise los correos antes de enviar; pueden cambiar.',
    fu_t:'Todas las noticias', ver_mas:'Ver más', fuente:'Fuente',
    pie_txt:'App ciudadana independiente. No es de La Concordia, del Gobierno, del Congreso ni de ningún partido. Las medidas y sus metas de ahorro son de La Concordia; los demás datos vienen de medios y entidades públicas, siempre con su fuente.',
    creditos:'Fotos: Wikimedia Commons — {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    copiado:'Texto copiado',
    compartir_txt:'¿Se puede recortar el Estado para no subir los impuestos? Las 12 directrices del Gobierno para bajar 40 % la burocracia y las 20 medidas de La Concordia, una por una. Arme su recorte, vote y envíe el derecho de petición:'
  },
  en: {
    nav_dir:'12 directives',
    di_t:'The 12 directives of the cut', di_i:'On December 26 the president signed a memo to cut the cost of bureaucracy by 40%. Here we track each order: what it says, what is still needed and how it is going.',
    di_reloj:'Time left to issue the decrees', di_dias:'days', di_horas:'hours', di_min:'min', di_seg:'sec', di_reloj_pie:'The powers last six months and expire in June 2027. The clock runs to June 24, six months after the law was signed; that is this app\'s own calculation.', di_vencido:'The powers have expired.',
    est_anunciada:'Announced', est_decreto:'Decree issued', est_demandada:'Challenged in court',
    di_n:'Directive {n}', di_ley:'What the law already says', di_falta:'What is still needed', di_noticias:'Latest news', di_aviso_dec:'The robot saw a story mentioning a decree. The status changes once verified.', di_aviso_dem:'The robot saw a story mentioning a lawsuit. The status changes once verified.',
    di_regla:'Announced: the order exists. Decree issued: the rule is out. Kept: confirmed with official figures. Challenged in court: a lawsuit has been admitted. A person changes the status after checking, not the robot.',
    cr_t:'What about La Concordia\'s 20 measures?', cr_i:'These are the ones La Concordia has already released, compared with the government memo.', cr_puede:'Could be covered', cr_no:'Not covered',
    nav_hoy:'Today', nav_medidas:'The 20 measures', nav_recorte:'Build your cut', nav_encuesta:'Poll', nav_verdad:'Fact check', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'Citizen watch · 12 directives · 20 measures',
    hero_titulo:'Can Colombia cut the State instead of raising taxes?',
    hero_sub:'La Concordia proposes 20 measures so no tax reform is needed. The government ordered a 40% cut in the cost of bureaucracy and promises to save COP 24 trillion. Here we track both lists, point by point, to see if they are kept.',
    cont_t:'If the promised cut were already running, since you opened this app the country would have saved',
    cont_pie:'At the COP 24 trillion a year the government promised (about COP {n} per second). An illustration, not real savings yet.',
    hero_pie:'Real photos of the National Capitol and Bogotá.',
    hoy_t:'Today', hoy_i:'The latest on cutting the State, the Rescue Law and La Concordia\'s measures. It refreshes every time you open the app, and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: cuts, UNP, Comptroller, staff…', buscar:'Search',
    me_t:'The 20 measures, one by one',
    me_intro:'{c} Each card shows how much the measure would save according to La Concordia, what it takes to make it real and whether anyone is moving it.',
    me_nota:'Savings goals are the ones La Concordia publishes in each chapter, not this app\'s calculations. The robot checks their channel every 30 minutes and flags new chapters here.',
    prog:'{n} of 20 measures profiled', cap:'Editorial chapter {n}', orden:'Measure {n} of 20', meta:'Savings goal', meta_post:'The post text says',
    como:'What does it take?', tipo_gobierno:'Government decision', tipo_ley:'Act of Congress', tipo_constitucion:'Constitutional amendment',
    est_curso:'In progress', est_sin:'No progress', est_incumplida:'Not kept', est_cumplida:'Kept',
    pend:'Coming up', pend_txt:'La Concordia has not released it yet, or it has not been added here.',
    detect:'New on the channel', detect_txt:'The robot spotted this chapter on La Concordia\'s channel. Its card is added once verified.', ver_video:'Watch the video',
    co_t:'Latest from La Concordia', co_vacio:'The robot has not brought the channel\'s videos yet. Meanwhile, watch them directly:',
    redes:'Follow La Concordia', yt:'YouTube', ig:'Instagram', tk:'TikTok',
    re_t:'Build your cut', re_i:'Tick the measures you would apply and see how they add up against the government\'s promise and the adjustment experts call for.',
    re_conc:'La Concordia\'s measures', re_gob:'Cuts proposed by the government',
    r_total:'your cut adds up to', r_gob:'of the COP 24 trillion cut the government promised', r_exp:'of the roughly COP 80 trillion adjustment experts say the country needs', r_smmlv:'2026 minimum wages',
    calc_fuente:'La Concordia goals: each chapter\'s cover. Government: La Silla Vacía and Valora Analitik (Dec 3, 2026). 4-points-of-GDP adjustment: El Colombiano. 2026 minimum wage: COP 1,750,905. Figures come from different sources and may overlap: a guide, not an official count.',
    en_t:'Poll: what do you think?', en_i:'Vote and see the results instantly. One vote per phone; you can change it any time.',
    en_nota:'Informal citizen poll, not a statistical survey. The app does not store your name or data.',
    p1:'Would you rather the State be cut before taxes go up?',
    p1_ops:['Yes, cuts first','Both at the same time','No, the State should not be cut'],
    p2:'Which of these measures would you apply first?',
    p2_ops:['Halve Congress','Deep cut at the UNP','Merge Comptroller and Inspector General','Cut payroll and service contracts'],
    votos:'{n} votes', voto1:'1 vote', sin_votos:'Be the first to vote', enc_local:'Your vote was saved on this phone; the overall count shows on the published app.',
    enc_comp:'Share my vote', enc_txt:'I voted: "{o}". What about you? Vote here:',
    vm_t:'Fact check', vm_i:'What is being said about cutting the State, checked against its source.',
    v_verdad:'True', v_medias:'Half true', v_ojo:'Careful', v_yano:'Not anymore', v_mito:'Myth',
    pr_t:'What the government promised', pr_i:'Promises and decisions on cutting the State, who made them and how they are going.',
    ha_t:'What do we do to make it work?', ha_i:'Agreeing in the comments is not enough. These are concrete, legal paths.',
    li_t:'How we got here',
    qu_t:'Who answers?', qu_i:'The bodies that decide whether the State gets cut. All of them get the petition below.',
    vi_t:'More real videos', vi_i:'Reports, interviews and debates on cutting the State. The robot looks for new videos every 30 minutes.',
    pg_t:'What we want to know',
    pe_t:'Right of petition: show us the cuts',
    pe_i:'Fill in your details and send one petition to every agency at once. They must answer within 15 business days, or 10 for documents (Article 23 of the Constitution, Law 1755 of 2015). If an agency is not competent, it must forward it.',
    pe_nombre:'Full name', pe_cc:'ID number (cédula)', pe_ciudad:'City', pe_correo:'Your email for the reply', pe_tel:'Mobile (optional)', pe_soy:'You are',
    soy_ciud:'A taxpaying citizen', soy_vee:'A citizen watchdog', soy_com:'A merchant or business owner', soy_est:'A student', soy_per:'A journalist or communicator',
    pe_dest:'Sent to', pe_enviar:'Send to all agencies', pe_gmail:'Open in Gmail', pe_copiar:'Copy text',
    pe_nota:'The app does not store your data: the email goes out from your own account. Check the addresses before sending; they may change. The petition itself is in Spanish, as Colombian agencies require.',
    fu_t:'All news', ver_mas:'Show more', fuente:'Source',
    pie_txt:'Independent citizen app. Not affiliated with La Concordia, the government, Congress or any party. The measures and their savings goals are La Concordia\'s; other data comes from news media and public agencies, always with its source.',
    creditos:'Photos: Wikimedia Commons — {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories today yet. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching live across the media…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot found.',
    sin_noticias:'The robot is fetching the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    sin_videos:'The robot has not brought videos yet. They fill in on the next search.', buscar_yt:'See videos on YouTube',
    copiado:'Text copied',
    compartir_txt:'Can Colombia cut the State instead of raising taxes? The government\'s 12 directives to cut bureaucracy by 40% and La Concordia\'s 20 measures, one by one. Build your cut, vote and send the petition:'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('re_lang') || 'es'; } catch {}
if (!T[LANG]) LANG = 'es';
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const Tx = (o, es = 'es', en = 'en') => (LANG === 'en' && o[en]) ? o[en] : o[es];
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const pesos = n => '$' + num(Math.round(n));
function grande(n) { // $ 638.000 M / $ 1,68 billones
  if (n >= 1e12) return '$' + num(n / 1e12, 2) + (LANG === 'en' ? ' trillion' : ' billones');
  if (n >= 1e6) return '$' + num(n / 1e6, 0) + ' M';
  return pesos(n);
}

function aplicarIdioma() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Fechas en hora de Colombia ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
function fechaCorta(f, x = {}) {
  const o = x.solo_anio ? { year: 'numeric' } : x.solo_mes ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  const iso = f.length === 7 ? f + '-15' : f;
  return new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(iso + 'T12:00:00Z'));
}
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}

/* ---------- Datos ---------- */
let D = { p: null, dir: null, noticias: { items: [] }, videos: { items: [] }, concordia: { items: [] }, creditos: [] };
let FOTOS = {};
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const rutas = ['data/medidas.json', 'data/noticias.json', 'data/videos.json', 'data/concordia.json', 'img/creditos.json', 'data/directrices.json'];
  const [a, n, v, c, f, d] = await Promise.allSettled(rutas.map(cargarJSON));
  if (a.status === 'fulfilled') D.p = a.value.j;
  if (d.status === 'fulfilled') D.dir = d.value.j;
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (c.status === 'fulfilled') D.concordia = c.value.j;
  if (f.status === 'fulfilled' && Array.isArray(f.value.j)) {
    D.creditos = f.value.j;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, f.value.base + x.archivo]));
  }
}
const fotosBase = () => ['capitolio', 'billetes', 'narino', 'plenaria', 'bogota', 'hacienda', 'contraloria', 'unp'].map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const RECORTE = /reforma del estado|(cerrar|cierre)[^.]*(embajad|consulad|entidad|ministeri)|directric|recort|reduc|fusi[oó]n|fusionar|supri|elimin|austeridad|ahorr|tama[ñn]o del estado|burocracia|facultades|ley de rescate|rescate (econ|fiscal)|gasto p[uú]blico|n[oó]mina|\bops\b|prestaci[oó]n de servicios|utl/i;
const ESTADO = /estado|congres|senad|c[aá]mara|\bunp\b|contralor|procurad|ministeri|entidad|gobierno|espriella|hacienda|funci[oó]n p[uú]blica|concordia|embajad|\bcar\b|corporaciones aut[oó]nomas/i;
const FUERA = /m[eé]xic|per[uú]\b|chile|argentin|espa[ñn]a|ecuador|venezuel|bolivia|paraguay|uruguay|guatemala|honduras|panam[aá]|costa rica|rep[uú]blica dominicana|el salvador|nicaragua|estados unidos|ee\.? ?uu|milei|trump|doge/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && x.url);
}
async function buscarEnVivo(q) {
  const qq = q ? `${q} Colombia` : '"reforma del Estado" OR "recorte del Estado" OR "Ley de Rescate" OR "recorte de $24 billones" Colombia';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo));
  return q ? out : out.filter(x => RECORTE.test(x.titulo) && ESTADO.test(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, it); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grandeT) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grandeT ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 4).map(n => n.imagen);
  const fotos = [FOTOS.capitolio, FOTOS.billetes, ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  if (!D.p) return;
  $('#marcador').innerHTML = D.p.cifras.map(c => `<div>
      <span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.num}" data-dec="${c.dec || 0}">0</b><small>${esc(LANG === 'en' && c.suf === ' bill.' ? ' tn' : LANG === 'en' && c.suf === ' meses' ? ' months' : c.suf || '')}</small></span>
      <span class="m-etq">${esc(Tx(c))}</span>
      <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></div>`).join('');
  $('#contadorPie').textContent = t('cont_pie', { n: num(Math.round(D.p.recorte_gobierno / 31557600)) });
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, dec = +el.dataset.dec || 0, ini = performance.now(), dur = 1800;
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(dec ? fin * e : Math.round(fin * e), dec);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}
const abierta = Date.now();
function contador() {
  const porSeg = (D.p?.recorte_gobierno || 24e12) / 31557600;
  const tick = () => { $('#contador').textContent = pesos((Date.now() - abierta) / 1000 * porSeg); };
  tick(); setInterval(tick, 250);
}

function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['decreto reforma del Estado', 'fusión de ministerios', 'CAR supresión', 'cierre de embajadas', 'recorte de $24 billones', 'Ley de Rescate facultades', 'supresión de entidades', 'recorte UNP', 'Contraloría Procuraduría fusión', 'reducir el Congreso', 'UTL congresistas', 'nómina del Estado', 'contratos de prestación de servicios', 'La Concordia'];
function pintarRapidas() { $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join(''); }
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- Las 12 directrices del memorando ---------- */
const ESTADOS_DIR = ['anunciada', 'decreto', 'cumplida', 'demandada'];
function pintarDirectrices() {
  if (!D.dir) return;
  const ds = D.dir.directrices, desde = new Date(D.dir.memorando + 'T00:00:00-05:00'), ns = todas().filter(n => new Date(n.fecha) >= desde);
  $('#dirCuenta').innerHTML = ESTADOS_DIR.map(e => `<div class="dc dr-${e}"><b>${ds.filter(d => d.estado === e).length}</b><span>${t('est_' + e)}</span></div>`).join('');
  $('#listaDirectrices').innerHTML = ds.map(d => {
    const re = new RegExp(d.busca, 'i'), suyas = ns.filter(n => re.test(n.titulo));
    // Foto de la noticia encima y foto propia debajo, por si la del medio no carga
    const fotos = [suyas.find(n => /^https?:/.test(n.imagen || ''))?.imagen, FOTOS[d.foto] || FOTOS.capitolio].filter(Boolean);
    // El robot solo avisa; el estado se cambia a mano en data/directrices.json
    const aviso = d.estado !== 'anunciada' ? '' : suyas.some(n => /\bdecretos?\b/i.test(n.titulo)) ? 'di_aviso_dec' : suyas.some(n => /demand(a|ó)/i.test(n.titulo)) ? 'di_aviso_dem' : '';
    return `<article class="dr dr-${d.estado} rv">
      <div class="dr-foto" ${fotos.length ? `style="background-image:${fotos.map(f => `url('${esc(f)}')`).join(',')}"` : ''}><span class="dr-n">${d.n}</span><span class="dr-est">${t('est_' + d.estado)}</span></div>
      <div class="dr-cuerpo">
        <h3>${esc(Tx(d, 't', 't_en'))}</h3><p>${esc(Tx(d))}</p>
        ${d.ley ? `<p class="dr-ley"><b>${t('di_ley')}</b>${esc(Tx(d, 'ley', 'ley_en'))} <a href="${esc(d.ley_url)}" target="_blank" rel="noopener">Infobae</a></p>` : ''}
        <p class="dr-falta"><b>${t('di_falta')}</b>${esc(Tx(d, 'falta', 'falta_en'))}</p>
        ${aviso ? `<p class="dr-aviso">${t(aviso)}</p>` : ''}
        ${suyas.length ? `<div class="dr-not"><b>${t('di_noticias')}</b>${suyas.slice(0, 2).map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.titulo)}<small>${esc(n.fuente)} · ${hace(n.fecha)}</small></a>`).join('')}</div>` : ''}
        <a class="dr-fuente" href="${esc(d.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(d.fuente)}</a>
      </div></article>`;
  }).join('');
  $('#cruce').innerHTML = D.dir.cruce.map(c => `<a class="cr rv cr-${c.c}" href="${esc(c.url)}" target="_blank" rel="noopener"><span>${t('cr_' + c.c)}</span><div><h4>${esc(Tx(c, 't', 't_en'))}</h4><p>${esc(Tx(c))}</p></div></a>`).join('');
}
function relojDecretos() {
  if (!D.dir) return;
  const ini = +new Date(D.dir.inicio), fin = +new Date(D.dir.vence), s = Math.floor((fin - Date.now()) / 1000), r = $('#relojDir');
  r.classList.toggle('vencido', s <= 0);
  const v = Math.max(0, s), p = [[Math.floor(v / 86400), 'di_dias'], [Math.floor(v / 3600) % 24, 'di_horas'], [Math.floor(v / 60) % 60, 'di_min'], [v % 60, 'di_seg']];
  $('#relojN').innerHTML = p.map(([n, k]) => `<div><b>${n}</b><span>${t(k)}</span></div>`).join('');
  $('#relojBarra').style.width = Math.min(100, Math.max(1, (Date.now() - ini) / (fin - ini) * 100)) + '%';
  $('#relojPie').textContent = s <= 0 ? t('di_vencido') : t('di_reloj_pie');
}

/* ---------- Las 20 medidas ---------- */
const capDe = titulo => { const m = String(titulo).match(/cap[ií]tulo\s*(\d{1,2})/i); return m ? +m[1] : null; };
function detectadas() {
  // Capítulos del editorial que el robot vio en el canal y que todavía no tienen ficha
  const conFicha = new Set((D.p?.medidas || []).map(m => m.cap));
  const vistos = new Map();
  for (const v of D.concordia.items || []) {
    const c = capDe(v.titulo);
    if (c && !conFicha.has(c) && !vistos.has(c)) vistos.set(c, v);
  }
  return [...vistos.entries()].sort((a, b) => a[0] - b[0]);
}
function pintarMedidas() {
  if (!D.p) return;
  const ms = D.p.medidas, det = detectadas();
  $('#meIntro').textContent = t('me_intro', { c: Tx(D.p.concordia) });
  const n = ms.length;
  $('#progTxt').textContent = t('prog', { n });
  requestAnimationFrame(() => { $('#progBarra').style.width = (n / 20 * 100) + '%'; });
  const fichas = ms.map(m => {
    const foto = FOTOS[m.foto] || FOTOS.capitolio || '';
    const post = m.meta_post ? `<p class="md-post">${t('meta_post')}: <b>${grande(m.meta_post)}</b></p>` : '';
    const nota = m.nota ? `<p class="md-nota">${esc(Tx(m, 'nota', 'nota_en'))}</p>` : '';
    return `<article class="md rv">
      <div class="md-foto" ${foto ? `style="background-image:url('${esc(foto)}')"` : ''}>
        <span class="md-cap">${t('cap', { n: m.cap })}${m.orden ? ' · ' + t('orden', { n: m.orden }) : ''}</span>
      </div>
      <div class="md-cuerpo">
        <h3>${esc(Tx(m, 't', 't_en'))}</h3>
        <div class="md-meta"><span>${t('meta')}</span><b>${grande(m.meta)}</b></div>
        ${post}
        <p>${esc(Tx(m))}</p>
        ${nota}
        <div class="md-como"><span class="md-tipo tipo-${m.tipo}">${t('tipo_' + m.tipo)}</span><p><b>${t('como')}</b> ${esc(Tx(m, 'como', 'como_en'))}</p></div>
        <a class="md-est est-${m.estado}" href="${esc(m.estado_url)}" target="_blank" rel="noopener"><i>${t('est_' + m.estado)}</i>${esc(Tx(m, 'estado_es', 'estado_en'))}</a>
      </div></article>`;
  });
  const nuevas = det.map(([c, v]) => `<article class="md md-det rv">
      <div class="md-foto" style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg')"><span class="md-cap">${t('cap', { n: c })}</span></div>
      <div class="md-cuerpo"><span class="md-tipo tipo-nuevo">${t('detect')}</span><h3>${esc(v.titulo)}</h3><p>${t('detect_txt')}</p>
      <a class="btn-sec" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">${t('ver_video')}</a></div></article>`);
  const faltan = Math.max(0, 20 - n - det.length);
  const pend = Array.from({ length: faltan }, (_, i) => `<div class="md-pend rv"><b>${n + det.length + i + 1}</b><span>${t('pend')}</span></div>`);
  $('#listaMedidas').innerHTML = fichas.join('') + nuevas.join('') + `<div class="md-pendientes">${pend.join('')}<p>${t('pend_txt')}</p></div>`;
  if (FOTOS.plenaria || FOTOS.capitolio) $('#medidas').style.backgroundImage = `linear-gradient(180deg,rgba(11,22,38,.95),rgba(11,22,38,.98)),url('${FOTOS.plenaria || FOTOS.capitolio}')`;
}

/* ---------- La Concordia y videos ---------- */
function reproductor(sel, id) {
  $(sel).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}
function listaVideos(selLista, selRep, vs) {
  $(selLista).innerHTML = vs.map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal || 'La Concordia')}${v.hace ? ' · ' + esc(v.hace) : ''}${v.vistas ? ' · ' + esc(v.vistas) : ''}</small></div></button>`).join('');
  $(selLista).onclick = e => {
    const b = e.target.closest('.vd'); if (!b) return;
    reproductor(selRep, b.dataset.id);
    $(selLista).querySelectorAll('.vd').forEach(x => x.classList.toggle('on', x === b));
  };
  if (!$(selRep + ' iframe') && vs[0]) reproductor(selRep, vs[0].id);
}
function pintarConcordia() {
  if (!D.p) return;
  const c = D.p.concordia;
  $('#coIntro').textContent = Tx(c);
  $('#redesC').innerHTML = `<span>${t('redes')}</span><a href="${esc(c.youtube)}" target="_blank" rel="noopener">${t('yt')}</a><a href="${esc(c.instagram)}" target="_blank" rel="noopener">${t('ig')}</a><a href="${esc(c.tiktok)}" target="_blank" rel="noopener">${t('tk')}</a>`;
  let vs = (D.concordia.items || []).slice(0, 12);
  if (!vs.length) vs = [{ id: 'EscmbYntRL4', titulo: '¿Es posible recortar el Estado para no subir los impuestos?', canal: 'La Concordia' }];
  listaVideos('#listaConcordia', '#reproductorC', vs);
}
function pintarVideos() {
  const propios = new Set((D.concordia.items || []).map(v => v.id));
  const vs = (D.videos.items || []).filter(v => !propios.has(v.id)).slice(0, 12);
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('recorte del Estado Colombia Ley de Rescate')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  listaVideos('#listaVideos', '#reproductor', vs);
}

/* ---------- Arme su recorte ---------- */
let ELEGIDAS = null;
function pintarChecks() {
  if (!D.p) return;
  if (!ELEGIDAS) ELEGIDAS = new Set([...D.p.medidas.map(m => m.id)]);
  const fila = (x, gob) => `<label class="chk"><input type="checkbox" data-id="${esc(x.id)}" ${ELEGIDAS.has(x.id) ? 'checked' : ''}><span>${esc(Tx(x, 't', 't_en'))}</span><b>${grande(x.meta)}</b>${gob ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.fuente)}</a>` : ''}</label>`;
  $('#chkConcordia').innerHTML = D.p.medidas.map(m => fila(m, false)).join('');
  $('#chkGobierno').innerHTML = D.p.gobierno.map(g => fila(g, true)).join('');
  pintarCalc();
}
function pintarCalc() {
  if (!D.p) return;
  const todas = [...D.p.medidas, ...D.p.gobierno];
  const total = todas.filter(x => ELEGIDAS.has(x.id)).reduce((a, x) => a + x.meta, 0);
  const pGob = total / D.p.recorte_gobierno * 100, pExp = total / D.p.ajuste_expertos * 100;
  $('#calcRes').innerHTML = `
    <div class="rv ya"><b>${grande(total)}</b><span>${t('r_total')}</span></div>
    <div class="rv ya"><b>${num(pGob)} %</b><span>${t('r_gob')}</span><i class="barra-p"><em style="width:${Math.min(100, pGob)}%"></em></i></div>
    <div class="rv ya"><b>${num(pExp)} %</b><span>${t('r_exp')}</span><i class="barra-p"><em style="width:${Math.min(100, pExp)}%"></em></i></div>
    <div class="rv ya"><b>${num(total / D.p.smmlv / 1e6, 1)} M</b><span>${t('r_smmlv')}</span></div>`;
  $('#calcFuente').textContent = t('calc_fuente');
}

/* ---------- Encuesta (conteo general en Netlify; si no hay servidor, queda en el celular) ---------- */
const PREG = ['p1', 'p2'];
let CONTEO = null;
let encEnLinea = false;
let ID = '';
try { ID = localStorage.getItem('re_id') || ''; if (!ID) { ID = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('re_id', ID); } } catch { ID = String(Math.random()).slice(2); }
const miVoto = p => { try { const v = localStorage.getItem('re_' + p); return v === null ? null : +v; } catch { return null; } };
async function cargarConteo() {
  try {
    const r = await fetch('/api/encuesta', { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw 0;
    CONTEO = await r.json(); encEnLinea = true;
  } catch { encEnLinea = false; }
}
async function votar(p, i) {
  const antes = miVoto(p);
  try { localStorage.setItem('re_' + p, i); } catch {}
  if (CONTEO && encEnLinea) {
    if (antes !== null && CONTEO[p][antes] > 0) CONTEO[p][antes]--;
    CONTEO[p][i]++;
  }
  pintarEncuesta();
  try {
    const r = await fetch('/api/encuesta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p, o: i, id: ID }), signal: AbortSignal.timeout(8000) });
    if (r.ok) { CONTEO = await r.json(); encEnLinea = true; pintarEncuesta(); }
  } catch {}
}
function pintarEncuesta() {
  $('#encuestas').innerHTML = PREG.map(p => {
    const ops = T[LANG][p + '_ops'], mio = miVoto(p);
    let cs = ops.map((_, i) => (encEnLinea && CONTEO?.[p]?.[i]) || 0);
    if (!encEnLinea && mio !== null) cs = ops.map((_, i) => i === mio ? 1 : 0);
    const tot = cs.reduce((a, b) => a + b, 0);
    const verRes = mio !== null || tot > 0;
    const botones = ops.map((o, i) => {
      const pc = tot ? Math.round(cs[i] / tot * 100) : 0;
      return `<button class="enc-op ${mio === i ? 'on' : ''}" data-p="${p}" data-i="${i}"><i data-w="${verRes ? pc : 0}"></i><span>${esc(o)}</span>${verRes ? `<em>${pc} %</em>` : ''}</button>`;
    }).join('');
    const pie = !encEnLinea && mio !== null ? t('enc_local') : tot ? (tot === 1 ? t('voto1') : t('votos', { n: num(tot) })) : t('sin_votos');
    const comp = mio !== null ? `<a class="btn-prim" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('enc_txt', { o: ops[mio] }) + ' ' + URL_APP + '#encuesta')}">${t('enc_comp')}</a>` : '';
    return `<div class="enc"><h3>${esc(t(p))}</h3>${botones}<p class="enc-tot">${pie}</p>${comp}</div>`;
  }).join('');
  requestAnimationFrame(() => document.querySelectorAll('.enc-op i').forEach(i => i.style.width = i.dataset.w + '%'));
  const f = FOTOS.billetes || FOTOS.plenaria;
  if (f) $('#encuesta').style.backgroundImage = `linear-gradient(135deg,rgba(11,22,38,.94),rgba(80,30,6,.86)),url('${f}')`;
}

/* ---------- Verdad o mito ---------- */
function pintarVM() {
  if (!D.p) return;
  $('#listaVM').innerHTML = D.p.verdad_mito.map(x => `<article class="vm-c rv v-${x.v}"><span class="vm-v">${t('v_' + x.v)}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></article>`).join('');
}

/* ---------- Promesas, acciones, línea, autoridades ---------- */
function pintarPromesas() {
  if (!D.p) return;
  $('#listaPromesas').innerHTML = [...D.p.promesas].sort((a, b) => b.f.localeCompare(a.f)).map(p => `<article class="promesa rv est-${p.estado}">
      <div class="pm-cab"><span class="pm-est">${t('est_' + p.estado)}</span><time>${fechaCorta(p.f, p)}</time></div>
      <h3>${esc(p.quien)}</h3><p>${esc(Tx(p))}</p>
      <a href="${esc(p.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(p.fuente)}</a></article>`).join('');
}
function pintarAcciones() {
  if (!D.p) return;
  $('#listaAcciones').innerHTML = D.p.acciones.map(a => {
    const interno = a.link.startsWith('#');
    return `<article class="acc rv"><h3>${esc(Tx(a, 't', 't_en'))}</h3><p>${esc(Tx(a))}</p><a href="${esc(a.link)}" ${interno ? '' : 'target="_blank" rel="noopener"'}>${esc(Tx(a, 'link_es', 'link_en'))}</a></article>`;
  }).join('');
}
function pintarLinea() {
  if (!D.p) return;
  const hoy = hoyCO();
  $('#lineaT').innerHTML = [...D.p.linea].sort((a, b) => a.f.localeCompare(b.f)).map(x => `<li class="rv ${x.f > hoy ? 'futuro' : ''}"><time>${fechaCorta(x.f, x)}</time><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a></li>`).join('');
}
function pintarAutoridades() {
  if (!D.p) return;
  $('#autoridades').innerHTML = D.p.autoridades.map(a => `<div class="reg rv"><h3>${esc(a.q)}</h3><div class="who">${esc(a.who)}</div><p>${esc(Tx(a))}</p></div>`).join('');
  $('#listaPreguntas').innerHTML = D.p.preguntas.map(p => `<div class="pg rv"><h3>${esc(Tx(p))}</h3></div>`).join('');
}

/* ---------- Derecho de petición ---------- */
const ENTIDADES = [
  ['Presidencia de la República', 'contacto@presidencia.gov.co'],
  ['Ministerio de Hacienda y Crédito Público', 'relacionciudadano@minhacienda.gov.co'],
  ['Departamento Administrativo de la Función Pública', 'eva@funcionpublica.gov.co'],
  ['Congreso de la República — Atención Ciudadana (Senado y Cámara)', 'atencionciudadanacongreso@senado.gov.co'],
  ['Cámara de Representantes — Secretaría General', 'secretariageneral.juridica@camara.gov.co'],
  ['Departamento Nacional de Planeación', 'servicioalciudadano@dnp.gov.co'],
  ['Ministerio de Ambiente y Desarrollo Sostenible', 'info@minambiente.gov.co'],
  ['Ministerio de Relaciones Exteriores', 'contactenos@cancilleria.gov.co'],
  ['Unidad Nacional de Protección (UNP)', 'correspondencia@unp.gov.co'],
  ['Contraloría General de la República', 'cgr@contraloria.gov.co'],
  ['Procuraduría General de la Nación', 'quejas@procuraduria.gov.co']
];
const ASUNTO = 'Derecho de petición — Plan detallado del recorte del Estado y estudio de las medidas para no subir impuestos';
const SOY = {
  soy_ciud: 'ciudadano(a) contribuyente',
  soy_vee: 'veedor(a) ciudadano(a)',
  soy_com: 'comerciante o empresario(a) contribuyente',
  soy_est: 'estudiante',
  soy_per: 'periodista o comunicador(a)'
};
const datosForm = () => Object.fromEntries(new FormData($('#formPet')));
function pintarSelSoy() {
  const sel = $('#selSoy'), v = sel.value;
  sel.innerHTML = Object.keys(SOY).map(k => `<option value="${k}">${esc(t(k))}</option>`).join('');
  sel.value = v || 'soy_ciud';
}
function textoPeticion() {
  const f = datosForm();
  const soy = SOY[f.soy] || SOY.soy_ciud;
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
Presidencia de la República; Ministerio de Hacienda y Crédito Público; Departamento Administrativo de la Función Pública; Departamento Nacional de Planeación; Ministerio de Ambiente y Desarrollo Sostenible; Ministerio de Relaciones Exteriores; Senado de la República y Cámara de Representantes; Unidad Nacional de Protección (UNP); Contraloría General de la República; Procuraduría General de la Nación.

Asunto: Derecho de petición de información sobre el plan detallado del recorte del Estado y sobre medidas para reducir el gasto sin subir impuestos.

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, ${soy}, en ejercicio del derecho fundamental de petición del artículo 23 de la Constitución Política y de la Ley 1755 de 2015, respetuosamente solicito la siguiente información, cada entidad dentro de su competencia:

1. A la Presidencia, al Ministerio de Hacienda y a Función Pública: el documento técnico que sustenta el recorte de $24 billones anunciado el 3 de diciembre de 2026, discriminado por entidad, con el número de cargos de planta, de contratos de prestación de servicios y de transferencias y fondos que se reducirían, e indicando si el ahorro es anual o para varios años.

2. A la Presidencia, a Planeación Nacional y a la Dirección Presidencial de la Reforma del Estado, sobre el memorando del 26 de diciembre de 2026: (a) el costo actual de la burocracia que sirve de base para medir la reducción del 40 % y la meta de cada entidad; (b) la lista de ministerios y entidades que se proyecta suprimir, fusionar o escindir con las facultades del artículo 7 de la Ley 2646 de 2026; (c) los estudios técnicos y el cronograma de los decretos; (d) el valor de los arriendos de inmuebles privados y de los contratos de prestación de servicios de 2026 que se reducirán. Al Ministerio de Ambiente: el estudio sobre el futuro de las CAR. Al Ministerio de Relaciones Exteriores: las embajadas y consulados en revisión, su costo y cómo se atenderá a los connacionales.

3. Si el Gobierno o el Congreso han estudiado las siguientes medidas propuestas públicamente para no necesitar una reforma tributaria, y el ahorro que calculan para cada una: (a) reducir a la mitad el número de congresistas, sus salarios y sus Unidades de Trabajo Legislativo; (b) fusionar la Contraloría General de la República con la Procuraduría General de la Nación; (c) un recorte a fondo de los esquemas de protección de la UNP.

4. Al Senado y a la Cámara: el costo total anual de 2026 de las Unidades de Trabajo Legislativo, discriminado por corporación, y si cursa algún proyecto de acto legislativo o de ley para reducir el número de curules, los salarios o las UTL.

5. A la UNP: el presupuesto de 2026 destinado a esquemas de protección, el número de esquemas vigentes y el resultado, en cifras consolidadas, de la revisión ordenada en octubre de 2026. No solicito datos que pongan en riesgo la seguridad de ninguna persona.

6. A la Contraloría y a la Procuraduría: su presupuesto de funcionamiento de 2026 y si han analizado funciones que se dupliquen entre las dos entidades.

7. Al Ministerio de Hacienda: cuánto se dejaría de recaudar si, en lugar de los nuevos impuestos de la Ley de Rescate, se aplicara un recorte equivalente del gasto, y cuáles podrían retirarse si el recorte se cumple.

Si alguna entidad no es competente para responder alguno de los puntos, le solicito darle traslado a la entidad competente e informarme, según el artículo 21 de la Ley 1755 de 2015.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelSoy();
  $('#destinos').innerHTML = ENTIDADES.map(([n, c]) => `<li>${esc(n)} — <span>${esc(c)}</span></li>`).join('');
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
  const fq = FOTOS.narino || FOTOS.bogota;
  if (fq) $('#quienresponde').style.backgroundImage = `linear-gradient(135deg,rgba(11,22,38,.95),rgba(11,22,38,.86)),url('${fq}')`;
  const fv = FOTOS.hacienda || FOTOS.capitolio;
  if (fv) { const v = $('#verdad'); v.classList.add('foto-banda'); v.style.backgroundImage = `linear-gradient(180deg,rgba(11,22,38,.93),rgba(11,22,38,.97)),url('${fv}')`; }
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya');
  io.unobserve(e.target);
}), { threshold: .12 }) : null;
function revelar() {
  document.querySelectorAll('.rv:not(.ya)').forEach(el => { if (io) io.observe(el); else el.classList.add('ya'); });
}

function pintarTodo() {
  aplicarIdioma(); pintarHero(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarDirectrices(); relojDecretos(); pintarMedidas(); pintarConcordia(); pintarChecks();
  pintarEncuesta(); pintarVM(); pintarPromesas(); pintarAcciones(); pintarLinea(); pintarAutoridades(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarDirectrices(); pintarCinta(); pintarHero(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) { $('#q').value = q; $('#hoy').scrollIntoView({ behavior: 'smooth' }); vivo(q); }
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  aplicarIdioma();
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas(); rotarHero(); contador(); setInterval(relojDecretos, 1000);
  vivo('');  // búsqueda en vivo al abrir
  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('re_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#encuestas').addEventListener('click', e => { const b = e.target.closest('.enc-op'); if (b) votar(b.dataset.p, +b.dataset.i); });
  $('#recorte').addEventListener('change', e => {
    const c = e.target.closest('input[type=checkbox]'); if (!c) return;
    if (c.checked) ELEGIDAS.add(c.dataset.id); else ELEGIDAS.delete(c.dataset.id);
    pintarCalc();
  });
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#formPet').addEventListener('input', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('change', () => $('#petTexto').textContent = textoPeticion());
  const para = () => ENTIDADES.map(x => x[1]).join(',');
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${para()}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity()) return;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(para())}&su=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = async () => {
    try { await navigator.clipboard.writeText(textoPeticion()); $('#btnCopiar').textContent = t('copiado'); setTimeout(() => $('#btnCopiar').textContent = t('pe_copiar'), 2000); } catch {}
  };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
