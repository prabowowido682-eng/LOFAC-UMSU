# Production Configuration

## 1. Environment Variables
Buat file `.env.production`:
```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Auth
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-super-secret-key-here

# App
NODE_ENV=production
PORT=3000

# File Upload (jika pakai cloud storage)
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket
```

## 2. Update package.json
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "postbuild": "next-sitemap"
  }
}
```

## 3. Database untuk Production
### PostgreSQL (Recommended)
```bash
# Install PostgreSQL
npm install pg @prisma/client

# Update schema
# Ganti provider di prisma/schema.prisma:
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### SQLite (Simple/Small Scale)
```bash
# Backup database
cp db/app.db db/backup/app-$(date +%Y%m%d).db

# Production ready SQLite config
DATABASE_URL=file:./data/app.db
```

## 4. Security Checklist
- [ ] HTTPS enabled
- [ ] Environment variables set
- [ ] Database backup configured
- [ ] Rate limiting implemented
- [ ] CORS configured
- [ ] Error monitoring (Sentry)
- [ ] Analytics (Google Analytics)
- [ ] CDN configured
- [ ] Domain email setup

## 5. Performance Optimization
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizeCss: true,
  },
  images: {
    domains: ['your-cdn-domain.com'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig
```

## 6. Monitoring Setup
### Google Analytics
```jsx
// components/Analytics.jsx
import Script from 'next/script'

export default function Analytics() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID');
        `}
      </Script>
    </>
  )
}
```

### Error Monitoring (Sentry)
```bash
npm install @sentry/nextjs
```

## 7. Backup Strategy
```bash
# Database backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump dbname > backup_$DATE.sql
aws s3 cp backup_$DATE.sql s3://your-backup-bucket/
```

## 8. CI/CD Pipeline
### GitHub Actions (.github/workflows/deploy.yml)
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```