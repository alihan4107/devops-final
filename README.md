# DevOps Final Project

## Описание

Node.js-приложение с Docker Compose, CI/CD и мониторингом через Prometheus и Grafana.

Приложение предоставляет три HTTP-маршрута:

- `GET /` — главная страница, возвращает `DevOps Final Project`;
- `GET /health` — проверка состояния, возвращает JSON `{ "status": "ok" }`;
- `GET /metrics` — экспорт метрик в формате Prometheus (через `prom-client`).

## Стек технологий

- Node.js 20
- Express
- prom-client
- Docker
- Docker Compose
- GitHub Actions
- GitHub Container Registry (GHCR)
- Prometheus
- Grafana

## Структура проекта

```
devops-final/
├── .github/
│   └── workflows/
│       └── ci-cd.yml            # пайплайн lint → test → build & push в GHCR
├── app/
│   ├── src/
│   │   ├── app.js               # Express-приложение + метрики
│   │   └── server.js            # запуск HTTP-сервера
│   ├── tests/
│   │   ├── app.test.js          # тесты маршрутов /, /health, /metrics
│   │   └── postgres.test.js     # тест подключения к PostgreSQL (опционально)
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── eslint.config.cjs
│   └── package.json
├── prometheus/
│   ├── Dockerfile
│   └── prometheus.yml           # scrape-конфиг: таргет app:3000
├── docker-compose.yml           # app + prometheus + grafana
├── .gitignore
└── README.md
```

## Локальный запуск

### 1. Установка зависимостей Node.js

```bash
cd app
npm install
cd ..
```

### 2. Локальная проверка кода и тестов

```bash
cd app
npm run lint
npm test
cd ..
```

### 3. Запуск через Docker Compose

```bash
docker compose config --quiet        # проверка синтаксиса compose-файла
docker compose up -d --build         # сборка и запуск трёх сервисов
docker compose ps                    # статус контейнеров
```

После запуска доступны:

| Сервис      | URL                       | Назначение                       |
|-------------|---------------------------|----------------------------------|
| app         | http://localhost:3000     | Node.js-приложение               |
| app /health | http://localhost:3000/health | Проверка состояния           |
| app /metrics| http://localhost:3000/metrics | Метрики Prometheus           |
| Prometheus  | http://localhost:9090     | Сбор метрик, Targets            |
| Grafana     | http://localhost:3001     | Дашборды (admin / admin)        |

### 4. Проверка маршрутов (PowerShell)

```powershell
Invoke-WebRequest -UseBasicParsing http://localhost:3000/
Invoke-RestMethod http://localhost:3000/health
(Invoke-WebRequest -UseBasicParsing http://localhost:3000/metrics).Content
```

### 5. Просмотр логов

```bash
docker compose logs --tail=50 app
docker compose logs --tail=50 prometheus
docker compose logs --tail=50 grafana
```

### 6. Остановка

```bash
docker compose down
```

## Мониторинг

### Prometheus

Конфигурация в `prometheus/prometheus.yml`:

- `scrape_interval: 15s`
- job_name: `app`
- metrics_path: `/metrics`
- target: `app:3000`

После запуска откройте http://localhost:9090/targets — таргет `app` должен быть в статусе `UP`.

Полезные запросы PromQL:

- `rate(http_requests_total[1m])` — HTTP-запросов в секунду;
- `process_resident_memory_bytes / 1024 / 1024` — потребление памяти, MiB.

### Grafana

1. Откройте http://localhost:3001, логин `admin` / пароль `admin`.
2. Data Sources → Add data source → Prometheus, URL `http://prometheus:9090`.
3. New Dashboard → Add panel:
   - Panel 1: `rate(http_requests_total[1m])`, title «HTTP requests per second»;
   - Panel 2: `process_resident_memory_bytes / 1024 / 1024`, title «Node.js memory (MiB)».
4. Сохраните дашборд как «DevOps Final Monitoring».

## CI/CD

Пайплайн `.github/workflows/ci-cd.yml` запускается на `push` и `pull_request`
в ветки `main` и `develop` и состоит из трёх jobs:

1. **lint** — `npm ci` + `npm run lint` (ESLint).
2. **test** — `npm ci` + `npm test` (Jest), с PostgreSQL-сервисом.
3. **build-and-push** — только при пуше в `main`: собирает Docker-образ и
   публикует его в GitHub Container Registry как
   `ghcr.io/<owner>/devops-final:latest` и `ghcr.io/<owner>/devops-final:sha-<commit>`.

Для публикации образа достаточно встроенного `GITHUB_TOKEN` — отдельный PAT
не требуется. После первого пуша в `main` образ появится во вкладке
`Packages` вашего профиля на GitHub.

## Развёртывание из GHCR

После публикации образа в GHCR его можно использовать напрямую:

```bash
docker pull ghcr.io/alihan4107/devops-final:latest
docker run -d -p 3000:3000 ghcr.io/alihan4107/devops-final:latest
```

## Автор

Таов Алихан Альбекович, ИТ-хаб Нальчик, группа 3ИТР2.9.24.
Дисциплина: DevOps, КТ 4 «Итоговая».
