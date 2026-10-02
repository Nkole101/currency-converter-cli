import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'apple-touch-icon.png'],
      manifest: {
        name: 'Accuracy',
        short_name: 'Accuracy',
        description: 'Convert between 150+ currencies using real-time exchange rates.',
        theme_color: '#16655c',
        background_color: '#16655c',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // No runtimeCaching for the API: it lives on a different origin
        // (Cloud Run) than the app (Firebase Hosting), and Safari/WebKit has a known bug
        // where a service worker intercepting and re-streaming a chunked,
        // cross-origin response can hang indefinitely. Leaving API requests
        // unmatched lets the browser handle them with a normal, unmodified
        // fetch instead.
      },
    }),
  ],
})
