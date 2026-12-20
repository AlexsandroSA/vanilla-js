# CodePen: Dark Mode Toggle (Desafio #006)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/dark-mode-toggle/
- Título sugerido do pen: `Dark Mode Toggle · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #006</span>
  </header>

  <h1>Dark Mode Toggle</h1>
  <p class="lead">
    Faça este botão alternar entre tema claro e escuro, lembrando a escolha e
    respeitando o sistema. Sem bibliotecas, só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/dark-mode-toggle/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <button id="theme-toggle" class="toggle" type="button" aria-pressed="false">
    Tema escuro
  </button>

  <section class="sample">
    <h2>Olá, mundo</h2>
    <p>Este texto precisa ser legível nos dois temas.</p>
  </section>
</main>
```

## CSS

```css
:root {
  --bg: #ffffff;
  --fg: #111111;
  --surface: #f4f4f4;
  --line: #dcdcdc;
  --muted: #5c5c5c;
  --accent: #f2d94e;
  --accent-fg: #161616;
}

/* TODO: defina as cores do tema escuro (e color-scheme: dark) */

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

/* Marca */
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
  display: inline-block;
  padding: 0 0.35rem;
  background: var(--accent);
  color: var(--accent-fg);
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
  color: var(--fg);
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

/* Desafio */
.toggle {
  width: 100%;
  padding: 0.7rem;
  background: var(--accent);
  border: 0;
  color: var(--accent-fg);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.toggle:focus-visible {
  outline: 2px solid var(--fg);
  outline-offset: 2px;
}

.sample {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--line);
}

.sample h2 {
  margin: 0 0 0.25rem;
  font-size: 1.125rem;
}

.sample p {
  margin: 0;
}
```

## JS

```js
const toggle = document.querySelector("#theme-toggle");

// TODO: ler a preferência salva ou a do sistema
// TODO: aplicar o tema em <html> (data-theme) e atualizar aria-pressed
// TODO: alternar e salvar ao clicar (sem quebrar se localStorage estiver bloqueado)
// TODO: acompanhar mudanças do sistema e de outras abas
```

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

```js
const KEY = "theme";
const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const media = matchMedia("(prefers-color-scheme: dark)");

const readStored = () => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null; // armazenamento bloqueado
  }
};

const store = (theme) => {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // sem persistência, mas o toggle continua funcionando
  }
};

const systemTheme = () => (media.matches ? "dark" : "light");

const apply = (theme) => {
  root.dataset.theme = theme;
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
};

apply(readStored() ?? systemTheme());

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  apply(next);
  store(next);
});

// Só acompanha o sistema enquanto o usuário não escolheu nada.
media.addEventListener("change", () => {
  if (!readStored()) apply(systemTheme());
});

// Dispara apenas nas outras abas.
addEventListener("storage", (event) => {
  if (event.key === KEY) apply(readStored() ?? systemTheme());
});
```

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Para o requisito "sem flash", o script que aplica o tema precisa rodar antes da primeira pintura. No CodePen, cole esse script em **Settings → HTML → Stuff for `<head>`**.
- O pen roda dentro de um `<iframe>`, então o `localStorage` e o evento `storage` valem para o domínio do CodePen. Para testar a sincronização entre abas, abra o pen em **Debug View** ou **Full Page View** em duas abas.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
