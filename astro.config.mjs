import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://uo294255.netlify.app/',
  compressHTML: false,  
  vite: {
    build: {
      cssMinify: false,
      minify: false
    }
  }
});