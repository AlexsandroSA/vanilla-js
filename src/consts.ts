export const SITE = {
	TITLE: "vanilla-js",
	DESCRIPTION:
		"Aventure-se no mundo do vanilla-js e descubra a verdadeira essência da linguagem que move a web.",
	LANGUAGE: "pt-BR",
	LOCALE: "pt_BR",
	DEFAULT_OG_IMAGE: "/assets/og/default.png",
	/** Google Analytics measurement ID. Override with PUBLIC_GA_ID; set it to an empty string to disable analytics. */
	GA_ID: import.meta.env.PUBLIC_GA_ID ?? "G-S7RJ4JL8EC",
	POSTS_PER_PAGE: 10,
} as const;

export const AUTHOR = {
	NAME: "Alexsandro Silva Alves",
	BIO: "Desenvolvedor apaixonado por JavaScript puro e tecnologias web.",
	GITHUB: "https://github.com/AlexsandroSA",
	WEBSITE: "https://alexsandro-sa.com.br",
} as const;

export const REPOSITORY = "https://github.com/AlexsandroSA/vanilla-js";
