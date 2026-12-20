/**
 * Turns any text into a URL-friendly slug:
 * strips accents, lowercases, removes symbols and joins words with "-".
 */
export const slugify = (...args: string[]): string => {
	const value = args.join(" ");

	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9 ]/g, "")
		.replace(/\s+/g, "-");
};
