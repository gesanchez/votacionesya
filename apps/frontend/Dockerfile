FROM node:24-alpine AS base
WORKDIR /app


FROM base AS builder
COPY . .
RUN npm install
RUN npx turbo run build --filter=@votacionesya/frontend

FROM nginx:alpine AS runner
COPY --from=builder /app/apps/frontend/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
