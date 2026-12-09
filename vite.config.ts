import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

const useHttps = process.env.VITE_HTTPS === 'true';

export default defineConfig({
  base: './',
  plugins: useHttps ? [react(), basicSsl()] : [react()],
  server: {
    host: true,
    port: 5173,
    headers: {
      'Permissions-Policy': 'camera=(self), microphone=()',
    },
    proxy: {
      '/api/plantnet': {
        target: 'https://my-api.plantnet.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/plantnet/, '/v2/identify/all'),
      },
      '/api/taicol': {
        target: 'https://api.taicol.tw',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/taicol/, '/v2/taxon'),
      },
      '/api/gemini': {
        target: 'https://generativelanguage.googleapis.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/gemini/, '/v1beta/interactions'),
      },
    },
  },
});
