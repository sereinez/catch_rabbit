import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import {VitePWA} from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'Catch the Rabbit',
      short_name: 'Catch the Rabbit',
      theme_color: '#ffffff',
      icons: [
        {sizes: '192x192', src: 'icon-192.png', type: 'image/png'},
        {type: 'image/png', sizes: '512x512', src: 'icon-512.png'},
      ],
    }
  })],
})
