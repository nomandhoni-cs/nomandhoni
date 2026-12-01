// Central portfolio data — sourced from the attached résumé.
// Kept in one module so the landing page, about page, and future pages
// all render the same facts.

export interface ExperienceItem {
	role: string;
	org: string;
	url: string;
	dates: string;
	repo?: string;
	repoLabel?: string;
}

export interface ProjectItem {
	title: string;
	year: string;
	role: string;
	description: string;
	stack: string[];
	tags: string[];
	href?: string;
	repo?: string;
}

export interface HackathonItem {
	title: string;
	result: string;
	event: string;
	description: string;
	url?: string;
}

export interface RecognitionItem {
	title: string;
	description: string;
	url: string;
}

export interface EducationItem {
	degree: string;
	school: string;
	dates: string;
	note?: string;
	url?: string;
}

export interface SkillGroup {
	label: string;
	items: string;
}

export const profile = {
	name: 'Abdullah Al Noman',
	email: 'alnoman.dhoni@gmail.com',
	phone: '+880 1567 897084',
	location: 'Bangladesh',
	availability: 'Remote / worldwide — the whole earth is my playground.',
	website: 'https://creator.blinkeye.app',
	github: 'https://github.com/nomandhoni-cs',
	linkedin: 'https://www.linkedin.com/in/nomandhoni',
	twitter: 'https://twitter.com/nomandhoni',
	facebook: 'https://www.facebook.com/dhoni.noman',
};

export const experience: ExperienceItem[] = [
	{
		role: 'Full-Stack Software Engineer',
		org: 'hexbyte',
		url: 'https://hexbyte.dev/',
		dates: 'Aug. 2025 – Present',
		repo: 'https://github.com/hexbytedev/better-auth-hono',
		repoLabel: 'better-auth-hono',
	},
	{
		role: 'Founding Frontend Developer',
		org: 'Jowgik',
		url: 'https://jowgik.com/',
		dates: 'Feb. 2026 – Present',
	},
	{
		role: 'Technical Co-Founder',
		org: 'Perfect Prompt',
		url: 'https://perfect-prompt.app/',
		dates: 'Mar. 2026 – Present',
	},
	{
		role: 'Founder & Core Developer',
		org: 'Blink Eye',
		url: 'https://blinkeye.app/en',
		dates: 'Jan. 2024 – Present',
		repo: 'https://github.com/nomandhoni-cs/blink-eye',
		repoLabel: 'Source code',
	},
];

export const projects: ProjectItem[] = [
	{
		title: 'RateSheet',
		year: '2025',
		role: 'Founder & Lead Engineer',
		description:
			'Real-time, multi-tenant SaaS for garment-manufacturing production tracking and payroll — a dynamic piece-rate engine with role-based access controls that digitizes manual workflows.',
		stack: ['Next.js', 'TypeScript', 'Convex', 'Clerk', 'Tailwind CSS'],
		tags: ['Web', 'Product', 'SaaS'],
		repo: 'https://github.com/nomandhoni-cs/RateSheet',
	},
	{
		title: 'MyLocalAI',
		year: '2024',
		role: 'Creator',
		description:
			'On-device AI browser extension built on Gemini Nano — secure local processing and private, localized data storage with no server round-trips.',
		stack: ['TypeScript', 'React.js', 'Tailwind CSS', 'Chrome AI API'],
		tags: ['AI', 'Browser', 'Privacy'],
		repo: 'https://github.com/nomandhoni-cs/MyLocalAI',
	},
	{
		title: 'Blink Eye',
		year: '2024',
		role: 'Founder & Core Developer',
		description:
			'Cross-platform eye-care app that helps people protect their vision during long screen sessions, with a Rust/SQLite analytics engine and AES-256 licensing.',
		stack: ['TypeScript', 'Tauri', 'React', 'Rust', 'SQLite'],
		tags: ['Product', 'Desktop', 'Health'],
		href: 'https://blinkeye.app/en',
		repo: 'https://github.com/nomandhoni-cs/blink-eye',
	},
	{
		title: 'better-auth-hono',
		year: '2024',
		role: 'Maintainer',
		description:
			'Dockerized JWT authentication service adopted by 5+ teams as their auth foundation — standardized security and 40% faster integrations.',
		stack: ['Node.js', 'Hono', 'Docker', 'JWT'],
		tags: ['Open Source', 'Auth'],
		repo: 'https://github.com/hexbytedev/better-auth-hono',
	},
];

export const hackathons: HackathonItem[] = [
	{
		title: 'Atlas Local',
		result: 'Category Winner',
		event: 'Google Maps Platform Awards',
		description:
			'Built a location-first product experience that took the top spot in the Google Maps Platform category.',
		url: 'https://mapsplatform.google.com/',
	},
	{
		title: 'Hackfest 2023',
		result: 'Finalist',
		event: 'Showwcase',
		description:
			'Selected as a finalist among a large field of teams and recognized by the Showwcase community.',
		url: 'https://showwcase.com/',
	},
];

export const recognition: RecognitionItem[] = [
	{
		title: 'Core maintainer',
		description: 'Official Bengali React documentation.',
		url: 'https://bn.react.dev',
	},
	{
		title: 'Level 4 Hacktoberfest Contributor',
		description: 'Four consecutive years of open-source contributions (2022–2024).',
		url: 'https://hacktoberfest.com/',
	},
	{
		title: 'better-auth-hono',
		description: 'Open-sourced Dockerized JWT auth, adopted by 5+ teams.',
		url: 'https://github.com/hexbytedev/better-auth-hono',
	},
];

export const education: EducationItem = {
	degree: 'BBA in Accounting',
	school: 'National University of Bangladesh',
	dates: 'Expected 2026',
	note: 'Based in Bangladesh',
	url: 'https://www.nu.ac.bd/',
};

export const skills: SkillGroup[] = [
	{ label: 'Languages', items: 'JavaScript, TypeScript, Go, SQL, HTML, CSS, Shopify Liquid, Rust' },
	{ label: 'Frontend', items: 'React, Next.js, Tauri, Webpack, Tailwind CSS, ShadCN, Vite' },
	{ label: 'Backend', items: 'Node.js, Express, Go, Hono, Better Auth, Convex' },
	{ label: 'Databases', items: 'PostgreSQL, MongoDB, SQLite' },
	{ label: 'Security', items: 'JWT, AES-256, RBAC, Secure Licensing' },
	{
		label: 'Cloud & DevOps',
		items:
			'GCP (Cloud Run, Artifact Registry), AWS (CloudFront, S3, Bedrock, Lambda, EC2), Docker, CI/CD, Git, GitHub Actions',
	},
];
