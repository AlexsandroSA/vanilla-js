// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import icon from "astro-icon";
import rehypeExternalLinks from "rehype-external-links";

// https://astro.build/config
export default defineConfig({
	site: "https://www.vanilla-js.com.br",
	trailingSlash: "always",
	// The old /projetos/ tree was merged into /desafios/.
	redirects: {
		"/projetos": "/desafios",
		"/projetos/categoria/[slug]": "/desafios/categoria/[slug]",
		"/projetos/[slug]": "/desafios/[slug]",
	},
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},
	integrations: [icon(), sitemap()],
	vite: {
		plugins: [tailwindcss()],
		build: {
			// Never inline scripts or fonts: the CSP in vercel.json allows neither
			// inline scripts nor data: fonts. Returning undefined keeps Vite's
			// default for every other asset.
			assetsInlineLimit: (filePath) =>
				/\.(js|woff2?)$/.test(filePath) ? false : undefined,
		},
	},
	markdown: {
		shikiConfig: { theme: "github-dark-default" },
		// Keep the remark/rehype pipeline (Astro 7 defaults to Sätteri) for rehype plugins.
		processor: unified({
			rehypePlugins: [
				[
					rehypeExternalLinks,
					{
						target: "_blank",
						rel: ["noopener", "noreferrer"],
						content: { type: "text", value: " ↗" },
					},
				],
			],
		}),
	},
});
