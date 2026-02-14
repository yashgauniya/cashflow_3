import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // ✅ Production me hi base lagega
  base: process.env.NODE_ENV === "production" ? "/survey2/" : "/",

  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      '/api': {
        target: 'https://flexrewards.net/Backend_new/api',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
