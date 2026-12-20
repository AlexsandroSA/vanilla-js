---
number: 4
title: Drag & Drop
description: Sistema de arrastar e soltar nativo com reordenação de listas, múltiplas zonas de drop e feedback visual.
category: componentes-ui
difficulty: Intermediário
status: done
estimatedMinutes: 75
tags:
  - Drag API
  - DOM
  - UX
concepts:
  - Drag and Drop API
  - dataTransfer
  - dragover
  - aria-live
  - Alternativa por teclado
---

## O desafio

Construa um **quadro de tarefas** com três colunas (A fazer, Fazendo, Feito) em que os cartões podem ser arrastados para reordenar dentro de uma coluna ou para mudar de coluna. Use a API nativa de Drag and Drop do navegador, sem bibliotecas.

A API é famosa por ser esquisita: um evento que precisa de `preventDefault()` para funcionar, outro que dispara sem parar e um `dataTransfer` com regras próprias. Dominá-la é metade do trabalho. A outra metade é lembrar que arrastar exige mouse, então quem usa teclado precisa de um caminho equivalente.

## Requisitos

1. **Arrastável.** Cada cartão tem `draggable="true"`. Ao começar a arrastar, ele ganha uma aparência de "levantado" (por exemplo, opacidade menor).
2. **Várias zonas.** Os cartões podem ser soltos em qualquer uma das três colunas, inclusive em uma coluna vazia.
3. **Posição exata.** Soltar em uma coluna coloca o cartão **entre** os outros, na posição do cursor, e não só no fim.
4. **Feedback.** A coluna sobre a qual o cartão está passando fica destacada, e o destaque some ao sair ou soltar.
5. **Sem restos.** Ao terminar o arraste (mesmo cancelado com `Esc`), nenhuma classe de feedback fica para trás.
6. **Contadores.** Cada coluna mostra quantos cartões tem, sempre atualizado.
7. **Teclado.** Com um cartão focado, `Alt+↑`/`Alt+↓` o move dentro da coluna e `Alt+←`/`Alt+→` o move para a coluna vizinha. O foco permanece no cartão.
8. **Anúncio.** Cada movimento (por mouse ou teclado) é descrito em uma região `aria-live`, por exemplo: "Escrever testes movido para Feito, posição 2 de 3".

## Ponto de partida

```html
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
      <li class="card" draggable="true" tabindex="0">Corrigir bug do menu</li>
    </ul>
  </section>

  <section class="column" data-column="done" aria-labelledby="done-title">
    <h2 id="done-title">Feito <span class="count"></span></h2>
    <ul class="cards"></ul>
  </section>
</div>

<p id="live" class="sr-only" aria-live="polite"></p>
```

```css
.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.cards {
  min-height: 4rem;
  margin: 0;
  padding: 0.5rem;
  list-style: none;
}

.card {
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  background: #fff;
  color: #111;
  cursor: grab;
}

.card.dragging {
  opacity: 0.4;
}

.column.over {
  outline: 2px dashed currentColor;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
```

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

## Dicas

- Sem `event.preventDefault()` no `dragover`, o navegador não permite soltar ali, e o `drop` nunca dispara. É o erro número um dessa API.
- No `dragstart`, guarde o cartão em uma variável (`dragged`). Ler de `dataTransfer` durante o `dragover` não funciona: por segurança, o navegador só libera os dados no `drop`. Ainda assim, chame `event.dataTransfer.setData("text/plain", ...)`, porque o Firefox só inicia o arraste se houver algum dado.
- Para achar a posição, percorra os cartões da lista (menos o que está sendo arrastado) e escolha o primeiro cuja metade vertical fica **abaixo** do cursor: `event.clientY < box.top + box.height / 2`. Insira antes dele; se não houver, insira no fim com `append`.
- `dragleave` dispara também ao passar por filhos da coluna. Compare `event.relatedTarget` com `column.contains(...)` antes de tirar o destaque.
- `dragend` dispara no cartão de origem sempre que o arraste termina (solto ou cancelado), então é o lugar certo para limpar classes.
- Mover um elemento existente com `insertBefore` ou `append` o **desloca**, sem precisar removê-lo antes. Isso preserva o foco do cartão.
- `aria-live="polite"` anuncia a mudança de texto da região. Escreva a frase pronta, sem precisar de foco.

## Como saber se terminou

- Arraste "Revisar PR" para cima de "Escrever testes": ele passa a ser o primeiro da coluna.
- Arraste um cartão para a coluna "Feito" (vazia): ele entra.
- Passe o cartão por cima de cada coluna: só a coluna sob o cursor fica destacada.
- Comece a arrastar e aperte `Esc`: nenhuma coluna fica destacada e o cartão volta ao normal.
- Os números ao lado dos títulos acompanham cada movimento.
- Sem usar o mouse, foque um cartão com `Tab` e use `Alt+→`: ele vai para a coluna seguinte e continua focado.
- Com um leitor de tela, cada movimento é falado sem você precisar procurá-lo.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. O JavaScript é a única parte que muda em relação ao ponto de partida:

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

**Por que assim:** os listeners ficam em cada coluna (delegação), então cartões novos funcionam sem código extra. Mover o cartão já no `dragover` dá o feedback de "abrir espaço" em tempo real e faz o `drop` só precisar fechar a conta (contadores e anúncio). O teclado reaproveita as mesmas peças (`updateCounts`, `announce`), e como `before`/`after`/`append` deslocam o mesmo nó, o foco não se perde. Uma limitação conhecida: em telas de toque a API nativa de arraste não funciona de forma confiável, e é por isso que a alternativa por botões ou teclado importa.

</details>
