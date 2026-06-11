FROM node:24-alpine AS base
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app


FROM base AS builder
COPY . .
RUN npm install
RUN npx turbo run db:generate
RUN npx turbo run build --filter=@votacionesya/ingestion-service

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/apps/ingestion-service/dist ./apps/ingestion-service/dist
COPY --from=builder /app/apps/ingestion-service/package.json ./apps/ingestion-service/package.json
COPY --from=builder /app/apps/ingestion-service/prisma ./apps/ingestion-service/prisma
COPY --from=builder /app/packages/types/dist ./packages/types/dist
COPY --from=builder /app/packages/types/package.json ./packages/types/package.json
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json

RUN npm install --omit=dev --workspace=@votacionesya/ingestion-service

WORKDIR /app/apps/ingestion-service
EXPOSE 3001
CMD ["node", "dist/index.js"]
