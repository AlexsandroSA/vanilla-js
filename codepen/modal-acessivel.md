# CodePen: Modal Acessível (Desafio #001)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/modal-acessivel/
- Título sugerido do pen: `Modal Acessível · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #001</span>
  </header>

  <h1 class="pen-title">Modal Acessível</h1>
  <p class="lead">
    Abra o modal, prenda o foco dentro dele e devolva o foco ao fechar. Sem
    bibliotecas, só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/modal-acessivel/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <section class="challenge">
    <div id="app">
      <h1>Minha página</h1>
      <p>Conteúdo da página, com um <a href="#">link</a> qualquer.</p>
      <button id="open-modal" type="button">Abrir modal</button>
    </div>

    <div class="overlay" id="overlay" hidden>
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-desc"
      >
        <h2 id="modal-title">Excluir projeto?</h2>
        <p id="modal-desc">Essa ação não pode ser desfeita.</p>
        <input type="text" placeholder="Digite o nome para confirmar" />
        <div class="actions">
          <button type="button" data-close>Cancelar</button>
          <button type="button" data-close>Excluir</button>
        </div>
      </div>
    </div>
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
  width: min(100%, 30rem);
}
#app {
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}
#app h1 {
  display: none;
}
a {
  color: var(--accent);
}
button {
  padding: 0.55rem 1rem;
  background: var(--accent);
  border: 0;
  color: var(--accent-fg);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
button[data-close]:first-child {
  background: transparent;
  border: 1px solid var(--line);
  color: var(--fg);
}
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.overlay {
  background: rgb(0 0 0 / 0.7);
  z-index: 10;
}
.modal {
  background: var(--surface);
  color: var(--fg);
  border: 1px solid var(--line);
}
.modal h2 {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
}
.modal p {
  margin: 0 0 1rem;
  color: var(--muted);
  font-size: 0.875rem;
}
.modal input {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.6rem 0.75rem;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--fg);
  font: inherit;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}
```

## JS

```js
const app = document.querySelector("#app");
const overlay = document.querySelector("#overlay");
const openButton = document.querySelector("#open-modal");

// TODO: abrir (mostrar, inert no fundo, travar rolagem, focar dentro)
// TODO: fechar (esconder, liberar o fundo, devolver o foco)
// TODO: Esc fecha, clique no fundo fecha, clique na caixa não
// TODO: prender o Tab dentro do modal
```

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

```js
const app = document.querySelector("#app");
const overlay = document.querySelector("#overlay");
const openButton = document.querySelector("#open-modal");

const FOCUSABLE = [
  "button:not([disabled])",
  "[href]",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

let trigger = null;
let previousOverflow = "";

const getFocusable = () => [...overlay.querySelectorAll(FOCUSABLE)];

const open = () => {
  trigger = document.activeElement;
  previousOverflow = document.body.style.overflow;

  overlay.hidden = false;
  app.inert = true;
  document.body.style.overflow = "hidden";
  getFocusable()[0]?.focus();
};

const close = () => {
  overlay.hidden = true;
  app.inert = false;
  document.body.style.overflow = previousOverflow;
  trigger?.focus();
  trigger = null;
};

openButton.addEventListener("click", open);

overlay.addEventListener("click", (event) => {
  // Fecha pelo fundo ou por qualquer botão marcado com data-close.
  if (event.target === overlay || event.target.closest("[data-close]")) {
    close();
  }
});

document.addEventListener("keydown", (event) => {
  if (overlay.hidden) return;

  if (event.key === "Escape") {
    close();
    return;
  }

  if (event.key !== "Tab") return;

  const items = getFocusable();
  const first = items[0];
  const last = items[items.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
```

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
