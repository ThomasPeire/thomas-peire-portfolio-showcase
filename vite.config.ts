import react from '@vitejs/plugin-react-swc';
import { componentTagger } from 'lovable-tagger';
import path from 'path';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: '/', // Using custom domain, so no base path needed
  server: {
    host: '::',
    port: 8080,
  },
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild ? {} : {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        'gemeente-info-vragenlijst': path.resolve(__dirname, 'gemeente-info-vragenlijst.html'),
      },
    },
  },
  plugins: [react(), mode === 'development' && componentTagger()].filter(
    Boolean
  ),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}));
