# gerlopez-dev.github.io

Portafolio personal de Gerardo Lopez, hecho con React 19 y Vite.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

El contenido (experiencia, proyectos, habilidades, contacto) está en `src/content/es.js` (español) y `src/content/en.js` (inglés).

## Despliegue

Cada push a `main` compila y publica el sitio con GitHub Actions
(`.github/workflows/deploy.yml`). Requisito único: en el repositorio,
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
