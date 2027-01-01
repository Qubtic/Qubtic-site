export interface FramerPluginMetadata {
	slug: string;
	name: string;
	shortName: string;
	tagline: string;
	description: string;
	version: string;
	logo: string;
	accentColor: string;
	glowColor: string;
	badge: string;
	docsUrl: string;
	productUrl: string;
	features: string[];
	scopes: { id: string; label: string; description: string }[];
}

export const REGISTERED_PLUGINS: Record<string, FramerPluginMetadata> = {
	"whatsapp-commerce": {
		slug: "whatsapp-commerce",
		name: "Email Commerce",
		shortName: "Email Commerce",
		tagline: "Your Framer storefront, connected to email",
		description:
			"Manage products, customize storefront components, and receive orders by email from Framer.",
		version: "v0.2.0",
		logo: "/images/brand/whatsapp-commerce-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "https://app.qubtic.tech/products/framer/plugins/email-commerce",
		productUrl: "https://app.qubtic.tech/products/framer/plugins/email-commerce",
		features: [
			"Framer CMS catalog integration",
			"Storefront components",
			"Excel and CSV import / export",
			"Email order delivery",
		],
		scopes: [
			{
				id: "profile",
				label: "Account profile",
				description: "Your verified email, name, and workspace details",
			},
			{
				id: "session",
				label: "Plugin connection",
				description: "Connect your Email Commerce plugin session",
			},
			{
				id: "subscription",
				label: "Plan status",
				description: "Check your Free or Pro access",
			},
		],
	},
	"telegram-commerce": {
		slug: "telegram-commerce",
		name: "Telegram Commerce",
		shortName: "Telegram Commerce",
		tagline: "Your Framer storefront, connected to Telegram",
		description:
			"Manage products, customize storefront components, and prepare Telegram orders from Framer.",
		version: "v0.2.0",
		logo: "/images/brand/telegram-commerce-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "https://app.qubtic.tech/products/framer/plugins/telegram-commerce",
		productUrl: "https://app.qubtic.tech/products/framer/plugins/telegram-commerce",
		features: [
			"Framer CMS catalog integration",
			"Storefront components",
			"Excel and CSV import / export",
			"Telegram order handoff",
		],
		scopes: [
			{
				id: "profile",
				label: "Account profile",
				description: "Your verified email, name, and workspace details",
			},
			{
				id: "session",
				label: "Plugin connection",
				description: "Connect your Telegram Commerce plugin session",
			},
			{
				id: "subscription",
				label: "Plan status",
				description: "Check your Free or Pro access",
			},
		],
	},
	"qube-auth": {
		slug: "qube-auth",
		name: "Qube Auth",
		shortName: "Qube Auth",
		tagline: "Framer Authentication & Monetization Suite",
		description:
			"Enterprise-grade user auth, Supabase PostgreSQL ownership, and Stripe/Polar paywalls directly in your Framer canvas.",
		version: "v1.0.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#A6FF00",
		glowColor: "rgba(166, 255, 0, 0.35)",
		badge: "Verified Plugin",
		docsUrl: "https://app.qubtic.tech/docs/qube-auth",
		productUrl: "https://app.qubtic.tech/products/framer/plugins/qube-auth",
		features: [
			"Supabase Database Ownership",
			"Passkeys, WebAuthn & Magic Links",
			"Stripe & Polar Monetization",
			"Row Level Security (RLS)",
		],
		scopes: [
			{
				id: "profile",
				label: "Member Profile",
				description: "Access to email, display name, and avatar",
			},
			{
				id: "session",
				label: "Session Management",
				description: "Maintain active session inside Framer editor",
			},
			{
				id: "monetization",
				label: "Subscription Status",
				description: "Query active Stripe or Polar tier",
			},
		],
	},
	"frame-drop": {
		slug: "frame-drop",
		name: "Frame Drop",
		shortName: "Frame Drop",
		tagline: "Smart Asset & Component Sync for Framer",
		description:
			"Instant 1-click cloud sync of high-fidelity vectors, design tokens, and components directly to your Framer canvas.",
		version: "v1.2.0",
		logo: "/images/brand/frame-drop-logo.png",
		accentColor: "#0066FF",
		glowColor: "rgba(0, 102, 255, 0.35)",
		badge: "Official Plugin",
		docsUrl: "https://app.qubtic.tech/products/framer/plugins/frame-drop",
		productUrl: "https://app.qubtic.tech/products/framer/plugins/frame-drop",
		features: [
			"Cloud Component Library",
			"Instant Canvas Sync",
			"Design Token Importer",
			"Team Collaboration Hub",
		],
		scopes: [
			{
				id: "profile",
				label: "Designer Identity",
				description: "Access to designer email and workspace",
			},
			{
				id: "sync",
				label: "Cloud Asset Sync",
				description: "Save and retrieve custom canvas assets",
			},
		],
	},
	framedrop: {
		slug: "frame-drop",
		name: "Frame Drop",
		shortName: "Frame Drop",
		tagline: "Smart Asset & Component Sync for Framer",
		description:
			"Instant 1-click cloud sync of high-fidelity vectors, design tokens, and components directly to your Framer canvas.",
		version: "v1.2.0",
		logo: "/images/brand/frame-drop-logo.png",
		accentColor: "#0066FF",
		glowColor: "rgba(0, 102, 255, 0.35)",
		badge: "Official Plugin",
		docsUrl: "https://app.qubtic.tech/products/framer/plugins/frame-drop",
		productUrl: "https://app.qubtic.tech/products/framer/plugins/frame-drop",
		features: [
			"Cloud Component Library",
			"Instant Canvas Sync",
			"Design Token Importer",
			"Team Collaboration Hub",
		],
		scopes: [
			{
				id: "profile",
				label: "Designer Identity",
				description: "Access to designer email and workspace",
			},
			{
				id: "sync",
				label: "Cloud Asset Sync",
				description: "Save and retrieve custom canvas assets",
			},
		],
	},
	"key-vault": {
		slug: "key-vault",
		name: "Key Vault",
		shortName: "Key Vault",
		tagline: "Encrypted Secrets & API Key Vault for Framer",
		description:
			"Secure client-side encryption and injection of third-party API keys and credentials directly into your Framer components.",
		version: "v1.0.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#FFB800",
		glowColor: "rgba(255, 184, 0, 0.35)",
		badge: "Official Plugin",
		docsUrl: "/framer/key-vault",
		productUrl: "/framer/key-vault",
		features: [
			"Zero-Knowledge Secrets Encryption",
			"Instant Component Token Injection",
			"Environment Secrets Switcher",
			"Team Secrets Access Controls",
		],
		scopes: [
			{
				id: "profile",
				label: "Developer Identity",
				description: "Access to developer profile and email",
			},
			{
				id: "session",
				label: "Vault Session",
				description: "Establish secure connection to Framer editor",
			},
			{
				id: "secrets",
				label: "Encrypted Secrets",
				description: "Read and write encrypted workspace keys",
			},
		],
	},
	"site-checker": {
		slug: "site-checker",
		name: "Site Checker",
		shortName: "Site Checker",
		tagline: "Pre-publish QA & Client Handoff auditor for Framer",
		description:
			"Audit 90+ Marketplace, Client Handoff, SEO, responsive, and WCAG AA accessibility rules inside Framer.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/site-checker",
		productUrl: "/framer/site-checker",
		features: [
			"90+ automated QA checks",
			"Marketplace & Client Handoff presets",
			"Safe batch quick-fix tools",
			"Shareable HTML trust reports",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Site Checker plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"nav-builder": {
		slug: "nav-builder",
		name: "Nav Builder",
		shortName: "Nav Builder",
		tagline: "Multi-step mega menu & mobile drawer builder for Framer",
		description:
			"Design multi-column desktop mega menus and synchronized multi-step mobile drill-down drawers from one visual tree.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/nav-builder",
		productUrl: "/framer/nav-builder",
		features: [
			"Visual multi-step navigation tree",
			"Synchronized mobile drill-down drawer",
			"Scroll-aware sticky & glass presets",
			"WCAG AA keyboard navigation",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Nav Builder plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"cms-backup": {
		slug: "cms-backup",
		name: "CMS Backup",
		shortName: "CMS Backup",
		tagline: "Backup, diff & manage your entire Framer CMS",
		description:
			"Create full ZIP/JSON/CSV CMS snapshots with media, preview visual diffs, selectively restore items, and run bulk hygiene.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/cms-backup",
		productUrl: "/framer/cms-backup",
		features: [
			"Full ZIP + media & JSON snapshots",
			"Side-by-side diff & selective restore",
			"Bulk Find & Replace across fields",
			"Reference & schema migration tools",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your CMS Backup plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"image-optimizer": {
		slug: "image-optimizer",
		name: "Image Optimizer",
		shortName: "Image Optimizer",
		tagline: "Local WASM image compression & Alt-Text studio for Framer",
		description:
			"Compress canvas and CMS images to WebP/AVIF locally in your browser, downscale 4K assets, and fix missing alt text.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/image-optimizer",
		productUrl: "/framer/image-optimizer",
		features: [
			"Local WebAssembly WebP & AVIF encoding",
			"Smart 2x Retina dimension downscaling",
			"Canvas & CMS bulk image optimization",
			"WCAG AA Alt-Text accessibility studio",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Image Optimizer plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"text-animation": {
		slug: "text-animation",
		name: "Text Animation",
		shortName: "Text Animation",
		tagline: "40 kinetic, neon, gradient & variable font animations for Framer",
		description:
			"Drop 40 Framer-native text animations—including Neon Glows, Aurora Gradients, Scrambles, 3D Flips & Scroll Scrubs—with 17 Inspector controls.",
		version: "v0.2.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/text-animation",
		productUrl: "/framer/text-animation",
		features: [
			"40 kinetic, neon, gradient & font effects",
			"17 Framer Inspector Property Controls",
			"Zero-CLS word swappers & scroll scrubs",
			"SEO sr-only layer & reduced-motion safe",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Text Animation plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"cursor-animation": {
		slug: "cursor-animation",
		name: "Cursor Animation",
		shortName: "Cursor Animation",
		tagline: "60fps custom cursors, magnetic pull & spotlight studio for Framer",
		description:
			"Add GPU-accelerated spring followers, contextual hover pills, magnetic zones, spotlight reveals & canvas trails—auto-disabled on touch.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/cursor-animation",
		productUrl: "/framer/cursor-animation",
		features: [
			"Spring followers & difference blend rings",
			"Contextual View/Play/Drag hover pills",
			"Magnetic CTA zones & radial spotlights",
			"Auto-disabled on touch & reduced motion",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Cursor Animation plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"design-kit": {
		slug: "design-kit",
		name: "Design Kit",
		shortName: "Design Kit",
		tagline: "Native Framer design tokens, wireframes & UI primitives",
		description:
			"Generate WCAG AA Light/Dark color styles and modular type scales natively in Framer, then drop responsive token-bound sections.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/design-kit",
		productUrl: "/framer/design-kit",
		features: [
			"1-click WCAG AA Color & Type tokens",
			"Wireframe-to-Branded section toggle",
			"Responsive Bento, Hero & Pricing blocks",
			"Token-bound UI primitives kit",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Design Kit plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
	"instagram-feed": {
		slug: "instagram-feed",
		name: "Instagram Feed",
		shortName: "Instagram Feed",
		tagline: "Native zero-iframe Instagram feeds & CMS sync for Framer",
		description:
			"Embed fast, watermark-free Grids, Bento layouts, Marquees & Reels sliders—or sync posts directly into Framer CMS.",
		version: "v0.1.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#F6DEAF",
		glowColor: "rgba(246, 222, 175, 0.25)",
		badge: "Qubtic Plugin",
		docsUrl: "/framer/instagram-feed",
		productUrl: "/framer/instagram-feed",
		features: [
			"6 native zero-iframe responsive layouts",
			"Hashtag, Reels & post moderation",
			"Accessible Lightbox & Shoppable links",
			"Optional Framer CMS Collection Sync",
		],
		scopes: [
			{ id: "profile", label: "Account profile", description: "Your verified email, name, and workspace details" },
			{ id: "session", label: "Plugin connection", description: "Connect your Instagram Feed plugin session" },
			{ id: "subscription", label: "Plan status", description: "Check your Free or Pro access" },
		],
	},
};

/**
 * Returns plugin metadata for a given slug, or creates a clean fallback
 * so future plugins work seamlessly without any manual code updates.
 */
export function getPluginMetadata(
	rawSlug?: string | null,
): FramerPluginMetadata {
	let slug = (rawSlug || "qube-auth").toLowerCase().trim();

	if (slug === "email-commerce") slug = "whatsapp-commerce";

	// Normalize aliases so /auth/framedrop, /auth/frame-drop, /auth/keyvault, and /auth/plugin load full metadata cleanly
	if (slug === "framedrop" || slug === "plugin" || slug === "framedrop-auth") {
		slug = "frame-drop";
	}
	if (slug === "keyvault" || slug === "key_vault") {
		slug = "key-vault";
	}

	if (Object.prototype.hasOwnProperty.call(REGISTERED_PLUGINS, slug)) {
		return REGISTERED_PLUGINS[slug];
	}

	// Graceful fallback for dynamic / future plugins:
	// e.g. "qube-forms" -> "Qube Forms"
	const formattedName = slug
		.split("-")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ");

	return {
		slug,
		name: formattedName || "Qubtic Framer Plugin",
		shortName: formattedName || "Plugin",
		tagline: "Qubtic Ecosystem Plugin for Framer",
		description: `Authentication and external backend services for ${formattedName} in the Framer Marketplace.`,
		version: "v1.0.0",
		logo: "/images/qube-auth/qube-auth-logo.png",
		accentColor: "#A6FF00",
		glowColor: "rgba(166, 255, 0, 0.35)",
		badge: "Qubtic Plugin",
		docsUrl: `/framer/${slug}`,
		productUrl: `/framer/${slug}`,
		features: [
			"Unified Qubtic Identity",
			"Enterprise-Grade Backend",
			"Automated Session Handshake",
		],
		scopes: [
			{
				id: "profile",
				label: "User Profile",
				description: "Access to user email and account identity",
			},
			{
				id: "session",
				label: "Plugin Session",
				description: "Establish secure connection to Framer editor",
			},
		],
	};
}
