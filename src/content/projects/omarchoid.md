---
title: "Omarchoid"
summary: "Launcher Android minimalista de lista vertical focado em uso com uma mão, com temas TOML compatíveis com Omarchy e busca rápida estilo terminal."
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

O **Omarchoid** traz a ergonomia de um launcher minimalista de lista vertical para uso com uma mão combinada à identidade visual e ao fluxo rápido estilo terminal do **Omarchy**.

## Principais Recursos

- **Uso com uma mão**: lista vertical de favoritos e barra alfabética lateral (`★`, `A–Z`, `#`) com feedback tátil para alcançar qualquer aplicativo com o polegar.
- **29 temas pré-empacotados + importação TOML**: suporte nativo a paletas `colors.toml` do Omarchy, tipografia **JetBrains Mono** embutida e estilos configuráveis de cantos e ícones (*Omarchy Tinted*, originais ou *Terminal Text-Only*).
- **Busca e comandos rápidos (`:`)**: overlay instantâneo com busca fuzzy tolerante a acentos, calculadora aritmética inline e comandos diretos para trocar tema, wallpaper ou modo de ícones.
- **Notificações inline e papel de parede**: integração com `NotificationListenerService` exibindo prévias e contagem nos próprios itens da Home, além de sincronização de wallpaper com a tela do sistema e de bloqueio.
