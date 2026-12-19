# Como contribuir

Contribuições são bem-vindas: correções, novos artigos ou melhorias no site.

## Tem uma ideia?

Sugestões de artigos, desafios e melhorias entram por uma [issue de sugestão](https://github.com/AlexsandroSA/vanilla-js/issues/new?template=sugestao.yml). Pode ser só a ideia; não precisa implementar.

## Ambiente

- Node.js (versão em [`.nvmrc`](.nvmrc); mínimo indicado em `engines` no `package.json`)
- `npm ci` para instalar as dependências

## Fluxo

1. Faça um **fork** e crie uma branch: `git checkout -b feat/minha-mudanca`
2. Faça as alterações. Para novos posts, siga o [modelo de post](docs/post-template.md).
3. Antes de abrir o PR, rode:
   ```bash
   npm run format   # formata com Prettier
   npm run lint     # ESLint (inclui regras de acessibilidade)
   npm test         # testes unitários (Vitest)
   npm run build    # astro check + build
   ```
4. Use mensagens de commit no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `docs:`, `chore:`…).
5. Abra um **Pull Request**. A CI roda as mesmas verificações.
