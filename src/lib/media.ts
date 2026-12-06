import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import { openVideo, videoSize } from './video-parts';

// Todas las imágenes de src/assets/. El contenido las nombra por su ruta ("/src/assets/fotos/espana/esp-01.jpg"),
// que es como las guarda Pages CMS.
const images = import.meta.glob<ImageMetadata>('/src/assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

/** La imagen que corresponde a una ruta del contenido. Los esquemas ya revisaron que exista. */
export function img(path: string): ImageMetadata {
  const found = images[path];
  if (!found) throw new Error(`No encuentro la imagen ${path} en src/assets/.`);
  return found;
}

export function maybeImg(path: string | undefined): ImageMetadata | undefined {
  return path ? img(path) : undefined;
}

/**
 * El ancho de la versión más grande que se publica de una imagen: `max`, o el de la original si es más chica.
 * Va en el `width` de cada <Image> con `widths`: sin él, Astro publica además una copia del tamaño original,
 * que con fotos de cámara (7000 px) pesa unos 10 MB cada una y llena la web.
 */
export const upTo = (image: ImageMetadata, max: number) => Math.min(image.width, max);

/**
 * Los anchos del srcset hasta el último de `widths`, o hasta el de la original si es más chica (que entonces es
 * el último). Sin esto, una foto de 1920 px con widths [..., 1400, 2000] se publica solo hasta 1400.
 * Las fotos grandes de la web (Sobre mí, los accesos a Fotos y Videos, el retrato, Contacto) llegan a 3000 px:
 * en una MacBook o un celular la pantalla tiene el doble o el triple de puntos, y con menos se ven borrosas.
 */
export const widthsUpTo = (image: ImageMetadata, widths: number[]) => {
  const top = upTo(image, widths[widths.length - 1]);
  return [...widths.filter((w) => w < top), top];
};

/** Todas las rutas de imágenes que hay en una carpeta de src/assets/ (por ejemplo "/src/assets/fotos/"). */
export function imagesIn(folder: string): string[] {
  return Object.keys(images).filter((k) => k.startsWith(folder));
}

/** Un archivo de public/ a partir de su dirección en la web ("/videos/x.mp4"). */
export const publicFile = (path: string) => join(process.cwd(), 'public', path);

/** Peso de un video en MB, con todas sus partes si se subió desde /subir/. */
export const fileMb = (path: string) => (existsSync(publicFile(path)) ? videoSize(publicFile(path)) / 1024 / 1024 : 0);

/**
 * Duración de un MP4 en segundos, leída de su encabezado (la caja "mvhd").
 * Se lee solo lo necesario: el encabezado puede estar al principio o al final del archivo
 * (y, si el video está en partes, en cualquiera de ellas).
 */
export function mp4Duration(path: string): number | undefined {
  const file = publicFile(path);
  if (!existsSync(file)) return undefined;
  const video = openVideo(file);
  try {
    const { size, read } = video;
    const walk = (start: number, end: number): number | undefined => {
      let pos = start;
      while (pos + 8 <= end) {
        const head = read(pos, 16);
        let boxSize = head.readUInt32BE(0);
        const type = head.toString('latin1', 4, 8);
        let headerSize = 8;
        if (boxSize === 1) {
          boxSize = Number(head.readBigUInt64BE(8));
          headerSize = 16;
        } else if (boxSize === 0) {
          boxSize = end - pos;
        }
        if (boxSize < headerSize) return undefined;
        if (type === 'moov') return walk(pos + headerSize, pos + boxSize);
        if (type === 'mvhd') {
          const body = read(pos + headerSize, 32);
          const version = body[0];
          const timescale = version === 1 ? body.readUInt32BE(20) : body.readUInt32BE(12);
          const length = version === 1 ? Number(body.readBigUInt64BE(24)) : body.readUInt32BE(16);
          return timescale ? length / timescale : undefined;
        }
        pos += boxSize;
      }
      return undefined;
    };
    return walk(0, size);
  } finally {
    video.close();
  }
}
