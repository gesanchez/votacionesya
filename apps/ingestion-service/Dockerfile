FROM node:24-alpine AS base
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app
ENV PRISMA_CLI_BINARY_TARGETS="linux-musl-openssl-3.0.x,linux-musl-arm64-openssl-3.0.x"

FROM base AS builder
COPY . .
RUN npm install
RUN npx turbo run db:generate
RUN npx turbo run build --filter=@votacionesya/ingestion-service

FROM base AS runner
ENV PRISMA_CLI_BINARY_TARGETS="linux-musl-openssl-3.0.x,linux-musl-arm64-openssl-3.0.x"
WORKDIR /app
COPY --from=builder /app/apps/ingestion-service/dist ./apps/ingestion-service/dist
COPY --from=builder /app/apps/ingestion-service/package.json ./apps/ingestion-service/package.json
COPY --from=builder /app/packages/types/dist ./packages/types/dist
COPY --from=builder /app/packages/types/package.json ./packages/types/package.json
COPY --from=builder /app/packages/database/package.json ./packages/database/package.json
COPY --from=builder /app/packages/database/index.ts ./packages/database/index.ts
COPY --from=builder /app/packages/database/prisma ./packages/database/prisma
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json

RUN npm install --workspace=@votacionesya/ingestion-service

RUN npx prisma generate --schema=packages/database/prisma/schema.prisma

WORKDIR /app/apps/ingestion-service
EXPOSE 3001
CMD ["sh", "-c", "npx prisma migrate deploy --schema=../../packages/database/prisma/schema.prisma && node dist/index.js"]
