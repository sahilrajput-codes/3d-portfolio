import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    proxy: {
      '/rss-feed.xml': {
        target: 'https://sahilrajput.hashnode.dev',
        changeOrigin: true,
        rewrite: () => '/rss.xml',
      },
    },
  },
  build: {
    outDir: './build'
  }
})
