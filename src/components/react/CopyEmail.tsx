import { useState } from 'react';

interface CopyEmailProps {
	email: string;
}

/**
 * Minimalist "copy email" control. Lives as an Astro React island so the
 * homepage gets real interactivity without shipping a heavy framework bundle
 * to the rest of the (mostly static) site.
 */
export default function CopyEmail({ email }: CopyEmailProps) {
	const [copied, setCopied] = useState(false);

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			// Clipboard API unavailable (e.g. insecure context) — fall back to mailto.
			window.location.href = `mailto:${email}`;
		}
	}

	return (
		<button
			type="button"
			className="btn btn--ghost copy-email"
			onClick={handleCopy}
			aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${email}`}
		>
			<svg
				className="copy-email__icon"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<rect x="9" y="9" width="11" height="11" rx="2" />
				<path d="M5 15V5a2 2 0 0 1 2-2h10" />
			</svg>
			<span>{copied ? 'Copied!' : email}</span>
		</button>
	);
}
