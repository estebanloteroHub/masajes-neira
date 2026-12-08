# Contenido pendiente (placeholders)

Todo lo de esta lista está en `src/content/` marcado como provisional. Al recibir el dato real,
cámbialo ahí y tacha la línea. Carol deja el material nuevo en `material/` y sus respuestas en
`material/textos/pendiente.md`: lo marcado allí como «Carol confirma» no se publica todavía.

## Negocio
- [ ] Nombre comercial definitivo (ahora “Neira”) y descriptor (“Masajes y estética”).
- [ ] Dirección exacta en Valladolid y enlace a Google Maps (por ahora Carol prefiere no publicarla).
- [x] Teléfono: 654 051 964 (el de las tarjetas regalo de Navidad).
- [ ] Carol confirma que el WhatsApp es ese mismo número (ahora `34654051964`).
- [ ] Horario.
- [ ] Instagram / redes.
- [ ] Textos legales: aviso legal, privacidad, cookies.

## Tratamientos (`src/content/treatments.ts`)
- [x] Masajes y corporal: precios y duraciones del CSV.
- [x] Rituales faciales: carta de diciembre 2026 (`material/precios/`, CSV y PDF para clientas).
      Peelings a 55 € con bono de 4 por 200 €, programas recalculados, extras nuevos. Precios con IVA.
- [ ] Alginato Antiedad y Alginato Aclarante: Carol confirma. Están en los datos con `pending: true`
      y no se muestran.
- [ ] Meso Skin Dual: el centro aún no lo tiene. `MESO_SKIN_DUAL = false` oculta sus precios, los bonos
      de cócteles (calculados con Meso) y el extra; los cócteles se muestran con precio de Dermapen.
- [ ] Radiofrecuencia Antiedad (49 €, bono de 6 por 244 €): Carol confirma; no está en la web.
- [ ] Peeling como extra (+15 €): el CSV dice láctico, succínico o mandélico; el PDF añade Glico-Ferulic.
      En la web van los cuatro.
- [ ] Confirmar o eliminar el masaje relajante (`placeholder: true`).
- [x] PDF de información para clientas: `material/precios/carta-faciales-2026-12.pdf`.
- [x] Retirados los rituales de la maqueta (Ritual Neira, piedras calientes).

## Navidad (`src/content/christmas.ts`)
- [ ] Carol confirma las 3 experiencias regalo (ahora Ritual de Oro, Diamond Lift Pro y masaje corporal completo).
- [ ] Carol confirma la validez de la tarjeta (ahora “Canjeable hasta el 15 de enero”, como en las tarjetas impresas).
- [ ] Poner `enabled: false` al terminar la campaña.

## Tienda (`src/content/products.ts`)
- [ ] Carpeta de productos: nombre, marca/línea, formato, precio, foto, descripción corta.

## Fotografía y vídeo (`src/content/media.ts`)
- [ ] Sesión propia: cabinas, manos, texturas de producto, detalle de tratamientos, fachada.
- [ ] Vídeo vertical corto (5–10 s) para el hero.
- [x] Fotos propias de los 7 frascos de peeling (recortes de Carol) en `public/images/productos/`.
- Pendiente de usar: caja Diamond Cocktail, historias de Navidad (`material/campanas/navidad-2026/`).
- Fotos actuales: Unsplash (licencia gratuita, uso comercial permitido) + 4 fotos de banco de la maqueta
  anterior en `public/images/tratamientos/`.
