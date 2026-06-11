FROM node:24-alpine AS base
WORKDIR /app


FROM base AS builder
COPY . .
RUN npm install
RUN npx turbo run build --filter=@votacionesya/aggregator-service

FROM base AS runner
WORKDIR /app
COPY --from=builder /app/apps/aggregator-service/dist ./apps/aggregator-service/dist
COPY --from=builder /app/apps/aggregator-service/package.json ./apps/aggregator-service/package.json
COPY --from=builder /app/packages/types/dist ./packages/types/dist
COPY --from=builder /app/packages/types/package.json ./packages/types/package.json
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/package-lock.json ./package-lock.json

RUN npm install --omit=dev --workspace=@votacionesya/aggregator-service

WORKDIR /app/apps/aggregator-service
CMD ["node", "dist/index.js"]
