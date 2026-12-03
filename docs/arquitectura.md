# Arquitectura y hoja de ruta

## Auditoría del punto de partida (diciembre 2026)

| Aspecto | Estado anterior | Problema frente a la visión | Decisión |
| --- | --- | --- | --- |
| Framework | Astro 5 estático | Ideal para landing, pero el panel de admin (citas, tienda, inventario, contabilidad, turnos) necesita una app interactiva con auth y servidor en el mismo dominio | **Next.js 16.5**: una sola app para web, tienda, reservas y `/admin` |
| Estilos | Tailwind 3 + `tailwind.config.js`, paleta lavanda | La paleta pedida es blanco/oro/arena | Tailwind 4 con tokens nuevos en CSS |
| Animación | AOS (fade-up genérico) + Swiper | Ni innovador ni de marca; AOS sin mantenimiento | GSAP (ScrollTrigger, SplitText — ahora gratuitos) + Lenis |
| Tipografía | Cormorant + Jost | Correcta pero poco “revista de moda” | Bodoni Moda (Didone de alto contraste) + Jost |
| Contenido | 10 servicios inventados, mucho texto en la landing | La visión pide poca información y servicios con precio | Landing mínima + página “Tratamientos” tipo carta con precios del CSV |
| Tienda | Sección Utsukusy dentro de la landing | Hace falta espacio propio | Ruta `/tienda` preparada para el catálogo |
| Despliegue | GitHub Pages con `withastro/action` | — | GitHub Pages con export estático de Next (temporal) |
| Harness de agentes | `instrucciones-agente-landing-spa.md` suelto | Sin specs persistentes | `AGENTS.md` + `CLAUDE.md` + `docs/` + skills del proyecto |

Se reutiliza: repo y workflow de Pages, logo, vídeo del hero, fotos locales (como placeholders de la carta),
y los precios reales del CSV `ESTIMACIÓN ESTÉTICA - Hoja 1.csv`. Los precios faciales salen de la hoja
«Carta de tratamientos faciales y precios». El material antiguo sigue en el historial de git.

## Rutas

| Ruta | Qué es | Estado |
| --- | --- | --- |
| `/` | Landing: hero portal, banner de Navidad, manifiesto, categorías, tratamiento firma, visita (la tienda queda en su ruta) | Maqueta |
| `/tratamientos` | Carta por categorías; nombre + duración + precio; “Detalles” despliega | Maqueta con precios reales parciales |
| `/tienda` | Catálogo | Placeholder hasta recibir la carpeta de productos |
| `/reservar` | 3 pasos: tratamiento → día/franja → nombre; envía por WhatsApp | Funcional sin backend |
| `/admin` | Panel de gestión | Maqueta de navegación, `noindex` |

## Fases

### Fase 1 — Maquetación (actual)
Export estático (`output: 'export'`), datos en `src/content/`, reservas por WhatsApp.

### Fase 2 — Tienda y reservas reales
- **Hosting con servidor**: Vercel (más sencillo) o Hostinger con Node.js. El dominio propio apunta ahí;
  la web pública y `/admin` comparten dominio.
- Quitar `output: 'export'` y el `basePath`; activar `cacheComponents: true` y `partialPrefetching: true`.
- **Base de datos**: Postgres en Supabase (incluye Auth, Storage para fotos de productos y RLS) con Drizzle ORM.
- **Pagos**: Stripe (Checkout + webhooks) para la tienda y bonos regalo.
- **Reservas**: tabla de citas con disponibilidad por cabina/profesional; confirmación por email/WhatsApp.

### Fase 3 — Panel de administración
Módulos (cada uno su segmento bajo `src/app/admin/`): resumen, citas (agenda), clientes, tienda (productos,
pedidos), inventario (stock, mermas, proveedores), contabilidad (ingresos/gastos, exportación CSV),
turnos (cuadrante del personal), ajustes. Protegido con `proxy.ts` + sesión; roles `owner`, `staff`.
UI del panel: misma marca pero densa y funcional (componentes headless; valorar shadcn/ui).

## Modelo de datos inicial (borrador)
`Treatment(id, category, name, durationMin, price, priceTo?, sessions, includes[], description, image)`,
`Product(id, line, name, price, size, image, stock)`, `Booking(id, treatmentId, date, slot, customer, status)`,
`Customer`, `StaffMember`, `Shift`, `StockMovement`, `LedgerEntry`.
Los tipos de `src/content/*.ts` ya siguen este modelo para migrar sin reescribir componentes.
