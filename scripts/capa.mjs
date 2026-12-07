// Capa de texto de la imagen de vista previa (la que sale al compartir el enlace) — Recortar el Estado al Día
export const CAPA = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.05" stop-color="#0b1626" stop-opacity="0.05"/><stop offset="1" stop-color="#0b1626" stop-opacity="0.97"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="60" y="56" width="372" height="46" rx="23" fill="#f26a1b"/>
  <text x="246" y="87" text-anchor="middle" font-family="DejaVu Sans, Arial" font-weight="700" font-size="21" fill="#ffffff">Seguimiento ciudadano</text>
  <rect x="980" y="40" width="170" height="170" rx="30" fill="#f26a1b"/>
  <text x="1065" y="150" text-anchor="middle" font-family="DejaVu Sans, Arial" font-weight="700" font-size="92" fill="#0b1626">20</text>
  <text x="1065" y="188" text-anchor="middle" font-family="DejaVu Sans, Arial" font-weight="700" font-size="20" fill="#0b1626">MEDIDAS</text>
  <rect x="60" y="356" width="12" height="214" fill="#ffc23d"/>
  <text x="96" y="410" font-family="DejaVu Sans, Arial" font-weight="700" font-size="52" fill="#ffffff">¿Recortar el Estado para</text>
  <text x="96" y="468" font-family="DejaVu Sans, Arial" font-weight="700" font-size="52" fill="#ffc23d">no subir los impuestos?</text>
  <text x="96" y="516" font-family="DejaVu Sans, Arial" font-size="25" fill="#ffffff">Las medidas de La Concordia y el recorte de $24 billones, una por una</text>
  <text x="96" y="558" font-family="DejaVu Sans, Arial" font-size="22" fill="#c9d6e6">Recortar el Estado al Día · Encuesta y derecho de petición · Vibras Positivas HM</text>
</svg>`);
