# Mueblería Reyes · Carta de bienvenida

Landing de presentación de Mueblería Reyes (Guayaquil, Ecuador): da la bienvenida, promociona la app de realidad aumentada e invita a visitar la tienda en línea.

## Stack

- **Astro 7 + TypeScript** con `output: 'server'` y `@astrojs/cloudflare`.
- **Tailwind CSS 4** vía `@tailwindcss/vite`.
- **@google/model-viewer** cargado de forma diferida para la vista 3D.
- **View Transitions** con `<ClientRouter />`.
- Iconos de **@lucide/astro** (sucesor mantenido de `lucide-astro`).

## Estructura

```
src/
  components/   Navbar, Hero (carta), AppPromo (app + visor 3D), Collaboration, Footer
  layouts/      BaseLayout: head, SEO, fuentes y View Transitions
  lib/          site.ts: marca, contacto, locale, moneda y enlaces
  pages/        index.astro
  styles/       global.css: tokens de Tailwind y clases compartidas
public/
  media/        Video de fondo del hero
  images/       Logo, ilustraciones y portada para redes
  *.png         Favicons generados desde el logo
```

La configuración del negocio vive en un solo lugar: `src/lib/site.ts` (locale `es-EC`, moneda `USD`, dirección, teléfono, horarios, redes, tienda y app).

## Empezar

```bash
npm install
# Copia .env.example a .env y completa tus credenciales
npm run dev
```

La web funciona sin variables de entorno: el visor 3D muestra un modelo de demostración.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `PUBLIC_MODEL_GLB_URL` | URL pública del `.glb` alojado en Cloudflare R2. |

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo. |
| `npm run check` | Verificación de tipos (`astro check`). |
| `npm run build` | Tipos + build de producción. |
| `npm run preview` | Previsualiza el build. |

## Despliegue

El adaptador oficial de Cloudflare genera la salida del Worker en `.cloudflare/output/`. La configuración de la cuenta (nombre del Worker, bindings y variables de entorno) vive en Cloudflare; publícala desde la integración de Git o con Wrangler cuando el Worker esté dado de alta. Wrangler ya está incluido como dependencia de desarrollo.

## Contenido por personalizar

- Datos del negocio, URL de la tienda, enlaces de la app y del vivero en `src/lib/site.ts`.
- Textos de la carta en `src/components/Hero.astro`, de la app en `src/components/AppPromo.astro` y de la colaboración en `src/components/Collaboration.astro`.
- Modelo `.glb` en Cloudflare R2 y su URL en `PUBLIC_MODEL_GLB_URL`.
- Video de fondo en `public/media/hero.mp4`; logo original en `public/images/logo-reyes.png`.
- Dominio real en `site` de `astro.config.mjs`.
