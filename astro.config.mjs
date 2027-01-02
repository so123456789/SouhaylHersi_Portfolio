import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const DEFAULT_SITE = 'https://so123456789.github.io';
const DEFAULT_BASE = '/Portfolio';

function resolveCustomDomain() {
  const envDomain = process.env.CUSTOM_DOMAIN?.trim();
  if (envDomain) {
    return envDomain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  }

  const cnamePath = fileURLToPath(new URL('./public/CNAME', import.meta.url));
  if (fs.existsSync(cnamePath)) {
    const firstLine = fs
      .readFileSync(cnamePath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find(Boolean);
    if (firstLine) {
      return firstLine.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    }
  }

  return null;
}

function normalizeBasePath(rawBase) {
  const trimmed = rawBase.trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

function resolveSiteAndBase() {
  const customDomain = resolveCustomDomain();
  if (customDomain) {
    return {
      site: `https://${customDomain}`,
      base: '/',
    };
  }

  const envSite = process.env.SITE_URL?.trim().replace(/\/+$/, '');
  const site = envSite || DEFAULT_SITE;
  const base =
    process.env.BASE_PATH !== undefined
      ? normalizeBasePath(process.env.BASE_PATH)
      : DEFAULT_BASE;

  return { site, base };
}

const { site, base } = resolveSiteAndBase();

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
