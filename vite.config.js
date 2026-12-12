import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the site work from any GitHub Pages path (user.github.io/repo/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy/index.html',
        terms: 'terms/index.html',
        team: 'team/index.html',
      },
    },
  },
})
