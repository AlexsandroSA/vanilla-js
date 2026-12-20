---
number: 1
title: Modal Acessível
description: Um componente de modal completo com trap focus, navegação por teclado e suporte a leitores de tela. Zero dependências.
category: componentes-ui
difficulty: Intermediário
status: done
estimatedMinutes: 60
tags:
  - DOM
  - Acessibilidade
  - Eventos
concepts:
  - role=dialog
  - aria-modal
  - inert
  - Gerenciamento de foco
  - Eventos de teclado
---

## O desafio

Construa um **modal acessível** do zero, sem bibliotecas e sem o elemento `<dialog>`. Um modal que só aparece e some é fácil. O difícil é o que acontece com o foco: quem usa teclado ou leitor de tela precisa entrar no modal, ficar preso nele enquanto estiver aberto e voltar exatamente para onde estava ao fechar.

O objetivo é entender o que o navegador faz por você quando usa `<dialog>`, para saber o que está faltando quando ele não basta.

## Requisitos

1. **Semântica.** O modal tem `role="dialog"`, `aria-modal="true"` e é nomeado por `aria-labelledby` (título) e descrito por `aria-describedby` (texto).
2. **Abrir e fechar.** Um botão abre o modal. Ele fecha pelo botão "Fechar", pela tecla `Esc` e ao clicar no fundo escurecido, mas **não** ao clicar dentro da caixa.
3. **Foco ao abrir.** O foco vai para dentro do modal (no primeiro elemento focável).
4. **Foco preso.** `Tab` no último elemento volta para o primeiro, e `Shift+Tab` no primeiro vai para o último.
5. **Foco ao fechar.** O foco volta para o botão que abriu o modal.
6. **Fundo inerte.** Enquanto o modal está aberto, o resto da página não recebe foco nem cliques, e o leitor de tela não a enxerga (use `inert`).
7. **Sem rolagem.** A página atrás do modal não rola enquanto ele está aberto.

## Ponto de partida

```html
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
```

```css
.overlay {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 0.6);
}

.overlay[hidden] {
  display: none;
}

.modal {
  width: min(90vw, 24rem);
  padding: 1.5rem;
  background: #fff;
  color: #111;
}
```

```js
const app = document.querySelector("#app");
const overlay = document.querySelector("#overlay");
const openButton = document.querySelector("#open-modal");

// TODO: abrir (mostrar, inert no fundo, travar rolagem, focar dentro)
// TODO: fechar (esconder, liberar o fundo, devolver o foco)
// TODO: Esc fecha, clique no fundo fecha, clique na caixa não
// TODO: prender o Tab dentro do modal
```

## Dicas

- O atributo `hidden` tira o elemento da árvore de acessibilidade e do foco. Alternar `overlay.hidden` já resolve a visibilidade.
- `inert` é um atributo booleano: `app.inert = true` desliga foco, cliques e leitura por tecnologia assistiva em toda a subárvore. Por isso o modal precisa ser **irmão** de `#app`, e não filho.
- Guarde `document.activeElement` **antes** de mover o foco, senão você perde para onde voltar.
- Para achar o que é focável, use um seletor como `button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])`.
- Mesmo com o fundo `inert`, o `Tab` no último elemento sai do documento e vai para a interface do navegador. Interceptar `keydown` e chamar `preventDefault()` é o que mantém o ciclo.
- `event.target === overlay` distingue clique no fundo de clique dentro da caixa, sem precisar de `stopPropagation`.
- Travar a rolagem é `document.body.style.overflow = "hidden"`; lembre de restaurar o valor ao fechar.

## Como saber se terminou

- Com o mouse, abra o modal e clique no fundo: ele fecha. Clique dentro da caixa: nada acontece.
- Só com o teclado, abra com `Enter`, aperte `Tab` várias vezes: o foco nunca sai do modal. Com `Shift+Tab` também.
- Aperte `Esc`: o modal fecha e o foco está de volta no botão "Abrir modal".
- Com o modal aberto, tente rolar a página e clicar no link de trás: nada responde.
- Com um leitor de tela, ao abrir ele anuncia "Excluir projeto?", o tipo "diálogo" e a descrição.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. O JavaScript é a única parte que muda em relação ao ponto de partida:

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

**Por que assim:** `inert` no `#app` resolve três requisitos de uma vez (foco, cliques e leitor de tela), mas não impede que o `Tab` escape para fora da página. Por isso o laço manual de `keydown` continua necessário. Guardar o `trigger` na abertura é o que permite devolver o foco ao lugar certo, mesmo que o modal seja aberto por botões diferentes. Se você usar `<dialog>` com `showModal()`, o navegador faz tudo isso por você; vale conhecer o caminho manual para entender o que está acontecendo por baixo.

</details>
