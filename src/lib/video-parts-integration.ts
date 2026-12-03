// Integración de Astro para los videos subidos en partes desde /subir/ (ver video-parts.ts):
// - al publicar, une las partes en dist/videos/ y frena si la web pasa el límite de GitHub Pages;
// - en `npm run dev`, sirve esos videos ya unidos (con pedidos por rango, para poder adelantarlos).
import { appendFileSync, copyFileSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { MAX_SITE_MB } from '../config';
import { looseParts, openVideo, PARTS_DIR, splitVideos } from './video-parts';

const MB = 1024 * 1024;
const mb = (bytes: number) => `${Math.round(bytes / MB)} MB`;

function folderSize(dir: string): { total: number; files: { path: string; size: number }[] } {
  const files: { path: string; size: number }[] = [];
  (function walk(d: string) {
    for (const name of readdirSync(d)) {
      const path = join(d, name);
      const stat = statSync(path);
      if (stat.isDirectory()) walk(path);
      else files.push({ path, size: stat.size });
    }
  })(dir);
  return { total: files.reduce((sum, f) => sum + f.size, 0), files };
}

export default function videoPartsIntegration(): AstroIntegration {
  return {
    name: 'video-parts',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const match = /^\/videos\/([^/?#]+\.mp4)(?:[?#].*)?$/i.exec(req.url ?? '');
          const video = match && splitVideos().find((v) => v.name === decodeURIComponent(match[1]));
          if (!video) return next();
          const file = openVideo(video.files[0]);
          try {
            // Un pedido por rango ("bytes=desde-hasta"); sin rango, el video entero.
            const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
            const start = range?.[1] ? Number(range[1]) : 0;
            // Un rango abierto ("bytes=0-") se contesta de a 8 MB, como hace un servidor de verdad.
            const end = Math.min(range?.[2] ? Number(range[2]) : range ? start + 8 * MB - 1 : file.size - 1, file.size - 1);
            res.statusCode = range ? 206 : 200;
            res.setHeader('Content-Type', 'video/mp4');
            res.setHeader('Accept-Ranges', 'bytes');
            res.setHeader('Content-Length', String(end - start + 1));
            if (range) res.setHeader('Content-Range', `bytes ${start}-${end}/${file.size}`);
            res.end(req.method === 'HEAD' ? undefined : file.read(start, end - start + 1));
          } finally {
            file.close();
          }
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        for (const video of splitVideos()) {
          const target = join(out, 'videos', video.name);
          copyFileSync(video.files[0], target);
          for (const part of video.files.slice(1)) appendFileSync(target, readFileSync(part));
          logger.info(`${video.name}: ${video.files.length} partes unidas (${mb(statSync(target).size)})`);
        }
        const loose = looseParts();
        if (loose.length) {
          logger.warn(
            `Hay partes de videos que ya no están en la web (se borraron desde el editor): ${loose.join(', ')}. ` +
              `No se publican; /subir/ las borra de ${PARTS_DIR} la próxima vez que se sube un video.`,
          );
        }
        // GitHub Pages no publica webs de más de 1 GB: mejor frenar acá con un aviso claro.
        const site = folderSize(out);
        if (site.total > MAX_SITE_MB * MB) {
          const videos = site.files
            .filter((f) => f.path.endsWith('.mp4'))
            .sort((a, b) => b.size - a.size)
            .slice(0, 5)
            .map((f) => `${f.path.slice(out.length).replace(/\\/g, '/')} (${mb(f.size)})`);
          throw new Error(
            `La web pesa ${mb(site.total)} y GitHub Pages publica hasta ${MAX_SITE_MB} MB. ` +
              `Borrá desde el editor (Medios) videos o fotos que ya no uses. Los videos que más pesan: ${videos.join(', ')}.`,
          );
        }
        logger.info(`La web pesa ${mb(site.total)} de ${MAX_SITE_MB} MB.`);
      },
    },
  };
}
