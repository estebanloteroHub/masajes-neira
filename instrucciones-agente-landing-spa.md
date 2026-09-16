# Instrucciones para Agente IA — Landing Page de Spa / Centro de Masajes

## Contexto y objetivo

Vas a construir el **preview inicial (maquetación estática)** de una landing page para un centro de masajes y estética. El objetivo de esta fase es **solo visual/estructural**: que se pueda ver y navegar cómo quedaría la web, sin backend, sin lógica de reservas real ni integraciones. La funcionalidad se añadirá en una fase posterior.

Referencia de inspiración de diseño: **https://www.vitalityfloatspa.com/home**

Prioridad número uno en todo momento: **la UI debe ser simple, limpia y fácil de usar**. Un visitante debe poder, en menos de 10 segundos:
1. Entender qué tipo de centro es y qué sensación transmite (relajación, bienestar).
2. Encontrar el servicio que busca.
3. Encontrar cómo contactar o reservar.

Si en algún paso tienes que elegir entre "más bonito" y "más simple/usable", **elige simple/usable**.

---

## Fase 1 — Investigar la web de referencia

1. Abre **https://www.vitalityfloatspa.com/home** y recórrela completa (inicio, servicios, sobre nosotros, contacto) en tres anchos de pantalla: escritorio (1440px), tablet (768px) y móvil (375px).
2. Toma capturas de pantalla de cada sección relevante (hero, navegación, listado de servicios, testimonios, footer) en los tres tamaños. Guárdalas en una carpeta `reference/` para consulta interna — no se usan en la web final.
3. Extrae y documenta en un archivo `design-notes.md`:
   - **Paleta de color**: identifica los colores dominantes (usa el inspector del navegador o una herramienta de extracción de color sobre las capturas) y anota sus códigos HEX.
   - **Tipografía**: identifica si son fuentes de sistema, Google Fonts u otras (inspecciona el CSS/`font-family` cargado). Anota nombre de fuente para títulos y para cuerpo de texto.
   - **Estructura de navegación**: qué enlaces tiene el menú, si es sticky (fijo al hacer scroll), si hay un botón de reserva destacado.
   - **Jerarquía del hero**: qué combinación de imagen/video + titular + subtítulo + CTA usa.
   - **Cómo presentan los servicios**: ¿tarjetas, lista, acordeón? ¿con precio visible o no?
   - **Tono fotográfico**: luz natural, tonos cálidos/fríos, personas o solo ambiente, primeros planos o espacios amplios.
   - **Animaciones/transiciones**: fade-ins al hacer scroll, parallax, hover en botones/tarjetas, transición entre secciones.
   - **Cómo facilitan el contacto/reserva**: formulario, teléfono, WhatsApp, botón flotante, integración con calendario externo.
   - **Testimonios**: formato (carrusel, grid, cita simple) y si muestran nombre/foto.
4. **Importante — uso de la referencia**: esta web es propiedad de un tercero. Úsala **solo como inspiración de estilo y estructura** (paleta, proporciones, tono, patrones de UX). No copies textos, no descargues ni reutilices sus fotografías, logos o vídeos originales. Todo el contenido visual del sitio nuevo debe salir de bancos de imágenes de uso libre o de material propio (ver Fase 4).

---

## Fase 2 — Sistema de diseño propio

Con las notas de la Fase 1 como referencia de *estructura*, define un sistema de diseño propio con esta dirección estética:

### Paleta de color
- **Lavanda** como color primario, en 2–3 variantes (ej. lavanda suave para fondos, lavanda medio para acentos, lavanda oscuro/malva para texto o detalles).
- **Dorado/estuco con grano** como color secundario cálido: un dorado apagado tipo "champagne" o "arena dorada", aplicado idealmente como textura sutil (ver Fase 4) más que como color plano, para dar sensación de calidez y lujo discreto.
- Neutros de apoyo: blanco roto/crema y un gris cálido para texto de cuerpo (evitar negro puro, rompe la sensación relajante).
- Sugerencia de paleta de partida (ajustable tras ver el resultado):
  ```
  --lavender-50:  #F4F0FA
  --lavender-200: #D9CCEC
  --lavender-500: #9B85C4
  --lavender-800: #4E3D73
  --gold-stucco:  #C9A15E
  --gold-light:   #E8D6B0
  --cream:        #FBF8F3
  --ink:          #3A3440
  ```
- **Verifica el contraste de texto sobre fondo** (mínimo AA de WCAG) especialmente con los tonos lavanda claro y dorado — son paletas pastel y es fácil que el texto quede poco legible.

### Tipografía
- Título/branding: una serif elegante y suave (ej. **"Cormorant Garamond"**, **"Playfair Display"** o **"Fraunces"** de Google Fonts).
- Cuerpo de texto/UI: una sans-serif limpia y muy legible (ej. **"Jost"**, **"Manrope"** o **"Inter"**).
- Tamaños generosos, buen interlineado (line-height ~1.6 en párrafos) para reforzar la sensación de calma y evitar densidad visual.

### Texturas
- Aplica la textura de **estuco dorado con grano** como fondo de secciones puntuales (por ejemplo, la sección "Sobre nosotros" o "Filosofía"), no en toda la web, para que mantenga elegancia y no sature.
- Puede lograrse con una textura de imagen (Fase 4) o generarse con CSS/SVG (ruido sutil + degradado dorado). Prioriza que el archivo pese poco.

---

## Fase 3 — Arquitectura de contenidos: servicios (10 iniciales)

Usa este listado como contenido de partida (placeholder editable, no definitivo) para maquetar la sección de servicios. Cada servicio necesita: nombre, categoría, descripción breve (máx. 2 líneas) e icono o imagen representativa.

1. **Masaje Relajante** — Masajes — Técnica suave con aceites esenciales para liberar tensión y calmar la mente.
2. **Masaje Descontracturante** — Masajes — Presión profunda enfocada en nudos musculares y contracturas.
3. **Masaje con Piedras Calientes** — Masajes — Calor terapéutico combinado con masaje para una relajación profunda.
4. **Maderoterapia** — Corporal — Técnica con instrumentos de madera que ayuda a modelar y activar la circulación.
5. **Presoterapia** — Corporal — Compresión secuencial que mejora la circulación y reduce la retención de líquidos.
6. **Facial Hidratante Utsukusy** — Facial — Limpieza profunda e hidratación con línea Utsukusy para piel luminosa.
7. **Facial Anti-Edad Utsukusy** — Facial — Tratamiento con activos Utsukusy enfocado en firmeza y líneas de expresión.
8. **Ritual Purificante Utsukusy** — Facial — Limpieza + mascarilla Utsukusy para pieles con impurezas o exceso de grasa.
9. **Drenaje Linfático Corporal** — Corporal — Técnica manual suave que estimula el sistema linfático y reduce hinchazón.
10. **Ritual de Bienestar Completo** — Experiencia — Combinación de masaje + facial en una sesión pensada para desconexión total.

Estructura recomendada para la sección: **grid de tarjetas** (3 columnas en escritorio, 1 en móvil), cada tarjeta con imagen, nombre, categoría (etiqueta pequeña), descripción breve y botón "Reservar" o "+ Info". Añade filtro/pestañas simples por categoría (Masajes / Corporal / Facial / Utsukusy) para que sea fácil encontrar el servicio buscado sin scroll infinito.

---

## Fase 4 — Recursos visuales: imágenes, vídeo, fuentes, texturas

**Regla general**: no se descarga nada directamente de vitalityfloatspa.com. Todo el material debe venir de bancos gratuitos de uso comercial libre.

1. **Imágenes** (fuentes sugeridas: Unsplash, Pexels, Pixabay):
   - Búsquedas orientativas: "spa massage relaxation", "lavender spa", "facial treatment skincare", "wooden massage therapy", "wellness center interior", "hot stone massage".
   - Prioriza fotos con luz natural suave, tonos cálidos/violáceos, espacios amplios y poca gente en cuadro (o manos/detalle en vez de rostros, si se busca un tono más discreto).
   - Descarga en alta resolución pero optimiza (WebP, compresión) antes de usarlas en el proyecto.
2. **Vídeo corto de ambiente** (fuentes sugeridas: Pexels Videos, Coverr, Mixkit):
   - Buscar clips cortos en loop (5–15 seg), sin sonido necesario, de temática spa/agua/velas/manos aplicando aceite — para usar como fondo del Hero o de una sección destacada.
   - Debe pesar poco (comprimir a MP4/WebM, resolución máx. 1920px, bitrate contenido) para no penalizar la velocidad de carga.
3. **Fuentes**: importar directamente desde Google Fonts (las elegidas en Fase 2), con `font-display: swap` para no bloquear el render.
4. **Texturas**: buscar "gold stucco texture", "grain texture gold", "plaster texture" en los mismos bancos, o generar una textura de ruido sutil por CSS/SVG si no se encuentra nada adecuado.
5. Organiza todo en el proyecto así:
   ```
   /public
     /images
       /services
       /hero
       /textures
     /video
   ```

---

## Fase 5 — Stack tecnológico (compatible con Hostinger y GitHub)

Para esta fase de preview, recomendado usar un **sitio estático moderno**, sin backend:

- **Framework**: [Astro](https://astro.build) — genera HTML/CSS/JS estático optimizado, ideal para landing pages, rápido, y permite añadir "islas" interactivas más adelante (formulario de reserva, calendario) sin rehacer el sitio.
  - Alternativa igualmente válida si el agente ya tiene más soltura con ella: Vite + HTML/CSS/JS vanilla, o Next.js con exportación estática (`output: 'export'`).
- **Estilos**: Tailwind CSS, configurando la paleta de la Fase 2 como tokens (`tailwind.config` con los colores lavanda/dorado).
- **Animaciones/transiciones**: [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/) o GSAP (scroll-triggered) para fade-ins y entradas suaves; transiciones CSS nativas para hover en tarjetas y botones.
- **Carrusel de testimonios/galería**: Swiper.js (ligero, sin dependencias pesadas).
- **Sin backend, sin base de datos** en esta fase. El formulario de contacto/reserva se maqueta visualmente pero no necesita enviar datos todavía (puede quedar como `action="#"` o con un mensaje de "próximamente").

### Compatibilidad de despliegue
- **GitHub**: inicializar repo, commitear el proyecto completo (código fuente, no solo el build). Añadir `.gitignore` para `node_modules` y carpeta de build.
- **Hostinger**: el resultado de `npm run build` genera una carpeta estática (`dist/` en Astro/Vite) que se puede subir directamente por el Administrador de Archivos o FTP de Hostinger — no requiere Node.js corriendo en el servidor. Si Hostinger tiene integración Git, configurar el build command (`npm run build`) y carpeta de salida (`dist`).
- Mantener rutas relativas y evitar dependencias que requieran un servidor Node en producción, para asegurar compatibilidad con hosting compartido tipo Hostinger.

Estructura de proyecto sugerida:
```
/src
  /components   (Header, Hero, ServicesGrid, About, Utsukusy, Testimonials, Gallery, Contact, Footer)
  /styles
  /pages
    index.astro
/public
  /images
  /video
tailwind.config.js
astro.config.mjs
```

---

## Fase 6 — Construcción secuencial de la landing page

Construye las secciones en este orden, cada una simple y enfocada en un solo mensaje:

1. **Header / Navegación**: logo, enlaces (Servicios, Sobre Nosotros, Utsukusy, Contacto), sticky al hacer scroll, botón "Reservar" siempre visible y destacado (color dorado sobre fondo lavanda o viceversa, con buen contraste).
2. **Hero**: vídeo o imagen de fondo de ambiente spa, titular corto y emocional, subtítulo de una línea, un único CTA principal ("Reserva tu experiencia").
3. **Sobre Nosotros / Filosofía**: párrafo breve, tono cálido, fondo con textura de estuco dorado, apoyado con una imagen.
4. **Servicios**: el grid de 10 tarjetas de la Fase 3, con filtro por categoría. Esta es la sección más importante para la usabilidad — debe ser escaneable en segundos.
5. **Utsukusy destacado**: sección específica mostrando que se usan/venden productos Utsukusy, con imagen de producto y breve texto de por qué se eligió esa línea.
6. **Galería**: mosaico o carrusel de imágenes/vídeo del espacio y tratamientos.
7. **Testimonios**: carrusel simple con 3–4 citas.
8. **Contacto / Reserva**: dirección, horario, teléfono/WhatsApp, mapa (puede ser un embed de Google Maps estático de momento), y formulario simple maquetado (nombre, servicio de interés, mensaje).
9. **Footer**: redes sociales, horario resumido, aviso legal básico, enlace rápido de vuelta a "Reservar".

En todo momento: **máximo 2–3 clics** desde cualquier punto de la web hasta poder reservar o contactar (botón sticky de "Reservar"/WhatsApp flotante es buena práctica aquí).

---

## Fase 7 — Animaciones y microinteracciones (dar experiencia relajante)

- Fade-in + leve desplazamiento vertical (ej. 20px) al entrar cada sección en el viewport — usar AOS o CSS `@media (prefers-reduced-motion)` respetado.
- Transiciones suaves (300–500ms, `ease-in-out`) en hover de botones y tarjetas de servicio (leve escala o cambio de sombra, nunca brusco).
- Si se usa vídeo de fondo en el Hero: loop silencioso, `autoplay muted loop playsinline`, con una imagen de fallback para móviles con conexión lenta.
- Scroll suave (`scroll-behavior: smooth`) entre secciones ancladas del menú.
- Evitar animaciones muy rápidas, parpadeos o parallax agresivo — el objetivo es transmitir calma, no dinamismo.

---

## Fase 8 — Checklist final antes de entregar el preview

- [ ] La paleta lavanda + dorado estuco se aplica de forma consistente y con buen contraste de texto.
- [ ] Las 10 fichas de servicio están completas, categorizadas y son fáciles de escanear.
- [ ] Hay un CTA de reserva/contacto visible desde cualquier punto de scroll.
- [ ] El sitio es responsive y se ve bien en móvil, tablet y escritorio.
- [ ] Ninguna imagen, texto o vídeo proviene directamente de vitalityfloatspa.com.
- [ ] El proyecto compila a una carpeta estática (`dist/`) sin necesidad de servidor Node en producción.
- [ ] El repositorio Git está inicializado y listo para subir a GitHub.
- [ ] Las animaciones son sutiles y no afectan negativamente al tiempo de carga.

---

## Qué NO hacer en esta fase

- No implementar backend, base de datos, envío real de formularios ni pasarela de pago.
- No integrar calendario de reservas real (Calendly, etc.) todavía — solo dejar el espacio/diseño preparado para ello.
- No usar contenido (texto/imagen/vídeo) copiado directamente del sitio de referencia.

---

*Este documento está pensado para pegarse directamente como instrucción/prompt a un agente de IA (por ejemplo Claude Code) que tenga acceso a herramientas de navegación web, sistema de archivos y ejecución de comandos.*
