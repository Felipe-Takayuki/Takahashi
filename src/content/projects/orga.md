---
title: "Orga"
summary: "Organizador pessoal de tarefas e metas 100% self-hosted com dashboard web, bot no Telegram, lembretes automáticos e agente de IA em Go + SQLite."
role: "Autor & Mantenedor"
category: "Sistemas & CLI"
visibility: "public"
status: "active"
featured: true
order: 2
year: 2026
stack: ["Go", "SQLite (WAL)", "HTMX", "Telegram Bot", "OpenRouter", "Docker"]
repos: ["Felipe-Takayuki/Orga"]
links:
  github: "https://github.com/Felipe-Takayuki/Orga"
---

O **Orga** nasceu para substituir organizadores presos a assinaturas e nuvens proprietárias por um único binário leve em **Go** com **SQLite** embutido.

## Arquitetura e Destaques

- **Binário único zero-CGO**: persistência em SQLite com modo WAL, pronto para rodar em qualquer VPS pequena ou máquina pessoal via Docker sem privilégios elevados.
- **Conversa Web e Telegram**: suporte a linguagem natural em português tanto pela aba `/conversa` (com streaming SSE) quanto pelo bot no Telegram.
- **Economia de tokens**: comandos diretos (`/hoje`, `/metas`, `/nova`, `/concluir`) e lembretes agendados operam deterministicamente sem chamar modelos de IA; apenas entradas em texto livre passam pelo roteador OpenRouter com fallback automático.
- **Interface enxuta**: visões dedicadas para tarefas de hoje, atrasadas, metas e histórico com ações instantâneas via HTMX e alternância entre tema claro e escuro.
