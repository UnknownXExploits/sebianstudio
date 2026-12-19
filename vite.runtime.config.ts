import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  publicDir: false,
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/sebian/runtime/standalone.ts'),
      formats: ['es'],
      fileName: () => 'sebian-runtime.js',
    },
    outDir: path.resolve(__dirname, 'public/runtime-template'),
    emptyOutDir: false,
    minify: true,
  },
});
