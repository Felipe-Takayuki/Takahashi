---
title: "Olá, mundo: um lugar para projetos e notas técnicas"
description: "Por que decidi manter um portfólio estático e um blog pessoal direto ao ponto para registrar projetos, decisões de arquitetura e experimentos self-hosted."
pubDate: 2026-12-18
tags: ["meta", "escrita"]
draft: false
---

Este espaço reúne duas coisas que costumavam ficar espalhadas entre repositórios no GitHub, anotações locais e mensagens perdidas: uma curadoria dos projetos em que estou envolvido e um caderno público de notas técnicas.

A escolha por um site 100% estático em Astro, com textos em Markdown e entrega via Caddy em container, segue o mesmo critério que tento aplicar nas ferramentas que construo no dia a dia:

- **Menos peças móveis**: sem banco de dados para servir páginas que mudam poucas vezes por semana.
- **Leitura confortável**: largura contida, tipografia legível, suporte a tema claro e escuro sem depender de scripts pesados no cliente.
- **Propriedade do conteúdo**: tudo vive em arquivos de texto simples versionados no Git, com feed RSS nativo para quem prefere acompanhar fora de algoritmos.

## O que pretendo publicar aqui

Nos próximos textos quero documentar decisões práticas que aparecem no trabalho e nos projetos paralelos:

1. Como estruturar pequenos serviços self-hosted em Go e SQLite que rodam com folga em hardware modesto.
2. Armadilhas reais de visão computacional e edge computing rodando em campo com Raspberry Pi.
3. Fluxos offline-first, integração com sistemas geoespaciais (PostGIS e QGIS) e ferramentas de linha de comando.

Se algum projeto ou texto despertar interesse, os repositórios públicos estão abertos no GitHub e qualquer atualização nova do blog aparece automaticamente no [feed RSS](/rss.xml).
