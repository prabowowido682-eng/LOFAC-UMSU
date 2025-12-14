# Deploy ke Vercel

## 1. Persiapan
```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login
```

## 2. Deploy
```bash
# Deploy dari root directory
vercel

# Ikuti instruksi:
# - Link ke project existing? (N/y) → y
# - Nama project → lofac-umsu
# - Directory → . (default)
# - Override settings? → N (default)
```

## 3. Environment Variables
Set di dashboard Vercel (Settings → Environment Variables):
```
DATABASE_URL=sqlite:./data/app.db
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-key
```

## 4. Auto Deploy
Setiap push ke GitHub akan auto-deploy.

## Keuntungan Vercel:
✅ Free tier untuk personal projects
✅ Auto SSL certificate
✅ Global CDN
✅ Auto deployments dari Git
✅ Perfect Next.js integration
✅ Serverless functions support
✅ Analytics dashboard