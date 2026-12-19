import { describe, expect, it } from "vitest";

import {
	countByLevel,
	filterByLevel,
	levelSlug,
	sortByNumber,
	type Level,
} from "./challenges";

const make = (number: number, difficulty: Level) => ({
	data: { number, difficulty },
});

const challenges = [
	make(3, "Avançado"),
	make(1, "Iniciante"),
	make(2, "Intermediário"),
	make(4, "Iniciante"),
];

describe("challenges helpers", () => {
	it("slugifies levels without accents", () => {
		expect(levelSlug("Intermediário")).toBe("intermediario");
		expect(levelSlug("Avançado")).toBe("avancado");
	});

	it("sorts by number without mutating the input", () => {
		const sorted = sortByNumber(challenges);
		expect(sorted.map((c) => c.data.number)).toEqual([1, 2, 3, 4]);
		expect(challenges[0].data.number).toBe(3);
	});

	it("counts every level, including empty ones", () => {
		expect(countByLevel(challenges.slice(0, 2))).toEqual([
			{ slug: "iniciante", label: "Iniciante", count: 1 },
			{ slug: "intermediario", label: "Intermediário", count: 0 },
			{ slug: "avancado", label: "Avançado", count: 1 },
		]);
	});

	it("filters by level slug and returns everything without one", () => {
		expect(filterByLevel(challenges, "iniciante")).toHaveLength(2);
		expect(filterByLevel(challenges, "avancado")).toHaveLength(1);
		expect(filterByLevel(challenges)).toHaveLength(4);
		expect(filterByLevel(challenges, "nope")).toEqual([]);
	});
});
