import { defineConfig } from 'astro/config';

export default defineConfig({
  compressHTML: false,  
  vite: {
    build: {
      cssMinify: false,
      minify: false
    }
  }
});