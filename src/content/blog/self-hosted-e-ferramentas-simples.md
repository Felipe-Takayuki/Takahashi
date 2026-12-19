---
title: "Ferramentas simples, self-hosted e binários únicos"
description: "Por que Go com SQLite em modo WAL dá conta da maioria dos serviços pessoais e ferramentas internas sem infra complicada."
pubDate: 2026-12-18
tags: ["self-hosted", "arquitetura", "go", "sqlite"]
draft: false
---

Muita ferramenta pessoal morre por atrito operacional. Quando um organizador de tarefas ou um coletor de eventos pede cluster de banco, fila separada e meia dúzia de containers para subir, a vontade de manter aquilo em pé evapora na primeira atualização do sistema.

Nos meus projetos mais recentes acabei caindo sempre no mesmo desenho. O [Orga](/projetos/orga), o [Taiko Info](/projetos/taiko-info) e o [Diary](/projetos/diary) rodam como um único binário compilado em Go conversando com um SQLite local em modo WAL.

> Para um serviço pequeno, a arquitetura boa é a que você restaura em cinco minutos copiando um binário e um arquivo de banco.

## Onde o SQLite em modo WAL brilha

Para apps com dezenas ou centenas de requisições por minuto, especialmente quando há muita leitura e escrita concorrente moderada, `WAL` junto com um `busy_timeout` explícito resolve o problema de concorrência. Você sobe tudo sem manter um servidor PostgreSQL separado só para guardar tabela pequena.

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

## Quando vale trocar de abordagem

Tem projeto que pede mais. No [Monitoramento de Pragas com QGIS](/projetos/bicudos-qgis), onde preciso de consultas espaciais pesadas e escrita simultânea de vários serviços, uso PostgreSQL com PostGIS por causa da indexação GiST e da integração direta com clientes SIG.

O critério é o tamanho do problema real:

| Cenário | Escolha usual | Motivo |
|---|---|---|
| Site pessoal e blog | Astro + Caddy | Zero runtime dinâmico, cache imutável, RSS nativo |
| Ferramenta self-hosted | Go + SQLite (WAL) | Binário único, backup trivial em um arquivo |
| Dados geoespaciais / multiusuário | Node/Go + PostGIS | Índices espaciais e conector nativo com QGIS |

No meu setup atual, quando uma ferramenta começa a dar mais trabalho de infra do que o problema que ela resolve, eu simplifico para um binário em Go e um arquivo `.db` com backup direto.
