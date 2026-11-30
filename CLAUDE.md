# Project: projeto-1

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript
- TailwindCSS 4, shadcn/ui
- React Hook Form + Zod (validação)
- Server Component First

## Commands
- `npm run dev` — servidor local (porta 3000)
- `npm run build` — build de produção
- `npm run lint` — ESLint
- `npm run type-check` — `next typegen && tsc --noEmit` (o typegen gera tipos globais como `LayoutProps`/`PageProps`; sem ele o `tsc` falha)
- `npm run test` — Vitest em modo run (jsdom + React Testing Library); `npm run test:watch` para watch
- Um único arquivo: `npm run test -- page` (filtra pelo nome do arquivo)

## Architecture
- App Router: rotas em `app/`, agrupadas por `(grupo)/`
- Server Components por padrão — só adicionar `'use client'` quando usar hooks/eventos/browser APIs
- Mutações via Server Actions em `actions/` — NUNCA chamar DB direto em Client Components
- `components/ui/` — primitivos reutilizáveis (shadcn)
- `components/` — componentes de feature
- `lib/` — helpers, clients (supabase, stripe), configurações
- `types/` — tipos globais e schemas Zod compartilhados

## Code Style
- NEVER use `any` explícito — usar `unknown` + type guard
- Imports: ES modules (import/export), sem require()
- Tailwind only — sem CSS inline, sem styled-components
- Tailwind 4 não usa `tailwind.config.ts`: novos design tokens vão em `app/globals.css` (bloco `@theme` / variáveis CSS do shadcn) antes de usar
- `cn()` vem de `@/lib/utils` (que reexporta o pacote `cn`, substituto de clsx + tailwind-merge)
- shadcn: preset `base-nova`, primitivos do Base UI (`@base-ui/react`), não Radix. Adicionar componentes com `npx shadcn@latest add <nome>`
- Nomes de arquivo: kebab-case. Componentes: PascalCase

## Environment Variables
- `NEXT_PUBLIC_*` apenas para valores seguros no client
- Segredos (DB, API keys) apenas em Server Actions ou Route Handlers
- Copiar `.env.example` para `.env.local` ao clonar

## Workflow
- ALWAYS run `npm run type-check && npm run lint` após uma série de mudanças
- Rodar um teste por vez, não o suite completo: `npm run test -- NomeDoArquivo`
- Testes ficam em `__tests__/` (ou ao lado do componente como `*.test.tsx`). Vitest não suporta Server Components `async` — testar esses via E2E
- `@vitejs/plugin-react` está travado em `^5` de propósito: a v6 puxa Babel 8 e conflita com o Babel 7 do pacote `shadcn`
- Branch naming: `feat/`, `fix/`, `chore/` + descrição em kebab-case
- Commits em inglês, imperativo: "add OAuth callback handler"

## Common Gotchas
- `revalidatePath()` e `revalidateTag()` só funcionam em Server Actions/Route Handlers
- Next 16 renomeou `middleware.ts` para `proxy.ts` (função exportada `proxy`) — fica na raiz, não dentro de `app/`
- Next 16 tem mudanças que fogem do que você conhece: consultar `node_modules/next/dist/docs/` antes de usar APIs do Next (ver `AGENTS.md`)
- Supabase client no server: usar `createServerClient` (cookies). No client: `createBrowserClient`
- Imagens externas precisam de domínio autorizado em `next.config.ts` (remotePatterns)

## Git Commits
NEVER run git commit directly. ALWAYS use the commit skill for every git commit in this project, regardless of how the user requested it.
This applies to:

Explicit requests: "faz o commit", "commita", "commit das mudanças"
Implicit requests: "salva", "finaliza a feature", "pode subir"
Any situation where you would naturally run git commit

The commit skill enforces Conventional Commits specification and ensures consistent commit history across the project.

## Frontend
Sempre que for criar componentes Frontend seja com React, HTML, CSS use a Skill frontend-design