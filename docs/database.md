# Структура базы данных

## СУБД

SQLite 3, драйвер `better-sqlite3`. Файл БД: `data/stats.db` (в проде — `/app/data/stats.db`).

**Почему SQLite:**

- Нулевая конфигурация (один файл).
- Достаточно для интерактивного стенда с десятками прохождений в день.
- Легко бэкапить (`cp stats.db`).

## Таблица `sessions`

| Поле | Тип | Null | Описание |
|------|-----|------|----------|
| `id` | INTEGER PK | NO | Автоинкремент |
| `session_id` | TEXT | NO | Анонимный UUID прохождения |
| `role` | TEXT | NO | `study` или `work` |
| `started_at` | DATETIME | NO | Время начала прохождения (ISO 8601) |
| `finished_at` | DATETIME | NO | Время окончания |
| `score` | INTEGER | NO | Итоговый индекс (0–100) |
| `answers` | TEXT (JSON) | NO | Массив `[{ questionId, answerId, status }]` |
| `ip_hash` | TEXT | YES | SHA-256 хеш IP (16 символов) |

### Индексы

```sql
CREATE INDEX idx_sessions_finished_at ON sessions(finished_at);
CREATE INDEX idx_sessions_role ON sessions(role);
```

**Зачем:** ускоряют типовые запросы статистики — по времени и по ролям.

## Пример записи

```json
{
  "id": 42,
  "session_id": "lmkf8x3p-a2b9c",
  "role": "study",
  "started_at": "2026-09-27T14:15:00.000Z",
  "finished_at": "2026-09-27T14:32:15.000Z",
  "score": 92,
  "answers": "[{\"questionId\":1,\"answerId\":\"B\",\"status\":\"correct\"}]",
  "ip_hash": "a3f9e1b8c2d4e5f6"
}
```

## Инициализация

Схема создаётся автоматически в `server/src/db/database.ts`:

```sql
CREATE TABLE IF NOT EXISTS sessions (...);
CREATE INDEX IF NOT EXISTS idx_sessions_finished_at ...;
CREATE INDEX IF NOT EXISTS idx_sessions_role ...;
```

Проверка при старте: если таблицы нет — создаётся.

## Запросы статистики

### Всего прохождений

```sql
SELECT COUNT(*) FROM sessions;
```

### Распределение по ролям

```sql
SELECT role, COUNT(*) FROM sessions GROUP BY role;
```

### По дням

```sql
SELECT DATE(finished_at), COUNT(*) FROM sessions
GROUP BY DATE(finished_at) ORDER BY 1 DESC LIMIT 30;
```

### Средний балл

```sql
SELECT AVG(score) FROM sessions;
```

### Распределение по категориям

```sql
SELECT
  SUM(CASE WHEN score >= 85 THEN 1 ELSE 0 END) AS excellent,
  SUM(CASE WHEN score >= 60 AND score < 85 THEN 1 ELSE 0 END) AS good,
  SUM(CASE WHEN score >= 40 AND score < 60 THEN 1 ELSE 0 END) AS satisfactory,
  SUM(CASE WHEN score < 40 THEN 1 ELSE 0 END) AS poor
FROM sessions;
```

### Частые ошибки

Выполняется на сервере: достаём `answers` из всех записей, фильтруем `status = 'incorrect'`, группируем по `questionId:answerId`, сортируем по количеству.

## Миграция на PostgreSQL

Если потребуется (например, для кластера), схема переносится 1:1:

- `INTEGER PRIMARY KEY AUTOINCREMENT` → `SERIAL PRIMARY KEY`.
- `DATETIME` → `TIMESTAMPTZ`.
- `TEXT` для JSON → `JSONB`.

Драйвер: `pg`. Контроллеры меняются минимально.