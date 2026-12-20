---
number: 2
title: Infinite Scroll
description: Implementação de scroll infinito usando Intersection Observer API. Carregamento lazy de conteúdo com performance otimizada.
category: web-apis
difficulty: Intermediário
status: done
estimatedMinutes: 45
tags:
  - Intersection Observer
  - Performance
  - Async
concepts:
  - IntersectionObserver
  - rootMargin
  - async/await
  - aria-busy
  - Estados de carregamento
---

## O desafio

Construa uma lista com **scroll infinito**: ao chegar perto do fim, a próxima página é carregada sozinha. Nada de ouvir o evento `scroll` e calcular `scrollTop`; isso dispara dezenas de vezes por segundo e força o navegador a recalcular layout. A ferramenta certa é o `IntersectionObserver`, que avisa só quando um elemento entra ou sai da tela.

A parte interessante não é o caminho feliz. É o que acontece quando a requisição demora, falha ou os dados acabam.

## Requisitos

1. **Sentinela.** Um elemento vazio no fim da lista é observado com `IntersectionObserver`. Quando ele aparece, a próxima página é carregada.
2. **Antecipar.** Carregue um pouco **antes** do usuário chegar ao fim, usando `rootMargin`.
3. **Sem duplicar.** Se a sentinela ficar visível enquanto uma página ainda carrega, não dispare outra requisição. Nenhum item pode aparecer duas vezes.
4. **Carregando.** Mostre um indicador durante a requisição e marque a lista com `aria-busy="true"`.
5. **Erro com retentativa.** Se a requisição falhar, mostre a mensagem e um botão "Tentar de novo". A página não pode ser pulada nem repetida.
6. **Fim.** Quando não houver mais páginas, pare de observar e mostre "Você chegou ao fim".
7. **Tela alta.** Se a primeira página não preencher a tela, as seguintes continuam sendo carregadas até haver rolagem.

## Ponto de partida

```html
<ul id="feed" aria-busy="false"></ul>
<div id="sentinel"></div>
<p id="status" role="status"></p>
```

```css
#feed {
  padding: 0;
  list-style: none;
}

#feed li {
  padding: 1rem;
  border-bottom: 1px solid #ddd;
}
```

```js
const PAGE_SIZE = 10;
const TOTAL_PAGES = 5;

// Simula uma API: demora um pouco e falha na primeira vez que a página 3 é pedida.
let failedOnce = false;
const fetchPage = (page) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (page === 3 && !failedOnce) {
        failedOnce = true;
        reject(new Error("Falha de rede"));
        return;
      }
      const items = Array.from({ length: PAGE_SIZE }, (_, index) => ({
        id: (page - 1) * PAGE_SIZE + index + 1,
        title: `Item ${(page - 1) * PAGE_SIZE + index + 1}`,
      }));
      resolve({ items, hasMore: page < TOTAL_PAGES });
    }, 700);
  });

const feed = document.querySelector("#feed");
const sentinel = document.querySelector("#sentinel");
const status = document.querySelector("#status");

// TODO: criar o IntersectionObserver e observar a sentinela
// TODO: carregar a próxima página sem duplicar requisições
// TODO: tratar loading, erro com retentativa e fim da lista
```

## Dicas

- O callback do observer recebe uma lista de `entries`. Cada uma tem `isIntersecting`; carregue só quando for `true`.
- `new IntersectionObserver(callback, { rootMargin: "200px" })` considera a sentinela visível 200px antes de ela entrar de fato na tela.
- Uma variável `loading` (booleana) evita requisições em paralelo. Lembre de zerá-la em um `finally`, senão um erro trava a lista para sempre.
- O observer só dispara quando a interseção **muda**. Se a sentinela continua visível depois de carregar uma página (tela alta), nada novo acontece. Chamar `observer.unobserve(sentinel)` e `observer.observe(sentinel)` de novo força uma nova checagem.
- Guarde o número da próxima página em uma variável e só incremente depois do sucesso. Assim a retentativa pede a mesma página.
- Monte os itens com `document.createDocumentFragment()` e anexe de uma vez, para um único reflow.

## Como saber se terminou

- Role a lista: novas páginas aparecem antes de você bater no fim, e os itens vão de 1 até 50 sem repetição.
- Role bem rápido: o indicador aparece e não há requisições duplicadas (confira os números dos itens).
- Na página 3 aparece a mensagem de erro. Clique em "Tentar de novo": os itens 21 a 30 aparecem, sem pular nenhum.
- Depois da página 5, aparece "Você chegou ao fim" e a lista para de carregar.
- Aumente o zoom-out do navegador (ou use uma janela bem alta): a lista se preenche sozinha até haver rolagem.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. O ponto de partida já traz o `fetchPage`; o resto muda:

```js
const feed = document.querySelector("#feed");
const sentinel = document.querySelector("#sentinel");
const status = document.querySelector("#status");

let nextPage = 1;
let loading = false;
let done = false;

const renderItems = (items) => {
  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item.title;
    fragment.append(li);
  }
  feed.append(fragment);
};

const setLoading = (value) => {
  loading = value;
  feed.setAttribute("aria-busy", String(value));
  status.textContent = value ? "Carregando…" : "";
};

const showError = () => {
  status.textContent = "";
  const message = document.createElement("span");
  message.textContent = "Não foi possível carregar. ";

  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Tentar de novo";
  retry.addEventListener("click", () => {
    status.textContent = "";
    loadMore();
  });

  status.append(message, retry);
};

const loadMore = async () => {
  if (loading || done) return;
  setLoading(true);

  try {
    const { items, hasMore } = await fetchPage(nextPage);
    renderItems(items);
    nextPage += 1; // só avança depois do sucesso: a retentativa pede a mesma página

    if (!hasMore) {
      done = true;
      observer.disconnect();
      status.textContent = "Você chegou ao fim";
      return;
    }
  } catch {
    setLoading(false);
    showError();
    return;
  }

  setLoading(false);

  // Se a sentinela continua visível (tela alta), o observer não avisa de novo:
  // reobservar força uma nova checagem.
  observer.unobserve(sentinel);
  observer.observe(sentinel);
};

const observer = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting)) loadMore();
  },
  { rootMargin: "200px" },
);

observer.observe(sentinel);
```

**Por que assim:** `loading` garante uma requisição por vez mesmo quando o observer dispara várias vezes, e `nextPage` só anda quando a página realmente chegou, então erro e retentativa não pulam nem repetem nada. Depois de um erro o observer **não** é reobservado de propósito: se fosse, a sentinela visível dispararia nova requisição em loop, e a decisão de tentar de novo fica com o usuário.

</details>
