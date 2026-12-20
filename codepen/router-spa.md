# CodePen: Router SPA (Desafio #003)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/router-spa/
- Título sugerido do pen: `Router SPA · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #003</span>
  </header>

  <h1 class="pen-title">Router SPA</h1>
  <p class="lead">
    Troque de tela com a History API, sem recarregar a página. Sem bibliotecas,
    só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/router-spa/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <section class="challenge">
    <nav>
      <a href="/" data-link>Início</a>
      <a href="/sobre" data-link>Sobre</a>
      <a href="/usuarios/1" data-link>Usuário 1</a>
      <a href="/usuarios/42" data-link>Usuário 42</a>
      <a href="/nada-aqui" data-link>Link quebrado</a>
    </nav>

    <main id="view"></main>
  </section>
</main>
```

## CSS

```css
/* ===== Base (igual em todos os desafios) ===== */
:root {
  --bg: #161616;
  --surface: #202020;
  --line: #2a2a2a;
  --fg: #ececec;
  --muted: #9a9a9a;
  --accent: #f2d94e;
  --accent-fg: #161616;
  --danger: #ff6b5e;
  --ok: #6fdc8c;
  color-scheme: dark;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem 1rem;
  background: var(--bg);
  color: var(--fg);
  font:
    15px/1.6 ui-monospace,
    "SF Mono",
    Menlo,
    Consolas,
    monospace;
}

.card {
  width: min(100%, 28rem);
  padding: 1.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
}

.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  font-size: 0.8rem;
}

.brand a {
  color: var(--fg);
  font-weight: 700;
  text-decoration: none;
}

.brand-mark {
  color: var(--accent);
}

.tag {
  padding: 0.1rem 0.5rem;
  border: 1px solid var(--line);
  color: var(--muted);
}

h1 {
  margin: 0 0 0.5rem;
  font-size: 1.5rem;
}

.lead {
  margin: 0 0 0.75rem;
  color: var(--muted);
  font-size: 0.875rem;
}

.challenge-link {
  display: inline-block;
  margin-bottom: 1.75rem;
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;
}

.challenge-link:hover {
  text-decoration: underline;
}

/* ===== DESAFIO (estilos específicos deste exercício) ===== */
.challenge {
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.card {
  width: min(100%, 34rem);
}
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--line);
  font-size: 0.85rem;
}
nav a {
  color: var(--muted);
  text-decoration: none;
}
nav a:hover {
  color: var(--fg);
}
nav a[aria-current="page"] {
  color: var(--accent);
  font-weight: 700;
  text-decoration: underline;
}
#view h1 {
  font-size: 1.25rem;
}
h1:focus {
  outline: none;
}
```

## JS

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

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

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

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
