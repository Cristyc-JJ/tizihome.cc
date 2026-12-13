import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tizihome.cc',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
