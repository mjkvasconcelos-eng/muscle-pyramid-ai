import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const base = '/muscle-pyramid-ai/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Muscle Pyramid AI',
        short_name: 'MusclePyramid',
        description: 'Treinamento, nutrição e evolução física.',
        theme_color: '#101411',
        background_color: '#101411',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [{ src: `${base}pwa.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
      }
    })
  ]
});
