# CLAUDE.md

Portfolio de **Agustín Camacho** (fotógrafo y filmmaker), en español, para `acamachorisso.github.io`. Lo construye Juani y después lo edita Agustín solo, sin tocar código, desde Pages CMS.

El plan completo (decisiones, modelo de contenido, etapas, pruebas y riesgos) está en [docs/PLAN.md](docs/PLAN.md). La guía para Agustín, en [docs/GUIA.md](docs/GUIA.md). Leelos antes de proponer cambios.

## Estado actual

- Diseño: **A · Reel**, la página "Agustín Camacho" del canvas https://claude.ai/artifact/8gkBu9WP3M4iE2VqfYe1WR, con los cambios del 24/11 anotados en el plan (inicio).
- Repo: `origin` es `acamachorisso/acamachorisso.github.io` (Juani es colaborador).
- Online en https://acamachorisso.github.io desde el 24/11 (etapas 1 a 6). Falta lo que necesita la cuenta de Agustín o un navegador real (ver "Pendientes" en el plan).

## Stack

- Astro 7.4, salida estática, TypeScript estricto, Node 24 LTS.
- Contenido en YAML bajo `src/content/` y `src/data/site.yaml`, validado con zod en `src/content.config.ts`.
- Fotos en `src/assets/`, optimizadas por Astro (sharp). Videos MP4 en `public/videos/`.
- Editor: Pages CMS (`.pages.yml`), con etiquetas en español.
- Deploy: GitHub Actions a GitHub Pages. `site` y `base` se configuran en `astro.config.mjs` (y `BASE` en `scripts/check-links.mjs`).
- CSS propio en `src/styles/global.css`, sin Tailwind ni React. JS solo en: menú que se esconde al bajar y menú del celular con las tres líneas (`src/components/Nav.astro`), visor de fotos y videos (`src/components/Viewer.astro`, con `<dialog>`), flechas del carrusel, grilla de fotos del álbum (cada foto en la columna más corta, para que siga el orden del editor de izquierda a derecha; sin JS, columnas de arriba abajo), formulario, arranque del video del inicio (arranca también con "reducir movimiento", a pedido de Agustín) las herramientas para achicar fotos (`src/pages/achicar.astro`, en `/achicar/`), para achicar videos (`src/pages/achicar-video.astro`, en `/achicar-video/`, con WebCodecs y mediabunny), para subir videos de más de 20 MB (`src/pages/subir.astro`, en `/subir/`) y para mover o borrar muchas fotos juntas (`src/pages/ordenar.astro`, en `/ordenar/`), las tres sin menú ni Google: el link está en el editor y en la guía. Sin JS, todo se ve y los links llevan a la foto, al MP4 o a YouTube.

## Reglas que no se discuten

- Sin pull requests ni `develop`: desde el 24/11 se trabaja directo en `main`, que es lo que está online. Cada push publica, así que `npm test` (tipos, esquemas, build y links) tiene que pasar antes.
- Agustín también edita `main` desde Pages CMS. Antes de trabajar, traé lo último: `git pull --rebase`.
- Antes de cada push, Juani revisa con `npm run dev`. No hagas push ni toques la cuenta de GitHub de Agustín sin que te lo pidan.
- Categorías de Fotos y secciones de Videos son contenido, no código: el menú, el inicio y los contadores se arman solos. Una categoría o sección sin contenido no aparece.
- Cada categoría lista sus álbumes y cada sección sus videos, en orden (en el editor se arrastran). Un álbum o video va en una sola lista; si no está en ninguna, no se ve.
- Categorías y álbumes comparten `/fotos/<nombre>/`: si coinciden, el build frena con un error que dice cuál cambiar.
- Cada video lleva un link de YouTube **o** un MP4. Los MP4 y los "Próximamente" necesitan portada. El video del inicio, hasta 20 MB; los demás, hasta 200 MB. Toda la web, hasta 1 GB (GitHub Pages): el build frena antes.
- El editor (Pages CMS 3.0 desde el 1/12, en `app.pagescms.org/github/...`) sube hasta 20 MB por archivo y avisa en español si se pasa. Muchas fotos o de más de 20 MB: se achican en `/achicar/` (3000 px, calidad 90, en el navegador) para no llenar el repo. Las que entren sin achicar las achica la publicación (`scripts/achicar-fotos.mjs`, mismo tamaño y nombre, commit del bot en `main`): el editor muestra cada miniatura con el archivo entero y con fotos de 20 MB se traba. MP4 de más de 20 MB: `/subir/`, con la API de GitHub y una clave de Agustín guardada en su navegador. La API corta en unos 37 MB por archivo, así que guarda partes de 25 MB (`src/video-parts/`) que el build une (`src/lib/video-parts*.ts`). Videos pesados: `/achicar-video/` los deja en H.264 con calidad constante (quantizer 22; si el navegador no puede, por software a 12 Mbps; nunca por Mbps con la placa, que deja bloques en los cortes). Los MP4 del repo se achicaron el 9/12 con ffmpeg (`-crf 20 -preset slow -maxrate 20M`). Mover o borrar fotos: el editor lo hace de a una y al mover deja las rutas viejas en el contenido (rompe el build); `/ordenar/` lo hace de a muchas en un commit, cambia las rutas en `src/content/` y `src/data/` y arregla las rotas. Las dos herramientas comparten la clave y la API en `src/lib/github-client.ts` y `src/components/GitHubKey.astro`.
- Cada `<Image>` con `widths` lleva `width={upTo(...)}`: sin eso Astro publica una copia del tamaño original (10 MB con fotos de cámara). Las fotos grandes de la web (Sobre mí, accesos a Fotos y Videos, retrato, Contacto) van con `widthsUpTo(...)` hasta 1400–3000 px: con menos, en pantallas de MacBook y celulares se ven borrosas (pasó el 4/12 con las originales de Agustín).
- Los MB que ven Agustín y las herramientas son de 1.000.000 bytes, como los cuenta la Mac.
- Los errores de contenido dicen qué archivo y qué campo arreglar, en palabras que entienda Agustín.
- La clave de Web3Forms va en `src/config.ts` a propósito: igual es pública en el HTML.
- Accesibilidad y rendimiento: HTML semántico, teclado, contraste de 4.5 a 1, Lighthouse 90 o más.
- El precio del trabajo no aparece en ningún archivo ni documento que vea Agustín.

## Contenido que edita Agustín

| Carpeta o archivo | Qué es |
| --- | --- |
| `src/content/albums/` | Un YAML por álbum. `photos` es la lista ordenada |
| `src/content/photo-categories/` | Categorías de Fotos (Viajes, Trabajos, Personales y las que cree). `albums` es la lista ordenada de sus álbumes |
| `src/content/videos/` | Un YAML por video |
| `src/content/video-sections/` | Secciones de Videos, con formato horizontal o vertical. `videos` es la lista ordenada de sus videos |
| `src/data/site.yaml` | Textos, fotos fijas, video del inicio, showreel, email y redes |
| `src/assets/`, `public/videos/` | Fotos, imágenes y videos |

Si el pedido es de contenido (agregar un álbum, cambiar la bio), editá solo esos archivos y no toques el código.
