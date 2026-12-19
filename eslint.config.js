// @ts-check
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import astro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
	globalIgnores(["dist/", ".astro/", "node_modules/", "public/"]),
	js.configs.recommended,
	tseslint.configs.recommended,
	astro.configs.recommended,
	astro.configs["jsx-a11y-recommended"],
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
		rules: {
			// Tailwind resets list-style, which makes Safari/VoiceOver drop list
			// semantics; role="list" restores them, so it is not redundant here.
			"astro/jsx-a11y/no-redundant-roles": ["error", { ul: ["list"] }],
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
			],
		},
	},
);
