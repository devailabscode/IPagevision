import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { NOT_FOUND_TITLE, PAGES, SITE_URL } from './src/seo';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes one HTML file per page with its own title and description, plus 404.html and sitemap.xml.
function staticPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const render = (head: string) => template.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head);
      for (const { path: p, title, description } of PAGES) {
        const [t, d, url] = [escape(title), escape(description), SITE_URL + p];
        const html = render(`<title>${t}</title>
  <meta name="description" content="${d}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="IPage Vision" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE_URL}/img/share.jpg" />
  <meta name="twitter:card" content="summary_large_image" />`);
        fs.writeFileSync(path.join(outDir, p === '/' ? 'index.html' : `${p.slice(1)}.html`), html);
      }
      fs.writeFileSync(path.join(outDir, '404.html'), render(`<title>${escape(NOT_FOUND_TITLE)}</title>
  <meta name="robots" content="noindex" />`));
      const urls = PAGES.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n');
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPages()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
