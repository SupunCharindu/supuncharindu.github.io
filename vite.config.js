import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  build: {
    rollupOptions: {
      // one entry for each page of the site
      input: [
        'index.html',
        'web/index.html',
        'motion/index.html',
        'art/index.html',
        'case-study/index.html',
        'about/index.html',
        '404.html',
      ],
    },
  },
})
