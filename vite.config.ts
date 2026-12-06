import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    // the design kit lives in public/assets, so the bundle goes elsewhere
    assetsDir: 'build',
    rollupOptions: {
      input: {
        ar: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
      },
    },
  },
})
