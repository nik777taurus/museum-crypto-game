# Запуск через Docker

## Требования

- Docker Desktop 24+ (Windows, macOS) или Docker Engine 24+ (Linux).
- Docker Compose 2.20+.

## Шаги

### 1. Клонирование и настройка

```bash
git clone <URL-репозитория>
cd museum-crypto-game
cp .env.example .env
```

При необходимости отредактируйте `.env`:

```
ADMIN_TOKEN=your-strong-token
IP_SALT=random-string-for-ip-hashing
```

### 2. Сборка и запуск

```bash
docker compose up --build
```

Первый запуск занимает 2–5 минут (скачивание базовых образов + сборка).

### 3. Открыть приложение

- Клиент: http://localhost/
- API: http://localhost:5000/health
- Админка: http://localhost/admin?token=your-token

## Архитектура в Docker

- `crypto-game-client` — Nginx + статика клиента.
- `crypto-game-server` — Node.js + SQLite.
- `crypto-game-data` — volume с БД (`/app/data`).
- `crypto-game-net` — bridge-сеть для взаимодействия.

## Остановка и удаление

```bash
# Остановить (данные сохраняются)
docker compose down

# Полностью удалить, включая volume с БД
docker compose down -v

# Удалить образы
docker image rm museum-crypto-game-client museum-crypto-game-server
```

## Логи

```bash
# Все сервисы
docker compose logs -f

# Только сервер
docker compose logs -f server

# Только клиент
docker compose logs -f client
```

## Бэкап БД

```bash
# Скопировать БД из volume
docker cp crypto-game-server:/app/data/stats.db ./backup-stats.db

# Восстановить
docker cp ./backup-stats.db crypto-game-server:/app/data/stats.db
docker compose restart server
```

## Частые проблемы

**Windows: «Path is not shared from the host».**

- Откройте Docker Desktop → Settings → Resources → File Sharing.
- Добавьте диск `D:` или конкретную папку проекта.
- Или используйте именованный volume (уже настроен в `docker-compose.yml`).

**Образы не скачиваются.**

- Настройте зеркала Docker Hub:
  Docker Desktop → Settings → Docker Engine → добавьте `registry-mirrors`.

**Порт 80 занят.**

- Измените в `docker-compose.yml`:

  ```yaml
  ports:
    - "8080:80"
  ```

- Откройте http://localhost:8080/