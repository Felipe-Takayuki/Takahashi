---
title: "Adamas"
summary: "Aplicação web feita em equipe, com API REST em Go e frontend em Vue para cadastro e acesso de usuários e instituições."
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

Construímos o Adamas em equipe dividindo o código em dois repositórios separados: `Adamas-BackEnd` em Go e `Adamas-FrontEnd` em Vue. A ideia era manter a API REST desacoplada da interface enquanto todos trabalhavam em paralelo nos fluxos de cadastro e autenticação.

Do lado do servidor, o backend em Go expõe rotas diretas para criação de conta, login e registro de instituições (`POST /create`, `POST /login` e `POST /create/institution`), com o esquema relacional versionado no arquivo `adamas_db.sql`. Poucas rotas. Nada de abstração desnecessária para um projeto desse porte.

No navegador, o frontend em Vue consome esses endpoints e cuida das telas de entrada e operação do sistema sem depender de lógica duplicada no cliente.
