# Маршрут цифрового дня

Интерактивная игра Музея криптографии по цифровой безопасности. Проводит игрока через 10 повседневных ситуаций, оценивает индекс цифровой безопасности и выдаёт персональные рекомендации.

## Быстрый старт

### Через Docker (рекомендуется)

```bash
git clone <URL-репозитория>
cd museum-crypto-game
cp .env.example .env
docker compose up --build
```

Откройте http://localhost/

### Локально

```bash
# Терминал 1 — сервер
cd server
npm install
npm run dev

# Терминал 2 — клиент
cd client
npm install
npm run dev
```

Откройте http://localhost:3000/

## Документация

- [Архитектура](docs/architecture.md)
- [Стек технологий](docs/stack.md)
- [Локальный запуск](docs/local-setup.md)
- [Запуск через Docker](docs/docker.md)
- [Развёртывание на сервере](docs/deployment.md)
- [Структура БД](docs/database.md)
- [API](docs/api.md)
- [OpenAPI-спецификация](docs/openapi.yaml)
- [Работа со статистикой](docs/statistics.md)
- [Добавление игровых сценариев](docs/scenarios.md)
- [Обновление приложения](docs/update.md)

## Доступ к админке

- URL: http://localhost/admin?token=museum-admin-2026
- Токен задаётся в `.env` (`ADMIN_TOKEN`)

## Структура проекта

```
museum-crypto-game/
├── client/              # React SPA
├── server/              # Node.js + Express + SQLite
├── docs/                # документация
├── data/                # SQLite-файл (создаётся автоматически)
├── docker-compose.yml
├── .env.example
└── README.md
```

## Требования

- Node.js 20 LTS
- npm 10+
- Docker 24+ (для продакшена)

## Лицензия

Проприетарная. Все права принадлежат Музею криптографии.