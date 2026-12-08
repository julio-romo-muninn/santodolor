import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Inyecta el HTML renderizado por React en dist/index.html (prerender / SSG).
const { render } = await import(pathToFileURL('./dist-ssr/entry-server.js').href);
const appHtml = render();

const tplPath = 'dist/index.html';
const tpl = readFileSync(tplPath, 'utf8');

if (!tpl.includes('<div id="root"></div>')) {
  console.error('prerender: no se encontró <div id="root"></div> en dist/index.html');
  process.exit(1);
}

const out = tpl.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
writeFileSync(tplPath, out);
rmSync('dist-ssr', { recursive: true, force: true });

console.log(`prerender: inyectados ${appHtml.length} caracteres de HTML en ${tplPath}`);
