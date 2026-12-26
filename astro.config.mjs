import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// En GitHub Actions el nombre del repositorio se toma solo, así la subruta siempre coincide.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'fiesta-dragon';

export default defineConfig({
  site: 'https://deimer.github.io',
  base: `/${repo}`,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
