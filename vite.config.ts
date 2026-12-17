import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { defaultApiBaseUrl } from './src/services/axiosClient';
import { createDevApiProxy } from './dev/apiProxy';

export default defineConfig(({ command, isPreview }) => {
  const isDev = command === 'serve' && !isPreview;
  const api = createDevApiProxy(defaultApiBaseUrl);
  return {
    plugins: [react(), ...(isDev ? [api.guard] : [])],
    define: {
      __MIND_DEV_API_BASE__: isDev ? JSON.stringify(api.baseURL) : 'undefined',
    },
    server: {
      host: '0.0.0.0',
      allowedHosts: ['the-mind-laravel.test'],
      port: 5180,
      strictPort: true,
      proxy: isDev ? api.proxy : undefined,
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
  };
});
