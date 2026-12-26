import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Reads the "@/" alias from tsconfig.json, so it lives in one place.
  resolve: { tsconfigPaths: true },
})
