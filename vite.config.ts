import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://sehrishazmat.github.io/Portfolio-Website/
export default defineConfig({
  base: '/Portfolio-Website/',
  plugins: [react()],
})
