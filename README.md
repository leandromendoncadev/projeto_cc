# Patinhas Felizes Aula 🐾

Landing page de um petshop fictício. Projeto de estudo de um curso sobre o Claude, feito com Next.js 16, TypeScript e Tailwind CSS.

## Sobre o projeto

É um site front-end de página única (landing page institucional), sem banco de dados, autenticação ou API própria. O contato acontece pelo WhatsApp, por link direto ou pelo formulário, que abre a conversa com a mensagem preenchida.

A página `/` tem:

- **Cabeçalho** com navegação para as seções (oculta em telas pequenas)
- **Destaque inicial** com botões para agendar e ver os serviços
- **Serviços:** banho e tosa, veterinário, rações e acessórios, hotel para pets
- **Diferenciais** do atendimento
- **Depoimentos** (fictícios) de tutores, com nota em estrelas
- **Contato** com endereço, horário, botão de WhatsApp e formulário validado
- **Rodapé**

O layout é responsivo e o conteúdo está em português (`pt-BR`). Nome, número, endereço e horário são fictícios e ficam em `lib/site.ts`; os depoimentos ficam em `lib/testimonials.ts` e os demais textos das seções ficam nos próprios componentes, em `components/`.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Framework | Next.js 16 (App Router) e React 19 |
| Linguagem | TypeScript 5 |
| Estilo | Tailwind CSS 4 e shadcn/ui (preset `base-nova`, com Base UI) |
| Ícones e fontes | Lucide e Geist (via `next/font`) |
| Build | Turbopack |
| Formulários e validação | React Hook Form e Zod |
| Testes | Vitest, React Testing Library e jsdom |
| Qualidade | ESLint |

React Hook Form e Zod são usados no formulário de contato; o schema fica em `types/contact.ts`.

## Pré-requisitos

- Node.js 24.15 ou superior na linha 24 (a 22.22.2+ e a 26+ também atendem às dependências)
- npm

## Como rodar

```bash
git clone https://github.com/leandromendoncadev/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A página inicial fica em `app/page.tsx` e atualiza sozinha enquanto você edita.

### Variáveis de ambiente

Nenhuma é necessária hoje. Quando precisar, copie `.env.example` para `.env.local` e preencha.

- Variáveis `NEXT_PUBLIC_*` ficam visíveis no navegador.
- Segredos só podem ser usados no servidor (Server Actions ou Route Handlers).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção (rode o `build` antes) |
| `npm run lint` | ESLint |
| `npm run type-check` | Gera os tipos de rotas do Next e verifica o TypeScript |
| `npm run test` | Roda os testes uma vez |
| `npm run test:watch` | Roda os testes a cada alteração |

Para rodar um único arquivo de teste, filtre pelo nome:

```bash
npm run test -- page
```

## Estrutura

```text
app/              Rotas, layout e estilos globais (App Router)
actions/          Server Actions (vazia por enquanto)
components/       Seções da landing page
components/ui/    Componentes do shadcn/ui (Button, Field, Input, Textarea etc.)
lib/              Helpers (cn(), WhatsApp) e dados do petshop
types/            Tipos e schemas Zod compartilhados
public/           Arquivos estáticos
__tests__/        Testes
```

## Convenções

- **Server Components por padrão.** Use `'use client'` só quando precisar de hooks, eventos ou APIs do navegador.
- **Mutações por Server Actions**, na pasta `actions/`.
- **Sem `any` explícito.** Use `unknown` com type guard.
- **Estilo só com Tailwind.** Não há `tailwind.config.ts`: novos design tokens vão em `app/globals.css`.
- **Nomes:** arquivos em kebab-case, componentes em PascalCase.
- **Branches:** `feat/`, `fix/` ou `chore/`, seguidas da descrição em kebab-case.
- **Commits:** em inglês, no imperativo (ex.: `add OAuth callback handler`).

Antes de concluir uma alteração:

```bash
npm run type-check
npm run lint
```

Para adicionar um componente do shadcn/ui:

```bash
npx shadcn@latest add <nome>
```

## Pontos de atenção

- O `next.config.ts` ativa `cacheComponents` e `partialPrefetching`, o que muda o comportamento de cache e navegação em relação ao padrão.
- O Next 16 renomeou `middleware.ts` para `proxy.ts`.
- A documentação da versão instalada do Next está em `node_modules/next/dist/docs/`.
- `@vitejs/plugin-react` está fixado na linha `^5`: a v6 usa Babel 8, que conflita com o Babel 7 do pacote `shadcn`.
- O Vitest não testa Server Components `async`; use testes E2E para eles (ainda não configurados).

As instruções para o Claude Code neste repositório estão em [`CLAUDE.md`](CLAUDE.md).
