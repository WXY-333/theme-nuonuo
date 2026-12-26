import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const assetPrefix = '/themes/theme-nuonuo/assets/';
const input = { main: path.join(projectRoot, 'src/main.jsx') };
for (const name of fs.readdirSync(path.join(projectRoot, 'src/features'))) {
  if (name.endsWith('.js') && name !== 'gallery-thumbnail-worker.js')
    input[name.slice(0, -3)] = path.join(projectRoot, 'src/features', name);
}
for (const name of fs.readdirSync(path.join(projectRoot, 'src/styles'))) {
  if (
    name.endsWith('.css') &&
    ![
      'main.css',
      'theme.css',
      'tokens.css',
      'tailwind-safelist.css',
      'language-switcher.css',
    ].includes(name)
  )
    input['style-' + name.slice(0, -4)] = path.join(projectRoot, 'src/styles', name);
}
function localPreviewAssets() {
  return {
    name: 'nuonuo-local-preview-assets',
    configureServer(server) {
      server.middlewares.use(assetPrefix, (request, response, next) => {
        let name;
        try {
          name = path.basename(decodeURIComponent((request.url || '').split('?')[0]));
        } catch {
          return next();
        }
        const file = path.join(projectRoot, 'src/assets', name);
        if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return next();
        const types = {
          '.webp': 'image/webp',
          '.svg': 'image/svg+xml',
          '.png': 'image/png',
          '.gif': 'image/gif',
          '.jpg': 'image/jpeg',
        };
        response.setHeader('Content-Type', types[path.extname(name)] || 'application/octet-stream');
        fs.createReadStream(file).pipe(response);
      });
    },
  };
}
export default defineConfig({
  root: projectRoot,
  base: assetPrefix,
  publicDir: false,
  plugins: [react(), tailwindcss(), localPreviewAssets()],
  resolve: { dedupe: ['react', 'react-dom'] },
  esbuild: { legalComments: 'eof' },
  build: {
    outDir: path.join(projectRoot, 'dist/theme-nuonuo/templates/assets'),
    emptyOutDir: true,
    assetsDir: '',
    manifest: 'manifest.json',
    target: 'es2022',
    minify: 'esbuild',
    cssMinify: 'esbuild',
    rollupOptions: {
      input,
      output: {
        entryFileNames: '[name]-[hash].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.names?.some((name) => name.endsWith('.css'))
            ? '[name]-[hash][extname]'
            : '[name][extname]',
        banner:
          '/*! Nuonuo theme code: Copyright (c) 2026 Serenity and Wangxinyang; GPL-3.0-only. Third-party code retains its own copyrights and licenses; see THIRD_PARTY_NOTICES.md and licenses/. */',
        manualChunks(id) {
          const value = id.replaceAll('\\', '/');
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(value)) return 'vendor-react';
          if (/\/node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//.test(value))
            return 'vendor-motion';
          if (value.includes('/node_modules/lucide-react/')) return 'vendor-lucide';
          if (value.includes('/node_modules/json5/')) return 'vendor-json5';
        },
      },
    },
  },
});
