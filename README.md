# Recortar el Estado al Día

App ciudadana (PWA) de **Vibras Positivas HM**: seguimiento a las 20 medidas que propone La Concordia (@concordiatv) para recortar el Estado y no necesitar una reforma tributaria, y al recorte de $24 billones que prometió el Gobierno con la Ley de Rescate.

- **Hoy**: noticias del día, búsqueda en vivo al abrir y botón Actualizar.
- **Las 12 directrices** del memorando del 26 de diciembre de 2026: contador hasta el vencimiento de las facultades, estado de cada una y cruce con La Concordia. El robot solo avisa si ve noticias de decretos o demandas.
- **Las 20 medidas**: ficha de cada medida con su meta de ahorro, qué se necesita para hacerla (decisión del Gobierno, ley o reforma constitucional) y cómo va. El robot marca solo los capítulos nuevos que vea en el canal de La Concordia.
- **Arme su recorte**: calculadora que suma las medidas frente al recorte prometido y al ajuste que piden los expertos.
- **Encuesta** con conteo general (Netlify Functions + Netlify Blobs, `/api/encuesta`).
- Verdad o mito, promesas del Gobierno, qué hacemos, línea de tiempo y videos reales.
- **Derecho de petición** a Presidencia, MinHacienda, Función Pública, Congreso, UNP, Contraloría y Procuraduría, en un solo envío.
- Español e inglés.
- **Robot** de GitHub Actions cada 30 minutos (noticias, fotos, videos y canal de La Concordia). Sus commits llevan `[skip netlify]` y la app lee sus datos directo de raw.githubusercontent.com, con respaldo a la copia local.

Para cambiar el estado de una directriz: en `data/directrices.json`, campo `estado` (`anunciada`, `decreto`, `cumplida` o `demandada`).

Para agregar una medida nueva: añadirla en `data/medidas.json` (lista `medidas`).

Publicación: https://recortar-el-estado-al-dia.netlify.app/

Caucasia, Antioquia · WhatsApp 311 770 0431
