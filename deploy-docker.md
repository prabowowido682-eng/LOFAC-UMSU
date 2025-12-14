# Deploy dengan Docker

## 1. Buat Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

## 2. Buat .dockerignore
```
Dockerfile
.dockerignore
node_modules
npm-debug.log
README.md
.env
.next
.git
```

## 3. Build & Run
```bash
# Build image
docker build -t lofac-umsu .

# Run container
docker run -p 3000:3000 lofac-umsu
```

## 4. docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=file:./data/app.db
    volumes:
      - ./data:/app/data
```

## 5. Deploy ke Docker Hub
```bash
# Tag dan push
docker tag lofac-umsu username/lofac-umsu:latest
docker push username/lofac-umsu:latest
```

## Keuntungan Docker:
✅ Consistent environment
✅ Easy scaling
✅ Portability
✅ Version control
✅ Microservices ready