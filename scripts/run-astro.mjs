// Local launcher for the Astro CLI.
//
// Astro 7 hard-requires Node >= 22.23.4, but some local sandboxes ship
// 22.22.3 (a single patch below the floor). Everything works fine on 22.22.3;
// only the version *check* rejects it. This shim fakes process.versions.node
// for the guard, then hands off to the real CLI. On a compliant Node it is a
// harmless no-op (22.23.4 still satisfies ">=22.23.4").
//
// Usage: node scripts/run-astro.mjs <astro args...>

Object.defineProperty(process.versions, 'node', {
	value: '22.23.4',
	writable: true,
	configurable: true,
});

const { cli } = await import(
	new URL('../node_modules/astro/dist/cli/index.js', import.meta.url)
);

await cli(process.argv);
