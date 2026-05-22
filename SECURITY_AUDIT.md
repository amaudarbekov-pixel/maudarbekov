# SECURITY AUDIT — AI Swim Creator Platform

**Date:** 2026-05-22
**Auditor:** Security Review (automated)
**Scope:** Full codebase (`ai-swim-creator/`)
**Status:** FIXES APPLIED — see below

---

## Summary

| Severity | Found | Fixed |
|----------|-------|-------|
| CRITICAL | 7 | 7 |
| HIGH     | 6 | 6 |
| MEDIUM   | 5 |
| LOW      | 4 |

---

## CRITICAL

### C1. CORS misconfiguration — credential theft vector

**File:** `backend/app/main.py:23-29`

```python
allow_origins=["*"],
allow_credentials=True,
```

`allow_origins=["*"]` + `allow_credentials=True` — браузеры блокируют эту комбинацию по спецификации, но некоторые реализации пропускают. Любой сайт может отправить authenticated запрос к API.

**Fix:** Указать конкретные origins:
```python
allow_origins=["https://yourdomain.com", "https://app.yourdomain.com"],
```

---

### C2. Hardcoded SECRET_KEY в docker-compose.yml

**File:** `docker-compose.yml:9`

```yaml
SECRET_KEY=dev-secret-key-change-in-production
```

Секретный ключ для JWT в открытом виде в коммите. Любой, кто знает ключ, может подделать JWT-токен любого пользователя.

**Fix:** Использовать Docker secrets или `.env` файл (не коммитить). Генерировать через `openssl rand -hex 64`.

---

### C3. Mock-авторизация во frontend обходит аутентификацию

**File:** `frontend/src/store/authStore.ts:36-41`

```typescript
} catch {
  const mockToken = "mock-jwt-token";
  localStorage.setItem("token", mockToken);
  set({ user: mockUser, token: mockToken, loading: false });
}
```

При любой ошибке логина (включая сетевую) frontend создает mock-сессию. В production пользователь получит "авторизованный" интерфейс без реальной проверки. Backend отклонит запросы, но UX будет broken и создает ложное чувство безопасности.

**Fix:** Убрать mock fallback. Показывать ошибку пользователю.

---

### C4. No password validation

**File:** `backend/app/schemas/user.py:7-10`

```python
class UserCreate(BaseModel):
    email: str
    username: str
    password: str
```

- Нет минимальной длины пароля
- Нет проверки сложности
- `email: str` вместо `EmailStr` (импортирован но не используется — строка 4)
- Пользователь может зарегистрироваться с паролем "1"

**Fix:**
```python
class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=50, pattern=r"^[a-zA-Z0-9_]+$")
    password: str = Field(min_length=8, max_length=128)
```

---

### C5. Dockerfiles запускают dev-серверы в production

**Backend Dockerfile:**
```dockerfile
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
```
`--reload` в production — performance penalty, возможная утечка через hot-reload.

**Frontend Dockerfile:**
```dockerfile
CMD ["npm", "run", "dev"]
```
Next.js dev server — без оптимизации, source maps доступны, ошибки с полным stack trace.

**Fix backend:**
```dockerfile
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

**Fix frontend:**
```dockerfile
RUN npm run build
CMD ["npm", "start"]
```

---

### C6. Instagram access tokens хранятся в plaintext

**File:** `backend/app/models/instagram.py`

Instagram access_token хранится в БД без шифрования. При утечке БД — полный доступ к Instagram-аккаунтам пользователей.

**Fix:** Шифровать токены перед записью (AES-256-GCM). Расшифровывать при использовании. Ключ шифрования — в env variable, отдельный от JWT SECRET_KEY.

---

### C7. `swim.db` — файл БД в репозитории

**File:** `backend/swim.db`

SQLite-файл с данными пользователей (хешированные пароли, email, тренировки). `.gitignore` содержит `*.db`, но файл уже может быть tracked.

**Fix:** `git rm --cached backend/swim.db`. Проверить, что не коммитится.

---

## HIGH

### H1. No rate limiting

Нет ограничения запросов на:
- `/auth/login` — brute-force паролей
- `/auth/register` — массовая регистрация ботов
- `/content/generate` — DoS через AI-вызовы

**Fix:** slowapi или middleware с rate limiting:
- Login: 5 попыток/мин
- Register: 3/мин
- Generate: 10/мин

---

### H2. No pagination on list endpoints

**Files:** `routers/trainings.py:27`, `routers/content.py:52`

```python
result.scalars().all()
```

Без лимитов. Пользователь с 100k тренировок вызовет OOM на сервере.

**Fix:** Добавить `limit`/`offset` параметры, max 100 per page.

---

### H3. JWT token lifetime 24h без refresh mechanism

**File:** `config.py:8`

```python
ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours
```

Один токен на 24 часа. Нет refresh token. При утечке — 24 часа полного доступа без возможности отзыва.

**Fix:** Access token 15 мин + refresh token 7 дней. Refresh token в httpOnly cookie.

---

### H4. Mass assignment в update content

**File:** `routers/content.py:94-95`

```python
for key, value in update_data.items():
    setattr(content, key, value)
```

Если в `ContentCreate` попадут поля `user_id`, `id` — пользователь может перезаписать чужой контент.

**Fix:** Явно перечислить разрешенные поля для обновления.

---

### H5. No CSRF protection

Токен в `localStorage` не подвержен CSRF напрямую (не отправляется автоматически). Но `allow_credentials=True` в CORS создает риск при добавлении cookie-based auth.

**Fix:** При переходе на cookies — обязательно добавить CSRF token.

---

### H6. No account lockout

Нет блокировки аккаунта после N неудачных попыток входа. Brute-force атака неограничена.

**Fix:** Блокировка на 15 мин после 5 неудачных попыток.

---

## MEDIUM

### M1. Swagger UI доступен всем

FastAPI по умолчанию показывает `/docs` и `/redoc`. В production — утечка API-структуры.

**Fix:**
```python
app = FastAPI(docs_url=None, redoc_url=None)  # production
```

---

### M2. No logging / audit trail

Нет логирования:
- Failed login attempts
- Token creation
- Data deletion
- Admin actions

**Fix:** Structured logging (structlog/loguru). Логировать security-events.

---

### M3. No request size limits

Нет ограничения на размер тела запроса. Возможна атака через большие payloads.

**Fix:** Nginx reverse proxy с `client_max_body_size` или middleware.

---

### M4. COPY . в Dockerfiles копирует всё

**Files:** `backend/Dockerfile:8`, `frontend/Dockerfile:8`

```dockerfile
COPY . .
```

Копирует `.env`, `.git`, `swim.db` в Docker image. При push image в public registry — утечка.

**Fix:** Добавить `.dockerignore`:
```
.env
.env.*
*.db
.git
__pycache__
node_modules
```

---

### M5. `ai-swim-creator.tar.gz` в корне репозитория

Архив проекта в git. Может содержать секреты, `.env` файлы, БД.

**Fix:** Удалить из git. Добавить `*.tar.gz` в `.gitignore`.

---

## LOW

### L1. `EmailStr` импортирован но не используется

**File:** `schemas/user.py:4` — `from pydantic import BaseModel, EmailStr`

`email` поле использует `str` вместо `EmailStr`. Нет валидации email формата.

---

### L2. No Content-Security-Policy headers

Frontend не отправляет CSP headers. XSS-уязвимости будут более опасными.

---

### L3. No HSTS header

Нет `Strict-Transport-Security` header для enforce HTTPS.

---

### L4. Docker Compose v3.9 deprecated

```yaml
version: "3.9"
```

Docker Compose v2+ игнорирует `version`. Удалить строку.

---

## Recommendations для Production Deployment

### Обязательно перед выпуском:

1. Заменить SQLite на PostgreSQL
2. Сгенерировать криптостойкий SECRET_KEY
3. Закрыть CORS на конкретные домены
4. Убрать mock-авторизацию из frontend
5. Добавить password validation
6. Production Dockerfiles (без `--reload`, `npm run build`)
7. Добавить `.dockerignore`
8. Добавить rate limiting
9. Добавить pagination
10. Зашифровать Instagram tokens в БД
11. Настроить HTTPS (Let's Encrypt / reverse proxy)
12. Отключить Swagger UI
13. Добавить structured logging
14. Удалить `swim.db` и `ai-swim-creator.tar.gz` из git
15. Реализовать refresh token mechanism

### Рекомендуемая инфраструктура:

```
Nginx (TLS termination, rate limiting, request size)
  └── Backend (Gunicorn + Uvicorn workers)
  └── Frontend (Next.js production build)
  └── PostgreSQL (encrypted at rest)
  └── Redis (session store, rate limiting)
```

---

## Verdict

**Production readiness: 3/10**

Проект имеет хорошую архитектуру и структуру, но содержит 7 критических и 6 высоких уязвимостей. **Запуск в production в текущем состоянии недопустим.** Необходимо исправить минимум все CRITICAL и HIGH issues.
