/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Ports forwarded from a Copilot cloud sandbox are served from this domain.
    allowedHosts: ['.adcproxy.io'],
    proxy: {
      // Aspire passes the API's address in API_URL; `npm run dev` uses the fixed port.
      '/api': process.env.API_URL ?? 'http://localhost:3000',
    },
  },
  test: {
    name: 'client',
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
