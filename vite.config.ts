import { defineConfig } from 'vite';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import type { Plugin } from 'vite';

/**
 * Az ügyfél-app service workerét a build végén állítja elő (dist/app-sw.js), benne az aktuális
 * JS/CSS/betűfájlok listájával, hogy az app net nélkül is megnyíljon. A weboldal képei nincsenek benne.
 */
function appServiceWorker(): Plugin {
  return {
    name: 'tb-app-sw',
    apply: 'build',
    generateBundle(_opts, bundle) {
      const assets = Object.keys(bundle)
        .filter((f) => /\.(js|css|woff2)$/.test(f))
        .map((f) => '/' + f)
        .sort();
      const template = readFileSync(path.resolve(__dirname, 'scripts/app-sw.template.js'), 'utf8');
      const version = Date.now().toString(36);
      this.emitFile({
        type: 'asset',
        fileName: 'app-sw.js',
        source: `self.__TB_VERSION__ = ${JSON.stringify(version)};\nself.__TB_ASSETS__ = ${JSON.stringify(assets)};\n${template}`,
      });
    },
  };
}

const SITE = 'https://trainingboost.hu';

/**
 * A build végén minden nyilvános aloldalnak saját index.html-t készít (dist/<útvonal>/index.html) a saját
 * címével és leírásával. Az oldal ugyanaz az alkalmazás marad, de a keresők és a megosztások
 * (Messenger, Instagram, Facebook) így az adott aloldal címét és leírását látják, nem a főoldalét.
 * Ugyanebből készül a sitemap.xml is. A szövegek forrása: src/app/data/page-meta.json.
 */
function staticMeta(): Plugin {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let dist = path.resolve(__dirname, 'dist');
  return {
    name: 'tb-static-meta',
    apply: 'build',
    configResolved(config) {
      dist = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexFile = path.join(dist, 'index.html');
      if (!existsSync(indexFile)) return;
      const html = readFileSync(indexFile, 'utf8');
      const meta = JSON.parse(
        readFileSync(path.resolve(__dirname, 'src/app/data/page-meta.json'), 'utf8'),
      ) as Record<string, { title: string; description: string }>;
      const home = meta['/'];
      const hidden = JSON.parse(
        readFileSync(path.resolve(__dirname, 'src/app/data/rejtett-oldalak.json'), 'utf8'),
      ) as string[];
      const routes = Object.keys(meta).filter((r) => !hidden.includes(r));
      for (const route of routes) {
        if (route === '/') continue;
        const m = meta[route];
        const url = SITE + route;
        const page = html
          .split(`<title>${home.title}</title>`).join(`<title>${esc(m.title)}</title>`)
          .split(`content="${home.title}"`).join(`content="${esc(m.title)}"`)
          .split(`content="${home.description}"`).join(`content="${esc(m.description)}"`)
          .split(`content="${SITE}/"`).join(`content="${url}"`)
          .split(`href="${SITE}/"`).join(`href="${url}"`);
        const dir = path.join(dist, route.slice(1));
        mkdirSync(dir, { recursive: true });
        writeFileSync(path.join(dir, 'index.html'), page);
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = routes
        .filter((r) => r !== '/adatkezeles')
        .map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n');
      writeFileSync(
        path.join(dist, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), appServiceWorker(), staticMeta()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
});
