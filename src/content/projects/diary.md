---
title: "Diary"
summary: "Gerenciador local-first de metas diárias em Go com interface desktop nativa (Fyne), persistência em Markdown puro e sincronização automática de temas do Omarchy/Hyprland."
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

O **Diary** é um aplicativo desktop local-first para controle de metas diárias desenvolvido em **Go** com **Clean Architecture** e integração visual nativa para ambientes **Omarchy / Hyprland**.

## Como Funciona

- **Persistência em Markdown padrão**: cada dia gera um arquivo legível (`./metas/DD-MM-YYYY.md`) usando checklists padrão (`- [ ] ` e `- [x] `), compatível com qualquer editor de texto ou Obsidian, sem banco externo ou telemetria.
- **Interface desktop e modo web embutido**: GUI nativa em **Fyne** com assets embutidos via `go:embed` e opção de modo web headless no mesmo binário.
- **Sincronização com Omarchy**: leitura automática do arquivo `colors.toml` ativo no sistema (suportando paletas como Everforest, Catppuccin, Gruvbox, Nord, Rosé Pine e Tokyo Night), tipografia JetBrains Mono e atalhos rápidos de teclado (`/` para adicionar tarefa, `←`/`→` para trocar data, `T` para hoje).
- **Concorrência segura**: acesso a arquivos protegido por `sync.RWMutex` e validação contra *path traversal*.
