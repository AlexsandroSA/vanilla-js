import rss from "@astrojs/rss";
import type { APIContext } from "astro";

import { SITE } from "@/consts";
import { getPublishedPosts } from "@/utils/collections";

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();

	return rss({
		title: SITE.TITLE,
		description: SITE.DESCRIPTION,
		site: context.site ?? "",
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
		customData: `<language>${SITE.LANGUAGE}</language>`,
	});
}
