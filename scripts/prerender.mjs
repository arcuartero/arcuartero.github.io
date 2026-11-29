// Build-time prerender: writes static HTML (real content + per-language <head>)
// for "/", "/en/" and "/fr/" so search engines and AI crawlers that don't run
// JavaScript can read the site.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, buildHead, LANGUAGES, pathForLanguage } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
}

for (const language of LANGUAGES) {
  const html = template
    .replace('<html lang="es">', `<html lang="${language}">`)
    .replace('<!--app-head-->', buildHead(language))
    .replace('<!--app-html-->', render(language));
  const outDir = path.join(dist, pathForLanguage(language));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`prerendered ${pathForLanguage(language)}`);
}

// GitHub Pages serves 404.html for unknown paths: client-rendered, not indexable.
const notFound = template
  .replace(
    '<!--app-head-->',
    '<title>Página no encontrada | Admastr</title>\n    <meta name="robots" content="noindex" />'
  )
  .replace('<!--app-html-->', '');
fs.writeFileSync(path.join(dist, '404.html'), notFound);

fs.rmSync(ssrDir, { recursive: true, force: true });
