---
title: "Omarchoid"
summary: "Launcher Android minimalista em lista vertical para usar com uma mão, com 29 temas compatíveis com Omarchy, importação TOML e busca rápida estilo terminal."
role: "Autor & Mantenedor"
category: "Mobile & Desktop"
visibility: "public"
status: "active"
featured: true
order: 3
year: 2026
stack: ["Kotlin", "Jetpack Compose", "Material 3", "TOML", "Android SDK"]
repos: ["Felipe-Takayuki/omarchoid"]
links:
  github: "https://github.com/Felipe-Takayuki/omarchoid"
  release: "https://github.com/Felipe-Takayuki/omarchoid/releases"
---

Alcance de polegar importa mais do que uma grade cheia de ícones coloridos. Construí o Omarchoid em Kotlin e Jetpack Compose para transformar a tela inicial do Android em uma lista vertical simples, com a cara e o ritmo de terminal do Omarchy.

Na lateral direita fica a barra alfabética (`★`, `A-Z`, `#`) com feedback tátil para pular direto para qualquer app sem trocar de mão. O visual vem com 29 temas embutidos e importa paletas `colors.toml` do próprio Omarchy, sempre usando JetBrains Mono. Dá para escolher entre ícones *Omarchy Tinted*, originais ou o modo *Terminal Text-Only*, além de ajustar o estilo dos cantos.

Quando digito `:`, abre um overlay instantâneo. Ele faz busca fuzzy tolerante a acentos, resolve conta aritmética na hora e aceita comandos para trocar tema, wallpaper ou modo de ícone. Para evitar ficar abrindo a gaveta de notificações o tempo todo, o `NotificationListenerService` mostra prévias e contagens direto nos itens da Home, enquanto a sincronização de wallpaper mantém a tela inicial e a tela de bloqueio alinhadas.
