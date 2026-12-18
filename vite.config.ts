import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    // the design kit lives in public/assets, so the bundle goes elsewhere
    assetsDir: 'build',
    manifest: true,
    rollupOptions: {
      input: {
        ar: resolve(__dirname, 'index.html'),
        en: resolve(__dirname, 'en/index.html'),
        // the 3D loader: the only script of ours the built pages load (scripts/prerender.mjs adds it)
        client: resolve(__dirname, 'src/three/client.ts'),
      },
    },
  },
})
