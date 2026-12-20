import { file, glob } from "astro/loaders";
import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";

const blog = defineCollection({
	loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
	schema: ({ image }) =>
		z.object({
			isDraft: z.boolean().default(false),
			title: z.string().min(1),
			description: z.string().min(1),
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
		/** One line, shown on the card in /projetos. */
		description: z.string().min(1),
		/** Opening paragraph of the category page. */
		intro: z.string().min(1),
		topics: z.array(z.string().min(1)).min(1),
	}),
});

const projects = defineCollection({
	loader: file("./src/content/projects.json"),
	schema: z.object({
		/** Stable challenge number, shown as #001. */
		number: z.number().int().positive(),
		category: reference("categories"),
		title: z.string().min(1),
		description: z.string().min(1),
		tags: z.array(z.string()),
		difficulty: z.enum(["Iniciante", "Intermediário", "Avançado"]),
		status: z.enum(["soon", "wip", "done"]),
		url: z.url().optional(),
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
		/** The projects entry this challenge page belongs to. */
		project: reference("projects"),
		estimatedMinutes: z.number().int().positive(),
		concepts: z.array(z.string().min(1)).default([]),
	}),
});

export const collections = {
	blog,
	projects,
	features,
	oneliners,
	challenges,
	categories,
};
