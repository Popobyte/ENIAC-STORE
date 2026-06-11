import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig(() => ({
  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },

  server: {
    // Desabilita HMR quando a variável DISABLE_HMR estiver ativa
    hmr: process.env.DISABLE_HMR !== 'true',

    // Desabilita file watching para economizar recursos
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));