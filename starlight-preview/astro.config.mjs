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
        { label: 'Contributing Guide', slug: 'contributing-guide'},
        { label: 'Delivery Problems', slug: 'delivery-problems' },
        { label: 'FAQs', slug: 'faqs' },
        { label: 'Product Decisions', slug: 'product-decisions' },
        { label: 'Release notes', slug: 'release-notes' },
        { label: 'Track a Parcel', slug: 'track-parcel' },
        { label: 'Markdown guide', slug: 'markdown-guide' }
      ],
    }),
  ],
});