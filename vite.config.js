import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite configuration: adds React support (https://vite.dev/config/)
export default defineConfig({
  plugins: [react()],
})
