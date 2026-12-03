# Sistema de diseño — “Ritual en blanco y oro”

## Brief resumido

Centro de masajes estéticos que debe sentirse de **lujo** (aunque los precios sean razonables).
Web moderna, dinámica, muy visual, con poca información en la landing y flujos cortos hacia la reserva.
Paleta: mucho blanco, oro, texturas de arena. Tipografía de revista de moda. Mobile first.

Referencias (solo inspiración, nunca copiar): vitalityfloatspa.com (hero a sangre, una sola llamada a
reservar, rejilla de servicios con foto), belhommemadrid.com (carta de servicios: nombre + duración + precio,
el detalle se despliega), recent.design (tipografía enorme, imagen protagonista, UI mínima).

## Idea de marca

El logo es una **línea continua** que dibuja a una mujer recogida dentro de un **círculo abierto**.
De ahí salen los tres recursos que identifican la web:

1. **El portal**: imágenes y vídeo que aparecen dentro de un círculo y se expanden (hero).
2. **El arco**: marcos con la parte superior redondeada para fotos de tratamientos y productos.
3. **El hilo**: filetes de 1 px en oro, trazos que se dibujan, el propio logo coloreado en oro.

Lo memorable se concentra en el hero (portal que se abre al hacer scroll). El resto, silencioso y preciso.

## Tokens

| Token | Valor | Uso |
| --- | --- | --- |
| `paper` | `#FFFFFF` | Fondo principal |
| `sand-50` | `#FAF6F0` | Superficies alternas muy suaves |
| `sand-100` | `#F3ECE1` | Bloques con textura de arena |
| `sand-200` | `#E8DCCB` | Filetes, separadores, estados hover |
| `sand-400` | `#C9B393` | Texto aún no revelado (manifiesto), iconos inactivos |
| `gold` | `#B08D57` | Oro principal: líneas, logo, detalles grandes |
| `gold-light` | `#D9BF8C` | Oro sobre fondos oscuros/fotos |
| `gold-deep` | `#7C6034` | Oro para texto pequeño (contraste AA sobre blanco) |
| `ink` | `#1E1A15` | Texto principal, botón principal |
| `stone` | `#6F655A` | Texto secundario |
| `pine` | `#14291F` | Solo campañas de temporada (Navidad): fondo del banner regalo, con texto en blanco y `gold-light` |

Degradado metálico (`.text-gold` / `.bg-gold`): `#8C6A35 → #D4B677 → #A07D45 → #E6CF98 → #8C6A35`.
Usarlo solo en piezas grandes (logotipo del pie, filetes destacados), nunca en párrafos.

**Arena**: textura con grano SVG (`.grain`) + fotografía de dunas en bloques puntuales. No en toda la web.

## Tipografía

- **Bodoni Moda** (variable, eje `opsz`): titulares, nombre de marca, nombres de tratamientos, precios grandes.
  Tamaños fluidos con `clamp()`. Tracking `-0.02em` en grandes. Cursiva para frases de voz de marca.
- **Jost**: navegación, botones, metadatos, párrafos. 15–17 px, interlineado 1.6. Precios en `tabular-nums`.
- Etiquetas en minúscula/frase, nunca MAYÚSCULAS con tracking por defecto.

Escala orientativa (móvil → escritorio): display `clamp(4.5rem, 24vw, 22rem)`, h1 `clamp(2.6rem, 9vw, 6.5rem)`,
h2 `clamp(2rem, 6.5vw, 4.25rem)`, h3 `1.5rem–2rem`, cuerpo `1rem`, pequeño `0.8125rem`.

## Maquetación

- Margen lateral `--gutter: clamp(1.25rem, 5vw, 4rem)`; contenido máx. 1440 px.
- Móvil: una columna, imágenes a sangre, la reserva siempre a un pulgar (barra inferior).
- Escritorio: composiciones asimétricas; el texto alinea a la izquierda, los precios a la derecha.
- Bordes: `0` en imágenes a sangre, arco (`border-radius: 999px 999px 0 0`) en marcos, `999px` en botones.

## Movimiento

| Momento | Técnica | Por qué |
| --- | --- | --- |
| Carga del hero | SplitText: letras del logotipo suben desde máscara; el círculo y su filete se dibujan | Única secuencia de entrada, presenta la marca |
| Scroll en hero | ScrollTrigger pin + scrub: el portal circular se expande a pantalla completa | El “momento” memorable |
| Manifiesto | Palabras pasan de `sand-400` a `ink` con el scroll | Lectura pausada, ritmo de spa |
| Rituales | Tarjetas apiladas `sticky`; la anterior se reduce y oscurece | Muy visual en móvil, sin carruseles |
| Carta | Fila → “Detalles” despliega imagen y descripción | Respuesta a una acción del usuario |
| Navidad | Las 3 experiencias regalo cuelgan como adornos: bajan los hilos, se dibuja el círculo abierto y se balancean una vez | Temporada sin romper la marca: el portal del logo hecho adorno |

Duraciones 0.6–1.4 s, `power3.out` / `expo.out`. Con `prefers-reduced-motion`: sin pin, sin scrub, todo visible.

## Voz

Frases cortas, segunda persona (tú), sin superlativos vacíos. Los botones dicen lo que pasa:
“Reservar cita”, “Ver tratamientos”, “Enviar por WhatsApp”.
