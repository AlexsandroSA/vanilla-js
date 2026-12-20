# CodePen: {{TÍTULO}} (Desafio #{{NNN}})

Template base para os pens dos desafios. Copie este arquivo para `codepen/<slug-do-desafio>.md`, troque os marcadores `{{...}}` e preencha as partes marcadas com `DESAFIO`.

## Como usar

1. Copie este arquivo para `codepen/<slug>.md` (o slug é o nome do arquivo em `src/content/challenges/`).
2. Substitua os marcadores:

   | Marcador            | Exemplo                                  |
   | ------------------- | ---------------------------------------- |
   | `{{TÍTULO}}`        | `Form Validator`                         |
   | `{{NNN}}`           | `005` (número do desafio, com 3 dígitos) |
   | `{{SLUG}}`          | `form-validator`                         |
   | `{{RESUMO}}`        | Uma ou duas frases sobre o que fazer     |
   | `{{TÍTULO}}` no pen | `Form Validator · vanilla-js`            |

3. Substitua o bloco `DESAFIO` do HTML, os `TODO` do JS e o CSS marcado como `DESAFIO`. O restante (marca, cartão, link) não muda.
4. Rode `npx prettier --write codepen/<slug>.md`.

Este arquivo fica fora de `src/content/` de propósito: a coleção de desafios lê todos os `.md` de lá e quebraria o build.

---

- Página do desafio: https://www.vanilla-js.com.br/desafios/{{SLUG}}/
- Título sugerido do pen: `{{TÍTULO}} · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #{{NNN}}</span>
  </header>

  <h1>{{TÍTULO}}</h1>
  <p class="lead">{{RESUMO}} Sem bibliotecas, só JavaScript puro.</p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/{{SLUG}}/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <!-- DESAFIO: ponto de partida do exercício vai aqui -->
  <section class="challenge">
    <p>Comece por aqui.</p>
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
```

## JS

```js
// DESAFIO: selecione os elementos do ponto de partida
// const el = document.querySelector("...");

// TODO: 1) ...
// TODO: 2) ...
// TODO: 3) ...
```

## Solução de referência (JS)

Ao publicar o desafio, copie aqui o JS da solução de `src/content/challenges/<slug>.md` para guardá-la junto do pen. **Não cole no pen público**: ele leva só o ponto de partida.

```js
// DESAFIO: solução de referência
```

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Se o desafio exigir código antes da primeira pintura (como o tema escuro), cole-o em **Settings → HTML → Stuff for `<head>`**.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.

## Checklist antes de publicar

- [ ] Número, título e slug conferem com o frontmatter de `src/content/challenges/<slug>.md`.
- [ ] O link do desafio abre a página certa.
- [ ] Os `TODO` do JS espelham os requisitos da página do desafio.
- [ ] O pen não traz a solução, só o ponto de partida.
- [ ] O texto está legível e sem erros no tema escuro do pen.
