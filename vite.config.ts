import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

function devRootRewrite(): Plugin {
  return {
    name: 'dev-root-rewrite',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [devRootRewrite(), react(), viteSingleFile()],
  base: './',
  build: {
    rollupOptions: {
      input: 'app.html',
    },
  },
});
