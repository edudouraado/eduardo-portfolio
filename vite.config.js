import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const pagina = (caminho) => fileURLToPath(new URL(caminho, import.meta.url))

// Duas páginas estáticas: / e /rotanota/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        inicio: pagina('./index.html'),
        rotanota: pagina('./rotanota/index.html'),
      },
    },
  },
})
