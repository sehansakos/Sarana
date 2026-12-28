# For your own server instead of Vercel:  docker build -t roadside . && docker run -p 3000:3000 --env-file .env roadside
FROM node:22-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
USER node
EXPOSE 3000
CMD ["npm", "start"]
