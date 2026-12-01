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
		// Headings — Pairing 8 from Figma's font-pairings list. Condensed sans for professional hierarchy.
		{
			provider: fontProviders.google(),
			name: 'Oswald',
			cssVariable: '--font-heading',
			weights: [400, 700],
			styles: ['normal'],
			subsets: ['latin'],
			formats: ['woff2'],
			fallbacks: ['sans-serif'],
		},
		// Body — readable serif for portfolio + long-form blog posts.
		{
			provider: fontProviders.google(),
			name: 'Source Serif 4',
			cssVariable: '--font-body',
			weights: [400, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			formats: ['woff2'],
			fallbacks: ['Georgia', 'serif'],
		},
	],
	// Deploy to Cloudflare Workers — https://docs.astro.build/en/guides/integrations-guide/cloudflare/
	adapter: cloudflare(),
});
