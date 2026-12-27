import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve('index.html'),
        privacy: resolve('privacy/index.html'),
        terms: resolve('terms/index.html'),
        accessibility: resolve('accessibility/index.html'),
        workshop: resolve('off-autopilot-2027-01-18/index.html'),
      },
    },
  },
})
