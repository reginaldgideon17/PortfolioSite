import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const rootDirectory = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    reportCompressedSize: false,
    rolldownOptions: {
      input: {
        main: resolve(rootDirectory, 'index.html'),
        about: resolve(rootDirectory, 'about/index.html'),
        work: resolve(rootDirectory, 'work/index.html'),
        blog: resolve(rootDirectory, 'blog/index.html'),
        contact: resolve(rootDirectory, 'contact/index.html'),
        admin: resolve(rootDirectory, 'admin/index.html'),
      },
    },
  },
})
