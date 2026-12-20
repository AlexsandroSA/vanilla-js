import { getCollection, type CollectionEntry } from "astro:content";

import {
	collectTags,
	countBySubject,
	filterBySubject,
	filterByTag,
	isPublished,
	sortByDateDesc,
	type TagSummary,
} from "./posts";

export type Post = CollectionEntry<"blog">;

/** Published posts (plus drafts in dev), newest first. */
export async function getPublishedPosts(): Promise<Post[]> {
	const posts = await getCollection("blog", (post) =>
		isPublished(post, import.meta.env.DEV),
	);
	return sortByDateDesc(posts);
}

export async function getAllTags(): Promise<TagSummary[]> {
	return collectTags(await getPublishedPosts());
}

export async function getPostsByTag(tagSlug: string): Promise<Post[]> {
	return filterByTag(await getPublishedPosts(), tagSlug);
}

/** Subjects in display order, each with how many published posts it has. */
export async function getSubjectsWithCounts() {
	const [subjects, posts] = await Promise.all([
		getCollection("subjects"),
		getPublishedPosts(),
	]);
	const ordered = subjects.toSorted((a, b) => a.data.order - b.data.order);
	const counts = countBySubject(
		posts,
		ordered.map((subject) => subject.id),
	);
	return ordered.map((subject, index) => ({
		id: subject.id,
		...subject.data,
		count: counts[index].count,
	}));
}

export async function getPostsBySubject(subjectId: string): Promise<Post[]> {
	return filterBySubject(await getPublishedPosts(), subjectId);
}
