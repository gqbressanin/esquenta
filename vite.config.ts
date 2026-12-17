import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/** Usado em builds locais. No GitHub Actions, BASE_PATH vem do nome do repositório. */
const BASE_LOCAL = '/esquenta/';

/** O GitHub Pages serve 404.html em endereços desconhecidos: devolvemos o próprio jogo. */
function pagina404(): Plugin {
  let saida = '';
  return {
    name: 'pagina-404',
    apply: 'build',
    configResolved: (c) => {
      saida = resolve(c.root, c.build.outDir);
    },
    closeBundle: () => copyFileSync(resolve(saida, 'index.html'), resolve(saida, '404.html')),
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: process.env.BASE_PATH ?? (command === 'serve' && !isPreview ? '/' : BASE_LOCAL),
  plugins: [
    react(),
    pagina404(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icones/*'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'], globIgnores: ['404.html'] },
      manifest: {
        name: 'Esquenta Ma$$onico',
        short_name: 'Ma$$onico',
        description: 'Jogo de cartas social para maiores de 18 anos.',
        lang: 'pt-BR',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#07040c',
        theme_color: '#07040c',
        categories: ['games', 'entertainment'],
        icons: [
          { src: 'icones/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icones/icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icones/icone-mascara-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
}));
