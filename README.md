# Esquenta Ma$$onico

Jogo de cartas social para maiores de 18 anos. O celular é o baralho: alguém puxa uma carta, lê em voz alta, a roda aponta para quem combina com ela e o celular passa para a próxima pessoa. Sem nomes, sem placar, sem cadastro.

Funciona no navegador, sem servidor e sem internet depois do primeiro acesso.

## Publicar no GitHub Pages

### 1. Criar o repositório

1. Entre no GitHub e abra <https://github.com/new>.
2. Em **Repository name**, escreva `esquenta` (pode ser outro nome, o endereço se ajusta).
3. Deixe **Public**. No plano gratuito, o Pages só funciona em repositório público.
4. Não marque README, .gitignore nem licença. Clique em **Create repository**.

### 2. Ativar o Pages antes de enviar

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Build and deployment**, no campo **Source**, escolha **GitHub Actions**.

### 3. Enviar os arquivos

No terminal, dentro da pasta do projeto, trocando `SEU-USUARIO`:

```powershell
git init -b main
git add .
git commit -m "Primeira versão do Esquenta"
git remote add origin https://github.com/SEU-USUARIO/esquenta.git
git push -u origin main
```

Na primeira vez, o Git abre o navegador para você entrar na sua conta.

### 4. Abrir o jogo

A aba **Actions** mostra a publicação em andamento. Quando ficar verde, o jogo está em:

```
https://SEU-USUARIO.github.io/esquenta/
```

### Atualizar depois

Cada envio para a branch `main` testa, compila e publica sozinho:

```powershell
git add .
git commit -m "Novas cartas"
git push
```

### Se algo der errado

| O que aparece | O que fazer |
| --- | --- |
| O passo "configure-pages" falha | O Pages não estava ativo. Faça o passo 2 e, em Actions, clique em **Re-run all jobs**. |
| O passo "npm test" falha | Alguma carta tem id ou texto repetido, ou texto longo demais. O log mostra qual regra falhou. |
| Página 404 logo após publicar | Espere um ou dois minutos e recarregue. |
| O celular mostra a versão antiga | O jogo fica salvo no aparelho. Feche e abra de novo para ele se atualizar. |

## Instalar no celular

- **Android (Chrome):** toque em **Instalar** na tela inicial do jogo, ou no menu do navegador em **Adicionar à tela inicial**.
- **iPhone (Safari):** toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

## Rodar no computador

Precisa do Node 22 ou mais novo.

```powershell
npm install
npm run dev
```

`npm test` roda os testes do motor e das cartas. `npm run build` gera a versão final em `dist`.

## Adicionar cartas

As cartas ficam em `src/dados/cartas`, um arquivo por categoria. Acrescente uma linha no fim do arquivo:

```json
{"id": "caos-031", "categoria": "caos", "nivel": 2, "texto": "Quem faria isso?"}
```

| Campo | Para que serve |
| --- | --- |
| `id` | Único e permanente. Não reaproveite ids antigos. |
| `categoria` | `jogos`, `caos`, `sem-vergonha`, `amor`, `proibidao`, `humilhacao`, `interesseiros`, `personalidade` ou `sem-limites`. |
| `nivel` | 1 leve, 2 ousado, 3 pesado, 4 sem limites. |
| `texto` | Até 164 caracteres. |
| `tipo` | Opcional. `voto` (padrão), `dupla` (dois nomes), `leitor` (quem leu decide), `desafio` (a própria carta define quem leva), `rodada` (cada um fala uma coisa, quem travar bebe) ou `jogo` (todos participam e a carta diz quem bebe). |
| `especial` | Opcional. `true` faz a carta sair com menos frequência, junto das especiais. |
| `continuacao` | Opcional. Segunda pergunta de uma carta dupla. |

Para uma expansão inteira, crie um novo `.json` na pasta e inclua-o em `src/dados/cartas/index.ts`.

## Organização

```
src/
  dados/          cartas, categorias, intensidades e surpresas
  motor/          regras puras: sorteio das cartas e estado do baralho
  persistencia/   o que fica salvo no aparelho (LocalStorage)
  ganchos/        rota, som, ajuste de texto, tela acesa, instalação
  componentes/    peças visuais: cartas, botões, ícones
  telas/          uma tela por arquivo
  estilos/        CSS
testes/           testes do motor e da biblioteca de cartas
```

O motor não conhece a interface: dá para mudar regra sem mexer em tela e criar tela sem mexer em regra.
