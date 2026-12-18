---
title: "Monitoramento de Pragas (QGIS)"
summary: "Ecossistema offline-first (app Flutter + API Node/TypeScript com PostgreSQL/PostGIS) para coleta georreferenciada de pragas agrícolas e integração direta com QGIS."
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

Sistema composto por um aplicativo mobile offline-first em **Flutter** (`app-bicudos`) e uma API geoespacial em **Node.js / TypeScript** (`backend-bicudos`) sobre **PostgreSQL + PostGIS**, projetado para registro de pragas em campo e análise direta em SIGs como o **QGIS**.

## Aplicativo de Campo (Flutter)

- **Coleta ágil e offline-first**: arquitetura limpa com Riverpod e SQLite local, contagem rápida de insetos (`+1`, `+5`, `+10`, `+20`, `+50`), captura de coordenadas GPS (WGS 84 / EPSG:4326) e registro de cultura, talhão e estágio da lavoura.
- **Mapa e filtros**: visualização espacial sobre OpenStreetMap com marcadores proporcionais à severidade da infestação.
- **Exportação SIG pronta para uso**: geração de **GeoJSON (RFC 7946)**, pacote **GeoJSON + estilo `.qml`** com círculos graduados e rótulos para QGIS, **CSV com WKT** e **KML** para Google Earth.

## Backend Geoespacial (TypeScript + PostGIS)

- **Persistência espacial nativa**: armazenamento compatível com conector direto do QGIS ao PostgreSQL/PostGIS, indexação espacial GiST/R-Tree e sincronização em lote (`POST /api/v1/pest-records/sync`).
- **Segurança e camadas**: separação entre Controllers, Services e Repositories (Prisma ORM), validação estrita com Zod, JWT com refresh tokens revogáveis, RBAC (`ADMIN`, `AGRONOMIST`, `OPERATOR`), Bcrypt, Helmet e rate limiting.
