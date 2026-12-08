FROM node:22-alpine
WORKDIR /app
COPY package.json bin.mjs ./
ENTRYPOINT ["node", "bin.mjs"]
