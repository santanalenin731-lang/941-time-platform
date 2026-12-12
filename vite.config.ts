import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.png', '941am.PNG', 'earth-blue-marble.jpg'],
      manifest: {
        name: 'Time 941 — Time, beautifully simple',
        short_name: 'Time 941',
        description: 'La hora exacta con el diseño más puro y minimalista.',
        theme_color: '#0A0D12',
        background_color: '#F8FAFC',
        display: 'standalone',
        icons: [
          {
            src: 'logo.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'logo.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      devOptions: {
        enabled: false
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
