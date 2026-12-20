import { slugify } from "./slugify";

export const LEVELS = ["Iniciante", "Intermediário", "Avançado"] as const;
export type Level = (typeof LEVELS)[number];

export interface ChallengeLike {
	data: { number: number; difficulty: Level };
}

export interface LevelSummary {
	slug: string;
	label: Level;
	count: number;
}

export const levelSlug = (level: Level): string => slugify(level);

/** Oldest challenge number first. Returns a new array; never mutates the input. */
export const sortByNumber = <T extends ChallengeLike>(
	challenges: readonly T[],
): T[] => challenges.toSorted((a, b) => a.data.number - b.data.number);

/** Every level, in difficulty order, with how many challenges it has (zero included). */
export const countByLevel = (
	challenges: readonly ChallengeLike[],
): LevelSummary[] =>
	LEVELS.map((label) => ({
		slug: levelSlug(label),
		label,
		count: challenges.filter((c) => c.data.difficulty === label).length,
	}));

/** An unknown or empty slug means "no filter". */
export const filterByLevel = <T extends ChallengeLike>(
	challenges: readonly T[],
	slug?: string,
): T[] =>
	slug
		? challenges.filter((c) => levelSlug(c.data.difficulty) === slug)
		: [...challenges];
