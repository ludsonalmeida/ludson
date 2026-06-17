import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Projeto standalone (domínio próprio: ludsonbricio.com.br)
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
