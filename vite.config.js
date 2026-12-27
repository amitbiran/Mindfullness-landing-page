import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve('index.html'),
        workshop: resolve('off-autopilot-2027-01-18/index.html'),
      },
    },
  },
})
