import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Dominio apex (santodolor.com) sirve en la raíz → base '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0, // mantener las botellas como archivos cacheables, no inline
  },
});
