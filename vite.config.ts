import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'favicon-48x48.png',
        'favicon-96x96.png',
        'favicon-192x192.png',
        'favicon-512x512.png',
        'apple-touch-icon.png',
        'logo.png',
        '941am.PNG',
        'earth-blue-marble.jpg'
      ],
      manifest: {
        name: 'Time 941 — Time, beautifully simple',
        short_name: 'Time 941',
        description: 'Check exact world time, compare time zones visually, and use precision time tools on Time 941.',
        theme_color: '#0A0D12',
        background_color: '#F8FAFC',
        display: 'standalone',
        icons: [
          {
            src: 'favicon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'favicon-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'favicon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      devOptions: {
        enabled: false
      },
      workbox: {
        navigateFallbackDenylist: [/^\/sitemap\.xml$/, /^\/robots\.txt$/]
      }
    })
  ],
  base: process.env.VITE_BASE_PATH || (command === 'build' ? '/' : '/'),
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three'],
          'firebase-vendor': ['firebase/app', 'firebase/analytics']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: true
  }
}))
