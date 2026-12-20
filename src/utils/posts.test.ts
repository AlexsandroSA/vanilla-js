import { describe, expect, it } from "vitest";

import {
	collectTags,
	countBySubject,
	filterBySubject,
	filterByTag,
	getReadingTime,
	isPublished,
	sortByDateDesc,
	type PostLike,
	type SubjectPostLike,
} from "./posts";

const post = (
	id: string,
	pubDate: string,
	tags: string[] = [],
	isDraft = false,
): PostLike => ({
	id,
	data: { pubDate: new Date(pubDate), tags, isDraft },
});

describe("isPublished", () => {
	it("hides drafts by default", () => {
		expect(isPublished(post("a", "2025-01-01", [], true))).toBe(false);
		expect(isPublished(post("b", "2025-01-01"))).toBe(true);
	});

	it("shows drafts when includeDrafts is true", () => {
		expect(isPublished(post("a", "2025-01-01", [], true), true)).toBe(true);
	});
});

describe("sortByDateDesc", () => {
	it("sorts newest first without mutating the input", () => {
		const input = [
			post("old", "2025-01-01"),
			post("new", "2025-03-01"),
			post("mid", "2025-02-01"),
		];
		const snapshot = input.map((p) => p.id);

		expect(sortByDateDesc(input).map((p) => p.id)).toEqual([
			"new",
			"mid",
			"old",
		]);
		expect(input.map((p) => p.id)).toEqual(snapshot);
	});
});

describe("collectTags", () => {
	it("merges tags that differ only in casing or accents, keeping the first label", () => {
		const tags = collectTags([
			post("a", "2025-01-01", ["JavaScript", "Algoritmos"]),
			post("b", "2025-01-02", ["Javascript"]),
			post("c", "2025-01-03", ["javascript", "Programação"]),
		]);

		expect(tags).toEqual([
			{ slug: "javascript", label: "JavaScript", count: 3 },
			{ slug: "algoritmos", label: "Algoritmos", count: 1 },
			{ slug: "programacao", label: "Programação", count: 1 },
		]);
	});

	it("counts a tag repeated in the same post once", () => {
		const [tag] = collectTags([post("a", "2025-01-01", ["DOM", "dom"])]);
		expect(tag.count).toBe(1);
	});

	it("ignores tags that slugify to an empty string", () => {
		expect(collectTags([post("a", "2025-01-01", ["!!!"])])).toEqual([]);
	});
});

describe("filterByTag", () => {
	it("matches posts by tag slug regardless of casing", () => {
		const posts = [
			post("a", "2025-01-01", ["JavaScript"]),
			post("b", "2025-01-01", ["Javascript"]),
			post("c", "2025-01-01", ["ECMAScript"]),
		];

		expect(filterByTag(posts, "javascript").map((p) => p.id)).toEqual([
			"a",
			"b",
		]);
	});
});

describe("getReadingTime", () => {
	it("returns at least one minute", () => {
		expect(getReadingTime("")).toBe(1);
		expect(getReadingTime(undefined)).toBe(1);
	});

	it("rounds up by words per minute", () => {
		expect(getReadingTime(Array(201).fill("palavra").join(" "))).toBe(2);
		expect(getReadingTime(Array(200).fill("palavra").join(" "))).toBe(1);
	});
});

describe("subjects", () => {
	const withSubject = (id: string, subject: string): SubjectPostLike => ({
		id,
		data: {
			pubDate: new Date("2025-01-01"),
			tags: [],
			subject: { id: subject },
		},
	});
	const posts = [
		withSubject("a", "algoritmos"),
		withSubject("b", "navegador"),
		withSubject("c", "algoritmos"),
	];

	it("filters posts by subject id", () => {
		expect(filterBySubject(posts, "algoritmos").map((p) => p.id)).toEqual([
			"a",
			"c",
		]);
		expect(filterBySubject(posts, "web-apis")).toEqual([]);
	});

	it("counts every given subject in order, including empty ones", () => {
		expect(
			countBySubject(posts, ["navegador", "web-apis", "algoritmos"]),
		).toEqual([
			{ id: "navegador", count: 1 },
			{ id: "web-apis", count: 0 },
			{ id: "algoritmos", count: 2 },
		]);
	});
});
