import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import path from 'node:path';

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: path.resolve(__dirname, 'public'),
  plugins: [
    createSvgIconsPlugin({
      iconDirs: [path.resolve(__dirname, 'src/icons')],
      symbolId: '[name]',
      inject: 'body-last',
    }),
  ],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    assetsDir: '',
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'src/index.html'),
      },
      output: {
        assetFileNames: (assetInfo) => {
          const ext = path.extname(assetInfo.name);
          if (ext === '.css') {
            return 'styles/[name].css';
          }

          return 'assets/[name][extname]';
        },
        chunkFileNames: 'scripts/[name].js',
        entryFileNames: 'scripts/[name].js',
      },
    },
  },
  server: {
    open: 'index.html',
    host: true,
  },
});
