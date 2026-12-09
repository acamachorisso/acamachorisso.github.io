// Ajustes que no se editan desde Pages CMS.

/**
 * Clave de Web3Forms para el formulario de Contacto. Los mensajes llegan a acamacho.contacto@gmail.com.
 * Va en el código a propósito: Web3Forms la necesita en el HTML publicado, así que igual es visible
 * y guardarla como secret no agrega seguridad. Solo sirve para mandarle mensajes a Agustín.
 * Si llega spam con ella, se genera una nueva en https://web3forms.com y se cambia acá.
 */
export const WEB3FORMS_KEY = '3aab40b8-34f5-44c8-8b19-7c91f4264fe7';

/**
 * Peso máximo de cada video MP4. Los de más de 20 MB se suben desde /subir/, que los guarda en partes
 * (ver src/lib/video-parts.ts), así que el límite de GitHub de 100 MB por archivo no cuenta.
 * Más pesado tardaría mucho en cargar y se come el lugar de la web (ver MAX_SITE_MB).
 */
export const MAX_VIDEO_MB = 200;

/** Peso máximo del video de fondo del inicio: más pesado tarda en arrancar, sobre todo en el celular. */
export const MAX_HERO_VIDEO_MB = 20;

/** GitHub Pages no publica webs de más de 1 GB: el build frena antes, con un aviso que dice qué pesa más. */
export const MAX_SITE_MB = 1000;

/**
 * Códigos de Google Search Console (Prefijo de la URL → Etiqueta HTML): prueban que la web es nuestra para ver
 * cómo aparece en Google. No son secretos (Google los lee del HTML). Pueden ir varios, uno por cuenta: no borres
 * uno sin avisar, porque esa cuenta (y los que agregó como propietarios) pierde el acceso.
 * - 9/12/2026: cuenta de Juani.
 */
export const GOOGLE_VERIFICATION = ['xfVOCN2H5JWEnHEKI4ND8wCBNagEmQBrLhJtnYIToz0'];

/** El repo de la web, donde /subir/ guarda los videos. */
export const REPO = 'acamachorisso/acamachorisso.github.io';
