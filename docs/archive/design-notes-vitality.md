# Design Notes — Análisis de referencia (vitalityfloatspa.com)

> Análisis realizado inspeccionando el HTML/CSS servido en producción
> (página /home + site.css + custom.css). No se descargaron ni reutilizaron
> imágenes, vídeos ni textos del sitio — solo se extrajo información de
> estilo y estructura.

## Paleta de color
Colores dominantes detectados en el CSS de la referencia:

| Uso | HEX |
|---|---|
| Texto oscuro principal / footer oscuro | `#272727`, `#1b1b1b`, `#212326` |
| Gris medio (secundario) | `#3e3e3e`, `#2b2f33` |
| Fondos claros / secciones alternas | `#f6f6f6`, `#ebebeb` |
| Acento verde salvia (marca) | `#83afa2` |
| Sobreimpresiones de vídeo (overlay) | `rgba(0,0,0,.7)` |

Patrón: fondo blanco con secciones alternas en gris muy claro, texto
gris-oscuro (nunca negro puro), un único acento de color (salvia) usado
con moderación. Nuestra versión traslada este patrón a lavanda + dorado.

## Tipografía
- **Titulares**: `Julius Sans One` (display, uppercase, tracking amplio) y `Kameron` (serif, Georgia fallback).
- **Cuerpo/UI**: `freight-sans-pro` (Adobe Typekit) con fallback `"Raleway", Arial, sans-serif`.
- Detalle: texto en uppercase con `letter-spacing: 1px` para etiquetas/nav.
- **Decisión para nuestro sitio**: equivalencias libres de Google Fonts —
  serif elegante "Cormorant Garamond" para titulares + sans "Jost" para
  cuerpo/UI, con `font-display: swap`.

## Estructura de navegación
- Menú con **dropdowns agrupados** por familia de servicio (Spa Services, Clinic Services, Payment Options).
- Enlaces: Home, Meet the Team, servicios (Float, Breathwork, Facials, Massage, Pregnancy, Specialized), pricing, memberships, gift cards.
- Botón **"BOOK" destacado al final del menú** (enlaza a calendario externo MangoMint).
- En Squarespace, el header es sticky al scroll (característica estándar del theme).

## Jerarquía del hero
- **Logo centrado + título grande en uppercase + subtítulo en 2–3 líneas**
  con palabras clave en **negrita** (award-winning, oasis, rest/release/renewal).
- Un **único CTA**: "Book An Appointment" → calendario de reservas externo.
- Apoyo con **fotografía de ambiente** (pared de marca + sala de flotación)
  en collage de 2 imágenes debajo del copy.
- Sin vídeo en esta página concreta; foto de espacio limpio y amplio.

## Presentación de servicios
- Sección "Popular Services": **grid de tarjetas cuadradas con foto grande**,
  nombre en uppercase debajo, sin precio visible.
- Cada tarjeta enlaza a su página de detalle.
- Al final, enlace textual "Full List of Services" → página de precios.
- Máximo ~6 tarjetas destacadas + enlace a listado completo.

## Tono fotográfico
- Espacios interiores limpios y amplios, luz suave, primeros planos de
  manos/detalle y salas vacías (pocas personas en cuadro).
- Tonos cálidos-neutros, acabado editorial. Fotos grandes, alta calidad.

## Animaciones / transiciones
- Squarespace theme: **fade-in suave al hacer scroll**, hover con leve
  cambio de opacidad/escala en tarjetas y enlaces, sin parallax agresivo.
- Enlace "Back To Top" (#header) — scroll suave hacia arriba.

## Contacto / reserva
- Botón "BOOK" en nav → **calendario externo (MangoMint)** en pestaña nueva.
- Footer: dirección, teléfono (tel:), email (mailto:), iconos sociales
  (Instagram, Pinterest, Facebook, LinkedIn).
- Sin formulario en la home; la reserva se delega al sistema externo.

## Testimonios
- En la home no hay carrusel de testimonios; usan sección "Popular
  Services" + collages de imágenes. (Los testimonios los recogen en otras
  páginas.) Aun así, para nuestro sitio añadiremos un carrusel simple de
  citas, ya que refuerza confianza en un centro de masajes local.

## Lecciones aplicadas a nuestro sitio
1. **Un solo CTA de reserva, siempre visible** (nav + hero + botón sticky).
2. **Tarjetas de servicio con foto + nombre corto en uppercase** — muy escaneables.
3. **Fondo blanco + secciones alternas claras + un acento de color** →
   adaptado a: crema/lavanda suave alternos + acento dorado.
4. **Tipografía display con tracking amplio para etiquetas**, serif suave para titulares.
5. **Footer completo** con dirección, teléfono, email y redes.
6. **Reserva delegada a un solo punto de entrada** (aquí: formulario maquetado + botones "Reservar" anclados a contacto, preparado para calendario externo en fase 2).

## Limitaciones del análisis
- No hay navegador con capturas disponibles en este entorno; en lugar de
  screenshots se inspeccionó el HTML/CSS servido (más preciso para colores
  y tipografías). Las capturas a 1440/768/375px deberán tomarse manualmente
  si se desea el dossier visual completo.
