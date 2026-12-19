// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import rehypeExternalLinks from "rehype-external-links";

// https://astro.build/config
export default defineConfig({
	site: "https://www.vanilla-js.com.br",
	trailingSlash: "always",
	prefetch: {
		prefetchAll: true,
		defaultStrategy: "hover",
	},
	integrations: [icon(), sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
	markdown: {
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
	},
});
