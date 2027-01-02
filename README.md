# Маршрут цифрового дня

Интерактивная игра Музея криптографии по цифровой безопасности. Проводит игрока через 10 повседневных ситуаций, оценивает индекс цифровой безопасности и выдаёт персональные рекомендации.

## Демо

- Фронтенд (Vercel): [https://museum-crypto-game.vercel.app](https://museum-crypto-game.vercel.app)
- API (Render): [https://museum-crypto-server.onrender.com/api-docs](https://museum-crypto-server.onrender.com/api-docs)
- Админка: [https://museum-crypto-game.vercel.app/admin?token=museum-admin-2026](https://museum-crypto-game.vercel.app/admin?token=museum-admin-2026)

## Материалы

- [Макет в Figma](https://www.figma.com/design/mCmIeuJ0mh4EBwZWM6OaMe/Museum?node-id=0-1)
- [Бриф Музея криптографии](https://docs.google.com/document/d/16-V4E5MRpZKJ1pskg3rA0LbIAzLeSs6O/edit)
- [Брендбук](./docs/brandbook.pdf)
- [Презентация защиты проекта](./docs/presentation.pdf)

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

## Примечания

- **Render Free Tier**: сервер засыпает после 15 минут простоя, пробуждение ~1 минута. При первом открытии демо может быть задержка.
- **SQLite на Render**: файловая система эфемерна — статистика и изменения сценариев теряются при засыпании/пробуждении. Демо сохраняет данные только в рамках сессии.
- **CORS**: сервер разрешает все источники (`app.use(cors())`), фронтенд Vercel проксирует `/api`, `/admin`, `/api-docs` через `client/vercel.json`.

## Лицензия

Проприетарная. Все права принадлежат Музею криптографии.
