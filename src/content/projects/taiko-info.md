---
title: "Taiko Info"
summary: "Bot em Go, SQLite e Google Gemini que lê o grupo de WhatsApp do taiko, extrai datas de ensaios e publica tudo em um mural web leve."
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

Uma VPS com 512 MB de RAM ou um Raspberry Pi parado na estante já dão conta do recado. Escrevi o Taiko Info em 100% Go e SQLite para caber nesse orçamento de memória enquanto mantém no ar o mural de ensaios do grupo Ryuka (Sousaku Eisa Taiko).

O listener roda como daemon usando `whatsmeow`. A primeira autenticação acontece via QR Code no próprio terminal, com reconexão automática quando a sessão cai e filtro rígido por `GroupJID` para ignorar conversas de fora. Tudo que entra no grupo vai direto para o SQLite em modo WAL.

Uma vez por semana o extrator coleta as mensagens pendentes e envia para a API REST do Google Gemini com um schema JSON estrito, devolvendo título, descrição e data de cada ensaio ou apresentação dentro de uma transação atômica. Sem parsing frágil de texto. Na ponta final, um servidor `net/http` com `html/template` embutido via `embed` entrega o mural responsivo em dark mode, além de um endpoint JSON e uma rota de healthcheck.

Na prática, isso resolveu um incômodo bem real do dia a dia. Entre treinos, apresentações e eventos para arrecadação de fundos, o grupo acaba cheio de fotos de treino, e achar um prazo antigo no histórico virava uma busca sem fim. Agora basta abrir o mural.
