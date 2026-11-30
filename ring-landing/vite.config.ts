import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/jacome-jimenez-roberth-gabriel-jueg-gr1/',
  plugins: [react(), tailwindcss()],
});