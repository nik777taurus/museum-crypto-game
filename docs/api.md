# API

Базовый URL в продакшене: `http://your-domain/api`
В разработке: `http://localhost:5000/api`

## Формат ответов

Все ответы — JSON. Успех: `200 OK`. Ошибка: `4xx` / `5xx` с телом:

```json
{ "error": "Error message" }
```

## Игровые методы

### `GET /api/questions`

Возвращает список вопросов, отфильтрованных по роли.

**Query:**

- `role` (optional): `study` | `work`.

**Ответ:**

```json
[
  {
    "id": 1,
    "level": 1,
    "role": "any",
    "title": "Утро дома",
    "situation": "Друг присылает сообщение...",
    "question": "Что ты сделаешь?",
    "situationImage": "/images/situations/situation-1.png",
    "questionImage": "/images/questions/question-1.png",
    "iconId": "profile-2",
    "answers": [
      { "id": "A", "text": "Подтвердить вход", "score": 0, "status": "incorrect" },
      { "id": "B", "text": "Закрыть окно и спросить друга", "score": 10, "status": "correct" },
      { "id": "C", "text": "Отсканировать код еще раз", "score": 5, "status": "partial" }
    ]
  }
]
```

### `GET /api/questions/:level`

Возвращает вопрос по уровню с фильтром по роли.

**Path:** `level` (1–10).
**Query:** `role` (`study` | `work`).

**Пример:** `GET /api/questions/6?role=study`

### `POST /api/check-answer`

Проверяет ответ и возвращает фидбек.

**Тело:**

```json
{ "questionId": 1, "answerId": "B" }
```

**Ответ:**

```json
{
  "score": 10,
  "status": "correct",
  "feedback": "Верно, вы проверяете сообщение через другой канал.",
  "robotState": "happy"
}
```

### `POST /api/calculate-result`

Считает итоговый индекс по массиву ответов.

**Тело:**

```json
{
  "answers": [
    { "questionId": 1, "answerId": "B" },
    { "questionId": 2, "answerId": "A" }
  ]
}
```

**Ответ:**

```json
{
  "score": 92,
  "status": "Отличный результат",
  "color": "#00FF00",
  "promocode": "SAFE 2026"
}
```

### `POST /api/profile`

Возвращает сильные стороны и зоны риска.

**Тело:** `{ "answers": [...] }`.

**Ответ:**

```json
{
  "strengths": [
    { "id": "s0", "text": "Проверяете неожиданный вход.", "iconId": "profile-2" }
  ],
  "risks": [
    { "id": "r1", "text": "Один пароль может открыть несколько аккаунтов.", "iconId": "profile-2" }
  ]
}
```

## Статистика

### `POST /api/sessions`

Сохраняет результат прохождения в БД.

**Тело:**

```json
{
  "sessionId": "lmkf8x3p-a2b9c",
  "role": "study",
  "startedAt": "2026-09-27T14:15:00.000Z",
  "score": 92,
  "answers": [
    { "questionId": 1, "answerId": "B" }
  ]
}
```

**Ответ:**

```json
{ "success": true, "id": 42 }
```

### `GET /api/stats`

Сводная статистика для админки.

**Ответ:**

```json
{
  "total": 42,
  "byRole": [
    { "role": "study", "count": 30 },
    { "role": "work", "count": 12 }
  ],
  "byDate": [
    { "date": "2026-09-27", "count": 8 }
  ],
  "avgScore": 72,
  "scoreDistribution": {
    "excellent": 10,
    "good": 15,
    "satisfactory": 12,
    "poor": 5
  },
  "frequentErrors": [
    { "questionId": 2, "answerId": "A", "count": 12 }
  ],
  "recentSessions": [
    {
      "id": 42,
      "session_id": "lmkf8x3p",
      "role": "study",
      "score": 92,
      "started_at": "2026-09-27T14:15:00.000Z",
      "finished_at": "2026-09-27T14:32:15.000Z"
    }
  ]
}
```

## Служебные

### `GET /health`

Проверка работоспособности.

**Ответ:** `{ "status": "ok", "timestamp": "..." }`

## Коды ошибок

| Код | Причина |
|-----|---------|
| 400 | Некорректное тело запроса |
| 401 | Неверный `token` для админки |
| 404 | Ресурс не найден |
| 500 | Внутренняя ошибка |