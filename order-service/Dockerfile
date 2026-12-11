FROM node:22-bookworm-slim AS dependencies
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ openssl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM dependencies AS build
ARG DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy?schema=orders"
ENV DATABASE_URL=$DATABASE_URL
COPY tsconfig.json prisma.config.ts ./
COPY src ./src
COPY prisma ./prisma
RUN npx prisma generate --config prisma.config.ts && npm run build

FROM node:22-bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/prisma ./prisma
COPY prisma.config.ts package.json ./
RUN chown -R node:node /app
USER node
EXPOSE 3003
CMD ["sh", "-c", "npx prisma migrate deploy --config prisma.config.ts && npx prisma db seed --config prisma.config.ts && node dist/server.js"]