---
title: "Zap TUI"
summary: "Cliente de WhatsApp para terminal (TUI) escrito em Go combinando whatsmeow, Bubble Tea, Lipgloss e SQLite CGO-free."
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

O **Zap TUI** é uma aplicação de terminal para uso do WhatsApp diretamente no shell, construída em **Go** com foco em concorrência segura entre eventos de rede e renderização da interface.

## Decisões de Arquitetura

- **Separação estrita de concorrência**: os handlers de rede do `whatsmeow` executam em goroutines próprias e comunicam-se com o loop serial da TUI exclusivamente por meio de `tea.Program.Send(Msg)`, evitando *race conditions* no estado da tela.
- **UI com Charm Stack**: construído com `bubbletea`, `bubbles` e `lipgloss`, além de renderização de QR Code diretamente no terminal via `qrterminal` com blocos ANSI.
- **SQLite sem CGO**: persistência de sessão e histórico local utilizando `modernc.org/sqlite` em modo WAL, simplificando a compilação e distribuição do binário.
