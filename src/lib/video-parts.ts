// Videos subidos desde /subir/ en partes.
//
// La API de GitHub, que es lo que usa /subir/ desde el navegador, no acepta archivos de más de unos 37 MB
// (la documentación dice 100, pero corta antes: lo probamos el 2/12/2026). Por eso /subir/ guarda los videos
// más pesados en partes de 25 MB: la primera va en public/videos/ con el nombre del video (es la que lista el
// editor y la que se elige en el campo "Archivo MP4") y las demás en src/video-parts/, como "nombre.mp4.2",
// "nombre.mp4.3"… Al publicar, la integración de astro.config.mjs las une en dist/videos/ y en `npm run dev`
// se sirven unidas. Las partes que quedan sueltas (porque se borró el video en el editor) se avisan en el log
// y /subir/ las borra la próxima vez que sube algo.
import { closeSync, existsSync, openSync, readdirSync, readSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';

/** Carpeta de las partes 2, 3… (no está en public/, así que no se publica tal cual). */
export const PARTS_DIR = 'src/video-parts';

/** Las otras partes de un video de public/videos/ ("x.mp4" → [".../x.mp4.2", ".../x.mp4.3"]), en orden. */
export function videoParts(name: string, root = process.cwd()): string[] {
  const dir = join(root, PARTS_DIR);
  const parts: string[] = [];
  for (let n = 2; existsSync(join(dir, `${name}.${n}`)); n++) parts.push(join(dir, `${name}.${n}`));
  return parts;
}

/** Todos los archivos de un video, empezando por el de public/ (que tiene que existir). */
export function videoFiles(file: string, root = process.cwd()): string[] {
  return [file, ...videoParts(basename(file), root)];
}

/** Peso total de un video en bytes, con todas sus partes. */
export function videoSize(file: string, root = process.cwd()): number {
  return videoFiles(file, root).reduce((sum, f) => sum + statSync(f).size, 0);
}

/** Lee un video como si fuera un solo archivo, aunque esté en partes. Hay que cerrarlo con close(). */
export function openVideo(file: string, root = process.cwd()) {
  const files = videoFiles(file, root);
  const sizes = files.map((f) => statSync(f).size);
  const fds = files.map((f) => openSync(f, 'r'));
  const size = sizes.reduce((a, b) => a + b, 0);
  /** Hasta `length` bytes desde `position` (menos si el video termina antes). */
  const read = (position: number, length: number): Buffer => {
    const end = Math.min(position + length, size);
    const buf = Buffer.alloc(Math.max(0, end - position));
    let start = 0;
    for (const [i, partSize] of sizes.entries()) {
      const from = Math.max(position, start);
      const to = Math.min(end, start + partSize);
      if (from < to) readSync(fds[i], buf, from - position, to - from, from - start);
      start += partSize;
    }
    return buf;
  };
  return { size, read, close: () => fds.forEach((fd) => closeSync(fd)) };
}

/** Partes cuyo video ya no está en public/videos/ (se borró desde el editor). */
export function looseParts(root = process.cwd()): string[] {
  const dir = join(root, PARTS_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((name) => {
    const video = name.replace(/\.\d+$/, '');
    return video === name || !existsSync(join(root, 'public', 'videos', video));
  });
}

/** Los videos de public/videos/ que tienen partes, con todos sus archivos en orden. */
export function splitVideos(root = process.cwd()): { name: string; files: string[] }[] {
  const videos = join(root, 'public', 'videos');
  if (!existsSync(videos)) return [];
  return readdirSync(videos)
    .map((name) => ({ name, files: videoFiles(join(videos, name), root) }))
    .filter((v) => v.files.length > 1);
}
