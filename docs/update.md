# Обновление приложения

## Сценарий A: обновление контента (тексты, картинки)

### Только вопросы и тексты

1. Откройте `server/src/data/questions.ts`.
2. Внесите изменения.
3. Перезапустите сервер:

   ```bash
   docker compose restart server
   ```

   Или локально — `ts-node-dev` подхватит изменения сам.

### Только картинки

1. Замените файлы в `client/public/images/...`.
2. Если работаете в Docker — пересоберите клиент:

   ```bash
   docker compose up -d --build client
   ```

3. Локально — обновите страницу (Vite отдаст новые картинки).

## Сценарий B: обновление кода

### Локально

```bash
git pull origin main

# Сервер
cd server
npm install
npm run dev

# Клиент (в новом окне)
cd client
npm install
npm run dev
```

### В Docker

```bash
cd museum-crypto-game
git pull origin main
docker compose down
docker compose up --build -d
```

`--build` гарантирует пересборку образов с новым кодом. `-d` — запуск в фоне.

### На сервере

```bash
ssh user@server
cd /path/to/museum-crypto-game
git pull origin main
docker compose down
docker compose up -d --build
```

## Сценарий C: обновление зависимостей

### Клиент

```bash
cd client
npm outdated            # посмотреть устаревшие
npm update              # обновить в рамках semver
# или явно:
npm install react@latest react-dom@latest
```

Проверьте `npm run build` — если падает, откатите.

### Сервер

```bash
cd server
npm outdated
npm update
```

Для `better-sqlite3` проверьте совместимость с вашей версией Node.

## Откат

Если обновление сломало приложение:

```bash
# Посмотреть историю
git log --oneline

# Откатиться к рабочему коммиту
git checkout <commit-hash>

# Пересобрать
docker compose up -d --build
```

**Важно:** откат кода не откатывает данные в БД. Если схема изменилась — может потребоваться миграция.

## Миграция БД

При изменении схемы (например, добавлении поля):

1. **Сделайте бэкап:**

   ```bash
   docker cp crypto-game-server:/app/data/stats.db ./backup-before-migration.db
   ```

2. **Напишите миграцию:**

   ```sql
   ALTER TABLE sessions ADD COLUMN new_field TEXT;
   ```

3. **Примените вручную** через `sqlite3` в контейнере:

   ```bash
   docker exec -it crypto-game-server sh
   sqlite3 /app/data/stats.db
   sqlite> ALTER TABLE sessions ADD COLUMN new_field TEXT;
   ```

4. **Проверьте** через админку.

## Обновление без простоя (Zero Downtime)

Для интерактивного стенда в музее простой в 10–30 секунд критичен, если игра идёт. Есть два подхода:

### Подход 1: обновление ночью

Согласуйте с администратором музея время, когда стенд не используется, и обновляйтесь тогда.

### Подход 2: blue-green через два контейнера

Запускаете новый контейнер на порту 8080, тестируете, переключаете Nginx-прокси, гасите старый.

**Пример:**

```yaml
services:
  server-green:
    build: ./server
    ports:
      - "5001:5000"
  server-blue:
    build: ./server
    ports:
      - "5002:5000"
```

В `client/nginx.conf`:

```nginx
location /api/ {
  proxy_pass http://server-green:5000/api/;
}
```

Меняете на `server-blue` — и всё.

## Проверка после обновления

1. Откройте `http://your-domain/`.
2. Проверьте `/health`.
3. Пройдите один уровень.
4. Проверьте админку.
5. Проверьте, что данные не потерялись: `SELECT COUNT(*) FROM sessions`.

## Регламент обновления

Рекомендую такой workflow:

1. **Разработка** — в отдельной ветке `feature/xxx`.
2. **Тестирование** — локально + в staging-окружении.
3. **Ревью** — merge в `main`.
4. **Деплой** — по расписанию, в нерабочие часы музея.
5. **Мониторинг** — проверка логов 15 минут после деплоя.
6. **Бэкап** — перед каждым деплоем.