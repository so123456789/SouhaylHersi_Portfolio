/**
 * Prefix an internal path with Astro's configured `base` (`/Portfolio/` or `/`).
 * Guarantees zero double slashes for root (`''` or `'/'`), sub-routes (`'fr/'`), and static
 * assets (`'images/image_SH.jpeg'`, `'Souhayl_Hersi_Resume.pdf'`, `'og-en.png'`, `'favicon.svg'`).
 */
export function withBase(path = ''): string {
  const rawBase = (import.meta.env.BASE_URL || '/').trim();
  const trimmedBase = rawBase.replace(/^\/+|\/+$/g, '');
  const base = trimmedBase ? `/${trimmedBase}/` : '/';
  const normalized = path.replace(/^\/+/, '');
  return `${base}${normalized}`;
}

/**
 * Resolve an internal path to an absolute URL using Astro's configured `site` and `base`,
 * avoiding double slashes in both default GitHub Pages and custom-domain (`base: '/'`) modes.
 */
export function absoluteUrl(path = ''): string {
  const site = (import.meta.env.SITE ?? 'https://so123456789.github.io').replace(/\/+$/, '');
  return new URL(withBase(path), `${site}/`).toString();
}
