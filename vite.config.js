import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' para que el build (dist/) sea servible desde cualquier ruta estática,
// igual que se abría el index.html original.
export default defineConfig({
  base: './',
  plugins: [react()],
});
