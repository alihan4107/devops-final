FROM node:20-alpine

WORKDIR /app

# Сначала копируем package.json и package-lock.json.
# Этот слой можно использовать повторно из кеша.
COPY package*.json ./

# Устанавливаем только production-зависимости.
RUN npm ci --omit=dev

# Копируем исходный код приложения.
COPY src ./src

ENV NODE_ENV=production

EXPOSE 3000

USER node

CMD ["node", "src/server.js"]
