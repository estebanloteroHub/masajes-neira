# Neira · Masajes y estética

Web del centro (landing, carta de tratamientos, tienda, reservas) y futuro panel de administración.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # lint + tipos
npm run build   # export estático en ./out
```

- Specs para agentes y equipo: [AGENTS.md](AGENTS.md)
- Diseño: [docs/diseno.md](docs/diseno.md)
- Arquitectura y hoja de ruta: [docs/arquitectura.md](docs/arquitectura.md)
- Datos pendientes: [docs/contenido.md](docs/contenido.md)

Despliegue: cada push a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`).
