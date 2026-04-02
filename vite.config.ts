import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/plans": "http://localhost:8000",
      "/upload": "http://localhost:8000",
      "/accounts": "http://localhost:8000",
    },
  },
})
