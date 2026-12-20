import { slugify } from "./slugify";

/** Minimal shape these helpers need, so they stay free of `astro:content` and are unit-testable. */
export interface PostLike {
	id: string;
	body?: string;
	data: {
		isDraft?: boolean;
		pubDate: Date;
		tags: string[];
	};
}

export interface TagSummary {
	slug: string;
	label: string;
	count: number;
}

export const WORDS_PER_MINUTE = 200;

/** Drafts are only visible while running the dev server. */
export const isPublished = (post: PostLike, includeDrafts = false): boolean =>
	includeDrafts || !post.data.isDraft;

/** Newest first. Returns a new array; never mutates the input. */
export const sortByDateDesc = <T extends PostLike>(posts: readonly T[]): T[] =>
	posts.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

/**
 * Aggregates tags case- and accent-insensitively (by slug).
 * The first spelling seen is kept as the display label.
 * Sorted by count (desc), then label.
 */
export const collectTags = (posts: readonly PostLike[]): TagSummary[] => {
	const tags = new Map<string, TagSummary>();

	for (const post of posts) {
		// A post that repeats a tag should only count once.
		const seen = new Set<string>();
		for (const label of post.data.tags) {
			const slug = slugify(label);
			if (!slug || seen.has(slug)) continue;
			seen.add(slug);

			const current = tags.get(slug);
			if (current) current.count += 1;
			else tags.set(slug, { slug, label, count: 1 });
		}
	}

	return [...tags.values()].sort(
		(a, b) => b.count - a.count || a.label.localeCompare(b.label, "pt-BR"),
	);
};

export const filterByTag = <T extends PostLike>(
	posts: readonly T[],
	tagSlug: string,
): T[] =>
	posts.filter((post) =>
		post.data.tags.some((tag) => slugify(tag) === tagSlug),
	);

/** Estimated reading time in whole minutes (minimum 1). */
export const getReadingTime = (
	text = "",
	wordsPerMinute = WORDS_PER_MINUTE,
): number => {
	const words = text.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / wordsPerMinute));
};

/** A post that belongs to one subject (a resolved `reference()` is `{ collection, id }`). */
export interface SubjectPostLike extends PostLike {
	data: PostLike["data"] & { subject: { id: string } };
}

export interface SubjectSummary {
	id: string;
	count: number;
}

export const filterBySubject = <T extends SubjectPostLike>(
	posts: readonly T[],
	subjectId: string,
): T[] => posts.filter((post) => post.data.subject.id === subjectId);

/** One entry per given subject id, in the given order, zero counts included. */
export const countBySubject = (
	posts: readonly SubjectPostLike[],
	subjectIds: readonly string[],
): SubjectSummary[] =>
	subjectIds.map((id) => ({
		id,
		count: posts.filter((post) => post.data.subject.id === id).length,
	}));
