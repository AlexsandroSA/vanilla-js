# CodePen: Form Validator (Desafio #005)

Template inicial para o pen do desafio. Cole cada bloco no painel correspondente do CodePen.

- Página do desafio: https://www.vanilla-js.com.br/desafios/form-validator/
- Título sugerido do pen: `Form Validator · vanilla-js`

## HTML

```html
<main class="card">
  <header class="brand">
    <a href="https://www.vanilla-js.com.br/" target="_blank" rel="noopener">
      <span class="brand-mark">&gt;_</span> vanilla-js
    </a>
    <span class="tag">Desafio #005</span>
  </header>

  <h1>Form Validator</h1>
  <p class="lead">
    Valide este formulário em tempo real, com mensagens em português e
    acessíveis. Sem bibliotecas, só JavaScript puro.
  </p>
  <a
    class="challenge-link"
    href="https://www.vanilla-js.com.br/desafios/form-validator/"
    target="_blank"
    rel="noopener"
  >
    Ver requisitos do desafio →
  </a>

  <form id="signup" novalidate>
    <div class="field">
      <label for="name">Nome</label>
      <input id="name" name="name" required autocomplete="name" />
      <p class="error" id="name-error"></p>
    </div>

    <div class="field">
      <label for="email">E-mail</label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autocomplete="email"
      />
      <p class="error" id="email-error"></p>
    </div>

    <div class="field">
      <label for="username">Usuário</label>
      <input
        id="username"
        name="username"
        required
        pattern="[a-z0-9_]{3,16}"
        autocomplete="username"
      />
      <p class="error" id="username-error"></p>
    </div>

    <div class="field">
      <label for="password">Senha</label>
      <input
        id="password"
        name="password"
        type="password"
        required
        minlength="8"
        autocomplete="new-password"
      />
      <p class="error" id="password-error"></p>
    </div>

    <div class="field">
      <label for="confirm">Confirmar senha</label>
      <input
        id="confirm"
        name="confirm"
        type="password"
        required
        autocomplete="new-password"
      />
      <p class="error" id="confirm-error"></p>
    </div>

    <button type="submit">Criar conta</button>
    <p id="status" role="status"></p>
  </form>
</main>
```

## CSS

```css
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

/* Formulário */
.field {
  margin-bottom: 0.75rem;
}

label {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.8rem;
  font-weight: 700;
}

input {
  width: 100%;
  padding: 0.6rem 0.75rem;
  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--fg);
  font: inherit;
}

input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

input[aria-invalid="true"] {
  border-color: var(--danger);
}

.error {
  min-height: 1.25rem;
  margin: 0.25rem 0 0;
  color: var(--danger);
  font-size: 0.8rem;
}

button {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.7rem;
  background: var(--accent);
  border: 0;
  color: var(--accent-fg);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

button:hover {
  filter: brightness(1.1);
}

#status {
  min-height: 1.5rem;
  margin: 0.75rem 0 0;
  color: var(--ok);
  font-size: 0.875rem;
  text-align: center;
}
```

## JS

```js
const form = document.querySelector("#signup");
const status = document.querySelector("#status");

// TODO: mapear o ValidityState de cada campo para uma mensagem em português
// TODO: mostrar e limpar o erro (texto, aria-invalid, aria-describedby)
// TODO: validar no blur e, depois do primeiro erro, a cada tecla
// TODO: validar "confirmar senha" (e revalidar quando a senha mudar)
// TODO: no submit, mostrar todos os erros e focar o primeiro campo inválido
// TODO: sem erros, exibir "Conta criada com sucesso!" em #status
```

## Solução de referência (JS)

Cópia da solução da página do desafio, para guardar junto do pen. **Não cole no pen público**: ele deve levar só o ponto de partida.

```js
const form = document.querySelector("#signup");
const status = document.querySelector("#status");
const password = form.elements.password;
const confirm = form.elements.confirm;

// Campos que já mostraram erro (ou foram tocados) e agora revalidam a cada tecla.
const touched = new Set();

const messages = {
  name: { valueMissing: "Informe seu nome." },
  email: {
    valueMissing: "Informe seu e-mail.",
    typeMismatch: "Digite um e-mail válido, como nome@exemplo.com.",
  },
  username: {
    valueMissing: "Escolha um nome de usuário.",
    patternMismatch:
      "Use de 3 a 16 caracteres: letras minúsculas, números e _.",
  },
  password: {
    valueMissing: "Crie uma senha.",
    tooShort: "A senha precisa ter pelo menos 8 caracteres.",
  },
  confirm: {
    valueMissing: "Repita a senha.",
    customError: "As senhas não são iguais.",
  },
};

// Regra entre campos: usa customError para participar do ValidityState.
const syncConfirm = () => {
  const mismatch = confirm.value !== "" && confirm.value !== password.value;
  confirm.setCustomValidity(mismatch ? "mismatch" : "");
};

const getMessage = (input) => {
  if (input.validity.valid) return "";
  const table = messages[input.name];
  // A ordem aqui é a prioridade quando há mais de um erro.
  const key = [
    "valueMissing",
    "typeMismatch",
    "tooShort",
    "patternMismatch",
    "customError",
  ].find((name) => input.validity[name] && table[name]);
  return table[key] ?? "Valor inválido.";
};

const render = (input) => {
  const error = document.querySelector(`#${input.id}-error`);
  const message = getMessage(input);

  error.textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", error.id);
  } else {
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  }
};

const validate = (input) => {
  if (input === confirm || input === password) syncConfirm();
  render(input);
  // A senha mexe na confirmação, mas só atualiza a tela dela se já foi tocada.
  if (input === password && touched.has(confirm)) render(confirm);
};

form.addEventListener("focusout", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  touched.add(input);
  validate(input);
});

form.addEventListener("input", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input === password) syncConfirm();
  if (touched.has(input)) validate(input);
  else if (input === password && touched.has(confirm)) render(confirm);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";

  syncConfirm();
  for (const input of form.elements) {
    if (input instanceof HTMLInputElement) {
      touched.add(input);
      render(input);
    }
  }

  const firstInvalid = form.querySelector(":invalid");
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  status.textContent = "Conta criada com sucesso!";
  form.reset();
  touched.clear();
});
```

## Dicas de configuração

- Em **Settings → Behavior**, deixe o _Auto-Updating Preview_ ligado.
- O CodePen injeta o `<head>`, então o painel de HTML guarda só o conteúdo do `<body>`.
- Coloque o link do pen na seção "Ponto de partida" da página do desafio.
