FROM node:24-alpine AS base
RUN apk add --no-cache openssl libc6-compat
WORKDIR /app


FROM base AS builder
COPY . .
RUN npm install
RUN npx turbo run build --filter=@votacionesya/worker-service

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/apps/worker-service/dist ./apps/worker-service/dist
COPY --from=builder /app/apps/worker-service/package.json ./apps/worker-service/package.json
COPY --from=builder /app/apps/worker-service/prisma ./apps/worker-service/prisma
COPY --from=builder /app/packages/types/dist ./packages/types/dist
COPY --from=builder /app/packages/types/package.json ./packages/types/package.json
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json

RUN npm install --omit=dev --workspace=@votacionesya/worker-service
RUN npx prisma generate --schema=apps/worker-service/prisma/schema.prisma

COPY apps/worker-service/start.sh ./apps/worker-service/start.sh
RUN chmod +x ./apps/worker-service/start.sh

WORKDIR /app/apps/worker-service
CMD ["./start.sh"]
