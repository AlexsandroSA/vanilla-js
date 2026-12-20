---
number: 6
title: Dark Mode Toggle
description: Implementação de tema escuro com persistência em localStorage e respeito às preferências do sistema.
category: componentes-ui
difficulty: Iniciante
status: done
estimatedMinutes: 30
tags:
  - CSS Variables
  - localStorage
  - Media Queries
concepts:
  - CSS Variables
  - localStorage
  - matchMedia
  - aria-pressed
---

## O desafio

Construa um botão que alterna entre **tema claro e escuro** em uma página HTML comum, usando apenas HTML, CSS e JavaScript puro. Parece simples, e a primeira versão realmente é. A graça está nos detalhes que separam um toggle de brinquedo de um que você colocaria em produção: lembrar a escolha, respeitar o sistema operacional e não piscar a tela errada ao carregar.

## Requisitos

1. **Botão acessível.** Um `<button>` com nome acessível e o estado exposto em `aria-pressed`.
2. **Tema por atributo.** O tema vive em `data-theme` no `<html>`, e as cores vêm de CSS custom properties.
3. **Preferência do sistema.** Na primeira visita, use `prefers-color-scheme` via `matchMedia`.
4. **Persistência.** A escolha do usuário fica em `localStorage` e vence a preferência do sistema.
5. **Sem exceções.** Se `localStorage` estiver bloqueado (modo privado, política do navegador), a página continua funcionando.
6. **Sem flash.** Ao recarregar, o tema certo aparece desde o primeiro quadro, sem um relâmpago do tema errado.
7. **Tudo sincronizado.** Mudar o tema em outra aba atualiza esta. Se o usuário nunca escolheu, mudar o tema do sistema também atualiza a página.

## Ponto de partida

```html
<button id="theme-toggle" type="button" aria-pressed="false">
  Tema escuro
</button>

<h1>Olá, mundo</h1>
<p>Este texto precisa ser legível nos dois temas.</p>
```

```css
:root {
  --bg: #ffffff;
  --fg: #111111;
}

/* TODO: defina as cores do tema escuro */

body {
  background: var(--bg);
  color: var(--fg);
}
```

```js
const toggle = document.querySelector("#theme-toggle");

// TODO: ler a preferência salva ou a do sistema
// TODO: aplicar o tema no <html>
// TODO: alternar e salvar ao clicar
```

## Dicas

- `color-scheme: dark` no tema escuro também escurece scrollbars e controles de formulário.
- `localStorage.getItem` devolve `null` quando a chave não existe. Valide o valor lido: alguém pode ter gravado qualquer coisa ali.
- `matchMedia("(prefers-color-scheme: dark)")` retorna um objeto que emite o evento `change`.
- O evento `storage` só dispara nas **outras** abas, nunca na que fez a gravação.
- Para evitar o flash, o tema precisa ser aplicado **antes** de o navegador pintar a página, ou seja, por um script curto no `<head>`, antes do conteúdo.

## Como saber se terminou

- Recarregue a página várias vezes nos dois temas: nenhum flash.
- Abra duas abas e alterne em uma delas: a outra acompanha.
- Apague a chave do `localStorage`, troque o tema do sistema: a página acompanha.
- Bloqueie o armazenamento do site nas configurações do navegador: nenhum erro no console.
- Navegue só com o teclado e confira o leitor de tela: o botão anuncia o estado.

<details>
<summary>Ver uma solução de referência</summary>

Só abra depois de tentar. No `<head>`, um script curto aplica o tema antes da primeira pintura:

```html
<script>
  try {
    const saved = localStorage.getItem("theme");
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme =
      saved === "light" || saved === "dark" ? saved : dark ? "dark" : "light";
  } catch {}
</script>
```

O CSS:

```css
:root {
  --bg: #ffffff;
  --fg: #111111;
}

:root[data-theme="dark"] {
  --bg: #111111;
  --fg: #eeeeee;
  color-scheme: dark;
}

body {
  background: var(--bg);
  color: var(--fg);
}
```

E o JavaScript do botão:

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

**Por que assim:** o script do `<head>` e o JavaScript do botão aplicam a mesma regra, e o segundo só cuida do que acontece depois, como o clique e os eventos. Os `try/catch` existem porque `localStorage` pode lançar exceção só de ser lido.

</details>
