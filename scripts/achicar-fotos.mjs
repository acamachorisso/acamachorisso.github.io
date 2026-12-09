// Achica las fotos de src/assets/ que tienen más de 3000 px de lado, con el mismo nombre y en el mismo lugar.
// La web nunca muestra una foto a más de 3000 px, así que no se pierde nada a la vista. Lo que se gana: el
// editor (Pages CMS) muestra las miniaturas con el archivo entero, y con fotos de cámara de 10 o 20 MB se traba.
// Lo corre la publicación (.github/workflows/deploy.yml) en cada cambio y guarda el resultado en main.
// Mismo tamaño y calidad que /achicar/ (src/pages/achicar.astro).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const ROOT = process.argv[2] ?? 'src/assets';
const MAX = 3000;
const QUALITY = 90;
const MB = 1000 * 1000; // como los cuenta la Mac

const files = (await readdir(ROOT, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name));

let before = 0;
let after = 0;
const done = [];
const skipped = [];
for (const file of files) {
  try {
    await shrink(file);
  } catch (error) {
    skipped.push(`${file.replaceAll('\\', '/')}: ${error instanceof Error ? error.message : error}`);
  }
}

async function shrink(file) {
  const input = await readFile(file);
  const { width = 0, height = 0, orientation = 1 } = await sharp(input).metadata();
  // Con orientación 5 a 8 (foto girada de costado), el ancho y el alto vienen cambiados.
  const [w, h] = orientation >= 5 ? [height, width] : [width, height];
  if (Math.max(w, h) <= MAX) return;
  const image = sharp(input)
    .rotate() // endereza según la orientación de la cámara, que después se borra
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
  const format = /\.png$/i.test(file) ? 'png' : /\.webp$/i.test(file) ? 'webp' : 'jpeg';
  const output = await (format === 'png'
    ? image.png({ compressionLevel: 9 })
    : format === 'webp'
      ? image.webp({ quality: QUALITY })
      : image.jpeg({ quality: QUALITY, mozjpeg: true })
  ).toBuffer();
  await writeFile(file, output);
  before += input.length;
  after += output.length;
  done.push(`${file.replaceAll('\\', '/')}: ${w}×${h} → ${(input.length / MB).toFixed(1)} a ${(output.length / MB).toFixed(1)} MB`);
}

if (done.length) {
  console.log(`Fotos achicadas a ${MAX} px: ${done.length} (de ${Math.round(before / MB)} a ${Math.round(after / MB)} MB)\n  ${done.join('\n  ')}`);
} else {
  console.log(`Ninguna foto pasa de ${MAX} px.`);
}
// Una foto que no se puede leer no frena la publicación acá: si está rota, el build avisa cuál es.
if (skipped.length) console.warn(`No se pudieron achicar:\n  ${skipped.join('\n  ')}`);
