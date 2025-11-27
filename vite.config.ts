import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/


export default defineConfig({
  plugins: [
    react(),

  ],
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src')
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.30.27:5000',
        changeOrigin: true,
      },
    }
  },
  publicDir: path.join(__dirname, 'dist'),
  build: {
    outDir: path.join(__dirname, 'dist'),
    rollupOptions: {
      input: ['src/main.tsx', './index.html']
    }
  },
})
