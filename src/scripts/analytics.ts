/**
 * Consent-gated Google Analytics (LGPD/GDPR).
 *
 * Nothing is loaded and no cookie is set until the visitor clicks "Aceitar".
 * The choice is stored in localStorage and can be changed at any time
 * through any element with `data-consent-open` (e.g. the footer link).
 */

type Consent = "granted" | "denied";

declare global {
	interface Window {
		dataLayer: unknown[];
		gtag: (...args: unknown[]) => void;
	}
}

const STORAGE_KEY = "vanillajs:analytics-consent";
const BANNER_ID = "consent-banner";

let loaded = false;

const readConsent = (): Consent | null => {
	try {
		const value = localStorage.getItem(STORAGE_KEY);
		return value === "granted" || value === "denied" ? value : null;
	} catch {
		return null;
	}
};

const writeConsent = (value: Consent) => {
	try {
		localStorage.setItem(STORAGE_KEY, value);
	} catch {
		// Storage can be unavailable (private mode, blocked). Keep the choice for this page only.
	}
};

const getBanner = () => document.getElementById(BANNER_ID);

const loadGtag = (id: string) => {
	if (loaded) return;
	loaded = true;

	window.dataLayer = window.dataLayer || [];
	window.gtag = function gtag() {
		// gtag.js expects the `arguments` object, not an array.
		// eslint-disable-next-line prefer-rest-params
		window.dataLayer.push(arguments);
	};

	window.gtag("consent", "default", {
		analytics_storage: "granted",
		ad_storage: "denied",
		ad_user_data: "denied",
		ad_personalization: "denied",
	});
	window.gtag("js", new Date());
	// Page views are sent manually so client-side navigations (ClientRouter) are counted once.
	window.gtag("config", id, { send_page_view: false, anonymize_ip: true });

	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
	document.head.append(script);
};

const trackPageView = () => {
	if (!loaded) return;
	window.gtag("event", "page_view", {
		page_location: location.href,
		page_title: document.title,
	});
};

const setBannerVisible = (visible: boolean) => {
	const banner = getBanner();
	if (banner) banner.hidden = !visible;
};

const applyConsent = (value: Consent) => {
	writeConsent(value);
	setBannerVisible(false);

	const id = getBanner()?.dataset.gaId;
	if (!id) return;

	if (value === "granted") {
		loadGtag(id);
		trackPageView();
	} else if (loaded) {
		window.gtag("consent", "update", { analytics_storage: "denied" });
	}
};

// Delegated once: survives ClientRouter page swaps without duplicate listeners.
document.addEventListener("click", (event) => {
	const target = event.target as HTMLElement | null;

	const choice =
		target?.closest<HTMLElement>("[data-consent]")?.dataset.consent;
	if (choice === "granted" || choice === "denied") {
		applyConsent(choice);
		return;
	}

	if (target?.closest("[data-consent-open]")) {
		event.preventDefault();
		setBannerVisible(true);
		getBanner()?.querySelector<HTMLElement>("[data-consent]")?.focus();
	}
});

// Fires on the first load and after every client-side navigation.
document.addEventListener("astro:page-load", () => {
	const id = getBanner()?.dataset.gaId;
	if (!id) return;

	const consent = readConsent();
	setBannerVisible(consent === null);

	if (consent === "granted") {
		loadGtag(id);
		trackPageView();
	}
});

// Makes this file a module so `declare global` applies.
export {};
