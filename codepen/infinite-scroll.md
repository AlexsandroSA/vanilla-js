# CodePen: Infinite Scroll (Desafio #002)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/infinite-scroll/
- Título sugerido do pen: `Infinite Scroll · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #002</span>
  </header>

  <h1 class="pen-title">Infinite Scroll</h1>
  <p class="lead">
    Carregue mais itens ao chegar perto do fim da lista, com
    IntersectionObserver. Sem bibliotecas, só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/infinite-scroll/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <section class="challenge">
    <ul id="feed" aria-busy="false"></ul>
    <div id="sentinel"></div>
    <p id="status" role="status"></p>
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
  padding-bottom: 0;
}
#feed {
  max-height: 22rem;
  margin: 0;
  overflow-y: auto;
  border: 1px solid var(--line);
}
#feed li {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--line);
}
#status {
  min-height: 2.5rem;
  margin: 0;
  padding: 0.75rem 0;
  color: var(--muted);
  font-size: 0.85rem;
}
button {
  padding: 0.3rem 0.75rem;
  background: var(--accent);
  border: 0;
  color: var(--accent-fg);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

## JS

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

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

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

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
