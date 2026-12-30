import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from './src/data/projects';


export default defineConfig({
  plugins: [
    react(),
    {
      name: 'static-case-study-entry-pages',
      apply: 'build',
      closeBundle() {
        const dist = resolve('dist');
        for (const project of [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS]) {
          const dir = resolve(dist, 'projects', project.slug);
          mkdirSync(dir, { recursive: true });
          copyFileSync(resolve(dist, 'index.html'), resolve(dir, 'index.html'));
        }
      },
    },
  ],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  test: {
    globals: true,
    testTimeout: 20000,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    css: true,
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
