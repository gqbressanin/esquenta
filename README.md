# Esquenta Ma$$onico

Jogo de cartas para maiores de 18 que roda no navegador. O celular faz o papel do baralho e passa de mão em mão.

**Jogar:** https://gqbressanin.github.io/esquenta/

## Como funciona

Alguém puxa uma carta e lê em voz alta. No três, todo mundo aponta para quem combina com ela. Quem recebe mais dedos leva, e o celular vai para a próxima pessoa.

Não tem cadastro, nome de jogador nem placar. A votação acontece na roda.

- 445 cartas em 9 categorias e 4 intensidades, da leve à sem limites
- Jogos de roda, em que quem perde bebe
- Cartas surpresa que mudam a regra da votação
- Nenhuma carta se repete até o monte acabar
- Instala como aplicativo e funciona sem internet

## Tecnologias

React, TypeScript e Vite. É um PWA estático, sem backend: a partida fica salva no LocalStorage. Os sons são gerados com a Web Audio API e os testes usam Vitest. O deploy no GitHub Pages é feito pelo GitHub Actions.

## Desenvolvimento

```bash
npm install
npm run dev
npm test
```

As cartas estão em `src/dados/cartas` e as regras do baralho em `src/motor`, separadas da interface.
