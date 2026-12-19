import { describe, expect, it } from "vitest";

import { dayNumber, pickDaily } from "./daily";

describe("pickDaily", () => {
	const items = ["a", "b", "c"];

	it("returns undefined for an empty list", () => {
		expect(pickDaily([], new Date("2026-01-01"))).toBeUndefined();
	});

	it("is stable within the same UTC day", () => {
		expect(pickDaily(items, new Date("2026-03-01T00:00:00Z"))).toBe(
			pickDaily(items, new Date("2026-03-01T23:59:59Z")),
		);
	});

	it("advances one item per day and wraps around", () => {
		const first = new Date("2026-03-01T12:00:00Z");
		const picks = [0, 1, 2, 3].map((offset) =>
			pickDaily(items, new Date(first.valueOf() + offset * 86_400_000)),
		);
		expect(picks[3]).toBe(picks[0]);
		expect(new Set(picks.slice(0, 3)).size).toBe(3);
	});

	it("counts days from the epoch", () => {
		expect(dayNumber(new Date("1970-01-02T00:00:00Z"))).toBe(1);
	});
});
