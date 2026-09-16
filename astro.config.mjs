import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://estebanloterohub.github.io',
  base: '/masajes-neira/',
  integrations: [tailwind({ applyBaseStyles: false })],
});
