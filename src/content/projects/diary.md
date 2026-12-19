---
title: "Diary"
summary: "App desktop em Go e Fyne para metas diárias salvas em Markdown puro, com leitura automática do tema do Omarchy/Hyprland."
role: "Autor"
category: "Mobile & Desktop"
visibility: "public"
status: "completed"
featured: false
order: 7
year: 2026
stack: ["Go", "Fyne", "Markdown", "Hyprland / Omarchy"]
repos: ["Felipe-Takayuki/diary"]
links:
  github: "https://github.com/Felipe-Takayuki/diary"
---

Abrir um navegador ou subir um banco só para riscar três tarefas do dia parecia exagero. Cada data no Diary vira um arquivo `./metas/DD-MM-YYYY.md` com checklists padrão (`- [ ] ` e `- [x] `), pronto para abrir no Obsidian ou em qualquer editor de texto. Zero telemetria. As anotações ficam no disco mesmo se você trocar de ferramenta.

A janela nativa é feita em Fyne com assets embutidos via `go:embed`, e o mesmo binário traz um modo web headless para rodar sem interface gráfica. No Omarchy com Hyprland, o app lê o `colors.toml` ativo e puxa a paleta de Everforest, Catppuccin, Gruvbox, Nord, Rosé Pine ou Tokyo Night junto da fonte JetBrains Mono.

No uso diário quase não encosto no mouse: `/` adiciona tarefa, `←` e `→` trocam o dia e `T` volta para hoje. O projeto segue Clean Architecture, trava o acesso concorrente aos arquivos com `sync.RWMutex` e valida os caminhos contra *path traversal* antes de abrir qualquer documento.
