# Modelo de post

Crie um arquivo em `src/content/blog/<slug>.md`. O nome do arquivo vira a URL: `/blog/<slug>/`.
A imagem de capa fica em `src/assets/posts/<slug>.webp` (recomendado: 1200×630 ou maior, WebP).

Todos os campos abaixo são validados em `src/content.config.ts`. O build falha se algo obrigatório estiver faltando.

```md
---
isDraft: true # opcional (padrão: false). Rascunhos só aparecem em `npm run dev`.
title: "Título do post" # obrigatório
description: "Resumo em 1–2 frases. Usado em SEO, RSS e redes sociais." # obrigatório
subject: navegador # obrigatório: id de um assunto em src/content/subjects.json
tags: ["JavaScript", "DOM"] # use a mesma grafia das tags existentes
pubDate: 2026-01-31 # obrigatório (AAAA-MM-DD)
updatedDate: 2026-02-15 # opcional
image:
  src: "../../assets/posts/<slug>.webp" # obrigatório, caminho relativo ao .md
  alt: "Descrição do que aparece na imagem" # obrigatório
---

Conteúdo em Markdown…
```

## Dicas

- **Assunto:** cada post pertence a um só assunto (`linguagem-javascript`, `algoritmos`, `navegador`, `web-apis`, `utilitarios`). Ele define a página `/blog/assunto/<id>/`. Para criar um assunto novo, adicione uma entrada em `src/content/subjects.json`.
- **Tags:** maiúsculas/acentos não criam tags novas (`Javascript` = `JavaScript`), mas mantenha a grafia consistente.
- **Links internos:** use barra no final, por exemplo `/blog/o-que-e-vanilla-js/`.
- **Vídeos do YouTube:** use `https://www.youtube-nocookie.com/embed/<id>`, com `loading="lazy"` e um `title` descritivo.
- **Tempo de leitura** e **data** são calculados e exibidos automaticamente.
