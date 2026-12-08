# AGENTS.md — Neira · Masajes y estética

Guía obligatoria para cualquier agente (Claude Code, Codex, Cursor…) o persona que trabaje en este repo.
Si algo de aquí choca con una petición explícita del usuario, gana el usuario: actualiza este archivo después.

## 1. Qué es este proyecto

Web de un centro de **masajes estéticos de lujo asequible** en Valladolid, más su tienda y, a futuro,
un **panel de administración** en el mismo dominio (`/admin`) para citas, tienda, inventario,
contabilidad, clientes y turnos.

Visión en una frase: *pocas palabras, imágenes que se sienten en la piel, y llegar a reservar en dos toques.*

- Repo: `github.com/estebanloteroHub/masajes-neira` · rama por defecto `main`.
- Preview pública: GitHub Pages → `https://estebanloterohub.github.io/masajes-neira/`.
- Idioma de la interfaz, el contenido y los commits: **español (España)**.

## 2. Stack (no cambiar sin acordarlo)

| Capa | Elección | Notas |
| --- | --- | --- |
| Framework | **Next.js 16.5** (App Router, React 19.3, TypeScript estricto) | Lee `node_modules/next/dist/docs/` antes de usar una API: esta versión difiere de lo que recuerdas. |
| Estilos | **Tailwind CSS 4.3** (config CSS-first en `src/app/globals.css`, `@theme`) | Sin `tailwind.config.js`. Tokens = variables CSS. |
| Movimiento | **GSAP 3.15** (+ ScrollTrigger, SplitText) con `@gsap/react` · **Lenis** para scroll suave | Todo GSAP dentro de `useGSAP` con `scope`. Nada de AOS/Swiper/Framer. |
| Tipografía | `next/font/google`: **Bodoni Moda** (display editorial) + **Jost** (UI/texto) | No añadir más familias. |
| Imágenes | `next/image` con loader propio (`src/lib/image-loader.ts`) | Unsplash remoto = placeholder; local en `public/`. |
| Datos | Archivos tipados en `src/content/*.ts` | Única fuente de verdad hasta que exista backend. |
| Paquetes | **npm** (hay `package-lock.json`) · Node ≥ 22.12 | |

### Fase actual: sitio estático
`next.config.ts` usa `output: 'export'` para publicar en GitHub Pages. Por eso **NO** se puede usar:
Server Actions, Route Handlers dinámicos, `cookies()/headers()`, `proxy.ts`, ISR, rewrites/redirects,
`cacheComponents`/`partialPrefetching` ni optimización de imágenes por defecto.
El `basePath` (`/masajes-neira`) se activa solo con `GITHUB_PAGES=true` (lo pone el workflow).
Rutas a ficheros de `public/` → siempre con `asset()` de `src/lib/paths.ts` o vía `next/image`.

### Fase siguiente (cuando llegue el backend / admin real)
Ver `docs/arquitectura.md`. Resumen: hosting con Node (Vercel o Hostinger Node), quitar `output: 'export'`,
activar `cacheComponents` + `partialPrefetching`, `proxy.ts` para proteger `/admin`,
Postgres (Supabase recomendado) con Drizzle, Auth, Stripe para la tienda.

## 3. Comandos

```bash
npm install          # dependencias
npm run dev          # http://localhost:3000
npm run check        # eslint + tsc (obligatorio antes de dar algo por terminado)
npm run build        # export estático a ./out
GITHUB_PAGES=true npm run build   # igual que en CI, con basePath
```

## 4. Estructura

```
src/
  app/
    layout.tsx            # raíz: <html>, fuentes, metadata global
    globals.css           # Tailwind 4 + tokens de diseño + utilidades (grano, oro…)
    (site)/               # web pública: header, footer, scroll suave, barra de reserva móvil
      page.tsx            #   landing
      tratamientos/       #   carta de tratamientos (nombre + precio, "Detalles" despliega)
      tienda/             #   tienda (placeholder hasta recibir catálogo)
      reservar/           #   flujo corto de reserva en 3 pasos (→ WhatsApp por ahora)
    admin/                # panel de administración (maqueta, noindex). Layout propio, sin Lenis.
  components/
    site/  home/  treatments/  booking/  shop/  admin/  ui/  motion/
  content/                # site.ts, treatments.ts, christmas.ts, products.ts, media.ts  ← editar aquí los datos
  lib/                    # paths.ts, image-loader.ts, whatsapp.ts, format.ts
public/brand/             # logo (máscaras PNG para colorear con CSS)
docs/                     # diseño, arquitectura, contenido pendiente
material/                 # entrada de Carol: precios, textos, fotos, diseños y campañas (ver su README)
```

Reglas: componentes de servidor por defecto; `'use client'` solo en hojas interactivas o animadas.
Un componente por archivo, nombre en PascalCase. Datos nunca hardcodeados en componentes: van a `src/content/`.

## 5. Dirección de diseño (resumen — completo en `docs/diseno.md`)

**Concepto: “Ritual en blanco y oro”.** Revista de moda + spa: mucho blanco, oro como luz (no como relleno),
arena como textura, fotografía cálida y táctil. El motivo de marca es el **círculo abierto del logo**
(una línea fina que dibuja a una mujer dentro de un círculo): portales circulares, arcos y filetes finos.

- **Colores** (tokens en `globals.css`): `paper #FFFFFF`, `sand-50 #FAF6F0`, `sand-100 #F3ECE1`,
  `sand-200 #E8DCCB`, `sand-400 #C9B393`, `gold #B08D57`, `gold-light #D9BF8C`, `gold-deep #7C6034`,
  `ink #1E1A15`, `stone #6F655A`. Texto pequeño nunca en `gold`/`gold-light` sobre blanco (contraste):
  usa `gold-deep` o `ink`.
- **Tipos**: Bodoni Moda para titulares grandes y nombres de tratamiento (alto contraste, tamaños generosos,
  tracking negativo leve). Jost para UI, precios (`tabular-nums`) y párrafos cortos.
- **Mobile first**: se diseña a 375 px y se amplía. Objetivos táctiles ≥ 44 px. Barra inferior de reserva en móvil.
- **Poca información**: la landing no explica, enseña. Máx. ~25 palabras por bloque.
- **Movimiento con intención**: una gran secuencia por pantalla (portal del hero, revelado del manifiesto,
  tarjetas apiladas). Siempre respetar `prefers-reduced-motion` (vía `gsap.matchMedia`).
- **Evitar** (delatan diseño genérico): etiquetas en MAYÚSCULAS con tracking sobre cada título, `→` pegado a
  botones, numeración 01/02/03 si no es una secuencia real, tarjetas idénticas con sombra gris,
  fade-up en todas las secciones, cadenas meta con “·”.

## 6. Contenido y placeholders

- **Rituales faciales (fuente oficial):** hoja «Carta de tratamientos faciales y precios» en Claude Sheets
  (pestañas Rituales, Limpiezas, Cócteles, Peelings, Programas y Extras). Si cambia un precio allí,
  se actualiza a mano en `src/content/treatments.ts` (bonos y programas ya calculados por la hoja).
- Masajes y corporal: `ESTIMACIÓN ESTÉTICA - Hoja 1.csv` (carpeta superior). Lo que no venga de ninguna
  de las dos fuentes lleva `placeholder: true`.
- Campañas de temporada (p. ej. Navidad) en `src/content/christmas.ts`, con `enabled` para retirarlas.
- Fotos: Unsplash (licencia libre) enlazadas en `src/content/media.ts`. Se sustituirán por fotos propias.
- **`material/`** es la carpeta donde Carol deja el material nuevo. Antes de tocar contenido, revisa si hay
  algo ahí más reciente que lo que hay en `src/content/`. No se sirve en la web: se copia/optimiza a mano.
- Todo dato pendiente (dirección, teléfono, horario, textos legales, catálogo) se lista en `docs/contenido.md`.
- Nunca copiar textos ni imágenes de las webs de referencia.

## 7. Calidad mínima antes de entregar

1. `npm run check` y `npm run build` sin errores.
2. Revisar en navegador a 375 px y 1440 px (Browser pane / Playwright): sin scroll horizontal, foco visible,
   textos legibles sobre imágenes.
3. Reduced motion: la página es usable y completa sin animaciones.
4. Imágenes con `alt` descriptivo en español; decorativas con `alt=""`.
5. Actualizar `docs/` si cambia una decisión.

## 7.1 Git
- Ramas `feat/…`, `fix/…`, `docs/…`. Commits en español, en imperativo y concisos.
- No commitear `.env*`, `out/`, `.next/`.

## 8. Skills del proyecto (`.agents/skills`, enlazadas en `.claude/skills`)

Instaladas desde skills.sh (`skills-lock.json`). Restaurar con `npx skills install`.

| Skill | Úsala cuando… |
| --- | --- |
| `frontend-design` (anthropics) | diseñes o rediseñes cualquier pantalla: plan de tokens → revisión → código → autocrítica. |
| `web-design-guidelines` (vercel) | revises UI/accesibilidad/UX antes de cerrar una tarea. |
| `vercel-react-best-practices` (vercel) | escribas componentes React/Next o optimices rendimiento. |
| `gsap-core`, `gsap-scrolltrigger`, `gsap-react` (greensock) | crees o toques cualquier animación. |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
