---
title: "Adamas"
summary: "Aplicação web desenvolvida em equipe com backend REST em Go e frontend em Vue para gestão de usuários e instituições."
role: "Desenvolvedor em Equipe"
category: "Web & Dados"
visibility: "public"
status: "completed"
featured: false
order: 11
year: 2024
stack: ["Go", "Vue", "SQL", "REST API"]
repos: ["Adamas-Projects/Adamas-BackEnd", "Adamas-Projects/Adamas-FrontEnd"]
links:
  github: "https://github.com/Adamas-Projects/Adamas-BackEnd"
---

O **Adamas** foi construído em equipe reunindo uma API REST em **Go** (`Adamas-BackEnd`) e uma interface web em **Vue** (`Adamas-FrontEnd`), apoiadas por modelagem relacional em SQL.

## Estrutura

- **Backend em Go**: endpoints para cadastro e autenticação de usuários e instituições (`POST /create`, `POST /login`, `POST /create/institution`), com script de esquema em `adamas_db.sql`.
- **Frontend em Vue**: interface web conectada à API para fluxos de acesso e operação do sistema.
