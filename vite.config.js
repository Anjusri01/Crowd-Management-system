import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://kloudspot.com',
        changeOrigin: true,
        secure: false,
      },
      '/socket.io': {
        target: 'https://kloudspot.com',
        ws: true,
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
