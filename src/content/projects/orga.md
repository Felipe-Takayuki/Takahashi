---
title: "Orga"
summary: "Organizador pessoal de tarefas e metas em Go e SQLite, feito para rodar em casa ou numa VPS barata com painel web, bot no Telegram e IA sob demanda."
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

Cansei de depender de aplicativos de tarefas presos a assinaturas e nuvens de terceiros. Por isso escrevi o Orga como um único binário em Go com SQLite embutido.

A compilação é zero-CGO e o banco roda em modo WAL. Sobe fácil em uma VPS pequena ou na própria máquina via Docker, sem pedir privilégios elevados.

Dá para falar com ele em português pela rota `/conversa`, com streaming SSE, ou direto pelo bot no Telegram. Nem tudo precisa de LLM. Comandos diretos como `/hoje`, `/metas`, `/nova` e `/concluir` rodam de forma determinística, assim como os lembretes agendados. Só o texto livre cai no roteador do OpenRouter, que tem fallback automático se algum modelo falhar.

No navegador, a interface evita firulas. Separei visões para tarefas de hoje, atrasadas, metas e histórico, com ações rápidas via HTMX e alternância entre tema claro e escuro.
