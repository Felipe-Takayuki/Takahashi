---
title: "Zap TUI"
summary: "Cliente de WhatsApp para terminal escrito em Go, juntando whatsmeow, Bubble Tea, Lipgloss e SQLite sem CGO."
role: "Autor"
category: "Sistemas & CLI"
visibility: "public"
status: "completed"
featured: false
order: 9
year: 2026
stack: ["Go", "Bubble Tea", "Lipgloss", "whatsmeow", "SQLite (modernc)"]
repos: ["Felipe-Takayuki/zap_tui"]
links:
  github: "https://github.com/Felipe-Takayuki/zap_tui"
---

Misturar eventos de rede do WhatsApp com um loop de renderização no terminal é pedir para ganhar uma *race condition* na tela. No Zap TUI, os handlers do `whatsmeow` rodam em goroutines isoladas e só conversam com a interface por meio de `tea.Program.Send(Msg)`. Estado único. O loop do Bubble Tea processa uma mensagem por vez, sem precisar espalhar mutexes pela camada visual.

O shell usa `bubbletea`, `bubbles` e `lipgloss`. Até o pareamento da conta acontece sem sair do terminal, com o `qrterminal` desenhando o QR Code em blocos ANSI logo na primeira execução.

Para sessão e histórico local, entra `modernc.org/sqlite` em modo WAL, dispensando o driver tradicional em C. Compilar sem CGO reduz bastante a dor de cabeça na hora de gerar e distribuir o binário em outras máquinas.
