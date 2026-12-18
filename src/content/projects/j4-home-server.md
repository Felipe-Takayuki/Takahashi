---
title: "J4 Home Server"
summary: "Transformação de um smartphone Android antigo e bloqueado em servidor doméstico privado com nuvem pessoal, DNS ad-blocker e bot no Telegram via Termux + Tailscale."
role: "Autor"
category: "Sistemas & CLI"
visibility: "public"
status: "maintained"
featured: false
order: 6
year: 2026
stack: ["Shell", "Python", "Termux", "Tailscale", "dufs", "DNS-over-TLS"]
repos: ["Felipe-Takayuki/j4-home-server"]
links:
  github: "https://github.com/Felipe-Takayuki/j4-home-server"
---

Projeto prático e guia de engenharia para reaproveitar um Samsung Galaxy J4 (Android 10, ARM 32-bit, 1,8 GB de RAM, sem root e sem bootloader desbloqueado) como um pequeno **servidor doméstico privado**.

## Componentes do Stack

- **Rede privada sem portas abertas**: **Tailscale** em modo *userspace* provendo rede WireGuard e certificados HTTPS/TLS sem depender de root ou abrir portas no roteador.
- **Nuvem pessoal**: servidor de arquivos **dufs** exposto via `tailscale serve` com Web UI customizada em arquivo único (visualizador de imagens/vídeos, upload de pastas, busca e painel de armazenamento).
- **DNS Ad-Blocker**: resolvedor local com lista de ~76 mil domínios servido via **DNS-over-TLS** na tailnet para uso no *DNS Privado* do Android, acompanhado de watchdog.
- **Automação via Telegram & Documentação**: bot em Shell para status do aparelho, lembretes, despertador remoto e captura de foto com flash via app auxiliar de 17 KB — além de documentação extensa sobre armadilhas do Android 10 em hardware limitado.
