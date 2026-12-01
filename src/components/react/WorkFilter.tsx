import { useEffect, useMemo, useState } from 'react';

export interface Project {
	title: string;
	year: string;
	role: string;
	description: string;
	tags: string[];
	href?: string;
}

interface WorkFilterProps {
	projects: Project[];
}

/**
 * Filter chips for the "Selected work" section.
 *
 * The project *cards* are rendered as static Astro HTML (so the portfolio content
 * is present without JavaScript and `astro dev`'s Cloudflare worker can render the
 * page). This React island is `client:only` and only manages the filter state,
 * toggling the matching `[data-wf-item]` elements already on the page.
 */
export default function WorkFilter({ projects }: WorkFilterProps) {
	const tags = useMemo(() => {
		const set = new Set<string>();
		for (const p of projects) p.tags.forEach((t) => set.add(t));
		return ['All', ...Array.from(set)];
	}, [projects]);

	const [active, setActive] = useState('All');

	useEffect(() => {
		const items = Array.from(
			document.querySelectorAll<HTMLElement>('[data-wf-item]'),
		);
		for (const li of items) {
			const itemTags = (li.dataset.tags ?? '').split(',').filter(Boolean);
			const show = active === 'All' || itemTags.includes(active);
			li.style.display = show ? '' : 'none';
		}
	}, [active]);

	return (
		<div className="wf__filters" role="tablist" aria-label="Filter work by discipline">
			{tags.map((tag) => (
				<button
					key={tag}
					type="button"
					role="tab"
					aria-selected={active === tag}
					className={`wf__chip${active === tag ? ' is-active' : ''}`}
					onClick={() => setActive(tag)}
				>
					{tag}
				</button>
			))}

			<style>{`
				.wf__filters {
					display: flex;
					flex-wrap: wrap;
					gap: 0.5rem;
					margin: 0 0 2rem;
				}
				.wf__chip {
					font-family: var(--font-heading);
					font-size: 0.78rem;
					letter-spacing: 0.04em;
					text-transform: uppercase;
					padding: 0.45em 0.9em;
					border-radius: 999px;
					border: 1px solid var(--line);
					background: var(--bg);
					color: var(--muted);
					cursor: pointer;
					transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
				}
				.wf__chip:hover {
					color: var(--ink);
					border-color: var(--ink);
				}
				.wf__chip.is-active {
					background: var(--ink);
					border-color: var(--ink);
					color: #fff;
				}
				.wf__chip:focus-visible {
					outline: 2px solid var(--accent);
					outline-offset: 2px;
				}
			`}</style>
		</div>
	);
}
