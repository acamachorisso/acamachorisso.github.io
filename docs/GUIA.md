# Guía para editar tu web

Tu web está en **https://acamachorisso.github.io**. La cambiás desde **Pages CMS**, un editor que funciona en el navegador. No hace falta tocar código.

## Cómo funciona

1. Entrás al editor y cambiás algo: un álbum, un video, un texto.
2. Tocás **Guardar**.
3. En 1 o 2 minutos el cambio está online. Si no lo ves, recargá la página de tu web.

Si algo quedó mal cargado (por ejemplo, una foto que falta o un link de YouTube roto), **la web no se rompe**: el cambio no se publica y queda online la versión anterior. Más abajo está cómo ver qué pasó.

## Entrar al editor

1. Abrí **https://app.pagescms.org**.
2. Tocá **Iniciar sesión con GitHub** (o *Sign in with GitHub*) y entrá con tu cuenta `acamachorisso`.
3. Elegí el proyecto **acamachorisso.github.io**. Si no aparece en la lista, entrá directo a **https://app.pagescms.org/github/acamachorisso/acamachorisso.github.io/main** y guardalo en favoritos. La dirección cambió el 1/12/2026 con la versión nueva del editor: si tenías guardada una sin `/github/`, ahora da "Página no encontrada".

A la izquierda vas a ver:

| En el editor | Qué es |
| --- | --- |
| Álbumes de fotos | Cada álbum, con sus fotos |
| Categorías de fotos | Viajes, Trabajos, Personales y las que crees. Adentro de cada una, sus álbumes en orden |
| Videos | Cada video, de YouTube o MP4 |
| Secciones de videos | Proyectos, Videos cortos y las que crees. Adentro de cada una, sus videos en orden |
| Datos generales | Textos, fotos de la web, video del inicio, email y redes |
| Medios (*Media*) | Todos los archivos subidos (fotos y videos) |

### Los botones

El editor sale en el idioma de tu navegador. Si lo ves en inglés, el nombre del botón está entre paréntesis.

- **Nueva entrada** (*New entry*): crear algo nuevo. **Editar** (*Edit*): abrir uno de la lista. **Guardar** (*Save*): guardar y publicar.
- **⋮**: menú con **Eliminar** (*Delete*), **Cambiar nombre** (*Rename*) y **Ver en GitHub**, en cada fila de la lista y arriba a la derecha cuando editás algo.
- **Subir** (*Upload*): subir desde la compu. **Seleccionar** (*Select*): elegir algo ya subido. **Agregar elemento** (*Add item*): sumar un renglón a una lista. **Requerido**: obligatorio.
- **Volver a la lista**: tocá el nombre de la sección arriba a la izquierda (por ejemplo, *Álbumes de fotos*).
- **Ocultar** y **Próximamente** son interruptores: se tocan para prenderlos o apagarlos.
- **No muevas fotos ni videos a otra carpeta en Medios**: los álbumes y videos que los usan los siguen buscando en el lugar viejo y la publicación se frena. Para mover o borrar fotos usá [Ordenar fotos](#borrar-o-mover-muchas-fotos-juntas), que además las mueve de a muchas.
- **No uses Cambiar nombre**: cambia la dirección del álbum o video y lo saca de su categoría o sección. Para cambiar el nombre que se ve, editá el campo Nombre o Título.

## Fotos

### Antes de subir: exportá bien las fotos

- **Cada foto, hasta 20 MB.** Si pesa más, el editor no la sube y avisa que supera el límite.
- **Si vas a subir muchas, achicalas antes en https://acamachorisso.github.io/achicar/** (guardala en favoritos). Arrastrá todas las fotos juntas, aunque sean cientos, o elegí la carpeta entera. Se achican en tu compu, sin subirse a ningún lado, y te bajás un **.zip** con todas: descomprimilo y subí esas fotos al editor. Quedan en 3000 px y calidad 90: la web muestra hasta 2560 px, así que se ven igual que el original, y pesan unas 15 veces menos. GitHub, donde se guarda tu web, recomienda no pasar de 5 GB: 300 fotos originales de 19 MB ya lo pasan, y achicadas ocupan unos 400 MB.
- Sirve también para cualquier foto de más de 20 MB.
- Si subís alguna sin achicar, **se achica sola al publicar**: la web la guarda en 3000 px con el mismo nombre, para que el editor no se trabe mostrando fotos de 20 MB. En el editor puede tardar unos minutos en aparecer achicada. Igual, si son muchas, achicalas antes: la original queda guardada en el historial de GitHub y ocupa lugar.
- Si exportás desde Lightroom, también sirve: JPG, lado largo 3000 px, calidad 90.
- Las fotos **.HEIC** del iPhone no sirven: exportalas como JPG.

### Crear un álbum

1. **Álbumes de fotos** → **Nueva entrada**.
2. Completá:
   - **Nombre del álbum**: por ejemplo "Italia". También arma la dirección: `/fotos/italia/`.
   - **Tipo** (opcional): una etiqueta corta, como Evento o Producto.
   - **Descripción** (opcional): una o dos líneas.
   - **Portada**: la foto que se ve en la lista de álbumes.
   - **Fotos**: con **Subir** elegís varias a la vez en la ventana de la compu (Ctrl o Shift); con **Seleccionar**, las que ya subiste. **Arrastrá las miniaturas para cambiar el orden**: en la web se ven en ese orden, de izquierda a derecha (en la compu, de a tres por fila).
3. **Guardar**.
4. **Sumalo a su categoría**: **Categorías de fotos** → por ejemplo **Viajes** → en **Álbumes**, tocá **Agregar elemento**, elegí el álbum nuevo, arrastralo al lugar donde lo querés y tocá **Guardar**. Hasta que no esté en una categoría, el álbum no se ve en la web.

### Ordenar los álbumes

Los álbumes se ordenan **adentro de cada categoría**: **Categorías de fotos** → la categoría → en **Álbumes**, arrastralos desde los puntitos ⠿ hacia arriba o hacia abajo → **Guardar**. El primero de la lista es el primero en la web, y "Álbum anterior" y "Álbum siguiente" siguen ese mismo orden.

- **Pasar un álbum a otra categoría**: sacalo de la lista de una (con el tacho de su renglón) y sumalo en la otra. Un álbum va en **una sola categoría**: si queda en dos, la publicación se frena y te avisa cuál sacar.

### Cambiar las fotos de un álbum

- **Agregar**: en el campo Fotos, subí o elegí las nuevas.
- **Ordenar**: arrastralas.
- **Sacar una foto**: tocá el tacho abajo a la derecha de la miniatura y guardá. Deja de verse en la web.

Sacar una foto del álbum **no la borra**: sigue guardada y ocupa lugar. Para borrarla del todo, usá [Ordenar fotos](#borrar-o-mover-muchas-fotos-juntas): en **Sin usar en la web** están todas las que ya no usa ningún álbum. Ojo en el editor: en la ventana de **Seleccionar** aparece un menú **⋮** con **Eliminar**; cuando elegís fotos, tocá la foto, no los tres puntos.

### Ocultar o borrar un álbum

- **Ocultar (sin borrarlo)**: prendé el interruptor y guardá. No se ve, pero queda guardado para después.
- **Borrar**: en la lista de álbumes, **⋮ → Eliminar**. Si sigue en la lista de su categoría, no pasa nada: se ignora (igual podés sacarlo de ahí para que quede prolijo). Después, si no vas a usar sus fotos, borralas desde [Ordenar fotos](#borrar-o-mover-muchas-fotos-juntas).

### Borrar o mover muchas fotos juntas

En el editor, borrar y mover fotos se hace de a una. Para hacerlo con muchas está **https://acamachorisso.github.io/ordenar/** (guardala en favoritos). Usa la misma clave que [Subir videos](#videos-de-más-de-20-mb): si ya la creaste en ese navegador, no la pide de nuevo.

1. Arriba, elegí la carpeta. **Sin usar en la web** junta las fotos que no están en ningún álbum ni página: se pueden borrar sin que cambie nada.
2. Tocá las fotos para elegirlas: se marcan con una tilde. Con **Shift** se eligen todas las que hay entre dos, y **Elegir todas** marca la carpeta entera.
3. En la barra de abajo: **Mover a…** (elegí la carpeta o escribí el nombre de una nueva) o **Borrar**.

Mientras se guarda podés seguir eligiendo otras: las acciones se hacen en orden, una atrás de la otra, y abajo dice cómo salió cada una.

- **Mover** cambia la foto también en los álbumes y páginas que la usan, así que nada se rompe. Las carpetas son para ordenarte vos: en la web no se notan.
- **Borrar** saca las fotos de los álbumes donde estaban. No deja borrar una **portada** ni todas las fotos de un álbum: primero elegí otra portada en el editor, o borrá el álbum.
- Si hay fotos que la web no encuentra (por ejemplo, porque las moviste en **Medios**), arriba aparece un aviso con el botón **Arreglar**.
- Si tenés el editor abierto, recargalo para ver los cambios.

### Categorías de fotos (Viajes, Trabajos, Personales…)

- **Crear una**: **Categorías de fotos** → **Nueva entrada** → nombre, orden y sus álbumes → **Guardar**.
- Una categoría **sin álbumes no aparece** en la web.
- **Orden**: es la posición en el menú Fotos (1 va primero).
- Una categoría **no puede llamarse igual que un álbum**, porque los dos usarían la misma dirección (`/fotos/…`). Si pasa, la publicación se frena y te avisa cuál cambiar.
- **Antes de borrar una categoría**, pasá sus álbumes a otra. Si no, esos álbumes dejan de verse en la web.

## Videos

### Agregar un video de YouTube

1. **Videos** → **Nueva entrada**.
2. **Título** y **Tipo** (Videoclip, Publicidad…).
3. **Link de YouTube**: en YouTube, tocá Compartir → Copiar y pegalo acá.
4. **Portada** (opcional): si la dejás vacía, se usa la miniatura de YouTube.
5. **Guardar**.
6. **Sumalo a su sección**: **Secciones de videos** → por ejemplo **Proyectos** → en **Videos**, tocá **Agregar elemento**, elegí el video, arrastralo a su lugar y tocá **Guardar**. Hasta que no esté en una sección, el video no se ve en la web.

### Agregar un video MP4 (por ejemplo, un video corto)

1. Exportalo en **MP4 (H.264)** y **achicalo en https://acamachorisso.github.io/achicar-video/** (ver [Achicar un video](#achicar-un-video-antes-de-subirlo)). Los **.MOV** del celular no sirven.
2. **Videos** → **Nueva entrada** → título.
3. **Archivo MP4**: subilo. El editor sube **hasta 20 MB**; si pesa más, mirá [Videos de más de 20 MB](#videos-de-más-de-20-mb).
4. **Portada**: obligatoria. Es un cuadro del video en JPG.
5. **Guardar**. La duración se calcula sola.
6. Sumalo a su sección, como en el paso 6 de arriba.

Cada video lleva **un link de YouTube o un MP4, no los dos**.

### Achicar un video antes de subirlo

Lo que exporta tu programa de edición suele pesar el doble o el triple de lo que hace falta para la web: un reel de 34 segundos a 23 Mbps pesa 99 MB, tarda en arrancar en el celular y llena la web. **https://acamachorisso.github.io/achicar-video/** (guardala en favoritos) lo deja con la misma resolución y el mismo audio, y en pantalla se ve igual:

1. Abrila en **Chrome** y arrastrá el video (o varios). Se achica en tu compu, sin subirse a ningún lado; no cierres la pestaña mientras tanto.
2. Tocá **Descargar**. Si pesa hasta 20 MB, subilo en el editor; si pesa más, en [Subir videos](#videos-de-más-de-20-mb).

Si dice que **ya está liviano**, subí el original como está. Los videos **HDR** (como los que graba el iPhone) no los achica: exportalos en SDR (Rec. 709) desde tu programa.

### Videos de más de 20 MB

El editor no sube archivos de más de 20 MB. Para esos está **https://acamachorisso.github.io/subir/** (guardala en favoritos), que acepta MP4 de hasta **200 MB**:

1. Abrila y arrastrá el video (o tocá para elegirlo). Esperá la barra hasta que diga **Listo**. No cierres la pestaña mientras sube.
2. En el editor: **Videos** → **Nueva entrada** (o el video que ya tenías) → **Archivo MP4** → **Seleccionar**, y elegí el video de la lista. Si todavía no aparece, esperá un minuto y recargá.
3. Portada, **Guardar** y sumalo a su sección, como siempre.

Un video de más de 25 MB se guarda en partes: en el editor figura con unos 25 MB y la vista previa se corta, pero en la web se ve entero y con toda su calidad.

**La primera vez** la página te pide una clave de tu cuenta de GitHub. Tocá **crear la clave en GitHub** (ya viene casi completa), en **Repository access** elegí **Only select repositories** y marcá **acamachorisso.github.io**, tocá **Generate token**, copiá la clave (empieza con `github_pat_`) y pegala en la página. Queda guardada en ese navegador y sirve también para Ordenar fotos; en otra compu hay que pegarla de nuevo.

Toda la web (fotos y videos) puede pesar hasta 1 GB, lo máximo que publica GitHub. Si se pasa, la publicación se frena y dice qué videos pesan más: achicalos en [Achicar videos](#achicar-un-video-antes-de-subirlo) y volvé a subirlos con el mismo nombre, o borrá los que ya no uses desde **Medios**. Los **videos largos** (proyectos, videoclips) conviene subirlos a YouTube y usar el link: se ven mejor con cualquier conexión.

### Créditos (opcional)

Salen chicos debajo del título cuando se abre el video.

- **Créditos**: tocá **Agregar elemento** por cada persona o equipo y completá **Rol** (Cámara, Dirección, Edición y Color…) y **Nombre**. Se ordenan arrastrando.
- **Nota**: una línea suelta que va arriba de los créditos, como "(Publicidad no oficial)".

### Videos "Próximamente" (como Porsche)

- Con **Próximamente** prendido, el video se ve en gris con el cartel "Próximamente" y sin link. Necesita una portada.
- **Cuando salga**: pegá el link de YouTube, apagá Próximamente y guardá.

### Secciones de videos (Proyectos, Videos cortos…)

- **Crear una**: **Secciones de videos** → **Nueva entrada** → nombre, formato, orden y sus videos.
- **Ordenar los videos**: **Secciones de videos** → la sección → en **Videos**, arrastralos desde los puntitos ⠿ → **Guardar**. Los "Próximamente" se muestran siempre al final. Un video va en **una sola sección**.
- **Orden** (el número): es la posición de la sección en la página Videos (1 va primero).
- **Formato**:
  - **Horizontal**: grilla de 16:9, como Proyectos.
  - **Vertical**: carrusel de 9:16, como Videos cortos.
- Una sección **sin videos no aparece**. Los contadores, como "Proyectos (9)", se calculan solos.

## Inicio y showreel

### Video de fondo del inicio

Es el video que se ve atrás de tu nombre: corto, sin sonido y en loop.

1. Exportalo así: **MP4 (H.264), 1080p, sin audio, de 10 a 20 segundos y de menos de 15 MB**.
2. **Datos generales** → **Video del inicio** → sacá el actual con el tacho y subí el nuevo con **Subir**.
3. **Imagen del video del inicio**: subí un cuadro del video en JPG. Se ve mientras el video carga y en celulares con ahorro de batería.
4. **Guardar**.

Si el video pesa más de 20 MB, la publicación se frena: tardaría mucho en arrancar, sobre todo en el celular.

### Botón "Ver showreel"

El campo **Datos generales → Showreel** no es un video ni un link: dice cuál de tus videos es el showreel. Ya está elegido el video **Showreel**, que hoy está en Próximamente, y por eso el botón no aparece.

1. Cuando tengas el showreel completo en YouTube, abrí el video **Showreel** en **Videos**, pegá el link y apagá **Próximamente**.
2. **Guardar**. En 1 o 2 minutos aparece "Ver showreel" en el inicio, debajo de "Fotógrafo — Filmmaker".

## Datos generales

Ahí están los textos y las fotos fijas de la web:

- Nombre y frase ("Fotógrafo — Filmmaker").
- **Sobre mí corto** (inicio), **primera frase** y **bio** (página Sobre mí). En la bio, un párrafo nuevo es una línea en blanco.
- Fotos del inicio, retrato, foto de Contacto y logo. La vista previa del logo parece un cuadro vacío porque es blanco sobre blanco: está bien así.
- Email y redes: salen en el pie. En Contacto sale solo Instagram, abajo de la foto. El texto de Contacto (arriba del formulario) se puede dejar vacío.
- **Imagen al compartir el link**: la que aparece cuando alguien pega el link de tu web en WhatsApp o Instagram.

Los mensajes del formulario de Contacto llegan a **acamacho.contacto@gmail.com**. Si querés cambiar esa casilla, hay que hacerlo en Web3Forms: pedíselo a Juani.

## Si el editor no sube un archivo

Si dice que **supera el límite de 20 MB**:

- **Fotos**: achicalas en **https://acamachorisso.github.io/achicar/** (ver [Antes de subir](#antes-de-subir-exportá-bien-las-fotos)).
- **Videos**: ver [Videos de más de 20 MB](#videos-de-más-de-20-mb).

Si dice **error 413**, tenés guardada la versión vieja del editor: recargá con **Ctrl + Shift + R** (ver [Si el editor no abre](#si-el-editor-no-abre)).

## Si el editor no abre

Si dice **"No se pudo iniciar la aplicación"** o **"Could not start the app"**, el navegador quedó con una versión vieja del editor guardada:

1. Recargá sin usar lo guardado: **Ctrl + Shift + R** en Windows, **Cmd + Shift + R** en Mac. En el celular, cerrá la pestaña y abrila de nuevo.
2. Si sigue igual, probá en una ventana de incógnito. Si ahí anda, borrá los datos del sitio: en Chrome, tocá el ícono a la izquierda de la dirección → **Configuración del sitio** → **Borrar datos**.
3. Si dice **"Página no encontrada"**, la dirección es vieja: entrá por **https://app.pagescms.org** (ver [Entrar al editor](#entrar-al-editor)).

Si nada de eso anda, el problema es del editor y no de tu web, que sigue online igual: avisale a Juani.

## Si algo no se publica

1. Entrá a **https://github.com/acamachorisso/acamachorisso.github.io/actions** con tu cuenta de GitHub (sin entrar, no se ven los mensajes).
2. El último intento con una **cruz roja** es el que falló. Tocalo y después tocá **build**.
3. Buscá el mensaje en español. Dice qué archivo y qué campo arreglar. Por ejemplo:
   - `albums → italia` · `photos.3: No encuentro esa imagen…` → en el álbum Italia, la foto número 4 (se cuenta desde 0) no está. Si la moviste de carpeta, abrí [Ordenar fotos](#borrar-o-mover-muchas-fotos-juntas) y tocá **Arreglar**.
   - `videos → dvd` · `Cada video lleva un link de YouTube o un archivo MP4, no los dos.`
4. Arreglalo en el editor y guardá. Se vuelve a publicar solo.

Mientras tanto, la web sigue mostrando la última versión que funcionó. Si no entendés el mensaje, mandale una captura a Juani.

## Qué no tocar

Desde el editor no podés romper nada. En GitHub, en cambio, no modifiques archivos fuera de `src/content`, `src/data`, `src/assets` y `public/videos`: ahí está el código de la web.
