// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
	// Production site — used for canonical URLs, RSS, OG, and the sitemap.
	site: 'https://creator.blinkeye.app',
	integrations: [
		mdx(),
		sitemap(),
		// Runs third-party scripts (add type="text/partytown" to a script tag) in a web worker.
		partytown(),
		// React islands power the interactive homepage widgets (work filter, copy-email).
		react(),
	],
	// Deploy to Cloudflare Workers — https://docs.astro.build/en/guides/integrations-guide/cloudflare/
	adapter: cloudflare(),
	vite: {
		// Guarantee a single React instance so React islands hydrate without an
		// "Invalid hook call" when the Cloudflare dev worker renders them.
		resolve: {
			dedupe: ['react', 'react-dom', 'react-dom/client'],
		},
		ssr: {
			noExternal: ['react', 'react-dom', '@astrojs/react'],
		},
	},
});

