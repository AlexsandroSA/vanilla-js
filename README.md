<div align="center">

# 🍦 VanillaJS

**Explorando o JavaScript em sua forma mais pura**

[![Astro](https://img.shields.io/badge/Astro-7-FF5D01?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

<img width="898" alt="VanillaJS Screenshot" src="https://github.com/user-attachments/assets/3442fde6-2399-407a-be9f-b6285aea1a14" />

</div>

---

## 📖 Sobre o Projeto

Bem-vindo ao **VanillaJS**! Este projeto é um blog dedicado a explorar o JavaScript em sua forma mais pura, sem a utilização de bibliotecas ou frameworks externos.

Aqui você encontrará artigos, tutoriais e exemplos práticos que mostram a verdadeira essência da linguagem que move a web.

---

## 🛠️ Tech Stack

| Tecnologia                                                       | Descrição                                        |
| ---------------------------------------------------------------- | ------------------------------------------------ |
| [Astro](https://astro.build/)                                    | Framework web para sites focados em conteúdo     |
| [Tailwind CSS](https://tailwindcss.com/)                         | Framework CSS utilitário                         |
| [TypeScript](https://www.typescriptlang.org/)                    | Tipagem e `astro check`                          |
| [Vitest](https://vitest.dev/)                                    | Testes unitários                                 |
| [ESLint](https://eslint.org/) + [Prettier](https://prettier.io/) | Lint (com regras de acessibilidade) e formatação |

---

## 🚀 Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22.23.4+ (a versão recomendada está em [`.nvmrc`](.nvmrc))
- npm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/AlexsandroSA/vanilla-js.git

# Entre no diretório
cd vanilla-js

# Instale as dependências
npm ci
```

### Scripts Disponíveis

| Comando                | Descrição                                        |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Inicia o servidor de desenvolvimento             |
| `npm run build`        | Verifica os tipos (`astro check`) e gera a build |
| `npm run preview`      | Visualiza a build de produção                    |
| `npm run check`        | Verifica os tipos com `astro check`              |
| `npm run lint`         | Analisa o código com ESLint                      |
| `npm test`             | Roda os testes unitários (Vitest)                |
| `npm run format`       | Formata o código com Prettier                    |
| `npm run format:check` | Verifica a formatação sem alterar arquivos       |

### Variáveis de ambiente

Veja [`.env.example`](.env.example). A única variável é `PUBLIC_GA_ID` (opcional), que define o ID do Google Analytics. O Analytics só é carregado depois que o visitante aceita o banner de consentimento.

---

## 📁 Estrutura do Projeto

```
vanilla-js/
├── .github/             # CI, Dependabot e templates
├── docs/                # Modelo de post
├── public/              # Arquivos estáticos (favicon, robots.txt, imagem OG padrão)
├── src/
│   ├── assets/posts/    # Imagens de capa (otimizadas pelo astro:assets)
│   ├── components/      # Componentes Astro reutilizáveis
│   ├── content/         # Posts (Markdown) e dados (desafios, categorias, features)
│   ├── icons/           # Ícones SVG
│   ├── layouts/         # BaseLayout, PageLayout, PostLayout
│   ├── pages/           # Rotas da aplicação
│   ├── scripts/         # Scripts client-side (consentimento/analytics)
│   ├── styles/          # Estilos globais
│   └── utils/           # Funções utilitárias (+ testes)
├── astro.config.mjs     # Configuração do Astro
└── vercel.json          # Headers de segurança (CSP etc.) e trailing slash
```

---

## ☁️ Deploy

O site é 100% estático e publicado na [Vercel](https://vercel.com/) a partir da branch `main`. A Vercel roda `npm run build` e publica a pasta `dist/`.

O arquivo [`vercel.json`](vercel.json) define os headers de segurança (Content-Security-Policy, HSTS, etc.), o cache dos assets com hash e a barra final nas URLs. Se o site passar a carregar recursos de outro domínio, atualize a CSP.

---

## 🤝 Como Contribuir

Contribuições são sempre bem-vindas! Veja o [guia de contribuição](CONTRIBUTING.md) e o [modelo de post](docs/post-template.md).

---

## 📄 Licença

Este projeto está licenciado sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

## 👨‍💻 Autor

**Alexsandro Silva Alves**

[![Website](https://img.shields.io/badge/Website-alexsandro--sa.com.br-blue?style=flat-square&logo=google-chrome&logoColor=white)](https://alexsandro-sa.com.br/)
[![GitHub](https://img.shields.io/badge/GitHub-AlexsandroSA-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/AlexsandroSA)

---

💡 _Dúvidas ou sugestões? Abra uma [issue](https://github.com/AlexsandroSA/vanilla-js/issues/new?template=sugestao.yml)!_

</div>
