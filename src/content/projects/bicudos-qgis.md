---
title: "Bicudos - Monitoramento de Pragas"
summary: "App Flutter offline-first e API Node/TypeScript com PostgreSQL/PostGIS para registrar pragas em campo com GPS e levar tudo direto para o QGIS."
role: "Autor"
category: "AgTech & IA"
visibility: "public"
status: "completed"
featured: true
order: 4
year: 2026
stack: ["Flutter", "TypeScript", "PostgreSQL", "PostGIS", "Prisma", "QGIS"]
repos: ["Felipe-Takayuki/app-bicudos", "Felipe-Takayuki/backend-bicudos"]
links:
  github: "https://github.com/Felipe-Takayuki/app-bicudos"
---

No meio da lavoura quase nunca tem sinal confiável, então a coleta de dados precisa funcionar primeiro no bolso. Separei o projeto em duas peças: o app `app-bicudos` em Flutter para o trabalho offline e a API `backend-bicudos` em Node.js e TypeScript com PostgreSQL e PostGIS.

No celular, o app usa Riverpod e SQLite local. Quem está contando inseto no talhão tem botões rápidos (`+1`, `+5`, `+10`, `+20`, `+50`), grava a coordenada GPS em WGS 84 (EPSG:4326) e anota cultura, talhão e estágio da lavoura. O mapa sobre OpenStreetMap desenha marcadores proporcionais à severidade da infestação. Na hora de tirar esses dados do aparelho, saem arquivos prontos para análise: GeoJSON (RFC 7946), pacote GeoJSON com estilo `.qml` já configurado com círculos graduados e rótulos para o QGIS, CSV com WKT e KML para o Google Earth.

Do lado do servidor, o PostGIS permite ligar o QGIS direto no banco, usando índices espaciais GiST/R-Tree para acelerar consultas. A sincronização dos registros offline entra em lote por `POST /api/v1/pest-records/sync`. Mantive a API dividida em Controllers, Services e Repositories com Prisma ORM, validação estrita em Zod e controle de acesso por papéis (`ADMIN`, `AGRONOMIST`, `OPERATOR`). A autenticação usa JWT com refresh tokens revogáveis, além de Bcrypt, Helmet e rate limiting.
