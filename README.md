# Dashboard · Games

Painel mobile-first para organizar os meus jogos: cadastro, edição e exclusão de itens, busca e filtros, resumo com totais, gráfico de horas por jogo e uma lista de jogos grátis vinda de uma API pública. Projeto da UC15 do curso Técnico em Desenvolvimento de Sistemas do Senac.

**Site no ar:** https://seu-site.netlify.app

![Painel em 1280 px](docs/screenshot.png)

## Funcionalidades

- cadastrar, editar e excluir jogos (com confirmação antes de excluir)
- dados salvos no navegador com `localStorage` (continuam depois do F5)
- busca pelo nome e filtros por status
- cards de resumo e gráfico de horas que atualizam sozinhos
- lista de jogos grátis da API FreeToGame, com estados de carregando e de erro
- layout para celular (375 px), tablet (768 px) e desktop (1280 px)
- navegação por teclado, foco visível e contraste conferidos no Lighthouse

## Tecnologias

- React 19 e Vite
- React Router
- Tailwind CSS 4
- Context API e `localStorage`
- Oxlint e Prettier
- GitHub e Netlify

## Como rodar no seu computador

Pré-requisito: Node.js 20 ou mais novo.

```bash
git clone https://github.com/seu-usuario/my-dashboard.git
cd my-dashboard
npm install
cp .env.example .env
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente http://localhost:5173).

| comando           | o que faz                               |
| ----------------- | --------------------------------------- |
| `npm run dev`     | servidor de desenvolvimento             |
| `npm run build`   | gera a versão de produção em `dist/`    |
| `npm run preview` | abre a versão de produção no computador |
| `npm run lint`    | confere o código com o Oxlint           |

## Variáveis de ambiente

| variável       | para que serve                                   | exemplo                                                   |
| -------------- | ------------------------------------------------ | --------------------------------------------------------- |
| `VITE_API_URL` | endereço da API do painel “Jogos grátis em alta” | `https://www.freetogame.com/api/games?sort-by=popularity` |

O arquivo `.env` não vai para o GitHub. No Netlify, a variável fica em Site configuration › Environment variables. Variáveis `VITE_` ficam visíveis no código do site: nunca coloque senha ou chave secreta nelas.

## Autor

Giovanna Ganzer De Leon Muniz · [GitHub](https://github.com/seu-usuario) · UC15 · Senac · 2026
