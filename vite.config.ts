import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative asset paths allow the build to run from any GitHub Pages repository.
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
    manifest: {
      name: 'Innerprint — MBTI Personality Test', short_name: 'Innerprint',
      description: 'A thoughtful, private personality assessment',
      theme_color: '#f5f3ef', background_color: '#f5f3ef', display: 'standalone',
      start_url: './', scope: './', orientation: 'portrait-primary',
      icons: [
        { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
      ]
    },
    workbox: { globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff2}'], navigateFallback: 'index.html' }
  })]
});
