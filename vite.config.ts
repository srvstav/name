import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Two pages: the home page and /back (served as /back by Cloudflare's html handling).
export default defineConfig({
  build: { rollupOptions: { input: { main: resolve(import.meta.dirname, 'index.html'), back: resolve(import.meta.dirname, 'back.html') } } },
});
