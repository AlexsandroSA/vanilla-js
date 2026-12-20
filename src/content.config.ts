import { file, glob } from "astro/loaders";
import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";

const subjects = defineCollection({
	loader: file("./src/content/subjects.json"),
	schema: z.object({
		/** Display order; the file loader would otherwise sort by id. */
		order: z.number().int().positive(),
		title: z.string().min(1),
		/** One line, shown on the subject card. */
		description: z.string().min(1),
		/** Opening paragraph of the subject page. */
		intro: z.string().min(1),
	}),
});

const blog = defineCollection({
	loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
	schema: ({ image }) =>
		z.object({
			isDraft: z.boolean().default(false),
			title: z.string().min(1),
			description: z.string().min(1),
			/** The one subject the post belongs to; tags stay free-form. */
			subject: reference("subjects"),
			tags: z.array(z.string().min(1)).default([]),
			image: z.object({
				src: image(),
				alt: z.string().min(1),
			}),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
		}),
});

const categories = defineCollection({
	loader: file("./src/content/categories.json"),
	schema: z.object({
		/** Display order; the file loader would otherwise sort by id. */
		order: z.number().int().positive(),
		title: z.string().min(1),
		/** One line, shown on the card in /desafios. */
		description: z.string().min(1),
		/** Opening paragraph of the category page. */
		intro: z.string().min(1),
		topics: z.array(z.string().min(1)).min(1),
	}),
});

const features = defineCollection({
	loader: file("./src/content/features.json"),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		icon: z.string().min(1),
	}),
});

const oneliners = defineCollection({
	loader: file("./src/content/oneliners.json"),
	schema: z.object({
		number: z.number().int().positive(),
		/** Snippet shown in the card; one console.log per line. */
		code: z.string().min(1),
		/** Expected output, one entry per console.log. Never executed. */
		output: z.array(z.string()).min(1),
	}),
});

const challenges = defineCollection({
	loader: glob({ base: "./src/content/challenges", pattern: "**/*.md" }),
	schema: z.object({
		/** Stable challenge number, shown as #001. */
		number: z.number().int().positive(),
		title: z.string().min(1),
		/** One or two sentences, shown on cards and in meta tags. */
		description: z.string().min(1),
		category: reference("categories"),
		difficulty: z.enum(["Iniciante", "Intermediário", "Avançado"]),
		/** Only "done" challenges have a page; the others are listed as upcoming. */
		status: z.enum(["soon", "wip", "done"]),
		estimatedMinutes: z.number().int().positive(),
		/** Short topic labels, shown on cards. */
		tags: z.array(z.string().min(1)).default([]),
		/** Finer-grained concepts the challenge exercises, shown on its page. */
		concepts: z.array(z.string().min(1)).default([]),
		/** Starter pen for the challenge, once it is published. */
		codepen: z.url().optional(),
	}),
});

export const collections = {
	blog,
	subjects,
	features,
	oneliners,
	challenges,
	categories,
};
