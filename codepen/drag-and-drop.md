# CodePen: Drag & Drop (Desafio #004)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/drag-and-drop/
- Título sugerido do pen: `Drag & Drop · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #004</span>
  </header>

  <h1 class="pen-title">Drag & Drop</h1>
  <p class="lead">
    Reordene cartões entre colunas arrastando, e também pelo teclado. Sem
    bibliotecas, só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/drag-and-drop/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <section class="challenge">
    <div class="board">
      <section class="column" data-column="todo" aria-labelledby="todo-title">
        <h2 id="todo-title">A fazer <span class="count"></span></h2>
        <ul class="cards">
          <li class="card" draggable="true" tabindex="0">Escrever testes</li>
          <li class="card" draggable="true" tabindex="0">Revisar PR</li>
          <li class="card" draggable="true" tabindex="0">Atualizar README</li>
        </ul>
      </section>

      <section class="column" data-column="doing" aria-labelledby="doing-title">
        <h2 id="doing-title">Fazendo <span class="count"></span></h2>
        <ul class="cards">
          <li class="card" draggable="true" tabindex="0">
            Corrigir bug do menu
          </li>
        </ul>
      </section>

      <section class="column" data-column="done" aria-labelledby="done-title">
        <h2 id="done-title">Feito <span class="count"></span></h2>
        <ul class="cards"></ul>
      </section>
    </div>

    <p id="live" class="sr-only" aria-live="polite"></p>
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
  width: min(100%, 52rem);
}
.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}
.column {
  background: var(--bg);
  border: 1px solid var(--line);
}
.column.over {
  border-color: var(--accent);
  outline: 2px dashed var(--accent);
  outline-offset: -2px;
}
.column h2 {
  margin: 0;
  padding: 0.6rem 0.75rem;
  border-bottom: 1px solid var(--line);
  font-size: 0.85rem;
}
.count {
  color: var(--muted);
  font-weight: 400;
}
.cards {
  min-height: 5rem;
  margin: 0;
  padding: 0.5rem;
  list-style: none;
}
.cards .card {
  width: auto;
  margin-bottom: 0.5rem;
  padding: 0.6rem 0.75rem;
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--fg);
  font-size: 0.85rem;
  cursor: grab;
}
.cards .card:focus-visible {
  outline: 2px solid var(--accent);
}
.cards .card.dragging {
  opacity: 0.4;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
@media (max-width: 40rem) {
  .board {
    grid-template-columns: 1fr;
  }
}
```

## JS

```js
const columns = document.querySelectorAll(".column");
const live = document.querySelector("#live");

// TODO: dragstart / dragend nos cartões (classe .dragging)
// TODO: dragover nas listas (preventDefault) e descobrir onde inserir
// TODO: dragenter / dragleave / drop para o destaque da coluna
// TODO: atualizar os contadores
// TODO: Alt + setas para mover pelo teclado
// TODO: anunciar cada movimento em #live
```

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

```js
const columns = document.querySelectorAll(".column");
const live = document.querySelector("#live");

let dragged = null;

const getColumnName = (column) =>
  column.querySelector("h2").firstChild.textContent.trim();

const updateCounts = () => {
  for (const column of columns) {
    const total = column.querySelectorAll(".card").length;
    column.querySelector(".count").textContent = `(${total})`;
  }
};

const announce = (card) => {
  const column = card.closest(".column");
  const cards = [...column.querySelectorAll(".card")];
  const position = cards.indexOf(card) + 1;
  live.textContent = `${card.textContent} movido para ${getColumnName(column)}, posição ${position} de ${cards.length}`;
};

// Primeiro cartão cujo meio está abaixo do cursor: é antes dele que se insere.
const getCardAfter = (list, y) =>
  [...list.querySelectorAll(".card:not(.dragging)")].find((card) => {
    const box = card.getBoundingClientRect();
    return y < box.top + box.height / 2;
  }) ?? null;

for (const column of columns) {
  const list = column.querySelector(".cards");

  column.addEventListener("dragstart", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;
    dragged = card;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", card.textContent);
    // Adia a classe: aplicá-la já faria o navegador fotografar o cartão "apagado".
    requestAnimationFrame(() => card.classList.add("dragging"));
  });

  column.addEventListener("dragend", () => {
    dragged?.classList.remove("dragging");
    for (const other of columns) other.classList.remove("over");
    dragged = null;
  });

  column.addEventListener("dragenter", (event) => {
    if (dragged) column.classList.add("over");
  });

  column.addEventListener("dragover", (event) => {
    if (!dragged) return;
    event.preventDefault(); // sem isso o drop não é permitido
    event.dataTransfer.dropEffect = "move";

    const after = getCardAfter(list, event.clientY);
    if (after) list.insertBefore(dragged, after);
    else list.append(dragged);
  });

  column.addEventListener("dragleave", (event) => {
    if (!column.contains(event.relatedTarget)) column.classList.remove("over");
  });

  column.addEventListener("drop", (event) => {
    event.preventDefault();
    column.classList.remove("over");
    if (!dragged) return;
    updateCounts();
    announce(dragged);
  });
}

// Alternativa por teclado: Alt + setas.
document.addEventListener("keydown", (event) => {
  const card = event.target.closest?.(".card");
  if (!card || !event.altKey) return;

  const column = card.closest(".column");
  const list = column.querySelector(".cards");
  const all = [...columns];
  let moved = false;

  if (event.key === "ArrowUp" && card.previousElementSibling) {
    card.previousElementSibling.before(card);
    moved = true;
  } else if (event.key === "ArrowDown" && card.nextElementSibling) {
    card.nextElementSibling.after(card);
    moved = true;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    const step = event.key === "ArrowLeft" ? -1 : 1;
    const target = all[all.indexOf(column) + step];
    if (target) {
      target.querySelector(".cards").append(card);
      moved = true;
    }
  }

  if (!moved) return;
  event.preventDefault();
  card.focus();
  updateCounts();
  announce(card);
});

updateCounts();
```

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
