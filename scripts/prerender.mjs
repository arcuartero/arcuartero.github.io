// Build-time prerender: writes static HTML (real content + per-page, per-language <head>)
// for every page in every language, plus sitemap.xml, so search engines and AI crawlers
// that don't run JavaScript can read the whole site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, buildHead, LANGUAGES, PAGES, pagePath, pageUrl, legacySpanishPath, DEFAULT_LANGUAGE } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
}

for (const page of PAGES) {
  for (const language of LANGUAGES) {
    const html = template
      .replace('<html lang="fr">', `<html lang="${language}">`)
      .replace('<!--app-head-->', buildHead(page, language))
      .replace('<!--app-html-->', render(page, language));
    const outDir = path.join(dist, pagePath(page, language));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log(`prerendered ${pagePath(page, language)}`);
  }
}

// Sitemap with hreflang alternates for every page.
// lastmod = date of the last commit that changed the page's *content* (texts), not its layout,
// so Google only sees a new date when something it should re-read has changed.
const today = new Date().toISOString().slice(0, 10);
const moreGuidesSource = fs.readFileSync(path.join(root, 'src/content/guides-more.ts'), 'utf8');
const contentSources = (page, language) => {
  if (page === 'home') return [`src/translations/${language}.json`, 'src/components/TestimonialsSection.tsx'];
  if (page === 'google-ads' || page === 'facebook-ads') return ['src/content/services.ts'];
  if (page === 'calculator') return ['src/content/calculator.ts'];
  if (page === 'luxembourg' || page === 'luxembourg-meta' || page === 'audit') return ['src/content/services-more.ts'];
  if (page === 'seo-local' || page === 'geo') return ['src/content/services-search.ts'];
  if (page === 'guides') return ['src/content/guides.ts', 'src/content/guides-more.ts', 'src/content/calculator.ts'];
  if (page.startsWith('guide-')) return [moreGuidesSource.includes(`'${page}': {`) ? 'src/content/guides-more.ts' : 'src/content/guides.ts'];
  return ['src/content/legal.ts'];
};
const lastCommitDate = (files) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: root, encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : today;
  } catch {
    return today;
  }
};
const urls = PAGES.flatMap((page) =>
  LANGUAGES.map((language) => {
    const alternates = [
      ...LANGUAGES.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${pageUrl(page, alt)}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(page, 'fr')}" />`,
    ].join('\n');
    return `  <url>\n    <loc>${pageUrl(page, language)}</loc>\n    <lastmod>${lastCommitDate(contentSources(page, language))}</lastmod>\n${alternates}\n  </url>`;
  })
);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`sitemap.xml: ${urls.length} URLs`);

// Redirects (GitHub Pages has no server redirects: instant meta refresh, which Google treats as permanent).
// - "/" -> main language; - old Spanish URLs without /es/ -> their /es/ version.
const redirectPage = (target) =>
  `<!doctype html><html><head><meta charset="utf-8"><title>Admastr</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${target}"><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></head><body><a href="${target}">${target}</a></body></html>`;
const writeRedirect = (fromPath, target) => {
  const dir = path.join(dist, fromPath);
  if (fs.existsSync(path.join(dir, 'index.html'))) throw new Error(`redirect would overwrite a page: ${fromPath}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), redirectPage(target));
};
fs.rmSync(path.join(dist, 'index.html'));
writeRedirect('/', pageUrl('home', DEFAULT_LANGUAGE));
for (const page of PAGES) {
  // Only pages that existed before every language got its own folder (Dec 2026).
  if (page !== 'home' && page !== 'luxembourg' && page !== 'luxembourg-meta' && page !== 'audit' && page !== 'seo-local' && page !== 'geo') writeRedirect(legacySpanishPath(page), pageUrl(page, 'es'));
}
console.log(`redirects: / and ${PAGES.length - 1} old Spanish URLs`);

// GitHub Pages serves 404.html for unknown paths: client-rendered, not indexable.
const notFound = template
  .replace(
    '<!--app-head-->',
    '<title>Page introuvable | Admastr</title>\n    <meta name="robots" content="noindex" />'
  )
  .replace('<!--app-html-->', '');
fs.writeFileSync(path.join(dist, '404.html'), notFound);

fs.rmSync(ssrDir, { recursive: true, force: true });
