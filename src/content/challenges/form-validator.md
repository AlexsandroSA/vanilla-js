---
number: 5
title: Form Validator
description: Validação de formulários em tempo real com mensagens de erro customizadas e suporte a padrões de regex.
category: utilitarios
difficulty: Iniciante
status: done
estimatedMinutes: 45
tags:
  - Forms
  - Validação
  - UX
concepts:
  - Constraint Validation API
  - ValidityState
  - aria-invalid
  - aria-describedby
  - Eventos de formulário
---

## O desafio

Construa a validação de um **formulário de cadastro** usando apenas HTML, CSS e JavaScript puro. O navegador já valida muita coisa sozinho, mas as mensagens são genéricas, mudam de navegador para navegador e quase nunca aparecem na hora certa. Seu trabalho é assumir o controle: mensagens em português, exibidas no momento certo e anunciadas por leitores de tela.

O truque é **não reinventar a validação**. Declare as regras no HTML (`required`, `type`, `minlength`, `pattern`) e deixe a Constraint Validation API dizer o que está errado. O JavaScript só traduz esse resultado em mensagens.

## Requisitos

1. **Regras no HTML.** Nome obrigatório, e-mail com `type="email"`, usuário com `pattern` (letras minúsculas, números e `_`, de 3 a 16 caracteres) e senha com no mínimo 8 caracteres.
2. **Sem balão do navegador.** Desative a UI nativa com `novalidate` e mostre suas próprias mensagens, uma por campo, em português.
3. **Mensagem certa para cada erro.** Escolha o texto pelo `ValidityState` do campo (`valueMissing`, `typeMismatch`, `tooShort`, `patternMismatch`), em vez de um "campo inválido" genérico.
4. **Momento certo.** Valide ao sair do campo (`blur`). Depois que um campo já mostrou erro, revalide a cada tecla para o erro sumir assim que for corrigido. Nunca mostre erro em um campo que o usuário ainda nem tocou.
5. **Regra entre campos.** O campo "confirmar senha" precisa ser igual à senha, e deve ser revalidado quando a senha mudar.
6. **Envio.** Ao enviar com erros, bloqueie o envio, mostre todos os erros de uma vez e mande o foco para o primeiro campo inválido. Com tudo certo, mostre uma mensagem de sucesso (sem recarregar a página).
7. **Acessível.** Campos inválidos recebem `aria-invalid="true"`, cada mensagem é ligada ao seu campo por `aria-describedby` e o erro aparece em uma região que o leitor de tela anuncia.

## Ponto de partida

```html
<form id="signup" novalidate>
  <div class="field">
    <label for="name">Nome</label>
    <input id="name" name="name" required autocomplete="name" />
    <p class="error" id="name-error"></p>
  </div>

  <div class="field">
    <label for="email">E-mail</label>
    <input id="email" name="email" type="email" required autocomplete="email" />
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
```

```css
.field {
  margin-bottom: 1rem;
}

.error {
  color: #c0392b;
  font-size: 0.875rem;
  min-height: 1.25rem;
}

input[aria-invalid="true"] {
  border-color: #c0392b;
}
```

```js
const form = document.querySelector("#signup");

// TODO: mapear o ValidityState de cada campo para uma mensagem
// TODO: mostrar e limpar o erro (texto, aria-invalid, aria-describedby)
// TODO: validar no blur e, depois do primeiro erro, a cada tecla
// TODO: validar tudo no submit e focar o primeiro campo inválido
```

## Dicas

- `input.validity` é um `ValidityState`: cada propriedade (`valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`...) é um booleano. Mais de uma pode ser verdadeira ao mesmo tempo, então escolha uma ordem de prioridade.
- `input.checkValidity()` devolve `true` ou `false` sem mostrar nada, já que o `novalidate` desliga a UI nativa.
- `tooShort` só vale quando o usuário **digitou** o valor. Um valor preenchido por código não dispara, mas aqui isso não importa.
- `input.setCustomValidity("texto")` marca o campo como inválido com `customError`. Para limpar, chame `setCustomValidity("")`. Esquecer de limpar é o erro mais comum: o campo fica inválido para sempre.
- `aria-describedby` aponta para o `id` da mensagem. Se a mensagem está vazia, remova o atributo em vez de apontar para um elemento sem texto.
- O evento `blur` não borbulha, mas `focusout` sim. Com `focusout` você registra **um** listener no `<form>` em vez de um por campo.
- `form.querySelector(":invalid")` acha o primeiro campo inválido na ordem do documento, o que resolve o foco no envio.

## Como saber se terminou

- Clique no campo, saia sem digitar: aparece "obrigatório". Nenhum outro campo mostrou erro.
- Digite `abc` no e-mail e saia: a mensagem fala de e-mail inválido, não de campo obrigatório.
- Digite `Maria Silva` no usuário: a mensagem explica o formato aceito (minúsculas, números e `_`).
- Corrija um campo com erro: a mensagem some enquanto você digita, sem precisar sair do campo.
- Preencha a senha, depois a confirmação, depois **mude a senha**: a confirmação passa a acusar erro.
- Envie o formulário vazio: todos os erros aparecem e o foco vai para "Nome".
- Com um leitor de tela, entre em um campo inválido: ele lê o rótulo, o estado inválido e a mensagem.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. O JavaScript é a única parte que muda em relação ao ponto de partida:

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

**Por que assim:** a validação em si fica com o navegador (`validity`), e o código só decide **quando** mostrar e **qual texto** usar. A regra "senhas iguais" entra no mesmo mecanismo por meio de `setCustomValidity`, então `:invalid` e `checkValidity()` continuam contando a história inteira e o envio não precisa de um caso especial. O conjunto `touched` é o que impede erro em campo que o usuário ainda nem visitou.

</details>
