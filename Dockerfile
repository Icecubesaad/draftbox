FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY src ./src
ENV NODE_ENV=production PORT=4200 SQLITE_PATH=/data/draftbox.db
RUN mkdir -p /data
EXPOSE 4200
CMD ["npm","start"]
