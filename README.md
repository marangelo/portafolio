# Portafolio de Maryan Espinoza

Sitio personal con presentación, proyectos, CV y blog: [me.endscom.com](https://me.endscom.com).

Es un sitio estático hecho con Astro, que partió de la plantilla [Astrofy](https://github.com/manuelernestog/astrofy) y fue rediseñado. El contenido principal está en inglés.

## Tecnologías

- [Astro 3](https://astro.build) con MDX, sitemap y RSS
- [Tailwind CSS](https://tailwindcss.com) con [daisyUI](https://daisyui.com) y el plugin de tipografía
- Temas propios claro y oscuro

## Desarrollo local

```bash
npm install
npm run dev
```

| Comando           | Qué hace                           |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Servidor de desarrollo             |
| `npm run build`   | Genera el sitio en `dist/`         |
| `npm run preview` | Sirve localmente el sitio generado |

No uses `sudo` con `npm`: deja archivos de `root` en `node_modules/` y el servidor falla con `EACCES`.

## Despliegue

El despliegue está automatizado en Cloudflare: cada push a `main` publica el sitio.

## Páginas

| Ruta                   | Contenido                                               |
| ---------------------- | ------------------------------------------------------- |
| `/`                    | Presentación, últimos proyectos y entradas del blog     |
| `/projects`            | Proyectos, con paginación                               |
| `/projects/[slug]`     | Detalle de un proyecto                                  |
| `/projects/tag/[tag]`  | Proyectos por etiqueta                                  |
| `/cv`                  | Perfil, experiencia, habilidades y formación            |
| `/blog`                | Entradas del blog, con detalle y etiquetas              |
| `/rss.xml`             | Feed RSS del blog                                       |

El enlace **Blog** del menú lleva a [blog.endscom.com](https://blog.endscom.com). Las rutas `/blog` de este repositorio siguen activas y se enlazan desde la portada.

## Estructura

```text
public/                 Capturas, imágenes y animaciones de Clawd
src/
├── components/         Cabecera, pie, listados, paginación, etiquetas y Clawd
├── content/
│   ├── blog/           Entradas en Markdown
│   ├── projects/       Proyectos en Markdown
│   └── config.ts       Esquema de ambas colecciones
├── layouts/            BaseLayout y PostLayout
├── pages/              Rutas del sitio
├── styles/global.css   Estilos globales
└── config.ts           Título y descripción del sitio
```

## Añadir contenido

Crea un archivo `.md` en `src/content/projects/` o `src/content/blog/`. El nombre del archivo define la URL.

```yaml
---
title: "Título"
description: "Descripción corta"
pubDate: "Jun 03 2025"
heroImage: "/app-11.png"        # opcional, archivo en public/
updatedDate: "Dec 07 2026"      # opcional
badge: "Nuevo"                  # opcional, se ve en el detalle
lang: "es"                      # opcional: en o es
tags: ['DOCKER', 'LARAVEL']     # opcional, sin repetidos
---
```

La portada muestra los 6 proyectos y las 3 entradas con `pubDate` más reciente.

Antes de publicar una captura, oculta los datos reales de clientes o usuarios.

## Dónde cambiar cada cosa

| Qué                          | Archivo                           |
| ---------------------------- | --------------------------------- |
| Enlaces del menú             | `src/components/Header.astro`     |
| Redes sociales               | `src/components/SocialLinks.astro`|
| Texto y correo de la portada | `src/pages/index.astro`           |
| CV                           | `src/pages/cv.astro`              |
| Colores de los temas         | `tailwind.config.cjs`             |
| Dominio del sitio            | `astro.config.mjs` y `public/robots.txt` |

## Commits

Formato `Emoji [TAG] Título`, con el título en español. Por ejemplo: `📝 [DOC] README con el estado del proyecto`.

## Créditos y licencia

- Base: [Astrofy](https://github.com/manuelernestog/astrofy), licencia MIT (ver [LICENSE](LICENSE)).
- Clawd (no oficial): [Clawd 400](https://github.com/khiqwq/clawd-400) de 风花叶, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modificado.
