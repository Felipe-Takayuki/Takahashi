---
title: "Metastatistic"
summary: "Plataforma web de relatórios estatísticos unindo consultas SQL em DuckDB, dashboards interativos e motor estatístico R / JASP."
role: "Autor"
category: "Web & Dados"
visibility: "public"
status: "active"
featured: true
order: 5
year: 2026
stack: ["TypeScript", "React", "ECharts", "FastAPI", "DuckDB", "R / JASP"]
repos: ["Felipe-Takayuki/metastatistic"]
links:
  github: "https://github.com/Felipe-Takayuki/metastatistic"
---

O **Metastatistic** é uma plataforma web para análise exploratória, dashboards analíticos e execução de testes estatísticos validados contra o R puro utilizando o motor do **JASP**.

## Arquitetura

- **Frontend (`apps/web`)**: interface em **React + TypeScript** com gráficos **ECharts**, editores de relatórios com blocos de texto/gráfico/análise (incluindo exportação para PDF) e grade de dashboards arrastável com filtros globais e *cross-filter*.
- **API (`apps/api`)**: backend em **FastAPI** com **DuckDB** para ingestão de CSVs, execução de consultas SQL analíticas e salvamento de consultas derivadas como novos datasets.
- **Worker Estatístico (`engines/r-worker`)**: pool de workers em **R** com supervisor leve gerenciando fila, cache, timeouts e recuperação automática do motor JASP.

## Catálogo Estatístico

Suporta 10 análises conferidas contra o R puro: testes *t* (independente, pareado e uma amostra), ANOVA (incluindo blocos casualizados e pós-testes Tukey/Bonferroni/Holm), ANCOVA, correlação, regressão linear, regressão logística, qui-quadrado e estatísticas descritivas.
