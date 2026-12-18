---
title: "Taiko Info"
summary: "Sistema autônomo em Go, SQLite e Google Gemini que monitora um grupo de WhatsApp, extrai ensaios e compromissos via LLM e publica um mural web responsivo."
role: "Autor"
category: "Sistemas & CLI"
visibility: "public"
status: "maintained"
featured: false
order: 8
year: 2026
stack: ["Go", "SQLite (WAL)", "whatsmeow", "Google Gemini", "net/http"]
repos: ["Felipe-Takayuki/taiko_info"]
links:
  github: "https://github.com/Felipe-Takayuki/taiko_info"
---

Sistema autônomo desenvolvido em **100% Go** e **SQLite** para rodar em servidores de baixo consumo de recursos (como Raspberry Pi ou VPS com 512 MB de RAM), mantendo um mural atualizado com os compromissos de um grupo de taiko (**Ryuka — Sousaku Eisa Taiko**).

## Pipeline em Três Módulos

1. **Listener Daemon (`whatsmeow`)**: conecta-se ao WhatsApp com autenticação via QR Code no terminal, reconexão automática e filtragem por `GroupJID`, gravando as mensagens no SQLite em modo WAL.
2. **Extrator Semanal (`Google Gemini`)**: lê mensagens ainda não processadas, envia para a API REST do Gemini com schema JSON estrito para extrair título, descrição e data de ensaios/eventos e persiste o resultado em transação atômica.
3. **Mural Web (`net/http` + `html/template`)**: servidor nativo com templates embutidos via `embed`, UI responsiva em dark mode, endpoint JSON e rota de healthcheck.
