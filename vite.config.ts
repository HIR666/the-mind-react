import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: ['the-mind-laravel.test'],
    port: 5180,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://the-mind-laravel.test',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          mui: ['@mui/material', '@mui/icons-material', '@emotion/react', '@emotion/styled', '@emotion/cache', 'stylis', 'stylis-plugin-rtl'],
        },
      },
    },
  },
});
