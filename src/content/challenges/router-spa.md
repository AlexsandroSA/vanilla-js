---
number: 3
title: Router SPA
description: Um router minimalista do lado do cliente usando History API. Navegação sem reload com suporte a parâmetros dinâmicos.
category: web-apis
difficulty: Avançado
status: done
estimatedMinutes: 75
tags:
  - History API
  - SPA
  - Routing
concepts:
  - History API
  - pushState
  - popstate
  - Expressões regulares
  - Delegação de eventos
---

## O desafio

Construa um **router do lado do cliente** com a History API. Em uma SPA, clicar em um link não recarrega a página: o JavaScript troca a URL, desenha a tela certa e mantém o botão voltar funcionando. É isso que bibliotecas de roteamento fazem por baixo, e dá para fazer o essencial em umas cinquenta linhas.

O desafio tem três partes: interceptar a navegação, casar a URL com uma rota (inclusive com parâmetros como `/usuarios/42`) e cuidar dos detalhes que fazem a SPA parecer uma página de verdade, como título, foco e link ativo.

## Requisitos

1. **Tabela de rotas.** Um objeto ou array associa caminhos a funções que devolvem o HTML da tela: `/`, `/sobre`, `/usuarios/:id`.
2. **Sem recarregar.** Cliques em links internos (`<a data-link>`) usam `history.pushState` e desenham a nova tela, sem requisição ao servidor.
3. **Voltar e avançar.** O evento `popstate` redesenha a tela correspondente à URL atual.
4. **Parâmetros.** `/usuarios/42` casa com `/usuarios/:id` e entrega `{ id: "42" }` para a tela.
5. **Página não encontrada.** Uma URL sem rota mostra uma tela 404, em vez de ficar em branco.
6. **Primeira carga.** Abrir a página já em `/sobre` desenha a tela certa.
7. **Detalhes de navegação.** Atualize `document.title`, marque o link atual com `aria-current="page"` e mova o foco para o `<h1>` da nova tela. Cliques com `Ctrl`/`Cmd`, botão do meio ou `target="_blank"` mantêm o comportamento normal do navegador.

## Ponto de partida

```html
<nav>
  <a href="/" data-link>Início</a>
  <a href="/sobre" data-link>Sobre</a>
  <a href="/usuarios/1" data-link>Usuário 1</a>
  <a href="/usuarios/42" data-link>Usuário 42</a>
  <a href="/nada-aqui" data-link>Link quebrado</a>
</nav>

<main id="view"></main>
```

```css
nav {
  display: flex;
  gap: 1rem;
}

nav a[aria-current="page"] {
  font-weight: 700;
  text-decoration: underline;
}

h1:focus {
  outline: none;
}
```

```js
const view = document.querySelector("#view");

// O router é relativo à URL em que a página foi aberta (útil em editores online).
const base = location.pathname.replace(/\/$/, "");

const routes = [
  {
    path: "/",
    title: "Início",
    render: () => `<h1 tabindex="-1">Início</h1><p>Bem-vindo!</p>`,
  },
  {
    path: "/sobre",
    title: "Sobre",
    render: () => `<h1 tabindex="-1">Sobre</h1><p>Um router em JS puro.</p>`,
  },
  {
    path: "/usuarios/:id",
    title: "Usuário",
    render: ({ id }) =>
      `<h1 tabindex="-1">Usuário ${id}</h1><p>Perfil do usuário ${id}.</p>`,
  },
];

const notFound = {
  title: "Não encontrada",
  render: () => `<h1 tabindex="-1">404</h1><p>Página não encontrada.</p>`,
};

// TODO: transformar "/usuarios/:id" em algo que case com "/usuarios/42"
// TODO: descobrir a rota (e os parâmetros) da URL atual
// TODO: desenhar a tela, atualizar título, link ativo e foco
// TODO: interceptar cliques nos links e usar pushState
// TODO: ouvir popstate e desenhar a primeira tela
```

## Dicas

- `history.pushState(state, "", url)` troca a URL **sem** recarregar e **sem** disparar `popstate`. Esse evento só vem do botão voltar/avançar, então depois do `pushState` você mesmo chama a função que desenha a tela.
- Para casar parâmetros, converta `/usuarios/:id` em uma expressão regular: `new RegExp("^/usuarios/([^/]+)$")`, guardando os nomes dos parâmetros na ordem.
- Como o router é relativo à `base`, tire a `base` do início de `location.pathname` antes de casar, e junte de novo ao navegar.
- Delegue: um único `click` no `document`, com `event.target.closest("a[data-link]")`, cobre também links criados depois.
- Antes de interceptar, ignore o clique se `event.defaultPrevented`, `event.button !== 0` ou alguma de `metaKey`, `ctrlKey`, `shiftKey`, `altKey` estiver ativa.
- `<h1 tabindex="-1">` pode receber foco por código sem entrar na ordem do `Tab`. É o que avisa o leitor de tela de que a "página" mudou.
- No CodePen, o preview fica numa URL própria. Para ver o endereço mudar de verdade, abra o pen no modo **Full Page** ou **Debug**.

## Como saber se terminou

- Clique em "Sobre": a tela muda, a barra de endereço mostra `/sobre` e a página não pisca nem recarrega.
- Clique em "Usuário 42" e depois em "Usuário 1": o título da tela acompanha o número.
- Use o botão voltar do navegador: a tela anterior reaparece. Depois avançar: a seguinte.
- Clique em "Link quebrado": aparece a tela 404 e nenhum link fica marcado como atual.
- Recarregue em `/sobre` (no modo Full Page): a tela "Sobre" aparece direto.
- `Ctrl`+clique em um link abre uma nova aba em vez de navegar dentro da página.
- Navegue só com o teclado: depois de cada troca, o foco está no título da nova tela.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. O JavaScript é a única parte que muda em relação ao ponto de partida (as rotas continuam as mesmas):

```js
const view = document.querySelector("#view");
const base = location.pathname.replace(/\/$/, "");

// ...routes e notFound iguais aos do ponto de partida...

// "/usuarios/:id" vira { regex: /^\/usuarios\/([^/]+)$/, keys: ["id"] }.
const compile = (path) => {
  const keys = [];
  const pattern = path
    .split("/")
    .map((segment) => {
      if (!segment.startsWith(":")) {
        return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      keys.push(segment.slice(1));
      return "([^/]+)";
    })
    .join("/");
  return { regex: new RegExp(`^${pattern}/?$`), keys };
};

const compiled = routes.map((route) => ({ route, ...compile(route.path) }));

const match = (pathname) => {
  for (const { route, regex, keys } of compiled) {
    const result = regex.exec(pathname);
    if (!result) continue;
    const params = Object.fromEntries(
      keys.map((key, index) => [key, decodeURIComponent(result[index + 1])]),
    );
    return { route, params };
  }
  return { route: notFound, params: {} };
};

const currentPath = () => location.pathname.slice(base.length) || "/";

const render = () => {
  const pathname = currentPath();
  const { route, params } = match(pathname);

  view.innerHTML = route.render(params);
  document.title = `${route.title} · Router SPA`;

  for (const link of document.querySelectorAll("a[data-link]")) {
    const href = new URL(link.href).pathname.slice(base.length) || "/";
    if (href === pathname) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  view.querySelector("h1")?.focus();
};

const navigate = (path) => {
  if (path === currentPath()) return;
  history.pushState({}, "", base + path);
  render();
};

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;

  const modified =
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || event.button !== 0 || modified) return;
  if (link.target === "_blank") return;

  const url = new URL(link.href);
  if (url.origin !== location.origin) return;

  event.preventDefault();
  navigate(url.pathname.slice(base.length) || "/");
});

window.addEventListener("popstate", render);

render();
```

**Por que assim:** `pushState` muda a URL mas não avisa ninguém, então `navigate` chama `render` explicitamente, enquanto `popstate` cobre voltar e avançar. Compilar as rotas uma vez, no início, evita remontar expressões regulares a cada clique. A delegação no `document` e os `return` antecipados para teclas modificadoras preservam o que o usuário espera de um link de verdade (abrir em nova aba, copiar endereço, e assim por diante).

</details>
