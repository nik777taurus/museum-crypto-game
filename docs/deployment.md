# Развёртывание на сервере

## Требования к серверу

| Параметр | Минимум | Рекомендуется |
|----------|---------|---------------|
| CPU | 1 vCPU | 2 vCPU |
| RAM | 1 GB | 2 GB |
| Диск | 10 GB SSD | 20 GB SSD |
| ОС | Ubuntu 22.04 LTS | Ubuntu 24.04 LTS |
| Docker | 24+ | 27+ |
| Порт 80 | свободен | — |

## Подготовка сервера

### 1. Подключение

```bash
ssh user@your-server-ip
```

### 2. Установка Docker

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
newgrp docker
```

### 3. Проверка

```bash
docker --version
docker compose version
```

## Развёртывание

### Вариант A: сборка на сервере

```bash
# Клонировать репозиторий
git clone <URL-репозитория>
cd museum-crypto-game

# Настроить .env
cp .env.example .env
nano .env  # задать сильный ADMIN_TOKEN и случайный IP_SALT

# Собрать и запустить
docker compose up -d --build
```

### Вариант B: готовые образы из registry

Если образы собраны локально и загружены в Docker Hub:

```bash
# На локальной машине
docker tag museum-crypto-game-server your-dockerhub-user/crypto-game-server:latest
docker push your-dockerhub-user/crypto-game-server:latest
# То же для client

# На сервере
docker pull your-dockerhub-user/crypto-game-server:latest
docker pull your-dockerhub-user/crypto-game-client:latest
docker compose up -d
```

## Настройка HTTPS (опционально)

Для работы через домен с SSL рекомендую использовать Caddy вместо Nginx:

1. Замените `client/nginx.conf` на `Caddyfile`.
2. В `docker-compose.yml` добавьте сервис `caddy` на портах 80/443.
3. Caddy автоматически получит сертификат Let's Encrypt.

**Альтернатива:** использовать Cloudflare Proxy для SSL без настройки на сервере.

## Обновление на сервере

```bash
cd museum-crypto-game
git pull origin main
docker compose down
docker compose up -d --build
```

## Бэкап

Настройте cron на ежедневный бэкап БД:

```bash
crontab -e
```

Добавьте:

```cron
0 3 * * * docker cp crypto-game-server:/app/data/stats.db /backup/stats-$(date +\%Y\%m\%d).db
```

## Мониторинг

- **Health-check:** `curl http://your-server/health`
- **Docker:** `docker compose ps`
- **Логи:** `docker compose logs -f --tail=100`

## Откат

Если новая версия сломалась:

```bash
git log --oneline
git checkout <previous-commit>
docker compose up -d --build
```