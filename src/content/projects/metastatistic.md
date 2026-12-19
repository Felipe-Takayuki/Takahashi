---
title: "Metastatistic"
summary: "Aplicação web para consultas SQL em DuckDB, dashboards interativos e testes estatísticos em R usando o motor do JASP."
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

O Metastatistic junta análise exploratória, dashboards e testes estatísticos confiáveis em uma interface web única. Para não reimplementar cálculo estatístico na mão e torcer para as casas decimais baterem, liguei o sistema direto ao motor do JASP rodando sobre R.

A arquitetura se divide em três pastas claras:

- Em `apps/web`, o frontend em React e TypeScript renderiza gráficos com ECharts, oferece uma grade arrastável com filtros globais e *cross-filter*, e monta relatórios em blocos de texto, gráfico e análise com exportação para PDF.
- Em `apps/api`, o FastAPI usa DuckDB para ingerir CSVs, rodar SQL analítico rápido e salvar consultas derivadas como novos datasets.
- Em `engines/r-worker`, um supervisor leve controla um pool de workers em R com fila, cache, timeouts e recuperação automática caso o processo do JASP trave.

Hoje o catálogo cobre 10 análises conferidas contra o R puro. São testes *t* (independente, pareado e uma amostra), ANOVA (incluindo blocos casualizados com pós-testes Tukey, Bonferroni e Holm), ANCOVA, correlação, regressão linear, regressão logística, qui-quadrado e estatísticas descritivas.
