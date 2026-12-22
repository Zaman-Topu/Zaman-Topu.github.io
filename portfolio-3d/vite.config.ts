import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work on both a root domain (Vercel) and a
// GitHub Pages project path (https://user.github.io/repo/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1400,
  },
});
