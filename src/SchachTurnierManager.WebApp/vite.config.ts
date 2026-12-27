import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { serviceWorkerBuildFingerprint } from './service-worker-build.mjs';

export default defineConfig({
  plugins: [react(), serviceWorkerBuildFingerprint()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:5088'
    }
  }
});
