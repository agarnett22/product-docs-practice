// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://agarnett22.github.io',
  base: '/product-docs-practice',
  integrations: [
    starlight({
      title: "Adam's Product Docs",
      sidebar: [
        { label: 'Home', slug: '' },
        { label: 'Onboarding', slug: 'onboarding' },
      ],
    }),
  ],
});