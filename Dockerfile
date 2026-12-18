# Stage 1: Build estático com Astro
FROM node:22-alpine AS builder
WORKDIR /app

ARG SITE_URL=https://felipetakahashi.com
ENV SITE_URL=${SITE_URL}

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Servidor HTTP leve com Caddy
FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/dist /srv

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT:-8080}/" >/dev/null 2>&1 || exit 1
