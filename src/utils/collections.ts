import { getCollection, type CollectionEntry } from "astro:content";

import {
	collectTags,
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
