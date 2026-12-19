---
title: "J4 Home Server"
summary: "Um Samsung Galaxy J4 antigo e sem root virou servidor doméstico privado com nuvem de arquivos, DNS ad-blocker e bot no Telegram usando Termux e Tailscale."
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

Um Samsung Galaxy J4 parado na gaveta não parece o melhor candidato para servidor. Ele tem Android 10, arquitetura ARM 32-bit, 1,8 GB de RAM, sem root e com bootloader bloqueado. Mesmo assim, com Termux e paciência, virou meu pequeno servidor doméstico privado.

O acesso remoto passa pelo Tailscale em modo *userspace*. Ele cria uma rede WireGuard privada e cuida dos certificados HTTPS/TLS sem exigir root nem abrir porta no roteador. Por cima do `tailscale serve`, subi o dufs como nuvem pessoal, com uma interface web customizada em arquivo único que mostra imagens e vídeos, envia pastas inteiras, faz busca e acompanha o espaço livre.

Na rede de casa, o aparelho também responde como bloqueador de anúncios. Um resolvedor local filtra cerca de 76 mil domínios via DNS-over-TLS dentro da tailnet para entrar direto no *DNS Privado* do Android, vigiado por um watchdog. Quando quero checar o celular de longe, um bot em Shell no Telegram devolve status, agenda lembretes, toca despertador remoto e até dispara foto com flash por um app auxiliar de 17 KB. Boa parte do repositório virou documentação das armadilhas do Android 10 nesse tipo de hardware apertado.
