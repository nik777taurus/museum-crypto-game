# Локальный запуск

## Требования

- Node.js 20 LTS
- npm 10+
- Git

## Шаги

### 1. Клонирование

```bash
git clone <URL-репозитория>
cd museum-crypto-game
```

### 2. Установка сервера

```bash
cd server
npm install
```

### 3. Настройка `.env` (опционально)

Создайте `server/.env`:

```
PORT=5000
ADMIN_TOKEN=museum-admin-2026
IP_SALT=change-me
```

Если `.env` нет — используются значения по умолчанию.

### 4. Запуск сервера

```bash
npm run dev
```

Ожидаемый вывод:

```
[INFO] ts-node-dev ver. 2.0.0
[db] Создана папка для БД: .../server/data
Server is running on port 5000
Admin panel: http://localhost:5000/admin?token=museum-admin-2026
```

### 5. Установка клиента

В новом терминале:

```bash
cd ../client
npm install
```

### 6. Запуск клиента

```bash
npm run dev
```

Ожидаемый вывод:

```
VITE v7.x.x  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### 7. Открыть приложение

Перейдите на http://localhost:3000/

## Проверка

1. Стартовый экран → «Начать игру».
2. Выбор роли → «Дальше».
3. Пройти 10 уровней.
4. Проверить `/results`, `/profile`, `/memo`, `/checklist`, `/final`.
5. Проверить админку: http://localhost:5000/admin?token=museum-admin-2026 — должна появиться запись о прохождении.

## Частые проблемы

**`better-sqlite3` не устанавливается.**

- Проверьте, что Node.js = 20.x (`node -v`).
- При использовании nvm-windows: `nvm use 20.18.0`.

**Порт 5000 занят.**

- Измените `PORT` в `server/.env`.
- Или остановите старый процесс: `netstat -ano | findstr ":5000"`.

**PowerShell не находит `node`.**

- Используйте CMD или перезапустите PowerShell.
- Проверьте PATH: `where.exe node`.