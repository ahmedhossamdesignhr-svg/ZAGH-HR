import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  plugins: [
    VitePWA({
      // Keep hand-writing index.html's own <link rel="manifest"> etc.;
      // we just want the plugin to inject/manage the <link> + generate the SW.
      injectRegister: 'auto',
      manifestFilename: 'manifest.json',
      includeAssets: ['icon-192.png', 'icon-512.png'],
      workbox: {
        // Precache every hashed JS/CSS/HTML/image the build produces, so the
        // app genuinely works offline after first load (the old hand-written
        // sw.js only precached a fixed root-level file list and had no idea
        // about Vite's hashed filenames).
        globPatterns: ['**/*.{js,css,html,png,jpg,svg,woff2}'],
        navigateFallback: '/index.html',
      },
      manifest: {
        name: 'ZAGH HR — نظام إدارة الموارد البشرية المتكامل',
        short_name: 'ZAGH HR',
        description: 'منظومة ZAGH HR المؤسسية للموارد البشرية والرواتب والضرائب وبصمة GPS',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',
        background_color: '#06111e',
        theme_color: '#06111e',
        dir: 'rtl',
        lang: 'ar',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
});
