# Работа со статистикой

## Доступ к админке

**URL:** `http://your-domain/admin?token=YOUR_TOKEN`

Токен задаётся в `.env`:

```
ADMIN_TOKEN=museum-admin-2026
```

## Что показывается

1. **Всего прохождений** — общее количество завершённых игр.
2. **Средний балл** — средний индекс цифровой безопасности.
3. **Распределение по результатам:**
   - Отличный (85–100)
   - Хороший (60–84)
   - Удовлетворительный (40–59)
   - Низкий (0–39)
4. **Распределение по ролям:** «Учусь» / «Работаю».
5. **Прохождения по дням** (последние 30).
6. **Частые ошибки** — топ-20 сочетаний вопроса и неправильного ответа.
7. **Последние 50 прохождений** — таблица с временем, ролью, баллом.

## Автообновление

Страница обновляет данные каждые 30 секунд. Кнопка «обновить» рядом с заголовком — принудительное обновление.

## Прямой доступ к данным

### Через SQLite CLI

```bash
docker exec -it crypto-game-server sh
apk add sqlite  # если нет
sqlite3 /app/data/stats.db

sqlite> SELECT COUNT(*) FROM sessions;
sqlite> SELECT role, COUNT(*) FROM sessions GROUP BY role;
```

### Через API

```bash
curl http://your-domain/api/stats
```

### Прямой запрос к БД

```bash
# Скопировать БД из контейнера
docker cp crypto-game-server:/app/data/stats.db ./stats.db

# Открыть локально
sqlite3 stats.db
```

## Экспорт данных

### Через SQLite

```sql
.mode csv
.headers on
.output sessions.csv
SELECT * FROM sessions;
.output stdout
```

### Через Python

```python
import sqlite3
import pandas as pd

conn = sqlite3.connect('stats.db')
df = pd.read_sql_query('SELECT * FROM sessions', conn)
df.to_excel('stats.xlsx', index=False)
```

## Анализ частых ошибок

```sql
-- Простой вывод всех неправильных ответов
SELECT
  json_extract(value, '$.questionId') AS question_id,
  json_extract(value, '$.answerId') AS answer_id,
  COUNT(*) AS errors
FROM sessions, json_each(answers)
WHERE json_extract(value, '$.status') = 'incorrect'
GROUP BY question_id, answer_id
ORDER BY errors DESC;
```

## Резервное копирование

Настройте cron:

```cron
0 3 * * * docker cp crypto-game-server:/app/data/stats.db /backup/stats-$(date +\%Y\%m\%d).db
```

Старые бэкапы удаляйте командой:

```cron
0 4 * * * find /backup -name "stats-*.db" -mtime +30 -delete
```

## Обезличивание

Все данные анонимны:

- `session_id` — генерируется на клиенте, не привязан к пользователю.
- `ip_hash` — SHA-256 с солью, не восстанавливается.
- Персональные данные не собираются.

Соблюдается 152-ФЗ (персональные данные не обрабатываются).