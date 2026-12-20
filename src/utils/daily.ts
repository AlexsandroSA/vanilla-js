const MS_PER_DAY = 86_400_000;

/** Whole days since the Unix epoch, in UTC, so the pick is the same everywhere. */
export const dayNumber = (date: Date): number =>
	Math.floor(date.valueOf() / MS_PER_DAY);

/** Rotates through `items` one per day. Returns undefined for an empty list. */
export const pickDaily = <T>(items: readonly T[], date: Date): T | undefined =>
	items.length === 0 ? undefined : items[dayNumber(date) % items.length];
