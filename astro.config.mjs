// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
	// Replace with your real domain — used for canonical URLs, RSS, and the sitemap.
	site: 'https://example.com',
	integrations: [
		mdx(),
		sitemap(),
		// Runs third-party scripts (add type="text/partytown" to a script tag) in a web worker.
		partytown(),
	],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
	// Deploy to Cloudflare Workers — https://docs.astro.build/en/guides/integrations-guide/cloudflare/
	adapter: cloudflare(),
});
