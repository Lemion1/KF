import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;

          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }

          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/motion-')) {
            return 'vendor-motion';
          }

          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/lenis') ||
            id.includes('node_modules/split-type')
          ) {
            return 'vendor-scroll';
          }

          if (
            id.includes('node_modules/embla-carousel') ||
            id.includes('node_modules/@formkit') ||
            id.includes('node_modules/lucide-react')
          ) {
            return 'vendor-ui';
          }

          return 'vendor-misc';
        },
      },
    },
  },
});
