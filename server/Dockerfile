# ===== Этап 1: сборка =====
FROM node:20-bookworm-slim AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ===== Этап 2: продакшн =====
FROM node:20-bookworm-slim

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Копируем собранный JS
COPY --from=builder /app/dist ./dist

# Копируем админ-файлы и Swagger-спецификацию
COPY --from=builder /app/src/admin ./dist/admin
COPY docs ./docs

RUN mkdir -p /app/data

ENV NODE_ENV=production
ENV PORT=5000
ENV DB_PATH=/app/data/stats.db

EXPOSE 5000

CMD ["node", "dist/index.js"]