// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
	// Production site — used for canonical URLs, RSS, OG, and the sitemap.
	site: 'https://creator.blinkeye.app',
	integrations: [mdx(), sitemap()],
	// Deploy to Cloudflare Workers — https://docs.astro.build/en/guides/integrations-guide/cloudflare/
	adapter: cloudflare(),
});
