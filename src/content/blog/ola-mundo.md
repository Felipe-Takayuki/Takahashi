---
title: "Olá, mundo: projetos e notas técnicas no mesmo lugar"
description: "Por que coloquei um portfólio estático em Astro e um blog em Markdown no ar para reunir projetos, escolhas de arquitetura e testes self-hosted."
pubDate: 2026-12-18
tags: ["meta", "escrita"]
draft: false
---

Minhas anotações ficavam espalhadas. Tinha código solto no GitHub, rascunho local no computador e ideias perdidas no meio de mensagens antigas, então decidi juntar projetos e notas técnicas neste site.

A pilha é estática. Uso Astro para gerar as páginas, Markdown nos artigos e Caddy em container para servir tudo, sem banco de dados para algo que muda poucas vezes por semana. A coluna de leitura é curta e os temas claro e escuro funcionam sem script pesado. Tudo fica em texto simples, versionado no Git.

## O que pretendo publicar aqui

O foco dos próximos posts é prático. Quero registrar pequenos serviços self-hosted em Go e SQLite em hardware modesto, problemas reais de visão computacional em campo com Raspberry Pi e fluxos offline-first ligados a PostGIS, QGIS e ferramentas de terminal.

Os repositórios públicos ficam no GitHub. Quem preferir acompanhar fora de algoritmos pode assinar o [feed RSS](/rss.xml).
