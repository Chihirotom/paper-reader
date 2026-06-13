import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // pdf.js の worker は元々大きいので、警告のしきい値を引き上げておく
    chunkSizeWarningLimit: 2000,
  },
});
