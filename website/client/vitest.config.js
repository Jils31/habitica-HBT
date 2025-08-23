import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // or vue, depending on Habitica’s client

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',   // makes it accessible inside Docker
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://server:3000',  // Docker service name from docker-compose
        changeOrigin: true,
      },
    },
  },
});
