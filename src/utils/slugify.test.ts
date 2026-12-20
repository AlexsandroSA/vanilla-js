import { describe, expect, it } from "vitest";

import { slugify } from "./slugify";

describe("slugify", () => {
	it("lowercases and joins words with dashes", () => {
		expect(slugify("Estruturas de Dados")).toBe("estruturas-de-dados");
	});

	it("strips accents", () => {
		expect(slugify("Programação Ação")).toBe("programacao-acao");
	});

	it("removes symbols and collapses whitespace", () => {
		expect(slugify("  Drag & Drop!  ")).toBe("drag-drop");
	});

	it("treats different casings as the same slug", () => {
		expect(slugify("JavaScript")).toBe(slugify("Javascript"));
	});

	it("joins multiple arguments", () => {
		expect(slugify("Vanilla", "JS")).toBe("vanilla-js");
	});

	it("returns an empty string for symbol-only input", () => {
		expect(slugify("!!!")).toBe("");
	});
});
