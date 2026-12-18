---
title: "Ferramentas simples, self-hosted e binários únicos"
description: "Notas sobre por que Go + SQLite em modo WAL resolvem a maioria dos serviços pessoais e ferramentas internas sem infra complexa."
pubDate: 2026-12-18
tags: ["self-hosted", "arquitetura", "go", "sqlite"]
draft: false
---

Grande parte dos projetos pessoais e ferramentas internas morre não por falta de utilidade, mas por atrito operacional. Quando um organizador de tarefas ou um pequeno coletor de eventos exige um cluster de banco, fila separada e meia dúzia de serviços para subir, a vontade de manter o sistema em pé desaparece na primeira atualização de sistema operacional.

Nos últimos projetos que escrevi — como o [Orga](/projetos/orga), o [Taiko Info](/projetos/taiko-info) e o [Diary](/projetos/diary) — acabei convergindo para um padrão bem previsível: **um único binário compilado em Go** aliado a **SQLite local em modo WAL**.

> A melhor arquitetura para um serviço pequeno é aquela que você consegue restaurar em cinco minutos copiando um binário e um único arquivo de banco de dados.

## Onde o SQLite em modo WAL brilha

Para aplicações com dezenas ou centenas de requisições por minuto (e principalmente workloads com muita leitura e escrita concorrente moderada), habilitar `WAL` e configurar um `busy_timeout` explícito elimina quase toda a dor de cabeça de concorrência sem precisar gerenciar um servidor PostgreSQL separado:

```go
package storage

import (
	"database/sql"
	"fmt"
)

func OpenSQLite(path string) (*sql.DB, error) {
	db, err := sql.Open("sqlite", path)
	if err != nil {
		return nil, fmt.Errorf("abrir sqlite: %w", err)
	}

	pragmas := []string{
		"PRAGMA journal_mode = WAL;",
		"PRAGMA synchronous = NORMAL;",
		"PRAGMA busy_timeout = 5000;",
		"PRAGMA foreign_keys = ON;",
	}

	for _, p := range pragmas {
		if _, err := db.Exec(p); err != nil {
			_ = db.Close()
			return nil, fmt.Errorf("aplicar %s: %w", p, err)
		}
	}

	return db, nil
}
```

## Quando faz sentido trocar de abordagem

Simplicidade não significa teimosia. Quando o domínio exige **consultas espaciais complexas** ou múltiplos serviços escrevendo pesado ao mesmo tempo — como no [Monitoramento de Pragas com QGIS](/projetos/bicudos-qgis) — o **PostgreSQL com PostGIS** continua sendo a escolha certa pela indexação GiST e pela integração direta com clientes SIG.

O ponto é escolher complexidade **por necessidade do problema**, nunca por padrão de projeto:

| Cenário | Escolha usual | Motivo |
|---|---|---|
| Site pessoal e blog | Astro + Caddy | Zero runtime dinâmico, cache imutável, RSS nativo |
| Ferramenta self-hosted | Go + SQLite (WAL) | Binário único, backup trivial em um arquivo |
| Dados geoespaciais / multiusuário | Node/Go + PostGIS | Índices espaciais e conector nativo com QGIS |

Manter a pilha pequena libera tempo para o que importa: resolver o problema real e conseguir manter o software funcionando anos depois.
