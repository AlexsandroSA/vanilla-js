/**
 * Daily one-liner card: "Revelar saída" toggles the answer and "Executar"
 * replays it line by line in a fake console.
 *
 * The output is text stored in the content collection. Code is never
 * evaluated (the CSP forbids it, and it must stay that way).
 */

const LINE_DELAY_MS = 450;
const timers = new WeakMap<HTMLElement, number[]>();

const prefersReducedMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clearTimers = (panel: HTMLElement) => {
	timers.get(panel)?.forEach(window.clearTimeout);
	timers.delete(panel);
};

const setRevealed = (root: HTMLElement, revealed: boolean) => {
	const panel = root.querySelector<HTMLElement>("[data-oneliner-panel]");
	const toggle = root.querySelector<HTMLButtonElement>(
		"[data-oneliner-toggle]",
	);
	if (!panel || !toggle) return;

	panel.hidden = !revealed;
	toggle.setAttribute("aria-expanded", String(revealed));
	toggle.textContent = revealed ? "Ocultar saída" : "Revelar saída";
};

const run = (root: HTMLElement) => {
	const panel = root.querySelector<HTMLElement>("[data-oneliner-panel]");
	const log = root.querySelector<HTMLElement>("[data-oneliner-log]");
	const button = root.querySelector<HTMLButtonElement>("[data-oneliner-run]");
	if (!panel || !log || !button) return;

	const lines = JSON.parse(root.dataset.output ?? "[]") as string[];

	clearTimers(panel);
	log.replaceChildren();
	setRevealed(root, true);
	button.disabled = true;

	const print = (line: string) => {
		const item = document.createElement("li");
		item.textContent = line;
		log.append(item);
	};

	if (prefersReducedMotion()) {
		lines.forEach(print);
		button.disabled = false;
		return;
	}

	const ids = lines.map((line, index) =>
		window.setTimeout(
			() => {
				if (!root.isConnected) return;
				print(line);
				if (index === lines.length - 1) button.disabled = false;
			},
			(index + 1) * LINE_DELAY_MS,
		),
	);
	timers.set(panel, ids);
};

// Delegated once: survives ClientRouter page swaps without duplicate listeners.
document.addEventListener("click", (event) => {
	const target = event.target as HTMLElement | null;
	const root = target?.closest<HTMLElement>("[data-oneliner]");
	if (!root || !target) return;

	if (target.closest("[data-oneliner-run]")) {
		run(root);
	} else if (target.closest("[data-oneliner-toggle]")) {
		const panel = root.querySelector<HTMLElement>("[data-oneliner-panel]");
		setRevealed(root, Boolean(panel?.hidden));
	}
});

export {};
