FROM node:22-alpine

WORKDIR /app
COPY package.json bin.mjs ./

ENV RADAR_MCP_URL=https://radarbg.com/mcp
ENTRYPOINT ["node", "/app/bin.mjs"]
