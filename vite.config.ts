import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The dev server is the only entry point of this site. It must listen on all
// interfaces (the preview proxy reaches the container over the network) and
// accept the proxied preview host, which Vite reads from
// `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` (appended to `allowedHosts` since 6.1).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
});
