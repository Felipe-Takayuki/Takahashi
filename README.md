# Portfólio & Blog — Felipe Takahashi

Site pessoal minimalista em PT-BR construído com **Astro** (geração 100% estática via Content Collections) e empacotado para deploy self-hosted com **Caddy** em container Docker.

## Stack

- **Astro** + `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`
- **Tipografia self-hosted**: `@fontsource-variable/inter` e `@fontsource-variable/jetbrains-mono`
- **Syntax highlighting**: Shiki dual-theme (`github-light` / `vitesse-dark`) sem JS no cliente
- **Tema claro/escuro**: script síncrono anti-FOUC no `<head>` com persistência em `localStorage`
- **Servidor self-hosted**: multi-stage Docker (`node:22-alpine` → `caddy:2-alpine`)

## Desenvolvimento Local

```bash
npm install
npm run dev
```

Outros comandos úteis:

```bash
npm run check     # Validação TypeScript + schemas Zod das Content Collections
npm run build     # Build estático em dist/
npm run preview   # Preview local do build estático
npm run sync:gh   # Atualiza metadados públicos em src/data/github-snapshot.json
```

## Como Criar um Novo Post no Blog

1. Crie um arquivo `.md` ou `.mdx` em `src/content/blog/`, por exemplo `src/content/blog/meu-novo-artigo.md`:

```md
---
title: "Título do Artigo"
description: "Resumo curto usado na listagem, SEO e feed RSS."
pubDate: 2026-12-20
tags: ["arquitetura", "go"]
draft: false
---

Conteúdo do artigo em Markdown...
```

2. Artigos com `draft: true` são ignorados automaticamente na listagem, nas rotas de tags e no `/rss.xml`.

## Como Adicionar ou Editar Projetos

1. Crie ou edite um arquivo `.md` em `src/content/projects/`.
2. Para projetos públicos, informe `visibility: "public"` e a lista `repos: ["owner/repo"]`.
3. Para projetos privados/institucionais, use `visibility: "private"` e `repos: []` — o script de sincronização ignora projetos privados e nunca grava metadados internos.
4. Para atualizar estrelas, linguagem principal, último push e releases dos projetos públicos via GitHub CLI (`gh`):

```bash
npm run sync:gh
```

> **Requisito**: o `gh` CLI precisa estar instalado e autenticado (`gh auth login`). O script verifica explicitamente `private === false` em todos os repositórios consultados e realiza escrita atômica em `src/data/github-snapshot.json`.

## Configuração de Domínio e Contato

- **Domínio (`SITE_URL`)**: definido via variável de ambiente `SITE_URL` (padrão: `https://felipetakahashi.com`), usado no sitemap, canonical URLs e RSS.
- **Perfil e links**: centralizados em `src/data/site.ts`. A página inicial (`/`) reúne Sobre, Projetos, Formação e Stack, enquanto o Blog fica separado em `/blog`. Caso deseje exibir um e-mail público na página inicial e no rodapé, basta preencher o campo `email` nesse arquivo.

## Deploy Self-Hosted

### Docker Compose (VPS)

```bash
SITE_URL=https://seu-dominio.com docker compose up -d --build
```

O servidor Caddy escuta em `:$PORT` (padrão `8080`), aplica compressão `zstd`/`gzip`, cache imutável para `/_astro/*` e fallback para `/404.html`.

### Render / Plataformas com `Dockerfile`

O `Dockerfile` aceita `ARG SITE_URL` no build e respeita a variável `PORT` injetada em runtime pelo provedor.
