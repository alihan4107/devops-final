# DevOps Final Project

## Описание

Node.js-приложение с Docker Compose, CI/CD
и мониторингом через Prometheus и Grafana.

## Стек технологий

- Node.js 20
- Express
- prom-client
- Docker
- Docker Compose
- GitHub Actions
- GitHub Container Registry
- Prometheus
- Grafana

## Маршруты

- GET / — имя проекта
- GET /health — статус приложения
- GET /metrics — метрики Prometheus

## Локальный запуск

1. docker compose config --quiet
2. docker compose up -d --build
3. Открыть адреса приложения, Prometheus и Grafana.

## CI/CD

Описать jobs lint, test и build-and-push
и условия их запуска.

## Мониторинг

Описать target app, источник данных Grafana
и две панели дашборда.

## Проверки

Привести команды для проверки маршрутов
и просмотра логов Docker.

## Автор

Имя, группа, дата.